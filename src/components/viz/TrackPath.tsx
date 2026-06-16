import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { color, classColor } from "../../theme/tokens";
import { fonts } from "../../theme/fonts";
import { Track, FRAME_W, FRAME_H } from "./types";

// 멀티오브젝트 추적 — 이동 궤적(trail) + 현재 박스 + ID 배지.
export const TrackPath: React.FC<{ tracks: Track[]; startFrom?: number }> = ({ tracks, startFrom = 6 }) => {
  const frame = useCurrentFrame();
  return (
    <svg width="100%" height="100%" viewBox={`0 0 ${FRAME_W} ${FRAME_H}`} style={{ position: "absolute", inset: 0 }}>
      {tracks.map((t, i) => {
        const col = classColor(t.cls);
        const reveal = interpolate(frame, [startFrom, startFrom + 30], [0, t.path.length], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        const n = Math.max(2, Math.floor(reveal));
        const pts = t.path.slice(0, n);
        return (
          <g key={i}>
            {/* 궤적 */}
            <polyline points={pts.map((p) => `${p.x},${p.y}`).join(" ")} fill="none" stroke={color.vision.track} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" opacity={0.85} />
            {pts.map((p, j) => (
              <circle key={j} cx={p.x} cy={p.y} r={3} fill={color.vision.track} opacity={(j + 1) / pts.length} />
            ))}
            {/* 현재 박스 + ID */}
            <rect x={t.box.x} y={t.box.y} width={t.box.w} height={t.box.h} fill="none" stroke={col} strokeWidth={2.5} rx={6} />
            <rect x={t.box.x - 1} y={t.box.y - 24} width={54} height={24} fill={col} rx={4} />
            <text x={t.box.x + 7} y={t.box.y - 7} fontFamily={fonts.sans} fontSize={16} fontWeight={700} fill={color.primaryDeep}>
              ID {t.id}
            </text>
          </g>
        );
      })}
    </svg>
  );
};
