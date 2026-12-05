// Tạo thư mục dự án mới cho một video.
// Dùng: npm run new -- ten-video

import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { PROJECTS_DIR } from './lib/project';

const raw = process.argv.slice(2).join(' ').trim();
if (!raw) {
  console.error('Dùng: npm run new -- ten-video');
  process.exit(1);
}
const slug = raw
  .normalize('NFD')
  .replace(/[̀-ͯ]/g, '')
  .replace(/đ/g, 'd')
  .replace(/Đ/g, 'D')
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-|-$/g, '');
const d = new Date();
const date = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const dir = join(PROJECTS_DIR, `${date}-${slug}`);
if (existsSync(dir)) {
  console.error(`Dự án đã tồn tại: ${dir}`);
  process.exit(1);
}
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, 'script.txt'), '');
console.log(`Đã tạo dự án: ${dir}
Bước tiếp theo:
  1. Dán kịch bản vào script.txt
  2. Nhờ Claude: "chia cảnh cho dự án ${date}-${slug}"
  3. npm run tts -- ${slug}
  4. npm run preview -- ${slug}   (xem trước)
  5. npm run render -- ${slug}    (xuất MP4)`);
