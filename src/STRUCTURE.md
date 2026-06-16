# app/src 프로덕션 구조

```
src/
  theme/
    tokens.ts      ✅ 확정 디자인 토큰 (색·비전팔레트·타이포·간격·레이아웃)
    fonts.ts       ✅ 폰트 로드 (NotoSansKR+JetBrainsMono, weight/subset 제한)
  components/      ⬜ Step 04
    ide/           — IdeFrame, Editor, ChatPanel, Terminal
    viz/           — PixelGrid, KernelSlide, BoxOverlay, MaskOverlay, Keypoints, TrackPath, IoU, NMS
    common/        — OpeningTitle, SectionDivider, Callout, QuizCard, Recap, Outro, CaptionTrack
  episodes/        ⬜ Step 05
    spec.ts        — 에피소드 스펙 Zod 스키마 (beat 최소개수 강제)
    ep01/ ...      — 편별 스펙·데이터
  Root.tsx         — 컴포지션 등록
  demo/            📦 데모 스파이크 (참고용, IdeFrame/KernelViz/theme 임시본)
```

- 데모(`demo/`)는 참고용으로 보존. 정식 컴포넌트는 `components/`에서 `theme/tokens` 기반으로 재작성(Step 04).
- 모든 색/간격/폰트는 `theme/`에서만 가져온다(하드코딩 금지) → 33편 일관성 보장.
