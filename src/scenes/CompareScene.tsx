import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneShell } from '../components/SceneShell';
import { alpha, enter, Heading, Icon, pop, revealFrames, RichText, useLayout, useTheme } from '../lib';
import type { CompareSide, Theme } from '../types';
import type { SceneProps } from './types';

function toneColor(theme: Theme, tone: CompareSide['tone']) {
  if (tone === 'bad') return theme.bad;
  if (tone === 'good') return theme.good;
  return theme.accent;
}

const Side: React.FC<{ side: CompareSide; start: number; fromLeft: boolean; defaultTone: CompareSide['tone'] }> = ({
  side,
  start,
  fromLeft,
  defaultTone,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const theme = useTheme();
  const { vertical } = useLayout();
  const tone = side.tone ?? defaultTone;
  const color = toneColor(theme, tone);
  const p = enter(frame, fps, start, 20);
  const itemIcon = tone === 'bad' ? 'X' : tone === 'good' ? 'Check' : 'Dot';
  return (
    <div
      style={{
        flex: 1,
        opacity: p,
        transform: `translateX(${(1 - p) * (fromLeft ? -80 : 80)}px)`,
        background: theme.card,
        borderRadius: 30,
        border: `3px solid ${alpha(color, 0.5)}`,
        overflow: 'hidden',
      }}
    >
      <div style={{ background: alpha(color, 0.18), padding: vertical ? '24px 36px' : '34px 44px', display: 'flex', alignItems: 'center', gap: 26 }}>
        {side.icon && <Icon name={side.icon} size={vertical ? 60 : 70} color={color} />}
        <div style={{ fontSize: vertical ? 46 : 50, fontWeight: 800, color: theme.text }}>
<<<<<<< HEAD
          <RichText text={side.title} delay={start} />
=======
          <RichText text={side.title} />
>>>>>>> 040b55232b642acae0bd0362341fc55bda7766d0
        </div>
      </div>
      <div style={{ padding: vertical ? '22px 36px 28px' : '30px 44px 40px', display: 'flex', flexDirection: 'column', gap: vertical ? 16 : 22 }}>
        {(side.items ?? []).map((it, i) => {
          const ip = enter(frame, fps, start + 12 + i * 8);
          return (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 20, opacity: ip, transform: `translateY(${(1 - ip) * 16}px)` }}>
              <Icon name={itemIcon} size={40} color={color} strokeWidth={3} />
              <div style={{ fontSize: vertical ? 40 : 38, color: theme.text, lineHeight: 1.3 }}>
<<<<<<< HEAD
                <RichText text={it} delay={start + 12 + i * 8} />
=======
                <RichText text={it} />
>>>>>>> 040b55232b642acae0bd0362341fc55bda7766d0
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/** So sánh hai phía (mặc định: trái = chưa tốt, phải = tốt). Khung dọc: trên/dưới. */
export const CompareScene: React.FC<SceneProps<'compare'>> = ({ visual, scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const theme = useTheme();
  const { vertical } = useLayout();
  const [a, b] = revealFrames(2, scene);
  const vs = pop(frame, fps, b - 6);
  return (
    <SceneShell duration={scene.durationInFrames}>
      <Heading text={visual.heading} frame={frame} fps={fps} />
      <div style={{ display: 'flex', flexDirection: vertical ? 'column' : 'row', alignItems: 'stretch', gap: vertical ? 70 : 60, position: 'relative' }}>
        <Side side={visual.left} start={a} fromLeft defaultTone="bad" />
        <Side side={visual.right} start={b} fromLeft={false} defaultTone="good" />
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            width: vertical ? 96 : 110,
            height: vertical ? 96 : 110,
            marginLeft: vertical ? -48 : -55,
            marginTop: vertical ? -48 : -55,
            borderRadius: '50%',
            background: theme.accent,
            color: theme.onAccent,
            fontSize: 42,
            fontWeight: 800,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `scale(${vs})`,
            boxShadow: `0 0 40px ${alpha(theme.accent, 0.5)}`,
          }}
        >
          VS
        </div>
      </div>
    </SceneShell>
  );
};
