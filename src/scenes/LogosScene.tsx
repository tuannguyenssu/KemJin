import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneShell } from '../components/SceneShell';
import { alpha, breathe, enter, float, getBrand, Heading, Icon, pop, revealFrames, RichText, useLayout, useTheme } from '../lib';
import type { SceneProps } from './types';

/**
 * Lưới logo thương hiệu (1–6), tô màu theme; logo đang được nhắc tới sáng viền màu nhấn.
 * Khung ngang: ≤4 logo một hàng, 5–6 logo 3 cột. Khung dọc: ≤3 logo một cột (logo bên trái tên), 4–6 logo 2 cột.
 * Hàng cuối thiếu phần tử được căn giữa.
 */
export const LogosScene: React.FC<SceneProps<'logos'>> = ({ visual, scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const theme = useTheme();
  const { vertical } = useLayout();
  const items = visual.items.slice(0, 6);
  const n = items.length;
  const reveals = revealFrames(n, scene, visual.revealAt);
  const activeIdx = reveals.reduce((acc, r, i) => (frame >= r ? i : acc), -1);

  const cols = vertical ? (n <= 3 ? 1 : 2) : n <= 4 ? n : 3;
  // Khung dọc một cột (2–3 logo): thẻ nằm ngang, logo bên trái tên
  const row = vertical && cols === 1 && n > 1;
  const big = n <= 3 && !row;
  const gap = vertical ? 26 : 40;
  const circle = row ? 150 : big ? (vertical ? 260 : 220) : vertical ? 130 : 160;
  const iconSize = Math.round(circle * 0.58);

  return (
    <SceneShell duration={scene.durationInFrames}>
      <Heading text={visual.heading} frame={frame} fps={fps} />
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap }}>
        {items.map((it, i) => {
          const p = enter(frame, fps, reveals[i]);
          const ip = pop(frame, fps, reveals[i] + 2);
          const active = i === activeIdx;
          const color = active ? theme.accent : theme.secondary;
          const label = it.label ?? getBrand(it.icon)?.title ?? '';
          return (
            <div
              key={i}
              style={{
                flex: `0 0 calc((100% - ${gap * (cols - 1)}px) / ${cols})`,
                opacity: p,
                transform: `translateY(${(1 - p) * 50}px) scale(${active ? 1.03 : 1})`,
                background: theme.card,
                border: `3px solid ${active ? theme.accent : theme.border}`,
                boxShadow: active ? `0 0 ${40 + 24 * breathe(frame)}px ${alpha(theme.accent, 0.16 + 0.14 * breathe(frame))}` : 'none',
                borderRadius: 28,
                padding: row ? '26px 40px' : big ? '56px 32px' : vertical ? '30px 20px' : '40px 24px',
                display: 'flex',
                flexDirection: row ? 'row' : 'column',
                alignItems: 'center',
                gap: row ? 40 : big ? 36 : 24,
              }}
            >
              <div
                style={{
                  width: circle,
                  height: circle,
                  flexShrink: 0,
                  borderRadius: '50%',
                  background: alpha(color, 0.1),
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transform: `translateY(${float(frame, 5, 80, i * 25)}px) scale(${ip})`,
                }}
              >
                <Icon name={it.icon} size={iconSize} color={color} />
              </div>
              {label && (
                <div
                  style={{
                    fontSize: row ? 52 : big ? 50 : vertical ? 38 : 40,
                    fontWeight: 700,
                    color: theme.text,
                    textAlign: row ? 'left' : 'center',
                    lineHeight: 1.25,
                  }}
                >
                  <RichText text={label} delay={reveals[i]} />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </SceneShell>
  );
};
