import React from 'react';
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { Background } from './components/Background';
import { Mark, Wordmark } from './components/Brand';
import { Intro } from './components/Intro';
import { Outro } from './components/Outro';
import { Subtitles } from './components/Subtitles';
import { fontFamily, ThemeContext, useLayout } from './lib';
import { BulletsScene } from './scenes/BulletsScene';
import { ChartScene } from './scenes/ChartScene';
import { CompareScene } from './scenes/CompareScene';
import { IconScene } from './scenes/IconScene';
import { QuoteScene } from './scenes/QuoteScene';
import { StatScene } from './scenes/StatScene';
import { StepsScene } from './scenes/StepsScene';
import { TitleScene } from './scenes/TitleScene';
import type { Timeline, TimelineScene } from './types';

const SceneView: React.FC<{ scene: TimelineScene }> = ({ scene }) => {
  const v = scene.visual;
  switch (v.type) {
    case 'title':
      return <TitleScene visual={v} scene={scene} />;
    case 'icon':
      return <IconScene visual={v} scene={scene} />;
    case 'bullets':
      return <BulletsScene visual={v} scene={scene} />;
    case 'steps':
      return <StepsScene visual={v} scene={scene} />;
    case 'stat':
      return <StatScene visual={v} scene={scene} />;
    case 'compare':
      return <CompareScene visual={v} scene={scene} />;
    case 'quote':
      return <QuoteScene visual={v} scene={scene} />;
    case 'chart':
      return <ChartScene visual={v} scene={scene} />;
    default:
      return null;
  }
};

/** Khung dọc (Shorts): logo kênh nhỏ ở đầu khung suốt phần nội dung (thay cho intro). */
const ShortHeader: React.FC<{ name: string; duration: number }> = ({ name, duration }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 12, duration - 10, duration], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <div style={{ position: 'absolute', top: 150, left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 18, opacity }}>
      <Mark height={74} />
      <Wordmark name={name} size={44} />
    </div>
  );
};

export const Main: React.FC<Timeline> = (props) => {
  const { intro, outro } = props.brand ?? {};
  const { vertical } = useLayout();
  const first = props.scenes[0];
  const last = props.scenes[props.scenes.length - 1];
  return (
    <ThemeContext.Provider value={props.theme}>
      <AbsoluteFill style={{ fontFamily, color: props.theme.text }}>
        <Background />
        {intro && props.brand && (
          <Sequence from={intro.from} durationInFrames={intro.durationInFrames} name="intro · logo">
            <Intro name={props.brand.name} tagline={props.brand.tagline} duration={intro.durationInFrames} />
          </Sequence>
        )}
        {props.scenes.map((scene) => (
          <Sequence key={scene.id} from={scene.from} durationInFrames={scene.durationInFrames} name={`${scene.id} · ${scene.visual.type}`}>
            <SceneView scene={scene} />
            {scene.sentences.map((s, i) => (
              <Sequence key={i} from={s.from} durationInFrames={s.durationInFrames + 6} layout="none" name={`câu ${i + 1}`}>
                <Audio src={staticFile(s.audio)} />
              </Sequence>
            ))}
          </Sequence>
        ))}
        {outro && props.brand && (
          <Sequence from={outro.from} durationInFrames={outro.durationInFrames} name="outro · đăng ký">
            <Outro name={props.brand.name} title={outro.title} subtitle={outro.subtitle} duration={outro.durationInFrames} />
            {outro.sentences.map((s, i) => (
              <Sequence key={i} from={s.from} durationInFrames={s.durationInFrames + 6} layout="none" name={`câu ${i + 1}`}>
                <Audio src={staticFile(s.audio)} />
              </Sequence>
            ))}
          </Sequence>
        )}
        {vertical && props.brand && first && last && (
          <Sequence from={first.from} durationInFrames={last.from + last.durationInFrames - first.from} name="logo kênh (Shorts)">
            <ShortHeader name={props.brand.name} duration={last.from + last.durationInFrames - first.from} />
          </Sequence>
        )}
        {props.subtitles && <Subtitles scenes={props.scenes} />}
      </AbsoluteFill>
    </ThemeContext.Provider>
  );
};
