import React from "react";
import { color } from "../../theme/tokens";
import { fonts, wght } from "../../theme/fonts";
import { Highlighted } from "./Highlighted";

// 아이브로우 라벨 + 액센트 키워드 헤드라인 (영상② Claudical). 씬/보드에 배치하는 블록.
export const EyebrowHeadline: React.FC<{
  eyebrow: string;
  title: string;
  highlight?: string;
  sub?: string;
  align?: "left" | "center";
}> = ({ eyebrow, title, highlight, sub, align = "left" }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: align === "center" ? "center" : "flex-start", textAlign: align }}>
    <div style={{ fontFamily: fonts.sans, fontSize: 20, color: color.violetSoft, letterSpacing: 3, marginBottom: 16, textTransform: "uppercase", ...wght(600) }}>
      {eyebrow}
    </div>
    <div style={{ fontFamily: fonts.sans, fontSize: 72, lineHeight: 1.02, letterSpacing: -1.6, color: color.onPrimary, ...wght(540) }}>
      <Highlighted text={title} word={highlight} color={color.violetSoft} />
    </div>
    {sub && (
      <div style={{ fontFamily: fonts.sans, fontSize: 28, lineHeight: 1.4, color: color.onDarkMute, marginTop: 22, ...wght(460) }}>{sub}</div>
    )}
  </div>
);
