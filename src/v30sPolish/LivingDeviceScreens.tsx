import React from 'react';
import { Img, staticFile } from 'remotion';
import { EASE_V4, lerp4, prog4 } from '../v4/PageCam4K';
import { BP } from './timelinePolish';

/* -------------------------------------------------------------------------- */
/*  1. LIVING MACBOOK SCREEN (1600 × 1000 native layout)                      */
/*  Authentic eFlow Web Main Task Table for "Ormoc MSME Trade Fair"           */
/*  with restrained, Apple-style living UI choreography:                      */
/*   - Gentle table scroll bringing Event Implementation & Evaluation in view */
/*   - "Coordinate exhibitor booths" softly becomes active/highlighted        */
/*   - Native status updates calmly To Do -> In Progress with subtle settle   */
/*   - Post-Event Evaluation rows gently expand cleanly at bottom             */
/* -------------------------------------------------------------------------- */

const MbAvatarStack: React.FC<{ imgs: string[]; label: string }> = ({ imgs, label }) => (
  <div style={{ display: 'inline-flex', alignItems: 'center', gap: 9 }}>
    <div style={{ display: 'inline-flex', alignItems: 'center' }}>
      {imgs.map((src, i) => (
        <div
          key={src}
          style={{
            width: 27,
            height: 27,
            borderRadius: 999,
            overflow: 'hidden',
            border: '2px solid #FFFFFF',
            marginLeft: i === 0 ? 0 : -8,
            boxShadow: '0 1px 3px rgba(10,16,40,0.16)',
          }}
        >
          <Img
            src={staticFile(src)}
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 18%' }}
          />
        </div>
      ))}
    </div>
    <span style={{ fontSize: 13.5, fontWeight: 500, color: '#161B35', whiteSpace: 'nowrap' }}>{label}</span>
  </div>
);

const MbStatusCell: React.FC<{ label: string; bg: string; scale?: number }> = ({
  label,
  bg,
  scale = 1,
}) => (
  <div
    style={{
      height: 35,
      width: 146,
      borderRadius: 6,
      backgroundColor: bg,
      color: '#FFFFFF',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: 13,
      fontWeight: 600,
      transform: `scale(${scale.toFixed(4)})`,
    }}
  >
    {label}
  </div>
);

