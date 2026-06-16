import React from "react";
import { color, radius } from "../../theme/tokens";
import { fonts, wght } from "../../theme/fonts";
import { Highlighted } from "./Highlighted";

// 증거 카드 (영상② 트윗/기사/표 프레임 + 캡션). 벤치마크·논문·실제 모델 출력 제시용.
export const EvidenceCard: React.FC<{
  eyebrow?: string;
  caption: string;
  highlight?: string;
  children: React.ReactNode;
  width?: number;
}> = ({ eyebrow, caption, highlight, children, width = 1000 }) => (
  <div style={{ width, display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
    {eyebrow && (
      <div style={{ fontFamily: fonts.sans, fontSize: 16, color: color.violetSoft, letterSpacing: 3, textTransform: "uppercase", ...wght(600) }}>{eyebrow}</div>
    )}
    <div
      style={{
        width: "100%",
        background: color.primaryDeep,
        border: `1px solid ${color.hairlineDark}`,
        borderRadius: radius.lg,
        padding: 28,
        boxShadow: "0 8px 24px rgba(0,0,0,0.35)",
      }}
    >
      {children}
    </div>
    <div style={{ fontFamily: fonts.sans, fontSize: 22, color: color.onDarkMute, ...wght(460) }}>
      <Highlighted text={caption} word={highlight} color={color.violetSoft} />
    </div>
  </div>
);
