import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { color, radius } from "../../theme/tokens";
import { fonts, wght } from "../../theme/fonts";
import { Highlighted } from "../editorial/Highlighted";

export type Cue = { start: number; end: number; text: string };

// 긴 문장 세그먼트를 ≤maxLen 글자 짧은 줄로 쪼개고 시간을 비례 배분 → 읽기 좋은 자막.
const MAXLEN = 24;
function expand(cues: Cue[]): Cue[] {
  const out: Cue[] = [];
  for (const c of cues) {
    const words = c.text.split(/\s+/).filter(Boolean);
    const lines: string[] = [];
    let cur = "";
    for (const w of words) {
      const cand = cur ? `${cur} ${w}` : w;
      if (cand.length <= MAXLEN || !cur) cur = cand;
      else {
        lines.push(cur);
        cur = w;
      }
    }
    if (cur) lines.push(cur);
    const total = lines.reduce((a, l) => a + l.length, 0) || 1;
    let t = c.start;
    const span = c.end - c.start;
    for (const l of lines) {
      const dur = (l.length / total) * span;
      out.push({ start: t, end: t + dur, text: l });
      t += dur;
    }
  }
  return out;
}

// 나레이션 자막 — 하단 오버레이. cues(시간동기 세그먼트) 주면 현재 구절만, 없으면 text 고정.
export const CaptionTrack: React.FC<{ text?: string; cues?: Cue[]; highlight?: string; bottom?: number }> = ({
  text,
  cues,
  highlight,
  bottom = 56,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  let display = text ?? "";
  if (cues && cues.length) {
    const sub = expand(cues);
    const t = frame / fps;
    const cur = sub.find((c) => t >= c.start && t < c.end);
    display = cur ? cur.text : t >= sub[sub.length - 1].end ? "" : sub[0].start > t ? "" : "";
  }
  if (!display) return null;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, bottom, display: "flex", justifyContent: "center" }}>
      <div
        style={{
          maxWidth: "78%",
          background: "rgba(14,12,31,0.82)",
          border: `1px solid ${color.hairlineDark}`,
          color: color.onPrimary,
          fontFamily: fonts.kr,
          fontSize: 34,
          lineHeight: 1.4,
          padding: "12px 28px",
          borderRadius: radius.md,
          textAlign: "center",
          ...wght(460),
        }}
      >
        <Highlighted text={display} word={highlight} color={color.violetSoft} />
      </div>
    </div>
  );
};
