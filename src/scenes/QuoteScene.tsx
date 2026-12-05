import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneShell } from '../components/SceneShell';
import { enter, Icon, richWords, useLayout, useTheme } from '../lib';
import type { SceneProps } from './types';

/** Trích dẫn / câu chốt: các từ sáng dần theo nhịp đọc. */
export const QuoteScene: React.FC<SceneProps<'quote'>> = ({ visual, scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const theme = useTheme();
  const { vertical } = useLayout();
  const words = richWords(visual.text);
  const first = scene.sentences[0];
  const last = scene.sentences[scene.sentences.length - 1];
  const start = first?.from ?? 0;
  const end = last ? last.from + last.durationInFrames : scene.durationInFrames;
  const progress = interpolate(frame, [start, end], [0, words.length], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const qp = enter(frame, fps, 0, 20);
  const ap = enter(frame, fps, end - 10);

  return (
    <SceneShell duration={scene.durationInFrames}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: vertical ? 0 : '0 60px' }}>
        <div style={{ opacity: qp * 0.9, transform: `scale(${0.6 + 0.4 * qp})`, marginBottom: 30 }}>
          <Icon name="Quote" size={120} color={theme.accent} strokeWidth={1.5} />
        </div>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            columnGap: '0.3em',
            fontSize: vertical ? (visual.text.length > 120 ? 50 : 60) : visual.text.length > 120 ? 56 : 68,
            fontWeight: 600,
            lineHeight: 1.4,
          }}
        >
          {words.map((w, i) => {
            const lit = Math.min(1, Math.max(0, progress - i));
            const base = w.em ? theme.accent : theme.text;
            return (
              <span key={i} style={{ color: base, opacity: 0.3 + 0.7 * lit }}>
                {w.word}
              </span>
            );
          })}
        </div>
        {visual.author && (
          <div style={{ marginTop: 50, fontSize: 40, color: theme.secondary, fontWeight: 600, opacity: ap }}>— {visual.author}</div>
        )}
      </div>
    </SceneShell>
  );
};
