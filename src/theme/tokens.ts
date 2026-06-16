// 확정 디자인 토큰 — DESIGN.md (Superhumon 브랜드) 충실 반영.
// 3캔버스: 인디고 네이비(주 강의면) / 화이트(밝은 카드) / 딥틸(마무리 밴드).
// 모든 컴포넌트는 색/타이포/간격을 여기서만 가져온다(하드코딩 금지).

export const color = {
  // 브랜드 — 인디고
  primary: "#1b1938", // 주 강의 캔버스 · 버튼
  primaryDeep: "#0e0c1f", // 더 깊은 네이비(에디터 본문·그라데이션 끝)
  violetSoft: "#c9b4fa", // 히어로 핀 버튼·분위기 배경
  // 브랜드 — 틸 (마무리 밴드)
  tealDeep: "#0e3030",
  tealMid: "#155555",
  // 표면 (라이트)
  canvas: "#ffffff",
  canvasSoft: "#fafaf8",
  hairline: "#e8e4dd", // 라이트면 1px 보더(웜그레이)
  hairlineDark: "#3f3a52", // 다크면 1px 보더
  // 텍스트
  ink: "#292827", // 본문(웜 다크그레이, 순흑 금지)
  inkMute: "#73706d",
  inkFaint: "#9a9794",
  onPrimary: "#ffffff", // 네이비/틸 위 텍스트
  onDarkMute: "rgba(255,255,255,0.66)",
  onDarkFaint: "rgba(255,255,255,0.40)",

  // 코드 구문 강조 — 인디고 캔버스에 맞춘 brand-내 팔레트(violet/teal/sky/웜그레이)
  syntax: {
    keyword: "#c9b4fa", // violet-soft
    func: "#a9c8ff", // sky tint
    string: "#6fd0c4", // teal tint
    num: "#d9c2ff", // light violet
    comment: "rgba(255,255,255,0.40)",
    ident: "#e9e6f5", // near-white indigo
  },

  // 비전 데이터-오버레이 팔레트 (기능적 예외: 클래스 구분엔 범주형 색 필요 — §주석 참고)
  vision: {
    classBox: ["#c9b4fa", "#6fd0c4", "#a9c8ff", "#e8b04d", "#ff8fa3", "#7fe3a0", "#b58cff", "#ffd166"],
    mask: "#a9c8ff",
    maskAlpha: 0.42,
    keypoint: "#6fd0c4",
    skeleton: "#c9b4fa",
    track: "#b58cff",
    confidenceHi: "#7fe3a0",
    confidenceLo: "#e8b04d",
  },
} as const;
// 주: DESIGN.md는 인디고/violet/틸/웜그레이 외 액센트 추가를 금지하지만,
//     객체탐지 박스·클래스 구분은 범주형 색이 기능상 필수라 위 vision 팔레트만 예외로 허용.
//     UI 크롬(프레임·텍스트·버튼)은 100% 브랜드 색만 사용한다.

// 타이포 — DESIGN.md 스케일. weight는 sub-default(460/540/600) 시그니처.
// 비디오(1920×1080)용 code 토큰은 브랜드에 없어 추가(주석 표기).
export const type = {
  displayXxl: { size: 64, weight: 540, line: 0.96, tracking: 0 },
  displayXl: { size: 48, weight: 460, line: 0.96, tracking: -1.32 },
  displayLg: { size: 28, weight: 540, line: 1.14, tracking: -0.63 },
  displayMd: { size: 22, weight: 460, line: 1.1, tracking: -0.315 },
  headingLg: { size: 20, weight: 460, line: 1.2, tracking: -0.4 },
  bodyLg: { size: 18, weight: 540, line: 1.5, tracking: -0.135 },
  bodyMd: { size: 16, weight: 460, line: 1.5, tracking: 0 },
  bodyStrong: { size: 18.72, weight: 700, line: 1.5, tracking: 0 },
  caption: { size: 14, weight: 460, line: 1.4, tracking: 0 },
  micro: { size: 12, weight: 540, line: 1.4, tracking: 0 },
  // 비디오 전용(브랜드 외 추가)
  code: { size: 30, weight: 460, line: 1.55, tracking: 0 },
  codeSm: { size: 24, weight: 460, line: 1.5, tracking: 0 },
} as const;

// 간격 — 8px 베이스 + 명명 토큰
export const space = (n: number): number => n * 8;
export const gap = {
  xxs: 2, xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32, huge: 64,
} as const;

// 라운드
export const radius = {
  xs: 4, sm: 6, md: 8, lg: 12, xl: 16, full: 9999,
} as const;

// 엘리베이션
export const elevation = {
  e0: "none",
  e1: "0 1px 3px rgba(0,0,0,0.08)",
  e2: "0 8px 24px rgba(0,0,0,0.12)",
} as const;

// 캔버스 상수
export const layout = {
  width: 1920, height: 1080, fps: 30, safe: 64, radius: radius.lg,
} as const;

export const classColor = (i: number): string =>
  color.vision.classBox[i % color.vision.classBox.length];
