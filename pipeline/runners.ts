import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { dir, ROOT } from "./paths";
import type { Beat } from "../src/episodes/spec";
import { t2a } from "./minimax";

// 분당 발화 글자수 — 캘리브레이션 전 기본값(§10). Step 06에서 클론 TTS 실측으로 교체.
export const R_CPM = 300;

type Word = { w: string; start: number; end: number };
type AudioPostprocessResult = { durationSec: number; filters: string[]; source: "processed" | "raw" };

function hasBinary(name: string) {
  try {
    execFileSync(name, ["-version"], { stdio: "ignore" });
    return true;
  } catch {
    return false;
  }
}

function probeDurationSec(file: string) {
  try {
    const out = execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", file], {
      encoding: "utf8",
    }).trim();
    const n = Number(out);
    return Number.isFinite(n) && n > 0 ? n : undefined;
  } catch {
    return undefined;
  }
}

function postprocessSpeechAudio(input: string, output: string, fallbackDurationSec: number): AudioPostprocessResult {
  const canProcess = hasBinary("ffmpeg") && hasBinary("ffprobe");
  if (!canProcess) return { durationSec: fallbackDurationSec, filters: [], source: "raw" };

  const tmp = output.replace(/\.mp3$/i, ".post.mp3");
  const filters = [
    "silenceremove=start_periods=1:start_duration=0.12:start_threshold=-45dB:stop_periods=-1:stop_duration=0.45:stop_threshold=-45dB",
    "loudnorm=I=-16:TP=-1.5:LRA=11",
    "alimiter=limit=0.95",
  ];

  try {
    execFileSync("ffmpeg", ["-y", "-i", input, "-af", filters.join(","), "-codec:a", "libmp3lame", "-q:a", "2", tmp], {
      stdio: "ignore",
      maxBuffer: 16 * 1024 * 1024,
    });
    fs.renameSync(tmp, output);
    return { durationSec: probeDurationSec(output) ?? fallbackDurationSec, filters, source: "processed" };
  } catch {
    if (fs.existsSync(tmp)) fs.rmSync(tmp);
    if (input !== output) fs.copyFileSync(input, output);
    return { durationSec: fallbackDurationSec, filters: [], source: "raw" };
  }
}

// 목업 TTS — 글자수로 길이 추정 + 균등 단어 타임스탬프. Step 06에서 실제 ElevenLabs로 교체.
export function ttsMock(ep: string, idx: number, text: string) {
  const chars = [...text.replace(/\s/g, "")].length;
  const durationSec = (chars / R_CPM) * 60 + 0.6; // +호흡 버퍼
  const tokens = text.split(/\s+/).filter(Boolean);
  const per = durationSec / Math.max(1, tokens.length);
  const words: Word[] = tokens.map((w, i) => ({ w, start: +(i * per).toFixed(2), end: +((i + 1) * per).toFixed(2) }));
  const d = path.join(dir.artifacts(ep), "audio");
  fs.mkdirSync(d, { recursive: true });
  const out = { idx, chars, durationSec: +durationSec.toFixed(2), words, mock: true };
  fs.writeFileSync(path.join(d, `${idx}.json`), JSON.stringify(out, null, 2));
  return out;
}

