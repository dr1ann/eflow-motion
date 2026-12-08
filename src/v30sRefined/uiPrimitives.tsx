import React from 'react';
import { Img, staticFile } from 'remotion';
import { CR } from './timeline';
import { REFINED_STAFF, type StaffId } from './data';
import { EASE_V4, lerp4, prog4 } from '../v4/PageCam4K';

/** Single photographic circular avatar using eFlow Vibe portrait ring */
export const VibePortrait: React.FC<{
  memberId: StaffId;
  size: number;
  ringColor?: string;
  ringWidth?: number;
}> = ({ memberId, size, ringColor = '#FFFFFF', ringWidth = 4 }) => {
  const member = REFINED_STAFF[memberId];
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: 999,
        overflow: 'hidden',
        border: `${ringWidth}px solid ${ringColor}`,
        boxShadow: '0 8px 20px rgba(10, 16, 40, 0.14)',
        backgroundColor: '#E8EEF8',
        flexShrink: 0,
      }}
    >
      <Img
        src={staticFile(member.avatar)}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center 18%',
          display: 'block',
        }}
      />
    </div>
  );
};

/**
 * Authentic eFlow Vibe overlapping avatar group (PeopleAvatarStack.tsx).
 * First member represents the Task Lead; subsequent overlapping avatars represent Contributors.
 */
export const VibeAvatarGroup: React.FC<{
  members: StaffId[];
  size?: number;
  overlap?: number;
  showLeadName?: boolean;
  fontSize?: number;
  roleSuffix?: boolean;
}> = ({
  members,
  size = 66,
  overlap = 18,
  showLeadName = false,
  fontSize = 40,
  roleSuffix = false,
}) => {
  const lead = REFINED_STAFF[members[0]];
  const extraCount = members.length - 1;
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 20 }}>
      <div style={{ display: 'inline-flex', alignItems: 'center' }}>
        {members.map((id, idx) => (
          <div
            key={`${id}-${idx}`}
            style={{
              marginLeft: idx === 0 ? 0 : -overlap,
              zIndex: members.length - idx,
              position: 'relative',
            }}
          >
            <VibePortrait
              memberId={id}
              size={size}
              ringColor={idx === 0 ? '#FFFFFF' : '#FFFFFF'}
              ringWidth={4}
            />
          </div>
        ))}
      </div>
      {showLeadName && (
        <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.18 }}>
          <span style={{ fontSize, fontWeight: 600, color: CR.text, whiteSpace: 'nowrap' }}>
            {lead.firstName}
            {extraCount > 0 ? ` +${extraCount}` : ''}
          </span>
          {roleSuffix && (
            <span style={{ fontSize: Math.round(fontSize * 0.72), fontWeight: 500, color: CR.textMuted, whiteSpace: 'nowrap' }}>
              Lead{extraCount > 0 ? ` · ${extraCount} contrib.` : ''}
            </span>
          )}
        </div>
      )}
    </div>
  );
};

/**
 * Authentic eFlow Vibe Table Status Cell (crisp rectangular Vibe label block,
 * NOT an oversized rounded pill!).
 */
export const VibeStatusCell: React.FC<{
  status: 'Completed' | 'In Progress' | 'To Do' | 'Scheduled';
  height?: number;
  fontSize?: number;
  width?: number;
}> = ({ status, height = 62, fontSize = 36, width = 250 }) => {
  const bg =
    status === 'Completed'
      ? CR.statusComplete
      : status === 'In Progress'
        ? CR.statusProgress
        : status === 'To Do'
          ? CR.statusTodo
          : CR.statusScheduled;

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        height,
        width,
        borderRadius: 10, // Crisp Vibe rectangular block (5px@1x -> 10px@4K)
        backgroundColor: bg,
        color: '#FFFFFF',
        fontSize,
        fontWeight: 700,
        letterSpacing: '-0.01em',
        whiteSpace: 'nowrap',
      }}
    >
      {status}
    </div>
  );
};

/** Clean Vibe Priority text indicator (minimal tint, crisp rectangular radius) */
export const VibePriorityCell: React.FC<{
  priority: 'High' | 'Medium';
  fontSize?: number;
}> = ({ priority, fontSize = 36 }) => {
  const isHigh = priority === 'High';
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 12,
        padding: '10px 24px',
        borderRadius: 8,
        backgroundColor: isHigh ? CR.highBg : CR.medBg,
        color: isHigh ? CR.highText : CR.medText,
        fontSize,
        fontWeight: 700,
        whiteSpace: 'nowrap',
      }}
    >
      <span
        style={{
          width: 12,
          height: 12,
          borderRadius: 3,
          backgroundColor: isHigh ? CR.highText : '#D97706',
        }}
      />
      {priority}
    </div>
  );
};

