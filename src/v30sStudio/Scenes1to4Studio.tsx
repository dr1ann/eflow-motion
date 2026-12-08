import React from 'react';
import { AbsoluteFill } from 'remotion';
import { CR, GRIDR } from '../v30sRefined/timeline';
import { REFINED_STAFF } from '../v30sRefined/data';
import { EASE_V4, PageCam4K, lerp4, prog4, quadBezier4 } from '../v4/PageCam4K';
import {
  KineticHeading,
  RefinedCursor,
  VibeAvatarGroup,
  VibePortrait,
  VibeStatusCell,
} from '../v30sRefined/uiPrimitives';
import { OfficialEFlowCirclePortal } from '../v30sMaster/BrandCircleLoop';
import { BP } from '../v30sPolish/timelinePolish';
import { AtmosphericStageStudio } from './AtmosphericStageStudio';

function lerpColor(hexA: string, hexB: string, t: number): string {
  const c = Math.max(0, Math.min(1, t));
  const a = parseInt(hexA.slice(1), 16);
  const b = parseInt(hexB.slice(1), 16);
  const r = Math.round(((a >> 16) & 255) + (((b >> 16) & 255) - ((a >> 16) & 255)) * c);
  const g = Math.round(((a >> 8) & 255) + (((b >> 8) & 255) - ((a >> 8) & 255)) * c);
  const bl = Math.round((a & 255) + ((b & 255) - (a & 255)) * c);
  return `rgb(${r}, ${g}, ${bl})`;
}

/* -------------------------------------------------------------------------- */
/*  SCENE 1 (00:00.0–00:03.6, f0–f215): "What if complexity... became clarity?"*/
/*  Preserves approved calm opening: spatially stable "What if", gradual dark */
/*  -> daylight ambient transform synced to v2 piano chord (~f111), and exact */
/*  official eFlow circle portal handoff from Scene 9.                        */
/* -------------------------------------------------------------------------- */

