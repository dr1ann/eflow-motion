import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { B30, C30, GRID30, V30_HEIGHT, V30_WIDTH } from './timeline';
import { LEDIPO_PROJECT, LEDIPO_STAFF, type StaffMember } from './data';
import { EASE_V4, lerp4, prog4, quadBezier4 } from '../v4/PageCam4K';
import { OpticalTitle, matchCutInsetClip } from '../v4/OpticalTitle';
import { EditorialCursor, EflowPriorityLabel, EflowStatusPill, StaffAvatar, typedSlice } from './uiPrimitives';

/* -------------------------------------------------------------------------- */
/*  SCENE 5 (00:13–00:17, f780–f1019): "Meet eFlow."                          */
/*  Concise, TV-readable Import PDF + Smooth Natural Cursor Drag              */
/* -------------------------------------------------------------------------- */

export const Scene5MeetEFlow30s: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < B30.s5Start - 16 || frame > B30.s6Start + 24) return null;

  const enterT = prog4(frame, B30.s5Start - 8, B30.s5Start + 26, EASE_V4.appleOut);
  const modalInT = prog4(frame, B30.s5Start + 6, B30.s5Start + 36, EASE_V4.appleOut);

  // Smooth, controlled cursor drag of Ormoc MSME Trade Fair.pdf into Choose PDF box (f830 -> f887)
  // Exact layout math below:
  //   Modal: left=680..3160 (w=2480), top=560, padding=76 88 80
  //   Header: y=636..798 (162px)
  //   Dropzone: marginTop=56, h=410 -> y=854..1264 (center: 1920, 1059) -> dragged card (860x200) lands at [1490, 959]
  //   Action row: marginTop=58, h=124 -> y=1322..1446 (Start import button center: x=2864, y=1384)
  const dragT = prog4(frame, B30.s5DragStart, B30.s5AttachHit, EASE_V4.cam);
  const [docX, docY] = quadBezier4([2760, 260], [2500, 680], [1490, 959], dragT);
  const docRot = lerp4(-7, 0, dragT);
  const docScale = lerp4(1.04, 0.96, dragT);
  const attached = frame >= B30.s5AttachHit;
  const attachPop = prog4(frame, B30.s5AttachHit, B30.s5AttachHit + 20, EASE_V4.snapOut);

  // After drop, cursor glides naturally down-right to exact center of "Start import" [2864, 1384]
  const curToBtnT = prog4(frame, B30.s5AttachHit + 16, B30.s5ImportClick - 6, EASE_V4.cam);
  const [curBtnX, curBtnY] = quadBezier4([1920, 1074], [2420, 1210], [2864, 1384], curToBtnT);
  const curX = frame < B30.s5AttachHit + 16 ? docX + 430 : curBtnX;
  const curY = frame < B30.s5AttachHit + 16 ? docY + 115 : curBtnY;
  const curOpacity =
    prog4(frame, B30.s5DragStart - 10, B30.s5DragStart + 6, EASE_V4.linear) *
    (1 - prog4(frame, B30.s5ImportClick + 16, B30.s5ImportClick + 30, EASE_V4.linear));

  const clicked = frame >= B30.s5ImportClick;
  const btnPress =
    prog4(frame, B30.s5ImportClick - 4, B30.s5ImportClick + 1, EASE_V4.snapOut) -
    prog4(frame, B30.s5ImportClick + 1, B30.s5ImportClick + 8, EASE_V4.appleOut);

  // Seamless expansion handoff into Scene 6
  const exitToS6 = prog4(frame, B30.s6Start - 16, B30.s6Start + 14, EASE_V4.morph);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: C30.canvas,
        opacity: enterT * (1 - prog4(frame, B30.s6Start + 2, B30.s6Start + 18, EASE_V4.linear)),
        overflow: 'hidden',
      }}
    >
      {/* Top Editorial Lockup: "Meet [eFlow]." */}
      <div
        style={{
          position: 'absolute',
          top: 268,
          left: 0,
          right: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 44,
          opacity: enterT * (1 - exitToS6),
          transform: `translate3d(0, ${(lerp4(36, 0, enterT) + lerp4(0, -60, exitToS6)).toFixed(1)}px, 0)`,
        }}
      >
        <span style={{ fontSize: 152, fontWeight: 700, letterSpacing: '-0.036em', color: C30.text, lineHeight: 1 }}>
          Meet
        </span>
        <Img src={staticFile('brand/eflow-navy.svg')} style={{ height: 132, width: 'auto', transform: 'translateY(6px)' }} />
        <span style={{ fontSize: 152, fontWeight: 700, color: C30.cobalt, marginLeft: -32, lineHeight: 1 }}>.</span>
      </div>

      {/* Concise, Oversized, Source-Verified eFlow Import PDF Composer */}
      <div
        className="v30-elev-hero"
        style={{
          position: 'absolute',
          left: '50%',
          top: 560,
          width: 2480,
          boxSizing: 'border-box',
          backgroundColor: C30.surface,
          borderRadius: 42,
          border: `2.5px solid ${attached ? '#9DC5FA' : C30.border}`,
          padding: '76px 88px 80px',
          transform: `translate3d(-50%, ${lerp4(90, 0, modalInT).toFixed(1)}px, 0) scale(${(
            lerp4(0.95, 1.0, modalInT) * lerp4(1.0, 1.24, exitToS6)
          ).toFixed(4)})`,
          opacity: modalInT,
        }}
      >
        {/* Clean Header (explicit height: 162px) */}
        <div
          style={{
            height: 162,
            boxSizing: 'border-box',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingBottom: 46,
            borderBottom: `2.5px solid ${C30.borderSoft}`,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 34 }}>
            <div
              style={{
                width: 112,
                height: 112,
                borderRadius: 28,
                backgroundColor: C30.selected,
                color: C30.navy,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg width="54" height="54" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
                <path d="M14 2v4a2 2 0 0 0 2 2h4" />
                <path d="M12 12v6" />
                <path d="m15 15-3-3-3 3" />
              </svg>
            </div>
            <div>
              <div style={{ fontSize: 72, fontWeight: 700, color: C30.text, letterSpacing: '-0.025em' }}>
                Import PDF
              </div>
              <div style={{ fontSize: 48, fontWeight: 500, color: C30.textSec, marginTop: 4 }}>
                {LEDIPO_PROJECT.name}
              </div>
            </div>
          </div>
          <div
            style={{
              backgroundColor: C30.subtle,
              border: `2px solid ${C30.border}`,
              padding: '18px 38px',
              borderRadius: 99,
              fontSize: 42,
              fontWeight: 600,
              color: C30.navy,
            }}
          >
            {LEDIPO_PROJECT.office}
          </div>
        </div>

        {/* Generous Dashed Upload Input (explicit height: 410px) */}
        <div
          style={{
            marginTop: 56,
            height: 410,
            boxSizing: 'border-box',
            borderRadius: 30,
            border: `4px ${attached ? 'solid' : 'dashed'} ${attached ? C30.cobalt : C30.navy}`,
            backgroundColor: attached ? '#F2F8FF' : '#FAFBFD',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '0 64px',
          }}
        >
          {!attached ? (
            <div style={{ textAlign: 'center', opacity: lerp4(1, 0.35, dragT) }}>
              <div style={{ fontSize: 60, fontWeight: 700, color: C30.text }}>Choose PDF</div>
              <div style={{ fontSize: 44, fontWeight: 500, color: C30.textSec, marginTop: 12 }}>
                Drop your project proposal here
              </div>
            </div>
          ) : (
            <div
              className="v30-elev-soft"
              style={{
                width: '100%',
                backgroundColor: C30.surface,
                borderRadius: 26,
                border: `2.5px solid #B5D4FC`,
                padding: '44px 56px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                transform: `scale(${lerp4(0.96, 1.0, attachPop).toFixed(4)})`,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 36 }}>
                <div
                  style={{
                    width: 108,
                    height: 118,
                    borderRadius: 20,
                    backgroundColor: C30.navy,
                    color: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 36,
                    fontWeight: 800,
                    letterSpacing: '0.04em',
                  }}
                >
                  PDF
                </div>
                <div>
                  <div style={{ fontSize: 60, fontWeight: 700, color: C30.text }}>
                    {LEDIPO_PROJECT.pdfName}
                  </div>
                  <div style={{ fontSize: 44, fontWeight: 500, color: C30.textSec, marginTop: 6 }}>
                    3 phases · 8 tasks detected
                  </div>
                </div>
              </div>
              <div
                style={{
                  backgroundColor: '#E5F5EE',
                  color: '#166749',
                  fontSize: 44,
                  fontWeight: 700,
                  padding: '20px 42px',
                  borderRadius: 99,
                }}
              >
                ✓ Attached
              </div>
            </div>
          )}
        </div>

        {/* Clean Essential Import Options + Action Button (explicit height: 124px) */}
        <div
          style={{
            marginTop: 58,
            height: 124,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 36,
          }}
        >
          <div style={{ display: 'flex', gap: 30 }}>
            {[
              { label: 'Suggest people' },
              { label: 'Add subtasks' },
            ].map((opt) => (
              <div
                key={opt.label}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 20,
                  padding: '26px 40px',
                  borderRadius: 22,
                  backgroundColor: '#F4F8FF',
                  border: `2.5px solid #BCD5FA`,
                  fontSize: 46,
                  fontWeight: 700,
                  color: C30.text,
                }}
              >
                <span
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 11,
                    backgroundColor: C30.navy,
                    color: '#FFFFFF',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 30,
                    fontWeight: 800,
                  }}
                >
                  ✓
                </span>
                {opt.label}
              </div>
            ))}
          </div>

          <div
            style={{
              width: 416,
              height: 124,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: clicked ? C30.cobalt : attached ? C30.navy : '#CBD5E1',
              color: '#FFFFFF',
              fontSize: 50,
              fontWeight: 700,
              borderRadius: 22,
              transform: `scale(${(1 - btnPress * 0.045).toFixed(4)})`,
              whiteSpace: 'nowrap',
            }}
          >
            {clicked ? 'Building plan →' : 'Start import'}
          </div>
        </div>
      </div>

      {/* Smoothly Dragged Proposal PDF Card */}
      {frame >= B30.s5DragStart - 6 && !attached && (
        <div
          className="v30-elev-float"
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            width: 860,
            backgroundColor: C30.surface,
            borderRadius: 30,
            border: `4px solid ${C30.cobalt}`,
            padding: '44px 52px',
            display: 'flex',
            alignItems: 'center',
            gap: 34,
            transform: `translate3d(${docX.toFixed(1)}px, ${docY.toFixed(1)}px, 0) rotate(${docRot.toFixed(
              2,
            )}deg) scale(${docScale.toFixed(4)})`,
            opacity: prog4(frame, B30.s5DragStart - 6, B30.s5DragStart + 8, EASE_V4.linear),
            zIndex: 40,
          }}
        >
          <div
            style={{
              width: 96,
              height: 108,
              borderRadius: 18,
              backgroundColor: C30.navy,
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
            <div style={{ fontSize: 50, fontWeight: 700, color: C30.text }}>{LEDIPO_PROJECT.pdfName}</div>
            <div style={{ fontSize: 38, fontWeight: 500, color: C30.textSec, marginTop: 6 }}>
              LEDIPO Project Proposal
            </div>
          </div>
        </div>
      )}

      {/* Natural Editorial Cursor */}
      <EditorialCursor x={curX} y={curY} pressing={Math.max(0, btnPress)} opacity={curOpacity} />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*  SCENE 6 (00:17–00:23, f1020–f1379): MAIN ATTRACTION                       */
