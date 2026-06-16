import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { color, classColor } from "../../theme/tokens";
import { Mask, FRAME_W, FRAME_H } from "./types";

// 인스턴스 분할 마스크(폴리곤) 오버레이. 클래스 색 + 반투명.
export const MaskOverlay: React.FC<{ masks: Mask[]; startFrom?: number; stagger?: number }> = ({
  masks,
  startFrom = 8,
  stagger = 8,
}) => {
  const frame = useCurrentFrame();
  return (
    <svg width="100%" height="100%" viewBox={`0 0 ${FRAME_W} ${FRAME_H}`} style={{ position: "absolute", inset: 0 }}>
      {masks.map((m, i) => {
        const o = interpolate(frame, [startFrom + i * stagger, startFrom + i * stagger + 12], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const col = classColor(m.cls);
        const pts = m.poly.map((p) => `${p.x},${p.y}`).join(" ");
        return (
          <polygon
            key={i}
            points={pts}
            fill={col}
            fillOpacity={color.vision.maskAlpha * o}
            stroke={col}
            strokeOpacity={o}
            strokeWidth={2.5}
          />
        );
      })}
    </svg>
  );
};
