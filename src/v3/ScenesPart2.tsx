import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { BEATS, PALETTE } from './timeline';
import { EASE, lerp, prog } from './easing';
import { KineticHeadline, MaskedCaption } from './KineticType';
import { StudioDevices3D } from './StudioDevices3D';

/* -------------------------------------------------------------------------- */
/*  SCENE 4 (9.53–15.09s): Signature AI Project Decomposer -> Live Main Table */
/* -------------------------------------------------------------------------- */

export const Scene4DecomposerToTable: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < BEATS.s4Start - 16 || frame > BEATS.s5Start + 18) return null;

  const enterT = prog(frame, BEATS.s4Start - 12, BEATS.s4Start + 16, EASE.appleOut);
  const chromeInT = prog(frame, BEATS.s4Start + 4, BEATS.s4Start + 46, EASE.appleOut);

  // Proposal fragments physically gliding from outline positions -> locked Main Table coordinates
  const morph1T = prog(frame, BEATS.s4Start + 6, BEATS.group1Lock + 8, EASE.morph);
  const g1CardT = prog(frame, BEATS.group1Lock - 8, BEATS.group1Lock + 24, EASE.appleOut);
  const sub1Unfold = prog(frame, BEATS.group1Lock + 12, BEATS.group1Lock + 42, EASE.appleOut);

  const morph2T = prog(frame, BEATS.group1Lock + 26, BEATS.group2Lock + 4, EASE.morph);
  const g2CardT = prog(frame, BEATS.group2Lock - 8, BEATS.group2Lock + 22, EASE.appleOut);
  const sub2Unfold = prog(frame, BEATS.group2Lock + 8, BEATS.group2Lock + 34, EASE.appleOut);

  // Column-by-column structured population on BEATS.columnsFill (f746)
  const colOwnerT = prog(frame, BEATS.columnsFill, BEATS.columnsFill + 20, EASE.snapOut);
  const colStatusT = prog(frame, BEATS.columnsFill + 8, BEATS.columnsFill + 26, EASE.snapOut);
  const colDueT = prog(frame, BEATS.columnsFill + 16, BEATS.columnsFill + 34, EASE.snapOut);
  const colPrioT = prog(frame, BEATS.columnsFill + 24, BEATS.columnsFill + 42, EASE.snapOut);
  const colDepT = prog(frame, BEATS.columnsFill + 32, BEATS.columnsFill + 48, EASE.snapOut);

  // Committed macro push onto Dependencies of "Schedule the build" on BEATS.macroPush (f799)
  const macroInT = prog(frame, BEATS.macroPush, BEATS.macroPush + 34, EASE.camera);
  const macroOutT = prog(frame, BEATS.s5Start - 22, BEATS.s5Start + 8, EASE.morph);

  const camScale = lerp(1.0, 1.36, macroInT) * lerp(1.0, 0.90, macroOutT);
  // Pan smoothly so BOTH "Schedule the build" (left) AND Dependencies popover (right) stay fully in frame
  const camX = lerp(0, -138, macroInT) * (1 - macroOutT * 0.7);
  const camY = lerp(0, -148, macroInT) * (1 - macroOutT * 0.7);

  // Dependencies popover choreography
  const popOpenT = prog(frame, BEATS.macroPush + 12, BEATS.macroPush + 28, EASE.snapOut);
  const popCloseT = prog(frame, BEATS.depSave + 8, BEATS.depSave + 22, EASE.appleOut);
  const popVisible = popOpenT * (1 - popCloseT);

  const depChecked = frame >= BEATS.depSelect;
  const depCheckPop = prog(frame, BEATS.depSelect, BEATS.depSelect + 14, EASE.softBack);
  const depSaved = frame >= BEATS.depSave;
  const savePress =
    prog(frame, BEATS.depSave - 4, BEATS.depSave + 2, EASE.snapOut) -
    prog(frame, BEATS.depSave + 2, BEATS.depSave + 10, EASE.appleOut);
  const waitingPop = prog(frame, BEATS.depSave + 4, BEATS.depSave + 22, EASE.softBack);

  // "From ideas to execution." editorial caption fades out gracefully as macro push commits
  const headerOut = prog(frame, BEATS.macroPush - 8, BEATS.macroPush + 16, EASE.appleOut);

  const sceneOpacity =
    enterT * (1 - prog(frame, BEATS.s5Start - 6, BEATS.s5Start + 12, EASE.linear));

  // Column grid template matching real eFlow Main Table
  const gridCols = 'minmax(290px, 1.45fr) 215px 128px 148px 128px 205px';

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PALETTE.canvas,
        opacity: sceneOpacity,
        overflow: 'hidden',
      }}
    >
      {/* Editorial Top Header Margin ("From ideas to execution.") */}
      <div
        style={{
          position: 'absolute',
          top: 30,
          left: 88,
          right: 88,
          display: 'flex',
          alignItems: 'baseline',
          justifyContent: 'space-between',
          opacity: 1 - headerOut,
          transform: `translate3d(0, ${lerp(0, -24, headerOut)}px, 0)`,
          zIndex: 10,
        }}
      >
        <KineticHeadline
          words={[
            { text: 'From', color: PALETTE.ink },
            { text: 'ideas', color: PALETTE.ink },
            { text: 'to', color: PALETTE.inkMuted },
            { text: 'execution.', color: PALETTE.cobalt },
          ]}
          frame={frame}
          startFrame={BEATS.s4Start + 4}
          staggerFrames={4}
          durationFrames={28}
          fontSize={44}
          align="left"
        />

        <MaskedCaption
          frame={frame}
          startFrame={BEATS.s4Start + 16}
          style={{
            fontSize: 16,
            fontWeight: 600,
            color: PALETTE.inkMuted,
            display: 'flex',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <span style={{ color: PALETTE.cobalt }}>●</span> Community Garden Pilot.pdf → Structured Main table
        </MaskedCaption>
      </div>

      {/* Camera Rig wrapping the Authentic eFlow Workspace */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: 102,
          width: 1744,
          height: 928,
          marginLeft: -872,
          transformOrigin: 'center center',
          transform: `translate3d(${camX.toFixed(1)}px, ${camY.toFixed(1)}px, 0) scale(${camScale.toFixed(4)})`,
        }}
      >
        {/* Main eFlow Application Shell */}
        <div
          className="v3-shadow-hero"
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 22,
            border: `1.5px solid ${PALETTE.border}`,
            backgroundColor: '#F4F6FB',
            display: 'flex',
            overflow: 'hidden',
          }}
        >
          {/* Authentic Left Sidebar */}
          <div
            style={{
              width: 236,
              backgroundColor: '#FFFFFF',
              borderRight: `1px solid ${PALETTE.borderSoft}`,
              padding: '28px 20px',
              display: 'flex',
              flexDirection: 'column',
              gap: 32,
              opacity: chromeInT,
              transform: `translate3d(${lerp(-36, 0, chromeInT).toFixed(1)}px, 0, 0)`,
              flexShrink: 0,
            }}
          >
            <Img src={staticFile('brand/eflow-navy.svg')} style={{ height: 28, width: 'auto', alignSelf: 'flex-start', marginLeft: 8 }} />

            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {['Home', 'My Work', 'Inbox', 'Projects', 'More'].map((item) => {
                const active = item === 'Projects';
                return (
                  <div
                    key={item}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 12,
                      padding: '11px 14px',
                      borderRadius: 11,
                      backgroundColor: active ? '#EAF2FF' : 'transparent',
                      color: active ? PALETTE.navy : PALETTE.inkMuted,
                      fontWeight: active ? 700 : 600,
                      fontSize: 16,
                    }}
                  >
                    <span
                      style={{
                        width: 7,
                        height: 7,
                        borderRadius: 2,
                        backgroundColor: active ? PALETTE.cobalt : '#A0AEC0',
                      }}
                    />
                    {item}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Workspace Content Area */}
          <div style={{ flex: 1, padding: '26px 40px 36px', position: 'relative' }}>
            {/* Top Project Chrome */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                opacity: chromeInT,
                transform: `translate3d(0, ${lerp(-18, 0, chromeInT).toFixed(1)}px, 0)`,
              }}
            >
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, color: PALETTE.inkMuted }}>← All projects</div>
                <div style={{ fontSize: 34, fontWeight: 700, color: PALETTE.ink, marginTop: 6, letterSpacing: '-0.02em' }}>
                  Community Garden Pilot
                </div>
                <div
                  style={{
                    display: 'flex',
                    gap: 28,
                    marginTop: 18,
                    borderBottom: `1px solid ${PALETTE.borderSoft}`,
                    paddingBottom: 12,
                    fontSize: 15,
                    fontWeight: 600,
                    color: PALETTE.inkMuted,
                  }}
                >
                  <span
                    style={{
                      color: PALETTE.navy,
                      fontWeight: 700,
                      borderBottom: `3px solid ${PALETTE.navy}`,
                      paddingBottom: 12,
                      marginBottom: -13,
                    }}
                  >
                    Main table
                  </span>
                  <span>Board</span>
                  <span>Gantt</span>
                  <span>Calendar</span>
                  <span>Project Dashboard</span>
                  <span>Offices</span>
                </div>
              </div>

              <div
                style={{
                  backgroundColor: PALETTE.navy,
                  color: '#FFFFFF',
                  fontSize: 15,
                  fontWeight: 700,
                  padding: '11px 22px',
                  borderRadius: 11,
                }}
              >
                Import PDF
              </div>
            </div>

            {/* ================= GROUP 1: PLAN THE PILOT ================= */}
            <div style={{ marginTop: 28 }}>
              {/* Group 1 Header — glides smoothly from proposal outline into locked table group header */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  marginBottom: 12,
                  transform: `translate3d(${lerp(220, 0, morph1T).toFixed(1)}px, ${lerp(56, 0, morph1T).toFixed(1)}px, 0)`,
                }}
              >
                <span style={{ width: 10, height: 10, borderRadius: 99, backgroundColor: PALETTE.cobalt }} />
                <span style={{ fontSize: 21, fontWeight: 700, color: PALETTE.cobalt }}>Plan the pilot</span>
                <span
                  style={{
                    fontSize: 13,
                    fontWeight: 600,
                    color: PALETTE.inkMuted,
                    backgroundColor: '#E9EEF8',
                    padding: '4px 11px',
                    borderRadius: 99,
                    opacity: g1CardT,
                  }}
                >
                  1 task · 1 subtask
                </span>
              </div>

              {/* Group 1 Table Container (materializes cleanly around locked rows with zero mid-flight clipping) */}
              <div
                style={{
                  backgroundColor: `rgba(255, 255, 255, ${g1CardT.toFixed(3)})`,
                  borderRadius: 16,
                  border: `1px solid rgba(214, 222, 237, ${g1CardT.toFixed(3)})`,
                  borderLeft: `6px solid rgba(0, 115, 234, ${g1CardT.toFixed(3)})`,
                  boxShadow: g1CardT > 0.2 ? `0 8px 24px -8px rgba(10, 16, 40, ${(0.07 * g1CardT).toFixed(3)})` : 'none',
                }}
              >
                {/* Column Header Strip */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: gridCols,
                    alignItems: 'center',
                    padding: '12px 24px',
                    backgroundColor: '#F7F9FD',
                    borderBottom: `1px solid ${PALETTE.borderSoft}`,
                    borderRadius: '0 16px 0 0',
                    fontSize: 13,
                    fontWeight: 700,
                    color: PALETTE.inkMuted,
                    opacity: g1CardT,
                  }}
                >
                  <div>Task</div>
                  <div>Owner</div>
                  <div>Status</div>
                  <div>Due date</div>
                  <div>Priority</div>
                  <div>Dependencies</div>
                </div>

                {/* Task Row 1: Confirm site scope */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: gridCols,
                    alignItems: 'center',
                    padding: '19px 24px',
                    borderBottom: `1px solid rgba(229, 235, 245, ${g1CardT.toFixed(3)})`,
                  }}
                >
                  {/* Task Name (physically transforms from proposal bullet) */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      transform: `translate3d(${lerp(220, 0, morph1T).toFixed(1)}px, ${lerp(42, 0, morph1T).toFixed(1)}px, 0)`,
                    }}
                  >
                    <span style={{ fontSize: 19, fontWeight: 700, color: PALETTE.ink }}>Confirm site scope</span>
                    <span
                      style={{
                        fontSize: 12,
                        fontWeight: 700,
                        color: PALETTE.navy,
                        backgroundColor: '#EEF2FA',
                        padding: '2px 8px',
                        borderRadius: 6,
                        opacity: sub1Unfold,
                      }}
                    >
                      1
                    </span>
                  </div>

                  {/* Owner */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      opacity: colOwnerT,
                      transform: `translate3d(0, ${lerp(10, 0, colOwnerT).toFixed(1)}px, 0)`,
                    }}
                  >
                    <span
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: 99,
                        backgroundColor: '#E3ECFF',
                        color: PALETTE.navy,
                        fontSize: 11,
                        fontWeight: 800,
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      SC
                    </span>
                    <span style={{ fontSize: 15, fontWeight: 600, color: PALETTE.inkBody }}>Site Coordinator</span>
                  </div>

                  {/* Status */}
                  <div style={{ opacity: colStatusT, transform: `scale(${lerp(0.9, 1, colStatusT).toFixed(3)})`, transformOrigin: 'left center' }}>
                    <span
                      style={{
                        backgroundColor: PALETTE.cobaltSoft,
                        color: PALETTE.cobalt,
                        fontSize: 14,
                        fontWeight: 700,
                        padding: '6px 14px',
                        borderRadius: 99,
                      }}
                    >
                      To do
                    </span>
                  </div>

                  {/* Due date */}
                  <div
                    style={{
                      fontSize: 15,
                      fontWeight: 600,
                      color: PALETTE.inkBody,
                      opacity: colDueT,
                      transform: `translate3d(0, ${lerp(8, 0, colDueT).toFixed(1)}px, 0)`,
                    }}
                  >
                    Jan 10, 2027
                  </div>

                  {/* Priority */}
                  <div style={{ opacity: colPrioT, transform: `scale(${lerp(0.88, 1, colPrioT).toFixed(3)})`, transformOrigin: 'left center' }}>
                    <span
                      style={{
                        backgroundColor: PALETTE.highBg,
                        color: PALETTE.highText,
                        fontSize: 14,
                        fontWeight: 700,
                        padding: '6px 16px',
                        borderRadius: 99,
                      }}
                    >
                      High
                    </span>
                  </div>

                  {/* Dependencies */}
                  <div style={{ fontSize: 14, fontWeight: 600, color: PALETTE.inkMuted, opacity: colDepT }}>
                    No prerequisites
                  </div>
                </div>

                {/* Nested Subtask 1: Walk the site */}
                <div
                  style={{
                    maxHeight: `${lerp(0, 62, sub1Unfold).toFixed(1)}px`,
                    opacity: sub1Unfold,
                    overflow: 'hidden',
                    backgroundColor: '#F9FBFE',
                    borderRadius: '0 0 16px 0',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '16px 28px 16px 42px',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span style={{ color: PALETTE.cobalt, fontSize: 18, fontWeight: 700 }}>↳</span>
                      <span style={{ fontSize: 17, fontWeight: 600, color: PALETTE.inkBody }}>Walk the site</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 16, opacity: colOwnerT }}>
                      <span style={{ fontSize: 14, fontWeight: 600, color: PALETTE.inkMuted }}>Site Coordinator</span>
                      <span
                        style={{
                          fontSize: 13,
                          fontWeight: 700,
                          color: PALETTE.navy,
                          backgroundColor: '#E9F0FB',
                          padding: '5px 12px',
                          borderRadius: 99,
                        }}
                      >
                        To do
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ================= GROUP 2: PREPARE LAUNCH ================= */}
            <div style={{ marginTop: 30, position: 'relative' }}>
              {/* Group 2 Header */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  marginBottom: 12,
                  opacity: prog(frame, BEATS.group1Lock + 16, BEATS.group1Lock + 36, EASE.appleOut),
                  transform: `translate3d(${lerp(220, 0, morph2T).toFixed(1)}px, ${lerp(34, 0, morph2T).toFixed(1)}px, 0)`,
                }}
              >
                <span style={{ width: 10, height: 10, borderRadius: 99, backgroundColor: PALETTE.violet }} />
                <span style={{ fontSize: 21, fontWeight: 700, color: PALETTE.violet }}>Prepare launch</span>
                <span
                  style={{
                    fontSize: 13,
                    fontWeight: 600,
                    color: PALETTE.inkMuted,
                    backgroundColor: '#E9EEF8',
                    padding: '4px 11px',
                    borderRadius: 99,
                    opacity: g2CardT,
                  }}
                >
                  1 task · 1 subtask
                </span>
              </div>

              {/* Group 2 Table Container (materializes cleanly around locked rows, overflow visible for popover) */}
              <div
                style={{
                  backgroundColor: `rgba(255, 255, 255, ${g2CardT.toFixed(3)})`,
                  borderRadius: 16,
                  border: `1px solid rgba(214, 222, 237, ${g2CardT.toFixed(3)})`,
                  borderLeft: `6px solid rgba(123, 97, 255, ${g2CardT.toFixed(3)})`,
                  boxShadow: g2CardT > 0.2 ? `0 8px 24px -8px rgba(10, 16, 40, ${(0.07 * g2CardT).toFixed(3)})` : 'none',
                  position: 'relative',
                }}
              >
                {/* Column Header Strip */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: gridCols,
                    alignItems: 'center',
                    padding: '12px 24px',
                    backgroundColor: '#F7F9FD',
                    borderBottom: `1px solid ${PALETTE.borderSoft}`,
                    borderRadius: '0 16px 0 0',
                    fontSize: 13,
                    fontWeight: 700,
                    color: PALETTE.inkMuted,
                    opacity: g2CardT,
                  }}
                >
                  <div>Task</div>
                  <div>Owner</div>
                  <div>Status</div>
                  <div>Due date</div>
                  <div>Priority</div>
                  <div>Dependencies</div>
                </div>

                {/* Task Row 2: Schedule the build */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: gridCols,
                    alignItems: 'center',
                    padding: '19px 24px',
                    borderBottom: `1px solid rgba(229, 235, 245, ${g2CardT.toFixed(3)})`,
                    backgroundColor: macroInT > 0.3 && !depSaved ? 'rgba(240, 246, 255, 0.55)' : 'transparent',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      opacity: prog(frame, BEATS.group1Lock + 20, BEATS.group1Lock + 40, EASE.appleOut),
                      transform: `translate3d(${lerp(220, 0, morph2T).toFixed(1)}px, ${lerp(24, 0, morph2T).toFixed(1)}px, 0)`,
                    }}
                  >
                    <span style={{ fontSize: 19, fontWeight: 700, color: PALETTE.ink }}>Schedule the build</span>
                    <span
                      style={{
                        fontSize: 12,
                        fontWeight: 700,
                        color: PALETTE.navy,
                        backgroundColor: '#EEF2FA',
                        padding: '2px 8px',
                        borderRadius: 6,
                        opacity: sub2Unfold,
                      }}
                    >
                      1
                    </span>
                  </div>

                  {/* Owner: Build Lead */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      opacity: colOwnerT,
                      transform: `translate3d(0, ${lerp(10, 0, colOwnerT).toFixed(1)}px, 0)`,
                    }}
                  >
                    <span
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: 99,
                        backgroundColor: '#ECE8FF',
                        color: '#4C1D95',
                        fontSize: 11,
                        fontWeight: 800,
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      BL
                    </span>
                    <span style={{ fontSize: 15, fontWeight: 600, color: PALETTE.inkBody }}>Build Lead</span>
                  </div>

                  {/* Status */}
                  <div style={{ opacity: colStatusT }}>
                    <span
                      style={{
                        backgroundColor: PALETTE.cobaltSoft,
                        color: PALETTE.cobalt,
                        fontSize: 14,
                        fontWeight: 700,
                        padding: '6px 14px',
                        borderRadius: 99,
                      }}
                    >
                      To do
                    </span>
                  </div>

                  {/* Due date */}
                  <div style={{ fontSize: 15, fontWeight: 600, color: PALETTE.inkBody, opacity: colDueT }}>
                    Jan 16, 2027
                  </div>

                  {/* Priority */}
                  <div style={{ opacity: colPrioT }}>
                    <span
                      style={{
                        backgroundColor: PALETTE.medBg,
                        color: PALETTE.medText,
                        fontSize: 14,
                        fontWeight: 700,
                        padding: '6px 16px',
                        borderRadius: 99,
                      }}
                    >
                      Medium
                    </span>
                  </div>

                  {/* Dependencies Interactive Cell */}
                  <div style={{ position: 'relative', opacity: colDepT }}>
                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                        padding: '7px 14px',
                        borderRadius: 10,
                        fontSize: 14,
                        fontWeight: 700,
                        backgroundColor: depSaved ? '#E6EDFF' : popVisible > 0.2 ? '#EDF5FF' : '#F3F6FB',
                        color: depSaved ? PALETTE.navy : popVisible > 0.2 ? PALETTE.cobalt : PALETTE.inkMuted,
                        border: `1.5px solid ${depSaved ? '#BACBFF' : popVisible > 0.2 ? PALETTE.cobalt : PALETTE.border}`,
                        transform: depSaved ? `scale(${lerp(0.92, 1.0, waitingPop).toFixed(3)})` : 'none',
                      }}
                    >
                      {depSaved ? 'Waiting for 1 task' : 'Depends on ▾'}
                    </div>

                    {/* Authentic Planner Dependencies Popover */}
                    {popVisible > 0.01 && (
                      <div
                        className="v3-shadow-float"
                        style={{
                          position: 'absolute',
                          right: 0,
                          top: 48,
                          width: 340,
                          backgroundColor: '#FFFFFF',
                          borderRadius: 16,
                          border: `1.5px solid ${PALETTE.border}`,
                          padding: '16px 18px',
                          zIndex: 40,
                          opacity: popVisible,
                          transformOrigin: 'top right',
                          transform: `translate3d(0, ${lerp(-10, 0, popVisible).toFixed(1)}px, 0) scale(${lerp(0.95, 1, popVisible).toFixed(4)})`,
                        }}
                      >
                        <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: PALETTE.inkMuted }}>
                          Depends on
                        </div>

                        {/* Prerequisite Option Row */}
                        <div
                          style={{
                            marginTop: 12,
                            padding: '12px 14px',
                            borderRadius: 11,
                            border: `1.5px solid ${depChecked ? PALETTE.cobalt : PALETTE.borderSoft}`,
                            backgroundColor: depChecked ? '#EEF5FF' : '#F9FBFE',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 12,
                          }}
                        >
                          <div
                            style={{
                              width: 20,
                              height: 20,
                              borderRadius: 6,
                              backgroundColor: depChecked ? PALETTE.cobalt : '#FFFFFF',
                              border: `2px solid ${depChecked ? PALETTE.cobalt : '#94A3B8'}`,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              color: '#FFFFFF',
                              fontSize: 13,
                              fontWeight: 800,
                              transform: depChecked ? `scale(${lerp(0.75, 1, depCheckPop).toFixed(3)})` : 'none',
                            }}
                          >
                            {depChecked ? '✓' : ''}
                          </div>
                          <div>
                            <div style={{ fontSize: 15, fontWeight: 700, color: PALETTE.ink }}>Confirm site scope</div>
                            <div style={{ fontSize: 12, color: PALETTE.inkMuted, marginTop: 1 }}>Plan the pilot · Jan 10</div>
                          </div>
                        </div>

                        {/* Save Dependencies Button */}
                        <div style={{ marginTop: 14, display: 'flex', justifyContent: 'flex-end' }}>
                          <div
                            style={{
                              backgroundColor: PALETTE.navy,
                              color: '#FFFFFF',
                              fontSize: 14,
                              fontWeight: 700,
                              padding: '9px 18px',
                              borderRadius: 9,
                              transform: `scale(${(1 - savePress * 0.05).toFixed(4)})`,
                            }}
                          >
                            Save dependencies
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Nested Subtask 2: Book the volunteer crew */}
                <div
                  style={{
                    maxHeight: `${lerp(0, 62, sub2Unfold).toFixed(1)}px`,
                    opacity: sub2Unfold,
                    overflow: 'hidden',
                    backgroundColor: '#F9FBFE',
                    borderRadius: '0 0 16px 0',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '16px 28px 16px 42px',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span style={{ color: PALETTE.violet, fontSize: 18, fontWeight: 700 }}>↳</span>
                      <span style={{ fontSize: 17, fontWeight: 600, color: PALETTE.inkBody }}>Book the volunteer crew</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 16, opacity: colOwnerT }}>
                      <span style={{ fontSize: 14, fontWeight: 600, color: PALETTE.inkMuted }}>Build Lead</span>
                      <span
                        style={{
                          fontSize: 13,
                          fontWeight: 700,
                          color: PALETTE.navy,
                          backgroundColor: '#E9F0FB',
                          padding: '5px 12px',
                          borderRadius: 99,
                        }}
                      >
                        To do
                      </span>
                    </div>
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
/*  SCENE 5 (15.09–17.53s): "Your work. Wherever you go." (3D Studio Reveal)  */
/* -------------------------------------------------------------------------- */

