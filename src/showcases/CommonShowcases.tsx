import React from "react";
import { AbsoluteFill } from "remotion";
import { color, gap } from "../theme/tokens";
import { fonts, wght } from "../theme/fonts";
import { OpeningTitle, SectionDivider, Callout, QuizCard, RecapBand, CaptionTrack } from "../components/common";

export const OpeningTitleShowcase: React.FC = () => (
  <AbsoluteFill>
    <OpeningTitle
      epNo={5}
      total={33}
      phase="PHASE 2 · 객체 탐지"
      title="YOLO26로 첫 객체 탐지"
      objective="사진 한 장에서 사람과 자동차를 찾아 박스로 표시해봅니다. 단 5줄이면 됩니다."
    />
    <CaptionTrack text="이번 편에서는 YOLO26으로 객체 탐지를 직접 해보겠습니다." />
  </AbsoluteFill>
);

export const SectionDividerShowcase: React.FC = () => <SectionDivider index={2} title="객체 탐지" />;

export const CommonBoardShowcase: React.FC = () => (
  <AbsoluteFill style={{ background: color.primaryDeep, flexDirection: "column", alignItems: "center", padding: 56 }}>
    <div style={{ fontFamily: fonts.sans, fontSize: 38, color: color.onPrimary, marginBottom: 36, letterSpacing: -0.6, ...wght(540) }}>
      공통 컴포넌트 — 콜아웃 · 화이트 퀴즈카드 · 자막
    </div>
    <div style={{ display: "flex", gap: gap.xxl, alignItems: "flex-start" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: gap.lg }}>
        <Callout variant="tip" body="원하는 클래스만 찾으려면 classes=[0] 처럼 인덱스로 필터하세요." />
        <Callout variant="warn" body="conf 값을 너무 낮추면 오탐(없는 걸 있다고)이 늘어납니다." />
      </div>
      <QuizCard
        question="YOLO26에서 탐지 신뢰도를 조절하는 인자는?"
        options={["conf", "iou", "imgsz", "device"]}
        answerIndex={0}
        reveal
      />
    </div>
    <CaptionTrack text="신뢰도(conf)와 IoU 임계값으로 결과를 다듬을 수 있어요." />
  </AbsoluteFill>
);

export const RecapShowcase: React.FC = () => (
  <RecapBand
    points={[
      "YOLO26로 5줄이면 객체 탐지 끝",
      "결과는 박스 · 클래스 · 신뢰도로 구성",
      "Supervision으로 깔끔하게 시각화",
    ]}
    nextEp={{ no: 6, title: "결과 다루기" }}
  />
);
