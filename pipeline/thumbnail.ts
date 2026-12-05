// Tạo ảnh thumbnail YouTube cho một dự án: bản ngang 1280×720 và bản dọc 1080×1920 cho Shorts.
// Dùng: npm run thumb -- <ten-du-an>
// Kết quả: out/thumbnail.png (theme đang dùng) + out/thumbnail-alt.png (nền sáng/tối ngược lại, để thử A/B trên YouTube)
//          out/short-thumbnail.png + out/short-thumbnail-alt.png (bản dọc tương ứng)
// Nội dung lấy từ "thumbnail" trong scenes.json; nếu thiếu thì lấy tiêu đề + icon của cảnh "title" đầu tiên.

import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition } from '@remotion/renderer';
import type { ThumbnailProps } from '../src/components/Thumbnail';
import type { ScenesFile } from '../src/types';
import { loadConfig, resolveProject, ROOT } from './lib/project';

export async function makeThumbnail(dir: string) {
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
    ...themes.map((t) => ({ file: `thumbnail${t.suffix}.png`, theme: t.theme, id: 'Thumbnail' })),
    ...themes.map((t) => ({ file: `short-thumbnail${t.suffix}.png`, theme: t.theme, id: 'ThumbnailShort' })),
  ];

  mkdirSync(join(dir, 'out'), { recursive: true });
  console.log(`Thumbnail: "${title}" | icon: ${icon}${tag ? ` | nhãn: ${tag}` : ''}`);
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
  makeThumbnail(resolveProject(process.argv[2])).catch((e) => {
    console.error('LỖI:', e.message);
    process.exit(1);
  });
}
