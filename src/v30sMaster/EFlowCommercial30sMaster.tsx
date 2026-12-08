import React from 'react';
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from 'remotion';
import '../v30s/v30s.css';
import {
  Scene1IntroMaster,
  Scene2AngledPlanMaster,
  Scene3EveryTaskMaster,
  Scene4EveryDecisionMaster,
} from './Scenes1to4Master';
import { Scene5To7Continuous } from './Scene5To7Continuous';
import { Scene8DevicesMaster, Scene9OutroMaster } from './Scenes8to9Master';

export interface EFlowCommercial30sMasterProps {
  includePlatformLine?: boolean;
}

/**
 * EFlowCommercial30sMaster — Final Transition and Visual Refinement
 * Native 3840x2160 UHD @ 60 fps (1,800 frames), flash-free continuous transitions,
 * unified Intelligence-to-Work-Plan transformation, heading-free angled Ormoc MSME table,
 * and restored official eFlow logo circle loop.
 *
 * Audio: public/audio/eflow-piano-30s-loop.wav ONLY (volume={1}, unchanged).
 */
export const EFlowCommercial30sMaster: React.FC<EFlowCommercial30sMasterProps> = ({
  includePlatformLine = true,
}) => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill className="v30-root" style={{ backgroundColor: '#091026' }}>
      <Audio src={staticFile('audio/eflow-piano-30s-loop.wav')} volume={1} />

      <Scene1IntroMaster frame={frame} />
      <Scene2AngledPlanMaster frame={frame} />
      <Scene3EveryTaskMaster frame={frame} />
      <Scene4EveryDecisionMaster frame={frame} />
      <Scene5To7Continuous frame={frame} />
      <Scene8DevicesMaster frame={frame} />
      <Scene9OutroMaster frame={frame} includePlatformLine={includePlatformLine} />
    </AbsoluteFill>
  );
};
