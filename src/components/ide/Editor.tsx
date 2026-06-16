import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { color } from "../../theme/tokens";
import { fonts } from "../../theme/fonts";
import { Panel } from "./Panel";
import type { CodeLine } from "./types";

export type EditorProps = {
  filename: string;
  lines: CodeLine[];
  typeFrom?: number; // 줄 등장 시작 프레임
  perLine?: number; // 줄당 프레임
  fontSize?: number;
  showCursor?: boolean;
  flex?: number;
};

// 코드 에디터 — 줄별 타이핑 등장. 토큰은 호출부에서 색 지정(theme.syntax 사용).
export const Editor: React.FC<EditorProps> = ({
  filename,
  lines,
  typeFrom = 0,
  perLine = 7,
  fontSize = 30,
  showCursor = true,
  flex,
}) => {
  const frame = useCurrentFrame();
  const cursorOn = Math.floor(frame / 15) % 2 === 0;
  return (
    <Panel title={filename} flex={flex}>
      <div
        style={{
          fontFamily: fonts.code,
          fontSize,
          lineHeight: `${Math.round(fontSize * 1.53)}px`,
          padding: "18px 8px",
        }}
      >
        {lines.map((line, i) => {
          const appear = interpolate(
            frame,
            [typeFrom + i * perLine, typeFrom + i * perLine + 6],
            [0, 1],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
          );
          const isLast = i === lines.length - 1;
          return (
            <div
              key={i}
              style={{ display: "flex", opacity: appear, transform: `translateX(${(1 - appear) * 14}px)` }}
            >
              <span
                style={{
                  width: 54,
                  color: color.hairlineDark,
                  textAlign: "right",
                  paddingRight: 22,
                  userSelect: "none",
                }}
              >
                {i + 1}
              </span>
              <span style={{ whiteSpace: "pre" }}>
                {line.map((tok, j) => (
                  <span key={j} style={{ color: tok.c }}>
                    {tok.t}
                  </span>
                ))}
                {isLast && showCursor && appear > 0.9 && cursorOn && (
                  <span style={{ color: color.violetSoft }}>▋</span>
                )}
              </span>
            </div>
          );
        })}
      </div>
    </Panel>
  );
};
