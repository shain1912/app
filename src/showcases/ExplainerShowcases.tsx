import React from "react";
import { AbsoluteFill } from "remotion";
import { color, gap } from "../theme/tokens";
import { fonts, wght } from "../theme/fonts";
import { ExplainerScene, NodeFlow, LineIcon, IconName, TrendChart, ChapterMarker, RoadmapPath } from "../components/explainer";

// ① explainer 씬 + 노드 fan-out + 라인아이콘 스트립
const ICONS: { name: IconName; label: string }[] = [
  { name: "image", label: "입력" },
  { name: "target", label: "탐지" },
  { name: "layers", label: "특징" },
  { name: "box", label: "박스" },
  { name: "play", label: "결과" },
];

export const ExplainerShowcase: React.FC = () => (
  <ExplainerScene eyebrow="PHASE 2 · 객체 탐지" title="YOLO26 하나로 여러 일을" highlight="여러 일을">
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 28 }}>
      <NodeFlow source="YOLO26" targets={["객체 탐지", "인스턴스 분할", "포즈 추정", "OBB 회전박스"]} />
      <div style={{ display: "flex", gap: 40 }}>
        {ICONS.map((ic) => (
          <div key={ic.name} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
            <LineIcon name={ic.name} size={44} />
            <span style={{ fontFamily: fonts.sans, fontSize: 16, color: color.onDarkMute, ...wght(540) }}>{ic.label}</span>
          </div>
        ))}
      </div>
    </div>
  </ExplainerScene>
);

// ② 라인차트 + 챕터 마커
export const ChartShowcase: React.FC = () => (
  <AbsoluteFill style={{ background: color.primaryDeep, flexDirection: "column", alignItems: "center", padding: 64 }}>
    <div style={{ fontFamily: fonts.sans, fontSize: 36, color: color.onPrimary, marginBottom: 20, letterSpacing: -0.6, ...wght(540) }}>
      학습 곡선 — train vs val loss
    </div>
    <TrendChart
      width={1000}
      height={500}
      yMax={2.6}
      xLabels={["1", "5", "10", "15", "20 epoch"]}
      series={[
        { label: "train loss", points: [2.4, 1.1, 0.72, 0.52, 0.42] },
        { label: "val loss", points: [2.5, 1.32, 0.94, 0.82, 0.78] },
      ]}
    />
    <ChapterMarker number={5} title="학습 곡선 읽는 법" />
  </AbsoluteFill>
);

// ③ 학습 로드맵
export const RoadmapShowcase: React.FC = () => (
  <AbsoluteFill style={{ background: color.primaryDeep, flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 64, gap: gap.xxl }}>
    <div style={{ fontFamily: fonts.sans, fontSize: 40, color: color.onPrimary, letterSpacing: -0.8, ...wght(540) }}>33편 학습 로드맵</div>
    <RoadmapPath
      width={1500}
      height={260}
      activeIndex={2}
      milestones={[
        { label: "환경", sub: "1–2" },
        { label: "이미지·영상", sub: "3–4" },
        { label: "탐지", sub: "5–11" },
        { label: "분할", sub: "12–16" },
        { label: "추적", sub: "17–20" },
        { label: "포즈", sub: "21–25" },
        { label: "응용·배포", sub: "26–33" },
      ]}
    />
  </AbsoluteFill>
);
