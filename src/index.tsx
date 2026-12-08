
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
import { EFlowCommercial30s } from './v30s/EFlowCommercial30s';
import { V30_DURATION, V30_FPS, V30_HEIGHT, V30_WIDTH } from './v30s/timeline';
import { EFlowCommercial30sRefined } from './v30sRefined/EFlowCommercial30sRefined';
import { V30R_DURATION, V30R_FPS, V30R_HEIGHT, V30R_WIDTH } from './v30sRefined/timeline';
import { EFlowCommercial30sFinal } from './v30sFinal/EFlowCommercial30sFinal';
import { EFlowCommercial30sMaster } from './v30sMaster/EFlowCommercial30sMaster';
import { EFlowCommercial30sPolish } from './v30sPolish/EFlowCommercial30sPolish';
import { EFlowCommercial30sStudio } from './v30sStudio/EFlowCommercial30sStudio';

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
    <Composition
      id="EFlowCommercial30s"
      component={EFlowCommercial30s}
      durationInFrames={V30_DURATION}
      fps={V30_FPS}
      width={V30_WIDTH}
      height={V30_HEIGHT}
      defaultProps={{ includePlatformLine: true }}
    />
    <Composition
      id="EFlowCommercial30sRefined"
      component={EFlowCommercial30sRefined}
      durationInFrames={V30R_DURATION}
      fps={V30R_FPS}
      width={V30R_WIDTH}
      height={V30R_HEIGHT}
      defaultProps={{ includePlatformLine: true }}
    />
    <Composition
      id="EFlowCommercial30sFinal"
      component={EFlowCommercial30sFinal}
      durationInFrames={V30R_DURATION}
      fps={V30R_FPS}
      width={V30R_WIDTH}
      height={V30R_HEIGHT}
      defaultProps={{ includePlatformLine: true }}
    />
    <Composition
      id="EFlowCommercial30sMaster"
      component={EFlowCommercial30sMaster}
      durationInFrames={V30R_DURATION}
      fps={V30R_FPS}
      width={V30R_WIDTH}
      height={V30R_HEIGHT}
      defaultProps={{ includePlatformLine: true }}
    />
    <Composition
      id="EFlowCommercial30sPolish"
      component={EFlowCommercial30sPolish}
      durationInFrames={V30R_DURATION}
      fps={V30R_FPS}
      width={V30R_WIDTH}
      height={V30R_HEIGHT}
      defaultProps={{ includePlatformLine: true }}
    />
    <Composition
      id="EFlowCommercial30sStudio"
      component={EFlowCommercial30sStudio}
      durationInFrames={V30R_DURATION}
      fps={V30R_FPS}
      width={V30R_WIDTH}
      height={V30R_HEIGHT}
      defaultProps={{ includePlatformLine: true }}
    />
  </>
);

registerRoot(Root);
