import React from "react";
import { AbsoluteFill } from "remotion";
import { color, radius, gap } from "../theme/tokens";
import { fonts, wght } from "../theme/fonts";
import {
  SceneFrame,
  BoxOverlay,
  MaskOverlay,
  Keypoints,
  TrackPath,
  Box,
  Mask,
  Track,
  Skeleton,
  Pt,
} from "../components/viz";

const CELL_W = 648;
const CELL_H = 360; // 720:400 비율 유지

const boxes: Box[] = [
  { x: 144, y: 196, w: 60, h: 186, label: "사람", score: 0.94, cls: 2 },
  { x: 230, y: 212, w: 54, h: 160, label: "사람", score: 0.88, cls: 2 },
  { x: 424, y: 206, w: 244, h: 150, label: "자동차", score: 0.96, cls: 3 },
];

const masks: Mask[] = [
  { poly: [{ x: 430, y: 262 }, { x: 468, y: 228 }, { x: 618, y: 228 }, { x: 660, y: 262 }, { x: 660, y: 326 }, { x: 430, y: 326 }], label: "자동차", cls: 3 },
  { poly: [{ x: 150, y: 200 }, { x: 192, y: 200 }, { x: 194, y: 300 }, { x: 184, y: 378 }, { x: 156, y: 378 }, { x: 148, y: 300 }], label: "사람", cls: 2 },
];

const kp: Pt[] = [
  { x: 360, y: 92 }, { x: 330, y: 142 }, { x: 390, y: 142 }, { x: 308, y: 196 }, { x: 412, y: 196 },
  { x: 298, y: 250 }, { x: 422, y: 250 }, { x: 340, y: 232 }, { x: 380, y: 232 }, { x: 336, y: 300 },
  { x: 384, y: 300 }, { x: 333, y: 362 }, { x: 387, y: 362 },
];
const skeleton: Skeleton = [
  [0, 1], [0, 2], [1, 2], [1, 3], [3, 5], [2, 4], [4, 6], [1, 7], [2, 8], [7, 8], [7, 9], [9, 11], [8, 10], [10, 12],
];

const tracks: Track[] = [
  { id: 1, cls: 2, path: [{ x: 120, y: 366 }, { x: 160, y: 356 }, { x: 200, y: 348 }, { x: 244, y: 342 }, { x: 286, y: 338 }], box: { x: 262, y: 248, w: 54, h: 150, label: "사람", score: 0.9, cls: 2 } },
  { id: 7, cls: 3, path: [{ x: 706, y: 332 }, { x: 648, y: 328 }, { x: 588, y: 326 }, { x: 544, y: 324 }], box: { x: 430, y: 238, w: 200, h: 112, label: "자동차", score: 0.95, cls: 3 } },
];

const Cell: React.FC<{ caption: string; children: React.ReactNode }> = ({ caption, children }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 10, alignItems: "center" }}>
    <div
      style={{
        position: "relative",
        width: CELL_W,
        height: CELL_H,
        borderRadius: radius.lg,
        overflow: "hidden",
        border: `1px solid ${color.hairlineDark}`,
      }}
    >
      <SceneFrame />
      {children}
    </div>
    <div style={{ fontFamily: fonts.sans, fontSize: 20, color: color.onDarkMute, ...wght(540) }}>{caption}</div>
  </div>
);

export const VizDetectionShowcase: React.FC = () => (
  <AbsoluteFill style={{ background: color.primaryDeep, flexDirection: "column", alignItems: "center", padding: 48 }}>
    <div style={{ fontFamily: fonts.sans, fontSize: 40, color: color.onPrimary, marginBottom: 28, letterSpacing: -0.6, ...wght(540) }}>
      비전 시각화 프리미티브 — 탐지 · 분할 · 포즈 · 추적
    </div>
    <div style={{ display: "flex", flexDirection: "column", gap: gap.xl }}>
      <div style={{ display: "flex", gap: gap.xl }}>
        <Cell caption="BoxOverlay — 객체 탐지">
          <BoxOverlay boxes={boxes} />
        </Cell>
        <Cell caption="MaskOverlay — 인스턴스 분할">
          <MaskOverlay masks={masks} />
        </Cell>
      </div>
      <div style={{ display: "flex", gap: gap.xl }}>
        <Cell caption="Keypoints — 포즈 추정">
          <Keypoints points={kp} skeleton={skeleton} />
        </Cell>
        <Cell caption="TrackPath — 멀티오브젝트 추적">
          <TrackPath tracks={tracks} />
        </Cell>
      </div>
    </div>
  </AbsoluteFill>
);
