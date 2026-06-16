import React from "react";
import { color, radius } from "../../theme/tokens";
import { fonts, wght } from "../../theme/fonts";

// 제목 달린 패널 (Editor / ChatPanel 공용)
export const Panel: React.FC<{
  title: string;
  flex?: number;
  children: React.ReactNode;
}> = ({ title, flex, children }) => (
  <div
    style={{
      flex,
      background: color.primaryDeep,
      border: `1px solid ${color.hairlineDark}`,
      borderRadius: radius.lg,
      display: "flex",
      flexDirection: "column",
      overflow: "hidden",
    }}
  >
    <div
      style={{
        padding: "12px 18px",
        fontFamily: fonts.sans,
        fontSize: 18,
        color: color.onDarkMute,
        borderBottom: `1px solid ${color.hairlineDark}`,
        background: color.primary,
        ...wght(460),
      }}
    >
      {title}
    </div>
    <div style={{ flex: 1, minHeight: 0 }}>{children}</div>
  </div>
);
