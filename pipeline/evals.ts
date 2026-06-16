import { GLOSSARY_BANNED } from "../src/episodes/spec";

export type Finding = { check: string; status: "ok" | "warn" | "fail" | "skip"; detail: string; action?: string };

export function evalEpisode(input: {
  totalSec: number;
  modelOk: boolean[];
  narrationAll: string;
  beatSecs?: number[];
  processedAudio?: number;
  totalAudio?: number;
  beatKinds?: string[];
}): Finding[] {
  const { totalSec, modelOk, narrationAll, beatSecs = [], processedAudio = 0, totalAudio = 0, beatKinds = [] } = input;
  const findings: Finding[] = [];

  const target = 1500;
  const tol = 120;
  const within = Math.abs(totalSec - target) <= tol;
  findings.push({
    check: "duration",
    status: within ? "ok" : "warn",
    detail: `${(totalSec / 60).toFixed(1)}min (target 25 +/-2)`,
    action: totalSec < target - tol ? "expand narration" : totalSec > target + tol ? "trim" : "-",
  });

  findings.push({
    check: "exec",
    status: modelOk.length === 0 ? "ok" : modelOk.every(Boolean) ? "ok" : "fail",
    detail: `model beats ${modelOk.length}`,
  });

  const hits = GLOSSARY_BANNED.filter(([bad]) => narrationAll.includes(bad)).map(([bad, good]) => `${bad}->${good}`);
  findings.push({ check: "glossary", status: hits.length ? "warn" : "ok", detail: hits.length ? hits.join(", ") : "no violations" });

  findings.push({ check: "overflow", status: "skip", detail: "render-side assertion" });

  const longBeats = beatSecs.filter((s) => s > 40);
  findings.push({
    check: "rhythm",
    status: longBeats.length ? "warn" : "ok",
    detail: longBeats.length ? `beats over 40s: ${longBeats.length} (max ${Math.max(...longBeats).toFixed(1)}s)` : "beat holds <= 40s",
    action: longBeats.length ? "split narration/beat or add mid-beat visual cue" : "-",
  });

  findings.push({
    check: "audio_postprocess",
    status: totalAudio === 0 || processedAudio === totalAudio ? "ok" : "warn",
    detail: totalAudio === 0 ? "no TTS audio" : `${processedAudio}/${totalAudio} beats loudnorm+silence-trimmed`,
    action: totalAudio > 0 && processedAudio < totalAudio ? "check ffmpeg/ffprobe PATH" : "-",
  });

  const count = (kind: string) => beatKinds.filter((k) => k === kind).length;
  const missing = [
    ["csPrinciple", 2],
    ["demoOut", 2],
    ["codeLoop", 2],
    ["footage", 2],
  ].filter(([kind, min]) => count(String(kind)) < Number(min));
  findings.push({
    check: "learning_structure",
    status: missing.length ? "warn" : "ok",
    detail: missing.length ? missing.map(([kind, min]) => `${kind}<${min}`).join(", ") : "principle/code/demo-out/footage loop present",
    action: missing.length ? "add CS principle and demo output beats, not just longer narration" : "-",
  });

  return findings;
}
