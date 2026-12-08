import React from 'react';
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from 'remotion';
import '../v30s/v30s.css';
import {
  Scene1IntroPolish,
  Scene2AngledPlanPolish,
  Scene3EveryTaskPolish,
  Scene4EveryDecisionPolish,
} from './Scenes1to4Polish';
import { Scene5To7Polish } from './Scene5To7Polish';
import { Scene8DevicesPolish, Scene9OutroPolish } from './Scenes8to9Polish';

export interface EFlowCommercial30sPolishProps {
  includePlatformLine?: boolean;
}

/**
 * EFlowCommercial30sPolish — Targeted Motion, Transition & Living Device Reveal Polish
 * Preserves EFlowCommercial30sMaster as backup.
 *
 * Native 3840x2160 UHD @ 60 fps (1,800 frames = 30.000s), unchanged piano loop:
 *  - Spatially stable "What if" + smooth dark-to-light "complexity..." -> "became clarity?"
 *  - Restored "Every plan." headline cleanly integrated over angled Ormoc Main Table
 *  - Continuous 1.45s shared-element PDF upload & horizontal expansion without distortion
 *  - Preserved continuous Intelligence -> Work Plan generation
 *  - Living Apple-style MacBook (Main Table) + Mobile ("My Work" from references/mobile) reveal
 *  - Calm, slash-free spatial transitions & midnight cross-dissolve into preserved outro & circle loop
 */
export const EFlowCommercial30sPolish: React.FC<EFlowCommercial30sPolishProps> = ({
  includePlatformLine = true,
}) => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill className="v30-root" style={{ backgroundColor: '#091026' }}>
      <Audio src={staticFile('audio/eflow-piano-30s-loop.wav')} volume={1} />

      <Scene1IntroPolish frame={frame} />
      <Scene2AngledPlanPolish frame={frame} />
      <Scene3EveryTaskPolish frame={frame} />
      <Scene4EveryDecisionPolish frame={frame} />
      <Scene5To7Polish frame={frame} />
      <Scene8DevicesPolish frame={frame} />
      <Scene9OutroPolish frame={frame} includePlatformLine={includePlatformLine} />
    </AbsoluteFill>
  );
};