export const Scene1IntroStudio: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame > BP.s2Start + 28) return null;

  const circleK = 64 + frame;
  const whatIfIn = prog4(frame, 14, 48, EASE_V4.appleOut);
  const complexIn = prog4(frame, 24, 58, EASE_V4.appleOut);

  const lightShiftT = prog4(frame, BP.s1TransformStart, BP.s1TransformEnd, EASE_V4.cam);
  const whatIfHoldOut = prog4(frame, BP.s1TransformStart + 8, BP.s1TransformEnd, EASE_V4.cam);
  const complexOutT = prog4(frame, BP.s1TransformStart - 4, BP.s1TransformStart + 26, EASE_V4.cam);
  const clarityInT = prog4(frame, BP.s1TransformStart + 14, BP.s1TransformEnd + 6, EASE_V4.appleOut);
  const ruleT = prog4(frame, BP.s1TransformEnd - 8, BP.s1TransformEnd + 24, EASE_V4.appleOut);

  const breatheScale = lerp4(0.985, 1.015, prog4(frame, 12, BP.s2Start, EASE_V4.linear));
  const exitToS2 = prog4(frame, BP.s2Start - 12, BP.s2Start + 16, EASE_V4.cam);

  const whatIfColor = lerpColor('#E8EFFD', '#505C77', lightShiftT);
  const whatIfOpacity = whatIfIn * 0.94 * (1 - whatIfHoldOut);

  return (
    <AbsoluteFill style={{ backgroundColor: '#091026', overflow: 'hidden' }}>
      <AtmosphericStageStudio variant="midnight" />
      <AbsoluteFill style={{ opacity: lightShiftT }}>
        <AtmosphericStageStudio variant="clarity" />
      </AbsoluteFill>

      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `scale(${(breatheScale * lerp4(1.0, 0.975, exitToS2)).toFixed(4)})`,
          opacity: 1 - exitToS2,
        }}
      >
        <div
          style={{
            height: 150,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 18,
            opacity: whatIfOpacity,
          }}
        >
          <span
            style={{
              fontSize: 146,
              fontWeight: 500,
              color: whatIfColor,
              letterSpacing: `${lerp4(0.032, -0.018, whatIfIn).toFixed(4)}em`,
              lineHeight: 1.0,
            }}
          >
            What if
          </span>
        </div>

        <div
          style={{
            position: 'relative',
            width: 2800,
            height: 290,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {complexOutT < 0.995 && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                opacity: complexIn * (1 - complexOutT),
                transform: `translate3d(0, ${lerp4(0, -28, complexOutT).toFixed(1)}px, 0) scale(${lerp4(
                  0.985,
                  1.0,
                  complexIn,
                ).toFixed(4)})`,
                filter: complexOutT > 0.05 ? `blur(${(complexOutT * 6).toFixed(2)}px)` : undefined,
              }}
            >
              <span
                style={{
                  fontSize: 234,
                  fontWeight: 700,
                  color: lerpColor(CR.cobaltBright, '#5E7296', complexOutT),
                  letterSpacing: `${(lerp4(0.035, -0.028, complexIn) + lerp4(0, 0.015, complexOutT)).toFixed(4)}em`,
                  lineHeight: 1.0,
                }}
              >
                complexity...
              </span>
            </div>
          )}

          {clarityInT > 0.005 && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 54,
                opacity: clarityInT,
                transform: `translate3d(0, ${lerp4(26, 0, clarityInT).toFixed(1)}px, 0)`,
                filter: clarityInT < 0.92 ? `blur(${((1 - clarityInT) * 5).toFixed(2)}px)` : undefined,
              }}
            >
              <span
                style={{
                  fontSize: 232,
                  fontWeight: 700,
                  color: CR.text,
                  letterSpacing: `${lerp4(0.015, -0.036, clarityInT).toFixed(4)}em`,
                  lineHeight: 1.0,
                }}
              >
                became
              </span>
              <span style={{ position: 'relative', display: 'inline-block' }}>
                <span
                  style={{
                    fontSize: 232,
                    fontWeight: 700,
                    color: CR.cobalt,
                    letterSpacing: `${lerp4(0.025, -0.036, clarityInT).toFixed(4)}em`,
                    lineHeight: 1.0,
                  }}
                >
                  clarity?
                </span>
                <div
                  style={{
                    position: 'absolute',
                    left: 6,
                    right: 24,
                    bottom: -24,
                    height: 10,
                    borderRadius: 99,
                    background: `linear-gradient(90deg, ${CR.navy} 0%, ${CR.cobalt} 100%)`,
                    transformOrigin: 'left center',
                    transform: `scaleX(${ruleT.toFixed(4)})`,
                  }}
                />
              </span>
            </div>
          )}
        </div>
      </div>

      {frame <= 32 && <OfficialEFlowCirclePortal k={circleK} />}
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*  SCENE 2 (00:03.6–00:06.1, f216–f365): "Every plan." — LOWER-LEFT FOREGROUND*/
/*  - Repositioned from top to lower-left foreground with generous margins    */
/*  - Integrated naturally into the angled eFlow workspace + soft foreground  */
/*    depth of field (zero slide-header feel, zero obstruction of tasks!)     */
/*  - Preserves exact angled Ormoc MSME Trade Fair Vibe table & camera move   */
/* -------------------------------------------------------------------------- */

