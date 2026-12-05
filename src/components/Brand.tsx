import React from 'react';
import { conePath, MARK, wavePaths, type MarkColors } from '../brand';
import { useTheme } from '../lib';

// Khung cắt sát dấu hiệu (ốc quế + viên kem) trong hệ tọa độ 512×512 của MARK.
const VB = MARK.viewBox;

/** Màu logo lấy theo theme: viên kem = màu nhấn, ốc quế = màu chữ, sóng trên viên kem = màu nền. */
export function useMarkColors(): MarkColors {
  const theme = useTheme();
  return { scoop: theme.accent, cone: theme.text, cut: theme.background[0] };
}

/** Vị trí tâm viên kem trong khung Mark cao `height` px (để đặt hiệu ứng quanh viên kem). */
export function scoopBox(height: number) {
  const k = height / VB.h;
  return { x: (MARK.scoop.cx - VB.x) * k, y: (MARK.scoop.cy - VB.y) * k, r: MARK.scoop.r * k, width: VB.w * k };
}

/**
 * Dấu hiệu cây kem "Scoop" có thể hoạt họa:
 * cone 0→1: ốc quế trồi lên; scoop 0→1+: viên kem phóng to (có thể vượt 1 để nảy);
 * waves[i] 0→1: lớp sóng thứ i (từ trong ra) lan ra từ chấm giữa.
 */
export const Mark: React.FC<{ height: number; cone?: number; scoop?: number; waves?: number[]; style?: React.CSSProperties }> = ({
  height,
  cone = 1,
  scoop = 1,
  waves,
  style,
}) => {
  const k = useMarkColors();
  const { scoop: s, dot } = MARK;
  return (
    <svg
      width={(height * VB.w) / VB.h}
      height={height}
      viewBox={`${VB.x} ${VB.y} ${VB.w} ${VB.h}`}
      style={{ overflow: 'visible', ...style }}
    >
      <path d={conePath()} fill={k.cone} opacity={Math.min(1, cone * 1.5)} transform={`translate(0 ${(1 - cone) * 120})`} />
      <g transform={`translate(${s.cx} ${s.cy}) scale(${Math.max(0, scoop)}) translate(${-s.cx} ${-s.cy})`}>
        <circle cx={s.cx} cy={s.cy} r={s.r} fill={k.scoop} />
        {MARK.waves.map((w, i) => {
          const p = Math.min(1, waves?.[i] ?? 1);
          if (p <= 0.01) return null;
          // sóng nở từ 50% → 100% bán kính và rõ dần
          const sc = 0.5 + 0.5 * p;
          return (
            <g key={i} opacity={p} transform={`translate(${s.cx} ${s.cy}) scale(${sc}) translate(${-s.cx} ${-s.cy})`}>
              {wavePaths(w).map((d, j) => (
                <path key={j} d={d} fill="none" stroke={k.cut} strokeWidth={w.width / sc} strokeLinecap="round" />
              ))}
            </g>
          );
        })}
        <circle cx={s.cx} cy={s.cy} r={dot.r} fill={k.cut} />
      </g>
    </svg>
  );
};

/** Chữ "KemJin News": KemJin đậm màu chữ, News thường màu nhấn (giống logo ngang). `reveal` 0→1 cho từng chữ cái. */
export const Wordmark: React.FC<{ name: string; size: number; reveal?: (i: number) => number }> = ({ name, size, reveal }) => {
  const theme = useTheme();
  const [first, ...rest] = name.split(' ');
  const second = rest.join(' ');
  const letters = [...first.split('').map((c) => ({ c, em: false })), { c: ' ', em: false }, ...second.split('').map((c) => ({ c, em: true }))];
  return (
    <div style={{ display: 'flex', fontSize: size, lineHeight: 1, letterSpacing: '-0.025em', whiteSpace: 'pre' }}>
      {letters.map((l, i) => {
        const p = reveal ? reveal(i) : 1;
        return (
          <span
            key={i}
            style={{
              display: 'inline-block',
              fontWeight: l.em ? 400 : 700,
              color: l.em ? theme.accent : theme.text,
              opacity: Math.min(1, p),
              transform: `translateY(${(1 - p) * 0.35 * size}px)`,
              width: l.c === ' ' ? '0.28em' : undefined,
            }}
          >
            {l.c}
          </span>
        );
      })}
    </div>
  );
};
