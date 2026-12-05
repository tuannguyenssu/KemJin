// Logo thương hiệu (vector, một màu, tô theo theme) cho video: tra cứu và chép vào src/brands.json.
// Nguồn: LobeHub Icons (hãng/mô hình AI, MIT) và Simple Icons (thương hiệu công nghệ, CC0).
//
// Dùng:
//   npm run brands -- openai google          tra cứu theo từ khóa (cả hai nguồn)
//   npm run brands -- add openai claude      thêm (ưu tiên LobeHub, không có thì Simple Icons)
//   npm run brands -- add si:google          thêm từ nguồn chỉ định (lh: / si:)
//   npm run brands -- add aws=lh:aws         đặt tên khóa riêng
//   npm run brands -- list                   liệt kê logo đã có
//   npm run brands -- remove <tên>
// Trong scenes.json dùng "icon": "brand:<tên>".

import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import * as simpleIcons from 'simple-icons';
import type { BrandIcon } from '../src/types';

const OUT = join(process.cwd(), 'src', 'brands.json');
const require = createRequire(import.meta.url);
const LH_DIR = join(dirname(require.resolve('@lobehub/icons-static-svg/package.json')), 'icons');
// Biến thể của LobeHub không dùng: bản màu, bản có chữ, bản ghép
const LH_VARIANT = /-(color|text|brand|cn|combine|text-cn|brand-color|combine-color)$/;

type SiIcon = { title: string; slug: string; path: string };
const SI: SiIcon[] = Object.values(simpleIcons as Record<string, unknown>).filter(
  (v): v is SiIcon => !!v && typeof v === 'object' && 'slug' in v && 'path' in v,
);
const LH: string[] = readdirSync(LH_DIR)
  .filter((f) => f.endsWith('.svg'))
  .map((f) => f.slice(0, -4))
  .filter((s) => !LH_VARIANT.test(s));

const load = (): Record<string, BrandIcon> => (existsSync(OUT) ? JSON.parse(readFileSync(OUT, 'utf8')) : {});
const save = (b: Record<string, BrandIcon>) => {
  const sorted = Object.fromEntries(Object.entries(b).sort(([a], [c]) => a.localeCompare(c)));
  writeFileSync(OUT, JSON.stringify(sorted, null, 2) + '\n');
};

/** Đọc một logo LobeHub; chỉ nhận SVG một màu gồm các thẻ <path>. */
function fromLobe(slug: string): BrandIcon {
  const file = join(LH_DIR, `${slug}.svg`);
  if (!existsSync(file)) throw new Error(`LobeHub không có "${slug}"`);
  const svg = readFileSync(file, 'utf8');
  const root = svg.match(/^<svg([^>]*)>/)?.[1] ?? '';
  const title = svg.match(/<title>([^<]*)<\/title>/)?.[1] ?? slug;
  const body = svg
    .replace(/^<svg[^>]*>/, '')
    .replace(/<\/svg>\s*$/, '')
    .replace(/<title>[^<]*<\/title>/, '')
    .trim();
  const tags = [...body.matchAll(/<([a-zA-Z]+)/g)].map((m) => m[1]);
  const bad = tags.filter((t) => t !== 'path');
  if (bad.length) throw new Error(`LobeHub "${slug}" có thẻ không hỗ trợ: ${[...new Set(bad)].join(', ')}`);
  const fills = [...body.matchAll(/\b(fill|stroke)="([^"]*)"/g)].map((m) => m[2]).filter((c) => c !== 'currentColor' && c !== 'none');
  if (fills.length) throw new Error(`LobeHub "${slug}" có màu cứng (${[...new Set(fills)].join(', ')}), không phải logo một màu`);
  if (/\b(style|opacity|fill-opacity|transform)=/.test(body)) throw new Error(`LobeHub "${slug}" có style/opacity/transform, không hỗ trợ`);
  // Bỏ thuộc tính không cần, giữ d và fill-rule/clip-rule của từng path
  const clean = body.replace(/\s(fill|stroke)="[^"]*"/g, '');
  return {
    title,
    source: `lh:${slug}`,
    viewBox: root.match(/viewBox="([^"]*)"/)?.[1] ?? '0 0 24 24',
    ...(/fill-rule="evenodd"/.test(root) ? { fillRule: 'evenodd' as const } : {}),
    body: clean,
  };
}

function fromSimple(slug: string): BrandIcon {
  const ic = SI.find((i) => i.slug === slug);
  if (!ic) throw new Error(`Simple Icons không có "${slug}"`);
  return { title: ic.title, source: `si:${slug}`, viewBox: '0 0 24 24', body: `<path d="${ic.path}"/>` };
}

function resolve(spec: string): BrandIcon {
  const [src, slug] = spec.includes(':') ? spec.split(':') : ['', spec];
  if (src === 'lh') return fromLobe(slug);
  if (src === 'si') return fromSimple(slug);
  if (LH.includes(slug)) return fromLobe(slug);
  return fromSimple(slug);
}

const [cmd, ...rest] = process.argv.slice(2);
const brands = load();

if (!cmd) {
  console.log(`Đã có ${Object.keys(brands).length} logo trong src/brands.json. Nguồn: LobeHub ${LH.length}, Simple Icons ${SI.length}.`);
  console.log('Dùng: npm run brands -- <từ khóa> | add <tên>[=lh:/si:<slug>] | list | remove <tên>');
} else if (cmd === 'list') {
  for (const [k, b] of Object.entries(brands)) console.log(`brand:${k}`.padEnd(28) + `${b.title} (${b.source})`);
} else if (cmd === 'add') {
  let n = 0;
  for (const arg of rest) {
    const [key, spec] = arg.includes('=') ? arg.split('=') : [arg.replace(/^(lh|si):/, ''), arg];
    try {
      const b = resolve(spec);
      brands[key] = b;
      n++;
      console.log(`  ✓ brand:${key} ← ${b.title} (${b.source})`);
    } catch (e) {
      console.log(`  ✗ ${arg}: ${(e as Error).message}`);
      process.exitCode = 1;
    }
  }
  if (n) save(brands);
} else if (cmd === 'remove') {
  for (const k of rest) {
    if (brands[k]) delete brands[k];
    else console.log(`  (không có brand:${k})`);
  }
  save(brands);
} else {
  for (const w of [cmd, ...rest].map((x) => x.toLowerCase())) {
    const lh = LH.filter((s) => s.includes(w));
    const si = SI.filter((i) => i.slug.includes(w) || i.title.toLowerCase().includes(w)).map((i) => i.slug);
    const have = Object.keys(brands).filter((k) => k.includes(w));
    console.log(`${w}:`);
    console.log(`  đã có : ${have.length ? have.map((k) => `brand:${k}`).join(', ') : '-'}`);
    console.log(`  lh    : ${lh.length ? lh.slice(0, 30).join(', ') : '-'}`);
    console.log(`  si    : ${si.length ? si.slice(0, 30).join(', ') : '-'}`);
  }
}
