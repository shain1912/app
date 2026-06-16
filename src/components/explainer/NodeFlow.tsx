import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { color } from "../../theme/tokens";
import { fonts } from "../../theme/fonts";

// 노드 fan-out (영상①) — 한 소스 → 여러 타깃, 점선 커넥터. 예: YOLO26 → 탐지/분할/포즈/OBB.
const VB_W = 940;
const VB_H = 440;

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const NodeBox: React.FC<{ cx: number; cy: number; w: number; h: number; label: string; accent?: boolean }> = ({
  cx,
  cy,
  w,
  h,
  label,
  accent,
}) => (
  <>
    <rect
      x={cx - w / 2}
      y={cy - h / 2}
      width={w}
      height={h}
      rx={12}
      fill={accent ? color.violetSoft : color.primary}
      stroke={accent ? color.violetSoft : color.hairlineDark}
      strokeWidth={accent ? 0 : 1.5}
    />
    <text
      x={cx}
      y={cy}
      textAnchor="middle"
      dominantBaseline="central"
      fontFamily={fonts.sans}
      fontSize={accent ? 30 : 24}
      fontWeight={accent ? 700 : 540}
      fill={accent ? color.primary : color.onPrimary}
    >
      {label}
    </text>
  </>
);

export const NodeFlow: React.FC<{ source: string; targets: string[]; width?: number; height?: number }> = ({
  source,
  targets,
  width = 940,
  height = 440,
}) => {
  const frame = useCurrentFrame();
  const sx = 180;
  const sy = VB_H / 2;
  const tcx = 720;
  const tw = 240;
  const n = targets.length;
  const ys = targets.map((_, i) => (VB_H / (n + 1)) * (i + 1));

  return (
    <svg width={width} height={height} viewBox={`0 0 ${VB_W} ${VB_H}`}>
      {ys.map((ty, i) => {
        const p = interpolate(frame, [6 + i * 4, 24 + i * 4], [0, 1], clamp);
        const d = `M ${sx + 95} ${sy} C ${sx + 230} ${sy}, ${tcx - tw / 2 - 120} ${ty}, ${tcx - tw / 2} ${ty}`;
        return <path key={i} d={d} fill="none" stroke={color.violetSoft} strokeWidth={2.5} strokeDasharray="2 9" strokeLinecap="round" opacity={p * 0.9} />;
      })}
      <NodeBox cx={sx} cy={sy} w={190} h={96} label={source} accent />
      {targets.map((t, i) => {
        const p = interpolate(frame, [12 + i * 4, 26 + i * 4], [0, 1], clamp);
        return (
          <g key={i} opacity={p} transform={`translate(${(1 - p) * 16},0)`}>
            <NodeBox cx={tcx} cy={ys[i]} w={tw} h={60} label={t} />
          </g>
        );
      })}
    </svg>
  );
};
