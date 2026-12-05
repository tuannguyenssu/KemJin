// Nhận diện kênh KemJin News: hình học logo (phương án C "Scoop") dùng chung cho
// pipeline/logo.ts (xuất SVG/PNG) và các thành phần Remotion (intro, watermark, outro).

export const BRAND = {
  name: 'KemJin News',
  colors: { ivory: '#FAF9F5', slate: '#141413', orange: '#D97757', gray: '#5E5D59', grayLight: '#B0AEA5' },
};

const SCOOP = { cx: 256, cy: 182, r: 100 };

/**
 * Dấu hiệu trong hệ tọa độ 512×512 (vùng y 82–472, tâm thị giác y≈277):
 * ốc quế đáy tròn + viên kem tròn đè lên + biểu tượng phát sóng
 * (chấm giữa, 2 lớp sóng lan ra hai bên: tin tức lan tỏa).
 */
export const MARK = {
  size: 512,
  centerY: 277,
  /** Khung cắt sát dấu hiệu (dùng cho viewBox khi vẽ trong video) */
  viewBox: { x: 126, y: 76, w: 260, h: 402 },
  /**
   * Ốc quế đáy tròn: miệng rộng (x 132–380, y 248, bo nhẹ 2 góc trên), thân thuôn,
   * đáy uốn tròn mềm (cubic tiếp tuyến với cạnh bên), đáy thấp nhất y 472.
   */
  cone: 'M146 248 L366 248 Q380 248 375 261 L318 398 C300 440 290 472 256 472 C222 472 212 440 194 398 L137 261 Q132 248 146 248 Z',
  scoop: SCOOP,
  /** Chấm phát sóng ở tâm viên kem */
  dot: { r: 17 },
  /** Các lớp sóng (từ trong ra): bán kính, nửa góc mở (độ) mỗi bên, độ dày nét */
  waves: [
    { r: 40, spread: 42, width: 13 },
    { r: 67, spread: 42, width: 13 },
  ],
};

/** Path SVG của ốc quế. */
export function conePath() {
  return MARK.cone;
}

/** Path cung tròn quanh tâm viên kem, từ góc a1 đến a2 (độ, 0 = sang phải, chiều kim đồng hồ). */
export function arcPath(r: number, a1: number, a2: number) {
  const { cx, cy } = SCOOP;
  const pt = (a: number) => `${(cx + r * Math.cos((a * Math.PI) / 180)).toFixed(1)} ${(cy + r * Math.sin((a * Math.PI) / 180)).toFixed(1)}`;
  return `M${pt(a1)} A${r} ${r} 0 0 1 ${pt(a2)}`;
}

/** 2 cung của mỗi lớp sóng: bên phải (quanh 0°) và bên trái (quanh 180°). */
export function wavePaths(w: { r: number; spread: number }) {
  return [arcPath(w.r, -w.spread, w.spread), arcPath(w.r, 180 - w.spread, 180 + w.spread)];
}

export type MarkColors = { scoop: string; cone: string; cut: string };

/** Màu dấu hiệu theo nền: nền sáng → ốc quế đen than, sóng màu ngà; nền tối thì ngược lại. */
export function markColors(mode: 'light' | 'dark'): MarkColors {
  const c = BRAND.colors;
  return { scoop: c.orange, cone: mode === 'light' ? c.slate : c.ivory, cut: mode === 'light' ? c.ivory : c.slate };
}

/** Chuỗi SVG của dấu hiệu (không có nền). */
export function markSvg(k: MarkColors) {
  const { scoop: s, dot, waves } = MARK;
  return (
    `<path d="${conePath()}" fill="${k.cone}"/>` +
    `<circle cx="${s.cx}" cy="${s.cy}" r="${s.r}" fill="${k.scoop}"/>` +
    waves
      .flatMap((w) => wavePaths(w).map((d) => `<path d="${d}" fill="none" stroke="${k.cut}" stroke-width="${w.width}" stroke-linecap="round"/>`))
      .join('') +
    `<circle cx="${s.cx}" cy="${s.cy}" r="${dot.r}" fill="${k.cut}"/>`
  );
}
