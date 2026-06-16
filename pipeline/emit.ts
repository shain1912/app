import fs from "node:fs";
import path from "node:path";
import { ROOT, dir } from "./paths";

// 렌더용 데이터 + 오디오를 app/public/episodes/<ep>/ 로 내보낸다 (Remotion이 staticFile로 접근).
export type RenderBeat = {
  kind: string;
  title: string;
  narration: string;
  caption: string;
  audioFile: string;
  startFrame: number;
  durationFrames: number;
  captions?: { start: number; end: number; text: string }[]; // 시간동기 자막(beat 상대 초)
  footageSec?: number;
  quiz?: { question: string; options: string[]; answer: number };
  principle?: { concept: string; steps: string[]; takeaway: string };
  demoOut?: { command: string; outputs: string[]; checks: string[] };
  model?: { image: string; imgsize: [number, number]; boxes: unknown[] };
  code?: {
    filename: string;
    source: string;
    chat?: { role: string; text: string; align: "left" | "right"; variant?: "user" | "ai" }[];
    terminal?: { command: string; output: string[] };
  };
};

export function emitRender(
  ep: string,
  fps: number,
  durationInFrames: number,
  meta: Record<string, unknown>,
  beats: RenderBeat[],
) {
  const pub = path.join(ROOT, "app", "public", "episodes", ep);
  fs.mkdirSync(path.join(pub, "audio"), { recursive: true });
  const srcAudio = path.join(dir.artifacts(ep), "audio");
  for (const f of fs.readdirSync(srcAudio)) {
    if (f.endsWith(".mp3") && !f.endsWith(".raw.mp3")) fs.copyFileSync(path.join(srcAudio, f), path.join(pub, "audio", f));
  }
  const render = { id: ep, fps, durationInFrames, ...meta, beats };
  fs.writeFileSync(path.join(pub, "render.json"), JSON.stringify(render, null, 2));
  return render;
}
