import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { CR } from '../v30sRefined/timeline';
import { EASE_V4, lerp4, prog4 } from '../v4/PageCam4K';
import { KineticHeading } from '../v30sRefined/uiPrimitives';
import { EFLOW_PATHS } from '../v30sRefined/BrandLoopGeometry';
import { AtmosphericStage } from '../v30sFinal/AtmosphericStage';
import { CIRCLE_LOOP_START_FRAME, OfficialEFlowCirclePortal } from '../v30sMaster/BrandCircleLoop';
import { BP } from './timelinePolish';
import { quadMatrix3d } from './homography';
import { MyWorkMobileLive, OrmocMainTableLive } from './LivingDeviceScreens';

// Exact precomputed 4-point CSS matrix3d mapping 1600x1000 live MacBook UI
// onto plinth-macbook-maintable.png (3136x2091 rendered at 2520x1680 px).
// Source quad measured in 3136x2091: TL(1217,223), TR(2678,303), BL(1086,1165), BR(2547,1362)
const MB_RENDER_W = 2520;
const MB_RENDER_H = (2520 * 2091) / 3136; // 1680.268 px
const MB_SCALE = MB_RENDER_W / 3136;

const MACBOOK_SCREEN_MATRIX = quadMatrix3d(
  1600,
  1000,
  { x: 1217 * MB_SCALE, y: 223 * MB_SCALE },
  { x: 2678 * MB_SCALE, y: 303 * MB_SCALE },
  { x: 1086 * MB_SCALE, y: 1165 * MB_SCALE },
  { x: 2547 * MB_SCALE, y: 1362 * MB_SCALE },
);

// Exact Plinth iPhone 18 Pro inner screen placement (plinth-mobile-home.png: 2091x3136 rendered at 940x1410 px)
// Inner screen measured: x = 489..1601 (w=1112), y = 318..2710 (h=2392)
const PH_RENDER_W = 940;
const PH_RENDER_H = (940 * 3136) / 2091; // 1409.775 px
const PH_SCALE = PH_RENDER_W / 2091;
const PH_SCREEN_LEFT = 489 * PH_SCALE;
const PH_SCREEN_TOP = 318 * PH_SCALE;
const PH_SCREEN_W = 1112 * PH_SCALE; // ~499.89 px
const PH_SCREEN_H = 2392 * PH_SCALE; // ~1075.31 px
const PH_CONTENT_SCALE = PH_SCREEN_W / 390; // ~1.2818x crisp scaling

/* -------------------------------------------------------------------------- */
/*  SCENE 8 (00:22.1–00:26.05, f1326–f1584): Apple-Style Living Device Reveal */
/*  - Smooth spatial entrance from receding Scene 7 work plan (NO slash/wipe!)*/
/*  - Living MacBook Pro: Ormoc MSME Trade Fair Main Table with live scroll,  */
/*    active row focus, status emphasis & Evaluation group expansion          */
/*  - Living iPhone: Genuine eFlow Mobile "My Work" (references/mobile,       */
/*    Host Grotesk) with gentle scroll & synced task highlight                */
/*  - Restrained camera orbit, parallax, grounded studio shadows              */
/*  - Calm exit: headline gone by f1534 -> subtle pullback -> devices fade    */
/*    by f1584 as light studio stage gradually transitions to midnight navy!  */
/* -------------------------------------------------------------------------- */

