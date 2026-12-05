import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneShell } from '../components/SceneShell';
import { alpha, breathe, enter, monoFamily, revealFrames, useLayout, useTheme } from '../lib';
import type { SceneProps } from './types';

// Từ khóa thường gặp (JS/TS, Python, Rust, Go, Java, C…) — tô màu nhấn
const KEYWORDS = new Set(
  (
    'const let var function return if else for while do switch case break continue import from export default class new await async ' +
    'try catch finally throw typeof interface type extends implements public private protected static readonly enum ' +
    'def lambda pass yield with as in is not and or elif None True False self ' +
    'fn mut pub use struct impl trait match loop mod crate where ' +
    'func package go defer chan map range var ' +
    'int float double char bool void string null undefined true false this super'
  ).split(' '),
);

type Tok = { t: string; k: 'kw' | 'str' | 'com' | 'num' | 'fn' | 'txt' };

/** Tách một dòng mã thành các mảnh để tô màu (đủ dùng cho minh họa, không phải bộ phân tích cú pháp đầy đủ). */
function tokenize(line: string): Tok[] {
  const out: Tok[] = [];
  const re = /(\/\/.*$|#.*$|--.*$)|("(?:[^"\\]|\\.)*"?|'(?:[^'\\]|\\.)*'?|`(?:[^`\\]|\\.)*`?)|(\b\d[\d_.]*\b)|([A-Za-z_$][\w$]*)(?=\s*\()|([A-Za-z_$][\w$]*)|(\s+|.)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(line))) {
    if (m[1]) out.push({ t: m[1], k: 'com' });
    else if (m[2]) out.push({ t: m[2], k: 'str' });
    else if (m[3]) out.push({ t: m[3], k: 'num' });
    else if (m[4]) out.push({ t: m[4], k: KEYWORDS.has(m[4]) ? 'kw' : 'fn' });
    else if (m[5]) out.push({ t: m[5], k: KEYWORDS.has(m[5]) ? 'kw' : 'txt' });
    else out.push({ t: m[0], k: 'txt' });
  }
  return out;
}

/**
 * Đoạn mã trong cửa sổ trình soạn thảo: các dòng hiện lần lượt, dòng trong `highlight` sáng lên theo câu đọc.
 * Nền cửa sổ dùng màu chữ của theme, chữ dùng màu nền → luôn tương phản.
 */
export const CodeScene: React.FC<SceneProps<'code'>> = ({ visual, scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const theme = useTheme();
  const { vertical } = useLayout();
  const lines = visual.code.replace(/\t/g, '  ').replace(/\s+$/, '').split('\n');
  const hl = visual.highlight ?? [];
  const reveals = revealFrames(hl.length, scene, visual.revealAt);
  const activeK = reveals.reduce((acc, r, k) => (frame >= r ? k : acc), -1);
  const win = enter(frame, fps, 0, 20);
  const bg = theme.text;
  const fg = theme.background[0];
  const fontSize = vertical ? (lines.length > 12 ? 28 : 32) : lines.length > 10 ? 32 : 36;
  const color: Record<Tok['k'], string> = {
    kw: theme.accent,
    str: alpha(theme.accent, 0.78),
    com: alpha(fg, 0.42),
    num: theme.accent,
    fn: fg,
    txt: alpha(fg, 0.88),
  };

  return (
    <SceneShell duration={scene.durationInFrames}>
      <div
        style={{
          alignSelf: 'center',
          width: vertical ? '100%' : 1450,
          borderRadius: 26,
          overflow: 'hidden',
          background: bg,
          boxShadow: `0 30px 80px ${alpha(theme.secondary, 0.25)}`,
          opacity: win,
          transform: `translateY(${(1 - win) * 40}px)`,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '20px 28px', background: alpha(fg, 0.08) }}>
          {[theme.accent, alpha(fg, 0.45), alpha(fg, 0.25)].map((c, i) => (
            <div key={i} style={{ width: 20, height: 20, borderRadius: '50%', background: c }} />
          ))}
          {visual.title && <div style={{ marginLeft: 18, fontFamily: monoFamily, fontSize: 26, color: alpha(fg, 0.6) }}>{visual.title}</div>}
        </div>
        <div style={{ padding: vertical ? '24px 0 32px' : '30px 0 40px', fontFamily: monoFamily, fontSize, lineHeight: 1.6 }}>
          {lines.map((line, i) => {
            const n = i + 1;
            const p = enter(frame, fps, 4 + i * 2, 10);
            const k = hl.indexOf(n);
            const on = k !== -1 && k <= activeK;
            const current = on && k === activeK;
            const glow = current ? 0.16 + 0.08 * breathe(frame) : on ? 0.07 : 0;
            const dim = activeK >= 0 && !on;
            return (
              <div
                key={i}
                style={{
                  display: 'flex',
                  opacity: p * (dim ? 0.55 : 1),
                  background: glow ? alpha(theme.accent, glow) : 'transparent',
                  borderLeft: `6px solid ${current ? theme.accent : 'transparent'}`,
                  paddingRight: 30,
                }}
              >
                <div style={{ width: vertical ? 64 : 80, flexShrink: 0, textAlign: 'right', paddingRight: 24, color: alpha(fg, 0.3) }}>{n}</div>
                <div style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word', minWidth: 0 }}>
                  {tokenize(line).map((tk, j) => (
                    <span key={j} style={{ color: color[tk.k], fontWeight: tk.k === 'kw' || tk.k === 'fn' ? 700 : 400, fontStyle: tk.k === 'com' ? 'italic' : 'normal' }}>
                      {tk.t}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </SceneShell>
  );
};
