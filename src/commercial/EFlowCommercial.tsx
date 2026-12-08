import React, { useEffect } from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useDelayRender } from 'remotion';
import { Intro, Overhead, Together, Momentum } from './Editorial';
import { ImportSequence, WorkspaceReveal, BrandClose } from './ProductScenes';
import { cut, DURATION } from './timeline';
import './commercial.css';

export type CommercialProps = {
  music: {
    file: string;
    startFrame: number;
    trimStart: number;
    volume: number;
  } | null;
};

const assets = [
  ['Figtree Variable', 'figtree-latin-variable.woff2', '300 900'],
  ['Host Grotesk', 'host-grotesk-regular.ttf', '400'],
  ['Host Grotesk', 'host-grotesk-semibold.ttf', '600'],
  ['Host Grotesk', 'host-grotesk-bold.ttf', '700'],
] as const;

let fontLoad: Promise<void> | undefined;

function useBrandFonts() {
  const { delayRender, continueRender, cancelRender } = useDelayRender();
  const [handle] = React.useState(() => delayRender('Loading local eFlow typefaces'));
  useEffect(() => {
    fontLoad ??= Promise.all(assets.map(async ([family, file, weight]) => {
      const face = new FontFace(family, `url("${staticFile(`brand/${file}`)}")`, { weight });
      document.fonts.add(await face.load());
    })).then(() => undefined);
    fontLoad.then(() => continueRender(handle)).catch(cancelRender);
  }, [cancelRender, continueRender, handle]);
}

export function EFlowCommercial({ music }: CommercialProps) {
  useBrandFonts();
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill className="film">
      {frame < cut.overhead + 15 && <Intro frame={frame} />}
      {frame >= cut.overhead && frame < cut.alignment + 9 && <Overhead frame={frame} />}
      {frame >= cut.alignment && frame < cut.momentum + 12 && <Together frame={frame} />}
      {frame >= cut.momentum && frame < cut.importer + 25 && <Momentum frame={frame} />}
      {frame >= cut.importer && frame < cut.table + 16 && <ImportSequence frame={frame} />}
      {frame >= cut.table && frame < cut.outro + 24 && <WorkspaceReveal frame={frame} />}
      {frame >= cut.outro && <BrandClose frame={frame} />}
      <Audio src={staticFile('audio/eflow-voiceover.wav')} />
      {music && music.startFrame < DURATION && (
        <Sequence from={music.startFrame} durationInFrames={DURATION - music.startFrame} layout="none">
          <Audio src={staticFile(music.file)} trimBefore={music.trimStart} volume={music.volume} />
        </Sequence>
      )}
    </AbsoluteFill>
  );
}