/*  Live Continuous Transformation: PDF -> Typing Groups, Tasks, Subtasks,    */
/*  Portrait Avatars, Statuses & Dates (Zero Sidebar, TV-Readable!)           */
/* -------------------------------------------------------------------------- */

interface Scene6RowSpec {
  groupIdx: number;
  title: string;
  subtask?: string;
  owner: StaffMember['id'];
  status: 'Completed' | 'In progress' | 'To do';
  priority: 'High' | 'Medium';
  due: string;
  typeStart: number;
  subStart?: number;
  avatarStart: number;
  metaStart: number;
}

const SCENE6_GROUPS: Array<{
  title: string;
  color: string;
  openFrame: number;
  typeEnd: number;
  rows: Scene6RowSpec[];
}> = [
  {
    title: 'Event Planning',
    color: C30.groupBlue,
    openFrame: B30.s6Group1Type,
    typeEnd: B30.s6Group1Type + 20,
    rows: [
      {
        groupIdx: 0,
        title: 'Finalize event requirements',
        subtask: 'Prepare venue checklist',
        owner: 'maria',
        status: 'Completed',
        priority: 'High',
        due: 'May 04',
        typeStart: B30.s6Group1Type + 14,
        subStart: B30.s6Subtask1,
        avatarStart: B30.s6AvatarsFly,
        metaStart: B30.s6AvatarsFly + 22,
      },
      {
        groupIdx: 0,
        title: 'Identify participating MSMEs',
        owner: 'daniel',
        status: 'In progress',
        priority: 'High',
        due: 'May 09',
        typeStart: B30.s6Group1Type + 28,
        avatarStart: B30.s6AvatarsFly + 10,
        metaStart: B30.s6AvatarsFly + 30,
      },
      {
        groupIdx: 0,
        title: 'Confirm venue and schedule',
        owner: 'maria',
        status: 'In progress',
        priority: 'Medium',
        due: 'May 12',
        typeStart: B30.s6Group1Type + 42,
        avatarStart: B30.s6AvatarsFly + 18,
        metaStart: B30.s6AvatarsFly + 38,
      },
    ],
  },
  {
    title: 'Event Implementation',
    color: C30.groupViolet,
    openFrame: B30.s6Group2Expand,
    typeEnd: B30.s6Group2Expand + 20,
    rows: [
      {
        groupIdx: 1,
        title: 'Coordinate exhibitor booths',
        subtask: 'Assign 40 MSME booth slots',
        owner: 'maria',
        status: 'To do',
        priority: 'High',
        due: 'May 18',
        typeStart: B30.s6Group2Expand + 12,
        subStart: B30.s6Group2Expand + 36,
        avatarStart: B30.s6AvatarsFly + 26,
        metaStart: B30.s6AvatarsFly + 46,
      },
      {
        groupIdx: 1,
        title: 'Organize promotional activities',
        owner: 'elena',
        status: 'To do',
        priority: 'Medium',
        due: 'May 20',
        typeStart: B30.s6Group2Expand + 26,
        avatarStart: B30.s6AvatarsFly + 34,
        metaStart: B30.s6AvatarsFly + 54,
      },
      {
        groupIdx: 1,
        title: 'Conduct event monitoring',
        owner: 'marco',
        status: 'To do',
        priority: 'Medium',
        due: 'May 22',
        typeStart: B30.s6Group2Expand + 40,
        avatarStart: B30.s6AvatarsFly + 42,
        metaStart: B30.s6AvatarsFly + 62,
      },
    ],
  },
  {
    title: 'Post-Event Evaluation',
    color: C30.groupEmerald,
    openFrame: B30.s6Group3Expand,
    typeEnd: B30.s6Group3Expand + 20,
    rows: [
      {
        groupIdx: 2,
        title: 'Collect participant feedback',
        owner: 'daniel',
        status: 'To do',
        priority: 'Medium',
        due: 'May 25',
        typeStart: B30.s6Group3Expand + 10,
        avatarStart: B30.s6AvatarsFly + 48,
        metaStart: B30.s6AvatarsFly + 68,
      },
      {
        groupIdx: 2,
        title: 'Prepare accomplishment report',
        owner: 'marco',
        status: 'To do',
        priority: 'High',
        due: 'May 28',
        typeStart: B30.s6Group3Expand + 22,
        avatarStart: B30.s6AvatarsFly + 54,
        metaStart: B30.s6AvatarsFly + 74,
      },
    ],
  },
];

