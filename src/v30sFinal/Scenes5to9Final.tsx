import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { BR, CR, GRIDR } from '../v30sRefined/timeline';
import { REFINED_PROJECT, type StaffId } from '../v30sRefined/data';
import { EASE_V4, lerp4, prog4, quadBezier4 } from '../v4/PageCam4K';
import {
  IntelligenceSparkle,
  KineticHeading,
  RefinedCursor,
  VibeAvatarGroup,
  VibePriorityCell,
  VibeStatusCell,
  typedSlice,
} from '../v30sRefined/uiPrimitives';
import { EFLOW_PATHS } from '../v30sRefined/BrandLoopGeometry';
import { AtmosphericStage, FlowRibbonLoopBridge } from './AtmosphericStage';

/* -------------------------------------------------------------------------- */
/*  SCENES 5 & 6 (00:12.0–00:16.5, f720–f989):                                */
/*  Soft Officely Blue Atmosphere · Expressive Kinetic "Meet eFlow." ->       */
/*  Coordinated 3D Tilt Entrance of eFlow Intelligence -> Magnetic PDF Drag   */
/* -------------------------------------------------------------------------- */

export const Scene5And6IntelligenceFinal: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < BR.s5Start - 16 || frame > BR.s7Start + 18) return null;

  // Expressive brand entrance (baseline slit mask + letter-tracking settle + subtle dolly)
  const brandInT = prog4(frame, BR.s5Start - 4, BR.s5Start + 28, EASE_V4.appleOut);
  const brandDolly = lerp4(0.91, 1.02, prog4(frame, BR.s5Start, BR.s5RiseStart, EASE_V4.cam));

  // Coordinated rise of "Meet eFlow." upward as eFlow Intelligence emerges with subtle 3D tilt-in (no basic fade!)
  const riseT = prog4(frame, BR.s5RiseStart, BR.s6Start, EASE_V4.cam);
  const titleY = lerp4(935, 218, riseT);
  const titleScale = lerp4(1.0, 0.76, riseT) * brandDolly;
  const uiInT = prog4(frame, BR.s5RiseStart + 6, BR.s6Start + 8, EASE_V4.appleOut);

  // Choreographed magnetic curved PDF drag into compact upload box
  const dragT = prog4(frame, BR.s6DragStart, BR.s6AttachHit, EASE_V4.cam);
  const [docX, docY] = quadBezier4([2880, 250], [2500, 690], [1510, 849], dragT);
  const docRot = lerp4(-10.5, 0, dragT);
  const docScale = lerp4(1.08, 0.98, dragT);
  const magneticPull = prog4(frame, BR.s6AttachHit - 20, BR.s6AttachHit, EASE_V4.appleOut);
  const attached = frame >= BR.s6AttachHit;
  const attachPop = prog4(frame, BR.s6AttachHit, BR.s6AttachHit + 18, EASE_V4.snapOut);

  const dragSpeedBell = Math.sin(dragT * Math.PI);
  const dragBlur = !attached && frame >= BR.s6DragStart ? dragSpeedBell * 2.4 : 0;

  const shadowY = lerp4(56, 14, dragT);
  const shadowBlur = lerp4(98, 26, dragT);
  const shadowAlpha = lerp4(0.24, 0.14, dragT);

  const camTrackX = lerp4(0, -56, Math.sin(dragT * Math.PI)) * (attached ? 0 : 1);
  const camTrackY = lerp4(0, 26, Math.sin(dragT * Math.PI)) * (attached ? 0 : 1);
  const camPullScale = lerp4(1.03, 1.0, riseT) * lerp4(1.0, 1.024, Math.sin(dragT * Math.PI) * (attached ? 0 : 1));

  const curToBtnT = prog4(frame, BR.s6AttachHit + 14, BR.s6GenerateClick - 6, EASE_V4.cam);
  const [curBtnX, curBtnY] = quadBezier4([1920, 960], [2360, 1080], [2690, 1218], curToBtnT);
  const curX = frame < BR.s6AttachHit + 14 ? docX + 410 : curBtnX;
  const curY = frame < BR.s6AttachHit + 14 ? docY + 104 : curBtnY;
  const curOpacity =
    prog4(frame, BR.s6DragStart - 8, BR.s6DragStart + 6, EASE_V4.linear) *
    (1 - prog4(frame, BR.s6GenerateClick + 10, BR.s6GenerateClick + 22, EASE_V4.linear));

  const clicked = frame >= BR.s6GenerateClick;
  const btnPress =
    prog4(frame, BR.s6GenerateClick - 4, BR.s6GenerateClick + 1, EASE_V4.snapOut) -
    prog4(frame, BR.s6GenerateClick + 1, BR.s6GenerateClick + 8, EASE_V4.appleOut);

  const handoffT = prog4(frame, BR.s7Start - 4, BR.s7Start + 10, EASE_V4.linear);

  return (
    <AbsoluteFill
      style={{
        opacity: prog4(frame, BR.s5Start - 10, BR.s5Start + 4, EASE_V4.linear) * (1 - handoffT),
        overflow: 'hidden',
        perspective: '2800px',
      }}
    >
      <AtmosphericStage variant="cobalt-wash" />

      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `translate3d(${camTrackX.toFixed(1)}px, ${camTrackY.toFixed(1)}px, 0) scale(${camPullScale.toFixed(4)})`,
        }}
      >
        {/* Expressive Kinetic "Meet [eFlow]." with Baseline Slit Masking */}
        <div
          style={{
            position: 'absolute',
            top: titleY,
            left: 0,
            right: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 48,
            transform: `scale(${titleScale.toFixed(4)})`,
            opacity: 1 - prog4(frame, BR.s7Start - 12, BR.s7Start + 4, EASE_V4.linear),
          }}
        >
          <span style={{ display: 'inline-block', overflow: 'hidden', paddingBottom: 18 }}>
            <span
              style={{
                display: 'inline-block',
                fontSize: 204,
                fontWeight: 700,
                letterSpacing: `${lerp4(0.05, -0.038, brandInT).toFixed(4)}em`,
                color: CR.text,
                lineHeight: 1,
                transform: `translate3d(0, ${lerp4(190, 0, brandInT).toFixed(1)}px, 0)`,
              }}
            >
              Meet
            </span>
          </span>
          <span style={{ display: 'inline-block', overflow: 'hidden', paddingBottom: 18 }}>
            <span
              style={{
                display: 'inline-block',
                transform: `translate3d(0, ${lerp4(190, 0, prog4(frame, BR.s5Start + 2, BR.s5Start + 32, EASE_V4.appleOut)).toFixed(1)}px, 0)`,
              }}
            >
              <Img
                src={staticFile('brand/eflow-navy.svg')}
                style={{ height: 176, width: 'auto', transform: 'translateY(8px)', display: 'block' }}
              />
            </span>
          </span>
          <span style={{ display: 'inline-block', overflow: 'hidden', paddingBottom: 18, marginLeft: -36 }}>
            <span
              style={{
                display: 'inline-block',
                fontSize: 204,
                fontWeight: 700,
                color: CR.cobalt,
                lineHeight: 1,
                transform: `translate3d(0, ${lerp4(190, 0, prog4(frame, BR.s5Start + 6, BR.s5Start + 34, EASE_V4.appleOut)).toFixed(1)}px, 0)`,
              }}
            >
              .
            </span>
          </span>
        </div>

        {/* eFlow Intelligence Surface Rising with Subtle 3D Perspective Tilt-In */}
        {uiInT > 0.01 && (
          <div
            className="v30-elev-hero"
            style={{
              position: 'absolute',
              left: 810,
              top: 520,
              width: 2220,
              boxSizing: 'border-box',
              backgroundColor: CR.surface,
              borderRadius: 38,
              border: `2.5px solid ${attached || magneticPull > 0.25 ? '#7CB7FA' : CR.border}`,
              padding: '68px 80px 72px',
              opacity: uiInT,
              transformOrigin: 'center bottom',
              transform: `translate3d(0, ${lerp4(280, 0, uiInT).toFixed(1)}px, 0) rotateX(${lerp4(
                8.5,
                0,
                uiInT,
              ).toFixed(2)}deg) scale(${lerp4(0.94, 1.0, uiInT).toFixed(4)})`,
            }}
          >
            <div
              style={{
                height: 144,
                boxSizing: 'border-box',
                display: 'flex',
                alignItems: 'center',
                gap: 32,
                paddingBottom: 38,
                borderBottom: `2px solid ${CR.borderSoft}`,
              }}
            >
              <div
                style={{
                  width: 100,
                  height: 100,
                  borderRadius: 24,
                  backgroundColor: CR.selected,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <IntelligenceSparkle size={56} color={CR.cobalt} />
              </div>
              <div>
                <div style={{ fontSize: 66, fontWeight: 700, color: CR.text, letterSpacing: '-0.025em', lineHeight: 1.08 }}>
                  eFlow Intelligence
                </div>
                <div style={{ fontSize: 42, fontWeight: 500, color: CR.textSec, marginTop: 6 }}>
                  Intelligent planning. Effortless execution.
                </div>
              </div>
            </div>

            <div
              style={{
                marginTop: 46,
                height: 330,
                boxSizing: 'border-box',
                borderRadius: 26,
                border: `3.5px ${attached ? 'solid' : 'dashed'} ${
                  attached || magneticPull > 0.2 ? CR.cobalt : '#8EA2C4'
                }`,
                backgroundColor: attached ? '#F2F8FF' : magneticPull > 0.18 ? '#F3F8FF' : '#FAFBFD',
                boxShadow:
                  !attached && magneticPull > 0.2
                    ? `0 0 0 ${(magneticPull * 10).toFixed(1)}px rgba(0, 115, 234, 0.10)`
                    : 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '0 56px',
                transform: !attached && magneticPull > 0 ? `scale(${lerp4(1.0, 1.015, magneticPull).toFixed(4)})` : 'none',
              }}
            >
              {!attached ? (
                <div style={{ textAlign: 'center', opacity: lerp4(1, 0.26, dragT) }}>
                  <div style={{ fontSize: 56, fontWeight: 700, color: CR.text }}>Upload a document</div>
                  <div style={{ fontSize: 40, fontWeight: 500, color: CR.textSec, marginTop: 10 }}>
                    Drag and drop your PDF.
                  </div>
                </div>
              ) : (
                <div
                  className="v30-elev-soft"
                  style={{
                    width: '100%',
                    backgroundColor: CR.surface,
                    borderRadius: 22,
                    border: `2.5px solid #B5D4FC`,
                    padding: '38px 50px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    transform: `scale(${lerp4(0.96, 1.0, attachPop).toFixed(4)})`,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 34 }}>
                    <div
                      style={{
                        width: 96,
                        height: 108,
                        borderRadius: 16,
                        backgroundColor: CR.navy,
                        color: '#FFFFFF',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 34,
                        fontWeight: 800,
                        letterSpacing: '0.04em',
                      }}
                    >
                      PDF
                    </div>
                    <div>
                      <div style={{ fontSize: 56, fontWeight: 700, color: CR.text }}>{REFINED_PROJECT.pdfName}</div>
                      <div style={{ fontSize: 40, fontWeight: 500, color: CR.textSec, marginTop: 4 }}>
                        Document ready for planning
                      </div>
                    </div>
                  </div>
                  <div style={{ fontSize: 42, fontWeight: 700, color: CR.cobalt }}>Ready</div>
                </div>
              )}
            </div>

            <div
              style={{
                marginTop: 52,
                height: 116,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 18, fontSize: 40, fontWeight: 500, color: CR.textMuted }}>
                <IntelligenceSparkle size={34} color={CR.cobalt} />
                <span>Structures groups, tasks, subtasks, and staffing suggestions</span>
              </div>

              <div
                style={{
                  width: 520,
                  height: 116,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 18,
                  backgroundColor: clicked ? CR.cobalt : attached ? CR.navy : '#CBD5E1',
                  color: '#FFFFFF',
                  fontSize: 46,
                  fontWeight: 700,
                  borderRadius: 18,
                  transform: `scale(${(1 - btnPress * 0.045).toFixed(4)})`,
                  whiteSpace: 'nowrap',
                }}
              >
                <IntelligenceSparkle size={34} color="#FFFFFF" />
                <span>Generate work plan</span>
              </div>
            </div>
          </div>
        )}

        {frame >= BR.s6DragStart - 6 && !attached && (
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              width: 820,
              boxSizing: 'border-box',
              backgroundColor: CR.surface,
              borderRadius: 26,
              border: `3.5px solid ${CR.cobalt}`,
              padding: '40px 48px',
              display: 'flex',
              alignItems: 'center',
              gap: 32,
              boxShadow: `0 ${shadowY.toFixed(1)}px ${shadowBlur.toFixed(1)}px rgba(10, 16, 40, ${shadowAlpha.toFixed(
                3,
              )})`,
              transform: `translate3d(${docX.toFixed(1)}px, ${docY.toFixed(1)}px, 0) rotate(${docRot.toFixed(
                2,
              )}deg) scale(${docScale.toFixed(4)})`,
              filter: dragBlur > 0.15 ? `blur(${dragBlur.toFixed(2)}px)` : undefined,
              opacity: prog4(frame, BR.s6DragStart - 6, BR.s6DragStart + 8, EASE_V4.linear),
              zIndex: 50,
            }}
          >
            <div
              style={{
                width: 92,
                height: 102,
                borderRadius: 16,
                backgroundColor: CR.navy,
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 32,
                fontWeight: 800,
                flexShrink: 0,
              }}
            >
              PDF
            </div>
            <div>
              <div style={{ fontSize: 48, fontWeight: 700, color: CR.text }}>{REFINED_PROJECT.pdfName}</div>
              <div style={{ fontSize: 36, fontWeight: 500, color: CR.textSec, marginTop: 4 }}>PDF Document</div>
            </div>
          </div>
        )}

        <RefinedCursor x={curX} y={curY} pressing={Math.max(0, btnPress)} opacity={curOpacity} />
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*  SCENE 7 (00:16.5–00:23.0, f990–f1379): "From ideas to execution."         */
/*  Shared Spatial Container Morph · Continuous 3D Camera Glide -> Straighten */
/*  Fast Typing · Overlapping Vibe Portraits · Authentic To Do / Scheduled    */
/* -------------------------------------------------------------------------- */

interface S7RowTiming {
  title: string;
  subtask?: { title: string; people: StaffId[]; status: 'To Do' | 'Scheduled' };
  people: StaffId[];
  status: 'To Do' | 'Scheduled';
  priority: 'High' | 'Medium';
  schedule: string;
  typeStart: number;
  subStart?: number;
  peopleStart: number;
  metaStart: number;
}

const S7_GROUPS: Array<{
  title: string;
  color: string;
  openFrame: number;
  typeEnd: number;
  rows: S7RowTiming[];
}> = [
  {
    title: 'Event Planning',
    color: CR.groupBlue,
    openFrame: BR.s7Group1Type,
    typeEnd: BR.s7Group1Type + 18,
    rows: [
      {
        title: 'Finalize event requirements',
        subtask: { title: 'Prepare venue checklist', people: ['maria', 'marco'], status: 'To Do' },
        people: ['maria', 'daniel', 'elena'],
        status: 'To Do',
        priority: 'High',
        schedule: 'May 04',
        typeStart: BR.s7Group1Type + 12,
        subStart: BR.s7Subtask1,
        peopleStart: BR.s7AvatarsPopulate,
        metaStart: BR.s7AvatarsPopulate + 20,
      },
      {
        title: 'Identify participating MSMEs',
        people: ['daniel', 'elena'],
        status: 'To Do',
        priority: 'High',
        schedule: 'May 09',
        typeStart: BR.s7Group1Type + 26,
        peopleStart: BR.s7AvatarsPopulate + 8,
        metaStart: BR.s7AvatarsPopulate + 28,
      },
      {
        title: 'Confirm venue and schedule',
        people: ['maria', 'marco'],
        status: 'Scheduled',
        priority: 'Medium',
        schedule: 'May 12',
        typeStart: BR.s7Group1Type + 40,
        peopleStart: BR.s7AvatarsPopulate + 16,
        metaStart: BR.s7AvatarsPopulate + 36,
      },
    ],
  },
  {
    title: 'Event Implementation',
    color: CR.groupViolet,
    openFrame: BR.s7Group2Expand,
    typeEnd: BR.s7Group2Expand + 18,
    rows: [
      {
        title: 'Coordinate exhibitor booths',
        subtask: { title: 'Assign booth slots', people: ['maria', 'daniel'], status: 'To Do' },
        people: ['maria', 'daniel', 'elena'],
        status: 'To Do',
        priority: 'High',
        schedule: 'May 18',
        typeStart: BR.s7Group2Expand + 12,
        subStart: BR.s7Group2Expand + 34,
        peopleStart: BR.s7AvatarsPopulate + 24,
        metaStart: BR.s7AvatarsPopulate + 44,
      },
      {
        title: 'Organize promotional activities',
        people: ['elena', 'daniel'],
        status: 'Scheduled',
        priority: 'Medium',
        schedule: 'May 20',
        typeStart: BR.s7Group2Expand + 24,
        peopleStart: BR.s7AvatarsPopulate + 32,
        metaStart: BR.s7AvatarsPopulate + 52,
      },
      {
        title: 'Conduct event monitoring',
        people: ['marco', 'maria'],
        status: 'Scheduled',
        priority: 'Medium',
        schedule: 'May 22',
        typeStart: BR.s7Group2Expand + 36,
        peopleStart: BR.s7AvatarsPopulate + 40,
        metaStart: BR.s7AvatarsPopulate + 60,
      },
    ],
  },
  {
    title: 'Post-Event Evaluation',
    color: CR.groupEmerald,
    openFrame: BR.s7Group3Expand,
    typeEnd: BR.s7Group3Expand + 18,
    rows: [
      {
        title: 'Collect participant feedback',
        people: ['daniel', 'elena'],
        status: 'Scheduled',
        priority: 'Medium',
        schedule: 'May 25',
        typeStart: BR.s7Group3Expand + 10,
        peopleStart: BR.s7AvatarsPopulate + 46,
        metaStart: BR.s7AvatarsPopulate + 66,
      },
      {
        title: 'Prepare accomplishment report',
        people: ['marco', 'maria'],
        status: 'Scheduled',
        priority: 'High',
        schedule: 'May 28',
        typeStart: BR.s7Group3Expand + 22,
        peopleStart: BR.s7AvatarsPopulate + 52,
        metaStart: BR.s7AvatarsPopulate + 72,
      },
    ],
  },
];

export const Scene7WorkPlanFinal: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < BR.s7Start - 6 || frame > BR.s8Start + 24) return null;

  const expandT = prog4(frame, BR.s7Start, BR.s7Start + 34, EASE_V4.morph);
  const enterOpacity = prog4(frame, BR.s7Start - 4, BR.s7Start + 8, EASE_V4.linear);

  const stageText =
    frame < BR.s7Stage2
      ? 'Analyzing document...'
      : frame < BR.s7Stage3
        ? 'Structuring tasks...'
        : frame < BR.s7Stage4
          ? 'Matching people...'
          : frame < BR.s7StraightenLock - 14
            ? 'Organizing timelines...'
            : 'Suggested team · Ready to confirm';

  const stageProgress = prog4(frame, BR.s7Stage1, BR.s7StraightenLock - 14, EASE_V4.linear);

  const angleInT = prog4(frame, BR.s7Start + 6, BR.s7Group1Type + 24, EASE_V4.cam);
  const glideT = prog4(frame, BR.s7Group1Type, BR.s7Group3Expand + 36, EASE_V4.linear);
  const straightenT = prog4(frame, BR.s7StraightenLock - 46, BR.s7StraightenLock + 12, EASE_V4.cam);

  const camPitch = lerp4(0, 5.4, angleInT) * (1 - straightenT);
  const camYaw = lerp4(0, lerp4(-6.4, 3.2, glideT), angleInT) * (1 - straightenT);
  const tableScale = lerp4(0.98, 0.89, prog4(frame, BR.s7Group2Expand - 12, BR.s7StraightenLock + 8, EASE_V4.cam));

  const titleMorphT = prog4(frame, BR.s7Group1Type + 24, BR.s7Group1Type + 52, EASE_V4.morph);
  const exitToS8 = prog4(frame, BR.s8Start - 18, BR.s8Start + 14, EASE_V4.morph);

  const colGrid = '1fr 560px 350px 250px 250px';
  const containerW = lerp4(2220, GRIDR.contentW, expandT);
  const containerTop = lerp4(520, 272, expandT);

  return (
    <AbsoluteFill
      style={{
        opacity: enterOpacity * (1 - exitToS8),
        overflow: 'hidden',
        perspective: '3000px',
      }}
    >
      <AtmosphericStage variant="warm-slate" />

      {/* Clean Top Editorial Header */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 0,
          height: 214,
          boxSizing: 'border-box',
          padding: `74px ${GRIDR.marginX}px 20px`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          zIndex: 20,
        }}
      >
        <div style={{ position: 'relative', height: 108, display: 'flex', alignItems: 'center' }}>
          <div
            style={{
              position: 'absolute',
              left: 0,
              whiteSpace: 'nowrap',
              opacity: 1 - titleMorphT,
              transform: `translate3d(0, ${lerp4(0, -34, titleMorphT).toFixed(1)}px, 0)`,
            }}
          >
            <KineticHeading
              words={[
                { text: 'From', color: CR.text },
                { text: 'ideas', color: CR.text },
                { text: 'to', color: CR.text },
                { text: 'execution.', color: CR.cobalt },
              ]}
              frame={frame}
              startFrame={BR.s7Start + 2}
              fontSize={92}
              duration={22}
            />
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'baseline',
              gap: 32,
              opacity: titleMorphT,
              transform: `translate3d(0, ${lerp4(34, 0, titleMorphT).toFixed(1)}px, 0)`,
            }}
          >
            <span style={{ fontSize: 82, fontWeight: 700, color: CR.text, letterSpacing: '-0.025em' }}>
              {REFINED_PROJECT.name}
            </span>
            <span style={{ fontSize: 40, fontWeight: 500, color: CR.textMuted }}>
              {REFINED_PROJECT.pdfName}
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            <IntelligenceSparkle size={38} color={CR.cobalt} />
            <span style={{ fontSize: 42, fontWeight: 600, color: stageProgress >= 1 ? CR.navy : CR.cobalt }}>
              {stageText}
            </span>
          </div>
          <div style={{ width: 520, height: 6, borderRadius: 99, backgroundColor: '#D6E2F6', overflow: 'hidden' }}>
            <div
              style={{
                width: `${(stageProgress * 100).toFixed(1)}%`,
                height: '100%',
                backgroundColor: CR.cobalt,
                borderRadius: 99,
              }}
            />
          </div>
        </div>
      </div>

      {/* Expanding 3D Camera-Tracked Work Plan */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: containerTop,
          width: containerW,
          transformOrigin: 'top center',
          transform: `translate3d(-50%, 0, 0) scale(${tableScale.toFixed(4)}) rotateX(${camPitch.toFixed(
            2,
          )}deg) rotateY(${camYaw.toFixed(2)}deg)`,
          transformStyle: 'preserve-3d',
          display: 'flex',
          flexDirection: 'column',
          gap: 38,
        }}
      >
        {frame < BR.s7Group1Type + 26 && (
          <div
            className="v30-elev-hero"
            style={{
              position: 'absolute',
              inset: 0,
              height: lerp4(880, 1520, expandT),
              backgroundColor: CR.surface,
              borderRadius: lerp4(38, 24, expandT),
              border: `2.5px solid #9DC5FA`,
              padding: '54px 68px',
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              gap: 36,
              opacity: 1 - prog4(frame, BR.s7Group1Type + 4, BR.s7Group1Type + 24, EASE_V4.linear),
              pointerEvents: 'none',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: 32, borderBottom: `2px solid ${CR.borderSoft}` }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
                <div style={{ width: 78, height: 86, borderRadius: 14, backgroundColor: CR.navy, color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, fontWeight: 800 }}>
                  PDF
                </div>
                <div>
                  <div style={{ fontSize: 48, fontWeight: 700, color: CR.text }}>{REFINED_PROJECT.pdfName}</div>
                  <div style={{ fontSize: 34, fontWeight: 500, color: CR.cobalt, marginTop: 4 }}>
                    Extracting 3 phases · 8 tasks · 2 subtasks
                  </div>
                </div>
              </div>
              <IntelligenceSparkle size={46} color={CR.cobalt} />
            </div>

            {[CR.groupBlue, CR.groupViolet, CR.groupEmerald].map((col, idx) => (
              <div
                key={col}
                style={{
                  borderRadius: 18,
                  border: `2px solid ${CR.borderSoft}`,
                  borderLeft: `14px solid ${col}`,
                  backgroundColor: '#FAFBFD',
                  padding: '36px 44px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 22,
                  opacity: prog4(frame, BR.s7Start + idx * 6, BR.s7Start + 18 + idx * 6, EASE_V4.appleOut),
                }}
              >
                <div style={{ width: 420 - idx * 40, height: 26, borderRadius: 8, backgroundColor: `${col}30` }} />
                <div style={{ width: '78%', height: 20, borderRadius: 8, backgroundColor: '#E8EEF8' }} />
                <div style={{ width: '62%', height: 20, borderRadius: 8, backgroundColor: '#EFF3FA' }} />
              </div>
            ))}
          </div>
        )}

        {S7_GROUPS.map((group) => {
          const gOpen = prog4(frame, group.openFrame, group.openFrame + 20, EASE_V4.appleOut);
          const gType = prog4(frame, group.openFrame, group.typeEnd, EASE_V4.linear);
          if (gOpen <= 0.01) return null;

          return (
            <div
              key={group.title}
              style={{
                opacity: gOpen,
                transform: `translate3d(0, ${lerp4(42, 0, gOpen).toFixed(1)}px, 0)`,
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 18, paddingLeft: 8 }}>
                <span style={{ width: 20, height: 20, borderRadius: 99, backgroundColor: group.color }} />
                <span style={{ fontSize: 54, fontWeight: 700, color: group.color, letterSpacing: '-0.02em' }}>
                  {typedSlice(group.title, gType)}
                </span>
                <span style={{ fontSize: 38, fontWeight: 600, color: CR.textMuted, opacity: gType >= 0.9 ? 1 : 0 }}>
                  {group.rows.length} tasks
                </span>
              </div>

              <div
                className="v30-elev-soft"
                style={{
                  backgroundColor: CR.surface,
                  borderRadius: 22,
                  border: `2px solid ${CR.border}`,
                  borderLeft: `16px solid ${group.color}`,
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: colGrid,
                    alignItems: 'center',
                    padding: '18px 46px',
                    backgroundColor: '#F8FAFE',
                    borderBottom: `2px solid ${CR.borderSoft}`,
                    fontSize: 34,
                    fontWeight: 600,
                    color: CR.textMuted,
                  }}
                >
                  <div>Task</div>
                  <div style={{ textAlign: 'center' }}>People</div>
                  <div style={{ textAlign: 'center' }}>Status</div>
                  <div style={{ textAlign: 'center' }}>Priority</div>
                  <div style={{ textAlign: 'center' }}>Schedule</div>
                </div>

                {group.rows.map((row, rIdx) => {
                  const rowIn = prog4(frame, row.typeStart - 4, row.typeStart + 12, EASE_V4.appleOut);
                  const rowType = prog4(frame, row.typeStart, row.typeStart + 22, EASE_V4.linear);
                  const subT = row.subStart ? prog4(frame, row.subStart, row.subStart + 22, EASE_V4.appleOut) : 0;
                  const avT = prog4(frame, row.peopleStart, row.peopleStart + 22, EASE_V4.appleOut);
                  const metaT = prog4(frame, row.metaStart, row.metaStart + 18, EASE_V4.snapOut);

                  return (
                    <React.Fragment key={row.title}>
                      <div
                        style={{
                          display: 'grid',
                          gridTemplateColumns: colGrid,
                          alignItems: 'center',
                          padding: '22px 46px',
                          borderBottom:
                            rIdx < group.rows.length - 1 || (row.subtask && subT > 0.05)
                              ? `2px solid ${CR.borderSoft}`
                              : 'none',
                          opacity: rowIn,
                        }}
                      >
                        <div style={{ fontSize: 50, fontWeight: 600, color: CR.text, letterSpacing: '-0.015em', whiteSpace: 'nowrap' }}>
                          {typedSlice(row.title, rowType)}
                        </div>

                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'center',
                            opacity: avT,
                            transform: `translate3d(${lerp4(-56, 0, avT).toFixed(1)}px, ${lerp4(-22, 0, avT).toFixed(
                              1,
                            )}px, 0) scale(${lerp4(0.84, 1.0, avT).toFixed(3)})`,
                          }}
                        >
                          <VibeAvatarGroup members={row.people} size={66} overlap={20} showLeadName fontSize={38} />
                        </div>

                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'center',
                            opacity: metaT,
                            transform: `scale(${lerp4(0.9, 1.0, metaT).toFixed(3)})`,
                          }}
                        >
                          <VibeStatusCell status={row.status} height={60} fontSize={35} width={236} />
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'center', opacity: metaT }}>
                          <VibePriorityCell priority={row.priority} fontSize={35} />
                        </div>

                        <div style={{ textAlign: 'center', fontSize: 40, fontWeight: 600, color: CR.textSec, opacity: metaT }}>
                          {row.schedule}
                        </div>
                      </div>

                      {row.subtask && subT > 0.01 && (
                        <div
                          style={{
                            maxHeight: `${lerp4(0, 98, subT).toFixed(1)}px`,
                            opacity: subT,
                            overflow: 'hidden',
                            backgroundColor: '#F7F9FD',
                            borderBottom: rIdx < group.rows.length - 1 ? `2px solid ${CR.borderSoft}` : 'none',
                          }}
                        >
                          <div
                            style={{
                              display: 'grid',
                              gridTemplateColumns: colGrid,
                              alignItems: 'center',
                              padding: '16px 46px 16px 104px',
                            }}
                          >
                            <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
                              <span style={{ fontSize: 44, fontWeight: 700, color: group.color }}>↳</span>
                              <span style={{ fontSize: 44, fontWeight: 500, color: CR.textSec }}>
                                {row.subtask.title}
                              </span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'center', opacity: avT }}>
                              <VibeAvatarGroup members={row.subtask.people} size={52} overlap={16} showLeadName fontSize={34} />
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'center', opacity: metaT }}>
                              <VibeStatusCell status={row.subtask.status} height={50} fontSize={32} width={206} />
                            </div>
                            <div />
                            <div />
                          </div>
                        </div>
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*  SCENE 8 (00:23.0–00:26.0, f1380–f1559): "Your work. Wherever you go."     */
/*  Two-Tone Studio Horizon · Realistic Grounded Contact Shadows ·            */
/*  MacBook Pro Web Dashboard + iPhone 18 Pro Mobile Home in 3D Orbital Sweep */
/* -------------------------------------------------------------------------- */

export const Scene8DevicesFinal: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < BR.s8Start - 16 || frame > BR.s9Start + 28) return null;

  const enterT = prog4(frame, BR.s8Start - 10, BR.s8Start + 24, EASE_V4.appleOut);
  const mbInT = prog4(frame, BR.s8Start, BR.s8OrbitLock + 12, EASE_V4.cam);
  const phInT = prog4(frame, BR.s8PhoneEnter, BR.s8OrbitLock + 20, EASE_V4.appleOut);
  const orbitT = prog4(frame, BR.s8Start, BR.s9Start + 12, EASE_V4.linear);

  const stageOrbitYaw = lerp4(-5.8, 4.4, orbitT);
  const stageOrbitPitch = lerp4(2.8, 0.5, orbitT);
  const stageDolly = lerp4(0.96, 1.03, orbitT);

  const mbX = lerp4(-680, -415, mbInT) + lerp4(36, -42, orbitT);
  const mbY = lerp4(245, 185, mbInT);
  const mbRotY = lerp4(4, 1.2, mbInT);

  const phX = lerp4(1820, 1170, phInT) + lerp4(70, -64, orbitT);
  const phY = lerp4(820, 245, phInT) + Math.sin(orbitT * Math.PI) * -12;
  const phRotY = lerp4(-16, -7.2, phInT);
  const shadowShiftX = lerp4(30, -30, orbitT);

  return (
    <AbsoluteFill style={{ opacity: enterT, overflow: 'hidden' }}>
      <AtmosphericStage variant="studio-horizon" />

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
        }}
      >
        <KineticHeading
          words={[
            { text: 'Your', color: CR.text },
            { text: 'work.', color: CR.text },
          ]}
          frame={frame}
          startFrame={BR.s8Start + 4}
          fontSize={152}
          duration={24}
        />
        <KineticHeading
          words={[
            { text: 'Wherever', color: CR.cobalt },
            { text: 'you', color: CR.cobalt },
            { text: 'go.', color: CR.cobalt },
          ]}
          frame={frame}
          startFrame={BR.s8PhoneEnter - 4}
          fontSize={152}
          duration={24}
        />
      </div>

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
              opacity: prog4(frame, BR.s8PhoneEnter, BR.s8PhoneEnter + 22, EASE_V4.linear),
              transform: `translate3d(${(phX + shadowShiftX * 1.2).toFixed(1)}px, 855px, 120px)`,
            }}
          />

          {/* Studio 3/4 Silver MacBook Pro displaying Real eFlow Web Dashboard */}
          <div
            style={{
              position: 'absolute',
              width: 2480,
              transform: `translate3d(${mbX.toFixed(1)}px, ${mbY.toFixed(1)}px, 0px) rotateY(${mbRotY.toFixed(2)}deg)`,
              filter: `drop-shadow(${shadowShiftX.toFixed(1)}px 46px 76px rgba(10, 16, 40, 0.16))`,
            }}
          >
            <Img
              src={staticFile('v30s/devices/plinth-macbook-dashboard.png')}
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />
          </div>

          {/* Foreground iPhone 18 Pro displaying Real eFlow Mobile Homepage */}
          <div
            style={{
              position: 'absolute',
              width: 960,
              transform: `translate3d(${phX.toFixed(1)}px, ${phY.toFixed(1)}px, 180px) rotateY(${phRotY.toFixed(2)}deg)`,
              opacity: prog4(frame, BR.s8PhoneEnter - 2, BR.s8PhoneEnter + 14, EASE_V4.linear),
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
/*  SCENE 9 (00:26.0–00:30.0, f1560–f1799): Distinctive Circle-Free Outro     */
/*  Official eFlow Wordmark · Enlarged Spacious Web/Android/iOS Icons (84px)  */
/*  Continuous Horizontal Architectural Flow Ribbons Bridging into Frame 0!   */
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

export const Scene9OutroFinal: React.FC<{
  frame: number;
  includePlatformLine?: boolean;
}> = ({ frame, includePlatformLine = true }) => {
  if (frame < BR.s9Start - 4) return null;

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

  // Circle-Free Continuous Loop Bridge starts at f1742 (k = 0..57 -> seamlessly joined to Scene 1 k = 58!)
  const bridgeStart = 1742;
  const inBridge = frame >= bridgeStart;
  const brandRelease = 1 - prog4(frame, bridgeStart, bridgeStart + 30, EASE_V4.appleOut);
  const brandSlideX = lerp4(0, 120, 1 - brandRelease);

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

      {/* Center Official Brand Lockup */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          paddingBottom: 150,
          opacity: brandRelease,
          transform: `translate3d(${brandSlideX.toFixed(1)}px, 0, 0)`,
        }}
      >
        <div style={{ width: wmW, height: wmH, position: 'relative' }}>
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
            <g transform={`rotate(${lerp4(-36, 0, oT).toFixed(2)} 197 46.2)`} opacity={oT}>
              <path d={EFLOW_PATHS.oBlue} fill={CR.cobaltBright} />
              <path d={EFLOW_PATHS.oWhite} fill="#FFFFFF" />
            </g>
            <g transform={`translate(0, ${lerp4(28, 0, wT).toFixed(2)})`} opacity={wT}>
              <path d={EFLOW_PATHS.w} fill="#FFFFFF" />
            </g>
          </svg>
        </div>

        <div style={{ marginTop: 72 }}>
          <KineticHeading
            words={[
              { text: 'Make', color: '#FFFFFF', weight: 600 },
              { text: 'everything', color: '#FFFFFF', weight: 600 },
              { text: 'flow.', color: CR.cobaltBright, weight: 700 },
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

        {/* Enlarged, Generously Spaced Horizontal Platform Icons (84px SVG + 66px Figtree, ZERO pills!) */}
        {includePlatformLine && (
          <div
            style={{
              position: 'absolute',
              bottom: 148,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 44,
              opacity: platInT,
              transform: `translate3d(0, ${lerp4(36, 0, platInT).toFixed(1)}px, 0)`,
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

      {/* Continuous Circle-Free Horizontal Architectural Flow Ribbons Sweeping into Frame 0! */}
      {inBridge && <FlowRibbonLoopBridge k={frame - bridgeStart} />}
    </AbsoluteFill>
  );
};
