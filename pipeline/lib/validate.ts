import { icons } from 'lucide-react';
<<<<<<< HEAD
import brands from '../../src/brands.json';
import type { ScenesFile, Transition, Visual } from '../../src/types';

const TYPES: Visual['type'][] = ['title', 'icon', 'bullets', 'steps', 'stat', 'compare', 'quote', 'chart', 'logos', 'terminal', 'code', 'timeline'];
const TRANSITIONS: Transition[] = ['auto', 'fade', 'slide', 'zoom', 'rise', 'wipe', 'cut'];

/** Icon Lucide, hoặc logo "brand:<tên>" đã có trong src/brands.json. */
export function iconExists(name: string): boolean {
  if (name.startsWith('brand:')) return name.slice(6) in brands;
=======
import type { ScenesFile, Visual } from '../../src/types';

const TYPES: Visual['type'][] = ['title', 'icon', 'bullets', 'steps', 'stat', 'compare', 'quote', 'chart'];

export function iconExists(name: string): boolean {
>>>>>>> 040b55232b642acae0bd0362341fc55bda7766d0
  const pascal = name
    .split(/[-_\s]+/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join('');
  return name in icons || pascal in icons;
}

<<<<<<< HEAD
const hint = (ic: string) =>
  ic.startsWith('brand:') ? `Tra cứu/thêm: npm run brands -- ${ic.slice(6)}` : 'Tra cứu: npm run icons -- <từ khóa>';

=======
>>>>>>> 040b55232b642acae0bd0362341fc55bda7766d0
/** Kiểm tra scenes.json, trả về danh sách lỗi (chặn) và cảnh báo (không chặn). */
export function validateScenes(f: ScenesFile): { errors: string[]; warnings: string[] } {
  const errors: string[] = [];
  const warnings: string[] = [];
  const ids = new Set<string>();
  if (!f.title) warnings.push('Thiếu "title".');
  if (!Array.isArray(f.scenes) || !f.scenes.length) errors.push('"scenes" rỗng.');
<<<<<<< HEAD
  if (f.thumbnail?.icon && !iconExists(f.thumbnail.icon)) warnings.push(`thumbnail: không có icon "${f.thumbnail.icon}" (sẽ thay bằng Sparkles). ${hint(f.thumbnail.icon)}`);
=======
  if (f.thumbnail?.icon && !iconExists(f.thumbnail.icon)) warnings.push(`thumbnail: không có icon "${f.thumbnail.icon}" (sẽ thay bằng Sparkles).`);
>>>>>>> 040b55232b642acae0bd0362341fc55bda7766d0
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
<<<<<<< HEAD
    if (s.transition && !TRANSITIONS.includes(s.transition)) errors.push(`${at}: transition không hợp lệ (chọn: ${TRANSITIONS.join(', ')}).`);
    if (v.type === 'terminal') {
      if (!v.lines?.length) errors.push(`${at}: terminal cần "lines".`);
      else if (!v.lines.some((l) => l.startsWith('$ '))) warnings.push(`${at}: terminal không có dòng lệnh nào (dòng lệnh bắt đầu bằng "$ ").`);
      if (v.lines?.length > 10) warnings.push(`${at}: terminal nên ≤ 10 dòng.`);
    }
    if (v.type === 'code') {
      const lines = (v.code ?? '').split('\n');
      if (!v.code) errors.push(`${at}: code cần "code".`);
      if (lines.length > 14) warnings.push(`${at}: code nên ≤ 14 dòng (hiện ${lines.length}).`);
      for (const h of v.highlight ?? []) if (h < 1 || h > lines.length) warnings.push(`${at}: highlight dòng ${h} không tồn tại.`);
    }
    if (v.type === 'timeline') {
      if (!v.events?.length) errors.push(`${at}: timeline cần "events".`);
      else if (v.events.length > 5) warnings.push(`${at}: timeline chỉ hiển thị tối đa 5 mốc.`);
    }
    if (v.type === 'logos') {
      icons.push(...v.items.map((i) => i.icon));
      if (!v.items.length || v.items.length > 6) warnings.push(`${at}: logos cần 1–6 logo (chỉ hiển thị 6 đầu tiên).`);
      for (const it of v.items) if (!it.label && !it.icon?.startsWith('brand:')) warnings.push(`${at}: logo "${it.icon}" không phải brand:, nên thêm "label".`);
    }
    for (const ic of icons) if (ic && !iconExists(ic)) warnings.push(`${at}: không có icon "${ic}" (sẽ thay bằng Sparkles). ${hint(ic)}`);
=======
    for (const ic of icons) if (ic && !iconExists(ic)) warnings.push(`${at}: không có icon "${ic}" (sẽ thay bằng Sparkles). Tra cứu: npm run icons -- <từ khóa>`);
>>>>>>> 040b55232b642acae0bd0362341fc55bda7766d0
  }
  return { errors, warnings };
}
