import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { color, radius } from "../../theme/tokens";
import { fonts, wght } from "../../theme/fonts";

export type TerminalProps = {
  command: string;
  output: string[];
  revealAt?: number; // 출력이 뜨는 프레임
  height?: number;
};

// 터미널 — "$ command" 후 실제 출력 라인(실행 결과 주입) 페이드인.
export const Terminal: React.FC<TerminalProps> = ({ command, output, revealAt = 60, height = 200 }) => {
  const frame = useCurrentFrame();
  const cursorOn = Math.floor(frame / 15) % 2 === 0;
  const o = interpolate(frame, [revealAt, revealAt + 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <div
      style={{
        height,
        background: color.primaryDeep,
        border: `1px solid ${color.hairlineDark}`,
        borderTop: "none",
        borderBottomLeftRadius: radius.xl,
        borderBottomRightRadius: radius.xl,
        padding: "16px 24px",
        fontFamily: fonts.code,
        fontSize: 28,
      }}
    >
      <div style={{ color: color.onDarkMute, fontFamily: fonts.sans, fontSize: 16, marginBottom: 10, ...wght(540) }}>
        ▶ TERMINAL
      </div>
      <div style={{ color: color.syntax.string }}>
        $ <span style={{ color: color.onPrimary }}>{command}</span>
      </div>
      <div style={{ opacity: o, marginTop: 6 }}>
        {output.map((line, i) => (
          <div key={i} style={{ color: color.onPrimary }}>
            {line}
            {i === output.length - 1 && o > 0.5 && cursorOn && (
              <span style={{ color: color.syntax.string }}> ▋</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
