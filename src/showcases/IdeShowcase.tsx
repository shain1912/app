import React from "react";
import { IdeFrame } from "../components/ide";
import { color } from "../theme/tokens";
import type { CodeLine, ChatMessage } from "../components/ide/types";

// 04a 쇼케이스 — 정식 IDE 컴포넌트가 데모와 동일 결과를 내는지 검증용 샘플 데이터.
const S = color.syntax;

const lines: CodeLine[] = [
  [{ t: "# 두 수를 더하는 함수", c: S.comment }],
  [
    { t: "def ", c: S.keyword },
    { t: "add", c: S.func },
    { t: "(a, b):", c: S.ident },
  ],
  [
    { t: "    return ", c: S.keyword },
    { t: "a + b", c: S.ident },
  ],
  [{ t: "", c: S.ident }],
  [
    { t: "print", c: S.func },
    { t: "(", c: S.ident },
    { t: "add", c: S.func },
    { t: "(", c: S.ident },
    { t: "3", c: S.num },
    { t: ", ", c: S.ident },
    { t: "5", c: S.num },
    { t: "))", c: S.ident },
  ],
];

const messages: ChatMessage[] = [
  { role: "나", text: "두 수를 더하는 함수 만들어줘", align: "right", variant: "user" },
  { role: "AI", text: "네 👇 add(a, b) 함수를 만들었어요. 3 + 5 를 실행하면 8 이 나와요.", align: "left", variant: "ai" },
];

export const IdeShowcase: React.FC = () => (
  <IdeFrame
    appTitle="Antigravity 2.0 — main.py"
    editor={{ filename: "main.py", lines, typeFrom: 36, perLine: 7 }}
    chat={{ messages, startFrom: 6, stagger: 16 }}
    terminal={{ command: "python main.py", output: ["8"], revealAt: 84 }}
  />
);
