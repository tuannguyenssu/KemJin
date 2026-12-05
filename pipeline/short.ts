// Xuất bản YouTube Shorts (khung dọc 1080×1920) từ timeline.json đã có (không tạo lại giọng).
// Dùng: npm run short -- <ten-du-an>            → out/short.mp4
//       npm run short -- <ten-du-an> --preview  → xem trước bản dọc trong Remotion Studio
//
// Khác bản ngang: bỏ intro logo 3 giây (Shorts cần vào nội dung ngay; logo kênh hiện nhỏ ở đầu khung),
// phụ đề chia đoạn ngắn hơn cho chữ to, bố cục các cảnh/outro tự chuyển sang dạng dọc (useLayout()).
<<<<<<< HEAD
// Kèm out/short.srt khớp đúng bản Shorts (không có intro, đoạn phụ đề ngắn như trong video) để tải lên YouTube.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import type { SubChunk, Timeline, TimelineSentence } from '../src/types';
import { resolveProject } from './lib/project';
import { chunkSubtitle, toSrt } from './lib/text';
=======

import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import type { SubChunk, Timeline, TimelineSentence } from '../src/types';
import { resolveProject } from './lib/project';
import { chunkSubtitle } from './lib/text';
>>>>>>> 040b55232b642acae0bd0362341fc55bda7766d0
import { runRemotion } from './remotion';

export const SHORT = { width: 1080, height: 1920, maxSeconds: 180, subtitleChars: 44 };

/** Chia lại phụ đề của một câu thành đoạn ngắn hơn, thời gian chia theo số ký tự (giống tts.ts). */
function rechunk(s: TimelineSentence): SubChunk[] {
  if (!s.subs.length) return s.subs;
  const chunks = chunkSubtitle(s.text, SHORT.subtitleChars);
  const total = chunks.reduce((a, c) => a + c.length, 0) || 1;
  let acc = 0;
  return chunks.map((c) => {
    const a = s.from + Math.round((acc / total) * s.durationInFrames);
    acc += c.length;
    const b = s.from + Math.round((acc / total) * s.durationInFrames);
    return { text: c, from: a, to: b };
  });
}

/** Tạo timeline.short.json từ timeline.json và trả về đường dẫn. */
export function buildShortTimeline(dir: string): string {
  const src = join(dir, 'timeline.json');
  if (!existsSync(src)) throw new Error(`Chưa có timeline.json. Hãy chạy: npm run tts -- <dự án>`);
  const t: Timeline = JSON.parse(readFileSync(src, 'utf8'));
  const shift = t.brand?.intro ? t.brand.intro.from + t.brand.intro.durationInFrames : 0;
  const short: Timeline = {
    ...t,
    width: SHORT.width,
    height: SHORT.height,
    totalFrames: t.totalFrames - shift,
    scenes: t.scenes.map((sc) => ({ ...sc, from: sc.from - shift, sentences: sc.sentences.map((s) => ({ ...s, subs: rechunk(s) })) })),
    brand: t.brand && {
      ...t.brand,
      intro: undefined,
<<<<<<< HEAD
      outro: t.brand.outro && {
        ...t.brand.outro,
        from: t.brand.outro.from - shift,
        sentences: t.brand.outro.sentences.map((s) => ({ ...s, subs: rechunk(s) })),
      },
=======
      outro: t.brand.outro && { ...t.brand.outro, from: t.brand.outro.from - shift },
>>>>>>> 040b55232b642acae0bd0362341fc55bda7766d0
    },
  };
  const seconds = short.totalFrames / short.fps;
  if (seconds > SHORT.maxSeconds) {
    console.warn(`CẢNH BÁO: bản Shorts dài ${seconds.toFixed(0)} giây, vượt giới hạn ${SHORT.maxSeconds} giây của YouTube Shorts → YouTube sẽ coi là video thường.`);
  }
  const out = join(dir, 'timeline.short.json');
  writeFileSync(out, JSON.stringify(short, null, 2));
  console.log(`Đã ghi timeline.short.json: ${SHORT.width}×${SHORT.height}, ${seconds.toFixed(1)} giây.`);
<<<<<<< HEAD
  // Phụ đề SRT (gồm cả lời outro, giống out/video.srt của bản dài)
  const sections = [...short.scenes, ...(short.brand?.outro ? [short.brand.outro] : [])];
  const cues = sections.flatMap((sec) => sec.sentences.flatMap((s) => s.subs.map((c) => ({ text: c.text, from: sec.from + c.from, to: sec.from + c.to }))));
  if (cues.length) {
    mkdirSync(join(dir, 'out'), { recursive: true });
    writeFileSync(join(dir, 'out', 'short.srt'), toSrt(cues, short.fps));
    console.log(`Đã ghi out/short.srt: ${cues.length} đoạn phụ đề.`);
  }
=======
>>>>>>> 040b55232b642acae0bd0362341fc55bda7766d0
  return out;
}

/** Xuất out/short.mp4. */
export async function makeShort(dir: string) {
  const props = buildShortTimeline(dir);
  const output = join(dir, 'out', 'short.mp4');
  await runRemotion('render', dir, { props, output });
  console.log(`Xong! Bản Shorts nằm ở: ${output}`);
}

if (process.argv[1]?.replace(/\\/g, '/').endsWith('pipeline/short.ts')) {
  const dir = resolveProject(process.argv[2]);
  const preview = process.argv.includes('--preview');
  (preview ? runRemotion('studio', dir, { props: buildShortTimeline(dir) }) : makeShort(dir)).catch((e) => {
    console.error('LỖI:', e.message);
    process.exit(1);
  });
}
