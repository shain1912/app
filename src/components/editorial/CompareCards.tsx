import React from "react";
import { color, radius } from "../../theme/tokens";
import { fonts, wght } from "../../theme/fonts";

type Side = { tag: string; title: string; body: string; accent?: string };

// A/B 비교 카드 (영상② Eureka vs Anthropic). 모델/방식 비교에 사용.
export const CompareCards: React.FC<{ left: Side; right: Side; verdict?: string; width?: number }> = ({
  left,
  right,
  verdict,
  width = 880,
}) => (
  <div style={{ width, display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
    <div style={{ display: "flex", alignItems: "stretch", gap: 0, width: "100%" }}>
      <Card side={left} accent={left.accent ?? color.vision.classBox[2]} />
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "0 20px" }}>
        <div
          style={{
            width: 56,
            height: 56,
            borderRadius: radius.full,
            background: color.primaryDeep,
            border: `1px solid ${color.hairlineDark}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: fonts.sans,
            fontSize: 20,
            color: color.violetSoft,
            ...wght(700),
          }}
        >
          VS
        </div>
      </div>
      <Card side={right} accent={right.accent ?? color.vision.classBox[1]} />
    </div>
    {verdict && (
      <div style={{ fontFamily: fonts.sans, fontSize: 22, color: color.onDarkMute, ...wght(540) }}>{verdict}</div>
    )}
  </div>
);

const Card: React.FC<{ side: Side; accent: string }> = ({ side, accent }) => (
  <div
    style={{
      flex: 1,
      background: color.primary,
      border: `1px solid ${color.hairlineDark}`,
      borderTop: `3px solid ${accent}`,
      borderRadius: radius.lg,
      padding: "24px 28px",
      display: "flex",
      flexDirection: "column",
      gap: 10,
    }}
  >
    <div style={{ fontFamily: fonts.sans, fontSize: 15, color: accent, letterSpacing: 2, textTransform: "uppercase", ...wght(600) }}>{side.tag}</div>
    <div style={{ fontFamily: fonts.sans, fontSize: 30, color: color.onPrimary, letterSpacing: -0.5, ...wght(540) }}>{side.title}</div>
    <div style={{ fontFamily: fonts.sans, fontSize: 22, lineHeight: 1.45, color: color.onDarkMute, ...wght(460) }}>{side.body}</div>
  </div>
);
