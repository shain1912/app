import React from "react";
import { AbsoluteFill } from "remotion";
import { color } from "../../theme/tokens";
import { fonts, wght } from "../../theme/fonts";
import { Highlighted } from "../editorial/Highlighted";

// 모션그래픽 explainer 씬 (영상①) — 흐린 그리드 배경 + 상단 헤드라인 + 중앙 다이어그램 스테이지.
// 영상①은 라이트지만 브랜드에 맞춰 인디고 + 흐린 바이올렛 그리드로 이식.
export const ExplainerScene: React.FC<{
  eyebrow?: string;
  title: string;
  highlight?: string;
  children: React.ReactNode;
}> = ({ eyebrow, title, highlight, children }) => (
  <AbsoluteFill style={{ background: color.primaryDeep }}>
    {/* 흐린 그리드 */}
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundImage: `linear-gradient(${color.hairlineDark}40 1px, transparent 1px), linear-gradient(90deg, ${color.hairlineDark}40 1px, transparent 1px)`,
        backgroundSize: "46px 46px",
        maskImage: "radial-gradient(120% 90% at 50% 40%, black 55%, transparent 100%)",
      }}
    />
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", padding: "72px 64px" }}>
      {eyebrow && (
        <div style={{ fontFamily: fonts.sans, fontSize: 20, color: color.violetSoft, letterSpacing: 3, textTransform: "uppercase", marginBottom: 14, ...wght(600) }}>
          {eyebrow}
        </div>
      )}
      <div style={{ fontFamily: fonts.sans, fontSize: 52, color: color.onPrimary, letterSpacing: -1, textAlign: "center", marginBottom: 8, ...wght(540) }}>
        <Highlighted text={title} word={highlight} color={color.violetSoft} />
      </div>
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", width: "100%" }}>{children}</div>
    </div>
  </AbsoluteFill>
);
