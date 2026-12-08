import React from 'react';
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from 'remotion';
import '../v30s/v30s.css';
import { CR } from './timeline';
import {
  Scene1IntroRefined,
  Scene2EveryPlanRefined,
  Scene3EveryTaskRefined,
  Scene4EveryDecisionRefined,
} from './Scenes1to4';
import {
  Scene5And6IntelligenceRefined,
  Scene7WorkPlanRefined,
  Scene8ConnectedDevicesRefined,
  Scene9OutroLoopRefined,
} from './Scenes5to9';

export interface EFlowCommercial30sRefinedProps {
  includePlatformLine?: boolean;
}

/**
 * EFlowCommercial30sRefined — 30-Second Premium Commercial Refinement
 * Native 3840x2160 UHD @ 60 fps (1,800 frames), seamless continuous presentation loop.
 *
 * Audio: public/audio/eflow-piano-30s-loop.wav ONLY (strict volume={1},
 * zero SFX, zero narration, zero artificial volume boost or extra fades).
 */
export const EFlowCommercial30sRefined: React.FC<EFlowCommercial30sRefinedProps> = ({
  includePlatformLine = true,
}) => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill className="v30-root" style={{ backgroundColor: CR.midnight }}>
      {/* Unchanged 30s presentation piano loop at unity gain */}
      <Audio src={staticFile('audio/eflow-piano-30s-loop.wav')} volume={1} />

      {/* 9-Scene Choreographed Presentation Film (Scene 9 f1799 loops continuously into Scene 1 f0) */}
      <Scene1IntroRefined frame={frame} />
      <Scene2EveryPlanRefined frame={frame} />
      <Scene3EveryTaskRefined frame={frame} />
      <Scene4EveryDecisionRefined frame={frame} />
      <Scene5And6IntelligenceRefined frame={frame} />
      <Scene7WorkPlanRefined frame={frame} />
      <Scene8ConnectedDevicesRefined frame={frame} />
      <Scene9OutroLoopRefined frame={frame} includePlatformLine={includePlatformLine} />
    </AbsoluteFill>
  );
};
