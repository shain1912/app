import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring } from "remotion";
import { color, radius } from "../../theme/tokens";
import { fonts, wght } from "../../theme/fonts";

// 편 마무리 — 브랜드 딥틸 밴드(닫는 코드). 정리 3줄 + 다음 편 핀.
export const RecapBand: React.FC<{ points: string[]; nextEp?: { no: number; title: string } }> = ({ points, nextEp }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ background: color.tealDeep, justifyContent: "center", padding: "0 140px" }}>
      <div style={{ fontFamily: fonts.sans, fontSize: 28, color: "#7fd4c8", letterSpacing: 2, marginBottom: 22, ...wght(600) }}>
        이번 편 정리
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 22, marginBottom: 50 }}>
        {points.map((p, i) => {
          const o = spring({ frame: frame - i * 8, fps, config: { damping: 200 } });
          return (
            <div key={i} style={{ display: "flex", gap: 18, alignItems: "flex-start", opacity: o, transform: `translateX(${(1 - o) * 16}px)` }}>
              <span style={{ color: color.violetSoft, fontFamily: fonts.sans, fontSize: 44, lineHeight: 1, ...wght(700) }}>·</span>
              <span style={{ fontFamily: fonts.sans, fontSize: 44, lineHeight: 1.25, color: color.onPrimary, ...wght(540) }}>{p}</span>
            </div>
          );
        })}
      </div>
      {nextEp && (
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <span style={{ fontFamily: fonts.sans, fontSize: 24, color: "rgba(255,255,255,0.7)", ...wght(460) }}>다음 편</span>
          <div style={{ background: color.canvas, color: color.tealDeep, fontFamily: fonts.sans, fontSize: 26, padding: "12px 26px", borderRadius: radius.full, ...wght(600) }}>
            EP {nextEp.no} · {nextEp.title}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
