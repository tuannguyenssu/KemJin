import { readFileSync } from 'node:fs';

/** Đọc thời lượng (giây) của file WAV PCM bằng cách phân tích header. */
export function wavDuration(path: string): number {
  const buf = readFileSync(path);
  if (buf.toString('ascii', 0, 4) !== 'RIFF' || buf.toString('ascii', 8, 12) !== 'WAVE') {
    throw new Error(`Không phải file WAV hợp lệ: ${path}`);
  }
  let offset = 12;
  let byteRate = 0;
  while (offset + 8 <= buf.length) {
    const id = buf.toString('ascii', offset, offset + 4);
    const size = buf.readUInt32LE(offset + 4);
    if (id === 'fmt ') byteRate = buf.readUInt32LE(offset + 16);
    if (id === 'data') {
      if (!byteRate) throw new Error(`WAV thiếu chunk fmt: ${path}`);
      const dataSize = Math.min(size, buf.length - offset - 8);
      return dataSize / byteRate;
    }
    offset += 8 + size + (size % 2);
  }
  throw new Error(`WAV thiếu chunk data: ${path}`);
}
