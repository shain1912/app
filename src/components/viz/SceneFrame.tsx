import React from "react";
import { radius } from "../../theme/tokens";
import { FRAME_W, FRAME_H } from "./types";

// 합성 장면(목업 "사진/영상 프레임") — 실제 이미지는 Step 06에서 대체.
// 황혼 거리: 사람 2 + 자동차 1 실루엣. 오버레이가 이 위에 얹힌다.
export const SceneFrame: React.FC = () => (
  <svg width="100%" height="100%" viewBox={`0 0 ${FRAME_W} ${FRAME_H}`} preserveAspectRatio="none" style={{ position: "absolute", inset: 0, borderRadius: radius.lg }}>
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#3b3666" />
        <stop offset="0.6" stopColor="#5a4f7a" />
        <stop offset="1" stopColor="#2b2740" />
      </linearGradient>
    </defs>
    <rect width={FRAME_W} height={FRAME_H} fill="url(#sky)" />
    {/* 도로 */}
    <polygon points={`${FRAME_W * 0.34},${FRAME_H * 0.55} ${FRAME_W * 0.66},${FRAME_H * 0.55} ${FRAME_W},${FRAME_H} 0,${FRAME_H}`} fill="#262436" />
    {/* 자동차 실루엣 */}
    <g fill="#1d1b2c">
      <rect x="430" y="250" width="230" height="78" rx="14" />
      <rect x="468" y="214" width="150" height="48" rx="16" />
      <circle cx="476" cy="332" r="20" fill="#15131f" />
      <circle cx="612" cy="332" r="20" fill="#15131f" />
    </g>
    {/* 사람 실루엣 2 */}
    {[
      { x: 150, y: 196, s: 1 },
      { x: 236, y: 214, s: 0.86 },
    ].map((p, i) => (
      <g key={i} fill="#1b1929" transform={`translate(${p.x},${p.y}) scale(${p.s})`}>
        <circle cx="22" cy="20" r="18" />
        <rect x="4" y="40" width="36" height="84" rx="14" />
        <rect x="6" y="120" width="14" height="60" rx="6" />
        <rect x="24" y="120" width="14" height="60" rx="6" />
      </g>
    ))}
  </svg>
);
