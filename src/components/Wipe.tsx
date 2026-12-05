import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion';
import { useTheme } from '../lib';

/**
 * Vệt quét chuyển phần (kiểu "wipe"): hai dải màu nhấn + màu chính quét từ trái sang phải,
 * che kín khung đúng ở điểm giữa (lúc đổi cảnh) rồi mở ra.
 */
export const Wipe: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const theme = useTheme();
  const half = duration / 2;
  const ease = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic) } as const;
  // Vị trí cạnh trước/cạnh sau của dải (đơn vị % chiều rộng)
  const band = (delay: number) => {
    const lead = interpolate(frame, [delay, half + delay], [0, 100], ease);
    const tail = interpolate(frame, [half + delay, duration + delay], [0, 100], ease);
    return { left: `${tail}%`, width: `${Math.max(0, lead - tail)}%` };
  };
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <div style={{ position: 'absolute', top: 0, bottom: 0, background: theme.secondary, ...band(2) }} />
      <div style={{ position: 'absolute', top: 0, bottom: 0, background: theme.accent, ...band(0) }} />
    </AbsoluteFill>
  );
};
