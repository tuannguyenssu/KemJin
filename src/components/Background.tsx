import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { alpha, useTheme } from '../lib';

/** Nền động: gradient + các đốm sáng trôi chậm + lưới chấm + thanh tiến độ. */
export const Background: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const theme = useTheme();
  const t = frame / 30;
  const blobs = [
    // Chỉ dùng màu nhấn (cam của viên kem) để nền đồng bộ với logo
    { color: theme.accent, a: 0.16, x: 15 + 8 * Math.sin(t / 5), y: 20 + 10 * Math.cos(t / 6), size: 900 },
    { color: theme.accent, a: 0.09, x: 85 + 6 * Math.cos(t / 7), y: 75 + 8 * Math.sin(t / 5), size: 1000 },
    { color: theme.accent, a: 0.12, x: 70 + 10 * Math.sin(t / 9), y: 10 + 6 * Math.cos(t / 8), size: 600 },
  ];
  return (
    <AbsoluteFill style={{ background: `linear-gradient(135deg, ${theme.background[0]}, ${theme.background[1]})`, overflow: 'hidden' }}>
      {blobs.map((b, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: `${b.x}%`,
            top: `${b.y}%`,
            width: b.size,
            height: b.size,
            marginLeft: -b.size / 2,
            marginTop: -b.size / 2,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${alpha(b.color, b.a)} 0%, transparent 65%)`,
          }}
        />
      ))}
      <AbsoluteFill
        style={{
          backgroundImage: `radial-gradient(${alpha(theme.text, 0.07)} 1.5px, transparent 1.5px)`,
          backgroundSize: '44px 44px',
          backgroundPosition: `${(frame * 0.2) % 44}px 0px`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: 0,
          bottom: 0,
          height: 6,
          width: `${(frame / Math.max(1, durationInFrames - 1)) * 100}%`,
          background: `linear-gradient(90deg, ${theme.secondary}, ${theme.accent})`,
        }}
      />
    </AbsoluteFill>
  );
};
