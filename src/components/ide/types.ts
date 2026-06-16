// IDE 컴포넌트 공통 타입
export type Tok = { t: string; c: string }; // 코드 토큰 (텍스트 + 색)
export type CodeLine = Tok[];
export type ChatMessage = {
  role: string;
  text: string;
  align: "left" | "right";
  variant?: "user" | "ai";
};
