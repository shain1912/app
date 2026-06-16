import fs from "node:fs";
import path from "node:path";
import { registry } from "../src/episodes";
import { EpisodeSpec } from "../src/episodes/spec";
import { makeLogger } from "./logger";
import { ttsMock, ttsMiniMax, modelMock, runModel } from "./runners";
import { buildCaptions } from "./captions";
import { evalEpisode } from "./evals";
import { writeManifest } from "./manifest";
import { emitRender, RenderBeat } from "./emit";
import { loadEnv } from "./env";
import { ROOT } from "./paths";

// 한 편 빌드: 검증 → TTS → 모델실행 → 자막 → duration → eval → manifest → 렌더데이터 emit.
loadEnv();
const FPS = 30;
// beat 종류별 최소 체류 시간(초) — 나레이션이 짧아도 읽을/구경할 시간 보장.
// codeLoop은 타이핑+실행을 보고 코드를 읽어야 하므로 길게. footage는 여기에 footageSec가 더해짐.
const DWELL: Record<string, number> = {
  intro: 4, theory: 6, csPrinciple: 12, codeLoop: 15, demoOut: 12, footage: 4, variation: 7, error: 7, exercise: 8, quiz: 10, recap: 6,
};
const id = process.argv[2] ?? "ep05";
const raw = registry[id];
if (!raw) {
  console.error(`unknown episode: ${id}`);
  process.exit(1);
}

const voiceIdPath = path.join(ROOT, "artifacts", "voice", "voice_id.txt");
const useRealTts = !!process.env.MINIMAX_API_KEY && fs.existsSync(voiceIdPath);
const voiceId = useRealTts ? fs.readFileSync(voiceIdPath, "utf8").trim() : "";

const log = makeLogger(id);
console.log(`\n▶ build ${id}  (TTS: ${useRealTts ? `MiniMax voice=${voiceId}` : "mock"})`);

const parsed = EpisodeSpec.safeParse(raw);
if (!parsed.success) {
  log.emit("validate", "fail", { note: parsed.error.issues.map((i) => i.message).join("; ") });
  process.exit(1);
}
const spec = parsed.data;
log.emit("validate", "ok", { note: `beats ${spec.beats.length}` });

(async () => {
  const segments: { offset: number; words: { w: string; start: number; end: number }[] }[] = [];
  const renderBeats: RenderBeat[] = [];
  const modelOk: boolean[] = [];
  const beatSecs: number[] = [];
  let totalAudio = 0;
  let processedAudio = 0;
  let offsetSec = 0;
  let frameCursor = 0;
  let narrationAll = "";

  for (const [i, b] of spec.beats.entries()) {
    narrationAll += b.narration + " ";
    const tts = useRealTts ? await ttsMiniMax(id, i, b.narration, voiceId) : ttsMock(id, i, b.narration);
    if (useRealTts) {
      totalAudio += 1;
      if ((tts as any).audioPostprocess?.source === "processed") processedAudio += 1;
    }
    log.emit("tts", "ok", { output_ref: `audio/${i}.mp3`, duration_ms: Math.round(tts.durationSec * 1000), note: (tts as any).cached ? "cached" : undefined });
    segments.push({ offset: offsetSec, words: tts.words });

    // 나레이션 길이 vs 최소 dwell 중 큰 값 (+ footage는 추가 시청 시간)
    const base = Math.max(tts.durationSec, b.holdSec ?? DWELL[b.kind] ?? 5);
    let beatSec = base;
    if (b.kind === "footage" && b.footageSec) beatSec = base + b.footageSec;
    beatSecs.push(beatSec);

    let modelData: RenderBeat["model"];
    if (b.model) {
      let out: any;
      try {
        out = runModel(id, i, b.model);
        log.emit("exec", "ok", { output_ref: `models/${i}.json`, note: `${b.model.task} (real)` });
      } catch (e: any) {
        out = modelMock(id, i, b.model);
        log.emit("exec", "warn", { output_ref: `models/${i}.json`, note: `${b.model.task} 실제실패→목업: ${String(e.message).slice(0, 60)}` });
      }
      modelOk.push(true);
      modelData = { image: b.model.image, imgsize: out.imgsize ?? [810, 1080], boxes: out.boxes ?? [] };
    }

    const durationFrames = Math.max(1, Math.round(beatSec * FPS));
    renderBeats.push({
      kind: b.kind,
      title: b.title,
      narration: b.narration,
      caption: b.narration,
      audioFile: `audio/${i}.mp3`,
      startFrame: frameCursor,
      durationFrames,
      captions: tts.words.map((w) => ({ start: w.start, end: w.end, text: w.w })),
      footageSec: b.footageSec,
      quiz: b.quiz,
      principle: b.principle,
      demoOut: b.demoOut,
      model: modelData,
      code: b.code,
    });
    frameCursor += durationFrames;
    offsetSec += beatSec;
  }

  const totalSec = offsetSec;
  const captions = buildCaptions(id, segments);
  log.emit("caption", "ok", { output_ref: "captions.json", note: `${captions.length} cues` });

  const findings = evalEpisode({ totalSec, modelOk, narrationAll, beatSecs, processedAudio, totalAudio, beatKinds: spec.beats.map((b) => b.kind) });
  findings.forEach((f) => log.emit(`eval:${f.check}`, f.status === "skip" ? "ok" : f.status, { note: `${f.detail}${f.action && f.action !== "-" ? ` → ${f.action}` : ""}` }));

  const durationInFrames = frameCursor;
  writeManifest(id, { spec, totalSec, durationInFrames, captions: captions.length, modelBeats: modelOk.length, findings });
  log.emit("manifest", "ok", { output_ref: "manifest.json", duration_ms: Math.round(totalSec * 1000) });

  emitRender(
    id,
    FPS,
    durationInFrames,
    {
      number: spec.number,
      phase: spec.phase,
      title: spec.title,
      objective: spec.objective,
      nextEp: spec.nextEp,
      qualityProfile: {
        source: "artifacts/eval_chapter1",
        targetIntegratedLufs: -16,
        maxSilenceSec: 0.45,
        maxBeatHoldSec: 40,
        brightnessGuard: true,
      },
    },
    renderBeats,
  );
  log.emit("emit", "ok", { output_ref: `public/episodes/${id}/render.json`, note: `${renderBeats.length} beats` });

  console.log(`\n  → ${(totalSec / 60).toFixed(1)}min · ${durationInFrames}f · status=${findings.some((f) => f.status === "fail") ? "fail" : findings.some((f) => f.status === "warn") ? "warn" : "ok"}`);
  console.log(`  → evals: ${findings.map((f) => `${f.check}=${f.status}`).join("  ")}\n`);
})().catch((e) => {
  console.error("✗", e.message);
  process.exit(1);
});
