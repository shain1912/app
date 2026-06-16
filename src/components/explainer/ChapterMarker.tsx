import React from "react";
import { useCurrentFrame, useVideoConfig, spring } from "remotion";
import { color, radius } from "../../theme/tokens";
import { fonts, wght } from "../../theme/fonts";

// 번호 챕터 마커 (영상①) — 화면 위 lower-third 오버레이. 콘텐츠 위에 챕터 라벨.
export const ChapterMarker: React.FC<{ number: number; title: string; left?: number; bottom?: number }> = ({
  number,
  title,
  left = 80,
  bottom = 110,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const a = spring({ frame, fps, config: { damping: 200 } });
  return (
    <div style={{ position: "absolute", left, bottom, display: "flex", alignItems: "center", gap: 24, opacity: a, transform: `translateX(${(1 - a) * -24}px)` }}>
      <div
        style={{
          width: 100,
          height: 100,
          background: color.violetSoft,
          color: color.primary,
          borderRadius: radius.lg,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: fonts.sans,
          fontSize: 56,
          ...wght(700),
        }}
      >
        {number}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <div style={{ fontFamily: fonts.sans, fontSize: 18, color: color.violetSoft, letterSpacing: 3, ...wght(600) }}>CHAPTER {number}</div>
        <div style={{ fontFamily: fonts.sans, fontSize: 46, color: color.onPrimary, letterSpacing: -1, ...wght(540) }}>{title}</div>
      </div>
    </div>
  );
};
