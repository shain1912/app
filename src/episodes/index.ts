import type { EpisodeSpec } from "./spec";
import { ep05 } from "./ep05";

// 에피소드 레지스트리 — 파이프라인이 id로 스펙을 찾는다.
export const registry: Record<string, EpisodeSpec> = {
  ep05,
};

export * from "./spec";