export const Scene5ConnectedDevices: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < BEATS.s5Start - 12 || frame > BEATS.s6Start + 28) return null;

  const enterT = prog(frame, BEATS.s5Start - 8, BEATS.s5Start + 14, EASE.appleOut);
  const exitLiftT = prog(frame, BEATS.s6Start - 4, BEATS.s6Start + 24, EASE.morph);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#F2F3F0',
        opacity: enterT,
        overflow: 'hidden',
      }}
    >
      {/* Subtle Architectural Studio Cyclorama Wash (matches 3D floor #F2F3F0 cleanly) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(80% 65% at 50% 20%, rgba(255, 255, 255, 0.92) 0%, rgba(242, 243, 240, 0.98) 65%, #EAECE8 100%)',
        }}
      />

      {/* Three.js PBR Studio Hardware Scene (MacBook Pro + iPhone 15 Pro Max) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `translate3d(0, ${lerp(0, -32, exitLiftT).toFixed(1)}px, 0) scale(${lerp(1, 0.96, exitLiftT).toFixed(4)})`,
        }}
      >
        <StudioDevices3D frame={frame} />
      </div>

      {/* Crisp Editorial Studio Typography in Upper Sky Band */}
      <div
        style={{
          position: 'absolute',
          top: 56,
          left: 0,
          right: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 8,
          opacity: 1 - exitLiftT,
          transform: `translate3d(0, ${lerp(0, -24, exitLiftT).toFixed(1)}px, 0)`,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 18 }}>
          <KineticHeadline
            words={[
              { text: 'Your', color: PALETTE.ink },
              { text: 'work.', color: PALETTE.ink },
            ]}
            frame={frame}
            startFrame={BEATS.s5Start + 4}
            staggerFrames={5}
            durationFrames={28}
            fontSize={64}
          />
          <KineticHeadline
            words={[
              { text: 'Wherever', color: PALETTE.cobalt },
              { text: 'you', color: PALETTE.cobalt },
              { text: 'go.', color: PALETTE.cobalt },
            ]}
            frame={frame}
            startFrame={BEATS.phoneEnter - 4}
            staggerFrames={4}
            durationFrames={28}
            fontSize={64}
          />
        </div>

        <MaskedCaption
          frame={frame}
          startFrame={BEATS.phoneEnter + 12}
          style={{
            fontSize: 19,
            fontWeight: 500,
            color: PALETTE.inkMuted,
            letterSpacing: '-0.005em',
          }}
        >
          Same project. Same Main table. Always in sync.
        </MaskedCaption>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/*  SCENE 6 (17.53–20.00s): Brand Finale                                      */
