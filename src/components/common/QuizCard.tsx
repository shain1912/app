import React from "react";
import { color, radius, elevation } from "../../theme/tokens";
import { fonts, wght } from "../../theme/fonts";

// 퀴즈 카드 — 브랜드 화이트 캔버스. 정답 공개 시 인디고로 강조.
export const QuizCard: React.FC<{
  question: string;
  options: string[];
  answerIndex?: number;
  reveal?: boolean;
  width?: number;
}> = ({ question, options, answerIndex, reveal = false, width = 900 }) => (
  <div style={{ width, background: color.canvas, borderRadius: radius.lg, padding: "34px 40px", boxShadow: elevation.e2 }}>
    <div
      style={{
        display: "inline-block",
        background: color.primary,
        color: color.onPrimary,
        fontFamily: fonts.sans,
        fontSize: 14,
        letterSpacing: 2,
        padding: "5px 14px",
        borderRadius: radius.full,
        marginBottom: 18,
        ...wght(600),
      }}
    >
      QUIZ
    </div>
    <div style={{ fontFamily: fonts.sans, fontSize: 32, color: color.ink, marginBottom: 24, ...wght(540) }}>{question}</div>
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      {options.map((o, i) => {
        const correct = reveal && i === answerIndex;
        return (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              fontFamily: fonts.sans,
              fontSize: 26,
              color: correct ? color.onPrimary : color.ink,
              background: correct ? color.primary : color.canvasSoft,
              border: `1px solid ${correct ? color.primary : color.hairline}`,
              borderRadius: radius.md,
              padding: "14px 20px",
              ...wght(460),
            }}
          >
            <span
              style={{
                width: 32,
                height: 32,
                borderRadius: radius.full,
                border: `2px solid ${correct ? color.onPrimary : color.inkFaint}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 16,
                color: correct ? color.onPrimary : color.inkMute,
                flexShrink: 0,
              }}
            >
              {String.fromCharCode(65 + i)}
            </span>
            {o}
          </div>
        );
      })}
    </div>
  </div>
);
