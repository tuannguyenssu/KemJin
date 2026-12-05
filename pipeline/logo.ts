// Sinh logo kênh "KemJin News" bằng code (SVG), phương án C "Scoop" (đã chốt).
// Phong cách tối giản: hình khối phẳng, 2 màu chính (cam đất + đen than) trên nền ngà.
// Hình học dùng chung với video ở src/brand.ts → logo trong file và trong video luôn khớp nhau.
// Dùng: npm run logo   → assets/logo/*.svg + preview.html

import { mkdirSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { BRAND, MARK, markColors, markSvg } from '../src/brand';
import { ROOT } from './lib/project';

const opentype = createRequire(import.meta.url)('opentype.js') as typeof import('opentype.js');
const OUT = join(ROOT, 'assets', 'logo');
mkdirSync(OUT, { recursive: true });

// Chữ trong logo được chuyển thành nét vẽ (path) từ font Be Vietnam Pro (OFL, assets/fonts/)
// → hiển thị giống hệt nhau trên mọi máy, không phụ thuộc font cài sẵn.
const FONTS = {
  bold: opentype.loadSync(join(ROOT, 'assets', 'fonts', 'BeVietnamPro-Bold.ttf')),
  regular: opentype.loadSync(join(ROOT, 'assets', 'fonts', 'BeVietnamPro-Regular.ttf')),
};

/** Chuyển chuỗi thành path SVG (có kerning + giãn chữ). Trả về path và độ rộng. */
function textPath(font: import('opentype.js').Font, text: string, size: number, x: number, baseline: number, tracking = 0) {
  const scale = size / font.unitsPerEm;
  const glyphs = font.stringToGlyphs(text);
  const parts: string[] = [];
  let cx = x;
  glyphs.forEach((g, i) => {
    parts.push(g.getPath(cx, baseline, size).toPathData(2));
    let adv = (g.advanceWidth ?? 0) * scale;
    if (i < glyphs.length - 1) adv += font.getKerningValue(g, glyphs[i + 1]) * scale + tracking;
    cx += adv;
  });
  return { d: parts.join(''), width: cx - x };
}

const C = BRAND.colors;
type Mode = 'light' | 'dark';
const S = MARK.size;

/** Biểu tượng vuông (ảnh đại diện; YouTube tự cắt tròn nên dấu hiệu thu nhỏ để có khoảng thở). */
function iconSvg(m: Mode) {
  const bg = m === 'light' ? C.ivory : C.slate;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${S} ${S}" width="${S}" height="${S}">
  <rect width="${S}" height="${S}" fill="${bg}"/>
  <g transform="translate(256 256) scale(0.82) translate(-256 -${MARK.centerY})">${markSvg(markColors(m))}</g>
</svg>`;
}

/** Chỉ dấu hiệu, nền trong suốt (watermark, chèn lên ảnh). */
function markOnlySvg(m: Mode) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${S} ${S}" width="${S}" height="${S}">
  <g transform="translate(256 256) scale(1.18) translate(-256 -${MARK.centerY})">${markSvg(markColors(m))}</g>
</svg>`;
}

/** Logo ngang: dấu hiệu + "KemJin News", nền trong suốt. mode = màu nền sẽ đặt lên. */
function horizontalSvg(m: Mode) {
  const text = m === 'light' ? C.slate : C.ivory;
  const size = 128;
  const baseline = 196;
  const [first, second] = BRAND.name.split(' ');
  const kem = textPath(FONTS.bold, first, size, 330, baseline, -3);
  const newsX = 330 + kem.width + 30;
  const news = textPath(FONTS.regular, second, size, newsX, baseline, -3);
  const W = Math.ceil(newsX + news.width + 30);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} 300" width="${W}" height="300">
  <g transform="translate(20 0) scale(0.56)">${markSvg(markColors(m))}</g>
  <path d="${kem.d}" fill="${text}"/>
  <path d="${news.d}" fill="${C.orange}"/>
</svg>`;
}

// Ghi đè các file của phương án C (không xóa file nào khác trong thư mục)
const files: Record<string, string> = {};
for (const m of ['light', 'dark'] as Mode[]) {
  files[`kemjin-news-icon-${m}.svg`] = iconSvg(m);
  files[`kemjin-news-horizontal-${m}.svg`] = horizontalSvg(m);
  files[`kemjin-news-mark-${m}.svg`] = markOnlySvg(m);
}
for (const [name, svg] of Object.entries(files)) writeFileSync(join(OUT, name), svg);

writeFileSync(
  join(OUT, 'preview.html'),
  `<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8"><title>Logo KemJin News</title>
<style>
  body{margin:0;padding:40px;background:#E8E6DC;font-family:'Segoe UI',Arial,sans-serif;color:#141413}
  .row{display:flex;gap:20px;margin-bottom:20px}
  .card{flex:1;border-radius:16px;padding:24px;display:flex;align-items:center;justify-content:center;gap:20px}
  .light{background:#FAF9F5}.dark{background:#141413}
  img.round{border-radius:50%}
</style></head><body><h1>KemJin News — logo "Scoop"</h1>
<div class="row">
  <div class="card light"><img class="round" src="kemjin-news-icon-light.svg" width="200"><img class="round" src="kemjin-news-icon-light.svg" width="64"><img class="round" src="kemjin-news-icon-light.svg" width="32"></div>
  <div class="card dark"><img class="round" src="kemjin-news-icon-dark.svg" width="200"><img class="round" src="kemjin-news-icon-dark.svg" width="64"><img class="round" src="kemjin-news-icon-dark.svg" width="32"></div>
</div>
<div class="row">
  <div class="card light"><img src="kemjin-news-horizontal-light.svg" width="460"></div>
  <div class="card dark"><img src="kemjin-news-horizontal-dark.svg" width="460"></div>
</div>
<div class="row">
  <div class="card light"><img src="kemjin-news-mark-light.svg" width="120"></div>
  <div class="card dark"><img src="kemjin-news-mark-dark.svg" width="120"></div>
</div>
</body></html>`,
);
console.log(`Đã tạo ${Object.keys(files).length} file SVG + preview.html trong ${OUT}`);
