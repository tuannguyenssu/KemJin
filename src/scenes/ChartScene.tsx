import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneShell } from '../components/SceneShell';
import { alpha, enter, Heading, revealFrames, useLayout, useTheme } from '../lib';
import type { SceneProps } from './types';
import { formatNumber } from './StatScene';

/** Biểu đồ cột ngang: cột dài nhất màu nhấn, giá trị đếm tăng theo độ dài cột. */
export const ChartScene: React.FC<SceneProps<'chart'>> = ({ visual, scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const theme = useTheme();
  const bars = visual.bars.slice(0, 6);
  const max = Math.max(...bars.map((b) => b.value), 1);
  const reveals = revealFrames(bars.length, scene, visual.revealAt);
<<<<<<< HEAD
  // Số chữ số thập phân = nhiều nhất trong các cột (tối đa 2), để 9,95 không bị làm tròn thành 10,0
  const decimals = Math.min(2, Math.max(0, ...bars.map((b) => (String(b.value).split('.')[1] ?? '').length)));
=======
  const decimals = bars.some((b) => !Number.isInteger(b.value)) ? 1 : 0;
>>>>>>> 040b55232b642acae0bd0362341fc55bda7766d0
  const { vertical } = useLayout();
  const barH = vertical ? (bars.length > 4 ? 40 : 52) : bars.length > 4 ? 58 : 76;

  return (
    <SceneShell duration={scene.durationInFrames}>
      <Heading text={visual.heading} frame={frame} fps={fps} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: vertical ? (bars.length > 4 ? 22 : 34) : bars.length > 4 ? 26 : 40 }}>
        {bars.map((b, i) => {
          const p = enter(frame, fps, reveals[i], 30);
          const top = b.value === max;
          const color = top ? theme.accent : theme.secondary;
          const fill = (
            <div style={{ flex: 1, height: barH, borderRadius: barH / 2, background: theme.track, position: 'relative' }}>
              <div
                style={{
                  width: `${(b.value / max) * 100 * p}%`,
                  height: '100%',
                  borderRadius: barH / 2,
                  background: `linear-gradient(90deg, ${alpha(color, 0.55)}, ${color})`,
                  boxShadow: top ? `0 0 30px ${alpha(color, 0.45)}` : 'none',
                }}
              />
            </div>
          );
          const value = (
            <>
              {formatNumber(b.value * p, decimals)}
              {visual.unit ? <span style={{ fontSize: 30, fontWeight: 600, marginLeft: 8 }}>{visual.unit}</span> : null}
            </>
          );
          if (vertical) {
            // Khung dọc: nhãn + số ở trên, thanh cột chạy hết chiều ngang bên dưới
            return (
              <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: 12, opacity: Math.min(1, p * 3) }}>
                <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 20 }}>
                  <div style={{ fontSize: 38, fontWeight: 600, color: theme.text, lineHeight: 1.2 }}>{b.label}</div>
                  <div style={{ fontSize: 42, fontWeight: 800, color, whiteSpace: 'nowrap' }}>{value}</div>
                </div>
                <div style={{ display: 'flex' }}>{fill}</div>
              </div>
            );
          }
          return (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 36, opacity: Math.min(1, p * 3) }}>
              <div style={{ width: 470, flexShrink: 0, textAlign: 'right', fontSize: 40, fontWeight: 600, color: theme.text, lineHeight: 1.2 }}>{b.label}</div>
              {fill}
              <div style={{ width: 200, flexShrink: 0, fontSize: 44, fontWeight: 800, color, whiteSpace: 'nowrap' }}>{value}</div>
            </div>
          );
        })}
      </div>
    </SceneShell>
  );
};
