import fs from "node:fs";
import path from "node:path";
import { ROOT } from "./paths";

// 저장소 루트 .env 로드 (tsx는 자동 로드 안 함). 키는 절대 로그에 찍지 않는다.
export function loadEnv() {
  const f = path.join(ROOT, ".env");
  if (!fs.existsSync(f)) return;
  for (const line of fs.readFileSync(f, "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Za-z0-9_]+)\s*=\s*(.*?)\s*$/);
    if (!m || line.trim().startsWith("#")) continue;
    const [, k, v] = m;
    if (!(k in process.env)) process.env[k] = v.replace(/^["']|["']$/g, "");
  }
}

export function requireEnv(name: string): string {
  const v = process.env[name];
  if (!v) throw new Error(`환경변수 ${name} 없음 — .env에 ${name}=... 추가 필요`);
  return v;
}
