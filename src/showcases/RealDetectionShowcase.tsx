import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { color, radius } from "../theme/tokens";
import { fonts, wght } from "../theme/fonts";
import { BoxOverlay, Box } from "../components/viz";

// 실제 YOLO26 추론 결과(run_model.py 출력)를 그대로 주입 — 진짜 이미지 위 진짜 박스.
const IMG_W = 810;
const IMG_H = 1080;
const boxes: Box[] = [
  { x: 0, y: 229, w: 806, h: 528, label: "버스", score: 0.924, cls: 3 },
  { x: 222, y: 405, w: 123, h: 457, label: "사람", score: 0.913, cls: 2 },
  { x: 48, y: 399, w: 192, h: 504, label: "사람", score: 0.905, cls: 2 },
  { x: 671, y: 392, w: 139, h: 487, label: "사람", score: 0.87, cls: 2 },
  { x: 0, y: 557, w: 60, h: 313, label: "사람", score: 0.534, cls: 2 },
];

const DISP_H = 760;
const DISP_W = (DISP_H * IMG_W) / IMG_H;

export const RealDetectionShowcase: React.FC = () => (
  <AbsoluteFill style={{ background: color.primaryDeep, flexDirection: "column", alignItems: "center", padding: 56 }}>
    <div style={{ fontFamily: fonts.sans, fontSize: 22, color: color.violetSoft, letterSpacing: 3, marginBottom: 12, ...wght(600) }}>
      REAL · YOLO26-n
    </div>
    <div style={{ fontFamily: fonts.sans, fontSize: 40, color: color.onPrimary, marginBottom: 28, letterSpacing: -0.8, ...wght(540) }}>
      실제 모델 출력을 그대로 — 진짜 이미지 + 진짜 박스
    </div>
    <div style={{ position: "relative", width: DISP_W, height: DISP_H, borderRadius: radius.lg, overflow: "hidden", border: `1px solid ${color.hairlineDark}` }}>
      <Img src={staticFile("samples/bus.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      <BoxOverlay boxes={boxes} vw={IMG_W} vh={IMG_H} />
    </div>
    <div style={{ fontFamily: fonts.sans, fontSize: 22, color: color.onDarkMute, marginTop: 20, ...wght(460) }}>
      버스 1 · 사람 4 — 모두 YOLO26가 실제로 검출한 좌표·신뢰도
    </div>
  </AbsoluteFill>
);
