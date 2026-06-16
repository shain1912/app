import fs from "node:fs";
import path from "node:path";
import { dir } from "./paths";

export type Status = "ok" | "warn" | "fail";

// logs/episodes/<ep>/pipeline.jsonl 에 구조화 이벤트 append (logs/README.md 스키마).
export function makeLogger(ep: string) {
  const d = dir.logs(ep);
  fs.mkdirSync(d, { recursive: true });
  const file = path.join(d, "pipeline.jsonl");
  return {
    file,
    emit(stage: string, status: Status, extra: Record<string, unknown> = {}) {
      const ev = { ts: new Date().toISOString().slice(0, 19), episode: ep, stage, status, ...extra };
      fs.appendFileSync(file, JSON.stringify(ev) + "\n");
      const tag = status === "fail" ? "✗" : status === "warn" ? "!" : "·";
      console.log(`  ${tag} [${stage}] ${status}${extra.note ? ` — ${extra.note}` : ""}`);
      return ev;
    },
  };
}
