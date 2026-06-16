import React from "react";
import { AbsoluteFill } from "remotion";
import { color, gap } from "../theme/tokens";
import { fonts, wght } from "../theme/fonts";
import { EyebrowHeadline, StatCallout, CompareCards, EvidenceCard } from "../components/editorial";
import { CaptionTrack } from "../components/common";

export const EditorialShowcaseA: React.FC = () => (
  <AbsoluteFill style={{ background: color.primaryDeep, flexDirection: "column", padding: 72, gap: 44 }}>
    <EyebrowHeadline eyebrow="PHASE 2 · 객체 탐지" title="YOLO26는 왜 더 빠른가" highlight="더 빠른가" />
    <div style={{ display: "flex", gap: gap.xl, alignItems: "flex-start" }}>
      <CompareCards
        width={860}
        left={{ tag: "YOLO", title: "YOLO26", body: "NMS-free 엔드투엔드. CPU에서도 빠르고 배포가 간단." }}
        right={{ tag: "DETR", title: "RF-DETR", body: "트랜스포머(DINOv2) 백본. 최고 정확도, 상대적으로 무거움." }}
        verdict="실시간 · 엣지 → YOLO26   ·   최고 정확도 → RF-DETR"
      />
      <div style={{ display: "flex", flexDirection: "column", gap: gap.lg }}>
        <StatCallout value="43%" delta={{ dir: "up", text: "CPU" }} label="CPU 추론 속도 향상" width={420} />
        <StatCallout value="1-step" label="NMS 후처리 제거(엔드투엔드)" width={420} />
      </div>
    </div>
  </AbsoluteFill>
);

const Th: React.FC<{ children: React.ReactNode; right?: boolean }> = ({ children, right }) => (
  <th style={{ fontFamily: fonts.sans, fontSize: 22, color: color.onDarkMute, textAlign: right ? "right" : "left", padding: "10px 18px", borderBottom: `1px solid ${color.hairlineDark}`, ...wght(600) }}>
    {children}
  </th>
);
const Td: React.FC<{ children: React.ReactNode; right?: boolean; hi?: boolean }> = ({ children, right, hi }) => (
  <td style={{ fontFamily: right ? fonts.mono : fonts.sans, fontSize: 26, color: hi ? color.violetSoft : color.onPrimary, textAlign: right ? "right" : "left", padding: "14px 18px", ...wght(hi ? 700 : 460) }}>
    {children}
  </td>
);

const Bench: React.FC = () => (
  <table style={{ width: "100%", borderCollapse: "collapse" }}>
    <thead>
      <tr>
        <Th>모델</Th>
        <Th right>mAP</Th>
        <Th right>CPU FPS</Th>
        <Th right>파라미터</Th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <Td>YOLO11-n</Td>
        <Td right>39.5</Td>
        <Td right>52</Td>
        <Td right>2.6M</Td>
      </tr>
      <tr style={{ background: `${color.violetSoft}1a` }}>
        <Td hi>YOLO26-n</Td>
        <Td right hi>40.3</Td>
        <Td right hi>74</Td>
        <Td right hi>2.4M</Td>
      </tr>
      <tr>
        <Td>RF-DETR-n</Td>
        <Td right>42.1</Td>
        <Td right>21</Td>
        <Td right>29M</Td>
      </tr>
    </tbody>
  </table>
);

export const EditorialShowcaseB: React.FC = () => (
  <AbsoluteFill style={{ background: color.primaryDeep, alignItems: "center", justifyContent: "center", padding: 72 }}>
    <EvidenceCard
      eyebrow="EVIDENCE · BENCHMARK"
      caption="YOLO26-n은 비슷한 정확도에서 CPU 추론이 가장 빠릅니다"
      highlight="CPU 추론이 가장 빠릅니다"
      width={1080}
    >
      <Bench />
    </EvidenceCard>
    <CaptionTrack text="YOLO26는 NMS-free라 후처리 없이 바로 결과가 나옵니다." highlight="NMS-free" />
  </AbsoluteFill>
);
