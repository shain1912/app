import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { color } from "../../theme/tokens";
import { Pt, Skeleton, FRAME_W, FRAME_H } from "./types";

// 포즈 키포인트 + 스켈레톤. 스켈레톤 라인 → 키포인트 순서로 등장.
export const Keypoints: React.FC<{
  points: Pt[];
  skeleton: Skeleton;
  startFrom?: number;
}> = ({ points, skeleton, startFrom = 8 }) => {
  const frame = useCurrentFrame();
  const linesOn = interpolate(frame, [startFrom, startFrom + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <svg width="100%" height="100%" viewBox={`0 0 ${FRAME_W} ${FRAME_H}`} style={{ position: "absolute", inset: 0 }}>
      {skeleton.map(([a, b], i) => {
        const pa = points[a];
        const pb = points[b];
        if (!pa || !pb) return null;
        return (
          <line
            key={i}
            x1={pa.x}
            y1={pa.y}
            x2={pb.x}
            y2={pb.y}
            stroke={color.vision.skeleton}
            strokeWidth={4}
            strokeLinecap="round"
            opacity={linesOn}
          />
        );
      })}
      {points.map((p, i) => {
        const o = interpolate(frame, [startFrom + 8 + i, startFrom + 14 + i], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        return <circle key={i} cx={p.x} cy={p.y} r={6} fill={color.vision.keypoint} stroke={color.primaryDeep} strokeWidth={2} opacity={o} />;
      })}
    </svg>
  );
};
