import React from 'react';
import { AbsoluteFill, useVideoConfig } from 'remotion';
import { alpha, DEFAULT_THEME, fontFamily, Icon, RichText, ThemeContext } from '../lib';
import type { Theme } from '../types';
import { Mark, Wordmark } from './Brand';

// Ảnh thumbnail YouTube 1280×720 (composition "Thumbnail") và bản dọc 1080×1920 cho Shorts ("ThumbnailShort").
// Xuất bằng: npm run thumb -- <dự án>
// Ngang: chữ lớn bên trái, vòng tròn màu nhấn (gợi viên kem) chứa icon bên phải, logo kênh góc dưới trái.
//        Góc dưới phải để trống vì YouTube đè thời lượng video lên đó.
// Dọc:   logo kênh trên cùng, vòng tròn + icon ở giữa, nhãn + tiêu đề lớn bên dưới;
//        chừa ~18% dưới cùng vì kệ Shorts đè tên video lên đó.

export type ThumbnailProps = {
  title: string;
  icon?: string;
  tag?: string;
  brandName: string;
  theme: Theme;
};

export const THUMB_DEFAULT: ThumbnailProps = {
  title: 'Tiêu đề *thumbnail*',
  icon: 'sparkles',
<<<<<<< HEAD
  tag: 'Tin AI',
=======
  tag: 'TIN AI',
>>>>>>> 040b55232b642acae0bd0362341fc55bda7766d0
  brandName: 'KemJin News',
  theme: DEFAULT_THEME,
};

/** Cỡ chữ theo độ dài tiêu đề để luôn vừa 3–4 dòng. */
function titleSize(text: string, vertical = false) {
  const n = text.replace(/\*/g, '').length;
  if (vertical) return n <= 18 ? 132 : n <= 28 ? 118 : n <= 40 ? 104 : n <= 54 ? 92 : 80;
  if (n <= 18) return 124;
  if (n <= 28) return 108;
  if (n <= 40) return 94;
  if (n <= 54) return 82;
  return 72;
}

/** Vòng tròn màu nhấn + 2 vòng sóng, icon ở giữa (`iconX` để dời icon khi vòng tròn bị cắt mép). */
const Badge: React.FC<{ x: number; y: number; r: number; icon?: string; iconSize: number; iconX?: number; theme: Theme }> = ({ x, y, r, icon, iconSize, iconX = x, theme }) => (
  <>
    {[1.32, 1.16].map((k, i) => (
      <div
        key={k}
        style={{
          position: 'absolute',
          left: x - r * k,
          top: y - r * k,
          width: 2 * r * k,
          height: 2 * r * k,
          borderRadius: '50%',
          border: `${i ? 10 : 6}px solid ${alpha(theme.accent, i ? 0.35 : 0.18)}`,
        }}
      />
    ))}
    <div
      style={{
        position: 'absolute',
        left: x - r,
        top: y - r,
        width: 2 * r,
        height: 2 * r,
        borderRadius: '50%',
        background: theme.accent,
        boxShadow: `0 0 80px ${alpha(theme.accent, 0.4)}`,
      }}
    />
    <div style={{ position: 'absolute', left: iconX - iconSize / 2, top: y - iconSize / 2, width: iconSize, height: iconSize, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Icon name={icon} size={iconSize} color={theme.onAccent} strokeWidth={1.7} />
    </div>
  </>
);

const Tag: React.FC<{ text: string; theme: Theme; size: number }> = ({ text, theme, size }) => (
  <div
    style={{
      alignSelf: 'flex-start',
      padding: `${size * 0.3}px ${size * 0.7}px`,
      borderRadius: size * 0.36,
      background: theme.text,
      color: theme.background[0],
      fontSize: size,
      fontWeight: 800,
      letterSpacing: '0.06em',
    }}
  >
    {text}
  </div>
);

/** Thumbnail dọc 1080×1920 cho YouTube Shorts. */
const VerticalBody: React.FC<ThumbnailProps> = ({ title, icon, tag, brandName, theme }) => (
  <AbsoluteFill style={{ fontFamily, background: `linear-gradient(160deg, ${theme.background[0]}, ${theme.background[1]})`, overflow: 'hidden' }}>
    <AbsoluteFill style={{ backgroundImage: `radial-gradient(${alpha(theme.text, 0.07)} 1.5px, transparent 1.5px)`, backgroundSize: '40px 40px' }} />
    {/* Logo kênh trên cùng */}
    <div style={{ position: 'absolute', top: 150, left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 22 }}>
      <Mark height={104} />
      <Wordmark name={brandName} size={60} />
    </div>
    <Badge x={540} y={700} r={290} icon={icon} iconSize={300} theme={theme} />
    {/* Nhãn + tiêu đề (kết thúc trước ~y 1560, phần dưới bị tên video đè trong kệ Shorts) */}
    <div style={{ position: 'absolute', left: 70, right: 70, top: 1120, bottom: 360, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-start', gap: 30 }}>
      {tag && (
        <div style={{ alignSelf: 'center' }}>
          <Tag text={tag} theme={theme} size={40} />
        </div>
      )}
      <div
        style={{
          fontSize: titleSize(title, true),
          fontWeight: 800,
          lineHeight: 1.08,
          letterSpacing: '-0.015em',
          color: theme.text,
          textAlign: 'center',
          textWrap: 'balance',
        }}
      >
        <RichText text={title} />
      </div>
    </div>
  </AbsoluteFill>
);

const Body: React.FC<ThumbnailProps> = ({ title, icon, tag, brandName, theme }) => {
  const C = { x: 1075, y: 360, r: 330 };
  const { height, width } = useVideoConfig();
  if (height > width) return <VerticalBody title={title} icon={icon} tag={tag} brandName={brandName} theme={theme} />;
  return (
    <AbsoluteFill style={{ fontFamily, background: `linear-gradient(135deg, ${theme.background[0]}, ${theme.background[1]})`, overflow: 'hidden' }}>
      {/* Lưới chấm nhẹ giống nền video */}
      <AbsoluteFill
        style={{ backgroundImage: `radial-gradient(${alpha(theme.text, 0.07)} 1.5px, transparent 1.5px)`, backgroundSize: '36px 36px' }}
      />
      {/* Vòng tròn màu nhấn + vòng sóng; icon nằm trong phần vòng tròn còn thấy được (khung bị cắt ở mép phải) */}
      <Badge x={C.x} y={C.y} r={C.r} icon={icon} iconSize={280} iconX={1010} theme={theme} />

      {/* Cột chữ bên trái */}
      <div style={{ position: 'absolute', left: 70, top: 64, width: 720, bottom: 140, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 26 }}>
        {tag && <Tag text={tag} theme={theme} size={34} />}
        <div
          style={{
            fontSize: titleSize(title),
            fontWeight: 800,
            lineHeight: 1.08,
            letterSpacing: '-0.015em',
            color: theme.text,
            textWrap: 'balance',
          }}
        >
          <RichText text={title} />
        </div>
      </div>

      {/* Logo kênh góc dưới trái */}
      <div style={{ position: 'absolute', left: 70, bottom: 52, display: 'flex', alignItems: 'center', gap: 18 }}>
        <Mark height={78} />
        <Wordmark name={brandName} size={44} />
      </div>
    </AbsoluteFill>
  );
};

export const Thumbnail: React.FC<ThumbnailProps> = (props) => (
  <ThemeContext.Provider value={props.theme}>
    <Body {...props} />
  </ThemeContext.Provider>
);
