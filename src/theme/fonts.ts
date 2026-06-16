// 폰트 — DESIGN.md: 디스플레이/UI는 Inter Variable(Super Sans VF 대체),
// sub-default weight(460/540/600)가 브랜드 시그니처. 한국어는 NotoSansKR, 코드는 JetBrainsMono.
// weight/subset 제한으로 네트워크 요청 최소화.
import type { CSSProperties } from "react";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadKR } from "@remotion/google-fonts/NotoSansKR";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";

const inter = loadInter("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["latin"],
  ignoreTooManyRequestsWarning: true,
}).fontFamily;

const kr = loadKR("normal", {
  weights: ["400", "500", "700"],
  subsets: ["korean", "latin"],
  ignoreTooManyRequestsWarning: true,
}).fontFamily;

const mono = loadMono("normal", {
  weights: ["400", "700"],
  subsets: ["latin"],
  ignoreTooManyRequestsWarning: true,
}).fontFamily;

export const fonts = {
  // 라틴 디스플레이/UI(Inter) + 한글(NotoSansKR) 폴백 체인
  sans: `${inter}, ${kr}, sans-serif`,
  kr, // 한국어 전용(나레이션 자막 등)
  mono, // 코드 ASCII
  code: `${mono}, ${kr}, monospace`,
} as const;

// Inter는 가변축 — sub-default weight를 fontVariationSettings로 적용.
// (정적 인스턴스 환경에선 가장 가까운 weight로 라운딩됨)
export const wght = (w: number): CSSProperties => ({
  fontWeight: w >= 700 ? 700 : w >= 540 ? 600 : w >= 460 ? 500 : 400,
  fontVariationSettings: `"wght" ${w}`,
});
