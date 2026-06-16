import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { color } from "../../theme/tokens";
import { fonts } from "../../theme/fonts";

type Rect = { x: number; y: number; w: number; h: number };
const VB_W = 380;
const VB_H = 300;

// IoU 개념 — 두 박스의 교집합/합집합. 값은 실제 계산.
export const IoU: React.FC<{ a?: Rect; b?: Rect }> = ({
  a = { x: 56, y: 64, w: 176, h: 150 },
  b = { x: 150, y: 120, w: 174, h: 140 },
}) => {
  const frame = useCurrentFrame();
  const ix1 = Math.max(a.x, b.x);
  const iy1 = Math.max(a.y, b.y);
  const ix2 = Math.min(a.x + a.w, b.x + b.w);
  const iy2 = Math.min(a.y + a.h, b.y + b.h);
  const iw = Math.max(0, ix2 - ix1);
  const ih = Math.max(0, iy2 - iy1);
  const inter = iw * ih;
  const union = a.w * a.h + b.w * b.h - inter;
  const iou = inter / union;
  const o = interpolate(frame, [6, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const cA = color.vision.classBox[2]; // sky
  const cB = color.vision.classBox[1]; // teal

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
      <svg width={VB_W} height={VB_H} viewBox={`0 0 ${VB_W} ${VB_H}`}>
        <rect x={a.x} y={a.y} width={a.w} height={a.h} fill="none" stroke={cA} strokeWidth={3} rx={6} />
        <rect x={b.x} y={b.y} width={b.w} height={b.h} fill="none" stroke={cB} strokeWidth={3} rx={6} />
        {inter > 0 && (
          <rect x={ix1} y={iy1} width={iw} height={ih} fill={color.violetSoft} fillOpacity={0.55 * o} stroke={color.violetSoft} strokeWidth={2} />
        )}
        <text x={a.x + 4} y={a.y - 8} fontFamily={fonts.sans} fontSize={18} fontWeight={600} fill={cA}>A</text>
        <text x={b.x + b.w - 16} y={b.y + b.h + 22} fontFamily={fonts.sans} fontSize={18} fontWeight={600} fill={cB}>B</text>
      </svg>
      <div
        style={{
          fontFamily: fonts.mono,
          fontSize: 26,
          color: color.syntax.string,
          background: color.primaryDeep,
          border: `1px solid ${color.hairlineDark}`,
          borderRadius: 8,
          padding: "12px 18px",
        }}
      >
        IoU = 교집합/합집합 = <span style={{ color: color.violetSoft }}>{iou.toFixed(2)}</span>
      </div>
    </div>
  );
};
