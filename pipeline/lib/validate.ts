import { icons } from 'lucide-react';
import type { ScenesFile, Visual } from '../../src/types';

const TYPES: Visual['type'][] = ['title', 'icon', 'bullets', 'steps', 'stat', 'compare', 'quote', 'chart'];

export function iconExists(name: string): boolean {
  const pascal = name
    .split(/[-_\s]+/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join('');
  return name in icons || pascal in icons;
}

/** Kiểm tra scenes.json, trả về danh sách lỗi (chặn) và cảnh báo (không chặn). */
export function validateScenes(f: ScenesFile): { errors: string[]; warnings: string[] } {
  const errors: string[] = [];
  const warnings: string[] = [];
  const ids = new Set<string>();
  if (!f.title) warnings.push('Thiếu "title".');
  if (!Array.isArray(f.scenes) || !f.scenes.length) errors.push('"scenes" rỗng.');
  if (f.thumbnail?.icon && !iconExists(f.thumbnail.icon)) warnings.push(`thumbnail: không có icon "${f.thumbnail.icon}" (sẽ thay bằng Sparkles).`);
  if (f.thumbnail?.title && f.thumbnail.title.replace(/\*/g, '').length > 54) warnings.push('thumbnail: tiêu đề quá dài, nên ≤ 8 từ để đọc được trên điện thoại.');
  for (const s of f.scenes ?? []) {
    const at = `Cảnh ${s.id ?? '?'}`;
    if (!s.id) errors.push(`${at}: thiếu "id".`);
    else if (ids.has(s.id)) errors.push(`${at}: trùng id.`);
    ids.add(s.id);
    if (!s.narration?.trim()) errors.push(`${at}: thiếu "narration".`);
    const v = s.visual as Visual | undefined;
    if (!v || !TYPES.includes(v.type)) {
      errors.push(`${at}: visual.type không hợp lệ (chọn: ${TYPES.join(', ')}).`);
      continue;
    }
    const icons: (string | undefined)[] = [];
    if (v.type === 'title' || v.type === 'stat') icons.push(v.icon);
    if (v.type === 'icon') icons.push(v.icon);
    if (v.type === 'bullets') {
      icons.push(...v.items.map((i) => i.icon));
      if (v.items.length > 6) warnings.push(`${at}: bullets nên tối đa 6 ý.`);
    }
    if (v.type === 'compare') icons.push(v.left.icon, v.right.icon);
    if (v.type === 'steps' && v.steps.length > 5) warnings.push(`${at}: steps chỉ hiển thị tối đa 5 bước.`);
    if (v.type === 'chart' && v.bars.length > 6) warnings.push(`${at}: chart chỉ hiển thị tối đa 6 cột.`);
    for (const ic of icons) if (ic && !iconExists(ic)) warnings.push(`${at}: không có icon "${ic}" (sẽ thay bằng Sparkles). Tra cứu: npm run icons -- <từ khóa>`);
  }
  return { errors, warnings };
}
