// Tiện ích dùng chung cho các cảnh: theme, font, hiệu ứng, icon, chữ nhấn mạnh.
import React, { createContext, useContext } from 'react';
<<<<<<< HEAD
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { loadFont } from '@remotion/google-fonts/BeVietnamPro';
import { loadFont as loadMono } from '@remotion/google-fonts/JetBrainsMono';
import { icons } from 'lucide-react';
import type { BrandIcon, Theme, TimelineScene } from './types';
import brands from './brands.json';
=======
import { Easing, interpolate, spring, useVideoConfig } from 'remotion';
import { loadFont } from '@remotion/google-fonts/BeVietnamPro';
import { icons } from 'lucide-react';
import type { Theme, TimelineScene } from './types';
>>>>>>> 040b55232b642acae0bd0362341fc55bda7766d0

export const { fontFamily } = loadFont('normal', {
  weights: ['400', '600', '700', '800'],
  subsets: ['vietnamese', 'latin', 'latin-ext'],
});

<<<<<<< HEAD
/** Font đơn cách cho cảnh terminal / code. */
export const { fontFamily: monoFamily } = loadMono('normal', {
  weights: ['400', '700'],
  subsets: ['vietnamese', 'latin', 'latin-ext'],
});

=======
>>>>>>> 040b55232b642acae0bd0362341fc55bda7766d0
// Theme mặc định "kemjin-light": chỉ dùng màu của logo (cam đất, đen than, nền ngà).
// Theme thật lấy từ config.json qua timeline.json.
export const DEFAULT_THEME: Theme = {
  background: ['#FAF9F5', '#F3EEE6'],
  accent: '#D97757',
  secondary: '#141413',
  text: '#141413',
  muted: '#5E5D59',
  card: '#FFFFFF',
  border: '#E8E6DC',
  track: '#E8E6DC',
  subtitleBg: 'rgba(20,20,19,0.88)',
  subtitleText: '#FAF9F5',
  onAccent: '#FFFFFF',
  good: '#D97757',
  bad: '#87867F',
};

export const ThemeContext = createContext<Theme>(DEFAULT_THEME);
export const useTheme = () => useContext(ThemeContext);

/**
 * Bố cục theo khung hình: `vertical` = khung dọc 9:16 (YouTube Shorts, 1080×1920).
 * Vùng an toàn của Shorts: trên ~250px (thanh tìm kiếm), dưới ~480px (tên kênh, mô tả),
 * cột phải ~130px (nút thích/bình luận/chia sẻ) → nội dung đặt trong khoảng y 270–1230.
 * Phụ đề đặt sát đáy khung ở cả hai bố cục (theo lựa chọn của người dùng).
 */
export function useLayout() {
  const { width, height } = useVideoConfig();
  const vertical = height > width;
  return {
    vertical,
    width,
    height,
    /** Khoảng đệm vùng nội dung của cảnh (trên, phải, dưới, trái) */
    pad: vertical ? { top: 270, right: 90, bottom: 690, left: 90 } : { top: 90, right: 150, bottom: 240, left: 150 },
  };
}

/** Giá trị 0 -> 1 mượt (không nảy), bắt đầu từ `delay`. */
export function enter(frame: number, fps: number, delay = 0, durationInFrames = 18) {
  return spring({ frame: frame - delay, fps, config: { damping: 200 }, durationInFrames });
}

/** Giá trị 0 -> 1 có độ nảy nhẹ, dùng cho icon / con số. */
export function pop(frame: number, fps: number, delay = 0) {
  return spring({ frame: frame - delay, fps, config: { damping: 11, stiffness: 140, mass: 0.8 } });
}

