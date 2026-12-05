import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneShell } from '../components/SceneShell';
<<<<<<< HEAD
import { alpha, breathe, enter, float, Heading, Icon, pop, revealFrames, RichText, useLayout, useTheme } from '../lib';
=======
import { alpha, enter, Heading, Icon, pop, revealFrames, RichText, useLayout, useTheme } from '../lib';
>>>>>>> 040b55232b642acae0bd0362341fc55bda7766d0
import type { SceneProps } from './types';

/** Danh sách ý: ≤3 ý xếp thành thẻ ngang, ≥4 ý xếp lưới 2 cột (khung dọc: 1 cột). Ý đang được đọc sẽ sáng viền. */
export const BulletsScene: React.FC<SceneProps<'bullets'>> = ({ visual, scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const theme = useTheme();
  const items = visual.items;
  const reveals = revealFrames(items.length, scene, visual.revealAt);
  const activeIdx = reveals.reduce((acc, r, i) => (frame >= r ? i : acc), -1);
  const { vertical } = useLayout();
  const wide = !vertical && items.length <= 3;
  // Khung dọc nhiều ý: thu gọn thẻ cho vừa chiều cao
  const dense = vertical && items.length >= 5;

  return (
    <SceneShell duration={scene.durationInFrames}>
      <Heading text={visual.heading} frame={frame} fps={fps} />
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: vertical ? '1fr' : wide ? `repeat(${items.length}, 1fr)` : '1fr 1fr',
          gap: wide ? 44 : dense ? 18 : vertical ? 26 : 32,
        }}
      >
        {items.map((it, i) => {
          const p = enter(frame, fps, reveals[i]);
          const ip = pop(frame, fps, reveals[i] + 2);
          const active = i === activeIdx;
          return (
            <div
              key={i}
              style={{
                opacity: p,
                transform: `translateY(${(1 - p) * 50}px) scale(${active ? 1.03 : 1})`,
                background: theme.card,
                border: `3px solid ${active ? theme.accent : theme.border}`,
<<<<<<< HEAD
                boxShadow: active ? `0 0 ${40 + 24 * breathe(frame)}px ${alpha(theme.accent, 0.16 + 0.14 * breathe(frame))}` : 'none',
=======
                boxShadow: active ? `0 0 50px ${alpha(theme.accent, 0.25)}` : 'none',
>>>>>>> 040b55232b642acae0bd0362341fc55bda7766d0
                borderRadius: 28,
                padding: wide ? '54px 40px' : dense ? '18px 30px' : '28px 34px',
                display: 'flex',
                flexDirection: wide ? 'column' : 'row',
                alignItems: 'center',
                textAlign: wide ? 'center' : 'left',
                gap: wide ? 34 : 30,
              }}
            >
              <div
                style={{
                  width: wide ? 140 : dense ? 76 : 96,
                  height: wide ? 140 : dense ? 76 : 96,
                  flexShrink: 0,
                  borderRadius: '50%',
                  background: alpha(active ? theme.accent : theme.secondary, 0.15),
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
<<<<<<< HEAD
                  transform: `translateY(${float(frame, 4, 80, i * 25)}px) scale(${ip})`,
=======
                  transform: `scale(${ip})`,
>>>>>>> 040b55232b642acae0bd0362341fc55bda7766d0
                }}
              >
                {it.icon ? (
                  <Icon name={it.icon} size={wide ? 76 : dense ? 42 : 52} color={active ? theme.accent : theme.secondary} />
                ) : (
                  <span style={{ fontSize: wide ? 64 : 46, fontWeight: 800, color: active ? theme.accent : theme.secondary }}>{i + 1}</span>
                )}
              </div>
              <div style={{ fontSize: wide ? 42 : vertical ? (dense ? 38 : 44) : 38, fontWeight: 600, color: theme.text, lineHeight: 1.35 }}>
<<<<<<< HEAD
                <RichText text={it.text} delay={reveals[i]} />
=======
                <RichText text={it.text} />
>>>>>>> 040b55232b642acae0bd0362341fc55bda7766d0
              </div>
            </div>
          );
        })}
      </div>
    </SceneShell>
  );
};
