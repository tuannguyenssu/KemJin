<<<<<<< HEAD
// Tạo ảnh thumbnail YouTube cho một dự án: video dài → bản ngang 1280×720, Shorts → bản dọc 1080×1920.
// Dùng: npm run thumb -- <ten-du-an> [--long | --short]
// Không có cờ thì tự nhận diện: tên dự án kết thúc "-short" hoặc chỉ có out/short.mp4 → Shorts;
// chỉ có out/video.mp4 → video dài; có cả hai → cả hai loại; chưa có video nào → video dài.
// Kết quả: video dài: out/thumbnail.png (theme đang dùng) + out/thumbnail-alt.png (nền sáng/tối ngược lại, để thử A/B)
//          Shorts:    out/short-thumbnail.png + out/short-thumbnail-alt.png
// Nội dung lấy từ "thumbnail" trong scenes.json; nếu thiếu thì lấy tiêu đề + icon của cảnh "title" đầu tiên.

import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { basename, join } from 'node:path';
=======
// Tạo ảnh thumbnail YouTube cho một dự án: bản ngang 1280×720 và bản dọc 1080×1920 cho Shorts.
// Dùng: npm run thumb -- <ten-du-an>
// Kết quả: out/thumbnail.png (theme đang dùng) + out/thumbnail-alt.png (nền sáng/tối ngược lại, để thử A/B trên YouTube)
//          out/short-thumbnail.png + out/short-thumbnail-alt.png (bản dọc tương ứng)
// Nội dung lấy từ "thumbnail" trong scenes.json; nếu thiếu thì lấy tiêu đề + icon của cảnh "title" đầu tiên.

import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
>>>>>>> 040b55232b642acae0bd0362341fc55bda7766d0
import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition } from '@remotion/renderer';
import type { ThumbnailProps } from '../src/components/Thumbnail';
import type { ScenesFile } from '../src/types';
import { loadConfig, resolveProject, ROOT } from './lib/project';

<<<<<<< HEAD
export type ThumbKind = 'long' | 'short' | 'both';

/** Đoán loại dự án từ tên và video đã xuất trong out/. */
export function detectKind(dir: string): ThumbKind {
  if (basename(dir).endsWith('-short')) return 'short';
  const long = existsSync(join(dir, 'out', 'video.mp4'));
  const short = existsSync(join(dir, 'out', 'short.mp4'));
  if (long && short) return 'both';
  return short ? 'short' : 'long';
}

export async function makeThumbnail(dir: string, kind: ThumbKind = detectKind(dir)) {
=======
export async function makeThumbnail(dir: string) {
>>>>>>> 040b55232b642acae0bd0362341fc55bda7766d0
  const scenesPath = join(dir, 'scenes.json');
  if (!existsSync(scenesPath)) throw new Error(`Chưa có ${scenesPath}.`);
  const input: ScenesFile = JSON.parse(readFileSync(scenesPath, 'utf8'));
  const cfg = loadConfig();

  const firstTitle = input.scenes.map((s) => s.visual).find((v) => v.type === 'title');
  const t = input.thumbnail ?? {};
  const title = t.title ?? (firstTitle?.type === 'title' ? firstTitle.title : input.title);
  const icon = t.icon ?? (firstTitle?.type === 'title' ? firstTitle.icon : undefined) ?? 'sparkles';
  const tag = t.tag ?? cfg.brand?.thumbnailTag;
  const brandName = cfg.brand?.name ?? 'KemJin News';

  // Theme chính + theme ngược sáng/tối (nếu có trong config)
  const main = process.env.THEME || cfg.theme;
  const alt = main.endsWith('-light') ? main.replace(/-light$/, '-dark') : main.replace(/-dark$/, '-light');
  const themes = [{ suffix: '', theme: main }];
  if (alt !== main && cfg.themes[alt]) themes.push({ suffix: '-alt', theme: alt });
  const variants = [
<<<<<<< HEAD
    ...(kind !== 'short' ? themes.map((t) => ({ file: `thumbnail${t.suffix}.png`, theme: t.theme, id: 'Thumbnail' })) : []),
    ...(kind !== 'long' ? themes.map((t) => ({ file: `short-thumbnail${t.suffix}.png`, theme: t.theme, id: 'ThumbnailShort' })) : []),
  ];

  mkdirSync(join(dir, 'out'), { recursive: true });
  const kindName = { long: 'video dài (ngang)', short: 'Shorts (dọc)', both: 'video dài + Shorts' }[kind];
  console.log(`Thumbnail ${kindName}: "${title}" | icon: ${icon}${tag ? ` | nhãn: ${tag}` : ''}`);
=======
    ...themes.map((t) => ({ file: `thumbnail${t.suffix}.png`, theme: t.theme, id: 'Thumbnail' })),
    ...themes.map((t) => ({ file: `short-thumbnail${t.suffix}.png`, theme: t.theme, id: 'ThumbnailShort' })),
  ];

  mkdirSync(join(dir, 'out'), { recursive: true });
  console.log(`Thumbnail: "${title}" | icon: ${icon}${tag ? ` | nhãn: ${tag}` : ''}`);
>>>>>>> 040b55232b642acae0bd0362341fc55bda7766d0
  const serveUrl = await bundle({ entryPoint: join(ROOT, 'src', 'index.ts') });
  for (const v of variants) {
    const props: ThumbnailProps = { title, icon, tag, brandName, theme: cfg.themes[v.theme] };
    const composition = await selectComposition({ serveUrl, id: v.id, inputProps: props });
    const output = join(dir, 'out', v.file);
    await renderStill({ serveUrl, composition, inputProps: props, output, imageFormat: 'png' });
    console.log(`  ✓ ${output} (${composition.width}×${composition.height}, ${v.theme})`);
  }
}

if (process.argv[1]?.replace(/\\/g, '/').endsWith('pipeline/thumbnail.ts')) {
<<<<<<< HEAD
  const args = process.argv.slice(2);
  const kind: ThumbKind | undefined = args.includes('--long') ? 'long' : args.includes('--short') ? 'short' : undefined;
  makeThumbnail(resolveProject(args.find((a) => !a.startsWith('--'))), kind).catch((e) => {
=======
  makeThumbnail(resolveProject(process.argv[2])).catch((e) => {
>>>>>>> 040b55232b642acae0bd0362341fc55bda7766d0
    console.error('LỖI:', e.message);
    process.exit(1);
  });
}
