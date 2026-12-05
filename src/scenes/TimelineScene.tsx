import React from 'react';
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneShell } from '../components/SceneShell';
import { alpha, breathe, enter, Heading, pop, revealFrames, RichText, useLayout, useTheme } from '../lib';
import type { SceneProps } from './types';

/**
 * Trục thời gian (≤ 5 mốc): đường trục kéo dài tới mốc đang được nhắc, mốc mới nhất sáng màu nhấn.
 * Khung ngang: trục nằm ngang, ngày phía trên, nội dung phía dưới. Khung dọc: trục dọc bên trái.
 */
export const TimelineScene: React.FC<SceneProps<'timeline'>> = ({ visual, scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const theme = useTheme();
  const { vertical } = useLayout();
  const events = visual.events.slice(0, 5);
  const n = events.length;
  const reveals = revealFrames(n, scene, visual.revealAt);
  const activeIdx = reveals.reduce((acc, r, i) => (frame >= r ? i : acc), -1);
  // Độ dài trục: chạy mượt tới vị trí mốc mới nhất (0 → 1)
  const pos = (i: number) => (n === 1 ? 0.5 : i / (n - 1));
  const target = reveals.map((r, i) =>
    interpolate(frame, [r - 2, r + 14], [i === 0 ? 0 : pos(i - 1), pos(i)], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    }),
  );
  const axis = activeIdx < 0 ? 0 : target[activeIdx];
  const DOT = vertical ? 34 : 38;

  const dot = (i: number) => {
    const on = i <= activeIdx;
    const cur = i === activeIdx;
    const s = pop(frame, fps, reveals[i]);
    return (
      <div
        style={{
          width: DOT,
          height: DOT,
          borderRadius: '50%',
          flexShrink: 0,
          background: on ? theme.accent : theme.card,
          border: `5px solid ${on ? theme.accent : theme.border}`,
          boxShadow: cur ? `0 0 ${20 + 20 * breathe(frame)}px ${alpha(theme.accent, 0.5)}` : 'none',
          transform: `scale(${0.6 + 0.4 * s * (cur ? 1.25 : 1)})`,
        }}
      />
    );
  };

  if (vertical) {
    return (
      <SceneShell duration={scene.durationInFrames}>
        <Heading text={visual.heading} frame={frame} fps={fps} />
        <div>
          {events.map((e, i) => {
            const p = enter(frame, fps, reveals[i] + 2);
            // Đoạn trục nối xuống mốc kế tiếp, tô dần khi mốc sau được nhắc tới
            const seg =
              i < n - 1
                ? interpolate(frame, [reveals[i + 1] - 2, reveals[i + 1] + 14], [0, 1], {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp',
                    easing: Easing.out(Easing.cubic),
                  })
                : 0;
            return (
              <div key={i} style={{ display: 'flex', alignItems: 'stretch', opacity: 0.25 + 0.75 * p }}>
                <div style={{ width: DOT, flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <div style={{ marginTop: 8 }}>{dot(i)}</div>
                  {i < n - 1 && (
                    <div style={{ flex: 1, width: 6, borderRadius: 3, background: theme.track, marginTop: 6, position: 'relative', overflow: 'hidden' }}>
                      <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: `${seg * 100}%`, background: theme.accent }} />
                    </div>
                  )}
                </div>
                <div style={{ paddingLeft: 34, paddingBottom: i < n - 1 ? 44 : 0, transform: `translateX(${(1 - p) * 30}px)` }}>
                  <div style={{ fontSize: 44, fontWeight: 800, color: i <= activeIdx ? theme.accent : theme.muted, lineHeight: 1.2 }}>{e.date}</div>
                  <div style={{ fontSize: 40, fontWeight: 600, color: theme.text, lineHeight: 1.35, marginTop: 8 }}>
                    <RichText text={e.text} delay={reveals[i]} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </SceneShell>
    );
  }

  const colW = 100 / n;
  return (
    <SceneShell duration={scene.durationInFrames}>
      <Heading text={visual.heading} frame={frame} fps={fps} />
      <div style={{ position: 'relative', marginTop: 20 }}>
        {/* Trục ngang nối tâm mốc đầu và mốc cuối */}
        <div style={{ position: 'absolute', top: 120 + DOT / 2 - 3, left: `${colW / 2}%`, right: `${colW / 2}%`, height: 6, borderRadius: 3, background: theme.track }} />
        <div style={{ position: 'absolute', top: 120 + DOT / 2 - 3, left: `${colW / 2}%`, width: `${(100 - colW) * axis}%`, height: 6, borderRadius: 3, background: theme.accent }} />
        <div style={{ display: 'flex' }}>
          {events.map((e, i) => {
            const p = enter(frame, fps, reveals[i] + 2);
            return (
              <div key={i} style={{ width: `${colW}%`, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '0 16px' }}>
                <div style={{ height: 120, display: 'flex', alignItems: 'flex-end', paddingBottom: 22, opacity: p, transform: `translateY(${(1 - p) * -20}px)` }}>
                  <div style={{ fontSize: n > 4 ? 42 : 50, fontWeight: 800, color: i <= activeIdx ? theme.accent : theme.muted, lineHeight: 1.1 }}>{e.date}</div>
                </div>
                {dot(i)}
                <div style={{ marginTop: 30, fontSize: n > 4 ? 32 : 36, fontWeight: 600, color: theme.text, lineHeight: 1.35, opacity: p, transform: `translateY(${(1 - p) * 20}px)` }}>
                  <RichText text={e.text} delay={reveals[i]} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </SceneShell>
  );
};
