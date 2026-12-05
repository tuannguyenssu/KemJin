import React from 'react';
import { Composition } from 'remotion';
import { BrandAsset, type BrandAssetProps } from './components/BrandAsset';
import { LogoSheet } from './components/LogoSheet';
import { Thumbnail, THUMB_DEFAULT } from './components/Thumbnail';
import { DEFAULT_THEME } from './lib';
import { Main } from './Main';
import type { Timeline } from './types';

// Props mặc định chỉ để Studio mở được khi chưa truyền timeline.json.
const placeholder: Timeline = {
  title: 'Chưa có dự án',
  width: 1920,
  height: 1080,
  fps: 30,
  theme: DEFAULT_THEME,
  subtitles: false,
  totalFrames: 90,
  scenes: [
    {
      id: 'placeholder',
      from: 0,
      durationInFrames: 90,
      sentences: [],
      visual: { type: 'title', title: 'Hãy chạy *npm run preview -- ten-du-an*', icon: 'clapperboard' },
    },
  ],
};

export const Root: React.FC = () => (
  <>
    <Composition
      id="Main"
      component={Main}
      defaultProps={placeholder}
      width={1920}
      height={1080}
      fps={30}
      durationInFrames={90}
      calculateMetadata={({ props }) => ({
        durationInFrames: Math.max(1, props.totalFrames),
        fps: props.fps,
        width: props.width,
        height: props.height,
      })}
    />
    {/* Bảng xem trước logo: npx remotion still src/index.ts LogoSheet out.png --public-dir=assets/logo */}
    <Composition id="LogoSheet" component={LogoSheet} width={1600} height={1700} fps={30} durationInFrames={1} />
    {/* Thumbnail YouTube của từng video: npm run thumb -- <dự án> */}
    <Composition id="Thumbnail" component={Thumbnail} defaultProps={THUMB_DEFAULT} width={1280} height={720} fps={30} durationInFrames={1} />
    {/* Thumbnail dọc cho YouTube Shorts */}
    <Composition id="ThumbnailShort" component={Thumbnail} defaultProps={THUMB_DEFAULT} width={1080} height={1920} fps={30} durationInFrames={1} />
    {/* Ảnh đại diện / ảnh bìa / watermark YouTube: npm run logo:png */}
    <Composition
      id="BrandAsset"
      component={BrandAsset}
      defaultProps={{ kind: 'avatar', mode: 'light', width: 800, height: 800 } as BrandAssetProps}
      width={800}
      height={800}
      fps={30}
      durationInFrames={1}
      calculateMetadata={({ props }) => ({ width: props.width, height: props.height })}
    />
  </>
);
