import React from 'react';
import { Img, staticFile } from 'remotion';
import { EASE_V4, lerp4, prog4 } from '../v4/PageCam4K';
import { BP } from '../v30sPolish/timelinePolish';
export { MyWorkMobileLive } from '../v30sPolish/LivingDeviceScreens';

/* -------------------------------------------------------------------------- */
/*  UPGRADED LIVING MACBOOK WORKSPACE (1600 × 1000 native layout)             */
/*  Addendum #1: Fills ~88–95% of the usable display area cleanly with        */
/*  larger, presentation-legible Ormoc MSME Trade Fair Vibe table rows,       */
/*  crisp column gridlines, full 3-group hierarchy, overlapping portrait      */
/*  avatars, native status cells, schedules & priorities — ZERO blank gap!    */
/* -------------------------------------------------------------------------- */

const MbAvatarStackLarge: React.FC<{ imgs: string[]; label: string }> = ({ imgs, label }) => (
  <div style={{ display: 'inline-flex', alignItems: 'center', gap: 11 }}>
    <div style={{ display: 'inline-flex', alignItems: 'center' }}>
      {imgs.map((src, i) => (
        <div
          key={src}
          style={{
            width: 34,
            height: 34,
            borderRadius: 999,
            overflow: 'hidden',
            border: '2.5px solid #FFFFFF',
            marginLeft: i === 0 ? 0 : -10,
            boxShadow: '0 1px 4px rgba(10,16,40,0.18)',
          }}
        >
          <Img
            src={staticFile(src)}
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 18%' }}
          />
        </div>
      ))}
    </div>
    <span style={{ fontSize: 16, fontWeight: 600, color: '#161B35', whiteSpace: 'nowrap' }}>{label}</span>
  </div>
);

const MbStatusCellLarge: React.FC<{ label: string; bg: string; scale?: number }> = ({
  label,
  bg,
  scale = 1,
}) => (
  <div
    style={{
      height: 42,
      width: 172,
      borderRadius: 7,
      backgroundColor: bg,
      color: '#FFFFFF',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: 15,
      fontWeight: 700,
      letterSpacing: '-0.01em',
      transform: `scale(${scale.toFixed(4)})`,
    }}
  >
    {label}
  </div>
);

const MbPriorityCell: React.FC<{ level: 'High' | 'Medium' }> = ({ level }) => {
  const high = level === 'High';
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '6px 14px',
        borderRadius: 6,
        backgroundColor: high ? '#FDE9E8' : '#FFF2D8',
        color: high ? '#C92A3A' : '#855808',
        fontSize: 14.5,
        fontWeight: 700,
      }}
    >
      {level}
    </span>
  );
};

