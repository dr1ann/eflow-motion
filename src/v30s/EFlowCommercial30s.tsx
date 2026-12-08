import React from 'react';
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from 'remotion';
import './v30s.css';
import { C30 } from './timeline';
import {
  Scene1Opening30s,
  Scene2EveryPlan30s,
  Scene3EveryTask30s,
  Scene4EveryDecision30s,
} from './Scenes1to4';
import {
  Scene5MeetEFlow30s,
  Scene6Transformation30s,
  Scene7ConnectedDevices30s,
  Scene8FinaleLoop30s,
} from './Scenes5to8';

export interface EFlowCommercial30sProps {
  includePlatformLine?: boolean;
}

/**
 * EFlowCommercial30s — 30-Second Presentation Edition
 * Native 3840x2160 UHD @ 60 fps (1,800 frames), seamless continuous loop.
 *
 * Audio: public/audio/eflow-piano-30s-loop.wav ONLY (strict volume={1},
 * zero SFX, zero voiceover, zero artificial volume boost or extra fades).
 */
export const EFlowCommercial30s: React.FC<EFlowCommercial30sProps> = ({
  includePlatformLine = true,
}) => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill className="v30-root" style={{ backgroundColor: C30.midnight }}>
      {/* Exact 30s crossfaded solo piano loop — untouched dynamics, zero SFX */}
      <Audio src={staticFile('audio/eflow-piano-30s-loop.wav')} volume={1} />

      {/* Continuous 8-Scene Presentation Stack (Scene 8 f1799 loops seamlessly into Scene 1 f0) */}
      <Scene1Opening30s frame={frame} />
      <Scene2EveryPlan30s frame={frame} />
      <Scene3EveryTask30s frame={frame} />
      <Scene4EveryDecision30s frame={frame} />
      <Scene5MeetEFlow30s frame={frame} />
      <Scene6Transformation30s frame={frame} />
      <Scene7ConnectedDevices30s frame={frame} />
      <Scene8FinaleLoop30s frame={frame} includePlatformLine={includePlatformLine} />
    </AbsoluteFill>
  );
};