export const Scene2AngledPlanStudio: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < BP.s2Start - 16 || frame > BP.s3Start + 26) return null;

  const enterT = prog4(frame, BP.s2Start - 12, BP.s2Start + 18, EASE_V4.cam);
  const exitT = prog4(frame, BP.s3Start - 10, BP.s3Start + 16, EASE_V4.cam);
  const headInT = prog4(frame, BP.s2Start + 6, BP.s2Start + 36, EASE_V4.appleOut);
  const headParallaxX = lerp4(-18, 12, prog4(frame, BP.s2Start, BP.s3Start, EASE_V4.linear));

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#EDF2FB',
        opacity: enterT * (1 - exitT),
        overflow: 'hidden',
      }}
    >
      {/* Preserved Angled 3D PageCam4K on Authentic 3200x2000 Ormoc MSME Trade Fair Vibe Main Table */}
      {/* Camera tracks cleanly across Event Planning & Event Implementation while lower-left breathes */}
      <PageCam4K
        src="v30s/screens/ormoc-main-table-vibe.png"
        pageW={1600}
        pageH={1000}
        frame={frame}
        background="#EDF2FB"
        dof={{ band: 'top', heightPx: 340, strength: 4.8 }}
        keys={[
          { frame: BP.s2Start - 12, cx: 700, cy: 525, zoom: 2.52, rotX: 18, rotY: -14, rotZ: -2.2, persp: 2400 },
          { frame: BP.s2ChordSettle, cx: 810, cy: 562, zoom: 2.68, rotX: 14.5, rotY: -10.5, rotZ: -1.5, persp: 2400 },
          { frame: BP.s3Start + 16, cx: 875, cy: 585, zoom: 2.76, rotX: 12.5, rotY: -8.5, rotZ: -1.0, persp: 2400 },
        ]}
      />

      {/* Soft Upper-Right Studio Skylight + Diffused Lower-Left Foreground DOF Cushion */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(62% 46% at 88% 12%, rgba(255, 255, 255, 0.28) 0%, rgba(255, 255, 255, 0) 70%), radial-gradient(52% 38% at 14% 94%, rgba(235, 241, 251, 0.96) 0%, rgba(235, 241, 251, 0.86) 44%, rgba(235, 241, 251, 0) 100%), linear-gradient(0deg, rgba(235, 241, 251, 0.92) 0%, rgba(235, 241, 251, 0.56) 13%, rgba(235, 241, 251, 0) 27%)',
          pointerEvents: 'none',
        }}
      />

      {/* Lower-Left Foreground Headline: "Every plan." — Integrated with soft foreground parallax & depth */}
      <div
        style={{
          position: 'absolute',
          bottom: 120,
          left: GRIDR.marginX,
          zIndex: 12,
          opacity: headInT,
          transform: `translate3d(${headParallaxX.toFixed(1)}px, ${lerp4(28, 0, headInT).toFixed(1)}px, 0)`,
        }}
      >
        <KineticHeading
          words={[
            { text: 'Every', color: CR.text },
            { text: 'plan.', color: CR.cobalt },
          ]}
          frame={frame}
          startFrame={BP.s2Start + 6}
          fontSize={174}
          align="left"
          stagger={4}
          duration={28}
        />
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*  SCENE 3 (00:06.1–00:08.8, f366–f527): "Every task."                       */
/*  Preserves centered Vibe table composition while interconnecting parent    */
/*  row emphasis, chevron, unfolding subtask, avatar groups & status states.  */
/* -------------------------------------------------------------------------- */

