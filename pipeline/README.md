# 파이프라인 (Step 05 골격)

한 편을 빌드: 스펙 검증 → TTS → 모델 실행 → 자막 → duration → eval → manifest.
**실제 TTS/모델은 Step 06에서 교체** (지금은 결정적 목업).

## 실행
```bash
cd app
npm run ep ep05          # 또는: npx tsx pipeline/build-episode.ts ep05
```

## 산출물
- `artifacts/<ep>/audio/*.json` — (목업) TTS 길이 + 단어 타임스탬프
- `artifacts/<ep>/models/*.json` — (목업) 모델 출력(박스/마스크/키포인트)
- `artifacts/<ep>/captions.json` — 자막 큐
- `artifacts/<ep>/manifest.json` — 종단 추적(길이·durationInFrames·eval·상태)
- `logs/episodes/<ep>/pipeline.jsonl` — 단계별 구조화 로그

## 모듈
- `paths.ts` ROOT/디렉토리 · `logger.ts` JSONL 로거 · `runners.ts` 목업 TTS+모델
- `captions.ts` 자막 생성 · `evals.ts` 자동검증 · `manifest.ts` 매니페스트 · `build-episode.ts` 오케스트레이터
- 스펙 스키마: `src/episodes/spec.ts` (Zod, beat 최소개수 강제)

## 자동검증(eval) — 피드백 루프
- **duration**: 25분 ±2분, 벗어나면 warn + 액션(대본확장/트림)
- **exec**: 모델 beat 전부 성공
- **glossary**: 용어집 금지어 스캔(예: 검출→탐지)
- **overflow**: 렌더 단계 어서션(Step 06)
- **beat 최소개수**: Zod 스키마가 파싱 단계에서 강제(theory≥1·codeLoop≥2·footage≥2)

> 주: TS 타입체크는 `src`만(루트 tsconfig). 파이프라인은 tsx 런타임으로 실행/검증.
