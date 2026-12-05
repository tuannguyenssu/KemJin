import React from 'react';
<<<<<<< HEAD
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ENTER_FRAMES, EXIT_FRAMES, useMotion } from '../fx';
import { alpha, useLayout, useTheme } from '../lib';

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

/**
 * Khung chung của mỗi cảnh: vùng nội dung (chừa chỗ phụ đề, vùng nút của Shorts)
 * + hiệu ứng vào/ra theo kiểu chuyển cảnh (src/fx.ts) + phóng chậm suốt cảnh để hình không đứng yên.
 */
export const SceneShell: React.FC<{ children: React.ReactNode; duration: number }> = ({ children, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { pad } = useLayout();
  const theme = useTheme();
  const { enter, exit } = useMotion();

  const pin = interpolate(frame, [0, ENTER_FRAMES], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const pout = interpolate(frame, [duration - EXIT_FRAMES, duration], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });

  let opacity = 1;
  let tx = 0;
  let ty = 0;
  // Phóng chậm 0 → 3,5% suốt cảnh
  let scale = 1 + 0.035 * Math.min(1, frame / Math.max(1, duration));

  switch (enter) {
    case 'fade':
      opacity *= pin;
      scale *= 0.97 + 0.03 * pin;
      break;
    case 'slide':
      opacity *= pin;
      tx += (1 - pin) * 180;
      break;
    case 'zoom':
      opacity *= pin;
      scale *= 0.86 + 0.14 * pin;
      break;
    case 'rise':
      opacity *= pin;
      ty += (1 - pin) * 140;
      break;
    case 'wipe':
      // Vệt quét màu cam che chỗ chuyển, nội dung hiện ngay sau vệt
      opacity *= interpolate(frame, [0, 6], [0, 1], clamp);
      scale *= 0.98 + 0.02 * pin;
      break;
    case 'hook': {
      // Mở đầu: phóng từ to về, nảy nhẹ + rung tắt dần
      const s = spring({ frame, fps, config: { damping: 9, stiffness: 160, mass: 0.7 } });
      scale *= 1.3 - 0.3 * s;
      const shake = Math.exp(-frame / 5);
      tx += Math.sin(frame * 2.3) * 16 * shake;
      ty += Math.cos(frame * 3.1) * 10 * shake;
      opacity *= interpolate(frame, [0, 3], [0, 1], clamp);
      break;
    }
    case 'cut':
      break;
  }

  switch (exit) {
    case 'slide':
      tx -= pout * 180;
      opacity *= 1 - pout;
      break;
    case 'zoom':
      scale *= 1 + 0.1 * pout;
      opacity *= 1 - pout;
      break;
    case 'rise':
      ty -= pout * 110;
      opacity *= 1 - pout;
      break;
    case 'cut':
      break;
    default:
      opacity *= 1 - pout;
  }

  const flash = enter === 'hook' ? interpolate(frame, [0, 2, 12], [0, 0.35, 0], clamp) : 0;

  return (
    <>
      <AbsoluteFill
        style={{
          padding: `${pad.top}px ${pad.right}px ${pad.bottom}px ${pad.left}px`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          opacity,
          transform: `translate(${tx}px, ${ty}px) scale(${scale})`,
        }}
      >
        {children}
      </AbsoluteFill>
      {flash > 0 && <AbsoluteFill style={{ background: alpha(theme.accent, flash), pointerEvents: 'none' }} />}
    </>
=======
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { useLayout } from '../lib';

/** Khung chung của mỗi cảnh: vùng nội dung (chừa chỗ phụ đề, vùng nút của Shorts) + hiệu ứng vào/ra. */
export const SceneShell: React.FC<{ children: React.ReactNode; duration: number }> = ({ children, duration }) => {
  const frame = useCurrentFrame();
  const { pad } = useLayout();
  const opacity = interpolate(frame, [0, 10, duration - 10, duration], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const scale = interpolate(frame, [0, 14], [0.97, 1], { extrapolateRight: 'clamp' });
  return (
    <AbsoluteFill
      style={{
        padding: `${pad.top}px ${pad.right}px ${pad.bottom}px ${pad.left}px`,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        opacity,
        transform: `scale(${scale})`,
      }}
    >
      {children}
    </AbsoluteFill>
>>>>>>> 040b55232b642acae0bd0362341fc55bda7766d0
  );
};
