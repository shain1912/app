import fs from "node:fs";
import path from "node:path";
import { loadEnv } from "./env";
import { ROOT } from "./paths";
import { t2a } from "./minimax";

// 클론 음성으로 한 줄 합성 → mp3 + 자막 저장 (들어보고 품질 판단).
// 사용: cd app && npx tsx pipeline/tts-test.ts ["대본"] [voiceId]
loadEnv();
const text = process.argv[2] ?? "안녕하세요. 오늘은 객체 탐지를 직접 해보겠습니다.";
const voiceId = process.argv[3] ?? fs.readFileSync(path.join(ROOT, "artifacts", "voice", "voice_id.txt"), "utf8").trim();

(async () => {
  console.log(`합성(voice_id=${voiceId}): "${text}"`);
  const res = await t2a(text, voiceId);
  const out = path.join(ROOT, "artifacts", "voice", "tts_test.mp3");
  fs.writeFileSync(out, res.audioBuf);
  fs.writeFileSync(path.join(ROOT, "artifacts", "voice", "tts_test_subtitle.json"), JSON.stringify(res.segments, null, 2));
  console.log(`✓ ${out} (${res.durationSec.toFixed(1)}s) — 들어보세요`);
  console.log(`  자막: artifacts/voice/tts_test_subtitle.json`);
})().catch((e) => {
  console.error("✗", e.message);
  process.exit(1);
});
