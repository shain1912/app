import React from "react";
import { color, radius } from "../../theme/tokens";
import { fonts, wght } from "../../theme/fonts";

// 빅 스탯 (영상② 700× · 11%↓). 값 + 라벨 + 증감.
export const StatCallout: React.FC<{
  value: string;
  label: string;
  delta?: { dir: "up" | "down"; text: string };
  width?: number;
}> = ({ value, label, delta, width = 380 }) => (
  <div
    style={{
      width,
      background: color.primary,
      border: `1px solid ${color.hairlineDark}`,
      borderRadius: radius.lg,
      padding: "28px 32px",
      display: "flex",
      flexDirection: "column",
      gap: 6,
    }}
  >
    <div style={{ display: "flex", alignItems: "baseline", gap: 14 }}>
      <span style={{ fontFamily: fonts.sans, fontSize: 84, lineHeight: 1, letterSpacing: -2, color: color.violetSoft, ...wght(700) }}>{value}</span>
      {delta && (
        <span style={{ fontFamily: fonts.sans, fontSize: 28, color: delta.dir === "up" ? color.vision.confidenceHi : color.vision.classBox[0], ...wght(600) }}>
          {delta.dir === "up" ? "▲" : "▼"} {delta.text}
        </span>
      )}
    </div>
    <div style={{ fontFamily: fonts.sans, fontSize: 22, color: color.onDarkMute, ...wght(460) }}>{label}</div>
  </div>
);
