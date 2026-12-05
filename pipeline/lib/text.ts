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
