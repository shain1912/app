import "./index.css";
import { Composition } from "remotion";
import { IdeShowcase } from "./showcases/IdeShowcase";
import { VizDetectionShowcase } from "./showcases/VizDetectionShowcase";
import { VizTheoryShowcase } from "./showcases/VizTheoryShowcase";
import {
  OpeningTitleShowcase,
  SectionDividerShowcase,
  CommonBoardShowcase,
  RecapShowcase,
} from "./showcases/CommonShowcases";
import { EditorialShowcaseA, EditorialShowcaseB } from "./showcases/EditorialShowcase";
import { ExplainerShowcase, ChartShowcase, RoadmapShowcase } from "./showcases/ExplainerShowcases";
import { RealDetectionShowcase } from "./showcases/RealDetectionShowcase";
import { Episode, calcEpisodeMeta } from "./episodes/Episode";

const D = { fps: 30, width: 1920, height: 1080 } as const;

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* 04a — IDE */}
      <Composition id="ShowcaseIde" component={IdeShowcase} durationInFrames={120} {...D} />
      {/* 04b — 비전 시각화 */}
      <Composition id="VizDetectionShowcase" component={VizDetectionShowcase} durationInFrames={90} {...D} />
      <Composition id="VizTheoryShowcase" component={VizTheoryShowcase} durationInFrames={150} {...D} />
      {/* 04c — 공통 */}
      <Composition id="OpeningTitleShowcase" component={OpeningTitleShowcase} durationInFrames={90} {...D} />
      <Composition id="SectionDividerShowcase" component={SectionDividerShowcase} durationInFrames={60} {...D} />
      <Composition id="CommonBoardShowcase" component={CommonBoardShowcase} durationInFrames={90} {...D} />
      <Composition id="RecapShowcase" component={RecapShowcase} durationInFrames={90} {...D} />
      {/* 템플릿 카피 — 에디토리얼 (COPY.md 영상 참조) */}
      <Composition id="EditorialShowcaseA" component={EditorialShowcaseA} durationInFrames={90} {...D} />
      <Composition id="EditorialShowcaseB" component={EditorialShowcaseB} durationInFrames={90} {...D} />
      {/* 템플릿 카피 — explainer 패밀리 */}
      <Composition id="ExplainerShowcase" component={ExplainerShowcase} durationInFrames={90} {...D} />
      <Composition id="ChartShowcase" component={ChartShowcase} durationInFrames={90} {...D} />
      <Composition id="RoadmapShowcase" component={RoadmapShowcase} durationInFrames={90} {...D} />
      {/* 실제 모델 출력 — 진짜 이미지 + 진짜 박스 */}
      <Composition id="RealDetectionShowcase" component={RealDetectionShowcase} durationInFrames={90} {...D} />
      {/* 에피소드 — beat→씬, 실제 오디오 길이로 시퀀싱 */}
      <Composition id="Episode" component={Episode} calculateMetadata={calcEpisodeMeta} defaultProps={{ epId: "ep05" }} durationInFrames={300} {...D} />
    </>
  );
};
