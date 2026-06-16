import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { color, radius } from "../../theme/tokens";
import { fonts, wght } from "../../theme/fonts";
import { PixelGrid } from "./PixelGrid";

// 합성곱 슬라이딩 — 입력(윈도우) + 커널 + 실제 Σ + 출력 피처맵(점진 채움).
// 출력값은 input·kernel로 실제 계산(가짜 아님).
export const KernelSlide: React.FC<{
  input: number[][];
  kernel: number[][];
  kernelLabels?: string[][];
  max?: number;
  cell?: number;
}> = ({ input, kernel, kernelLabels, max = 9, cell = 72 }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const k = kernel.length;
  const n = input.length;
  const out = n - k + 1;

  const convAt = (r: number, c: number) => {
    let s = 0;
    for (let i = 0; i < k; i++) for (let j = 0; j < k; j++) s += input[r + i][c + j] * kernel[i][j];
    return s;
  };

  const total = out * out;
  const prog = interpolate(frame, [10, durationInFrames - 20], [0, total], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const pos = Math.min(total - 1, Math.floor(prog));
  const wr = Math.floor(pos / out);
  const wc = pos % out;
  const cur = convAt(wr, wc);

  const filled: (number | null)[][] = Array.from({ length: out }, (_, r) =>
    Array.from({ length: out }, (_, c) => (r * out + c <= pos ? convAt(r, c) : null)),
  );

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 56 }}>
      <Labeled label="입력 이미지">
        <PixelGrid values={input} max={max} cell={cell} fontSize={Math.round(cell * 0.36)} highlight={{ r: wr, c: wc, size: k }} />
      </Labeled>

      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
        <Labeled label={`커널 ${k}×${k}`}>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {kernel.map((row, r) => (
              <div key={r} style={{ display: "flex", gap: 8 }}>
                {row.map((v, c) => (
                  <div
                    key={c}
                    style={{
                      width: 64,
                      height: 64,
                      background: color.primaryDeep,
                      border: `2px solid ${color.syntax.keyword}`,
                      borderRadius: radius.sm,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: fonts.mono,
                      fontSize: 20,
                      color: color.syntax.keyword,
                    }}
                  >
                    {kernelLabels ? kernelLabels[r][c] : v}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </Labeled>
        <div
          style={{
            fontFamily: fonts.mono,
            fontSize: 28,
            color: color.syntax.string,
            background: color.primaryDeep,
            border: `1px solid ${color.hairlineDark}`,
            borderRadius: radius.md,
            padding: "12px 18px",
          }}
        >
          Σ(픽셀×커널) = <span style={{ color: color.violetSoft }}>{cur.toFixed(1)}</span>
        </div>
      </div>

      <Labeled label="출력 피처맵">
        <PixelGrid values={filled} max={max} cell={cell} fontSize={Math.round(cell * 0.36)} />
      </Labeled>
    </div>
  );
};

const Labeled: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
    <div style={{ fontFamily: fonts.sans, fontSize: 22, color: color.violetSoft, ...wght(540) }}>{label}</div>
    {children}
  </div>
);
