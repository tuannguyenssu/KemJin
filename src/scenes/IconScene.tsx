import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneShell } from '../components/SceneShell';
<<<<<<< HEAD
import { alpha, AnimatedText, enter, float, Icon, pop, useLayout, useTheme } from '../lib';
=======
import { alpha, AnimatedText, enter, Icon, pop, useLayout, useTheme } from '../lib';
>>>>>>> 040b55232b642acae0bd0362341fc55bda7766d0
import type { SceneProps } from './types';

/** Một khái niệm: icon lớn bên trái, tiêu đề + chú thích bên phải (khung dọc: icon trên, chữ dưới, căn giữa). */
export const IconScene: React.FC<SceneProps<'icon'>> = ({ visual, scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const theme = useTheme();
  const { vertical } = useLayout();
  const p = pop(frame, fps, 0);
  const cap = enter(frame, fps, 22);
  const pulse = 1 + 0.04 * Math.sin(frame / 10);
  const size = vertical ? 360 : 400;
  return (
    <SceneShell duration={scene.durationInFrames}>
      <div style={{ display: 'flex', flexDirection: vertical ? 'column' : 'row', alignItems: 'center', gap: vertical ? 56 : 110, textAlign: vertical ? 'center' : 'left' }}>
<<<<<<< HEAD
        <div style={{ position: 'relative', width: size, height: size, flexShrink: 0, transform: `translateY(${float(frame, 10)}px) scale(${p})` }}>
=======
        <div style={{ position: 'relative', width: size, height: size, flexShrink: 0, transform: `scale(${p})` }}>
>>>>>>> 040b55232b642acae0bd0362341fc55bda7766d0
          <svg width={size} height={size} style={{ position: 'absolute', inset: 0, transform: `rotate(${frame * 0.6}deg)` }}>
            <circle cx={size / 2} cy={size / 2} r={size / 2 - 6} fill="none" stroke={theme.accent} strokeWidth={4} strokeDasharray="18 22" opacity={0.7} />
          </svg>
          <div
            style={{
              position: 'absolute',
              inset: 40,
              borderRadius: '50%',
              background: alpha(theme.accent, 0.12),
              boxShadow: `0 0 120px ${alpha(theme.accent, 0.3)}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transform: `scale(${pulse})`,
            }}
          >
            <Icon name={visual.icon} size={vertical ? 150 : 170} color={theme.accent} strokeWidth={1.6} />
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 30, justifyContent: vertical ? 'center' : 'flex-start' }}>
          <AnimatedText text={visual.title} frame={frame} fps={fps} delay={8} style={{ fontSize: vertical ? 70 : 76, fontWeight: 800, color: theme.text, lineHeight: 1.2 }} />
          {visual.caption && (
            <div style={{ fontSize: 40, color: theme.muted, lineHeight: 1.45, opacity: cap, transform: `translateY(${(1 - cap) * 20}px)` }}>
              {visual.caption}
            </div>
          )}
        </div>
      </div>
    </SceneShell>
  );
};
