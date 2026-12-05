import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneShell } from '../components/SceneShell';
<<<<<<< HEAD
import { alpha, AnimatedText, enter, float, Icon, pop, useLayout, useTheme } from '../lib';
=======
import { alpha, AnimatedText, enter, Icon, pop, useLayout, useTheme } from '../lib';
>>>>>>> 040b55232b642acae0bd0362341fc55bda7766d0
import type { SceneProps } from './types';

export const TitleScene: React.FC<SceneProps<'title'>> = ({ visual, scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const theme = useTheme();
  const { vertical } = useLayout();
  const iconP = pop(frame, fps, 0);
  const words = visual.title.split(/\s+/).length;
  const bar = enter(frame, fps, 8 + words * 3, 20);
  const sub = enter(frame, fps, 14 + words * 3);
  const glow = 0.25 + 0.1 * Math.sin(frame / 12);
  return (
    <SceneShell duration={scene.durationInFrames}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
        {visual.icon && (
          <div
            style={{
              width: 190,
              height: 190,
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: alpha(theme.accent, 0.14),
              border: `4px solid ${theme.accent}`,
              boxShadow: `0 0 80px ${alpha(theme.accent, glow)}`,
<<<<<<< HEAD
              transform: `translateY(${float(frame, 7)}px) scale(${iconP})`,
=======
              transform: `scale(${iconP})`,
>>>>>>> 040b55232b642acae0bd0362341fc55bda7766d0
              marginBottom: 56,
            }}
          >
            <Icon name={visual.icon} size={100} color={theme.accent} />
          </div>
        )}
        <AnimatedText
          text={visual.title}
          frame={frame}
          fps={fps}
          delay={6}
          style={{
            justifyContent: 'center',
            fontSize: vertical ? (visual.title.length > 40 ? 70 : 84) : visual.title.length > 40 ? 78 : 100,
            fontWeight: 800,
            color: theme.text,
            lineHeight: 1.2,
            maxWidth: vertical ? '100%' : 1500,
          }}
        />
        <div style={{ width: 240 * bar, height: 8, borderRadius: 4, background: theme.accent, margin: '40px 0 36px' }} />
        {visual.subtitle && (
          <div style={{ fontSize: vertical ? 40 : 42, lineHeight: 1.4, color: theme.muted, opacity: sub, transform: `translateY(${(1 - sub) * 20}px)`, maxWidth: vertical ? '100%' : 1300 }}>
            {visual.subtitle}
          </div>
        )}
      </div>
    </SceneShell>
  );
};
