import React from 'react';
import { Img, staticFile } from 'remotion';
import { C30 } from './timeline';
import { LEDIPO_STAFF, type StaffMember } from './data';

/** Realistic photographic circular employee avatar with authentic subtle ring */
export const StaffAvatar: React.FC<{
  memberId: StaffMember['id'];
  size?: number;
  ringColor?: string;
  style?: React.CSSProperties;
}> = ({ memberId, size = 76, ringColor = '#FFFFFF', style }) => {
  const person = LEDIPO_STAFF[memberId];
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: 999,
        overflow: 'hidden',
        flexShrink: 0,
        border: `4px solid ${ringColor}`,
        boxShadow: '0 4px 14px rgba(10, 16, 40, 0.14)',
        backgroundColor: '#E8EDFF',
        ...style,
      }}
    >
      <Img
        src={staticFile(person.avatar)}
        style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 20%', display: 'block' }}
      />
    </div>
  );
};

/** Authentic eFlow status pill (matches STATUS_COLORS from references/web selectors.ts) */
export const EflowStatusPill: React.FC<{
  status: 'Completed' | 'In progress' | 'To do';
  height?: number;
  fontSize?: number;
  minWidth?: number;
}> = ({ status, height = 66, fontSize = 42, minWidth = 260 }) => {
  const bg =
    status === 'Completed'
      ? C30.statusComplete
      : status === 'In progress'
        ? C30.statusProgress
        : C30.statusTodo;
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        height,
        minWidth,
        padding: '0 28px',
        borderRadius: 14,
        backgroundColor: bg,
        color: '#FFFFFF',
        fontSize,
        fontWeight: 600,
        letterSpacing: '-0.01em',
        whiteSpace: 'nowrap',
      }}
    >
      {status}
    </div>
  );
};

/** Authentic eFlow priority label (matches .pt-priority--high / --medium) */
export const EflowPriorityLabel: React.FC<{
  priority: 'High' | 'Medium';
  fontSize?: number;
}> = ({ priority, fontSize = 44 }) => {
  const isHigh = priority === 'High';
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '10px 26px',
        borderRadius: 12,
        backgroundColor: isHigh ? C30.highBg : C30.medBg,
        color: isHigh ? C30.highText : C30.medText,
        fontSize,
        fontWeight: 700,
        whiteSpace: 'nowrap',
      }}
    >
      {priority}
    </span>
  );
};

/**
 * Officely / HowDo-inspired refined editorial pointer cursor for tactile interactions.
 * Strictly deterministic from frame coordinates.
 */
export const EditorialCursor: React.FC<{
  x: number;
  y: number;
  pressing?: number; // 0..1 click compression
  opacity?: number;
}> = ({ x, y, pressing = 0, opacity = 1 }) => {
  if (opacity <= 0.01) return null;
  const scale = 1 - pressing * 0.14;
  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        top: 0,
        transform: `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`,
        transformOrigin: '8px 6px',
        opacity,
        pointerEvents: 'none',
        zIndex: 80,
        filter: 'drop-shadow(0 14px 26px rgba(10, 16, 40, 0.28))',
      }}
    >
      {/* Subtle tactile click ripple */}
      {pressing > 0.05 && (
        <div
          style={{
            position: 'absolute',
            left: -26,
            top: -26,
            width: 68,
            height: 68,
            borderRadius: 999,
            border: `4px solid ${C30.cobalt}`,
            opacity: pressing * 0.7,
            transform: `scale(${(0.65 + pressing * 0.65).toFixed(3)})`,
          }}
        />
      )}
      <svg width="64" height="74" viewBox="0 0 32 37" fill="none">
        <path
          d="M4.2 2.4L27.8 18.6C29.1 19.5 28.6 21.5 27 21.8L17.3 23.6L12.1 32.1C11.2 33.6 9 33.1 8.8 31.4L4.2 2.4Z"
          fill="#0A1028"
          stroke="#FFFFFF"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

/** Fast deterministic typewriter helper with blinking-free clean cursor edge */
export function typedSlice(text: string, progress: number): string {
  if (progress <= 0) return '';
  if (progress >= 1) return text;
  const count = Math.max(1, Math.round(text.length * progress));
  return text.slice(0, count);
}
