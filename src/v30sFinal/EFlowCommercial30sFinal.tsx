import React from 'react';
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from 'remotion';
import '../v30s/v30s.css';
import {
  Scene1IntroFinal,
  Scene2EveryPlanObliqueFinal,
  Scene3EveryTaskFinal,
  Scene4EveryDecisionFinal,
} from './Scenes1to4Final';
import {
  Scene5And6IntelligenceFinal,
  Scene7WorkPlanFinal,
  Scene8DevicesFinal,
  Scene9OutroFinal,
} from './Scenes5to9Final';

export interface EFlowCommercial30sFinalProps {
  includePlatformLine?: boolean;
}

/**
 * EFlowCommercial30sFinal — Final Motion Design Polish
 * Native 3840x2160 UHD @ 60 fps (1,800 frames), seamless circle-free continuous loop.
 *
 * Audio: public/audio/eflow-piano-30s-loop.wav ONLY (strict volume={1}, unchanged).
 */
export const EFlowCommercial30sFinal: React.FC<EFlowCommercial30sFinalProps> = ({
  includePlatformLine = true,
}) => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill className="v30-root" style={{ backgroundColor: '#091026' }}>
      <Audio src={staticFile('audio/eflow-piano-30s-loop.wav')} volume={1} />

      <Scene1IntroFinal frame={frame} />
      <Scene2EveryPlanObliqueFinal frame={frame} />
      <Scene3EveryTaskFinal frame={frame} />
      <Scene4EveryDecisionFinal frame={frame} />
      <Scene5And6IntelligenceFinal frame={frame} />
      <Scene7WorkPlanFinal frame={frame} />
      <Scene8DevicesFinal frame={frame} />
      <Scene9OutroFinal frame={frame} includePlatformLine={includePlatformLine} />
    </AbsoluteFill>
  );
};
