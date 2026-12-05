import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneShell } from '../components/SceneShell';
<<<<<<< HEAD
import { alpha, breathe, enter, Heading, pop, revealFrames, RichText, useLayout, useTheme } from '../lib';
=======
import { alpha, enter, Heading, pop, revealFrames, RichText, useLayout, useTheme } from '../lib';
>>>>>>> 040b55232b642acae0bd0362341fc55bda7766d0
import type { SceneProps } from './types';

/** Các bước theo thứ tự (tối đa 5): vòng tròn đánh số nối bằng đường tiến trình. */
export const StepsScene: React.FC<SceneProps<'steps'>> = ({ visual, scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const theme = useTheme();
  const steps = visual.steps.slice(0, 5);
  const n = steps.length;
  const reveals = revealFrames(n, scene, visual.revealAt);
  // Đường tiến trình chạy tới bước mới nhất đã hiện
  let progress = 0;
  reveals.forEach((r, i) => {
    if (i === 0) return;
    progress = Math.max(progress, ((i - 1) + enter(frame, fps, r - 6, 14)) / Math.max(1, n - 1));
  });
  const { vertical } = useLayout();

  if (vertical) {
    // Khung dọc: các bước xếp từ trên xuống, đường tiến trình chạy dọc bên trái
    const c = 104;
    const rowH = n >= 5 ? 150 : 178;
    return (
      <SceneShell duration={scene.durationInFrames}>
        <Heading text={visual.heading} frame={frame} fps={fps} />
        <div style={{ position: 'relative', marginTop: 10 }}>
          <div style={{ position: 'absolute', left: c / 2 - 4, top: c / 2, width: 8, height: rowH * (n - 1), borderRadius: 4, background: theme.track }} />
          <div
            style={{
              position: 'absolute',
              left: c / 2 - 4,
              top: c / 2,
              width: 8,
              height: rowH * (n - 1) * progress,
              borderRadius: 4,
              background: `linear-gradient(180deg, ${theme.secondary}, ${theme.accent})`,
            }}
          />
          {steps.map((s, i) => {
            const p = pop(frame, fps, reveals[i]);
            const tp = enter(frame, fps, reveals[i] + 4);
            const on = frame >= reveals[i];
            return (
              <div key={i} style={{ height: i < n - 1 ? rowH : c, display: 'flex', alignItems: 'flex-start', gap: 36 }}>
                <div
                  style={{
                    width: c,
                    height: c,
                    flexShrink: 0,
                    borderRadius: '50%',
                    background: on ? theme.accent : theme.track,
<<<<<<< HEAD
                    boxShadow: on ? `0 0 ${32 + 20 * breathe(frame)}px ${alpha(theme.accent, 0.3 + 0.2 * breathe(frame))}` : 'none',
=======
                    boxShadow: on ? `0 0 40px ${alpha(theme.accent, 0.45)}` : 'none',
>>>>>>> 040b55232b642acae0bd0362341fc55bda7766d0
                    color: on ? theme.onAccent : theme.muted,
                    fontSize: 50,
                    fontWeight: 800,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transform: `scale(${0.6 + 0.4 * p})`,
                    position: 'relative',
                  }}
                >
                  {i + 1}
                </div>
                <div
                  style={{
                    minHeight: c,
                    display: 'flex',
                    alignItems: 'center',
                    fontSize: n >= 5 ? 40 : 48,
                    fontWeight: 600,
                    color: theme.text,
                    lineHeight: 1.3,
                    opacity: tp,
                    transform: `translateX(${(1 - tp) * 24}px)`,
                  }}
                >
                  <div>
<<<<<<< HEAD
                    <RichText text={s} delay={reveals[i]} />
=======
                    <RichText text={s} />
>>>>>>> 040b55232b642acae0bd0362341fc55bda7766d0
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </SceneShell>
    );
  }

  const circle = 120;
  const colW = 1620 / n;

  return (
    <SceneShell duration={scene.durationInFrames}>
      <Heading text={visual.heading} frame={frame} fps={fps} />
      <div style={{ position: 'relative', marginTop: 30 }}>
        <div
          style={{
            position: 'absolute',
            top: circle / 2 - 4,
            left: colW / 2,
            width: colW * (n - 1),
            height: 8,
            borderRadius: 4,
            background: theme.track,
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: circle / 2 - 4,
            left: colW / 2,
            width: colW * (n - 1) * progress,
            height: 8,
            borderRadius: 4,
            background: `linear-gradient(90deg, ${theme.secondary}, ${theme.accent})`,
          }}
        />
        <div style={{ display: 'flex' }}>
          {steps.map((s, i) => {
            const p = pop(frame, fps, reveals[i]);
            const tp = enter(frame, fps, reveals[i] + 4);
            const on = frame >= reveals[i];
            return (
              <div key={i} style={{ width: colW, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                <div
                  style={{
                    width: circle,
                    height: circle,
                    borderRadius: '50%',
                    background: on ? theme.accent : theme.track,
<<<<<<< HEAD
                    boxShadow: on ? `0 0 ${32 + 20 * breathe(frame)}px ${alpha(theme.accent, 0.3 + 0.2 * breathe(frame))}` : 'none',
=======
                    boxShadow: on ? `0 0 40px ${alpha(theme.accent, 0.45)}` : 'none',
>>>>>>> 040b55232b642acae0bd0362341fc55bda7766d0
                    color: on ? theme.onAccent : theme.muted,
                    fontSize: 56,
                    fontWeight: 800,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transform: `scale(${0.6 + 0.4 * p})`,
                    position: 'relative',
                  }}
                >
                  {i + 1}
                </div>
                <div
                  style={{
                    marginTop: 40,
                    padding: '0 18px',
                    fontSize: n >= 5 ? 34 : 40,
                    fontWeight: 600,
                    color: theme.text,
                    lineHeight: 1.35,
                    opacity: tp,
                    transform: `translateY(${(1 - tp) * 24}px)`,
                  }}
                >
<<<<<<< HEAD
                  <RichText text={s} delay={reveals[i]} />
=======
                  <RichText text={s} />
>>>>>>> 040b55232b642acae0bd0362341fc55bda7766d0
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </SceneShell>
  );
};
