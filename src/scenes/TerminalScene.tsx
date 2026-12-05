import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneShell } from '../components/SceneShell';
import { terminalSteps } from '../fx';
import { alpha, enter, monoFamily, revealFrames, useLayout, useTheme } from '../lib';
import type { SceneProps } from './types';

/**
 * Cửa sổ dòng lệnh: mỗi lệnh ("$ …") được gõ từng ký tự khi tới câu tương ứng, kết quả hiện ngay sau khi gõ xong.
 * Nền cửa sổ dùng màu chữ của theme (đen than ở theme sáng), chữ dùng màu nền → luôn tương phản.
 */
export const TerminalScene: React.FC<SceneProps<'terminal'>> = ({ visual, scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const theme = useTheme();
  const { vertical } = useLayout();
  const steps = terminalSteps(visual.lines);
  const reveals = revealFrames(steps.length, scene, visual.revealAt);
  const win = enter(frame, fps, 0, 20);
  const bg = theme.text;
  const fg = theme.background[0];
  const fontSize = vertical ? 34 : 38;

  // Tốc độ gõ: tối đa 1,6 khung hình/ký tự, nhanh hơn nếu phải xong trước lệnh kế tiếp
  const timing = steps.map((st, i) => {
    const start = reveals[i];
    const next = reveals[i + 1] ?? scene.durationInFrames - 20;
    const speed = st.cmd ? Math.min(1.6, Math.max(0.4, (next - start - 14) / st.cmd.length)) : 0;
    const typedEnd = start + Math.ceil(st.cmd.length * speed);
    return { start, speed, typedEnd };
  });
  const typingIdx = timing.findIndex((t) => frame >= t.start && frame < t.typedEnd);
  const lastShown = timing.reduce((acc, t, i) => (frame >= t.start ? i : acc), -1);
  const cursorOn = Math.floor(frame / 15) % 2 === 0;

  return (
    <SceneShell duration={scene.durationInFrames}>
      <div
        style={{
          alignSelf: 'center',
          width: vertical ? '100%' : 1400,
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
          <div style={{ marginLeft: 18, fontFamily: monoFamily, fontSize: 26, color: alpha(fg, 0.6) }}>{visual.title ?? 'terminal'}</div>
        </div>
        <div
          style={{
            padding: vertical ? '30px 32px 40px' : '36px 44px 48px',
            fontFamily: monoFamily,
            fontSize,
            lineHeight: 1.55,
            color: fg,
            minHeight: vertical ? 420 : 380,
            whiteSpace: 'pre-wrap',
            wordBreak: 'break-word',
          }}
        >
          {steps.map((st, i) => {
            const t = timing[i];
            if (frame < t.start) return null;
            const typed = st.cmd ? st.cmd.slice(0, Math.max(0, Math.floor((frame - t.start) / t.speed))) : '';
            const showCursor = (typingIdx === i || (typingIdx === -1 && i === lastShown && frame >= t.typedEnd && !st.out.length)) && cursorOn;
            return (
              <div key={i} style={{ marginBottom: 10 }}>
                {st.cmd && (
                  <div>
                    <span style={{ color: theme.accent, fontWeight: 700 }}>$ </span>
                    <span>{typed}</span>
                    {showCursor && <span style={{ background: fg, color: bg }}> </span>}
                  </div>
                )}
                {st.out.map((o, j) => {
                  const at = t.typedEnd + 6 + j * 4;
                  if (frame < at) return null;
                  const op = enter(frame, fps, at, 8);
                  return (
                    <div key={j} style={{ color: alpha(fg, 0.72), opacity: op }}>
                      {o || ' '}
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
    </SceneShell>
  );
};