export const Scene8DevicesPolish: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < BP.s8Start - 18 || frame > BP.s8DevicesGone + 6) return null;

  // Smooth calm spatial reveal over receding Scene 7 (ZERO diagonal wipe or slash!)
  const enterT = prog4(frame, BP.s8Start - 12, BP.s8Start + 26, EASE_V4.cam);

  // Headline exits completely BEFORE devices pull back and well BEFORE Scene 9 logo!
  const headlineExitT = prog4(frame, BP.s8HeadlineExitStart, BP.s8HeadlineGone, EASE_V4.cam);

  // Calm pullback + smooth dissolve out into Scene 9 midnight environment
  const pullbackT = prog4(frame, BP.s8DevicesFadeStart - 6, BP.s8DevicesGone, EASE_V4.cam);
  const devicesFadeOut = prog4(frame, BP.s8DevicesFadeStart + 4, BP.s8DevicesGone, EASE_V4.cam);

  const mbInT = prog4(frame, BP.s8Start - 6, BP.s8Start + 58, EASE_V4.cam);
  const phInT = prog4(frame, BP.s8PhoneEnter - 12, BP.s8PhoneEnter + 52, EASE_V4.cam);
  const orbitT = prog4(frame, BP.s8Start, BP.s8DevicesGone, EASE_V4.linear);

  // Restrained, Apple-style continuous camera orbit + gentle final pullback
  const stageOrbitYaw = lerp4(-3.4, 2.8, orbitT);
  const stageOrbitPitch = lerp4(2.0, 0.3, orbitT);
  const stageScale = lerp4(0.95, 1.015, orbitT) * lerp4(1.0, 0.905, pullbackT);
  const stageY = lerp4(0, 28, pullbackT);

  // Depth-aware parallax between mid-ground MacBook and foreground iPhone
  const mbX = lerp4(-540, -405, mbInT) + lerp4(28, -32, orbitT);
  const mbY = lerp4(320, 178, mbInT);
  const mbRotY = lerp4(4.2, 0.8, mbInT);

  const phX = lerp4(1460, 1175, phInT) + lerp4(48, -46, orbitT);
  const phY = lerp4(460, 224, phInT) + Math.sin(orbitT * Math.PI) * -10;
  const phRotY = lerp4(-11.5, -5.8, phInT);
  const shadowShiftX = lerp4(24, -24, orbitT);

  const deviceOpacity = enterT * (1 - devicesFadeOut);

  return (
    <AbsoluteFill style={{ opacity: enterT, overflow: 'hidden' }}>
      {/* Light Studio-Horizon Product Environment (cross-dissolved under Scene 9's midnight layer) */}
      <AtmosphericStage variant="studio-horizon" />

      {/* Headline: "Your work. Wherever you go." — 100% gone by f1534! */}
      {headlineExitT < 0.999 && (
        <div
          style={{
            position: 'absolute',
            top: 108,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'baseline',
            gap: 44,
            zIndex: 20,
            opacity: 1 - headlineExitT,
            transform: `translate3d(0, ${lerp4(0, -24, headlineExitT).toFixed(1)}px, 0)`,
          }}
        >
          <KineticHeading
            words={[
              { text: 'Your', color: CR.text },
              { text: 'work.', color: CR.text },
            ]}
            frame={frame}
            startFrame={BP.s8Start + 10}
            fontSize={150}
            duration={24}
          />
          <KineticHeading
            words={[
              { text: 'Wherever', color: CR.cobalt },
              { text: 'you', color: CR.cobalt },
              { text: 'go.', color: CR.cobalt },
            ]}
            frame={frame}
            startFrame={BP.s8PhoneEnter}
            fontSize={150}
            duration={24}
          />
        </div>
      )}

      {/* Living 3D Spatial Device Stage */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          perspective: '3800px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: deviceOpacity,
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
            transform: `translate3d(0, ${stageY.toFixed(1)}px, 0) scale(${stageScale.toFixed(
              4,
            )}) rotateY(${stageOrbitYaw.toFixed(2)}deg) rotateX(${stageOrbitPitch.toFixed(2)}deg)`,
          }}
        >
          {/* Grounded Studio Contact Shadows */}
          <div
            style={{
              position: 'absolute',
              width: 1980,
              height: 170,
              borderRadius: '50%',
              background: 'radial-gradient(closest-side, rgba(10, 18, 46, 0.22) 0%, rgba(10, 18, 46, 0) 100%)',
              filter: 'blur(26px)',
              transform: `translate3d(${(mbX + shadowShiftX).toFixed(1)}px, 796px, -40px)`,
            }}
          />
          <div
            style={{
              position: 'absolute',
              width: 660,
              height: 108,
              borderRadius: '50%',
              background: 'radial-gradient(closest-side, rgba(10, 18, 46, 0.24) 0%, rgba(10, 18, 46, 0) 100%)',
              filter: 'blur(22px)',
              opacity: prog4(frame, BP.s8PhoneEnter - 6, BP.s8PhoneEnter + 20, EASE_V4.linear),
              transform: `translate3d(${(phX + shadowShiftX * 1.2).toFixed(1)}px, 845px, 120px)`,
            }}
          />

          {/* MACBOOK PRO + LIVE MATRIX3D-MAPPED MAIN TASK TABLE UI */}
          <div
            style={{
              position: 'absolute',
              width: MB_RENDER_W,
              height: MB_RENDER_H,
              transform: `translate3d(${mbX.toFixed(1)}px, ${mbY.toFixed(1)}px, 0px) rotateY(${mbRotY.toFixed(2)}deg)`,
              filter: `drop-shadow(${shadowShiftX.toFixed(1)}px 46px 76px rgba(10, 16, 40, 0.16))`,
            }}
          >
            {/* Genuine Plinth Silver MacBook Pro Hardware Shell */}
            <Img
              src={staticFile('v30s/devices/plinth-macbook-maintable.png')}
              style={{ width: MB_RENDER_W, height: MB_RENDER_H, display: 'block' }}
            />
            {/* Exact Projective Homography Overlay: Living Ormoc MSME Trade Fair Main Table */}
            <div
              style={{
                position: 'absolute',
                left: 0,
                top: 0,
                width: 1600,
                height: 1000,
                transformOrigin: '0 0',
                transform: MACBOOK_SCREEN_MATRIX,
                overflow: 'hidden',
                borderRadius: 6,
              }}
            >
              <OrmocMainTableLive frame={frame} />
            </div>
          </div>

          {/* IPHONE + LIVE GENUINE eFlow MOBILE "MY WORK" SCREEN */}
          <div
            style={{
              position: 'absolute',
              width: PH_RENDER_W,
              height: PH_RENDER_H,
              transform: `translate3d(${phX.toFixed(1)}px, ${phY.toFixed(1)}px, 180px) rotateY(${phRotY.toFixed(2)}deg)`,
              opacity: prog4(frame, BP.s8PhoneEnter - 10, BP.s8PhoneEnter + 18, EASE_V4.appleOut),
              filter: `drop-shadow(${(shadowShiftX * 1.3).toFixed(1)}px 52px 84px rgba(10, 16, 40, 0.22))`,
            }}
          >
            {/* Genuine Plinth iPhone Hardware Bezel */}
            <Img
              src={staticFile('v30s/devices/plinth-mobile-home.png')}
              style={{ width: PH_RENDER_W, height: PH_RENDER_H, display: 'block' }}
            />
            {/* Exact Inner Display Viewport: Genuine Living Mobile "My Work" Screen */}
            <div
              style={{
                position: 'absolute',
                left: PH_SCREEN_LEFT,
                top: PH_SCREEN_TOP,
                width: PH_SCREEN_W,
                height: PH_SCREEN_H,
                borderRadius: 56,
                overflow: 'hidden',
                backgroundColor: '#F5F7FC',
              }}
            >
              <div
                style={{
                  width: 390,
                  height: 838,
                  transformOrigin: '0 0',
                  transform: `scale(${PH_CONTENT_SCALE.toFixed(5)})`,
                }}
              >
                <MyWorkMobileLive frame={frame} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*  SCENE 9 (f1536–f1799): Calm Midnight Cross-Dissolve + Preserved Outro     */
