import fs from "node:fs";
import path from "node:path";
import { ROOT } from "./paths";

// .env의 MINIMAX* 값들을 분류해 MINIMAX_API_KEY + MINIMAX_GROUP_ID로 정규화.
// MiniMax API 키(JWT) 페이로드에 GroupID가 들어있어 거기서 추출. 키 값은 stdout에 안 찍는다.
const f = path.join(ROOT, ".env");
const vars: Record<string, string> = {};
for (const l of fs.readFileSync(f, "utf8").split(/\r?\n/)) {
  if (l.trim().startsWith("#")) continue;
  const m = l.match(/^\s*([A-Za-z0-9_]+)\s*=\s*(.*?)\s*$/);
  if (m) vars[m[1]] = m[2].replace(/^["']|["']$/g, "");
}
const decode = (t: string): any | null => {
  const p = t.split(".");
  if (p.length !== 3) return null;
  try {
    return JSON.parse(Buffer.from(p[1], "base64url").toString("utf8"));
  } catch {
    return null;
  }
};
const mask = (s: string) => (s.length < 10 ? "***" : `${s.slice(0, 3)}…${s.slice(-4)} (len ${s.length})`);

let apiKey = "";
let groupId = "";
const jwtKeys: string[] = [];
for (const [k, v] of Object.entries(vars)) {
  if (!/MINIMAX/i.test(k) || /^MINIMAX_(API_KEY|GROUP_ID)$/.test(k)) continue;
  const p = decode(v);
  const gid = p?.GroupID ?? p?.group_id ?? p?.SubjectID ?? "";
  console.log(`  ${k}: ${p ? "JWT" : "non-JWT"} ${mask(v)}${gid ? ` GroupID=${gid}` : ""}`);
  if (p && gid) {
    jwtKeys.push(v);
    if (!apiKey) {
      apiKey = v;
      groupId = String(gid);
    }
  }
  if (!p && /^\d{6,}$/.test(v) && !groupId) groupId = v;
}

if (!apiKey) {
  console.error("✗ GroupID를 담은 JWT API 키를 못 찾음");
  process.exit(1);
}

let out = fs.readFileSync(f, "utf8");
const add: string[] = [];
if (!/^MINIMAX_API_KEY=/m.test(out)) add.push(`MINIMAX_API_KEY=${apiKey}`);
if (!/^MINIMAX_GROUP_ID=/m.test(out)) add.push(`MINIMAX_GROUP_ID=${groupId}`);
if (add.length) fs.appendFileSync(f, (out.endsWith("\n") ? "" : "\n") + add.join("\n") + "\n");

console.log(`\n✓ GroupID=${groupId} · API키=${mask(apiKey)} · JWT 후보 ${jwtKeys.length}개`);
console.log(`  .env: ${add.length ? add.map((a) => a.split("=")[0]).join(", ") + " 추가" : "이미 정규화됨"}`);
