import fs from "node:fs";
import path from "node:path";
import { dir } from "./paths";

type Word = { w: string; start: number; end: number };
type Seg = { offset: number; words: Word[] };
export type Cue = { start: number; end: number; text: string };

// 단어 타임스탬프(beat별 offset 적용) → 자막 큐. (Step 06: 줄 단위 분할 정교화)
export function buildCaptions(ep: string, segments: Seg[]): Cue[] {
  const cues: Cue[] = [];
  for (const seg of segments) {
    const ws = seg.words;
    if (!ws.length) continue;
    cues.push({
      start: +(seg.offset + ws[0].start).toFixed(2),
      end: +(seg.offset + ws[ws.length - 1].end).toFixed(2),
      text: ws.map((w) => w.w).join(" "),
    });
  }
  const file = path.join(dir.artifacts(ep), "captions.json");
  fs.writeFileSync(file, JSON.stringify(cues, null, 2));
  return cues;
}
