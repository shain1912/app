import React from "react";
import { AbsoluteFill, Sequence, Audio, Img, staticFile, CalculateMetadataFunction, interpolate, useCurrentFrame } from "remotion";
import { color } from "../theme/tokens";
import { fonts, wght } from "../theme/fonts";
import { OpeningTitle, RecapBand, Callout, QuizCard, CaptionTrack } from "../components/common";
import { IdeFrame, tokenizePython } from "../components/ide";
import { BoxOverlay, Box } from "../components/viz";
import { EyebrowHeadline } from "../components/editorial";
import type { CodeLine, ChatMessage } from "../components/ide";

type RBeat = {
  kind: string;
  title: string;
  caption: string;
  audioFile: string;
  startFrame: number;
  durationFrames: number;
  captions?: { start: number; end: number; text: string }[];
  footageSec?: number;
  quiz?: { question: string; options: string[]; answer: number };
  principle?: { concept: string; steps: string[]; takeaway: string };
  demoOut?: { command: string; outputs: string[]; checks: string[] };
  model?: { image: string; imgsize: [number, number]; boxes: Box[] };
  code?: {
    filename: string;
    source: string;
    chat?: ChatMessage[];
    terminal?: { command: string; output: string[] };
  };
};
type RenderData = {
  id: string;
  fps: number;
  durationInFrames: number;
  number: number;
  phase: string;
  title: string;
  objective: string;
  nextEp?: { no: number; title: string };
  qualityProfile?: {
    source: string;
    targetIntegratedLufs: number;
    maxSilenceSec: number;
    maxBeatHoldSec: number;
    brightnessGuard: boolean;
  };
  beats: RBeat[];
};
export type EpisodeProps = { epId: string; data?: RenderData };

const S = color.syntax;
const CODE: CodeLine[] = [
  [{ t: "# YOLO26로 객체 탐지", c: S.comment }],
  [{ t: "from ", c: S.keyword }, { t: "ultralytics ", c: S.ident }, { t: "import ", c: S.keyword }, { t: "YOLO", c: S.func }],
  [{ t: "model = ", c: S.ident }, { t: "YOLO", c: S.func }, { t: "(", c: S.ident }, { t: '"yolo26n.pt"', c: S.string }, { t: ")", c: S.ident }],
  [{ t: "results = model(", c: S.ident }, { t: '"bus.jpg"', c: S.string }, { t: ")", c: S.ident }],
  [{ t: "results[", c: S.ident }, { t: "0", c: S.num }, { t: "].show()", c: S.ident }],
];
const CHAT: ChatMessage[] = [
  { role: "나", text: "버스 사진에서 객체 탐지 코드 만들어줘", align: "right", variant: "user" },
  { role: "AI", text: "네 👇 YOLO26로 5줄이면 됩니다. 버스랑 사람을 찾아줘요.", align: "left", variant: "ai" },
];

const Center: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ background: color.primaryDeep, alignItems: "center", justifyContent: "center", padding: 80 }}>{children}</AbsoluteFill>
);

const ToneGuard: React.FC<{ enabled?: boolean }> = ({ enabled }) => {
  if (!enabled) return null;
  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        background: "rgba(14,12,31,0.08)",
        boxShadow: "inset 0 0 160px rgba(14,12,31,0.34)",
        mixBlendMode: "multiply",
      }}
    />
  );
};