export const Scene3EveryTaskStudio: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < BP.s3Start - 14 || frame > BP.s4Start + 24) return null;

  const enterT = prog4(frame, BP.s3Start - 10, BP.s3Start + 16, EASE_V4.cam);
  const exitT = prog4(frame, BP.s4Start - 10, BP.s4Start + 16, EASE_V4.cam);

  const parentAvT = prog4(frame, BP.s3Start + 10, BP.s3Start + 34, EASE_V4.appleOut);
  const subOpenT = prog4(frame, BP.s3Start + 28, BP.s3Start + 62, EASE_V4.cam);
  const subAvT = prog4(frame, BP.s3Start + 42, BP.s3Start + 66, EASE_V4.appleOut);
  const step1T = prog4(frame, BP.s3Start + 60, BP.s3Start + 78, EASE_V4.appleOut);
  const step2T = prog4(frame, BP.s3StatusShift, BP.s3StatusShift + 22, EASE_V4.appleOut);

  // Subtle camera settle + gentle macro drift toward unfolding subtask
  const straightenT = prog4(frame, BP.s3Start, BP.s3SubtaskOpen + 34, EASE_V4.cam);
  const camYaw = lerp4(3.8, 0, straightenT);
  const camPitch = lerp4(1.8, 0, straightenT);
  const camScale = lerp4(0.975, 1.008, straightenT) * lerp4(1.0, 0.985, exitT);
  const focusShiftY = lerp4(24, -8, subOpenT);

  const subStatus: 'To Do' | 'In Progress' | 'Completed' =
    frame >= BP.s3StatusShift ? 'Completed' : frame >= BP.s3Start + 60 ? 'In Progress' : 'To Do';
  const statusPop =
    frame >= BP.s3StatusShift
      ? lerp4(0.94, 1.0, step2T)
      : frame >= BP.s3Start + 60
        ? lerp4(0.95, 1.0, step1T)
        : 1;

  // Interconnected emphasis: parent row softly highlights when subtask completes!
  const parentPulseT = prog4(frame, BP.s3StatusShift, BP.s3StatusShift + 26, EASE_V4.appleOut);

  return (
    <AbsoluteFill
      style={{
        opacity: enterT * (1 - exitT),
        overflow: 'hidden',
        perspective: '2800px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <AtmosphericStageStudio variant="cobalt-wash" />

      <div
        style={{
          position: 'relative',
          zIndex: 2,
          width: GRIDR.contentW,
          display: 'flex',
          flexDirection: 'column',
          gap: 72,
          transform: `translate3d(${lerp4(0, -48, exitT).toFixed(1)}px, ${(lerp4(24, 0, enterT) + focusShiftY).toFixed(
            1,
          )}px, 0) scale(${camScale.toFixed(4)}) rotateY(${camYaw.toFixed(2)}deg) rotateX(${camPitch.toFixed(2)}deg)`,
          transformStyle: 'preserve-3d',
        }}
      >
        <KineticHeading
          words={[
            { text: 'Every', color: CR.text },
            { text: 'task.', color: CR.cobalt },
          ]}
          frame={frame}
          startFrame={BP.s3Start + 2}
          fontSize={196}
          align="left"
          stagger={4}
          duration={26}
        />

        <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 22, paddingLeft: 10 }}>
            <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke={CR.groupBlue} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="m6 9 6 6 6-6" />
            </svg>
            <span style={{ fontSize: 66, fontWeight: 700, color: CR.groupBlue, letterSpacing: '-0.02em' }}>
              Event Planning
            </span>
          </div>

          <div
            className="v30-elev-hero"
            style={{
              backgroundColor: CR.surface,
              borderRadius: 26,
              border: `2.5px solid ${CR.border}`,
              borderLeft: `18px solid ${CR.groupBlue}`,
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 780px 480px',
                alignItems: 'stretch',
                height: 106,
                backgroundColor: '#F8FAFE',
                borderBottom: `2.5px solid ${CR.border}`,
                fontSize: 44,
                fontWeight: 600,
                color: CR.textSec,
              }}
            >
              <div style={{ padding: '0 64px', borderRight: `2px solid ${CR.borderSoft}`, display: 'flex', alignItems: 'center' }}>
                Task
              </div>
              <div style={{ borderRight: `2px solid ${CR.borderSoft}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                People
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                Status
              </div>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 780px 480px',
                alignItems: 'stretch',
                minHeight: 196,
                borderBottom: `2.5px solid ${CR.borderSoft}`,
                backgroundColor:
                  parentPulseT > 0.02
                    ? `rgba(235, 245, 255, ${(Math.sin(parentPulseT * Math.PI) * 0.65).toFixed(3)})`
                    : '#FFFFFF',
              }}
            >
              <div style={{ padding: '44px 64px', borderRight: `2px solid ${CR.borderSoft}`, display: 'flex', alignItems: 'center', gap: 30 }}>
                <div
                  style={{
                    width: 60,
                    height: 60,
                    borderRadius: 12,
                    backgroundColor: subOpenT > 0.2 ? '#E8F1FF' : CR.subtle,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transform: `rotate(${lerp4(0, 90, subOpenT).toFixed(1)}deg)`,
                  }}
                >
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke={subOpenT > 0.2 ? CR.cobalt : CR.textSec} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </div>
                <span style={{ fontSize: 66, fontWeight: 700, color: CR.text, letterSpacing: '-0.02em' }}>
                  Finalize event requirements
                </span>
              </div>

              <div
                style={{
                  borderRight: `2px solid ${CR.borderSoft}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  opacity: parentAvT,
                  transform: `translate3d(${lerp4(-22, 0, parentAvT).toFixed(1)}px, 0, 0) scale(${lerp4(
                    0.95,
                    1.0,
                    parentAvT,
                  ).toFixed(3)})`,
                }}
              >
                <VibeAvatarGroup
                  members={['maria', 'daniel', 'elena']}
                  size={86}
                  overlap={24}
                  showLeadName
                  fontSize={46}
                  roleSuffix
                />
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <VibeStatusCell status="In Progress" height={86} fontSize={44} width={330} />
              </div>
            </div>

            <div
              style={{
                maxHeight: `${lerp4(0, 390, subOpenT).toFixed(1)}px`,
                opacity: subOpenT,
                overflow: 'hidden',
                backgroundColor: CR.subtle,
                padding: subOpenT > 0.05 ? '42px 64px 48px 132px' : 0,
              }}
            >
              <div
                style={{
                  backgroundColor: CR.surface,
                  borderRadius: 18,
                  border: `2px solid ${frame >= BP.s3StatusShift ? '#9EDAC4' : CR.border}`,
                  borderLeft: `12px solid ${frame >= BP.s3StatusShift ? CR.statusComplete : CR.groupBlue}`,
                  overflow: 'hidden',
                  transform: `translate3d(0, ${lerp4(-20, 0, subOpenT).toFixed(1)}px, 0)`,
                }}
              >
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 720px 440px',
                    alignItems: 'stretch',
                    height: 82,
                    backgroundColor: '#FAFBFD',
                    borderBottom: `2px solid ${CR.borderSoft}`,
                    fontSize: 38,
                    fontWeight: 600,
                    color: CR.textMuted,
                  }}
                >
                  <div style={{ padding: '0 48px', borderRight: `2px solid ${CR.borderSoft}`, display: 'flex', alignItems: 'center' }}>
                    Subtask
                  </div>
                  <div style={{ borderRight: `2px solid ${CR.borderSoft}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    People
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    Status
                  </div>
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 720px 440px',
                    alignItems: 'stretch',
                    minHeight: 158,
                  }}
                >
                  <div style={{ padding: '32px 48px', borderRight: `2px solid ${CR.borderSoft}`, display: 'flex', alignItems: 'center', gap: 22 }}>
                    <span style={{ fontSize: 54, color: frame >= BP.s3StatusShift ? CR.statusComplete : CR.groupBlue, fontWeight: 700 }}>
                      ↳
                    </span>
                    <span style={{ fontSize: 58, fontWeight: 600, color: CR.text }}>
                      Prepare venue checklist
                    </span>
                  </div>
                  <div
                    style={{
                      borderRight: `2px solid ${CR.borderSoft}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      opacity: subAvT,
                      transform: `translate3d(${lerp4(-18, 0, subAvT).toFixed(1)}px, 0, 0)`,
                    }}
                  >
                    <VibeAvatarGroup
                      members={['maria', 'marco']}
                      size={74}
                      overlap={20}
                      showLeadName
                      fontSize={44}
                    />
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      transform: `scale(${statusPop.toFixed(3)})`,
                    }}
                  >
                    <VibeStatusCell status={subStatus} height={78} fontSize={42} width={300} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*  SCENE 4 (00:08.8–00:11.6, f528–f695): "Every decision."                   */
