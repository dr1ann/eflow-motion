
import React from 'react';
import {
  AbsoluteFill,
  Composition,
  registerRoot,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

import { scene } from './scene.mjs';
import { EFlowCommercial } from './commercial/EFlowCommercial';
import { DURATION, FPS, HEIGHT, WIDTH } from './commercial/timeline';
import { EFlowCommercialV3 } from './v3/EFlowCommercialV3';
import { V3_DURATION, V3_FPS, V3_HEIGHT, V3_WIDTH } from './v3/timeline';
import { EFlowCommercialV4 } from './v4/EFlowCommercialV4';
import { V4_DURATION, V4_FPS, V4_HEIGHT, V4_WIDTH } from './v4/timeline';

const Hero = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ background: '#eff2f6' }}>
      <div
        style={{ width: '100%', height: '100%' }}
        dangerouslySetInnerHTML={{
          __html: scene(frame / fps),
        }}
      />
    </AbsoluteFill>
  );
};

const Root = () => (
  <>
    <Composition
      id="Hero"
      component={Hero}
      durationInFrames={300}
      fps={60}
      width={1920}
      height={1080}
    />
    <Composition
      id="EFlowCommercial"
      component={EFlowCommercial}
      durationInFrames={DURATION}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
      defaultProps={{ music: null }}
    />
    <Composition
      id="EFlowCommercialV3"
      component={EFlowCommercialV3}
      durationInFrames={V3_DURATION}
      fps={V3_FPS}
      width={V3_WIDTH}
      height={V3_HEIGHT}
      defaultProps={{ includePlatformLine: true }}
    />
    <Composition
      id="EFlowCommercialV4"
      component={EFlowCommercialV4}
      durationInFrames={V4_DURATION}
      fps={V4_FPS}
      width={V4_WIDTH}
      height={V4_HEIGHT}
      defaultProps={{ includePlatformLine: true }}
    />
  </>
);

registerRoot(Root);