// 실제 MiniMax TTS — 합성 mp3 저장 + 문장 타임스탬프. (목업 ttsMock과 동일 반환 형태)
// 캐시: 같은 text로 이미 합성됐고 mp3가 있으면 재호출 안 함(재빌드 시 변경 beat만 재합성 → 비용·시간 절약).
export async function ttsMiniMax(ep: string, idx: number, text: string, voiceId: string) {
  const d = path.join(dir.artifacts(ep), "audio");
  fs.mkdirSync(d, { recursive: true });
  const jsonPath = path.join(d, `${idx}.json`);
  const mp3Path = path.join(d, `${idx}.mp3`);
  const rawMp3Path = path.join(d, `${idx}.raw.mp3`);
  if (fs.existsSync(jsonPath) && fs.existsSync(mp3Path)) {
    const prev = JSON.parse(fs.readFileSync(jsonPath, "utf8"));
    if (prev.text === text && !prev.mock) {
      if (prev.audioPostprocess?.source === "processed") return { ...prev, cached: true };

      const originalDuration = Number(prev.durationSec) || probeDurationSec(mp3Path) || 0;
      const post = postprocessSpeechAudio(mp3Path, mp3Path, originalDuration);
      const scale = post.durationSec / Math.max(0.01, originalDuration);
      const words = Array.isArray(prev.words)
        ? prev.words.map((w: Word) => ({ ...w, start: +(w.start * scale).toFixed(2), end: +(w.end * scale).toFixed(2) }))
        : prev.words;
      const next = {
        ...prev,
        durationSec: +post.durationSec.toFixed(2),
        rawDurationSec: +(prev.rawDurationSec ?? originalDuration).toFixed(2),
        words,
        audioPostprocess: { source: post.source, filters: post.filters },
      };
      fs.writeFileSync(jsonPath, JSON.stringify(next, null, 2));
      return { ...next, cached: true };
    }
  }
  const res = await t2a(text, voiceId);
  fs.writeFileSync(rawMp3Path, res.audioBuf);
  const post = postprocessSpeechAudio(rawMp3Path, mp3Path, res.durationSec);
  const scale = post.durationSec / Math.max(0.01, res.durationSec);
  const words = res.segments.length
    ? res.segments.map((s) => ({ w: s.text, start: +s.start.toFixed(2), end: +s.end.toFixed(2) }))
    : [{ w: text, start: 0, end: +res.durationSec.toFixed(2) }];
  const scaledWords = words.map((w) => ({ ...w, start: +(w.start * scale).toFixed(2), end: +(w.end * scale).toFixed(2) }));
  const out = {
    idx,
    text,
    durationSec: +post.durationSec.toFixed(2),
    rawDurationSec: +res.durationSec.toFixed(2),
    words: scaledWords,
    mock: false,
    audioPostprocess: { source: post.source, filters: post.filters },
  };
  fs.writeFileSync(jsonPath, JSON.stringify(out, null, 2));
  return out;
}

// 실제 모델 실행 — python run_model.py 호출 → boxes/마스크/키포인트 JSON.
export function runModel(ep: string, idx: number, model: NonNullable<Beat["model"]>) {
  const script = path.join(ROOT, "app", "pipeline", "run_model.py");
  const image = /^https?:/.test(model.image) ? model.image : path.join(ROOT, "app", "public", model.image);
  const stdout = execFileSync("python", [script, model.task, model.weights, image], {
    cwd: path.join(ROOT, "app"),
    env: { ...process.env, PYTHONUTF8: "1", PYTHONIOENCODING: "utf-8" },
    encoding: "utf8",
    maxBuffer: 16 * 1024 * 1024,
  });
  const line = stdout.trim().split(/\r?\n/).filter(Boolean).pop() ?? "{}";
  const json = JSON.parse(line);
  const d = path.join(dir.artifacts(ep), "models");
  fs.mkdirSync(d, { recursive: true });
  fs.writeFileSync(path.join(d, `${idx}.json`), JSON.stringify(json, null, 2));
  return json;
}

// 목업 모델 실행 — 결정적 출력(viz 타입 형태). Step 06에서 실제 python(YOLO26/SAM3/MediaPipe)로 교체.
export function modelMock(ep: string, idx: number, model: NonNullable<Beat["model"]>) {
  const out: Record<string, unknown> = { idx, task: model.task, weights: model.weights, image: model.image, mock: true };
  if (model.task === "detect")
    out.boxes = [
      { x: 144, y: 196, w: 60, h: 186, label: "사람", score: 0.94, cls: 2 },
      { x: 424, y: 206, w: 244, h: 150, label: "자동차", score: 0.96, cls: 3 },
    ];
  if (model.task === "segment") out.masks = [{ label: "자동차", cls: 3, poly: [[430, 262], [660, 262], [660, 326], [430, 326]] }];
  if (model.task === "pose") out.keypoints = [[360, 92], [330, 142], [390, 142]];
  if (model.task === "track") out.tracks = [{ id: 1, cls: 2 }];
  const d = path.join(dir.artifacts(ep), "models");
  fs.mkdirSync(d, { recursive: true });
  fs.writeFileSync(path.join(d, `${idx}.json`), JSON.stringify(out, null, 2));
  return out;
}