/* -------------------------------------------------------------------------- */

export const Scene6Finale: React.FC<{ frame: number; includePlatformLine?: boolean }> = ({
  frame,
  includePlatformLine = true,
}) => {
  if (frame < BEATS.s6Start - 8) return null;

  // Crisp daylight curtain sweep rising from bottom
  const curtainT = prog(frame, BEATS.s6Start - 4, BEATS.s6Start + 24, EASE.morph);
  const logoT = prog(frame, BEATS.s6Start + 10, BEATS.s6Start + 52, EASE.appleOut);
  const ruleT = prog(frame, BEATS.finalChord - 18, BEATS.finalChord + 8, EASE.appleOut);
  const platformT = prog(frame, BEATS.platformIn, BEATS.platformIn + 28, EASE.appleOut);
  const breatheT = prog(frame, BEATS.s6Start, BEATS.end, EASE.linear);

  const clipTop = lerp(100, 0, curtainT);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PALETTE.canvas,
        clipPath: `inset(${clipTop.toFixed(2)}% 0% 0% 0%)`,
        overflow: 'hidden',
      }}
    >
      {/* Serene Architectural Daylight Halo */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(56% 52% at 50% 44%, rgba(0, 115, 234, 0.065) 0%, rgba(245, 245, 242, 0) 74%)',
          transform: `scale(${lerp(0.95, 1.04, breatheT).toFixed(4)})`,
        }}
      />

      {/* Center Editorial Lockup */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `scale(${lerp(0.985, 1.01, breatheT).toFixed(4)})`,
        }}
      >
        {/* Official eFlow Wordmark (exact proportions preserved from public/brand/eflow-navy.svg) */}
        <div style={{ overflow: 'hidden', padding: '12px 10px' }}>
          <div
            style={{
              transform: `translate3d(0, ${lerp(72, 0, logoT).toFixed(2)}px, 0) scale(${lerp(0.95, 1, logoT).toFixed(4)})`,
              opacity: Math.min(1, logoT * 2),
              filter: logoT < 0.7 ? `blur(${lerp(8, 0, logoT / 0.7).toFixed(1)}px)` : 'none',
            }}
          >
            <Img
              src={staticFile('brand/eflow-navy.svg')}
              style={{
                height: 112,
                width: 'auto',
                display: 'block',
              }}
            />
          </div>
        </div>

        {/* Crisp Architectural Divider */}
        <div
          style={{
            marginTop: 34,
            marginBottom: 30,
            height: 2,
            width: 72,
            borderRadius: 99,
            backgroundColor: PALETTE.border,
            transform: `scaleX(${ruleT.toFixed(4)})`,
          }}
        />

        {/* "Make everything flow." landing on the massive piano climax chord (BEATS.finalChord = 1132) */}
        <KineticHeadline
          words={[
            { text: 'Make', color: PALETTE.ink },
            { text: 'everything', color: PALETTE.ink },
            { text: 'flow.', color: PALETTE.cobalt },
          ]}
          frame={frame}
          startFrame={BEATS.finalChord - 4}
          staggerFrames={4}
          durationFrames={34}
          fontSize={58}
          baseWeight={600}
        />

        {/* Internal concept copy: "Web · Android · iOS" (requires verified per-platform release evidence before public launch) */}
        {includePlatformLine && (
          <div
            style={{
              position: 'absolute',
              bottom: 84,
              fontSize: 21,
              fontWeight: 600,
              letterSpacing: '0.14em',
              color: PALETTE.inkMuted,
              opacity: platformT,
              transform: `translate3d(0, ${lerp(16, 0, platformT).toFixed(1)}px, 0)`,
            }}
          >
            Web &nbsp;·&nbsp; Android &nbsp;·&nbsp; iOS
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