export function ramp(frame: number, start: number, duration: number) {
  return interpolate(frame, [start, start + duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
}

/** Thêm độ trong suốt cho mã màu #RRGGBB. */
export function alpha(hex: string, a: number) {
  const m = hex.replace('#', '');
  if (m.length !== 6) return hex;
  const n = parseInt(m, 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}

/**
 * Tính khung hình xuất hiện của từng phần tử trong cảnh, bám theo câu đọc:
 * - Có revealAt: phần tử i hiện khi bắt đầu câu revealAt[i].
 * - Số phần tử = số câu: mỗi phần tử hiện cùng câu tương ứng.
 * - Số phần tử = số câu - 1: câu đầu là câu dẫn, các phần tử hiện từ câu 2.
 * - Còn lại: chia đều trong 70% đầu cảnh.
 */
export function revealFrames(count: number, scene: TimelineScene, revealAt?: number[]): number[] {
  const starts = scene.sentences.map((s) => s.from);
  const last = starts[starts.length - 1] ?? 0;
  if (revealAt && revealAt.length >= count) return revealAt.slice(0, count).map((i) => (starts[i] ?? last) + 3);
  if (count === starts.length) return starts.map((s) => s + 3);
  if (count === starts.length - 1) return starts.slice(1).map((s) => s + 3);
  const a = starts.length > 1 && count < starts.length ? starts[1] : 10;
  const b = Math.max(a + count * 8, scene.durationInFrames * 0.7);
  return Array.from({ length: count }, (_, i) => Math.round(count === 1 ? a : a + ((b - a) * i) / (count - 1)));
}

<<<<<<< HEAD
/** Logo thương hiệu đã lưu trong src/brands.json (`npm run brands -- add <tên>`). */
export function getBrand(name?: string): BrandIcon | undefined {
  if (!name?.startsWith('brand:')) return undefined;
  return (brands as Record<string, BrandIcon>)[name.slice(6)];
}

/**
 * Icon theo tên: Lucide (vd "moon", "bed-double") hoặc logo thương hiệu "brand:<tên>" (vd "brand:openai").
 * Logo là SVG một màu, tô bằng `color` (màu theme), thu nhỏ ~84% để cân với nét mảnh của Lucide.
 */
=======
/** Icon từ thư viện Lucide theo tên (vd: "moon", "bed-double", "Smartphone"). */
>>>>>>> 040b55232b642acae0bd0362341fc55bda7766d0
export const Icon: React.FC<{ name?: string; size: number; color: string; strokeWidth?: number }> = ({
  name,
  size,
  color,
  strokeWidth = 1.8,
}) => {
<<<<<<< HEAD
  const brand = getBrand(name);
  if (brand) {
    const s = Math.round(size * 0.84);
    return (
      <div style={{ width: size, height: size, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <svg
          viewBox={brand.viewBox}
          width={s}
          height={s}
          fill={color}
          fillRule={brand.fillRule}
          style={{ color }}
          dangerouslySetInnerHTML={{ __html: brand.body }}
        />
      </div>
    );
  }
=======
>>>>>>> 040b55232b642acae0bd0362341fc55bda7766d0
  const lib = icons as Record<string, React.ComponentType<{ size?: number; color?: string; strokeWidth?: number }>>;
  const pascal = (name ?? '')
    .split(/[-_\s]+/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join('');
  const C = (name && (lib[name] ?? lib[pascal])) || lib.Sparkles;
  return <C size={size} color={color} strokeWidth={strokeWidth} />;
};

/** Tách chuỗi có đánh dấu *nhấn mạnh* thành các từ kèm cờ nhấn mạnh. */
export function richWords(text: string): { word: string; em: boolean }[] {
  const out: { word: string; em: boolean }[] = [];
  text.split(/(\*[^*]+\*)/g).forEach((part) => {
    const em = part.startsWith('*') && part.endsWith('*') && part.length > 2;
    const clean = em ? part.slice(1, -1) : part;
    // Phần ngay sau *...* mà không có khoảng trắng (vd "!" hoặc ",") thì dính vào từ trước
    const glue = !em && out.length > 0 && clean.length > 0 && !/^\s/.test(clean);
    clean
      .split(/\s+/)
      .filter(Boolean)
      .forEach((word, i) => {
        if (glue && i === 0) out[out.length - 1].word += word;
        else out.push({ word, em });
      });
  });
  return out;
}

/** Chữ hiện từng từ (trượt lên), từ được bọc *...* tô màu nhấn. */
export const AnimatedText: React.FC<{
  text: string;
  frame: number;
  fps: number;
  delay?: number;
  stagger?: number;
  style?: React.CSSProperties;
}> = ({ text, frame, fps, delay = 0, stagger = 3, style }) => {
  const theme = useTheme();
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'inherit', columnGap: '0.28em', ...style }}>
      {richWords(text).map((w, i) => {
        const p = enter(frame, fps, delay + i * stagger, 16);
<<<<<<< HEAD
        const hp = w.em ? ramp(frame, delay + i * stagger + 12, 14) : 0;
=======
>>>>>>> 040b55232b642acae0bd0362341fc55bda7766d0
        return (
          <span
            key={i}
            style={{
              display: 'inline-block',
              opacity: p,
              transform: `translateY(${(1 - p) * 30}px)`,
              color: w.em ? theme.accent : undefined,
<<<<<<< HEAD
              ...(w.em
                ? {
                    backgroundImage: `linear-gradient(${alpha(theme.accent, 0.2)}, ${alpha(theme.accent, 0.2)})`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: '0 88%',
                    backgroundSize: `${hp * 100}% 0.3em`,
                  }
                : {}),
=======
>>>>>>> 040b55232b642acae0bd0362341fc55bda7766d0
            }}
          >
            {w.word}
          </span>
        );
      })}
    </div>
  );
};

<<<<<<< HEAD
/**
 * Nét bút dạ quang dưới từ nhấn mạnh: quét từ trái sang phải sau `delay` khung hình.
 * Thumbnail (ảnh tĩnh, khung 0) không có nét này.
 */
export function useHighlight(delay = 0) {
  const theme = useTheme();
  return (frame: number): React.CSSProperties => {
    const p = ramp(frame, delay + 10, 14);
    return {
      backgroundImage: `linear-gradient(${alpha(theme.accent, 0.2)}, ${alpha(theme.accent, 0.2)})`,
      backgroundRepeat: 'no-repeat',
      backgroundPosition: '0 88%',
      backgroundSize: `${p * 100}% 0.32em`,
    };
  };
}

/** Chữ tĩnh có hỗ trợ *nhấn mạnh* (màu nhấn + nét dạ quang quét qua sau `delay` khung hình). */
export const RichText: React.FC<{ text: string; delay?: number }> = ({ text, delay = 0 }) => {
  const theme = useTheme();
  const frame = useCurrentFrame();
  const hl = useHighlight(delay);
=======
/** Chữ tĩnh có hỗ trợ *nhấn mạnh*. */
export const RichText: React.FC<{ text: string }> = ({ text }) => {
  const theme = useTheme();
>>>>>>> 040b55232b642acae0bd0362341fc55bda7766d0
  return (
    <>
      {text.split(/(\*[^*]+\*)/g).map((part, i) =>
        part.startsWith('*') && part.endsWith('*') && part.length > 2 ? (
<<<<<<< HEAD
          <span key={i} style={{ color: theme.accent, ...hl(frame) }}>
=======
          <span key={i} style={{ color: theme.accent }}>
>>>>>>> 040b55232b642acae0bd0362341fc55bda7766d0
            {part.slice(1, -1)}
          </span>
        ) : (
          <React.Fragment key={i}>{part}</React.Fragment>
        ),
      )}
    </>
  );
};

<<<<<<< HEAD
/** Độ lệch trôi nhẹ lên xuống (px) để icon/logo không đứng yên. */
export function float(frame: number, amp = 8, period = 90, phase = 0) {
  return Math.sin(((frame + phase) / period) * 2 * Math.PI) * amp;
}

/** Hệ số 0–1 dao động chậm, dùng cho viền/ánh sáng "thở" của phần tử đang được nhắc tới. */
export function breathe(frame: number, period = 50) {
  return 0.5 + 0.5 * Math.sin((frame / period) * 2 * Math.PI);
}

=======
>>>>>>> 040b55232b642acae0bd0362341fc55bda7766d0
/** Tiêu đề nhỏ phía trên của cảnh, có vạch màu nhấn bên trái. */
export const Heading: React.FC<{ text?: string; frame: number; fps: number }> = ({ text, frame, fps }) => {
  const theme = useTheme();
  const { vertical } = useLayout();
  if (!text) return null;
  const p = enter(frame, fps, 2);
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: vertical ? 22 : 28, marginBottom: vertical ? 44 : 56, opacity: p }}>
      <div style={{ width: 12, flexShrink: 0, height: (vertical ? 64 : 72) * p, background: theme.accent, borderRadius: 6 }} />
      <div style={{ fontSize: vertical ? 58 : 64, fontWeight: 800, color: theme.text, lineHeight: 1.2, transform: `translateX(${(1 - p) * -30}px)` }}>
        <RichText text={text} />
      </div>
    </div>
  );
};
