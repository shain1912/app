import React from "react";
import { color, radius } from "../../theme/tokens";
import { fonts } from "../../theme/fonts";

// 픽셀 격자 — 값 + grayscale. 선택적 슬라이딩 윈도우 하이라이트.
export const PixelGrid: React.FC<{
  values: (number | null)[][];
  max?: number;
  cell?: number;
  gap?: number;
  fontSize?: number;
  highlight?: { r: number; c: number; size: number };
}> = ({ values, max = 9, cell = 72, gap = 8, fontSize = 26, highlight }) => {
  const step = cell + gap;
  const gray = (v: number) => {
    const g = Math.round((v / max) * 255);
    return `rgb(${g},${g},${g})`;
  };
  const fg = (v: number) => (v > max * 0.5 ? color.primaryDeep : "#e6edf3");
  return (
    <div style={{ position: "relative", display: "inline-block" }}>
      <div style={{ display: "flex", flexDirection: "column", gap }}>
        {values.map((row, r) => (
          <div key={r} style={{ display: "flex", gap }}>
            {row.map((v, c) => (
              <div
                key={c}
                style={{
                  width: cell,
                  height: cell,
                  background: v == null ? color.primaryDeep : gray(v),
                  border: `2px solid ${color.hairlineDark}`,
                  borderRadius: radius.sm,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: fonts.mono,
                  fontSize,
                  color: v == null ? color.hairlineDark : fg(v),
                }}
              >
                {v == null ? "" : Number.isInteger(v) ? v : v.toFixed(1)}
              </div>
            ))}
          </div>
        ))}
      </div>
      {highlight && (
        <div
          style={{
            position: "absolute",
            left: highlight.c * step - 4,
            top: highlight.r * step - 4,
            width: highlight.size * cell + (highlight.size - 1) * gap + 8,
            height: highlight.size * cell + (highlight.size - 1) * gap + 8,
            border: `5px solid ${color.violetSoft}`,
            borderRadius: radius.md,
            boxShadow: `0 0 26px ${color.violetSoft}aa`,
          }}
        />
      )}
    </div>
  );
};
