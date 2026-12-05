import type { TimelineScene, Visual } from '../types';

export type SceneProps<T extends Visual['type']> = {
  visual: Extract<Visual, { type: T }>;
  scene: TimelineScene;
};
