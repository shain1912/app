import type { CalculateMetadataFunction } from "remotion";

// 빌드된 manifest(오디오 길이로 산정된 duration)를 Remotion 컴포지션 길이에 연결.
// 빌드 단계가 manifest를 컴포지션 입력 props로 주입 → 여기서 길이 확정.
// (fs 미사용: Studio 프리뷰는 브라우저라 props 경유가 안전)
export type EpisodeMeta = { durationInFrames: number; fps: number; width: number; height: number };

export const episodeMetadata =
  <T extends { manifest: EpisodeMeta }>(): CalculateMetadataFunction<T> =>
  ({ props }) => {
    const m = props.manifest;
    return { durationInFrames: m.durationInFrames, fps: m.fps, width: m.width, height: m.height };
  };
