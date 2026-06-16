import fs from "node:fs";
import { requireEnv } from "./env";

// MiniMax 음성 클론 + T2A 합성 클라이언트. international 호스트.
const HOST = process.env.MINIMAX_HOST || "https://api.minimax.io";
const auth = () => ({ key: requireEnv("MINIMAX_API_KEY"), gid: requireEnv("MINIMAX_GROUP_ID") });

// 1) 파일 업로드 (purpose=voice_clone, 10초~5분·20MB 이하) → file_id
export async function uploadFile(filePath: string): Promise<string> {
  const { key, gid } = auth();
  const fd = new FormData();
  fd.append("purpose", "voice_clone");
  fd.append("file", new Blob([fs.readFileSync(filePath)]), filePath.split(/[\\/]/).pop() ?? "sample.mp3");
  const r = await fetch(`${HOST}/v1/files/upload?GroupId=${gid}`, { method: "POST", headers: { Authorization: `Bearer ${key}` }, body: fd });
  const j: any = await r.json();
  if (!j.file?.file_id) throw new Error(`upload 실패: ${JSON.stringify(j.base_resp ?? j)}`);
  return j.file.file_id;
}

// 2) 클론 → voice_id (8자+, 영문 시작, 영숫자)
export async function cloneVoice(fileId: string, voiceId: string) {
  const { key, gid } = auth();
  const r = await fetch(`${HOST}/v1/voice_clone?GroupId=${gid}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ file_id: fileId, voice_id: voiceId, need_volume_normalization: true }),
  });
  const j: any = await r.json();
  if (j.base_resp?.status_code !== 0) throw new Error(`clone 실패: ${JSON.stringify(j.base_resp ?? j)}`);
  return j;
}

export type Seg = { text: string; start: number; end: number };
export type T2AResult = { audioBuf: Buffer; segments: Seg[]; durationSec: number; raw: any };

// 3) T2A 합성 (+자막 타임스탬프, hex 오디오). 자막은 URL로 오므로 받아서 초 단위 세그먼트로 파싱.
export async function t2a(text: string, voiceId: string, model = "speech-2.6-hd"): Promise<T2AResult> {
  const { key, gid } = auth();
  const body = {
    model,
    text,
    stream: false,
    language_boost: "Korean",
    subtitle_enable: true,
    output_format: "hex",
    voice_setting: { voice_id: voiceId, speed: 1, vol: 1, pitch: 0 },
    audio_setting: { sample_rate: 32000, bitrate: 128000, format: "mp3", channel: 1 },
  };
  const r = await fetch(`${HOST}/v1/t2a_v2?GroupId=${gid}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const j: any = await r.json();
  if (!j.data?.audio) throw new Error(`t2a 실패: ${JSON.stringify(j.base_resp ?? j)}`);

  // 자막: subtitle_file URL → fetch → [{text,time_begin,time_end(ms)}] → 초 단위 세그먼트
  let segments: Seg[] = [];
  const subUrl = j.data.subtitle_file;
  if (typeof subUrl === "string" && /^https?:/.test(subUrl)) {
    try {
      const arr: any = await (await fetch(subUrl)).json();
      if (Array.isArray(arr)) segments = arr.map((s: any) => ({ text: s.text, start: (s.time_begin ?? 0) / 1000, end: (s.time_end ?? 0) / 1000 }));
    } catch {
      /* 자막 fetch 실패 시 세그먼트 없이 진행 */
    }
  }
  const durationSec = (j.extra_info?.audio_length ?? (segments.at(-1)?.end ?? 0) * 1000) / 1000;
  return { audioBuf: Buffer.from(j.data.audio, "hex"), segments, durationSec, raw: j };
}
