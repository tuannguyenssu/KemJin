import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { alpha, enter, pop, ramp, useTheme } from '../lib';
import { Mark, scoopBox, Wordmark } from './Brand';

const MARK_H = 330;
// Tâm viên kem trong khung Mark
const SCOOP = scoopBox(MARK_H);

/**
 * Intro logo dạng "popup" (~3 giây):
 * ốc quế trồi lên → viên kem bật ra (nảy + vòng sóng + hạt cốm bắn ra) → chấm phát sóng + 2 lớp sóng lan ra
 * → logo trượt sang trái nhường chỗ cho chữ "KemJin News" → khẩu hiệu → mờ dần.
 */
export const Intro: React.FC<{ name: string; tagline?: string; duration: number }> = ({ name, tagline, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const theme = useTheme();

  const cone = enter(frame, fps, 0, 16);
  const scoop = pop(frame, fps, 8);
  const waves = [0, 1].map((i) => ramp(frame, 18 + i * 7, 12));
  const slide = enter(frame, fps, 30, 22);
  const tag = enter(frame, fps, 52, 18);
  const exit = interpolate(frame, [duration - 14, duration], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const exitScale = interpolate(frame, [duration - 14, duration], [1, 1.04], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Vòng sóng lan ra khi viên kem bật lên
  const ring = ramp(frame, 10, 24);
  // Hạt cốm bắn ra quanh viên kem
  const burst = ramp(frame, 10, 26);
  const sprinkles = Array.from({ length: 12 }, (_, i) => {
    const ang = (i / 12) * Math.PI * 2 + 0.2;
    const dist = SCOOP.r + 30 + burst * (140 + (i % 3) * 40);
    return { ang, x: SCOOP.x + Math.cos(ang) * dist, y: SCOOP.y + Math.sin(ang) * dist, color: i % 2 ? theme.text : theme.accent };
  });
  const sprinkleOpacity = interpolate(frame, [10, 14, 30, 38], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', opacity: exit, transform: `scale(${exitScale})` }}>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <div style={{ position: 'relative', width: SCOOP.width, height: MARK_H }}>
          <div
            style={{
              position: 'absolute',
              left: SCOOP.x,
              top: SCOOP.y,
              width: 0,
              height: 0,
            }}
          >
            <div
              style={{
                position: 'absolute',
                left: -(SCOOP.r + ring * 200),
                top: -(SCOOP.r + ring * 200),
                width: 2 * (SCOOP.r + ring * 200),
                height: 2 * (SCOOP.r + ring * 200),
                borderRadius: '50%',
                border: `${8 * (1 - ring) + 1}px solid ${alpha(theme.accent, 0.55 * (1 - ring))}`,
                opacity: frame >= 10 ? 1 : 0,
              }}
            />
          </div>
          {sprinkles.map((s, i) => (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: s.x - 14,
                top: s.y - 5,
                width: 28,
                height: 10,
                borderRadius: 5,
                background: s.color,
                opacity: sprinkleOpacity,
                transform: `rotate(${s.ang}rad)`,
              }}
            />
          ))}
          <Mark height={MARK_H} cone={cone} scoop={scoop} waves={waves} style={{ position: 'absolute', left: 0, top: 0 }} />
        </div>
        <div style={{ maxWidth: slide * 1100, marginLeft: slide * 56, overflow: 'hidden', padding: '30px 0' }}>
          <Wordmark name={name} size={150} reveal={(i) => enter(frame, fps, 36 + i * 2, 14)} />
        </div>
      </div>
      {tagline && (
        <div
          style={{
            marginTop: 36,
            fontSize: 44,
            fontWeight: 600,
            color: theme.muted,
            opacity: tag,
            transform: `translateY(${(1 - tag) * 20}px)`,
          }}
        >
          {tagline}
        </div>
      )}
    </AbsoluteFill>
  );
};
