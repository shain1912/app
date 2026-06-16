// 한글은 폭이 넓어 라벨 배경 크기를 글자별로 추정.
export const textW = (s: string, fs: number): number =>
  [...s].reduce((a, ch) => a + (/[ㄱ-힝]/.test(ch) ? fs : fs * 0.56), 0);
