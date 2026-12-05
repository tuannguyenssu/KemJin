import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
<<<<<<< HEAD
import type { Theme, TimelineAudio } from '../../src/types';
=======
import type { Theme } from '../../src/types';
>>>>>>> 040b55232b642acae0bd0362341fc55bda7766d0

export const ROOT = resolve(import.meta.dirname, '..', '..');
export const PROJECTS_DIR = join(ROOT, 'projects');

export type Config = {
  tts: {
    exe: string;
    voice: string;
    concurrency: number;
    pauseBetweenSentences: number;
    sceneTailPadding: number;
  };
  video: { width: number; height: number; fps: number };
  /** Tên theme đang dùng, là một khóa trong `themes` */
  theme: string;
  themes: Record<string, Theme>;
  subtitles: { enabled: boolean; maxCharsPerChunk: number };
  abbreviations: Record<string, string>;
<<<<<<< HEAD
  /** Nhạc nền & hiệu ứng âm thanh chung cho mọi video */
  audio?: TimelineAudio;
  brand?: {
    name: string;
    tagline?: string;
    /** Nhãn mặc định góc trên thumbnail, vd "Tin AI" */
=======
  brand?: {
    name: string;
    tagline?: string;
    /** Nhãn mặc định góc trên thumbnail, vd "TIN AI" */
>>>>>>> 040b55232b642acae0bd0362341fc55bda7766d0
    thumbnailTag?: string;
    intro?: { enabled: boolean; seconds: number };
    outro?: { enabled: boolean; minSeconds: number; title: string; subtitle?: string; narration?: string };
  };
};

export function loadConfig(): Config {
  return JSON.parse(readFileSync(join(ROOT, 'config.json'), 'utf8'));
}

/** Theme đang chọn trong config.json (có thể ghi đè bằng biến môi trường THEME). */
export function activeTheme(cfg: Config): Theme {
  const name = process.env.THEME || cfg.theme;
  const t = cfg.themes[name];
  if (!t) throw new Error(`Không có theme "${name}" trong config.json. Có: ${Object.keys(cfg.themes).join(', ')}`);
  return t;
}

/** Tìm thư mục dự án theo tên đầy đủ, hoặc theo một phần tên (lấy dự án mới nhất khớp). */
export function resolveProject(arg: string | undefined): string {
  if (!arg) {
    throw new Error('Thiếu tên dự án. Ví dụ: npm run tts -- ten-du-an');
  }
  const direct = [resolve(arg), join(PROJECTS_DIR, arg)].find((p) => existsSync(join(p, 'scenes.json')) || existsSync(join(p, 'script.txt')));
  if (direct) return direct;
  if (!existsSync(PROJECTS_DIR)) throw new Error(`Chưa có thư mục ${PROJECTS_DIR}`);
  const newest = (names: string[]) =>
    names
      .map((n) => join(PROJECTS_DIR, n))
      .filter((p) => statSync(p).isDirectory())
      .sort((a, b) => statSync(b).mtimeMs - statSync(a).mtimeMs)[0];
  const names = readdirSync(PROJECTS_DIR);
  // Ưu tiên tên khớp hoàn toàn (bỏ tiền tố ngày), để "introduction-rust" không lấy nhầm "introduction-rust-short".
  const exact = newest(names.filter((n) => n.replace(/^\d{4}-\d{2}-\d{2}-/, '') === arg));
  if (exact) return exact;
  const partial = newest(names.filter((n) => n.includes(arg)));
  if (!partial) throw new Error(`Không tìm thấy dự án "${arg}" trong ${PROJECTS_DIR}`);
  return partial;
}
