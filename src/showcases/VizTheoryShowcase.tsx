import React from "react";
import { AbsoluteFill } from "remotion";
import { color, radius, gap } from "../theme/tokens";
import { fonts, wght } from "../theme/fonts";
import { IoU, NMS, KernelSlide } from "../components/viz";

const INPUT: number[][] = [
  [3, 3, 4, 8, 9, 9],
  [2, 3, 5, 8, 9, 8],
  [2, 2, 6, 7, 8, 8],
  [1, 2, 6, 6, 7, 7],
  [1, 1, 3, 5, 6, 7],
  [0, 1, 3, 4, 5, 6],
];
const KERNEL: number[][] = Array.from({ length: 3 }, () => Array.from({ length: 3 }, () => 1 / 9));
const KLABELS: string[][] = Array.from({ length: 3 }, () => Array.from({ length: 3 }, () => "1/9"));

const Card: React.FC<{ caption: string; children: React.ReactNode }> = ({ caption, children }) => (
  <div
    style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 14,
      background: color.primary,
      border: `1px solid ${color.hairlineDark}`,
      borderRadius: radius.lg,
      padding: "24px 32px",
    }}
  >
    <div style={{ fontFamily: fonts.sans, fontSize: 22, color: color.violetSoft, ...wght(540) }}>{caption}</div>
    {children}
  </div>
);

export const VizTheoryShowcase: React.FC = () => (
  <AbsoluteFill style={{ background: color.primaryDeep, flexDirection: "column", alignItems: "center", padding: 38 }}>
    <div style={{ fontFamily: fonts.sans, fontSize: 38, color: color.onPrimary, marginBottom: 16, letterSpacing: -0.6, ...wght(540) }}>
      이론 시각화 프리미티브 — IoU · NMS · 합성곱
    </div>
    <div style={{ display: "flex", gap: gap.xl, marginBottom: gap.xl }}>
      <Card caption="IoU — 겹침 정도">
        <IoU />
      </Card>
      <Card caption="NMS — 중복 제거">
        <NMS />
      </Card>
    </div>
    <Card caption="KernelSlide — 합성곱(실제 계산값)">
      <KernelSlide input={INPUT} kernel={KERNEL} kernelLabels={KLABELS} cell={46} />
    </Card>
  </AbsoluteFill>
);
