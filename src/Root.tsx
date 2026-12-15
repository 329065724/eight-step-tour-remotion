import React from 'react';
import {Composition} from 'remotion';
import {Film} from './Film';
import {WIDTH, HEIGHT, FPS, DURATION_IN_FRAMES} from './theme';

export const RemotionRoot: React.FC = () => (
  <Composition
    id="WorkflowTour"
    component={Film}
    durationInFrames={DURATION_IN_FRAMES}
    fps={FPS}
    width={WIDTH}
    height={HEIGHT}
  />
);