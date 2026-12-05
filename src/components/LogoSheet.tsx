import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { BRAND } from '../brand';
import { fontFamily } from '../lib';

// Bảng xem trước logo. Render: npx remotion still src/index.ts LogoSheet out.png --public-dir=assets/logo
const { ivory: IVORY, slate: SLATE } = BRAND.colors;

const Cell: React.FC<{ bg: string; children: React.ReactNode }> = ({ bg, children }) => (
  <div style={{ background: bg, borderRadius: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 28, padding: 20 }}>
    {children}
  </div>
);

export const LogoSheet: React.FC = () => {
  const f = (name: string) => staticFile(name);
  return (
    <AbsoluteFill style={{ background: '#E8E6DC', padding: 40, fontFamily, color: SLATE }}>
      <div style={{ fontSize: 34, fontWeight: 700, marginBottom: 24 }}>KemJin News · logo “Scoop”</div>
      <div style={{ flex: 1, display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gridTemplateRows: '1.2fr 0.5fr 0.6fr', gap: 20 }}>
        {(['light', 'dark'] as const).map((m) => (
          <Cell key={`i${m}`} bg={m === 'light' ? IVORY : SLATE}>
            <Img src={f(`kemjin-news-icon-${m}.svg`)} width={260} style={{ borderRadius: '50%' }} />
            <Img src={f(`kemjin-news-mark-${m}.svg`)} width={160} />
          </Cell>
        ))}
        {(['light', 'dark'] as const).map((m) => (
          <Cell key={`s${m}`} bg={m === 'light' ? IVORY : SLATE}>
            {[64, 40, 24].map((s) => (
              <Img key={s} src={f(`kemjin-news-icon-${m}.svg`)} width={s} style={{ borderRadius: '50%' }} />
            ))}
          </Cell>
        ))}
        {(['light', 'dark'] as const).map((m) => (
          <Cell key={`h${m}`} bg={m === 'light' ? IVORY : SLATE}>
            <Img src={f(`kemjin-news-horizontal-${m}.svg`)} width={620} />
          </Cell>
        ))}
      </div>
    </AbsoluteFill>
  );
};
