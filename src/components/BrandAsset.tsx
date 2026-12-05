import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { BRAND } from '../brand';
import { alpha, fontFamily } from '../lib';

// Ảnh nhận diện kênh cho YouTube và Facebook, xuất PNG bằng: npm run logo:png
// public dir = assets/logo (dùng trực tiếp các file SVG do `npm run logo` sinh ra).

export type BrandAssetProps = {
  kind: 'avatar' | 'banner' | 'fb-cover' | 'watermark' | 'watermark-mark';
  mode: 'light' | 'dark';
  width: number;
  height: number;
  tagline?: string;
};

/** Vùng an toàn của ảnh bìa YouTube (hiện trên mọi thiết bị), căn giữa khung 2560×1440. */
export const BANNER_SAFE = { w: 1546, h: 423 };
/**
 * Ảnh bìa Facebook: chuẩn 851×315, xuất gấp đôi 1702×630 cho nét.
 * Điện thoại hiện khung 16:9 → cắt ~1/6 mỗi bên: vùng an toàn giữa ~1120×630.
 * Ảnh đại diện đè góc dưới trái → để trống góc đó.
 */
export const FB_COVER = { w: 1702, h: 630, safeW: 1120 };

/**
 * Ảnh bìa (YouTube / Facebook): nền ngà hoặc đen than, đốm sáng cam, lưới chấm,
 * logo ngang + khẩu hiệu ở giữa. Kích thước chi tiết tỉ lệ theo `scale` (1 = bìa YouTube 2560 px).
 */
const Banner: React.FC<{ mode: 'light' | 'dark'; tagline?: string; scale?: number; logoWidth?: number; taglineSize?: number }> = ({
  mode,
  tagline,
  scale = 1,
  logoWidth = 1080,
  taglineSize = 58,
}) => {
  const c = BRAND.colors;
  const bg = mode === 'light' ? c.ivory : c.slate;
  const muted = mode === 'light' ? c.gray : c.grayLight;
  const dots = alpha(mode === 'light' ? c.slate : c.ivory, 0.07);
  // Đốm sáng cam giống nền video, đặt ở hai bên (ngoài vùng chữ)
  const blobs = [
    { x: 12, y: 50, s: 1300, a: 0.16 },
    { x: 90, y: 45, s: 1400, a: 0.12 },
    { x: 70, y: 0, s: 900, a: 0.08 },
  ];
  return (
    <AbsoluteFill style={{ background: bg, overflow: 'hidden', fontFamily }}>
      {blobs.map((b, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: `${b.x}%`,
            top: `${b.y}%`,
            width: b.s * scale,
            height: b.s * scale,
            marginLeft: (-b.s * scale) / 2,
            marginTop: (-b.s * scale) / 2,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${alpha(c.orange, b.a)} 0%, transparent 65%)`,
          }}
        />
      ))}
      <AbsoluteFill style={{ backgroundImage: `radial-gradient(${dots} ${Math.max(1.5, 2 * scale)}px, transparent ${Math.max(1.5, 2 * scale)}px)`, backgroundSize: `${Math.round(56 * Math.max(0.7, scale))}px ${Math.round(56 * Math.max(0.7, scale))}px` }} />
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', gap: 34 * scale }}>
        <Img src={staticFile(`kemjin-news-horizontal-${mode}.svg`)} style={{ width: logoWidth }} />
        {tagline && (
          <div style={{ fontSize: taglineSize, fontWeight: 600, color: muted, letterSpacing: '0.01em', marginTop: -10 * scale }}>{tagline}</div>
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const BrandAsset: React.FC<BrandAssetProps> = ({ kind, mode, width, height, tagline }) => {
  if (kind === 'banner') return <Banner mode={mode} tagline={tagline} />;
  if (kind === 'fb-cover') return <Banner mode={mode} tagline={tagline} scale={width / 2560} logoWidth={Math.round(FB_COVER.safeW * 0.7)} taglineSize={40} />;
  if (kind === 'avatar') {
    // Ảnh vuông có nền; YouTube / Facebook tự cắt tròn
    return <Img src={staticFile(`kemjin-news-icon-${mode}.svg`)} style={{ width, height }} />;
  }
  if (kind === 'watermark') {
    // Hình tròn nền ngà/đen than + logo, góc trong suốt → nổi rõ trên mọi video
    return (
      <AbsoluteFill>
        <Img src={staticFile(`kemjin-news-icon-${mode}.svg`)} style={{ width, height, borderRadius: '50%' }} />
      </AbsoluteFill>
    );
  }
  // Chỉ dấu hiệu, nền trong suốt
  return <Img src={staticFile(`kemjin-news-mark-${mode}.svg`)} style={{ width, height }} />;
};
