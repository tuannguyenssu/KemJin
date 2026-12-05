// Xuất ảnh PNG nhận diện kênh cho YouTube và Facebook từ các file SVG logo.
// Dùng: npm run logo:png   (chạy `npm run logo` trước nếu vừa sửa logo)
// Kết quả: assets/logo/png/
//   - kemjin-news-avatar-{light,dark}.png   800×800   ảnh đại diện (YouTube tự cắt tròn)
//   - kemjin-news-banner-{light,dark}.png   2560×1440 ảnh bìa (chữ nằm trong vùng an toàn 1546×423)
//   - kemjin-news-watermark.png             150×150   hình mờ video: tròn nền ngà, góc trong suốt
//   - kemjin-news-watermark-mark.png        150×150   hình mờ chỉ có cây kem, nền trong suốt
//   Facebook:
//   - kemjin-news-facebook-avatar-{light,dark}.png  1080×1080 ảnh đại diện Trang (Facebook tự cắt tròn)
//   - kemjin-news-facebook-cover-{light,dark}.png   1702×630  ảnh bìa (gấp đôi chuẩn 851×315; chữ nằm giữa, vùng an toàn ~1120 px ngang)

import { existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition } from '@remotion/renderer';
import type { BrandAssetProps } from '../src/components/BrandAsset';
import { loadConfig, ROOT } from './lib/project';

const LOGO_DIR = join(ROOT, 'assets', 'logo');
const OUT = join(LOGO_DIR, 'png');

async function main() {
  if (!existsSync(join(LOGO_DIR, 'kemjin-news-icon-light.svg'))) throw new Error('Chưa có file SVG logo. Hãy chạy: npm run logo');
  mkdirSync(OUT, { recursive: true });
  const tagline = loadConfig().brand?.tagline;

  const assets: (BrandAssetProps & { file: string })[] = [
    { file: 'kemjin-news-avatar-light.png', kind: 'avatar', mode: 'light', width: 800, height: 800 },
    { file: 'kemjin-news-avatar-dark.png', kind: 'avatar', mode: 'dark', width: 800, height: 800 },
    { file: 'kemjin-news-banner-light.png', kind: 'banner', mode: 'light', width: 2560, height: 1440, tagline },
    { file: 'kemjin-news-banner-dark.png', kind: 'banner', mode: 'dark', width: 2560, height: 1440, tagline },
    { file: 'kemjin-news-watermark.png', kind: 'watermark', mode: 'light', width: 150, height: 150 },
    { file: 'kemjin-news-watermark-mark.png', kind: 'watermark-mark', mode: 'light', width: 150, height: 150 },
    { file: 'kemjin-news-facebook-avatar-light.png', kind: 'avatar', mode: 'light', width: 1080, height: 1080 },
    { file: 'kemjin-news-facebook-avatar-dark.png', kind: 'avatar', mode: 'dark', width: 1080, height: 1080 },
    { file: 'kemjin-news-facebook-cover-light.png', kind: 'fb-cover', mode: 'light', width: 1702, height: 630, tagline },
    { file: 'kemjin-news-facebook-cover-dark.png', kind: 'fb-cover', mode: 'dark', width: 1702, height: 630, tagline },
  ];

  console.log('Đang đóng gói Remotion…');
  const serveUrl = await bundle({ entryPoint: join(ROOT, 'src', 'index.ts'), publicDir: LOGO_DIR });
  for (const { file, ...props } of assets) {
    const composition = await selectComposition({ serveUrl, id: 'BrandAsset', inputProps: props });
    await renderStill({ serveUrl, composition, inputProps: props, output: join(OUT, file), imageFormat: 'png' });
    console.log(`  ✓ ${file} (${props.width}×${props.height})`);
  }
  console.log(`Xong! Ảnh nằm trong ${OUT}`);
}

main().catch((e) => {
  console.error('LỖI:', e.message);
  process.exit(1);
});
