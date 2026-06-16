import fs from "node:fs";
import path from "node:path";
import { loadEnv } from "./env";
import { ROOT } from "./paths";
import { uploadFile, cloneVoice } from "./minimax";

// 클론용 샘플 업로드 → 클론 → voice_id 저장.
// 사용: cd app && npx tsx pipeline/voice-clone.ts [샘플경로] [voiceId]
loadEnv();
const sample = process.argv[2] ?? path.join(ROOT, "artifacts", "voice", "clone_sample.mp3");
const voiceId = process.argv[3] ?? "shainvoice01"; // 8자+, 영문 시작, 영숫자

(async () => {
  console.log(`업로드: ${sample}`);
  const fileId = await uploadFile(sample);
  console.log(`  file_id: ${fileId}`);
  console.log(`클론 → voice_id: ${voiceId}`);
  await cloneVoice(fileId, voiceId);
  fs.writeFileSync(path.join(ROOT, "artifacts", "voice", "voice_id.txt"), voiceId);
  console.log(`✓ 클론 완료 — artifacts/voice/voice_id.txt`);
})().catch((e) => {
  console.error("✗", e.message);
  process.exit(1);
});