const RhythmOverlay: React.FC<{ b: RBeat; fps: number }> = ({ b, fps }) => {
  const frame = useCurrentFrame();
  const local = frame;
  const cycle = Math.max(1, Math.round(fps * 15));
  const phase = local % cycle;
  const cue = Math.floor(local / cycle) + 1;
  const cueCount = Math.max(1, Math.ceil(b.durationFrames / cycle));
  const opacity = interpolate(phase, [0, fps * 0.45, cycle - fps * 0.35, cycle], [0, 0.72, 0.72, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const progress = interpolate(local, [0, Math.max(1, b.durationFrames - 1)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  if (b.durationFrames < fps * 12 || b.kind === "intro" || b.kind === "recap") return null;

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          left: 64,
          right: 64,
          bottom: 34,
          height: 2,
          background: "rgba(255,255,255,0.12)",
          overflow: "hidden",
        }}
      >
        <div style={{ width: `${progress * 100}%`, height: "100%", background: color.violetSoft }} />
      </div>
      <div
        style={{
          position: "absolute",
          right: 64,
          top: 54,
          opacity,
          fontFamily: fonts.sans,
          fontSize: 13,
          color: color.onDarkMute,
          ...wght(600),
          letterSpacing: 0,
        }}
      >
        {b.title} · {cue}/{cueCount}
      </div>
    </AbsoluteFill>
  );
};

const RealFootage: React.FC<{ model: NonNullable<RBeat["model"]> }> = ({ model }) => {
  const [w, h] = model.imgsize;
  const dispH = 940;
  const dispW = (dispH * w) / h;
  return (
    <AbsoluteFill style={{ background: color.primaryDeep, alignItems: "center", justifyContent: "center" }}>
      <div style={{ position: "absolute", top: 56, fontFamily: fonts.sans, fontSize: 20, color: color.violetSoft, letterSpacing: 3, ...wght(600) }}>
        REAL · YOLO26-n
      </div>
      <div style={{ position: "relative", width: dispW, height: dispH, borderRadius: 12, overflow: "hidden", border: `1px solid ${color.hairlineDark}` }}>
        <Img src={staticFile(model.image)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <BoxOverlay boxes={model.boxes} vw={w} vh={h} />
      </div>
    </AbsoluteFill>
  );
};

const PrincipleBoard: React.FC<{ b: RBeat }> = ({ b }) => {
  const p = b.principle ?? {
    concept: b.title,
    steps: ["Input enters the library", "Model computes tensors", "Output is converted to usable data"],
    takeaway: b.caption,
  };
  return (
    <AbsoluteFill style={{ background: color.primaryDeep, padding: 72, justifyContent: "center" }}>
      <div style={{ fontFamily: fonts.sans, fontSize: 20, color: color.violetSoft, ...wght(600) }}>CS PRINCIPLE</div>
      <div style={{ fontFamily: fonts.sans, fontSize: 58, color: color.onPrimary, marginTop: 12, marginBottom: 42, ...wght(540) }}>
        {p.concept}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${Math.min(3, p.steps.length)}, 1fr)`, gap: 18 }}>
        {p.steps.map((step, i) => (
          <div key={i} style={{ background: color.primary, border: `1px solid ${color.hairlineDark}`, borderRadius: 8, padding: 28, minHeight: 172 }}>
            <div style={{ fontFamily: fonts.sans, fontSize: 16, color: color.vision.classBox[i], marginBottom: 18, ...wght(700) }}>
              STEP {i + 1}
            </div>
            <div style={{ fontFamily: fonts.sans, fontSize: 30, lineHeight: 1.35, color: color.onPrimary, ...wght(540) }}>{step}</div>
          </div>
        ))}
      </div>
      <div
        style={{
          marginTop: 34,
          borderLeft: `5px solid ${color.vision.confidenceHi}`,
          padding: "18px 24px",
          fontFamily: fonts.sans,
          fontSize: 30,
          lineHeight: 1.35,
          color: color.onDarkMute,
          ...wght(540),
        }}
      >
        {p.takeaway}
      </div>
    </AbsoluteFill>
  );
};

const DemoOutBoard: React.FC<{ b: RBeat }> = ({ b }) => {
  const d = b.demoOut ?? {
    command: b.code?.terminal?.command ?? "python demo.py",
    outputs: b.code?.terminal?.output ?? [b.caption],
    checks: ["Output exists", "Numbers match the visual result"],
  };
  return (
    <AbsoluteFill style={{ background: color.primaryDeep, padding: 64, justifyContent: "center" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1.15fr 0.85fr", gap: 22, alignItems: "stretch" }}>
        <div style={{ background: color.primary, border: `1px solid ${color.hairlineDark}`, borderRadius: 8, padding: 30 }}>
          <div style={{ fontFamily: fonts.sans, fontSize: 18, color: color.violetSoft, marginBottom: 20, ...wght(600) }}>DEMO OUT</div>
          <div style={{ fontFamily: fonts.code, fontSize: 30, color: color.syntax.string, marginBottom: 24 }}>$ {d.command}</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {d.outputs.map((line, i) => (
              <div key={i} style={{ fontFamily: fonts.code, fontSize: 28, color: color.onPrimary, lineHeight: 1.35 }}>
                {line}
              </div>
            ))}
          </div>
        </div>
        <div style={{ background: color.primary, border: `1px solid ${color.hairlineDark}`, borderRadius: 8, padding: 30 }}>
          <div style={{ fontFamily: fonts.sans, fontSize: 18, color: color.vision.confidenceHi, marginBottom: 20, ...wght(600) }}>CHECK</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            {d.checks.map((check, i) => (
              <div key={i} style={{ fontFamily: fonts.sans, fontSize: 28, lineHeight: 1.3, color: color.onPrimary, ...wght(540) }}>
                {i + 1}. {check}
              </div>
            ))}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const SceneForBeat: React.FC<{ b: RBeat; meta: RenderData }> = ({ b, meta }) => {
  switch (b.kind) {
    case "intro":
      return <OpeningTitle epNo={meta.number} total={33} phase={meta.phase} title={meta.title} objective={meta.objective} />;
    case "theory":
      return (
        <Center>
          <EyebrowHeadline eyebrow={meta.phase} title={b.title} align="center" />
        </Center>
      );
    case "csPrinciple":
      return <PrincipleBoard b={b} />;
    case "codeLoop": {
      const c = b.code;
      const fname = c?.filename ?? "detect.py";
      return (
        <IdeFrame
          appTitle={`Antigravity 2.0 — ${fname}`}
          editor={{ filename: fname, lines: c ? tokenizePython(c.source) : CODE, typeFrom: 12, fontSize: 26 }}
          chat={{ messages: c?.chat ?? CHAT }}
          terminal={
            c?.terminal
              ? { command: c.terminal.command, output: c.terminal.output, revealAt: 70 }
              : { command: "python detect.py", output: ["5 objects: bus, person×4"], revealAt: 80 }
          }
        />
      );
    }
    case "demoOut":
      return <DemoOutBoard b={b} />;
    case "footage":
      return b.model ? <RealFootage model={b.model} /> : <Center><EyebrowHeadline eyebrow="RESULT" title={b.title} align="center" /></Center>;
    case "variation":
      return <Center><Callout variant="tip" title={b.title} body={b.caption} width={1100} /></Center>;
    case "error":
      return <Center><Callout variant="warn" title={b.title} body={b.caption} width={1100} /></Center>;
    case "quiz":
      return <Center>{b.quiz && <QuizCard question={b.quiz.question} options={b.quiz.options} answerIndex={b.quiz.answer} reveal />}</Center>;
    case "recap":
      return <RecapBand points={[b.caption]} nextEp={meta.nextEp ? { no: meta.nextEp.no, title: meta.nextEp.title } : undefined} />;
    default:
      return <Center><EyebrowHeadline eyebrow={meta.phase} title={b.title} align="center" /></Center>;
  }
};

export const Episode: React.FC<EpisodeProps> = ({ data }) => {
  if (!data) return <AbsoluteFill style={{ background: color.primaryDeep }} />;
  return (
    <AbsoluteFill style={{ background: color.primaryDeep }}>
      {data.beats.map((b, i) => (
        <Sequence key={i} from={b.startFrame} durationInFrames={b.durationFrames}>
          <SceneForBeat b={b} meta={data} />
          <ToneGuard enabled={data.qualityProfile?.brightnessGuard} />
          <RhythmOverlay b={b} fps={data.fps} />
          <Audio src={staticFile(`episodes/${data.id}/${b.audioFile}`)} volume={1.05} />
          {b.kind !== "intro" && b.kind !== "recap" && <CaptionTrack cues={b.captions} text={b.caption} />}
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

// 빌드된 render.json(실제 오디오 길이 기반)으로 길이·props 확정.
export const calcEpisodeMeta: CalculateMetadataFunction<EpisodeProps> = async ({ props }) => {
  const data: RenderData = await fetch(staticFile(`episodes/${props.epId}/render.json`)).then((r) => r.json());
  return { durationInFrames: data.durationInFrames, fps: data.fps, props: { ...props, data } };
};