/** Restrained source-aligned 4-point intelligence sparkle icon */
export const IntelligenceSparkle: React.FC<{
  size?: number;
  color?: string;
}> = ({ size = 54, color = CR.cobalt }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M12 2.5C12.7 7.6 16.4 11.3 21.5 12C16.4 12.7 12.7 16.4 12 21.5C11.3 16.4 7.6 12.7 2.5 12C7.6 11.3 11.3 7.6 12 2.5Z"
      fill={color}
    />
    <path
      d="M19 2.5C19.25 4.2 20.3 5.25 22 5.5C20.3 5.75 19.25 6.8 19 8.5C18.75 6.8 17.7 5.75 16 5.5C17.7 5.25 18.75 4.2 19 2.5Z"
      fill={color}
      opacity="0.72"
    />
  </svg>
);

/** Refined editorial cursor pointer with smooth scale press */
export const RefinedCursor: React.FC<{
  x: number;
  y: number;
  pressing?: number;
  opacity?: number;
  scale?: number;
}> = ({ x, y, pressing = 0, opacity = 1, scale = 1 }) => {
  if (opacity <= 0.01) return null;
  const s = scale * (1 - pressing * 0.12);
  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        top: 0,
        transform: `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${s.toFixed(4)})`,
        transformOrigin: '6px 4px',
        opacity,
        pointerEvents: 'none',
        zIndex: 90,
        filter: 'drop-shadow(0 14px 24px rgba(10, 16, 40, 0.24))',
      }}
    >
      <svg width="74" height="86" viewBox="0 0 28 32" fill="none">
        <path
          d="M3 2.5L23.5 16.2L13.8 18.1L9.6 27.6L3 2.5Z"
          fill="#11162E"
          stroke="#FFFFFF"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

/** Expressive baseline-masked kinetic headline with animated letter-tracking compression */
export const KineticHeading: React.FC<{
  words: Array<{ text: string; color?: string; weight?: number }>;
  frame: number;
  startFrame: number;
  fontSize?: number;
  align?: 'left' | 'center';
  stagger?: number;
  duration?: number;
  trackStart?: number; // em
  trackEnd?: number;   // em
}> = ({
  words,
  frame,
  startFrame,
  fontSize = 186,
  align = 'left',
  stagger = 4,
  duration = 28,
  trackStart = 0.035,
  trackEnd = -0.038,
}) => {
  const overallT = prog4(frame, startFrame, startFrame + duration + words.length * stagger, EASE_V4.appleOut);
  const tracking = lerp4(trackStart, trackEnd, overallT);

  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'nowrap',
        justifyContent: align === 'center' ? 'center' : 'flex-start',
        alignItems: 'baseline',
        gap: `${Math.round(fontSize * 0.26)}px`,
        letterSpacing: `${tracking.toFixed(4)}em`,
        lineHeight: 1.04,
      }}
    >
      {words.map((w, idx) => {
        const t = prog4(frame, startFrame + idx * stagger, startFrame + idx * stagger + duration, EASE_V4.appleOut);
        const ty = lerp4(fontSize * 1.12, 0, t);
        const op = Math.min(1, t * 2.2);
        return (
          <span
            key={`${w.text}-${idx}`}
            style={{
              display: 'inline-block',
              overflow: 'hidden',
              paddingBottom: Math.round(fontSize * 0.14),
              marginBottom: -Math.round(fontSize * 0.14),
              verticalAlign: 'bottom',
            }}
          >
            <span
              style={{
                display: 'inline-block',
                fontSize,
                fontWeight: w.weight ?? 700,
                color: w.color ?? CR.text,
                transform: `translate3d(0, ${ty.toFixed(1)}px, 0)`,
                opacity: op,
              }}
            >
              {w.text}
            </span>
          </span>
        );
      })}
    </div>
  );
};

/** Deterministic fast letter-by-letter typing slice with crisp subtle caret */
export const typedSlice = (text: string, progress: number): string => {
  if (progress <= 0) return '';
  if (progress >= 1) return text;
  const count = Math.max(1, Math.floor(progress * text.length));
  return text.slice(0, count);
};
