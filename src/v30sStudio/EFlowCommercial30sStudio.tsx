import React from 'react';
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from 'remotion';
import '../v30s/v30s.css';
import {
  Scene1IntroStudio,
  Scene2AngledPlanStudio,
  Scene3EveryTaskStudio,
  Scene4EveryDecisionStudio,
} from './Scenes1to4Studio';
import { Scene5To7Studio } from './Scene5To7Studio';
import { Scene8DevicesStudio, Scene9OutroStudio } from './Scenes8to9Studio';

export interface EFlowCommercial30sStudioProps {
  includePlatformLine?: boolean;
}

/**
 * EFlowCommercial30sStudio — Final Creative Polish + Device & Audio Loop Addenda
 * Preserves EFlowCommercial30sPolish and all prior versions intact as backups.
 *
 * Native 3840x2160 UHD @ 60 fps (1,800 frames = 30.000s)
 * Audio: public/audio/eflow-piano-30s-loop-v2.mp3 (volume={1}, untouched).
 */
export const EFlowCommercial30sStudio: React.FC<EFlowCommercial30sStudioProps> = ({
  includePlatformLine = true,
}) => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill className="v30-root" style={{ backgroundColor: '#091026' }}>
      <Audio src={staticFile('audio/eflow-piano-30s-loop-v2.mp3')} volume={1} />

      <Scene1IntroStudio frame={frame} />
      <Scene2AngledPlanStudio frame={frame} />
      <Scene3EveryTaskStudio frame={frame} />
      <Scene4EveryDecisionStudio frame={frame} />
      <Scene5To7Studio frame={frame} />
      <Scene8DevicesStudio frame={frame} />
      <Scene9OutroStudio frame={frame} includePlatformLine={includePlatformLine} />
    </AbsoluteFill>
  );
};
