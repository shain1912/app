import { fileURLToPath } from "node:url";
import path from "node:path";

// app/pipeline/paths.ts → 위로 2단계 = 저장소 루트
export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");

export const dir = {
  logs: (ep: string) => path.join(ROOT, "logs", "episodes", ep),
  artifacts: (ep: string) => path.join(ROOT, "artifacts", ep),
};
