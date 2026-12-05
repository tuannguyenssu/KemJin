import React, { useMemo } from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { useLayout, useTheme } from '../lib';
import type { TimelineScene } from '../types';

// Giọng đọc thường dứt trước cuối file âm thanh (còn khoảng lặng) → cho màu chạy xong sớm hơn một chút.
const SPEECH_RATIO = 0.9;

/**
 * Phụ đề sát đáy khung, hiệu ứng karaoke: cả đoạn hiện sẵn, màu nhấn quét dần qua từng chữ theo giọng đọc.
 * VieNeuTTS không trả thời điểm từng từ → ước lượng theo số ký tự trong thời lượng của đoạn.
 */
export const Subtitles: React.FC<{ scenes: TimelineScene[] }> = ({ scenes }) => {
  const frame = useCurrentFrame();
  const theme = useTheme();
  const { vertical } = useLayout();

  const chunks = useMemo(() => {
    const list = scenes.flatMap((sc) =>
      sc.sentences.flatMap((s) =>
        // `end` = lúc đọc xong đoạn (dùng cho hiệu ứng chạy chữ); `to` = lúc ẩn (có thể kéo dài để lấp khoảng nghỉ)
        s.subs.map((c) => ({ text: c.text, from: sc.from + c.from, end: sc.from + c.to, to: sc.from + c.to })),
      ),
    );
    // Lấp khoảng nghỉ ngắn giữa hai câu để phụ đề không nhấp nháy
    for (let i = 0; i < list.length - 1; i++) {
      if (list[i + 1].from - list[i].to < 15) list[i].to = list[i + 1].from;
    }
    return list;
  }, [scenes]);

  const cur = chunks.find((c) => frame >= c.from && frame < c.to);
  if (!cur) return null;
  const opacity = interpolate(frame, [cur.from, cur.from + 4], [0, 1], { extrapolateRight: 'clamp' });

  // Số ký tự đã "được đọc" tại khung hình hiện tại
  const words = cur.text.split(/(\s+)/);
  const total = cur.text.length;
  const spoken = interpolate(frame, [cur.from, cur.from + Math.max(1, (cur.end - cur.from) * SPEECH_RATIO)], [0, total], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  let pos = 0;

  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        // Sát đáy khung, ngay trên thanh tiến độ (người dùng chọn; ở Shorts phần đáy có thể bị tên kênh/mô tả che)
        bottom: 20,
        display: 'flex',
        justifyContent: 'center',
        opacity,
      }}
    >
      <div
        style={{
<<<<<<< HEAD
          // Chỉ có chữ, không khung nền (người dùng chọn) → màu chữ theo nền khung hình (theme.text)
          maxWidth: vertical ? 860 : 1560,
          padding: vertical ? '12px 26px' : '14px 34px',
          color: theme.text,
=======
          maxWidth: vertical ? 860 : 1560,
          padding: vertical ? '12px 26px' : '14px 34px',
          borderRadius: vertical ? 14 : 16,
          background: theme.subtitleBg,
          color: theme.subtitleText,
>>>>>>> 040b55232b642acae0bd0362341fc55bda7766d0
          fontSize: vertical ? 40 : 46,
          fontWeight: 600,
          lineHeight: 1.35,
          textAlign: 'center',
          whiteSpace: 'pre-wrap',
        }}
      >
        {words.map((w, i) => {
          const start = pos;
          pos += w.length;
          if (/^\s+$/.test(w)) return w;
          // Tỉ lệ đã tô của từ này (0 → 1), quét từ trái sang phải
          const fill = Math.max(0, Math.min(1, (spoken - start) / w.length)) * 100;
          return (
            <span
              key={i}
              style={{
<<<<<<< HEAD
                backgroundImage: `linear-gradient(90deg, ${theme.accent} ${fill}%, ${theme.text} ${fill}%)`,
=======
                backgroundImage: `linear-gradient(90deg, ${theme.accent} ${fill}%, ${theme.subtitleText} ${fill}%)`,
>>>>>>> 040b55232b642acae0bd0362341fc55bda7766d0
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
              }}
            >
              {w}
            </span>
          );
        })}
      </div>
    </div>
  );
};
