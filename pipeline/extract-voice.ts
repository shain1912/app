import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { ROOT } from "./paths";

// 기존 강의영상에서 깨끗한 발화만 뽑아 클로닝 레퍼런스 클립으로 병합.
// 사용: cd app && npx tsx pipeline/extract-voice.ts <url|path> [<url|path> ...]
// 바이너리: PATH에 ffmpeg/ffprobe/yt-dlp 있으면 그대로, 아니면 env FFMPEG/FFPROBE/YTDLP로 지정.
const FFMPEG = process.env.FFMPEG || "ffmpeg";
const FFPROBE = process.env.FFPROBE || "ffprobe";
const YTDLP = process.env.YTDLP || "yt-dlp";

const inputs = process.argv.slice(2);
if (!inputs.length) {
  console.error("사용법: npx tsx pipeline/extract-voice.ts <video url|path> [...]");
  process.exit(1);
}

const outDir = path.join(ROOT, "artifacts", "voice");
const rawDir = path.join(outDir, "raw");
fs.mkdirSync(rawDir, { recursive: true });

const cleanParts: string[] = [];
inputs.forEach((src, i) => {
  console.log(`\n[${i + 1}/${inputs.length}] ${src}`);
  const raw = path.join(rawDir, `src${i}.wav`);
  if (/^https?:/.test(src)) {
    execFileSync(YTDLP, ["-x", "--audio-format", "wav", "--audio-quality", "0", "-o", path.join(rawDir, `src${i}.%(ext)s`), src], { stdio: "inherit" });
  } else {
    execFileSync(FFMPEG, ["-y", "-i", src, "-vn", "-ac", "1", "-ar", "44100", raw], { stdio: "inherit" });
  }
  // 모노 + 긴 무음 제거 + 라우드니스 정규화 → 깨끗한 발화 클립
  const clean = path.join(outDir, `clean${i}.wav`);
  execFileSync(
    FFMPEG,
    ["-y", "-i", raw, "-vn", "-ac", "1", "-ar", "44100", "-af", "silenceremove=stop_periods=-1:stop_duration=0.8:stop_threshold=-40dB,loudnorm", clean],
    { stdio: "inherit" },
  );
  cleanParts.push(clean);
});

// 병합
const listFile = path.join(outDir, "concat.txt");
fs.writeFileSync(listFile, cleanParts.map((p) => `file '${p.replace(/\\/g, "/")}'`).join("\n"));
const ref = path.join(outDir, "reference.wav");
execFileSync(FFMPEG, ["-y", "-f", "concat", "-safe", "0", "-i", listFile, "-ac", "1", "-ar", "44100", ref], { stdio: "inherit" });

const dur = execFileSync(FFPROBE, ["-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", ref]).toString().trim();
const min = (+dur / 60).toFixed(1);
console.log(`\n✓ reference: ${ref}`);
console.log(`  길이: ${min}분  (ElevenLabs Professional 권장 30분+, Instant 1~3분)`);
console.log(`  ⚠️ 배경음악이 있으면 음악 분리(Demucs)를 한 단계 추가해야 깨끗합니다.`);