export const Scene6Transformation30s: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < B30.s6Start - 10 || frame > B30.s7Start + 24) return null;

  const portalT = prog4(frame, B30.s6Start, B30.s6Start + 24, EASE_V4.morph);
  const pdfMorphT = prog4(frame, B30.s6Start + 6, B30.s6Start + 36, EASE_V4.appleOut);
  const confirmBadgeT = prog4(frame, B30.s6AvatarsFly + 8, B30.s6AvatarsFly + 32, EASE_V4.appleOut);

  // Smooth cinematic camera pullback as Groups 2 & 3 expand below Group 1:
  // Keeps "Event Planning" cleanly anchored below the fixed project header bar with ZERO overlap!
  const zoomOutT = prog4(frame, B30.s6Group2Expand - 10, B30.s6Group3Expand + 42, EASE_V4.cam);
  const tableScale = lerp4(1.03, 0.90, zoomOutT);
  const tableShiftY = lerp4(28, 0, zoomOutT);

  const exitToS7 = prog4(frame, B30.s7Start - 18, B30.s7Start + 14, EASE_V4.morph);

  const colGrid = '1fr 560px 360px 260px 260px';

  return (
    <AbsoluteFill
      style={{
        backgroundColor: C30.canvas,
        clipPath: matchCutInsetClip({ x: 680, y: 560, w: 2480, h: 970, r: 42 }, portalT, V30_WIDTH, V30_HEIGHT),
        WebkitClipPath: matchCutInsetClip({ x: 680, y: 560, w: 2480, h: 970, r: 42 }, portalT, V30_WIDTH, V30_HEIGHT),
        opacity: 1 - exitToS7,
        overflow: 'hidden',
      }}
    >
      {/* Fixed Solid-Backed Top Project Bar (zero collision with expanding groups below!) */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 0,
          height: 228,
          boxSizing: 'border-box',
          backgroundColor: C30.canvas,
          padding: `84px ${GRID30.marginX}px 24px`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          zIndex: 20,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 32 }}>
          <div
            style={{
              backgroundColor: C30.navy,
              color: '#FFFFFF',
              fontSize: 34,
              fontWeight: 800,
              padding: '14px 26px',
              borderRadius: 14,
              letterSpacing: '0.04em',
            }}
          >
            PDF → PLAN
          </div>
          <div style={{ fontSize: 78, fontWeight: 700, color: C30.text, letterSpacing: '-0.025em' }}>
            {LEDIPO_PROJECT.name}
          </div>
          <div
            style={{
              fontSize: 38,
              fontWeight: 600,
              color: C30.textMuted,
              backgroundColor: C30.surface,
              border: `2px solid ${C30.border}`,
              padding: '12px 28px',
              borderRadius: 99,
              opacity: pdfMorphT,
            }}
          >
            {LEDIPO_PROJECT.pdfName}
          </div>
        </div>

        {/* Authentic human-confirmed staffing verification badge */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 18,
            backgroundColor: '#E5F5EE',
            border: '2px solid #A4DEC6',
            color: '#166749',
            padding: '16px 34px',
            borderRadius: 99,
            fontSize: 40,
            fontWeight: 700,
            opacity: confirmBadgeT,
            transform: `translate3d(${lerp4(28, 0, confirmBadgeT).toFixed(1)}px, 0, 0)`,
          }}
        >
          <span>✓</span> Owners confirmed by Office Head
        </div>
      </div>

      {/* Live Generating Authentic eFlow Project Table (Zero Sidebar, Large TV Typography) */}
      <div
        style={{
          position: 'absolute',
          left: GRID30.marginX,
          width: GRID30.contentW,
          top: 256,
          transformOrigin: 'top center',
          transform: `translate3d(0, ${tableShiftY.toFixed(1)}px, 0) scale(${tableScale.toFixed(4)})`,
          display: 'flex',
          flexDirection: 'column',
          gap: 44,
        }}
      >
        {SCENE6_GROUPS.map((group) => {
          const gOpen = prog4(frame, group.openFrame, group.openFrame + 22, EASE_V4.appleOut);
          const gType = prog4(frame, group.openFrame, group.typeEnd, EASE_V4.linear);
          if (gOpen <= 0.01) return null;

          return (
            <div
              key={group.title}
              style={{
                opacity: gOpen,
                transform: `translate3d(0, ${lerp4(48, 0, gOpen).toFixed(1)}px, 0)`,
                display: 'flex',
                flexDirection: 'column',
                gap: 16,
              }}
            >
              {/* Typed Group Title Header */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 18, paddingLeft: 8 }}>
                <span style={{ width: 20, height: 20, borderRadius: 99, backgroundColor: group.color }} />
                <span style={{ fontSize: 56, fontWeight: 700, color: group.color, letterSpacing: '-0.02em' }}>
                  {typedSlice(group.title, gType)}
                </span>
                <span style={{ fontSize: 38, fontWeight: 600, color: C30.textMuted, opacity: gType >= 0.9 ? 1 : 0 }}>
                  {group.rows.length} tasks
                </span>
              </div>

              {/* Bordered Authentic eFlow Table Section */}
              <div
                className="v30-elev-soft"
                style={{
                  backgroundColor: C30.surface,
                  borderRadius: 24,
                  border: `2px solid ${C30.border}`,
                  borderLeft: `16px solid ${group.color}`,
                  overflow: 'hidden',
                }}
              >
                {/* Compact Column Header */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: colGrid,
                    alignItems: 'center',
                    padding: '18px 46px',
                    backgroundColor: '#F8FAFE',
                    borderBottom: `2px solid ${C30.borderSoft}`,
                    fontSize: 34,
                    fontWeight: 600,
                    color: C30.textMuted,
                  }}
                >
                  <div>Task</div>
                  <div style={{ textAlign: 'center' }}>Owner</div>
                  <div style={{ textAlign: 'center' }}>Status</div>
                  <div style={{ textAlign: 'center' }}>Priority</div>
                  <div style={{ textAlign: 'center' }}>Due</div>
                </div>

                {/* Task Rows + Nested Subtasks */}
                {group.rows.map((row, rIdx) => {
                  const rowIn = prog4(frame, row.typeStart - 4, row.typeStart + 14, EASE_V4.appleOut);
                  const rowType = prog4(frame, row.typeStart, row.typeStart + 24, EASE_V4.linear);
                  const subT = row.subStart ? prog4(frame, row.subStart, row.subStart + 22, EASE_V4.appleOut) : 0;
                  const avT = prog4(frame, row.avatarStart, row.avatarStart + 22, EASE_V4.appleOut);
                  const metaT = prog4(frame, row.metaStart, row.metaStart + 18, EASE_V4.snapOut);
                  const staff = LEDIPO_STAFF[row.owner];

                  return (
                    <React.Fragment key={row.title}>
                      <div
                        style={{
                          display: 'grid',
                          gridTemplateColumns: colGrid,
                          alignItems: 'center',
                          padding: '24px 46px',
                          borderBottom:
                            rIdx < group.rows.length - 1 || (row.subtask && subT > 0.05)
                              ? `2px solid ${C30.borderSoft}`
                              : 'none',
                          opacity: rowIn,
                        }}
                      >
                        {/* Rapidly Typed Task Title */}
                        <div style={{ fontSize: 50, fontWeight: 600, color: C30.text, letterSpacing: '-0.015em', whiteSpace: 'nowrap' }}>
                          {typedSlice(row.title, rowType)}
                        </div>

                        {/* Gliding Photographic Portrait Avatar + Name */}
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: 20,
                            opacity: avT,
                            transform: `translate3d(${lerp4(-60, 0, avT).toFixed(1)}px, ${lerp4(-28, 0, avT).toFixed(
                              1,
                            )}px, 0) scale(${lerp4(0.84, 1.0, avT).toFixed(3)})`,
                          }}
                        >
                          <StaffAvatar memberId={row.owner} size={68} ringColor={C30.selected} />
                          <span style={{ fontSize: 42, fontWeight: 600, color: C30.text, whiteSpace: 'nowrap' }}>
                            {staff.name}
                          </span>
                        </div>

                        {/* Status Pill */}
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'center',
                            opacity: metaT,
                            transform: `scale(${lerp4(0.9, 1.0, metaT).toFixed(3)})`,
                          }}
                        >
                          <EflowStatusPill status={row.status} height={62} fontSize={36} minWidth={240} />
                        </div>

                        {/* Priority */}
                        <div style={{ display: 'flex', justifyContent: 'center', opacity: metaT }}>
                          <EflowPriorityLabel priority={row.priority} fontSize={36} />
                        </div>

                        {/* Due Date */}
                        <div style={{ textAlign: 'center', fontSize: 40, fontWeight: 600, color: C30.textSec, opacity: metaT }}>
                          {row.due}
                        </div>
                      </div>

                      {/* Unfolding Nested Subtask Row */}
                      {row.subtask && subT > 0.01 && (
                        <div
                          style={{
                            maxHeight: `${lerp4(0, 96, subT).toFixed(1)}px`,
                            opacity: subT,
                            overflow: 'hidden',
                            backgroundColor: '#F7F9FD',
                            borderBottom: rIdx < group.rows.length - 1 ? `2px solid ${C30.borderSoft}` : 'none',
                          }}
                        >
                          <div
                            style={{
                              display: 'grid',
                              gridTemplateColumns: colGrid,
                              alignItems: 'center',
                              padding: '18px 46px 18px 104px',
                            }}
                          >
                            <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
                              <span style={{ fontSize: 44, fontWeight: 700, color: group.color }}>↳</span>
                              <span style={{ fontSize: 44, fontWeight: 500, color: C30.textSec }}>
                                {row.subtask}
                              </span>
                            </div>
                            <div style={{ textAlign: 'center', fontSize: 38, fontWeight: 500, color: C30.textMuted, opacity: avT }}>
                              {staff.name}
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'center', opacity: metaT }}>
                              <EflowStatusPill
                                status={row.groupIdx === 0 ? 'Completed' : 'To do'}
                                height={52}
                                fontSize={32}
                                minWidth={210}
                              />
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
/*  SCENE 7 (00:23–00:26, f1380–f1559): "Your work. Wherever you go."         */
/*  Clean MacBook (official eFlow logo only) + Real eFlow Mobile Homepage     */
/* -------------------------------------------------------------------------- */

export const Scene7ConnectedDevices30s: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < B30.s7Start - 16 || frame > B30.s8Start + 30) return null;

  const enterT = prog4(frame, B30.s7Start - 10, B30.s7Start + 24, EASE_V4.appleOut);
  const mbMoveT = prog4(frame, B30.s7Start, B30.s7LockChord + 16, EASE_V4.cam);
  const phInT = prog4(frame, B30.s7PhoneEnter, B30.s7LockChord + 20, EASE_V4.appleOut);
  const driftT = prog4(frame, B30.s7Start, B30.s8Start + 12, EASE_V4.linear);

  const mbX = lerp4(-120, -455, mbMoveT);
  const mbY = lerp4(280, 215, mbMoveT);
  const mbScale = lerp4(1.08, 1.0, mbMoveT) * lerp4(1.0, 1.018, driftT);
  const mbRotY = lerp4(2, 7.5, mbMoveT);

  const phX = lerp4(1820, 1140, phInT);
  const phY = lerp4(860, 250, phInT) + Math.sin(driftT * Math.PI) * -12;
  const phRotY = lerp4(-16, -8.5, phInT);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#EFF2F8',
        opacity: enterT,
        overflow: 'hidden',
      }}
    >
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(80% 70% at 50% 24%, #FFFFFF 0%, #F4F6FB 56%, #E8EDF6 100%)',
        }}
      />

      {/* Crisp Upper Sky Headline (148px TV-readable, zero overlap with hardware) */}
      <div
        style={{
          position: 'absolute',
          top: 120,
          left: 0,
          right: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 18,
          zIndex: 10,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 40 }}>
          <OpticalTitle
            words={[
              { text: 'Your', color: C30.text },
              { text: 'work.', color: C30.text },
            ]}
            frame={frame}
            startFrame={B30.s7Start + 4}
            fontSize={148}
            staggerFrames={4}
            durationFrames={26}
          />
          <OpticalTitle
            words={[
              { text: 'Wherever', color: C30.cobalt },
              { text: 'you', color: C30.cobalt },
              { text: 'go.', color: C30.cobalt },
            ]}
            frame={frame}
            startFrame={B30.s7PhoneEnter - 4}
            fontSize={148}
            staggerFrames={4}
            durationFrames={26}
          />
        </div>
      </div>

      {/* Photorealistic Plinth Hardware Stage */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          perspective: '4200px',
        }}
      >
        {/* MacBook Pro Silver — Clean Daylight Screen with Official eFlow Logo Centered (NO dashboard/table) */}
        <div
          style={{
            position: 'absolute',
            width: 2420,
            transform: `translate3d(${mbX.toFixed(1)}px, ${mbY.toFixed(1)}px, 0) scale(${mbScale.toFixed(
              4,
            )}) rotateY(${mbRotY.toFixed(2)}deg)`,
            filter: 'drop-shadow(0 54px 86px rgba(10, 16, 40, 0.16))',
          }}
        >
          <Img
            src={staticFile('v30s/devices/plinth-macbook-logo.png')}
            style={{ width: '100%', height: 'auto', display: 'block' }}
          />
        </div>

        {/* iPhone 18 Pro Black — Authentic eFlow Mobile Homepage (HomeHero + HeroRings + Needs your decision) */}
        <div
          style={{
            position: 'absolute',
            width: 960,
            transform: `translate3d(${phX.toFixed(1)}px, ${phY.toFixed(1)}px, 120px) rotateY(${phRotY.toFixed(
              2,
            )}deg)`,
            opacity: prog4(frame, B30.s7PhoneEnter - 2, B30.s7PhoneEnter + 14, EASE_V4.linear),
            filter: 'drop-shadow(0 64px 96px rgba(10, 16, 40, 0.22))',
          }}
        >
          <Img
            src={staticFile('v30s/devices/plinth-mobile-home.png')}
            style={{ width: '100%', height: 'auto', display: 'block' }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*  SCENE 8 (00:26–00:30, f1560–f1799): Brand Finale + Seamless Loop Bridge   */
/*  Matches exact background & expanding cobalt ring of Frame 0 (f1799 -> f0) */
/* -------------------------------------------------------------------------- */

const PlatformIconWeb = () => (
  <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
    <path d="M2 12h20" />
  </svg>
);

const PlatformIconAndroid = () => (
  <svg width="64" height="64" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.523 15.341a1 1 0 1 1 0-2 1 1 0 0 1 0 2m-11.046 0a1 1 0 1 1 0-2 1 1 0 0 1 0 2m11.405-6.02 1.997-3.46a.416.416 0 0 0-.152-.567.416.416 0 0 0-.568.152L17.122 8.95C15.616 8.262 13.866 7.875 12 7.875s-3.616.387-5.122 1.075L4.84 5.446a.416.416 0 0 0-.568-.152.416.416 0 0 0-.152.567l1.997 3.46C2.688 11.186.343 14.658 0 18.761h24c-.344-4.103-2.688-7.575-6.118-9.44" />
  </svg>
);

const PlatformIconApple = () => (
  <svg width="60" height="64" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.32c.67-.81 1.12-1.94 1-3.07-.96.04-2.13.64-2.82 1.45-.61.7-.115 1.85-.99 2.96 1.07.08 2.15-.53 2.81-1.34z" />
  </svg>
);

export const Scene8FinaleLoop30s: React.FC<{
  frame: number;
  includePlatformLine?: boolean;
}> = ({ frame, includePlatformLine = true }) => {
  if (frame < B30.s8Start - 4) return null;

  // Smooth circular portal reveal into Midnight Navy
  const portalT = prog4(frame, B30.s8Start, B30.s8Start + 28, EASE_V4.morph);
  const portalRadius = lerp4(0, Math.hypot(V30_WIDTH, V30_HEIGHT) * 0.56, portalT);

  const logoInT = prog4(frame, B30.s8Start + 10, B30.s8Start + 44, EASE_V4.appleOut);
  const ruleT = prog4(frame, B30.s8Tagline - 12, B30.s8Tagline + 12, EASE_V4.appleOut);
  const platInT = prog4(frame, B30.s8Platforms - 8, B30.s8Platforms + 24, EASE_V4.appleOut);

  // Seamless Loop Bridge (f1742 -> f1799):
  // Copy dissolves cleanly while the circular blue "o" ring centers at (1920, 1080)
  // and expands smoothly to r = 260px at f1799 — pixel-matched to Scene 1 Frame 0!
  const loopPrepT = prog4(frame, B30.s8LoopPrep, B30.end - 1, EASE_V4.cam);
  const copyOut = 1 - prog4(frame, B30.s8LoopPrep, B30.s8LoopPrep + 26, EASE_V4.appleOut);
  const wordmarkOut = 1 - prog4(frame, B30.s8LoopPrep + 10, B30.s8LoopPrep + 34, EASE_V4.appleOut);

  // Position of the blue "o" in centered 234px-tall eFlow logo is ~(+95px, -110px) from screen center
  const ringCx = lerp4(V30_WIDTH / 2 + 95, V30_WIDTH / 2, loopPrepT);
  const ringCy = lerp4(V30_HEIGHT / 2 - 110, V30_HEIGHT / 2, loopPrepT);
  const ringR = lerp4(54, 260, loopPrepT);
  const ringOpacity = prog4(frame, B30.s8LoopPrep + 4, B30.s8LoopPrep + 20, EASE_V4.appleOut) * 0.92;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: C30.midnight,
        clipPath: `circle(${portalRadius.toFixed(1)}px at 50% 50%)`,
        WebkitClipPath: `circle(${portalRadius.toFixed(1)}px at 50% 50%)`,
        overflow: 'hidden',
      }}
    >
      {/* Pixel-identical Midnight Navy radial canvas to Scene 1 Frame 0! */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(58% 54% at 50% 46%, #13204C 0%, #0A1028 62%, #060918 100%)',
        }}
      />

      {/* Center Editorial Brand Lockup */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          paddingBottom: 120,
        }}
      >
        {/* Official eFlow Light Wordmark */}
        <div
          style={{
            overflow: 'hidden',
            padding: '20px 16px',
            opacity: wordmarkOut,
            transform: `scale(${lerp4(1.0, 0.96, 1 - wordmarkOut).toFixed(4)})`,
          }}
        >
          <div
            style={{
              transform: `translate3d(0, ${lerp4(110, 0, logoInT).toFixed(1)}px, 0)`,
              opacity: Math.min(1, logoInT * 2),
              filter: logoInT < 0.7 ? `blur(${lerp4(14, 0, logoInT / 0.7).toFixed(1)}px)` : undefined,
            }}
          >
            <Img
              src={staticFile('brand/eflow-light.svg')}
              style={{ height: 234, width: 'auto', display: 'block' }}
            />
          </div>
        </div>

        {/* Crisp Hairline Divider */}
        <div
          style={{
            marginTop: 58,
            marginBottom: 52,
            height: 3,
            width: 164,
            borderRadius: 99,
            backgroundColor: 'rgba(148, 186, 255, 0.36)',
            transform: `scaleX(${ruleT.toFixed(4)})`,
            opacity: copyOut,
          }}
        />

        {/* "Make everything flow." */}
        <div style={{ opacity: copyOut, transform: `translate3d(0, ${lerp4(0, 32, 1 - copyOut).toFixed(1)}px, 0)` }}>
          <OpticalTitle
            words={[
              { text: 'Make', color: '#FFFFFF' },
              { text: 'everything', color: '#FFFFFF' },
              { text: 'flow.', color: C30.cobaltBright },
            ]}
            frame={frame}
            startFrame={B30.s8Tagline - 4}
            mode="masked-words"
            fontSize={132}
            baseWeight={600}
            staggerFrames={4}
            durationFrames={28}
          />
        </div>

        {/* "Available on" + Large Crisp Vector Platform Icons (Web · Android · iOS) */}
        {includePlatformLine && (
          <div
            style={{
              position: 'absolute',
              bottom: 152,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 40,
              opacity: platInT * copyOut,
              transform: `translate3d(0, ${(lerp4(36, 0, platInT) + lerp4(0, 36, 1 - copyOut)).toFixed(1)}px, 0)`,
            }}
          >
            <div
              style={{
                fontSize: 46,
                fontWeight: 600,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: '#8FB2EA',
              }}
            >
              Available on
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 80 }}>
              {[
                { label: 'Web', icon: <PlatformIconWeb /> },
                { label: 'Android', icon: <PlatformIconAndroid /> },
                { label: 'iOS', icon: <PlatformIconApple /> },
              ].map((p) => (
                <div
                  key={p.label}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 28,
                    padding: '28px 58px',
                    borderRadius: 999,
                    backgroundColor: 'rgba(255, 255, 255, 0.08)',
                    border: '2.5px solid rgba(180, 208, 255, 0.28)',
                    color: '#FFFFFF',
                  }}
                >
                  <span style={{ color: C30.cobaltBright, display: 'inline-flex', alignItems: 'center' }}>
                    {p.icon}
                  </span>
                  <span style={{ fontSize: 58, fontWeight: 600, letterSpacing: '-0.01em' }}>{p.label}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Seamless Loop Ring emerging from the eFlow "o" and expanding to exact Frame 0 coordinates! */}
      {ringOpacity > 0.01 && (
        <svg
          width={V30_WIDTH}
          height={V30_HEIGHT}
          viewBox={`0 0 ${V30_WIDTH} ${V30_HEIGHT}`}
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
        >
          <circle
            cx={ringCx}
            cy={ringCy}
            r={ringR}
            fill="none"
            stroke={C30.cobalt}
            strokeWidth={18}
            strokeOpacity={ringOpacity}
          />
        </svg>
      )}
    </AbsoluteFill>
  );
};
