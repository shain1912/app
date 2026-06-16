import React from "react";
import { useCurrentFrame, useVideoConfig, spring } from "remotion";
import { color, radius, gap } from "../../theme/tokens";
import { fonts, wght } from "../../theme/fonts";
import { Panel } from "./Panel";
import type { ChatMessage } from "./types";

export type ChatPanelProps = {
  title?: string;
  messages: ChatMessage[];
  startFrom?: number; // 첫 말풍선 등장 프레임
  stagger?: number; // 말풍선 간 간격(프레임)
  flex?: number;
};

// AI 채팅 패널 — 말풍선 순차 등장. user=violet-soft, ai=indigo+hairline.
export const ChatPanel: React.FC<ChatPanelProps> = ({
  title = "💬 AI Chat",
  messages,
  startFrom = 6,
  stagger = 16,
  flex,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <Panel title={title} flex={flex}>
      <div style={{ padding: gap.lg, display: "flex", flexDirection: "column", gap: gap.lg }}>
        {messages.map((m, i) => {
          const o = spring({ frame: frame - startFrom - i * stagger, fps, config: { damping: 200 } });
          const isUser = m.variant !== "ai" && m.align === "right";
          return (
            <div
              key={i}
              style={{
                alignSelf: m.align === "right" ? "flex-end" : "flex-start",
                maxWidth: "88%",
                opacity: o,
                transform: `translateY(${(1 - o) * 12}px)`,
              }}
            >
              <div
                style={{
                  fontFamily: fonts.sans,
                  fontSize: 14,
                  color: color.onDarkFaint,
                  marginBottom: 4,
                  textAlign: m.align,
                  ...wght(540),
                }}
              >
                {m.role}
              </div>
              <div
                style={{
                  background: isUser ? color.violetSoft : color.primary,
                  color: isUser ? color.primary : color.onPrimary,
                  border: isUser ? "none" : `1px solid ${color.hairlineDark}`,
                  fontFamily: fonts.sans,
                  fontSize: 22,
                  lineHeight: "32px",
                  padding: "12px 16px",
                  borderRadius: radius.lg,
                  ...wght(460),
                }}
              >
                {m.text}
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
};
