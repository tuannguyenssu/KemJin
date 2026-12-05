import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneShell } from '../components/SceneShell';
import { alpha, enter, Icon, pop, ramp, RichText, useLayout, useTheme } from '../lib';
import type { SceneProps } from './types';

export function formatNumber(v: number, decimals = 0) {
  return v.toLocaleString('vi-VN', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

/** Con số nổi bật đếm tăng dần. Nếu là phần trăm (≤100%) thì vẽ vòng tròn tiến độ. */
export const StatScene: React.FC<SceneProps<'stat'>> = ({ visual, scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const theme = useTheme();
  const { vertical } = useLayout();
  const k = ramp(frame, 8, 45);
  const value = visual.value * k;
  const text = `${visual.prefix ?? ''}${formatNumber(value, visual.decimals ?? 0)}${visual.suffix ?? ''}`;
  const isPercent = visual.suffix?.trim() === '%' && visual.value <= 100;
  const lp = enter(frame, fps, 30);
  const ip = pop(frame, fps, 0);
  const items = visual.items ?? [];
  const compact = items.length > 0;
  // Thẻ tên hiện lần lượt trong suốt câu thứ 2 (hoặc câu 1 nếu cảnh chỉ có 1 câu)
  const anchor = scene.sentences[1] ?? scene.sentences[0];
  const chipAt = (i: number) =>
    anchor ? anchor.from + Math.round((i / Math.max(1, items.length)) * anchor.durationInFrames * 0.9) : 40 + i * 6;

  const size = vertical ? 480 : 500;
  const r = size / 2 - 22;
  const circ = 2 * Math.PI * r;

  return (
    <SceneShell duration={scene.durationInFrames}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
        {isPercent ? (
          <div style={{ position: 'relative', width: size, height: size, transform: `scale(${ip})` }}>
            <svg width={size} height={size} style={{ transform: 'rotate(-90deg)', overflow: 'visible' }}>
              <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={theme.track} strokeWidth={28} />
              {/* Lớp phát sáng: nét dày, mờ phía dưới nét chính */}
              <circle
                cx={size / 2}
                cy={size / 2}
                r={r}
                fill="none"
                stroke={alpha(theme.accent, 0.18)}
                strokeWidth={52}
                strokeLinecap="round"
                strokeDasharray={circ}
                strokeDashoffset={circ * (1 - value / 100)}
              />
              <circle
                cx={size / 2}
                cy={size / 2}
                r={r}
                fill="none"
                stroke={theme.accent}
                strokeWidth={28}
                strokeLinecap="round"
                strokeDasharray={circ}
                strokeDashoffset={circ * (1 - value / 100)}
              />
            </svg>
            <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
              {visual.icon && <Icon name={visual.icon} size={64} color={theme.secondary} />}
              <div style={{ fontSize: 130, fontWeight: 800, color: theme.text }}>{text}</div>
            </div>
          </div>
        ) : (
          <>
            {visual.icon && (
              <div style={{ transform: `scale(${ip})`, marginBottom: compact ? 10 : 20 }}>
                <Icon name={visual.icon} size={compact ? 90 : 120} color={theme.secondary} />
              </div>
            )}
            <div
              style={{
                fontSize: vertical ? (text.length > 7 ? 120 : 170) : compact ? 150 : text.length > 10 ? 150 : 200,
                fontWeight: 800,
                color: theme.accent,
                textShadow: `0 0 60px ${alpha(theme.accent, 0.45)}`,
                transform: `scale(${0.8 + 0.2 * ip})`,
                lineHeight: 1.1,
              }}
            >
              {text}
            </div>
          </>
        )}
        <div
          style={{
            marginTop: 44,
            fontSize: vertical ? 46 : 52,
            fontWeight: 600,
            color: theme.text,
            maxWidth: vertical ? '100%' : 1400,
            lineHeight: 1.35,
            opacity: lp,
            transform: `translateY(${(1 - lp) * 24}px)`,
          }}
        >
          <RichText text={visual.label} />
        </div>
        {compact && (
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: vertical ? 14 : 18, marginTop: vertical ? 36 : 44, maxWidth: vertical ? '100%' : 1500 }}>
            {items.map((it, i) => {
              const p = pop(frame, fps, chipAt(i));
              return (
                <div
                  key={i}
                  style={{
                    padding: '12px 30px',
                    borderRadius: 999,
                    border: `2px solid ${alpha(theme.secondary, 0.6)}`,
                    background: alpha(theme.secondary, 0.12),
                    color: theme.text,
                    fontSize: vertical ? 38 : 36,
                    fontWeight: 600,
                    opacity: Math.min(1, p * 1.5),
                    transform: `scale(${0.6 + 0.4 * p})`,
                  }}
                >
                  {it}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </SceneShell>
  );
};