/*  Preserves simplified 2-card staffing layout with refined avatar flight    */
/*  deceleration and synchronized assignment cell settling.                   */
/* -------------------------------------------------------------------------- */

export const Scene4EveryDecisionStudio: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < BP.s4Start - 14 || frame > BP.s5Start + 24) return null;

  const enterT = prog4(frame, BP.s4Start - 10, BP.s4Start + 16, EASE_V4.cam);
  const exitT = prog4(frame, BP.s5Start - 10, BP.s5Start + 16, EASE_V4.cam);

  const cardsT = prog4(frame, BP.s4CardsIn - 12, BP.s4CardsIn + 20, EASE_V4.appleOut);
  const selected = frame >= BP.s4SelectMaria;
  const selectPop = prog4(frame, BP.s4SelectMaria, BP.s4SelectMaria + 16, EASE_V4.appleOut);
  const assigned = frame >= BP.s4AssignClick;

  const curToCardT = prog4(frame, BP.s4CardsIn + 6, BP.s4SelectMaria - 4, EASE_V4.cam);
  const curToBtnT = prog4(frame, BP.s4SelectMaria + 6, BP.s4AssignClick - 4, EASE_V4.cam);
  const curFadeOut = 1 - prog4(frame, BP.s4AssignClick + 10, BP.s4AssignClick + 24, EASE_V4.linear);

  const [c1x, c1y] = quadBezier4([2480, 1180], [1820, 920], [1260, 880], curToCardT);
  const [c2x, c2y] = quadBezier4([1260, 880], [2360, 1120], [3324, 1472], curToBtnT);
  const curX = frame < BP.s4SelectMaria + 6 ? c1x : c2x;
  const curY = frame < BP.s4SelectMaria + 6 ? c1y : c2y;

  const clickPress =
    (prog4(frame, BP.s4SelectMaria - 4, BP.s4SelectMaria, EASE_V4.snapOut) -
      prog4(frame, BP.s4SelectMaria, BP.s4SelectMaria + 7, EASE_V4.appleOut)) +
    (prog4(frame, BP.s4AssignClick - 4, BP.s4AssignClick, EASE_V4.snapOut) -
      prog4(frame, BP.s4AssignClick, BP.s4AssignClick + 7, EASE_V4.appleOut));

  // Smooth decelerating Bezier arc into assignment cell (f632 -> f668, 0.60s)
  const flyT = prog4(frame, BP.s4AvatarFlight, BP.s4AvatarFlight + 36, EASE_V4.cam);
  const [avX, avY] = quadBezier4([296, 720], [1360, 980], [2274, 1428], flyT);
  const arcLift = Math.sin(flyT * Math.PI);
  const avSize = lerp4(168, 88, flyT) * (1 + arcLift * 0.07);
  const avShadowY = 10 + arcLift * 34;
  const avShadowBlur = 16 + arcLift * 42;
  const avatarInFlight = frame >= BP.s4AvatarFlight && flyT < 0.99;
  const avatarLanded = flyT >= 0.99;
  const avatarVacated = frame >= BP.s4AvatarFlight;
  const landSettleT = prog4(frame, BP.s4AvatarFlight + 32, BP.s4AvatarFlight + 48, EASE_V4.appleOut);

  const trackT = prog4(frame, BP.s4AvatarFlight - 4, BP.s4AvatarFlight + 42, EASE_V4.cam);
  const camX = lerp4(44, 0, enterT) + lerp4(0, -74, trackT);
  const camY = lerp4(0, -48, trackT);
  const camScale = lerp4(0.988, 1.0, enterT) * lerp4(1.0, 1.032, trackT) * lerp4(1.0, 0.985, exitT);
  const camYaw = lerp4(0.6, -2.0, trackT);

  const candidates = [REFINED_STAFF.maria, REFINED_STAFF.daniel];

  return (
    <AbsoluteFill
      style={{
        opacity: enterT * (1 - exitT),
        overflow: 'hidden',
        perspective: '2800px',
      }}
    >
      <AtmosphericStageStudio variant="warm-slate" />

      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `translate3d(${camX.toFixed(1)}px, ${camY.toFixed(1)}px, 0) scale(${camScale.toFixed(
            4,
          )}) rotateY(${camYaw.toFixed(2)}deg)`,
          transformOrigin: '60% 58%',
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: GRIDR.marginX,
            width: GRIDR.contentW,
            top: 320,
            display: 'flex',
            flexDirection: 'column',
            gap: 104,
          }}
        >
          <div style={{ height: 220, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
            <KineticHeading
              words={[
                { text: 'Every', color: CR.text },
                { text: 'decision.', color: CR.navy },
              ]}
              frame={frame}
              startFrame={BP.s4Start + 2}
              fontSize={192}
              align="left"
              stagger={4}
              duration={26}
            />
            <div style={{ fontSize: 48, fontWeight: 600, color: CR.textSec, marginBottom: 18 }}>
              Recommended lead · Coordinate exhibitor booths
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 76 }}>
            {candidates.map((person, idx) => {
              const isSelected = idx === 0 && selected;
              const cIn = prog4(frame, BP.s4CardsIn - 10 + idx * 8, BP.s4CardsIn + 18 + idx * 8, EASE_V4.appleOut);
              const showPortraitInCard = !(idx === 0 && avatarVacated);
              return (
                <div
                  key={person.id}
                  className="v30-elev-hero"
                  style={{
                    height: 600,
                    boxSizing: 'border-box',
                    backgroundColor: isSelected ? CR.selectedCard : CR.surface,
                    borderRadius: 34,
                    border: `${isSelected ? 4.5 : 2.5}px solid ${isSelected ? CR.cobalt : CR.border}`,
                    padding: '76px 76px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    opacity: cIn * (idx === 1 && selected ? 0.54 : idx === 0 && avatarVacated ? 0.88 : 1),
                    transform: `translate3d(0, ${lerp4(36, 0, cIn).toFixed(1)}px, 0) scale(${
                      isSelected && !avatarVacated ? lerp4(1.0, 1.012, selectPop).toFixed(4) : '1'
                    })`,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 42 }}>
                    {showPortraitInCard ? (
                      <VibePortrait
                        memberId={person.id}
                        size={168}
                        ringColor={isSelected ? CR.cobalt : '#FFFFFF'}
                        ringWidth={5}
                      />
                    ) : (
                      <div
                        style={{
                          width: 168,
                          height: 168,
                          borderRadius: 999,
                          border: `3.5px dashed rgba(0, 115, 234, 0.36)`,
                          backgroundColor: 'rgba(0, 115, 234, 0.06)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: CR.cobalt,
                          fontSize: 42,
                          fontWeight: 700,
                          flexShrink: 0,
                        }}
                      >
                        →
                      </div>
                    )}
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 66, fontWeight: 700, color: CR.text, letterSpacing: '-0.02em' }}>
                        {person.name}
                      </div>
                      <div style={{ fontSize: 48, fontWeight: 600, color: isSelected ? CR.navy : CR.textSec, marginTop: 8 }}>
                        {person.role}
                      </div>
                    </div>
                    <div
                      style={{
                        width: 58,
                        height: 58,
                        borderRadius: 999,
                        border: `4.5px solid ${isSelected ? CR.cobalt : '#B8C5DF'}`,
                        backgroundColor: '#FFFFFF',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      {isSelected && (
                        <div style={{ width: 30, height: 30, borderRadius: 999, backgroundColor: CR.cobalt }} />
                      )}
                    </div>
                  </div>

                  <div
                    style={{
                      fontSize: 52,
                      lineHeight: 1.4,
                      color: CR.text,
                      fontWeight: 500,
                      paddingTop: 36,
                      borderTop: `2px solid ${isSelected ? 'rgba(0, 115, 234, 0.22)' : CR.borderSoft}`,
                    }}
                  >
                    {person.reason}
                  </div>
                </div>
              );
            })}
          </div>

          <div
            className="v30-elev-soft"
            style={{
              height: 248,
              boxSizing: 'border-box',
              backgroundColor: CR.surface,
              borderRadius: 28,
              border: `2.5px solid ${CR.border}`,
              borderLeft: `16px solid ${CR.groupViolet}`,
              padding: '0 64px',
              display: 'grid',
              gridTemplateColumns: '1fr 820px 460px',
              alignItems: 'center',
              gap: 48,
              opacity: cardsT,
            }}
          >
            <div style={{ fontSize: 58, fontWeight: 700, color: CR.text }}>
              Coordinate exhibitor booths
            </div>

            <div
              style={{
                boxSizing: 'border-box',
                width: 820,
                height: 140,
                display: 'flex',
                alignItems: 'center',
                gap: 24,
                backgroundColor: avatarLanded ? '#EFF6FF' : CR.subtle,
                border: `2.5px ${avatarLanded ? 'solid' : 'dashed'} ${avatarLanded ? CR.cobalt : '#BAC6DF'}`,
                borderRadius: 18,
                padding: '0 40px',
                boxShadow:
                  avatarLanded && landSettleT > 0
                    ? `0 0 0 ${(Math.sin(landSettleT * Math.PI) * 8).toFixed(1)}px rgba(0, 115, 234, 0.14)`
                    : 'none',
              }}
            >
              {avatarLanded ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
                  <VibePortrait memberId="maria" size={88} ringColor={CR.cobalt} ringWidth={4} />
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      lineHeight: 1.15,
                      opacity: landSettleT,
                      transform: `translate3d(${lerp4(-12, 0, landSettleT).toFixed(1)}px, 0, 0)`,
                    }}
                  >
                    <span style={{ fontSize: 48, fontWeight: 700, color: CR.text }}>Maria Santos</span>
                    <span style={{ fontSize: 34, fontWeight: 600, color: CR.cobalt }}>Task lead</span>
                  </div>
                </div>
              ) : (
                <div style={{ display: 'flex', alignItems: 'center', gap: 26 }}>
                  <div
                    style={{
                      width: 88,
                      height: 88,
                      borderRadius: 999,
                      border: '3px dashed #9EB0CF',
                      backgroundColor: '#FFFFFF',
                      flexShrink: 0,
                    }}
                  />
                  <span style={{ fontSize: 44, fontWeight: 500, color: CR.textMuted }}>
                    Select task lead
                  </span>
                </div>
              )}
            </div>

            <div
              style={{
                width: 460,
                height: 120,
                borderRadius: 18,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: assigned ? '#E6EEFF' : selected ? CR.navy : '#CBD5E1',
                color: assigned ? CR.navy : '#FFFFFF',
                border: assigned ? `2.5px solid #B5CEFF` : 'none',
                fontSize: 46,
                fontWeight: 700,
                transform: `scale(${(1 - clickPress * 0.04).toFixed(4)})`,
                whiteSpace: 'nowrap',
              }}
            >
              {assigned ? 'Lead assigned' : 'Assign lead'}
            </div>
          </div>
        </div>

        {avatarInFlight && (
          <div
            style={{
              position: 'absolute',
              left: avX,
              top: avY,
              zIndex: 60,
              filter: `drop-shadow(0 ${avShadowY.toFixed(1)}px ${avShadowBlur.toFixed(1)}px rgba(0, 56, 168, 0.28))`,
            }}
          >
            <VibePortrait memberId="maria" size={avSize} ringColor={CR.cobalt} ringWidth={6} />
          </div>
        )}

        {curFadeOut > 0.01 && (
          <RefinedCursor
            x={curX}
            y={curY}
            scale={1 - clickPress * 0.14}
            opacity={curFadeOut * cardsT}
          />
        )}
      </div>
    </AbsoluteFill>
  );
};
