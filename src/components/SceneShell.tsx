import React from 'react';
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
  );
};