/*  - NO diagonal slash! NO fast wipe! NO flash!                              */
/*  - Environment lighting gradually transitions from light stage -> #091026  */
/*    midnight navy (f1536 -> f1588) while devices recede and dissolve        */
/*  - Official eFlow wordmark reveals ONLY at f1592 — after headline (f1534)  */
/*    and devices (f1584) are 100% gone!                                      */
/*  - Preserves "Getting things done", Available on Web · Android · iOS, and  */
/*    the EXACT official eFlow "o" circle loop (f1736 -> f1799 -> f0000)!     */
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

export const Scene9OutroPolish: React.FC<{
  frame: number;
  includePlatformLine?: boolean;
}> = ({ frame, includePlatformLine = true }) => {
  if (frame < BP.s9BgStart) return null;

  // Gradual, restrained lighting transition from Scene 8 light stage -> #091026 midnight navy (0.87s)
  const bgDissolveT = prog4(frame, BP.s9BgStart, BP.s8DevicesGone + 4, EASE_V4.cam);

  // Wordmark reveals ONLY starting at f1592 — 8 frames AFTER devices & 58 frames AFTER headline are gone!
  const logoReady = frame >= BP.s9LogoStart;
  const eT = prog4(frame, BP.s9LogoStart, BP.s9LogoStart + 26, EASE_V4.appleOut);
  const fT = prog4(frame, BP.s9LogoStart + 4, BP.s9LogoStart + 30, EASE_V4.appleOut);
  const lT = prog4(frame, BP.s9LogoStart + 8, BP.s9LogoStart + 34, EASE_V4.appleOut);
  const oT = prog4(frame, BP.s9LogoStart + 10, BP.s9LogoStart + 36, EASE_V4.appleOut);
  const wT = prog4(frame, BP.s9LogoStart + 14, BP.s9LogoStart + 38, EASE_V4.appleOut);
  const platInT = prog4(frame, BP.s9Platforms, BP.s9Platforms + 26, EASE_V4.appleOut);

  // Preserved Official eFlow Logo Circle Loop (IDENTICAL to Master: f1736 -> f1799 -> Scene 1 f0!)
  const inCircleLoop = frame >= CIRCLE_LOOP_START_FRAME;
  const copyRelease = 1 - prog4(frame, CIRCLE_LOOP_START_FRAME, CIRCLE_LOOP_START_FRAME + 22, EASE_V4.appleOut);
  const lettersRelease = 1 - prog4(frame, CIRCLE_LOOP_START_FRAME + 4, CIRCLE_LOOP_START_FRAME + 26, EASE_V4.appleOut);
  const lettersExpand = lerp4(1.0, 1.38, 1 - lettersRelease);

  const wmW = 980;
  const wmH = (wmW * 88.6632) / 328;

  return (
    <AbsoluteFill style={{ overflow: 'hidden', pointerEvents: 'none' }}>
      {/* Gradual Ambient Cross-Dissolve into Midnight Navy Environment */}
      <AbsoluteFill style={{ opacity: bgDissolveT }}>
        <AtmosphericStage variant="midnight" />
      </AbsoluteFill>

      {logoReady && (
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
              <g transform={`translate(0, ${lerp4(24, 0, eT).toFixed(2)})`} opacity={eT}>
                <path d={EFLOW_PATHS.e} fill="#FFFFFF" />
              </g>
              <g transform={`translate(0, ${lerp4(24, 0, fT).toFixed(2)})`} opacity={fT}>
                <path d={EFLOW_PATHS.F} fill="#FFFFFF" />
              </g>
              <g transform={`translate(0, ${lerp4(24, 0, lT).toFixed(2)})`} opacity={lT}>
                <path d={EFLOW_PATHS.l} fill="#FFFFFF" />
              </g>
              {!inCircleLoop && (
                <g transform={`rotate(${lerp4(-30, 0, oT).toFixed(2)} 197 46.2)`} opacity={oT}>
                  <path d={EFLOW_PATHS.oBlue} fill={CR.cobaltBright} />
                  <path d={EFLOW_PATHS.oWhite} fill="#FFFFFF" />
                </g>
              )}
              <g transform={`translate(0, ${lerp4(24, 0, wT).toFixed(2)})`} opacity={wT}>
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
              startFrame={BP.s9Tagline}
              fontSize={144}
              align="center"
              stagger={4}
              duration={26}
              trackStart={0.05}
              trackEnd={-0.032}
            />
          </div>

          {/* Available on Web · Android · iOS */}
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
                transform: `translate3d(0, ${(lerp4(32, 0, platInT) + lerp4(0, 42, 1 - copyRelease)).toFixed(1)}px, 0)`,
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
      )}

      {/* Preserved Official eFlow Logo Circle Loop (exact geometry & timing: f1736 -> f1799 -> f0!) */}
      {inCircleLoop && <OfficialEFlowCirclePortal k={frame - CIRCLE_LOOP_START_FRAME} />}
    </AbsoluteFill>
  );
};
