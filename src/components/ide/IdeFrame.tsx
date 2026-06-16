import React from "react";
import { AbsoluteFill } from "remotion";
import { color, radius, gap } from "../../theme/tokens";
import { fonts, wght } from "../../theme/fonts";
import { Editor, EditorProps } from "./Editor";
import { ChatPanel, ChatPanelProps } from "./ChatPanel";
import { Terminal, TerminalProps } from "./Terminal";

export type IdeFrameProps = {
  appTitle: string;
  editor: EditorProps;
  chat?: ChatPanelProps;
  terminal?: TerminalProps;
  editorFlex?: number;
  chatFlex?: number;
  padding?: number;
};

const Dot: React.FC<{ c: string }> = ({ c }) => (
  <div style={{ width: 16, height: 16, borderRadius: 8, background: c }} />
);

// Antigravity 스타일 IDE 프레임 — 크롬 + 에디터(+채팅) + 터미널 조립.
export const IdeFrame: React.FC<IdeFrameProps> = ({
  appTitle,
  editor,
  chat,
  terminal,
  editorFlex = 1.35,
  chatFlex = 1,
  padding = 56,
}) => {
  return (
    <AbsoluteFill style={{ background: color.primaryDeep, padding }}>
      {/* 윈도우 크롬 */}
      <div
        style={{
          height: 54,
          background: color.primary,
          borderTopLeftRadius: radius.xl,
          borderTopRightRadius: radius.xl,
          border: `1px solid ${color.hairlineDark}`,
          borderBottom: "none",
          display: "flex",
          alignItems: "center",
          gap: 10,
          padding: "0 20px",
        }}
      >
        <Dot c="#ff5f56" />
        <Dot c="#ffbd2e" />
        <Dot c="#27c93f" />
        <div style={{ marginLeft: 16, fontFamily: fonts.sans, fontSize: 18, color: color.onDarkMute, ...wght(540) }}>
          {appTitle}
        </div>
      </div>

      {/* 본문 */}
      <div
        style={{
          flex: 1,
          display: "flex",
          gap: gap.lg,
          padding: gap.lg,
          background: color.primary,
          border: `1px solid ${color.hairlineDark}`,
          borderTop: "none",
        }}
      >
        <Editor {...editor} flex={editorFlex} />
        {chat && <ChatPanel {...chat} flex={chatFlex} />}
      </div>

      {/* 터미널(선택) */}
      {terminal && <Terminal {...terminal} />}
    </AbsoluteFill>
  );
};
