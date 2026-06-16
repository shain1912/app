import React from "react";

// 텍스트 내 키워드만 액센트 색으로 (영상① 자막 하이라이트 / 영상② 키워드 헤드라인).
export const Highlighted: React.FC<{ text: string; word?: string; color: string }> = ({ text, word, color }) => {
  if (!word || !text.includes(word)) return <>{text}</>;
  const idx = text.indexOf(word);
  return (
    <>
      {text.slice(0, idx)}
      <span style={{ color }}>{word}</span>
      {text.slice(idx + word.length)}
    </>
  );
};
