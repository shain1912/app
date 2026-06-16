import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring } from "remotion";
import { color, radius } from "../../theme/tokens";
import { fonts, wght } from "../../theme/fonts";

// 편 오프닝 — 인디고 히어로. violet-sky 분위기 배경 + EP 핀 + 제목 + 목표.
export const OpeningTitle: React.FC<{
  epNo: number;
  total?: number;
  phase?: string;
  title: string;
  objective: string;
}> = ({ epNo, total = 33, phase, title, objective }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const a = spring({ frame, fps, config: { damping: 200 } });
  const b = spring({ frame: frame - 10, fps, config: { damping: 200 } });
  return (
    <AbsoluteFill style={{ background: color.primary }}>
      <div style={{ position: "absolute", inset: 0, background: `radial-gradient(58% 68% at 80% 24%, ${color.violetSoft}38, transparent 70%)` }} />
      <div style={{ position: "absolute", left: 120, top: 0, bottom: 0, display: "flex", flexDirection: "column", justifyContent: "center", maxWidth: 1320 }}>
        {phase && (
          <div style={{ fontFamily: fonts.sans, fontSize: 20, color: color.onDarkMute, letterSpacing: 3, marginBottom: 18, ...wght(600) }}>
            {phase}
          </div>
        )}
        <div
          style={{
            alignSelf: "flex-start",
            background: color.violetSoft,
            color: color.primary,
            fontFamily: fonts.sans,
            fontSize: 24,
            padding: "8px 20px",
            borderRadius: radius.full,
            marginBottom: 28,
            opacity: a,
            transform: `translateY(${(1 - a) * 14}px)`,
            ...wght(600),
          }}
        >
          EP {epNo} / {total}
        </div>
        <div style={{ fontFamily: fonts.sans, fontSize: 92, lineHeight: 0.98, letterSpacing: -2, color: color.onPrimary, opacity: a, transform: `translateY(${(1 - a) * 18}px)`, ...wght(540) }}>
          {title}
        </div>
        <div style={{ fontFamily: fonts.sans, fontSize: 32, lineHeight: 1.4, color: color.onDarkMute, marginTop: 30, maxWidth: 1040, opacity: b, transform: `translateY(${(1 - b) * 14}px)`, ...wght(460) }}>
          {objective}
        </div>
      </div>
    </AbsoluteFill>
  );
};
