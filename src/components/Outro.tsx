import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { Bell, BellRing, Check, MessageCircle, MousePointer2, Share2, ThumbsUp } from 'lucide-react';
import { alpha, AnimatedText, enter, pop, ramp, useLayout, useTheme } from '../lib';
import { Mark, Wordmark } from './Brand';

type LucideIcon = React.ComponentType<{ size?: number; color?: string; strokeWidth?: number; fill?: string }>;

// Bố cục cố định để con trỏ chuột biết bấm vào đâu: khung ngang 1920×1080 và khung dọc 1080×1920 (Shorts).
type Geo = {
  logoTop: number;
  titleTop: number;
  titleSize: number;
  btn: { y: number; d: number; xs: number[] };
  sub: { x: number; y: number; w: number; h: number };
  /** Đường đi của con trỏ: [khung, x, y] (đầu mũi tên) */
  path: [number, number, number][];
};
const GEO: Record<'h' | 'v', Geo> = {
  h: {
    logoTop: 70,
    titleTop: 245,
    titleSize: 84,
    btn: { y: 520, d: 170, xs: [660, 960, 1260] },
    sub: { x: 960, y: 820, w: 640, h: 130 },
    path: [
      [55, 1680, 1100],
      [72, 690, 555],
      [86, 690, 555],
      [100, 990, 555],
      [110, 990, 555],
      [124, 1290, 555],
      [134, 1290, 555],
      [154, 1010, 845],
      [178, 1010, 845],
      [205, 1720, 1120],
    ],
  },
  // Khung dọc: nằm trong vùng an toàn của Shorts (y 270–1300), tránh cột nút bên phải ở dưới
  v: {
    logoTop: 290,
    titleTop: 470,
    titleSize: 70,
    btn: { y: 820, d: 160, xs: [250, 540, 830] },
    sub: { x: 540, y: 1110, w: 620, h: 124 },
    path: [
      [55, 980, 1500],
      [72, 280, 855],
      [86, 280, 855],
      [100, 570, 855],
      [110, 570, 855],
      [124, 860, 855],
      [134, 860, 855],
      [154, 590, 1135],
      [178, 590, 1135],
      [205, 1000, 1500],
    ],
  },
};
// Thời điểm bấm (khung hình tính từ đầu outro)
const CLICK = { like: 76, comment: 104, share: 128, sub: 158 };

