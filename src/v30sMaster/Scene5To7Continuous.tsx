import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { BR, CR, GRIDR } from '../v30sRefined/timeline';
import { REFINED_PROJECT, type StaffId } from '../v30sRefined/data';
import { EASE_V4, lerp4, prog4, quadBezier4 } from '../v4/PageCam4K';
import {
  IntelligenceSparkle,
  RefinedCursor,
  VibeAvatarGroup,
  VibePriorityCell,
  VibeStatusCell,
  typedSlice,
} from '../v30sRefined/uiPrimitives';
import { AtmosphericStage } from '../v30sFinal/AtmosphericStage';

interface MasterRowSpec {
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

const CLICK_FRAME = 956;

const MASTER_GROUPS: Array<{
  title: string;
  color: string;
  openFrame: number;
  typeEnd: number;
  rows: MasterRowSpec[];
}> = [
  {
    title: 'Event Planning',
    color: CR.groupBlue,
    openFrame: 966, // Opens IMMEDIATELY after clicking Generate work plan (ZERO empty container!)
    typeEnd: 984,
    rows: [
      {
        title: 'Finalize event requirements',
        subtask: { title: 'Prepare venue checklist', people: ['maria', 'marco'], status: 'To Do' },
        people: ['maria', 'daniel', 'elena'],
        status: 'To Do',
        priority: 'High',
        schedule: 'May 04',
        typeStart: 968,
        subStart: 1024,
        peopleStart: 1172,
        metaStart: 1196,
      },
      {
        title: 'Identify participating MSMEs',
        people: ['daniel', 'elena'],
        status: 'To Do',
        priority: 'High',
        schedule: 'May 09',
        typeStart: 986,
        peopleStart: 1182,
        metaStart: 1206,
      },
      {
        title: 'Confirm venue and schedule',
        people: ['maria', 'marco'],
        status: 'Scheduled',
        priority: 'Medium',
        schedule: 'May 12',
        typeStart: 1004,
        peopleStart: 1192,
        metaStart: 1216,
      },
    ],
  },
  {
    title: 'Event Implementation',
    color: CR.groupViolet,
    openFrame: 1064,
    typeEnd: 1084,
    rows: [
      {
        title: 'Coordinate exhibitor booths',
        subtask: { title: 'Assign booth slots', people: ['maria', 'daniel'], status: 'To Do' },
        people: ['maria', 'daniel', 'elena'],
        status: 'To Do',
        priority: 'High',
        schedule: 'May 18',
        typeStart: 1076,
        subStart: 1124,
        peopleStart: 1202,
        metaStart: 1226,
      },
      {
        title: 'Organize promotional activities',
        people: ['elena', 'daniel'],
        status: 'Scheduled',
        priority: 'Medium',
        schedule: 'May 20',
        typeStart: 1092,
        peopleStart: 1212,
        metaStart: 1236,
      },
      {
        title: 'Conduct event monitoring',
        people: ['marco', 'maria'],
        status: 'Scheduled',
        priority: 'Medium',
        schedule: 'May 22',
        typeStart: 1108,
        peopleStart: 1222,
        metaStart: 1246,
      },
    ],
  },
  {
    title: 'Post-Event Evaluation',
    color: CR.groupEmerald,
    openFrame: 1152,
    typeEnd: 1172,
    rows: [
      {
        title: 'Collect participant feedback',
        people: ['daniel', 'elena'],
        status: 'Scheduled',
        priority: 'Medium',
        schedule: 'May 25',
        typeStart: 1164,
        peopleStart: 1232,
        metaStart: 1256,
      },
      {
        title: 'Prepare accomplishment report',
        people: ['marco', 'maria'],
        status: 'Scheduled',
        priority: 'High',
        schedule: 'May 28',
        typeStart: 1178,
        peopleStart: 1242,
        metaStart: 1266,
      },
    ],
  },
];

/**
 * UNIFIED CONTINUOUS COMPONENT:
 *   Scene 5 (f720–f809): "Meet eFlow" centered -> glides smoothly upward
 *   Scene 6 (f810–f956): "eFlow Intelligence" emerges underneath -> magnetic PDF drag -> click
 *   Scene 7 (f958–f1379): SIMULTANEOUS ANCHORED TRANSFORMATION directly into the living
 *                         3-group Vibe work plan with visible gridlines, overlapping avatars,
 *                         native To Do/Scheduled status cells, and angled 3D -> flat camera pull-back!
 *
 * ZERO empty white panel! ZERO skeleton placeholders! ZERO loading screens! ZERO white flashes!
 */
export const Scene5To7Continuous: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < BR.s5Start - 10 || frame > BR.s8Start + 26) return null;

  // Flash-free directional curtain rising cleanly over Scene 4 (zero white flash!)
  const enterWipeT = prog4(frame, BR.s5Start - 8, BR.s5Start + 18, EASE_V4.morph);
  const yCut = lerp4(108, -8, enterWipeT);
  const enterClip = `polygon(0% ${Math.max(0, yCut).toFixed(2)}%, 100% ${Math.max(
    0,
    yCut - 8,
  ).toFixed(2)}%, 100% 100%, 0% 100%)`;

  // Scene 5: Centered "Meet eFlow" registers alone -> smoothly rises upward as Intelligence emerges
  const brandInT = prog4(frame, BR.s5Start, BR.s5Start + 28, EASE_V4.appleOut);
  const brandDolly = lerp4(0.92, 1.0, prog4(frame, BR.s5Start, BR.s5RiseStart, EASE_V4.cam));
  const riseT = prog4(frame, BR.s5RiseStart, BR.s6Start, EASE_V4.cam);
  const meetExitT = prog4(frame, CLICK_FRAME + 2, CLICK_FRAME + 28, EASE_V4.appleOut);

  const titleY = lerp4(935, 215, riseT) + lerp4(0, -180, meetExitT);
  const titleScale = lerp4(1.0, 0.76, riseT) * brandDolly;

  // Scene 6: eFlow Intelligence emerges smoothly underneath (NO aggressive zoom!)
  const uiInT = prog4(frame, BR.s5RiseStart + 6, BR.s6Start + 8, EASE_V4.appleOut);

  // Magnetic curved PDF drag into compact Upload a document field
  const dragT = prog4(frame, BR.s6DragStart, BR.s6AttachHit, EASE_V4.cam);
  const [docX, docY] = quadBezier4([2880, 250], [2500, 690], [1510, 849], dragT);
  const docRot = lerp4(-10, 0, dragT);
  const docScale = lerp4(1.06, 0.98, dragT);
  const magneticPull = prog4(frame, BR.s6AttachHit - 20, BR.s6AttachHit, EASE_V4.appleOut);
  const attached = frame >= BR.s6AttachHit;
  const attachPop = prog4(frame, BR.s6AttachHit, BR.s6AttachHit + 18, EASE_V4.snapOut);

  const dragSpeedBell = Math.sin(dragT * Math.PI);
  const dragBlur = !attached && frame >= BR.s6DragStart ? dragSpeedBell * 2.2 : 0;
  const shadowY = lerp4(54, 14, dragT);
  const shadowBlur = lerp4(94, 26, dragT);
  const shadowAlpha = lerp4(0.22, 0.14, dragT);

  // Subtle camera tracking during drag ONLY (no aggressive zoom into upload container!)
  const dragCamX = lerp4(0, -34, dragSpeedBell) * (attached ? 0 : 1);
  const dragCamY = lerp4(0, 16, dragSpeedBell) * (attached ? 0 : 1);

  // Cursor glides cleanly onto dead-center of "Generate work plan" (2690, 1218) and clicks at f956
  const curToBtnT = prog4(frame, BR.s6AttachHit + 14, CLICK_FRAME - 6, EASE_V4.cam);
  const [curBtnX, curBtnY] = quadBezier4([1920, 960], [2360, 1080], [2690, 1218], curToBtnT);
  const curX = frame < BR.s6AttachHit + 14 ? docX + 410 : curBtnX;
  const curY = frame < BR.s6AttachHit + 14 ? docY + 104 : curBtnY;
  const curOpacity =
    prog4(frame, BR.s6DragStart - 8, BR.s6DragStart + 6, EASE_V4.linear) *
    (1 - prog4(frame, CLICK_FRAME + 6, CLICK_FRAME + 18, EASE_V4.linear));

  const clicked = frame >= CLICK_FRAME;
  const btnPress =
    prog4(frame, CLICK_FRAME - 4, CLICK_FRAME + 1, EASE_V4.snapOut) -
    prog4(frame, CLICK_FRAME + 1, CLICK_FRAME + 8, EASE_V4.appleOut);

  // === SIMULTANEOUS INTELLIGENCE -> WORK PLAN TRANSFORMATION (f958 -> f1379) ===
  const morphT = prog4(frame, CLICK_FRAME + 2, CLICK_FRAME + 56, EASE_V4.morph);
  const uploadCollapseT = prog4(frame, CLICK_FRAME + 4, CLICK_FRAME + 34, EASE_V4.appleOut);
  const teamNoteT = prog4(frame, 1220, 1254, EASE_V4.appleOut);

  // Slight cinematic diagonal perspective during generation -> gradual pull-back & straighten on f1323!
  const angleInT = prog4(frame, CLICK_FRAME + 10, 1045, EASE_V4.cam);
  const glideT = prog4(frame, 976, 1220, EASE_V4.linear);
  const straightenT = prog4(frame, 1258, BR.s7StraightenLock + 4, EASE_V4.cam);

  const camPitch = lerp4(0, 5.2, angleInT) * (1 - straightenT);
  const camYaw = lerp4(0, lerp4(-6.0, 2.8, glideT), angleInT) * (1 - straightenT);
  const pullBackScale = lerp4(1.0, 0.89, prog4(frame, 1060, BR.s7StraightenLock + 4, EASE_V4.cam));

  // Smooth upward spatial glide when handing off to Scene 8 (ZERO flash!)
  const exitToS8 = prog4(frame, BR.s8Start - 10, BR.s8Start + 18, EASE_V4.morph);

  // Exact transforming card geometry: widens smoothly from 2220 -> 3400 as groups populate immediately!
  const cardWidth = lerp4(2220, GRIDR.contentW, morphT);
  const cardTop = lerp4(520, 148, morphT);
  const colGrid = '1fr 560px 350px 250px 250px';

  return (
    <AbsoluteFill
      style={{
        clipPath: enterWipeT < 1 ? enterClip : undefined,
        WebkitClipPath: enterWipeT < 1 ? enterClip : undefined,
        overflow: 'hidden',
        perspective: '3000px',
      }}
    >
      <AtmosphericStage variant="cobalt-wash" />

      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `translate3d(${dragCamX.toFixed(1)}px, ${(dragCamY + lerp4(0, -240, exitToS8)).toFixed(
            1,
          )}px, 0) scale(${lerp4(1.0, 0.94, exitToS8).toFixed(4)})`,
        }}
      >
        {/* Scene 5 Brand Introduction: Centered alone -> rises smoothly -> clears cleanly when plan begins */}
        {meetExitT < 0.99 && (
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
              opacity: 1 - meetExitT,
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
                  transform: `translate3d(0, ${lerp4(
                    190,
                    0,
                    prog4(frame, BR.s5Start + 2, BR.s5Start + 32, EASE_V4.appleOut),
                  ).toFixed(1)}px, 0)`,
                }}
              >
                <Img
                  src={staticFile('brand/eflow-navy.svg')}
                  style={{ height: 176, width: 'auto', transform: 'translateY(8px)', display: 'block' }}
                />
              </span>
            </span>
          </div>
        )}

        {/* UNIFIED LIVING INTERFACE: eFlow Intelligence -> Simultaneously Morphs into 3-Group Work Plan! */}
        {uiInT > 0.01 && (
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: cardTop,
              width: cardWidth,
              transformOrigin: 'top center',
              transform: `translate3d(-50%, ${lerp4(260, 0, uiInT).toFixed(1)}px, 0) scale(${(
                lerp4(0.94, 1.0, uiInT) * pullBackScale
              ).toFixed(4)}) rotateX(${(lerp4(7.5, 0, uiInT) + camPitch).toFixed(2)}deg) rotateY(${camYaw.toFixed(
                2,
              )}deg)`,
              transformStyle: 'preserve-3d',
              opacity: uiInT,
              display: 'flex',
              flexDirection: 'column',
              gap: morphT > 0.2 ? 32 : 0,
            }}
          >
            {/* Shared Header / Intelligence Composer Card (NEVER turns into an empty white panel!) */}
            <div
              className="v30-elev-hero"
              style={{
                backgroundColor: CR.surface,
                borderRadius: lerp4(38, 24, morphT),
                border: `2.5px solid ${attached || magneticPull > 0.25 ? '#96C2FA' : CR.border}`,
                padding: `${lerp4(68, 34, morphT).toFixed(0)}px ${lerp4(80, 54, morphT).toFixed(0)}px ${lerp4(
                  72,
                  34,
                  morphT,
                ).toFixed(0)}px`,
                boxSizing: 'border-box',
              }}
            >
              {/* Top Row: Morphs seamlessly from "eFlow Intelligence" into Anchored "Ormoc MSME Trade Fair + PDF" */}
              <div
                style={{
                  minHeight: lerp4(144, 96, morphT),
                  boxSizing: 'border-box',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingBottom: lerp4(38, 0, morphT),
                  borderBottom: morphT < 0.85 ? `2px solid ${CR.borderSoft}` : 'none',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 32 }}>
                  <div
                    style={{
                      width: lerp4(100, 76, morphT),
                      height: lerp4(100, 76, morphT),
                      borderRadius: lerp4(24, 18, morphT),
                      backgroundColor: clicked ? CR.navy : CR.selected,
                      color: '#FFFFFF',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    {frame >= CLICK_FRAME + 8 ? (
                      <span style={{ fontSize: 28, fontWeight: 800, letterSpacing: '0.04em' }}>PDF</span>
                    ) : (
                      <IntelligenceSparkle size={56} color={CR.cobalt} />
                    )}
                  </div>

                  <div>
                    <div
                      style={{
                        fontSize: lerp4(66, 62, morphT),
                        fontWeight: 700,
                        color: CR.text,
                        letterSpacing: '-0.025em',
                        lineHeight: 1.08,
                      }}
                    >
                      {frame >= CLICK_FRAME + 8 ? REFINED_PROJECT.name : 'eFlow Intelligence'}
                    </div>
                    <div style={{ fontSize: lerp4(42, 36, morphT), fontWeight: 500, color: CR.textSec, marginTop: 6 }}>
                      {frame >= CLICK_FRAME + 8
                        ? `${REFINED_PROJECT.pdfName} · Work plan generated with eFlow Intelligence`
                        : 'Intelligent planning. Effortless execution.'}
                    </div>
                  </div>
                </div>

                {/* Right Cue: appears cleanly once staffing suggestions populate (NO redundant loading labels!) */}
                {frame >= CLICK_FRAME + 8 && (
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 16,
                      fontSize: 38,
                      fontWeight: 600,
                      color: teamNoteT > 0.5 ? CR.navy : CR.cobalt,
                    }}
                  >
                    <IntelligenceSparkle size={34} color={CR.cobalt} />
                    <span>{teamNoteT > 0.5 ? 'Suggested team · Ready to confirm' : 'eFlow Intelligence'}</span>
                  </div>
                )}
              </div>

              {/* Compact Upload Zone & Action Row — Collapses cleanly as Group 1 types IMMEDIATELY below! */}
              {uploadCollapseT < 0.99 && (
                <div
                  style={{
                    maxHeight: `${lerp4(550, 0, uploadCollapseT).toFixed(1)}px`,
                    opacity: 1 - uploadCollapseT,
                    overflow: 'hidden',
                  }}
                >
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
                      transform:
                        !attached && magneticPull > 0
                          ? `scale(${lerp4(1.0, 1.015, magneticPull).toFixed(4)})`
                          : 'none',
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
                            <div style={{ fontSize: 56, fontWeight: 700, color: CR.text }}>
                              {REFINED_PROJECT.pdfName}
                            </div>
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
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 18,
                        fontSize: 40,
                        fontWeight: 500,
                        color: CR.textMuted,
                      }}
                    >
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
            </div>

            {/* LIVE SIMULTANEOUS WORK PLAN GROUPS (Begin typing IMMEDIATELY at f966 with visible Vibe gridlines!) */}
            {MASTER_GROUPS.map((group) => {
              const gOpen = prog4(frame, group.openFrame, group.openFrame + 20, EASE_V4.appleOut);
              const gType = prog4(frame, group.openFrame, group.typeEnd, EASE_V4.linear);
              if (gOpen <= 0.01) return null;

              return (
                <div
                  key={group.title}
                  style={{
                    opacity: gOpen,
                    transform: `translate3d(0, ${lerp4(36, 0, gOpen).toFixed(1)}px, 0)`,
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

                  {/* Authentic Vibe Table with Crisp Visible Column Gridlines */}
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
                        alignItems: 'stretch',
                        height: 74,
                        backgroundColor: '#F8FAFE',
                        borderBottom: `2px solid ${CR.borderSoft}`,
                        fontSize: 34,
                        fontWeight: 600,
                        color: CR.textMuted,
                      }}
                    >
                      <div style={{ padding: '0 46px', borderRight: `2px solid ${CR.borderSoft}`, display: 'flex', alignItems: 'center' }}>
                        Task
                      </div>
                      <div style={{ borderRight: `2px solid ${CR.borderSoft}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        People
                      </div>
                      <div style={{ borderRight: `2px solid ${CR.borderSoft}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        Status
                      </div>
                      <div style={{ borderRight: `2px solid ${CR.borderSoft}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        Priority
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        Schedule
                      </div>
                    </div>

                    {group.rows.map((row, rIdx) => {
                      const rowIn = prog4(frame, row.typeStart - 4, row.typeStart + 10, EASE_V4.appleOut);
                      if (rowIn <= 0.02) return null;
                      const rowType = prog4(frame, row.typeStart, row.typeStart + 22, EASE_V4.linear);
                      const subT = row.subStart ? prog4(frame, row.subStart, row.subStart + 22, EASE_V4.appleOut) : 0;
                      const avT = prog4(frame, row.peopleStart, row.peopleStart + 22, EASE_V4.appleOut);
                      const metaT = prog4(frame, row.metaStart, row.metaStart + 18, EASE_V4.snapOut);
                      const nextRowVisible =
                        rIdx < group.rows.length - 1 &&
                        prog4(frame, group.rows[rIdx + 1].typeStart - 4, group.rows[rIdx + 1].typeStart + 10, EASE_V4.appleOut) > 0.02;

                      return (
                        <React.Fragment key={row.title}>
                          <div
                            style={{
                              display: 'grid',
                              gridTemplateColumns: colGrid,
                              alignItems: 'stretch',
                              minHeight: 106,
                              borderBottom:
                                nextRowVisible || (row.subtask && subT > 0.05)
                                  ? `2px solid ${CR.borderSoft}`
                                  : 'none',
                              opacity: rowIn,
                            }}
                          >
                            <div
                              style={{
                                padding: '20px 46px',
                                borderRight: `2px solid ${CR.borderSoft}`,
                                display: 'flex',
                                alignItems: 'center',
                                fontSize: 48,
                                fontWeight: 600,
                                color: CR.text,
                                letterSpacing: '-0.015em',
                                whiteSpace: 'nowrap',
                              }}
                            >
                              {typedSlice(row.title, rowType)}
                            </div>

                            <div
                              style={{
                                borderRight: `2px solid ${CR.borderSoft}`,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                opacity: avT,
                                transform: `translate3d(${lerp4(-44, 0, avT).toFixed(1)}px, 0, 0) scale(${lerp4(
                                  0.86,
                                  1.0,
                                  avT,
                                ).toFixed(3)})`,
                              }}
                            >
                              <VibeAvatarGroup members={row.people} size={64} overlap={20} showLeadName fontSize={36} />
                            </div>

                            <div
                              style={{
                                borderRight: `2px solid ${CR.borderSoft}`,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                opacity: metaT,
                                transform: `scale(${lerp4(0.9, 1.0, metaT).toFixed(3)})`,
                              }}
                            >
                              <VibeStatusCell status={row.status} height={58} fontSize={34} width={232} />
                            </div>

                            <div
                              style={{
                                borderRight: `2px solid ${CR.borderSoft}`,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                opacity: metaT,
                              }}
                            >
                              <VibePriorityCell priority={row.priority} fontSize={34} />
                            </div>

                            <div
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: 38,
                                fontWeight: 600,
                                color: CR.textSec,
                                opacity: metaT,
                              }}
                            >
                              {row.schedule}
                            </div>
                          </div>

                          {row.subtask && subT > 0.01 && (
                            <div
                              style={{
                                maxHeight: `${lerp4(0, 92, subT).toFixed(1)}px`,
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
                                  alignItems: 'stretch',
                                  minHeight: 86,
                                }}
                              >
                                <div
                                  style={{
                                    padding: '14px 46px 14px 104px',
                                    borderRight: `2px solid ${CR.borderSoft}`,
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 18,
                                  }}
                                >
                                  <span style={{ fontSize: 42, fontWeight: 700, color: group.color }}>↳</span>
                                  <span style={{ fontSize: 42, fontWeight: 500, color: CR.textSec }}>
                                    {row.subtask.title}
                                  </span>
                                </div>
                                <div
                                  style={{
                                    borderRight: `2px solid ${CR.borderSoft}`,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    opacity: avT,
                                  }}
                                >
                                  <VibeAvatarGroup
                                    members={row.subtask.people}
                                    size={50}
                                    overlap={16}
                                    showLeadName
                                    fontSize={32}
                                  />
                                </div>
                                <div
                                  style={{
                                    borderRight: `2px solid ${CR.borderSoft}`,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    opacity: metaT,
                                  }}
                                >
                                  <VibeStatusCell status={row.subtask.status} height={48} fontSize={30} width={202} />
                                </div>
                                <div style={{ borderRight: `2px solid ${CR.borderSoft}` }} />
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
        )}

        {/* Curved Dragged PDF Card with Tightening Shadow & Controlled Deceleration */}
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
