import fs from "node:fs";
import path from "node:path";
import { dir } from "./paths";
import type { EpisodeSpec } from "../src/episodes/spec";
import type { Finding } from "./evals";

// 편당 종단 추적 manifest — 모든 산출물·상태를 한 파일로.
export function writeManifest(
  ep: string,
  data: { spec: EpisodeSpec; totalSec: number; durationInFrames: number; captions: number; modelBeats: number; findings: Finding[] },
) {
  const manifest = {
    id: ep,
    builtAt: new Date().toISOString(),
    title: data.spec.title,
    beats: data.spec.beats.length,
    modelBeats: data.modelBeats,
    captions: data.captions,
    totalSec: +data.totalSec.toFixed(2),
    durationInFrames: data.durationInFrames,
    fps: 30,
    width: 1920,
    height: 1080,
    evals: data.findings,
    status: data.findings.some((f) => f.status === "fail") ? "fail" : data.findings.some((f) => f.status === "warn") ? "warn" : "ok",
    artifacts: { audio: "audio/*.json", models: "models/*.json", captions: "captions.json" },
  };
  const d = dir.artifacts(ep);
  fs.mkdirSync(d, { recursive: true });
  fs.writeFileSync(path.join(d, "manifest.json"), JSON.stringify(manifest, null, 2));
  return manifest;
}
