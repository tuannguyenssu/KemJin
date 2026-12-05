// Tách câu cho TTS và chia đoạn phụ đề.

/** Tách lời đọc thành các câu (mỗi câu sẽ là 1 file âm thanh). */
export function splitSentences(text: string): string[] {
  return text
    .replace(/\r/g, '')
    .split(/\n+/)
    .flatMap((line) => line.split(/(?<=[.!?…])\s+(?=[^\s])/u))
    .map((s) => s.trim())
    .filter((s) => /[\p{L}\p{N}]/u.test(s));
}

/** Chia một câu dài thành các đoạn phụ đề ngắn (ưu tiên cắt ở dấu phẩy). */
export function chunkSubtitle(sentence: string, maxChars: number): string[] {
  if (sentence.length <= maxChars) return [sentence];
  const pieces = sentence.split(/(?<=[,;:])\s+/u);
  const chunks: string[] = [];
  let cur = '';
  for (const p of pieces) {
    if (!cur) cur = p;
    else if ((cur + ' ' + p).length <= maxChars) cur += ' ' + p;
    else {
      chunks.push(cur);
      cur = p;
    }
  }
  if (cur) chunks.push(cur);
  // Đoạn vẫn quá dài -> cắt theo từ, gần giữa
  return chunks.flatMap((c) => splitByWords(c, maxChars));
}

<<<<<<< HEAD
/** Mốc thời gian SRT: giây → "hh:mm:ss,mmm". */
export function srtTime(sec: number) {
  const ms = Math.round(sec * 1000);
  const h = Math.floor(ms / 3600000);
  const m = Math.floor((ms % 3600000) / 60000);
  const s = Math.floor((ms % 60000) / 1000);
  const pad = (n: number, w = 2) => String(n).padStart(w, '0');
  return `${pad(h)}:${pad(m)}:${pad(s)},${pad(ms % 1000, 3)}`;
}

/** Nội dung file SRT từ các đoạn phụ đề (khung hình tuyệt đối). */
export function toSrt(cues: { text: string; from: number; to: number }[], fps: number) {
  return cues.map((c, i) => `${i + 1}\n${srtTime(c.from / fps)} --> ${srtTime(c.to / fps)}\n${c.text}\n`).join('\n');
}

=======
>>>>>>> 040b55232b642acae0bd0362341fc55bda7766d0
function splitByWords(text: string, maxChars: number): string[] {
  if (text.length <= maxChars) return [text];
  const words = text.split(' ');
  const parts = Math.ceil(text.length / maxChars);
  const target = Math.ceil(text.length / parts);
  const out: string[] = [];
  let cur = '';
  for (const w of words) {
    if (cur && (cur + ' ' + w).length > target && out.length < parts - 1) {
      out.push(cur);
      cur = w;
    } else cur = cur ? cur + ' ' + w : w;
  }
  if (cur) out.push(cur);
  return out;
}
