import React from "react";
import { useCurrentFrame, useVideoConfig, spring } from "remotion";
import { color, classColor } from "../../theme/tokens";
import { fonts } from "../../theme/fonts";
import { Box, FRAME_W, FRAME_H } from "./types";
import { textW } from "./util";

// 객체 탐지 박스 + 클래스/신뢰도 라벨. 박스별 팝인.
// vw/vh: 박스 좌표계(실제 이미지 픽셀 크기). 기본은 합성 SceneFrame 크기.
export const BoxOverlay: React.FC<{ boxes: Box[]; vw?: number; vh?: number; startFrom?: number; stagger?: number }> = ({
  boxes,
  vw = FRAME_W,
  vh = FRAME_H,
  startFrom = 8,
  stagger = 8,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scale = vw / FRAME_W; // 라벨 글자/두께를 좌표계에 맞춰 보정
  const fs = 18 * scale;
  const lh = 26 * scale;
  return (
    <svg width="100%" height="100%" viewBox={`0 0 ${vw} ${vh}`} preserveAspectRatio="none" style={{ position: "absolute", inset: 0 }}>
      {boxes.map((b, i) => {
        const p = spring({ frame: frame - startFrom - i * stagger, fps, config: { damping: 200 } });
        const col = classColor(b.cls);
        const label = `${b.label} ${b.score.toFixed(2)}`;
        const lw = textW(label, fs) + 16 * scale;
        return (
          <g key={i} opacity={p}>
            <rect x={b.x} y={b.y} width={b.w} height={b.h} fill="none" stroke={col} strokeWidth={3 * scale} rx={6 * scale} />
            <rect x={b.x - 1.5 * scale} y={b.y - lh} width={lw} height={lh} fill={col} rx={4 * scale} />
            <text x={b.x + 7 * scale} y={b.y - 7 * scale} fontFamily={fonts.sans} fontSize={fs} fontWeight={600} fill={color.primaryDeep}>
              {label}
            </text>
          </g>
        );
      })}
    </svg>
  );
};
