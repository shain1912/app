import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { color } from "../../theme/tokens";
import { fonts } from "../../theme/fonts";

// 미니 라인차트 (영상②) — 학습곡선·FPS·정확도 추세. 그려지는 애니 + 끝점 닷.
type Series = { label: string; points: number[]; color?: string };
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const VB_W = 900;
const VB_H = 460;

export const TrendChart: React.FC<{
  series: Series[];
  xLabels?: string[];
  yMax?: number;
  yUnit?: string;
  width?: number;
  height?: number;
}> = ({ series, xLabels, yMax, yUnit = "", width = 900, height = 460 }) => {
  const frame = useCurrentFrame();
  const padL = 64;
  const padR = 40;
  const padT = 56;
  const padB = 54;
  const plotW = VB_W - padL - padR;
  const plotH = VB_H - padT - padB;
  const len = Math.max(...series.map((s) => s.points.length));
  const ymax = yMax ?? Math.max(...series.flatMap((s) => s.points)) * 1.15;
  const X = (i: number) => padL + plotW * (i / (len - 1));
  const Y = (v: number) => padT + plotH * (1 - v / ymax);
  const prog = interpolate(frame, [10, 70], [0, 1], clamp);
  const palette = [color.violetSoft, color.vision.classBox[1], color.vision.classBox[2]];

  return (
    <svg width={width} height={height} viewBox={`0 0 ${VB_W} ${VB_H}`}>
      {/* y 그리드 + 라벨 */}
      {[0, 0.5, 1].map((f, i) => {
        const y = padT + plotH * (1 - f);
        return (
          <g key={i}>
            <line x1={padL} y1={y} x2={VB_W - padR} y2={y} stroke={color.hairlineDark} strokeWidth={1} opacity={0.5} />
            <text x={padL - 14} y={y} textAnchor="end" dominantBaseline="central" fontFamily={fonts.mono} fontSize={18} fill={color.onDarkMute}>
              {Math.round(ymax * f)}
              {yUnit}
            </text>
          </g>
        );
      })}
      {/* x 라벨 */}
      {xLabels?.map((lb, i) => (
        <text key={i} x={X(i)} y={VB_H - padB + 28} textAnchor="middle" fontFamily={fonts.sans} fontSize={18} fill={color.onDarkMute}>
          {lb}
        </text>
      ))}
      {/* 시리즈 */}
      {series.map((s, si) => {
        const c = s.color ?? palette[si % palette.length];
        const d = s.points.map((v, i) => `${i === 0 ? "M" : "L"} ${X(i)} ${Y(v)}`).join(" ");
        const last = s.points.length - 1;
        return (
          <g key={si}>
            <path d={d} fill="none" stroke={c} strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - prog} />
            {prog > 0.96 && <circle cx={X(last)} cy={Y(s.points[last])} r={6} fill={c} />}
            {/* 범례 */}
            <g transform={`translate(${padL + si * 220}, 30)`}>
              <line x1={0} y1={0} x2={26} y2={0} stroke={c} strokeWidth={4} strokeLinecap="round" />
              <text x={34} y={0} dominantBaseline="central" fontFamily={fonts.sans} fontSize={19} fill={color.onPrimary} fontWeight={540}>
                {s.label}
              </text>
            </g>
          </g>
        );
      })}
    </svg>
  );
};