export const OrmocMainTableLive: React.FC<{ frame: number }> = ({ frame }) => {
  // Gentle, silky vertical scroll across Scene 8 (f1358 -> f1448)
  const scrollT = prog4(frame, BP.s8Start + 32, BP.s8Start + 124, EASE_V4.cam);
  const scrollY = lerp4(0, -142, scrollT);

  // Subtle row focus highlighting "Coordinate exhibitor booths" (f1402 -> f1436)
  const focusRowT = prog4(frame, BP.s8Start + 76, BP.s8Start + 110, EASE_V4.appleOut);
  // Calm status emphasis shift To Do -> In Progress on "Coordinate exhibitor booths" (f1430)
  const statusShiftFrame = BP.s8Start + 104;
  const statusChanged = frame >= statusShiftFrame;
  const statusSettleT = prog4(frame, statusShiftFrame, statusShiftFrame + 18, EASE_V4.appleOut);
  const statusScale = statusChanged ? lerp4(0.94, 1.0, statusSettleT) : 1;

  // Post-Event Evaluation rows smoothly expand into view as table scrolls down (f1390 -> f1440)
  const evalExpandT = prog4(frame, BP.s8Start + 64, BP.s8Start + 114, EASE_V4.appleOut);

  // Ambient diagonal glass sheen sweeping calmly across the MacBook display
  const sheenT = prog4(frame, BP.s8Start, BP.s8DevicesGone, EASE_V4.linear);
  const sheenX = lerp4(-40, 130, sheenT);

  const gridCols = '42px 1fr 195px 180px 140px 112px 178px';

  return (
    <div
      style={{
        width: 1600,
        height: 1000,
        backgroundColor: '#FFFFFF',
        fontFamily: "'Figtree30', 'Figtree', sans-serif",
        color: '#161B35',
        position: 'relative',
        overflow: 'hidden',
        boxSizing: 'border-box',
      }}
    >
      {/* Authentic MacBook Pro Camera Notch */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 224,
          height: 30,
          backgroundColor: '#0A0B0F',
          borderBottomLeftRadius: 11,
          borderBottomRightRadius: 11,
          zIndex: 40,
        }}
      />

      {/* Sticky Authentic Project Header & Tabs (stays crisp as table scrolls underneath!) */}
      <div
        style={{
          position: 'relative',
          zIndex: 20,
          backgroundColor: '#FFFFFF',
          padding: '38px 52px 14px',
          display: 'flex',
          flexDirection: 'column',
          gap: 11,
          boxShadow: scrollT > 0.05 ? `0 6px 16px rgba(10, 16, 40, ${(scrollT * 0.05).toFixed(3)})` : 'none',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ fontSize: 30, fontWeight: 700, color: '#161B35', letterSpacing: '-0.025em' }}>
            Ormoc MSME Trade Fair
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ display: 'inline-flex' }}>
              {['v30s/avatars/maria.jpg', 'v30s/avatars/daniel.jpg', 'v30s/avatars/elena.jpg', 'v30s/avatars/marco.jpg'].map(
                (src, i) => (
                  <div
                    key={src}
                    style={{
                      width: 29,
                      height: 29,
                      borderRadius: 999,
                      overflow: 'hidden',
                      border: '2px solid #fff',
                      marginLeft: i === 0 ? 0 : -8,
                    }}
                  >
                    <Img src={staticFile(src)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                ),
              )}
            </div>
            <span style={{ fontSize: 13, fontWeight: 500, color: '#5E6B85' }}>LEDIPO · May 2027</span>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 26,
            borderBottom: '1px solid #E2E8F4',
            paddingBottom: 9,
            fontSize: 14,
            fontWeight: 500,
            color: '#5E6B85',
          }}
        >
          <span
            style={{
              color: '#00006B',
              fontWeight: 700,
              borderBottom: '2.5px solid #00006B',
              paddingBottom: 9,
              marginBottom: -10,
            }}
          >
            Main table
          </span>
          <span>Board</span>
          <span>Gantt</span>
          <span>Calendar</span>
          <span>Project Dashboard</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 3 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
            <div
              style={{
                backgroundColor: '#00006B',
                color: '#FFFFFF',
                fontSize: 13,
                fontWeight: 600,
                padding: '7px 15px',
                borderRadius: 7,
              }}
            >
              New task
            </div>
            <div
              style={{
                border: '1px solid #D6DEED',
                borderRadius: 7,
                padding: '6px 13px',
                fontSize: 13,
                color: '#8491A8',
                width: 196,
              }}
            >
              Search tasks
            </div>
            <div
              style={{
                border: '1px solid #E2E8F4',
                borderRadius: 7,
                padding: '6px 12px',
                fontSize: 13,
                color: '#505C77',
              }}
            >
              All statuses
            </div>
            <div
              style={{
                border: '1px solid #E2E8F4',
                borderRadius: 7,
                padding: '6px 12px',
                fontSize: 13,
                color: '#505C77',
              }}
            >
              All people
            </div>
          </div>
          <div
            style={{
              border: '1px solid #D6DEED',
              borderRadius: 7,
              padding: '6px 14px',
              fontSize: 13,
              fontWeight: 600,
              color: '#505C77',
            }}
          >
            + New group
          </div>
        </div>
      </div>

      {/* Scrollable Main Task Table Content */}
      <div style={{ position: 'relative', overflow: 'hidden', height: 816 }}>
        <div
          style={{
            padding: '8px 52px 64px',
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
            transform: `translate3d(0, ${scrollY.toFixed(2)}px, 0)`,
          }}
        >
          {/* GROUP 1: Event Planning (#579BFC) */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ color: '#579BFC', fontSize: 15, fontWeight: 700 }}>⌄</span>
              <span style={{ color: '#579BFC', fontSize: 18, fontWeight: 700 }}>Event Planning</span>
              <span style={{ color: '#7986A0', fontSize: 13, fontWeight: 500 }}>3 tasks · 1 subtask</span>
            </div>

            <div
              style={{
                border: '1px solid #D6DEED',
                borderLeft: '6px solid #579BFC',
                borderRadius: 8,
                overflow: 'hidden',
                backgroundColor: '#FFFFFF',
              }}
            >
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: gridCols,
                  alignItems: 'center',
                  height: 36,
                  backgroundColor: '#FAFBFD',
                  borderBottom: '1px solid #D6DEED',
                  fontSize: 12.5,
                  fontWeight: 600,
                  color: '#5E6B85',
                }}
              >
                <div />
                <div style={{ paddingLeft: 14, borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center' }}>Task</div>
                <div style={{ borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>People</div>
                <div style={{ borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Status</div>
                <div style={{ borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Schedule</div>
                <div style={{ borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Priority</div>
                <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Progress</div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: gridCols, alignItems: 'center', height: 50, borderBottom: '1px solid #E2E8F4' }}>
                <div style={{ display: 'flex', justifyContent: 'center', color: '#8A97B0', fontWeight: 700 }}>···</div>
                <div style={{ paddingLeft: 14, borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', gap: 10, fontSize: 14.5, fontWeight: 600 }}>
                  <span style={{ color: '#505C77', fontSize: 13 }}>⌄</span>
                  <span>Finalize event requirements</span>
                </div>
                <div style={{ borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <MbAvatarStack imgs={['v30s/avatars/maria.jpg', 'v30s/avatars/daniel.jpg', 'v30s/avatars/elena.jpg']} label="Maria +2" />
                </div>
                <div style={{ borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <MbStatusCell label="In Progress" bg="#F4AE36" />
                </div>
                <div style={{ borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13.5, color: '#39435B' }}>
                  May 04, 2027
                </div>
                <div style={{ borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13.5, fontWeight: 700, color: '#C92A3A' }}>
                  High
                </div>
                <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
                  <div style={{ width: 74, height: 8, borderRadius: 99, backgroundColor: '#E8EEF8', overflow: 'hidden' }}>
                    <div style={{ width: '65%', height: '100%', backgroundColor: '#00B97D' }} />
                  </div>
                  <span style={{ fontSize: 12.5, color: '#505C77', fontWeight: 600 }}>1/2 steps</span>
                </div>
              </div>

              <div style={{ backgroundColor: '#F6F8FC', padding: '10px 24px 12px 56px', borderBottom: '1px solid #E2E8F4' }}>
                <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #D6DEED', borderLeft: '4px solid #579BFC', borderRadius: 6, overflow: 'hidden', maxWidth: 1120 }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 185px 180px 140px 115px', height: 42 }}>
                    <div style={{ paddingLeft: 14, borderRight: '1px solid #E6ECF7', display: 'flex', alignItems: 'center', fontSize: 14, fontWeight: 500 }}>
                      Prepare venue checklist
                    </div>
                    <div style={{ borderRight: '1px solid #E6ECF7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <MbAvatarStack imgs={['v30s/avatars/maria.jpg', 'v30s/avatars/marco.jpg']} label="Maria +1" />
                    </div>
                    <div style={{ borderRight: '1px solid #E6ECF7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <MbStatusCell label="Completed" bg="#00B97D" />
                    </div>
                    <div style={{ borderRight: '1px solid #E6ECF7', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, color: '#39435B' }}>
                      May 02, 2027
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, color: '#C92A3A' }}>
                      High
                    </div>
                  </div>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: gridCols, alignItems: 'center', height: 46 }}>
                <div style={{ display: 'flex', justifyContent: 'center', color: '#8A97B0', fontWeight: 700 }}>···</div>
                <div style={{ paddingLeft: 32, borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', fontSize: 14.5, fontWeight: 600 }}>
                  Identify participating MSMEs
                </div>
                <div style={{ borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <MbAvatarStack imgs={['v30s/avatars/daniel.jpg', 'v30s/avatars/elena.jpg']} label="Daniel +1" />
                </div>
                <div style={{ borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <MbStatusCell label="In Progress" bg="#F4AE36" />
                </div>
                <div style={{ borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13.5, color: '#39435B' }}>
                  May 09, 2027
                </div>
                <div style={{ borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13.5, fontWeight: 700, color: '#C92A3A' }}>
                  High
                </div>
                <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12.5, color: '#5E6B85' }}>
                  Active
                </div>
              </div>
            </div>
          </div>

          {/* GROUP 2: Event Implementation (#8B6BE8) — Active Living Focus! */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ color: '#8B6BE8', fontSize: 15, fontWeight: 700 }}>⌄</span>
              <span style={{ color: '#8B6BE8', fontSize: 18, fontWeight: 700 }}>Event Implementation</span>
              <span style={{ color: '#7986A0', fontSize: 13, fontWeight: 500 }}>3 tasks · 1 subtask</span>
            </div>

            <div
              style={{
                border: '1px solid #D6DEED',
                borderLeft: '6px solid #8B6BE8',
                borderRadius: 8,
                overflow: 'hidden',
                backgroundColor: '#FFFFFF',
                boxShadow:
                  focusRowT > 0.05 ? `0 8px 24px rgba(0, 115, 234, ${(focusRowT * 0.09).toFixed(3)})` : 'none',
              }}
            >
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: gridCols,
                  alignItems: 'center',
                  height: 36,
                  backgroundColor: '#FAFBFD',
                  borderBottom: '1px solid #D6DEED',
                  fontSize: 12.5,
                  fontWeight: 600,
                  color: '#5E6B85',
                }}
              >
                <div />
                <div style={{ paddingLeft: 14, borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center' }}>Task</div>
                <div style={{ borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>People</div>
                <div style={{ borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Status</div>
                <div style={{ borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Schedule</div>
                <div style={{ borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Priority</div>
                <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Progress</div>
              </div>

              {/* Active Highlighted Row: "Coordinate exhibitor booths" */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: gridCols,
                  alignItems: 'center',
                  height: 52,
                  borderBottom: '1px solid #E2E8F4',
                  backgroundColor: focusRowT > 0.02 ? `rgba(232, 242, 255, ${(focusRowT * 0.85).toFixed(3)})` : '#FFFFFF',
                  boxShadow: focusRowT > 0.05 ? `inset 4px 0 0 rgba(0, 115, 234, ${focusRowT.toFixed(3)})` : 'none',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'center', color: focusRowT > 0.4 ? '#0073EA' : '#8A97B0', fontWeight: 700 }}>
                  ···
                </div>
                <div style={{ paddingLeft: 14, borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', gap: 10, fontSize: 14.5, fontWeight: 600 }}>
                  <span style={{ color: '#505C77', fontSize: 13 }}>⌄</span>
                  <span style={{ color: focusRowT > 0.4 ? '#00006B' : '#161B35' }}>Coordinate exhibitor booths</span>
                </div>
                <div style={{ borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <MbAvatarStack imgs={['v30s/avatars/maria.jpg', 'v30s/avatars/daniel.jpg', 'v30s/avatars/elena.jpg']} label="Maria +2" />
                </div>
                <div style={{ borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <MbStatusCell
                    label={statusChanged ? 'In Progress' : 'To Do'}
                    bg={statusChanged ? '#F4AE36' : '#579BFC'}
                    scale={statusScale}
                  />
                </div>
                <div style={{ borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13.5, color: '#39435B' }}>
                  May 18, 2027
                </div>
                <div style={{ borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13.5, fontWeight: 700, color: '#C92A3A' }}>
                  High
                </div>
                <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
                  <div style={{ width: 74, height: 8, borderRadius: 99, backgroundColor: '#E8EEF8', overflow: 'hidden' }}>
                    <div
                      style={{
                        width: `${lerp4(36, 58, statusChanged ? statusSettleT : 0).toFixed(1)}%`,
                        height: '100%',
                        backgroundColor: statusChanged ? '#F4AE36' : '#579BFC',
                      }}
                    />
                  </div>
                  <span style={{ fontSize: 12.5, color: '#505C77', fontWeight: 600 }}>
                    {statusChanged ? 'Active' : 'Staffed'}
                  </span>
                </div>
              </div>

              <div style={{ backgroundColor: '#F6F8FC', padding: '10px 24px 12px 56px', borderBottom: '1px solid #E2E8F4' }}>
                <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #D6DEED', borderLeft: '4px solid #8B6BE8', borderRadius: 6, overflow: 'hidden', maxWidth: 1120 }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 185px 180px 140px 115px', height: 42 }}>
                    <div style={{ paddingLeft: 14, borderRight: '1px solid #E6ECF7', display: 'flex', alignItems: 'center', fontSize: 13.5, fontWeight: 500 }}>
                      Assign booth slots
                    </div>
                    <div style={{ borderRight: '1px solid #E6ECF7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <MbAvatarStack imgs={['v30s/avatars/maria.jpg', 'v30s/avatars/daniel.jpg']} label="Maria +1" />
                    </div>
                    <div style={{ borderRight: '1px solid #E6ECF7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <MbStatusCell label="To Do" bg="#579BFC" />
                    </div>
                    <div style={{ borderRight: '1px solid #E6ECF7', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, color: '#39435B' }}>
                      May 16, 2027
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, color: '#9E740E' }}>
                      Medium
                    </div>
                  </div>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: gridCols, alignItems: 'center', height: 46 }}>
                <div style={{ display: 'flex', justifyContent: 'center', color: '#8A97B0', fontWeight: 700 }}>···</div>
                <div style={{ paddingLeft: 32, borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', fontSize: 14.5, fontWeight: 600 }}>
                  Organize promotional activities
                </div>
                <div style={{ borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <MbAvatarStack imgs={['v30s/avatars/elena.jpg', 'v30s/avatars/daniel.jpg']} label="Elena +1" />
                </div>
                <div style={{ borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <MbStatusCell label="Scheduled" bg="#6E7F9F" />
                </div>
                <div style={{ borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13.5, color: '#39435B' }}>
                  May 20, 2027
                </div>
                <div style={{ borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13.5, fontWeight: 700, color: '#9E740E' }}>
                  Medium
                </div>
                <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12.5, color: '#5E6B85' }}>
                  Lead confirmed
                </div>
              </div>
            </div>
          </div>

          {/* GROUP 3: Post-Event Evaluation (#00B97D) — Smoothly unfolds into view */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span
                style={{
                  color: '#00B97D',
                  fontSize: 15,
                  fontWeight: 700,
                  display: 'inline-block',
                  transform: `rotate(${lerp4(-90, 0, evalExpandT).toFixed(1)}deg)`,
                }}
              >
                ⌄
              </span>
              <span style={{ color: '#00B97D', fontSize: 18, fontWeight: 700 }}>Post-Event Evaluation</span>
              <span style={{ color: '#7986A0', fontSize: 13, fontWeight: 500 }}>2 tasks</span>
            </div>

            {evalExpandT > 0.02 && (
              <div
                style={{
                  maxHeight: `${lerp4(0, 145, evalExpandT).toFixed(1)}px`,
                  opacity: evalExpandT,
                  overflow: 'hidden',
                  border: '1px solid #D6DEED',
                  borderLeft: '6px solid #00B97D',
                  borderRadius: 8,
                  backgroundColor: '#FFFFFF',
                }}
              >
                <div style={{ display: 'grid', gridTemplateColumns: gridCols, alignItems: 'center', height: 48, borderBottom: '1px solid #E2E8F4' }}>
                  <div style={{ display: 'flex', justifyContent: 'center', color: '#8A97B0', fontWeight: 700 }}>···</div>
                  <div style={{ paddingLeft: 32, borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', fontSize: 14.5, fontWeight: 600 }}>
                    Collect participant feedback
                  </div>
                  <div style={{ borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <MbAvatarStack imgs={['v30s/avatars/daniel.jpg', 'v30s/avatars/elena.jpg']} label="Daniel +1" />
                  </div>
                  <div style={{ borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <MbStatusCell label="Scheduled" bg="#6E7F9F" />
                  </div>
                  <div style={{ borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13.5, color: '#39435B' }}>
                    May 25, 2027
                  </div>
                  <div style={{ borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13.5, fontWeight: 700, color: '#9E740E' }}>
                    Medium
                  </div>
                  <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12.5, color: '#5E6B85' }}>
                    Scheduled
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: gridCols, alignItems: 'center', height: 48 }}>
                  <div style={{ display: 'flex', justifyContent: 'center', color: '#8A97B0', fontWeight: 700 }}>···</div>
                  <div style={{ paddingLeft: 32, borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', fontSize: 14.5, fontWeight: 600 }}>
                    Prepare accomplishment report
                  </div>
                  <div style={{ borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <MbAvatarStack imgs={['v30s/avatars/marco.jpg', 'v30s/avatars/maria.jpg']} label="Marco +1" />
                  </div>
                  <div style={{ borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <MbStatusCell label="Scheduled" bg="#6E7F9F" />
                  </div>
                  <div style={{ borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13.5, color: '#39435B' }}>
                    May 28, 2027
                  </div>
                  <div style={{ borderRight: '1px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13.5, fontWeight: 700, color: '#C92A3A' }}>
                    High
                  </div>
                  <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12.5, color: '#5E6B85' }}>
                    Scheduled
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Subtle Ambient Diagonal Glass Sheen */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          background: `linear-gradient(112deg, rgba(255,255,255,0) ${sheenX - 24}%, rgba(255,255,255,0.14) ${sheenX}%, rgba(255,255,255,0) ${sheenX + 22}%)`,
          zIndex: 35,
        }}
      />
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  2. LIVING MOBILE SCREEN — Genuine eFlow Mobile "My Work" Page             */
/*  100% faithful to references/mobile:                                       */
/*   - PersonalWorkFeedScreen.tsx, WorkRowItem.tsx, MondayTable.tsx,          */
/*     EditorialMetadata.tsx, PageHeader.tsx, NativeBottomNavigation.tsx      */
/*   - Typography: HostGrotesk30 (native mobile font)                         */
/*   - Colors: #F5F7FC canvas, #FFFFFF cards, #D6DEED border, #00006B navy    */
/*   - Living choreography: gentle vertical scroll + "Coordinate exhibitor    */
/*     booths" softly elevating in focus in harmony with the MacBook!         */
/* -------------------------------------------------------------------------- */

interface MobileTaskItem {
  title: string;
  context: string;
  statusLabel: string;
  statusColor: string;
  due: string;
  relation: string;
  tag?: string;
  activeHighlight?: boolean;
}

const CalendarMini = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#5E6B85" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" />
    <path d="M16 2v4M8 2v4M3 10h18" />
  </svg>
);

const UserMini = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#5E6B85" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const ChevronRightMini = ({ color = '#5E6B85' }: { color?: string }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m9 18 6-6-6-6" />
  </svg>
);

const MobileWorkCard: React.FC<{ item: MobileTaskItem; highlightT?: number }> = ({
  item,
  highlightT = 0,
}) => {
  const active = item.activeHighlight && highlightT > 0.02;
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        minHeight: 74,
        backgroundColor: active ? `rgba(232, 237, 255, ${(highlightT * 0.72).toFixed(3)})` : '#FFFFFF',
        borderRadius: 14,
        border: `1px solid ${active ? '#8AB8F7' : '#D6DEED'}`,
        overflow: 'hidden',
        boxShadow: active
          ? `0 6px 18px rgba(0, 115, 234, ${(highlightT * 0.14).toFixed(3)})`
          : '0 2px 6px rgba(10, 16, 40, 0.04)',
        transform: active ? `scale(${lerp4(1.0, 1.016, highlightT).toFixed(4)})` : 'none',
      }}
    >
      {/* Left 5px authentic MondayTableRow status stripe */}
      <div
        style={{
          width: 5,
          alignSelf: 'stretch',
          backgroundColor: item.statusColor,
          flexShrink: 0,
        }}
      />
      <div
        style={{
          flex: 1,
          padding: '11px 10px 11px 12px',
          display: 'flex',
          flexDirection: 'column',
          gap: 3,
          minWidth: 0,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6 }}>
          <span
            style={{
              fontSize: 14.5,
              fontWeight: 600,
              color: active ? '#00006B' : '#161B35',
              lineHeight: 1.25,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {item.title}
          </span>
          {item.tag && (
            <span
              style={{
                fontSize: 9.5,
                fontWeight: 700,
                color: '#5E6B85',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                flexShrink: 0,
              }}
            >
              {item.tag}
            </span>
          )}
        </div>

        <div style={{ fontSize: 11.5, color: '#5E6B85', lineHeight: 1.3 }}>{item.context}</div>

        {/* Authentic EditorialMetadataInline with 1px hairlines */}
        <div style={{ display: 'flex', alignItems: 'center', marginTop: 3, flexWrap: 'nowrap', gap: 0 }}>
          <span style={{ fontSize: 11.5, fontWeight: 600, color: item.statusColor, whiteSpace: 'nowrap' }}>
            {item.statusLabel}
          </span>
          <div style={{ width: 1, height: 11, backgroundColor: '#D6DEED', margin: '0 7px' }} />
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 3.5 }}>
            <CalendarMini />
            <span style={{ fontSize: 11, fontWeight: 500, color: '#5E6B85', whiteSpace: 'nowrap' }}>{item.due}</span>
          </div>
          <div style={{ width: 1, height: 11, backgroundColor: '#D6DEED', margin: '0 7px' }} />
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 3.5 }}>
            <UserMini />
            <span style={{ fontSize: 11, fontWeight: 500, color: '#5E6B85', whiteSpace: 'nowrap' }}>
              {item.relation}
            </span>
          </div>
        </div>
      </div>

      <div style={{ paddingRight: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <ChevronRightMini color={active ? '#00006B' : '#5E6B85'} />
      </div>
    </div>
  );
};

export const MyWorkMobileLive: React.FC<{ frame: number }> = ({ frame }) => {
  // Subtle mobile vertical scroll offset slightly after MacBook so both screens feel harmonious, never busy
  const mobScrollT = prog4(frame, BP.s8Start + 92, BP.s8Start + 168, EASE_V4.cam);
  const mobScrollY = lerp4(0, -74, mobScrollT);

  // Synced subtle highlight on Maria's "Coordinate exhibitor booths" card
  const cardFocusT = prog4(frame, BP.s8Start + 104, BP.s8Start + 136, EASE_V4.appleOut);
  const syncedInProgress = frame >= BP.s8Start + 104;

  // Ambient glass sheen across phone screen
  const sheenT = prog4(frame, BP.s8PhoneEnter, BP.s8DevicesGone, EASE_V4.linear);
  const sheenX = lerp4(-50, 140, sheenT);

  const todayTasks: MobileTaskItem[] = [
    {
      title: 'Finalize event requirements',
      context: 'Ormoc MSME Trade Fair · LEDIPO',
      statusLabel: 'In Progress',
      statusColor: '#795008',
      due: 'May 04, 2027',
      relation: 'Task lead',
    },
    {
      title: 'Coordinate exhibitor booths',
      context: 'Ormoc MSME Trade Fair · LEDIPO',
      statusLabel: syncedInProgress ? 'In Progress' : 'To Do',
      statusColor: syncedInProgress ? '#795008' : '#0067D3',
      due: 'May 18, 2027',
      relation: 'Task lead',
      activeHighlight: true,
    },
  ];

  const upcomingTasks: MobileTaskItem[] = [
    {
      title: 'Confirm venue and schedule',
      context: 'Ormoc MSME Trade Fair · LEDIPO',
      statusLabel: 'Scheduled',
      statusColor: '#505C77',
      due: 'May 12, 2027',
      relation: 'Task lead',
    },
    {
      title: 'Assign booth slots',
      context: 'Ormoc MSME Trade Fair · LEDIPO',
      statusLabel: 'To Do',
      statusColor: '#0067D3',
      due: 'May 16, 2027',
      relation: 'Contributor',
      tag: 'Subtask',
    },
    {
      title: 'Prepare accomplishment report',
      context: 'Ormoc MSME Trade Fair · LEDIPO',
      statusLabel: 'Scheduled',
      statusColor: '#505C77',
      due: 'May 28, 2027',
      relation: 'Contributor',
    },
  ];

  return (
    <div
      style={{
        width: 390,
        height: 838,
        backgroundColor: '#F5F7FC',
        fontFamily: "'HostGrotesk30', -apple-system, sans-serif",
        color: '#161B35',
        position: 'relative',
        overflow: 'hidden',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* iOS Status Bar + Dynamic Island */}
      <div
        style={{
          height: 52,
          padding: '14px 26px 0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          backgroundColor: '#F5F7FC',
          position: 'relative',
          zIndex: 25,
          flexShrink: 0,
        }}
      >
        <span style={{ fontSize: 14, fontWeight: 700, color: '#161B35' }}>9:41</span>
        {/* Dynamic Island Pill */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 11,
            transform: 'translateX(-50%)',
            width: 112,
            height: 30,
            borderRadius: 999,
            backgroundColor: '#0A0B0F',
          }}
        />
        <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
          <svg width="15" height="11" viewBox="0 0 18 12" fill="#161B35">
            <rect x="0" y="7" width="3" height="5" rx="1" />
            <rect x="4.5" y="5" width="3" height="7" rx="1" />
            <rect x="9" y="2.5" width="3" height="9.5" rx="1" />
            <rect x="13.5" y="0" width="3" height="12" rx="1" />
          </svg>
          <div
            style={{
              width: 21,
              height: 11,
              borderRadius: 3,
              border: '1.5px solid #161B35',
              padding: 1.5,
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <div style={{ width: '82%', height: '100%', backgroundColor: '#161B35', borderRadius: 1 }} />
          </div>
        </div>
      </div>

      {/* Scrollable Genuine PersonalWorkFeedScreen Content */}
      <div style={{ flex: 1, overflow: 'hidden', position: 'relative' }}>
        <div
          style={{
            padding: '10px 16px 110px',
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
            transform: `translate3d(0, ${mobScrollY.toFixed(2)}px, 0)`,
          }}
        >
          {/* Authentic PageHeader */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: 23, fontWeight: 700, color: '#161B35', lineHeight: 1.15, letterSpacing: '-0.02em' }}>
                My Work
              </div>
              <div style={{ fontSize: 12.5, fontWeight: 600, color: '#5E6B85', marginTop: 2 }}>
                5 assignments · LEDIPO
              </div>
            </div>
            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: 999,
                overflow: 'hidden',
                border: '2px solid #FFFFFF',
                boxShadow: '0 2px 8px rgba(0,0,107,0.14)',
              }}
            >
              <Img
                src={staticFile('v30s/avatars/maria.jpg')}
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 18%' }}
              />
            </div>
          </div>

          {/* Authentic SearchField + Filter Trigger */}
          <div
            style={{
              height: 40,
              backgroundColor: '#FFFFFF',
              borderRadius: 11,
              border: '1px solid #D6DEED',
              padding: '0 8px 0 12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#5E6B85" strokeWidth="2.2">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <span style={{ fontSize: 13.5, color: '#8390A8' }}>Search assignments</span>
            </div>
            <div
              style={{
                backgroundColor: '#E8EDFF',
                color: '#00006B',
                fontSize: 11.5,
                fontWeight: 700,
                padding: '4px 10px',
                borderRadius: 999,
              }}
            >
              All work
            </div>
          </div>

          {/* Section 1: Today (#795008 warning accent bar, authentic renderSectionHeader) */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 2 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 6, height: 18, borderRadius: 3, backgroundColor: '#795008' }} />
              <span style={{ fontSize: 17, fontWeight: 700, color: '#161B35' }}>Today</span>
              <span
                style={{
                  backgroundColor: '#E8EDFF',
                  color: '#00006B',
                  fontSize: 11.5,
                  fontWeight: 700,
                  padding: '2px 8px',
                  borderRadius: 999,
                }}
              >
                2
              </span>
            </div>
            {todayTasks.map((t) => (
              <MobileWorkCard key={t.title} item={t} highlightT={cardFocusT} />
            ))}
          </div>

          {/* Section 2: Upcoming (#0067D3 blue accent bar) */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 4 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 6, height: 18, borderRadius: 3, backgroundColor: '#0067D3' }} />
              <span style={{ fontSize: 17, fontWeight: 700, color: '#161B35' }}>Upcoming</span>
              <span
                style={{
                  backgroundColor: '#E8EDFF',
                  color: '#00006B',
                  fontSize: 11.5,
                  fontWeight: 700,
                  padding: '2px 8px',
                  borderRadius: 999,
                }}
              >
                3
              </span>
            </div>
            {upcomingTasks.map((t) => (
              <MobileWorkCard key={t.title} item={t} />
            ))}
          </div>
        </div>
      </div>

      {/* Authentic Floating Glass Pill Bottom Navigation Bar (NativeBottomNavigation.tsx — My Work Active!) */}
      <div
        style={{
          position: 'absolute',
          left: 16,
          right: 16,
          bottom: 22,
          height: 58,
          borderRadius: 999,
          background: 'linear-gradient(135deg, rgba(255,255,255,0.96) 0%, rgba(232,240,255,0.92) 100%)',
          border: '1.5px solid rgba(0, 0, 107, 0.16)',
          boxShadow: '0 10px 24px rgba(0, 0, 79, 0.18)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-around',
          padding: '0 8px',
          zIndex: 30,
        }}
      >
        {/* Home */}
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5E6B85" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
          <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        </svg>
        {/* Reviews */}
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5E6B85" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
          <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
          <path d="m9 14 2 2 4-4" />
        </svg>
        {/* My Work — ACTIVE inside solid #00006B navy circular indicator! */}
        <div
          style={{
            width: 46,
            height: 46,
            borderRadius: 999,
            backgroundColor: '#00006B',
            boxShadow: '0 4px 10px rgba(0, 0, 107, 0.30)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M8 2v4M16 2v4" />
            <rect width="18" height="18" x="3" y="4" rx="2" />
            <path d="M3 10h18M9 16l2 2 4-4" />
          </svg>
        </div>
        {/* Projects */}
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5E6B85" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z" />
        </svg>
        {/* More */}
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5E6B85" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path d="M8 12h.01M12 12h.01M16 12h.01" />
        </svg>
      </div>

      {/* Home Indicator Bar */}
      <div
        style={{
          position: 'absolute',
          bottom: 7,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 122,
          height: 4.5,
          borderRadius: 999,
          backgroundColor: 'rgba(22, 27, 53, 0.24)',
          zIndex: 32,
        }}
      />

      {/* Subtle Ambient Diagonal Glass Sheen */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          background: `linear-gradient(118deg, rgba(255,255,255,0) ${sheenX - 28}%, rgba(255,255,255,0.16) ${sheenX}%, rgba(255,255,255,0) ${sheenX + 24}%)`,
          zIndex: 35,
        }}
      />
    </div>
  );
};
