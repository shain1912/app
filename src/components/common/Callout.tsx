import React from "react";
import { color, radius } from "../../theme/tokens";
import { fonts, wght } from "../../theme/fonts";

type Variant = "tip" | "warn" | "info";
const VAR: Record<Variant, { c: string; icon: string; label: string }> = {
  tip: { c: color.violetSoft, icon: "💡", label: "프롬프트 팁" },
  warn: { c: color.vision.confidenceLo, icon: "⚠️", label: "흔한 실수" },
  info: { c: color.vision.classBox[2], icon: "ℹ️", label: "참고" },
};

// 강조 박스 — 팁/실수/참고. 인디고 위에 얹는 작은 컴포넌트.
export const Callout: React.FC<{ variant?: Variant; title?: string; body: string; width?: number }> = ({
  variant = "tip",
  title,
  body,
  width = 760,
}) => {
  const v = VAR[variant];
  return (
    <div
      style={{
        width,
        background: color.primary,
        border: `1px solid ${v.c}`,
        borderLeft: `6px solid ${v.c}`,
        borderRadius: radius.md,
        padding: "20px 26px",
      }}
    >
      <div style={{ fontFamily: fonts.sans, fontSize: 22, color: v.c, marginBottom: 8, ...wght(600) }}>
        {v.icon} {title ?? v.label}
      </div>
      <div style={{ fontFamily: fonts.sans, fontSize: 26, lineHeight: 1.5, color: color.onPrimary, ...wght(460) }}>{body}</div>
    </div>
  );
};