export const OrmocMainTableLiveStudio: React.FC<{ frame: number }> = ({ frame }) => {
  // Smooth gentle table scroll across Scene 8 (f1356 -> f1452)
  // Total scrollable content height is ~1,260px inside 810px viewport -> ALWAYS 100% filled with ZERO white void!
  const scrollT = prog4(frame, BP.s8Start + 30, BP.s8Start + 126, EASE_V4.cam);
  const scrollY = lerp4(0, -235, scrollT);

  // Tasteful active-row focus highlighting "Coordinate exhibitor booths" (f1402 -> f1438)
  const focusRowT = prog4(frame, BP.s8Start + 76, BP.s8Start + 112, EASE_V4.appleOut);
  // Calm native status emphasis To Do -> In Progress synced with Mobile My Work (f1430)
  const statusShiftFrame = BP.s8Start + 104;
  const statusChanged = frame >= statusShiftFrame;
  const statusSettleT = prog4(frame, statusShiftFrame, statusShiftFrame + 18, EASE_V4.appleOut);
  const statusScale = statusChanged ? lerp4(0.94, 1.0, statusSettleT) : 1;

  // Ambient diagonal glass sheen sweeping smoothly in sync with camera orbit
  const sheenT = prog4(frame, BP.s8Start, BP.s8DevicesGone, EASE_V4.linear);
  const sheenX = lerp4(-40, 130, sheenT);

  // Prominent 5-column authentic Vibe grid: Handle | Task | People | Status | Schedule | Priority
  const gridCols = '40px 1fr 236px 212px 168px 134px';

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

      {/* Sticky Authentic Project Header & Tabs */}
      <div
        style={{
          position: 'relative',
          zIndex: 20,
          backgroundColor: '#FFFFFF',
          padding: '38px 46px 14px',
          display: 'flex',
          flexDirection: 'column',
          gap: 11,
          boxShadow: scrollT > 0.05 ? `0 6px 18px rgba(10, 16, 40, ${(scrollT * 0.055).toFixed(3)})` : 'none',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ fontSize: 34, fontWeight: 700, color: '#161B35', letterSpacing: '-0.025em' }}>
            Ormoc MSME Trade Fair
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ display: 'inline-flex' }}>
              {['v30s/avatars/maria.jpg', 'v30s/avatars/daniel.jpg', 'v30s/avatars/elena.jpg', 'v30s/avatars/marco.jpg'].map(
                (src, i) => (
                  <div
                    key={src}
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: 999,
                      overflow: 'hidden',
                      border: '2.5px solid #fff',
                      marginLeft: i === 0 ? 0 : -10,
                    }}
                  >
                    <Img src={staticFile(src)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                ),
              )}
            </div>
            <span style={{ fontSize: 15, fontWeight: 600, color: '#505C77' }}>LEDIPO · May 2027</span>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 28,
            borderBottom: '1.5px solid #E2E8F4',
            paddingBottom: 9,
            fontSize: 16,
            fontWeight: 500,
            color: '#5E6B85',
          }}
        >
          <span
            style={{
              color: '#00006B',
              fontWeight: 700,
              borderBottom: '3px solid #00006B',
              paddingBottom: 9,
              marginBottom: -10.5,
            }}
          >
            Main table
          </span>
          <span>Board</span>
          <span>Gantt</span>
          <span>Calendar</span>
          <span>Project Dashboard</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 2 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div
              style={{
                backgroundColor: '#00006B',
                color: '#FFFFFF',
                fontSize: 14.5,
                fontWeight: 600,
                padding: '8px 18px',
                borderRadius: 8,
              }}
            >
              New task
            </div>
            <div
              style={{
                border: '1.5px solid #D6DEED',
                borderRadius: 8,
                padding: '7px 14px',
                fontSize: 14.5,
                color: '#8491A8',
                width: 218,
              }}
            >
              Search tasks
            </div>
            <div style={{ border: '1.5px solid #E2E8F4', borderRadius: 8, padding: '7px 14px', fontSize: 14.5, color: '#505C77' }}>
              All statuses
            </div>
            <div style={{ border: '1.5px solid #E2E8F4', borderRadius: 8, padding: '7px 14px', fontSize: 14.5, color: '#505C77' }}>
              All people
            </div>
          </div>
          <div style={{ border: '1.5px solid #D6DEED', borderRadius: 8, padding: '7px 16px', fontSize: 14.5, fontWeight: 600, color: '#505C77' }}>
            + New group
          </div>
        </div>
      </div>

      {/* Dense, Presentation-Readable Scrollable Main Task Table (88–95% screen fill at ALL frames!) */}
      <div style={{ position: 'relative', overflow: 'hidden', height: 810 }}>
        <div
          style={{
            padding: '10px 46px 48px',
            display: 'flex',
            flexDirection: 'column',
            gap: 24,
            transform: `translate3d(0, ${scrollY.toFixed(2)}px, 0)`,
          }}
        >
          {/* GROUP 1: Event Planning (#579BFC) — 3 tasks + 1 nested subtask */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
              <span style={{ color: '#579BFC', fontSize: 18, fontWeight: 700 }}>⌄</span>
              <span style={{ color: '#579BFC', fontSize: 22, fontWeight: 700, letterSpacing: '-0.015em' }}>
                Event Planning
              </span>
              <span style={{ color: '#6E7B96', fontSize: 15, fontWeight: 600 }}>3 tasks · 1 subtask</span>
            </div>

            <div
              style={{
                border: '1.5px solid #D6DEED',
                borderLeft: '7px solid #579BFC',
                borderRadius: 10,
                overflow: 'hidden',
                backgroundColor: '#FFFFFF',
              }}
            >
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: gridCols,
                  alignItems: 'center',
                  height: 42,
                  backgroundColor: '#F8FAFE',
                  borderBottom: '1.5px solid #D6DEED',
                  fontSize: 14.5,
                  fontWeight: 600,
                  color: '#5E6B85',
                }}
              >
                <div />
                <div style={{ paddingLeft: 16, borderRight: '1.5px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center' }}>Task</div>
                <div style={{ borderRight: '1.5px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>People</div>
                <div style={{ borderRight: '1.5px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Status</div>
                <div style={{ borderRight: '1.5px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Schedule</div>
                <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Priority</div>
              </div>

              {/* Row 1.1 */}
              <div style={{ display: 'grid', gridTemplateColumns: gridCols, alignItems: 'center', height: 62, borderBottom: '1.5px solid #E2E8F4' }}>
                <div style={{ display: 'flex', justifyContent: 'center', color: '#8A97B0', fontWeight: 700 }}>···</div>
                <div style={{ paddingLeft: 16, borderRight: '1.5px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', gap: 10, fontSize: 18, fontWeight: 600 }}>
                  <span style={{ color: '#505C77', fontSize: 15 }}>⌄</span>
                  <span>Finalize event requirements</span>
                </div>
                <div style={{ borderRight: '1.5px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <MbAvatarStackLarge imgs={['v30s/avatars/maria.jpg', 'v30s/avatars/daniel.jpg', 'v30s/avatars/elena.jpg']} label="Maria +2" />
                </div>
                <div style={{ borderRight: '1.5px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <MbStatusCellLarge label="In Progress" bg="#F4AE36" />
                </div>
                <div style={{ borderRight: '1.5px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15.5, fontWeight: 500, color: '#39435B' }}>
                  May 04, 2027
                </div>
                <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <MbPriorityCell level="High" />
                </div>
              </div>

              {/* Nested Subtask 1.1a */}
              <div style={{ backgroundColor: '#F6F8FC', padding: '11px 24px 13px 54px', borderBottom: '1.5px solid #E2E8F4' }}>
                <div style={{ backgroundColor: '#FFFFFF', border: '1.5px solid #D6DEED', borderLeft: '5px solid #579BFC', borderRadius: 7, overflow: 'hidden' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 226px 206px 162px 128px', height: 50 }}>
                    <div style={{ paddingLeft: 16, borderRight: '1.5px solid #E6ECF7', display: 'flex', alignItems: 'center', gap: 10, fontSize: 16, fontWeight: 500, color: '#2B344D' }}>
                      <span style={{ color: '#579BFC', fontWeight: 700 }}>↳</span>
                      <span>Prepare venue checklist</span>
                    </div>
                    <div style={{ borderRight: '1.5px solid #E6ECF7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <MbAvatarStackLarge imgs={['v30s/avatars/maria.jpg', 'v30s/avatars/marco.jpg']} label="Maria +1" />
                    </div>
                    <div style={{ borderRight: '1.5px solid #E6ECF7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <MbStatusCellLarge label="Completed" bg="#00B97D" />
                    </div>
                    <div style={{ borderRight: '1.5px solid #E6ECF7', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15, color: '#39435B' }}>
                      May 02, 2027
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <MbPriorityCell level="High" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Row 1.2 */}
              <div style={{ display: 'grid', gridTemplateColumns: gridCols, alignItems: 'center', height: 58, borderBottom: '1.5px solid #E2E8F4' }}>
                <div style={{ display: 'flex', justifyContent: 'center', color: '#8A97B0', fontWeight: 700 }}>···</div>
                <div style={{ paddingLeft: 34, borderRight: '1.5px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', fontSize: 17.5, fontWeight: 600 }}>
                  Identify participating MSMEs
                </div>
                <div style={{ borderRight: '1.5px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <MbAvatarStackLarge imgs={['v30s/avatars/daniel.jpg', 'v30s/avatars/elena.jpg']} label="Daniel +1" />
                </div>
                <div style={{ borderRight: '1.5px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <MbStatusCellLarge label="In Progress" bg="#F4AE36" />
                </div>
                <div style={{ borderRight: '1.5px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15.5, fontWeight: 500, color: '#39435B' }}>
                  May 09, 2027
                </div>
                <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <MbPriorityCell level="High" />
                </div>
              </div>

              {/* Row 1.3 */}
              <div style={{ display: 'grid', gridTemplateColumns: gridCols, alignItems: 'center', height: 58 }}>
                <div style={{ display: 'flex', justifyContent: 'center', color: '#8A97B0', fontWeight: 700 }}>···</div>
                <div style={{ paddingLeft: 34, borderRight: '1.5px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', fontSize: 17.5, fontWeight: 600 }}>
                  Confirm venue and schedule
                </div>
                <div style={{ borderRight: '1.5px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <MbAvatarStackLarge imgs={['v30s/avatars/maria.jpg', 'v30s/avatars/marco.jpg']} label="Maria +1" />
                </div>
                <div style={{ borderRight: '1.5px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <MbStatusCellLarge label="Scheduled" bg="#6E7F9F" />
                </div>
                <div style={{ borderRight: '1.5px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15.5, fontWeight: 500, color: '#39435B' }}>
                  May 12, 2027
                </div>
                <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <MbPriorityCell level="Medium" />
                </div>
              </div>
            </div>
          </div>

          {/* GROUP 2: Event Implementation (#8B6BE8) — 3 tasks + 1 nested subtask (Active Focus!) */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
              <span style={{ color: '#8B6BE8', fontSize: 18, fontWeight: 700 }}>⌄</span>
              <span style={{ color: '#8B6BE8', fontSize: 22, fontWeight: 700, letterSpacing: '-0.015em' }}>
                Event Implementation
              </span>
              <span style={{ color: '#6E7B96', fontSize: 15, fontWeight: 600 }}>3 tasks · 1 subtask</span>
            </div>

            <div
              style={{
                border: '1.5px solid #D6DEED',
                borderLeft: '7px solid #8B6BE8',
                borderRadius: 10,
                overflow: 'hidden',
                backgroundColor: '#FFFFFF',
                boxShadow:
                  focusRowT > 0.05 ? `0 8px 26px rgba(0, 115, 234, ${(focusRowT * 0.1).toFixed(3)})` : 'none',
              }}
            >
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: gridCols,
                  alignItems: 'center',
                  height: 42,
                  backgroundColor: '#F8FAFE',
                  borderBottom: '1.5px solid #D6DEED',
                  fontSize: 14.5,
                  fontWeight: 600,
                  color: '#5E6B85',
                }}
              >
                <div />
                <div style={{ paddingLeft: 16, borderRight: '1.5px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center' }}>Task</div>
                <div style={{ borderRight: '1.5px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>People</div>
                <div style={{ borderRight: '1.5px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Status</div>
                <div style={{ borderRight: '1.5px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Schedule</div>
                <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Priority</div>
              </div>

              {/* Active Highlighted Row 2.1: "Coordinate exhibitor booths" */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: gridCols,
                  alignItems: 'center',
                  height: 62,
                  borderBottom: '1.5px solid #E2E8F4',
                  backgroundColor: focusRowT > 0.02 ? `rgba(232, 242, 255, ${(focusRowT * 0.88).toFixed(3)})` : '#FFFFFF',
                  boxShadow: focusRowT > 0.05 ? `inset 5px 0 0 rgba(0, 115, 234, ${focusRowT.toFixed(3)})` : 'none',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'center', color: focusRowT > 0.4 ? '#0073EA' : '#8A97B0', fontWeight: 700 }}>
                  ···
                </div>
                <div style={{ paddingLeft: 16, borderRight: '1.5px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', gap: 10, fontSize: 18, fontWeight: 700 }}>
                  <span style={{ color: '#505C77', fontSize: 15 }}>⌄</span>
                  <span style={{ color: focusRowT > 0.4 ? '#00006B' : '#161B35' }}>Coordinate exhibitor booths</span>
                </div>
                <div style={{ borderRight: '1.5px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <MbAvatarStackLarge imgs={['v30s/avatars/maria.jpg', 'v30s/avatars/daniel.jpg', 'v30s/avatars/elena.jpg']} label="Maria +2" />
                </div>
                <div style={{ borderRight: '1.5px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <MbStatusCellLarge
                    label={statusChanged ? 'In Progress' : 'To Do'}
                    bg={statusChanged ? '#F4AE36' : '#579BFC'}
                    scale={statusScale}
                  />
                </div>
                <div style={{ borderRight: '1.5px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15.5, fontWeight: 500, color: '#39435B' }}>
                  May 18, 2027
                </div>
                <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <MbPriorityCell level="High" />
                </div>
              </div>

              {/* Nested Subtask 2.1a */}
              <div style={{ backgroundColor: '#F6F8FC', padding: '11px 24px 13px 54px', borderBottom: '1.5px solid #E2E8F4' }}>
                <div style={{ backgroundColor: '#FFFFFF', border: '1.5px solid #D6DEED', borderLeft: '5px solid #8B6BE8', borderRadius: 7, overflow: 'hidden' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 226px 206px 162px 128px', height: 50 }}>
                    <div style={{ paddingLeft: 16, borderRight: '1.5px solid #E6ECF7', display: 'flex', alignItems: 'center', gap: 10, fontSize: 16, fontWeight: 500, color: '#2B344D' }}>
                      <span style={{ color: '#8B6BE8', fontWeight: 700 }}>↳</span>
                      <span>Assign booth slots</span>
                    </div>
                    <div style={{ borderRight: '1.5px solid #E6ECF7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <MbAvatarStackLarge imgs={['v30s/avatars/maria.jpg', 'v30s/avatars/daniel.jpg']} label="Maria +1" />
                    </div>
                    <div style={{ borderRight: '1.5px solid #E6ECF7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <MbStatusCellLarge label="To Do" bg="#579BFC" />
                    </div>
                    <div style={{ borderRight: '1.5px solid #E6ECF7', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15, color: '#39435B' }}>
                      May 16, 2027
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <MbPriorityCell level="Medium" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Row 2.2 */}
              <div style={{ display: 'grid', gridTemplateColumns: gridCols, alignItems: 'center', height: 58, borderBottom: '1.5px solid #E2E8F4' }}>
                <div style={{ display: 'flex', justifyContent: 'center', color: '#8A97B0', fontWeight: 700 }}>···</div>
                <div style={{ paddingLeft: 34, borderRight: '1.5px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', fontSize: 17.5, fontWeight: 600 }}>
                  Organize promotional activities
                </div>
                <div style={{ borderRight: '1.5px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <MbAvatarStackLarge imgs={['v30s/avatars/elena.jpg', 'v30s/avatars/daniel.jpg']} label="Elena +1" />
                </div>
                <div style={{ borderRight: '1.5px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <MbStatusCellLarge label="Scheduled" bg="#6E7F9F" />
                </div>
                <div style={{ borderRight: '1.5px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15.5, fontWeight: 500, color: '#39435B' }}>
                  May 20, 2027
                </div>
                <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <MbPriorityCell level="Medium" />
                </div>
              </div>

              {/* Row 2.3 */}
              <div style={{ display: 'grid', gridTemplateColumns: gridCols, alignItems: 'center', height: 58 }}>
                <div style={{ display: 'flex', justifyContent: 'center', color: '#8A97B0', fontWeight: 700 }}>···</div>
                <div style={{ paddingLeft: 34, borderRight: '1.5px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', fontSize: 17.5, fontWeight: 600 }}>
                  Conduct event monitoring
                </div>
                <div style={{ borderRight: '1.5px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <MbAvatarStackLarge imgs={['v30s/avatars/marco.jpg', 'v30s/avatars/maria.jpg']} label="Marco +1" />
                </div>
                <div style={{ borderRight: '1.5px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <MbStatusCellLarge label="Scheduled" bg="#6E7F9F" />
                </div>
                <div style={{ borderRight: '1.5px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15.5, fontWeight: 500, color: '#39435B' }}>
                  May 22, 2027
                </div>
                <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <MbPriorityCell level="Medium" />
                </div>
              </div>
            </div>
          </div>

          {/* GROUP 3: Post-Event Evaluation (#00B97D) — Full 2-task table fills bottom seamlessly */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
              <span style={{ color: '#00B97D', fontSize: 18, fontWeight: 700 }}>⌄</span>
              <span style={{ color: '#00B97D', fontSize: 22, fontWeight: 700, letterSpacing: '-0.015em' }}>
                Post-Event Evaluation
              </span>
              <span style={{ color: '#6E7B96', fontSize: 15, fontWeight: 600 }}>2 tasks</span>
            </div>

            <div
              style={{
                border: '1.5px solid #D6DEED',
                borderLeft: '7px solid #00B97D',
                borderRadius: 10,
                overflow: 'hidden',
                backgroundColor: '#FFFFFF',
              }}
            >
              <div style={{ display: 'grid', gridTemplateColumns: gridCols, alignItems: 'center', height: 58, borderBottom: '1.5px solid #E2E8F4' }}>
                <div style={{ display: 'flex', justifyContent: 'center', color: '#8A97B0', fontWeight: 700 }}>···</div>
                <div style={{ paddingLeft: 34, borderRight: '1.5px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', fontSize: 17.5, fontWeight: 600 }}>
                  Collect participant feedback
                </div>
                <div style={{ borderRight: '1.5px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <MbAvatarStackLarge imgs={['v30s/avatars/daniel.jpg', 'v30s/avatars/elena.jpg']} label="Daniel +1" />
                </div>
                <div style={{ borderRight: '1.5px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <MbStatusCellLarge label="Scheduled" bg="#6E7F9F" />
                </div>
                <div style={{ borderRight: '1.5px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15.5, fontWeight: 500, color: '#39435B' }}>
                  May 25, 2027
                </div>
                <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <MbPriorityCell level="Medium" />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: gridCols, alignItems: 'center', height: 58 }}>
                <div style={{ display: 'flex', justifyContent: 'center', color: '#8A97B0', fontWeight: 700 }}>···</div>
                <div style={{ paddingLeft: 34, borderRight: '1.5px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', fontSize: 17.5, fontWeight: 600 }}>
                  Prepare accomplishment report
                </div>
                <div style={{ borderRight: '1.5px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <MbAvatarStackLarge imgs={['v30s/avatars/marco.jpg', 'v30s/avatars/maria.jpg']} label="Marco +1" />
                </div>
                <div style={{ borderRight: '1.5px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <MbStatusCellLarge label="Scheduled" bg="#6E7F9F" />
                </div>
                <div style={{ borderRight: '1.5px solid #E6ECF7', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15.5, fontWeight: 500, color: '#39435B' }}>
                  May 28, 2027
                </div>
                <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <MbPriorityCell level="High" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Ambient Diagonal Glass Sheen */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          background: `linear-gradient(112deg, rgba(255,255,255,0) ${sheenX - 24}%, rgba(255,255,255,0.13) ${sheenX}%, rgba(255,255,255,0) ${sheenX + 22}%)`,
          zIndex: 35,
        }}
      />
    </div>
  );
};