const bump = (f: number, c: number, up = 4, down = 8) =>
  interpolate(f, [c, c + up, c + up + down], [0, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

/** Một nút tròn (Thích / Bình luận / Chia sẻ): hiện ra bật nảy, đổi sang màu nhấn khi được bấm. */
const ActionButton: React.FC<{ x: number; btn: Geo['btn']; icon: LucideIcon; label: string; appear: number; click: number }> = ({
  x,
  btn: BTN,
  icon: I,
  label,
  appear,
  click,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const theme = useTheme();
  const s = pop(frame, fps, appear);
  const on = frame >= click;
  const b = 1 + 0.16 * bump(frame, click);
  const ripple = ramp(frame, click, 20);
  const lab = enter(frame, fps, appear + 6);
  return (
    <>
      {on && (
        <div
          style={{
            position: 'absolute',
            left: x - BTN.d / 2 - ripple * 70,
            top: BTN.y - BTN.d / 2 - ripple * 70,
            width: BTN.d + ripple * 140,
            height: BTN.d + ripple * 140,
            borderRadius: '50%',
            border: `4px solid ${alpha(theme.accent, 0.6 * (1 - ripple))}`,
          }}
        />
      )}
      <div
        style={{
          position: 'absolute',
          left: x - BTN.d / 2,
          top: BTN.y - BTN.d / 2,
          width: BTN.d,
          height: BTN.d,
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: on ? theme.accent : theme.card,
          border: `5px solid ${on ? theme.accent : theme.text}`,
          boxShadow: on ? `0 0 60px ${alpha(theme.accent, 0.45)}` : 'none',
          transform: `scale(${s * b})`,
        }}
      >
        <I size={80} strokeWidth={2} color={on ? theme.onAccent : theme.text} fill={on ? theme.onAccent : 'none'} />
      </div>
      <div
        style={{
          position: 'absolute',
          left: x - 200,
          width: 400,
          top: BTN.y + BTN.d / 2 + 22,
          textAlign: 'center',
          fontSize: 40,
          fontWeight: 700,
          color: on ? theme.accent : theme.text,
          opacity: lab,
          transform: `translateY(${(1 - lab) * 16}px)`,
        }}
      >
        {label}
      </div>
    </>
  );
};

/**
 * Outro kêu gọi tương tác: logo kênh + lời cảm ơn, 3 nút Thích / Bình luận / Chia sẻ,
 * nút ĐĂNG KÝ lớn; con trỏ chuột lần lượt bấm từng nút, sau khi đăng ký thì chuông rung.
 */
export const Outro: React.FC<{ name: string; title: string; subtitle?: string; duration: number }> = ({
  name,
  title,
  subtitle,
  duration,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const theme = useTheme();
  const { vertical } = useLayout();
  const G = GEO[vertical ? 'v' : 'h'];
  const BTN = G.btn;
  const SUB = G.sub;
  const PATH = G.path;

  const logo = pop(frame, fps, 0);
  const subIn = pop(frame, fps, 44);
  const subText = enter(frame, fps, 52);
  const subscribed = frame >= CLICK.sub;
  const subB = 1 + 0.1 * bump(frame, CLICK.sub);
  const subRipple = ramp(frame, CLICK.sub, 22);
  // Chuông rung tắt dần sau khi đăng ký
  const t = frame - CLICK.sub - 4;
  const bellRot = t > 0 ? 22 * Math.sin(t / 1.8) * Math.exp(-t / 22) : 0;
  const glow = 0.35 + 0.15 * Math.sin(frame / 8);

  const keys = PATH.map((p) => p[0]);
  const ease = { easing: Easing.inOut(Easing.cubic), extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const };
  const cx = interpolate(frame, keys, PATH.map((p) => p[1]), ease);
  const cy = interpolate(frame, keys, PATH.map((p) => p[2]), ease);
  const press = Object.values(CLICK).reduce((a, c) => a + bump(frame, c - 3, 3, 5), 0);
  const cursorOpacity = interpolate(frame, [55, 62, 195, 205], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const exit = interpolate(frame, [duration - 12, duration], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ opacity: exit }}>
      {/* Logo kênh */}
      <div
        style={{
          position: 'absolute',
          top: G.logoTop,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 28,
          transform: `scale(${logo})`,
        }}
      >
        <Mark height={124} />
        <Wordmark name={name} size={64} />
      </div>

      {/* Lời cảm ơn */}
      <div style={{ position: 'absolute', top: G.titleTop, left: 0, right: 0, padding: '0 80px', display: 'flex', justifyContent: 'center', textAlign: 'center' }}>
        <AnimatedText text={title} frame={frame} fps={fps} delay={8} style={{ justifyContent: 'center', fontSize: G.titleSize, fontWeight: 800, color: theme.text, lineHeight: 1.2 }} />
      </div>

      {/* Thích / Bình luận / Chia sẻ */}
      <ActionButton x={BTN.xs[0]} btn={BTN} icon={ThumbsUp as LucideIcon} label="Thích" appear={20} click={CLICK.like} />
      <ActionButton x={BTN.xs[1]} btn={BTN} icon={MessageCircle as LucideIcon} label="Bình luận" appear={27} click={CLICK.comment} />
      <ActionButton x={BTN.xs[2]} btn={BTN} icon={Share2 as LucideIcon} label="Chia sẻ" appear={34} click={CLICK.share} />

      {/* Nút đăng ký */}
      {subscribed && (
        <div
          style={{
            position: 'absolute',
            left: SUB.x - SUB.w / 2 - subRipple * 60,
            top: SUB.y - SUB.h / 2 - subRipple * 60,
            width: SUB.w + subRipple * 120,
            height: SUB.h + subRipple * 120,
            borderRadius: SUB.h,
            border: `4px solid ${alpha(theme.accent, 0.6 * (1 - subRipple))}`,
          }}
        />
      )}
      <div
        style={{
          position: 'absolute',
          left: SUB.x - SUB.w / 2,
          top: SUB.y - SUB.h / 2,
          width: SUB.w,
          height: SUB.h,
          borderRadius: SUB.h / 2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 26,
          background: subscribed ? theme.text : theme.accent,
          color: subscribed ? theme.background[0] : theme.onAccent,
          boxShadow: subscribed ? 'none' : `0 0 70px ${alpha(theme.accent, glow)}`,
          transform: `scale(${subIn * subB})`,
          fontSize: 54,
          fontWeight: 800,
          letterSpacing: '0.04em',
        }}
      >
        {subscribed ? (
          <Check size={58} strokeWidth={3} color={theme.background[0]} />
        ) : (
          <Bell size={54} strokeWidth={2.4} color={theme.onAccent} />
        )}
        {subscribed ? 'ĐÃ ĐĂNG KÝ' : 'ĐĂNG KÝ'}
        {subscribed && (
          <div style={{ transform: `rotate(${bellRot}deg)`, transformOrigin: '50% 10%', display: 'flex' }}>
            <BellRing size={54} strokeWidth={2.4} color={theme.accent} fill={theme.accent} />
          </div>
        )}
      </div>
      {subtitle && (
        <div
          style={{
            position: 'absolute',
            top: SUB.y + SUB.h / 2 + 34,
            left: 0,
            right: 0,
            padding: '0 60px',
            textAlign: 'center',
            fontSize: vertical ? 38 : 40,
            color: theme.muted,
            opacity: subText,
            transform: `translateY(${(1 - subText) * 16}px)`,
          }}
        >
          {subtitle}
        </div>
      )}

      {/* Con trỏ chuột */}
      <div
        style={{
          position: 'absolute',
          left: cx - 14,
          top: cy - 10,
          opacity: cursorOpacity,
          transform: `scale(${1 - 0.18 * Math.min(1, press)})`,
          transformOrigin: '14px 10px',
        }}
      >
        <MousePointer2 size={92} strokeWidth={1.6} color={theme.background[0]} fill={theme.text} />
      </div>
    </AbsoluteFill>
  );
};
