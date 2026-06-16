import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { color } from "../../theme/tokens";
import { fonts } from "../../theme/fonts";

// 여정 로드맵 (영상① 여정 모티프 → 학습 로드맵으로 이식). 마일스톤 닷 + 라벨.
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const VB_W = 1280;
const VB_H = 230;

export const RoadmapPath: React.FC<{
  milestones: { label: string; sub?: string }[];
  activeIndex?: number;
  width?: number;
  height?: number;
}> = ({ milestones, activeIndex = -1, width = 1280, height = 230 }) => {
  const frame = useCurrentFrame();
  const y = 96;
  const x0 = 90;
  const x1 = VB_W - 90;
  const n = milestones.length;
  const X = (i: number) => x0 + ((x1 - x0) * i) / (n - 1);
  const lineProg = interpolate(frame, [6, 50], [0, 1], clamp);

  return (
    <svg width={width} height={height} viewBox={`0 0 ${VB_W} ${VB_H}`}>
      {/* 베이스 라인 */}
      <line x1={x0} y1={y} x2={x1} y2={y} stroke={color.hairlineDark} strokeWidth={3} />
      {/* 진행 라인 */}
      <line x1={x0} y1={y} x2={x0 + (x1 - x0) * lineProg} y2={y} stroke={color.violetSoft} strokeWidth={3} strokeLinecap="round" />
      {milestones.map((m, i) => {
        const appear = interpolate(frame, [10 + i * 5, 22 + i * 5], [0, 1], clamp);
        const active = i === activeIndex;
        const cx = X(i);
        return (
          <g key={i} opacity={appear}>
            <circle cx={cx} cy={y} r={active ? 13 : 9} fill={active ? color.violetSoft : color.primaryDeep} stroke={color.violetSoft} strokeWidth={3} />
            <text x={cx} y={y - 30} textAnchor="middle" fontFamily={fonts.sans} fontSize={22} fill={active ? color.violetSoft : color.onPrimary} fontWeight={active ? 700 : 540}>
              {m.label}
            </text>
            {m.sub && (
              <text x={cx} y={y + 40} textAnchor="middle" fontFamily={fonts.sans} fontSize={16} fill={color.onDarkMute} fontWeight={460}>
                {m.sub}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
};
