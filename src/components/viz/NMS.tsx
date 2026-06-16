import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { color } from "../../theme/tokens";
import { fonts, wght } from "../../theme/fonts";

type SBox = { x: number; y: number; w: number; h: number; score: number };
const VB_W = 380;
const VB_H = 300;

const iou = (a: SBox, b: SBox) => {
  const ix = Math.max(0, Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x));
  const iy = Math.max(0, Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y));
  const inter = ix * iy;
  return inter / (a.w * a.h + b.w * b.h - inter);
};

// NMS 개념 — 같은 객체의 중복 박스 중 최고 점수만 남김. keep 계산은 실제 NMS.
export const NMS: React.FC<{ candidates?: SBox[]; thresh?: number }> = ({
  candidates = [
    { x: 70, y: 80, w: 170, h: 160, score: 0.92 },
    { x: 92, y: 104, w: 168, h: 150, score: 0.74 },
    { x: 110, y: 70, w: 165, h: 168, score: 0.61 },
  ],
  thresh = 0.5,
}) => {
  const frame = useCurrentFrame();
  const phase = interpolate(frame, [20, 30], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }); // 0=전부, 1=NMS 후

  // 실제 NMS: 점수 내림차순, 기존 keep과 IoU<thresh면 채택
  const sorted = [...candidates].sort((p, q) => q.score - p.score);
  const keep: SBox[] = [];
  sorted.forEach((b) => {
    if (keep.every((k) => iou(k, b) < thresh)) keep.push(b);
  });
  const isKept = (b: SBox) => keep.includes(b);

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
      <svg width={VB_W} height={VB_H} viewBox={`0 0 ${VB_W} ${VB_H}`}>
        {sorted.map((b, i) => {
          const kept = isKept(b);
          const suppress = phase * (kept ? 0 : 1);
          const op = 1 - suppress * 0.78;
          const stroke = kept ? color.vision.confidenceHi : color.onDarkFaint;
          return (
            <g key={i} opacity={op}>
              <rect
                x={b.x}
                y={b.y}
                width={b.w}
                height={b.h}
                fill="none"
                stroke={stroke}
                strokeWidth={kept ? 3.5 : 2}
                strokeDasharray={kept ? "0" : "7 6"}
                rx={6}
              />
              <text x={b.x + 6} y={b.y - 8} fontFamily={fonts.mono} fontSize={16} fill={stroke}>
                {b.score.toFixed(2)}
              </text>
            </g>
          );
        })}
      </svg>
      <div style={{ fontFamily: fonts.sans, fontSize: 22, color: color.onPrimary, ...wght(540) }}>
        NMS: {candidates.length}개 → <span style={{ color: color.vision.confidenceHi }}>{keep.length}개</span>
      </div>
    </div>
  );
};
