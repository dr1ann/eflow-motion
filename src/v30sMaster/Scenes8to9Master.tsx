import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { BR, CR } from '../v30sRefined/timeline';
import { EASE_V4, lerp4, prog4 } from '../v4/PageCam4K';
import { KineticHeading } from '../v30sRefined/uiPrimitives';
import { EFLOW_PATHS } from '../v30sRefined/BrandLoopGeometry';
import { AtmosphericStage } from '../v30sFinal/AtmosphericStage';
import { CIRCLE_LOOP_START_FRAME, OfficialEFlowCirclePortal } from './BrandCircleLoop';

/* -------------------------------------------------------------------------- */
/*  SCENE 8 (00:23.0–00:26.0, f1380–f1559): "Your work. Wherever you go."     */
/*  Flash-free upward directional spatial reveal from Scene 7's work plan ->  */
/*  Studio-Horizon MacBook Web Dashboard + iPhone 18 Pro Mobile Homepage      */
/* -------------------------------------------------------------------------- */

export const Scene8DevicesMaster: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < BR.s8Start - 10 || frame > BR.s9Start + 28) return null;

  // Smooth flash-free upward directional curtain rising over Scene 7 as the work plan glides up!
  const enterWipeT = prog4(frame, BR.s8Start - 10, BR.s8Start + 20, EASE_V4.morph);
  const yCut = lerp4(108, -8, enterWipeT);
  const enterClip = `polygon(0% ${Math.max(0, yCut).toFixed(2)}%, 100% ${Math.max(
    0,
    yCut - 8,
  ).toFixed(2)}%, 100% 100%, 0% 100%)`;

  const mbInT = prog4(frame, BR.s8Start - 4, BR.s8OrbitLock + 12, EASE_V4.cam);
  const phInT = prog4(frame, BR.s8PhoneEnter - 6, BR.s8OrbitLock + 20, EASE_V4.cam);
  const orbitT = prog4(frame, BR.s8Start, BR.s9Start + 12, EASE_V4.linear);

  const stageOrbitYaw = lerp4(-5.8, 4.4, orbitT);
  const stageOrbitPitch = lerp4(2.8, 0.5, orbitT);
  const stageDolly = lerp4(0.96, 1.03, orbitT);

  // Natural continuous spatial emergence from the lower studio horizon (no generic pop/fade!)
  const mbX = lerp4(-560, -415, mbInT) + lerp4(36, -42, orbitT);
  const mbY = lerp4(460, 185, mbInT);
  const mbRotY = lerp4(5.5, 1.2, mbInT);

  const phX = lerp4(1540, 1170, phInT) + lerp4(64, -60, orbitT);
  const phY = lerp4(640, 245, phInT) + Math.sin(orbitT * Math.PI) * -12;
  const phRotY = lerp4(-15, -7.2, phInT);
  const shadowShiftX = lerp4(30, -30, orbitT);

  // Headline exits cleanly BEFORE Scene 9 begins (100% gone by f1552, 8 frames before f1560!)
  const headlineExitT = prog4(frame, BR.s9Start - 30, BR.s9Start - 8, EASE_V4.appleOut);

  return (
    <AbsoluteFill
      style={{
        clipPath: enterWipeT < 1 ? enterClip : undefined,
        WebkitClipPath: enterWipeT < 1 ? enterClip : undefined,
        overflow: 'hidden',
      }}
    >
      <AtmosphericStage variant="studio-horizon" />

      {headlineExitT < 0.999 && (
        <div
          style={{
            position: 'absolute',
            top: 112,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'baseline',
            gap: 44,
            zIndex: 20,
            opacity: 1 - headlineExitT,
            transform: `translate3d(0, ${lerp4(0, -34, headlineExitT).toFixed(1)}px, 0)`,
          }}
        >
          <KineticHeading
            words={[
              { text: 'Your', color: CR.text },
              { text: 'work.', color: CR.text },
            ]}
            frame={frame}
            startFrame={BR.s8Start + 14}
            fontSize={152}
            duration={22}
          />
          <KineticHeading
            words={[
              { text: 'Wherever', color: CR.cobalt },
              { text: 'you', color: CR.cobalt },
              { text: 'go.', color: CR.cobalt },
            ]}
            frame={frame}
            startFrame={BR.s8PhoneEnter}
            fontSize={152}
            duration={22}
          />
        </div>
      )}

      <div
        style={{
          position: 'absolute',
          inset: 0,
          perspective: '3600px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transformStyle: 'preserve-3d',
            transform: `scale(${stageDolly.toFixed(4)}) rotateY(${stageOrbitYaw.toFixed(2)}deg) rotateX(${stageOrbitPitch.toFixed(
              2,
            )}deg)`,
          }}
        >
          {/* Realistic Grounded Tabletop Contact Shadows */}
          <div
            style={{
              position: 'absolute',
              width: 1960,
              height: 170,
              borderRadius: '50%',
              background: 'radial-gradient(closest-side, rgba(10, 18, 46, 0.22) 0%, rgba(10, 18, 46, 0) 100%)',
              filter: 'blur(26px)',
              transform: `translate3d(${(mbX + shadowShiftX).toFixed(1)}px, 795px, -40px)`,
            }}
          />
          <div
            style={{
              position: 'absolute',
              width: 680,
              height: 110,
              borderRadius: '50%',
              background: 'radial-gradient(closest-side, rgba(10, 18, 46, 0.24) 0%, rgba(10, 18, 46, 0) 100%)',
              filter: 'blur(22px)',
              opacity: prog4(frame, BR.s8PhoneEnter - 4, BR.s8PhoneEnter + 18, EASE_V4.linear),
              transform: `translate3d(${(phX + shadowShiftX * 1.2).toFixed(1)}px, 855px, 120px)`,
            }}
          />

          <div
            style={{
              position: 'absolute',
              width: 2480,
              transform: `translate3d(${mbX.toFixed(1)}px, ${mbY.toFixed(1)}px, 0px) rotateY(${mbRotY.toFixed(2)}deg)`,
              filter: `drop-shadow(${shadowShiftX.toFixed(1)}px 46px 76px rgba(10, 16, 40, 0.16))`,
            }}
          >
            <Img
              src={staticFile('v30s/devices/plinth-macbook-maintable.png')}
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />
          </div>

          <div
            style={{
              position: 'absolute',
              width: 960,
              transform: `translate3d(${phX.toFixed(1)}px, ${phY.toFixed(1)}px, 180px) rotateY(${phRotY.toFixed(2)}deg)`,
              opacity: prog4(frame, BR.s8PhoneEnter - 6, BR.s8PhoneEnter + 12, EASE_V4.linear),
              filter: `drop-shadow(${(shadowShiftX * 1.3).toFixed(1)}px 52px 84px rgba(10, 16, 40, 0.22))`,
            }}
          >
            <Img
              src={staticFile('v30s/devices/plinth-mobile-home.png')}
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*  SCENE 9 (00:26.0–00:30.0, f1560–f1799): Official Outro + Restored eFlow   */
/*  Logo Circle Transition looping continuously into Scene 1 Frame 0!         */
/* -------------------------------------------------------------------------- */

const VectorWebLarge = () => (
  <svg width="84" height="84" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
    <path d="M2 12h20" />
  </svg>
);

const VectorAndroidLarge = () => (
  <svg width="84" height="84" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.523 15.341a1 1 0 1 1 0-2 1 1 0 0 1 0 2m-11.046 0a1 1 0 1 1 0-2 1 1 0 0 1 0 2m11.405-6.02 1.997-3.46a.416.416 0 0 0-.152-.567.416.416 0 0 0-.568.152L17.122 8.95C15.616 8.262 13.866 7.875 12 7.875s-3.616.387-5.122 1.075L4.84 5.446a.416.416 0 0 0-.568-.152.416.416 0 0 0-.152.567l1.997 3.46C2.688 11.186.343 14.658 0 18.761h24c-.344-4.103-2.688-7.575-6.118-9.44" />
  </svg>
);

const VectorAppleLarge = () => (
  <svg width="78" height="84" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.32c.67-.81 1.12-1.94 1-3.07-.96.04-2.13.64-2.82 1.45-.61.7-.115 1.85-.99 2.96 1.07.08 2.15-.53 2.81-1.34z" />
  </svg>
);

export const Scene9OutroMaster: React.FC<{
  frame: number;
  includePlatformLine?: boolean;
}> = ({ frame, includePlatformLine = true }) => {
  if (frame < BR.s9Start - 4) return null;

  // Clean diagonal midnight curtain sweep (ZERO white flash!)
  const curtainT = prog4(frame, BR.s9Start, BR.s9Start + 26, EASE_V4.morph);
  const edge = lerp4(-16, 122, curtainT);
  const curtainClip = `polygon(${Math.max(0, edge - 14).toFixed(2)}% 0%, ${Math.min(100, edge).toFixed(
    2,
  )}% 100%, 0% 100%, 0% 0%)`;

  const eT = prog4(frame, BR.s9Start + 10, BR.s9Start + 36, EASE_V4.appleOut);
  const fT = prog4(frame, BR.s9Start + 14, BR.s9Start + 40, EASE_V4.appleOut);
  const lT = prog4(frame, BR.s9Start + 18, BR.s9Start + 44, EASE_V4.appleOut);
  const oT = prog4(frame, BR.s9Start + 20, BR.s9Start + 48, EASE_V4.appleOut);
  const wT = prog4(frame, BR.s9Start + 24, BR.s9Start + 50, EASE_V4.appleOut);
  const platInT = prog4(frame, BR.s9Platforms - 6, BR.s9Platforms + 24, EASE_V4.appleOut);

  // Restored Official eFlow Logo Circle Loop (f1736 -> f1799, k=0..63 -> Scene 1 k=64!)
  const inCircleLoop = frame >= CIRCLE_LOOP_START_FRAME;
  const copyRelease = 1 - prog4(frame, CIRCLE_LOOP_START_FRAME, CIRCLE_LOOP_START_FRAME + 22, EASE_V4.appleOut);
  const lettersRelease = 1 - prog4(frame, CIRCLE_LOOP_START_FRAME + 4, CIRCLE_LOOP_START_FRAME + 26, EASE_V4.appleOut);
  const lettersExpand = lerp4(1.0, 1.38, 1 - lettersRelease);

  const wmW = 980;
  const wmH = (wmW * 88.6632) / 328;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#091026',
        clipPath: curtainT < 1 ? curtainClip : undefined,
        WebkitClipPath: curtainT < 1 ? curtainClip : undefined,
        overflow: 'hidden',
      }}
    >
      <AtmosphericStage variant="midnight" />

      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          paddingBottom: 150,
        }}
      >
        {/* Official eFlow SVG Wordmark — white letters expand smoothly away while actual "o" becomes loop portal */}
        <div
          style={{
            width: wmW,
            height: wmH,
            position: 'relative',
            transform: `scale(${lettersExpand.toFixed(4)})`,
            opacity: inCircleLoop ? lettersRelease : 1,
          }}
        >
          <svg width={wmW} height={wmH} viewBox="0 0 328 88.6632" fill="none" style={{ display: 'block', overflow: 'visible' }}>
            <g transform={`translate(0, ${lerp4(28, 0, eT).toFixed(2)})`} opacity={eT}>
              <path d={EFLOW_PATHS.e} fill="#FFFFFF" />
            </g>
            <g transform={`translate(0, ${lerp4(28, 0, fT).toFixed(2)})`} opacity={fT}>
              <path d={EFLOW_PATHS.F} fill="#FFFFFF" />
            </g>
            <g transform={`translate(0, ${lerp4(28, 0, lT).toFixed(2)})`} opacity={lT}>
              <path d={EFLOW_PATHS.l} fill="#FFFFFF" />
            </g>
            {!inCircleLoop && (
              <g transform={`rotate(${lerp4(-36, 0, oT).toFixed(2)} 197 46.2)`} opacity={oT}>
                <path d={EFLOW_PATHS.oBlue} fill={CR.cobaltBright} />
                <path d={EFLOW_PATHS.oWhite} fill="#FFFFFF" />
              </g>
            )}
            <g transform={`translate(0, ${lerp4(28, 0, wT).toFixed(2)})`} opacity={wT}>
              <path d={EFLOW_PATHS.w} fill="#FFFFFF" />
            </g>
          </svg>
        </div>

        {/* "Getting things done" (exact capitalization, no period) */}
        <div
          style={{
            marginTop: 72,
            opacity: copyRelease,
            transform: `translate3d(0, ${lerp4(0, 44, 1 - copyRelease).toFixed(1)}px, 0)`,
          }}
        >
          <KineticHeading
            words={[
              { text: 'Getting', color: '#FFFFFF', weight: 600 },
              { text: 'things', color: '#FFFFFF', weight: 600 },
              { text: 'done', color: CR.cobaltBright, weight: 700 },
            ]}
            frame={frame}
            startFrame={BR.s9Tagline}
            fontSize={144}
            align="center"
            stagger={4}
            duration={28}
            trackStart={0.055}
            trackEnd={-0.032}
          />
        </div>

        {/* Large, Clean, Horizontal Vector Platform Icons (84px SVG + 66px Figtree, ZERO pills!) */}
        {includePlatformLine && (
          <div
            style={{
              position: 'absolute',
              bottom: 148,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 44,
              opacity: platInT * copyRelease,
              transform: `translate3d(0, ${(lerp4(36, 0, platInT) + lerp4(0, 42, 1 - copyRelease)).toFixed(1)}px, 0)`,
            }}
          >
            <div
              style={{
                fontSize: 50,
                fontWeight: 600,
                letterSpacing: '0.24em',
                textTransform: 'uppercase',
                color: '#9CBDF5',
              }}
            >
              Available on
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 168 }}>
              {[
                { label: 'Web', icon: <VectorWebLarge /> },
                { label: 'Android', icon: <VectorAndroidLarge /> },
                { label: 'iOS', icon: <VectorAppleLarge /> },
              ].map((p) => (
                <div
                  key={p.label}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 30,
                    color: '#FFFFFF',
                  }}
                >
                  <span style={{ color: CR.cobaltBright, display: 'inline-flex', alignItems: 'center' }}>
                    {p.icon}
                  </span>
                  <span style={{ fontSize: 66, fontWeight: 600, letterSpacing: '-0.015em' }}>{p.label}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Restored Official eFlow Logo Circle Loop (exact transform origin -> continuous into Scene 1 f0!) */}
      {inCircleLoop && <OfficialEFlowCirclePortal k={frame - CIRCLE_LOOP_START_FRAME} />}
    </AbsoluteFill>
  );
};
