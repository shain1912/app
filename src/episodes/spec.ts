import { z } from "zod";

export const BeatKind = z.enum([
  "intro",
  "theory",
  "csPrinciple",
  "codeLoop",
  "demoOut",
  "footage",
  "variation",
  "error",
  "exercise",
  "quiz",
  "recap",
]);
export type BeatKind = z.infer<typeof BeatKind>;

export const ModelSpec = z.object({
  task: z.enum(["detect", "segment", "pose", "track"]),
  weights: z.string(),
  image: z.string(),
});

export const Beat = z.object({
  kind: BeatKind,
  title: z.string(),
  narration: z.string(),
  principle: z
    .object({
      concept: z.string(),
      steps: z.array(z.string()).min(2),
      takeaway: z.string(),
    })
    .optional(),
  demoOut: z
    .object({
      command: z.string(),
      outputs: z.array(z.string()).min(1),
      checks: z.array(z.string()).min(1),
    })
    .optional(),
  model: ModelSpec.optional(),
  footageSec: z.number().optional(),
  holdSec: z.number().optional(),
  code: z
    .object({
      filename: z.string(),
      source: z.string(),
      chat: z
        .array(z.object({ role: z.string(), text: z.string(), align: z.enum(["left", "right"]), variant: z.enum(["user", "ai"]).optional() }))
        .optional(),
      terminal: z.object({ command: z.string(), output: z.array(z.string()) }).optional(),
    })
    .optional(),
  quiz: z
    .object({ question: z.string(), options: z.array(z.string()), answer: z.number().int() })
    .optional(),
});
export type Beat = z.infer<typeof Beat>;

export const EpisodeSpec = z
  .object({
    id: z.string(),
    number: z.number().int(),
    phase: z.string(),
    title: z.string(),
    objective: z.string(),
    beats: z.array(Beat),
    nextEp: z.object({ no: z.number().int(), title: z.string() }).optional(),
  })
  .superRefine((s, ctx) => {
    const count = (k: BeatKind) => s.beats.filter((b) => b.kind === k).length;
    const reqs: [BeatKind, number][] = [
      ["theory", 1],
      ["csPrinciple", 2],
      ["codeLoop", 2],
      ["demoOut", 2],
      ["footage", 2],
    ];
    for (const [k, min] of reqs) {
      if (count(k) < min) {
        ctx.addIssue({ code: "custom", message: `beat '${k}' requires at least ${min}; got ${count(k)}` });
      }
    }

    s.beats.forEach((b, i) => {
      if (b.kind === "csPrinciple" && !b.principle) {
        ctx.addIssue({ code: "custom", path: ["beats", i, "principle"], message: "csPrinciple beat requires principle" });
      }
      if (b.kind === "demoOut" && !b.demoOut) {
        ctx.addIssue({ code: "custom", path: ["beats", i, "demoOut"], message: "demoOut beat requires demoOut" });
      }
    });
  });
export type EpisodeSpec = z.infer<typeof EpisodeSpec>;

export const GLOSSARY_BANNED: [string, string][] = [
  ["검출", "탐지"],
  ["컨볼루션", "합성곱"],
  ["관절점", "키포인트"],
  ["열린어휘", "오픈보캐블러리"],
];
