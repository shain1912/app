import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring } from "remotion";
import { color } from "../../theme/tokens";
import { fonts, wght } from "../../theme/fonts";

// 섹션 전환 — 인디고. 큰 흐린 번호 + violet 라벨 + 제목.
export const SectionDivider: React.FC<{ index: number; title: string }> = ({ index, title }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const a = spring({ frame, fps, config: { damping: 200 } });
  return (
    <AbsoluteFill style={{ background: color.primaryDeep, alignItems: "center", justifyContent: "center", flexDirection: "column" }}>
      <div style={{ position: "absolute", fontFamily: fonts.sans, fontSize: 260, color: color.violetSoft, opacity: 0.13, ...wght(700) }}>
        {String(index).padStart(2, "0")}
      </div>
      <div style={{ fontFamily: fonts.sans, fontSize: 24, color: color.violetSoft, letterSpacing: 5, marginBottom: 14, opacity: a, ...wght(600) }}>
        SECTION {index}
      </div>
      <div style={{ fontFamily: fonts.sans, fontSize: 66, color: color.onPrimary, letterSpacing: -1, opacity: a, transform: `translateY(${(1 - a) * 16}px)`, ...wght(540) }}>
        {title}
      </div>
    </AbsoluteFill>
  );
};
