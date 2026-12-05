// Kế hoạch chuyển động & âm thanh chung cho mọi video (không cần khai báo trong scenes.json):
// - Chuyển cảnh: tự chọn theo nội dung (cảnh đầu = "hook", cảnh title = vệt cam quét "wipe", còn lại xoay vòng slide/zoom/rise).
// - Hiệu ứng âm thanh: pop khi phần tử hiện, ting khi con số đếm xong, impact ở cảnh mở đầu.
//   Chuyển cảnh KHÔNG có tiếng (người dùng thấy chói, đã bỏ).
// - Nhạc nền: lặp suốt video, tự hạ âm lượng khi có giọng đọc.
import { createContext, useContext } from 'react';
import { revealFrames } from './lib';
import type { Timeline, TimelineAudio, TimelineScene, Transition, Visual } from './types';

export type Motion = Exclude<Transition, 'auto'> | 'hook';
export type SceneMotion = { enter: Motion; exit: Motion };

export const MotionContext = createContext<SceneMotion>({ enter: 'fade', exit: 'fade' });
export const useMotion = () => useContext(MotionContext);

/** Thời lượng hiệu ứng vào/ra (khung hình) và độ dài vệt quét "wipe". */
export const ENTER_FRAMES = 16;
export const EXIT_FRAMES = 10;
export const WIPE_FRAMES = 18;

const CYCLE: Motion[] = ['slide', 'zoom', 'rise'];

/** Kiểu chuyển cảnh của từng cảnh; hiệu ứng ra của cảnh i khớp hiệu ứng vào của cảnh i+1. */
export function planMotion(scenes: TimelineScene[]): SceneMotion[] {
  const enters: Motion[] = scenes.map((sc, i) => {
    if (sc.transition && sc.transition !== 'auto') return sc.transition;
    if (i === 0) return 'hook';
    if (sc.visual.type === 'title') return 'wipe';
    return CYCLE[i % CYCLE.length];
  });
  return scenes.map((_, i) => {
    const next = enters[i + 1];
    // Ra theo kiểu của cảnh sau; trước "wipe"/"cut" thì không cần hiệu ứng ra (vệt quét che chỗ cắt)
    const exit: Motion = !next || next === 'hook' ? 'fade' : next === 'wipe' ? 'cut' : next;
    return { enter: enters[i], exit };
  });
}

/** Số phần tử hiện lần lượt theo câu của một cảnh (để đặt tiếng "pop"). */
export function revealCount(v: Visual): number {
  switch (v.type) {
    case 'bullets':
      return v.items.length;
    case 'steps':
      return Math.min(5, v.steps.length);
    case 'chart':
      return Math.min(6, v.bars.length);
    case 'logos':
      return Math.min(6, v.items.length);
    case 'compare':
      return 2;
    case 'timeline':
      return Math.min(5, v.events.length);
    case 'terminal':
      return terminalSteps(v.lines).length;
    case 'code':
      return v.highlight?.length ?? 0;
    default:
      return 0;
  }
}

/** Gom dòng terminal thành các bước: một lệnh ("$ …") + các dòng kết quả theo sau. */
export function terminalSteps(lines: string[]): { cmd: string; out: string[] }[] {
  const steps: { cmd: string; out: string[] }[] = [];
  for (const l of lines) {
    if (l.startsWith('$ ') || !steps.length) steps.push({ cmd: l.startsWith('$ ') ? l.slice(2) : '', out: l.startsWith('$ ') ? [] : [l] });
    else steps[steps.length - 1].out.push(l);
  }
  return steps;
}

export type SfxName = 'pop' | 'ting' | 'impact';
export type SfxEvent = { name: SfxName; at: number; volume: number };

/** Âm lượng gốc từng loại (nhân thêm audio.sfxVolume trong config). Giọng đọc ~ -20 LUFS. */
const SFX_GAIN: Record<SfxName, number> = { pop: 0.22, ting: 0.16, impact: 0.32 };

export const DEFAULT_AUDIO: TimelineAudio = { music: true, musicVolume: 0.1, musicDuck: 0.45, sfx: true, sfxVolume: 1 };

/** Danh sách tiếng hiệu ứng theo khung hình tuyệt đối của video. */
export function planSfx(t: Timeline, motion: SceneMotion[]): SfxEvent[] {
  const a = { ...DEFAULT_AUDIO, ...t.audio };
  if (!a.sfx) return [];
  const ev: SfxEvent[] = [];
  const add = (name: SfxName, at: number) => ev.push({ name, at: Math.max(0, Math.round(at)), volume: SFX_GAIN[name] * a.sfxVolume });
  t.scenes.forEach((sc, i) => {
    const m = motion[i].enter;
    if (m === 'hook') add('impact', sc.from);
    const v = sc.visual;
    const n = revealCount(v);
    if (n > 0) {
      const revealAt = 'revealAt' in v ? v.revealAt : undefined;
      for (const r of revealFrames(n, sc, revealAt)) if (r > 8) add('pop', sc.from + r);
    }
    if (v.type === 'stat') add('ting', sc.from + 53);
  });
  // Bỏ tiếng trùng nhau quá gần (< 6 khung hình) để không bị dồn
  ev.sort((x, y) => x.at - y.at);
  return ev.filter((e, i) => i === 0 || e.at - ev[i - 1].at >= 6 || e.name !== ev[i - 1].name);
}

/** Âm lượng nhạc nền theo từng khung hình: hạ xuống khi có giọng đọc, lên lại mượt khi nghỉ. */
export function musicVolumes(t: Timeline): number[] {
  const a = { ...DEFAULT_AUDIO, ...t.audio };
  const n = t.totalFrames;
  const speaking = new Uint8Array(n);
  const mark = (from: number, dur: number) => {
    for (let f = Math.max(0, from); f < Math.min(n, from + dur); f++) speaking[f] = 1;
  };
  for (const sc of t.scenes) for (const s of sc.sentences) mark(sc.from + s.from, s.durationInFrames);
  const outro = t.brand?.outro;
  if (outro) for (const s of outro.sentences) mark(outro.from + s.from, s.durationInFrames);
  // Khoảng cách (khung hình) tới lúc đang đọc gần nhất
  const dist = new Float32Array(n).fill(1e9);
  let last = -1e9;
  for (let f = 0; f < n; f++) {
    if (speaking[f]) last = f;
    dist[f] = f - last;
  }
  last = 1e9;
  for (let f = n - 1; f >= 0; f--) {
    if (speaking[f]) last = f;
    dist[f] = Math.min(dist[f], last - f);
  }
  const RAMP = 15;
  return Array.from({ length: n }, (_, f) => {
    const k = Math.min(1, dist[f] / RAMP);
    const duck = a.musicDuck + (1 - a.musicDuck) * k;
    const fade = Math.min(1, f / 30, (n - f) / 75);
    return a.musicVolume * duck * Math.max(0, fade);
  });
}
