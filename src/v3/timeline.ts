export const V3_WIDTH = 1920;
export const V3_HEIGHT = 1080;
export const V3_FPS = 60;
export const V3_DURATION = 1200; // Exactly 20.000 seconds at 60 fps

/**
 * Exact frame numbers derived from measured piano attacks of
 * public/audio/eflow-music-only.wav (48 kHz stereo PCM, 20.000s).
 */
export const BEATS = {
  // 0-3.32s: Opening kinetic hook
  introStart: 0,
  pianoSwell: 60,        // 1.00s
  clarityHit: 106,       // 1.77s — chaos clears, "became clarity?"
  underlineDraw: 146,    // 2.43s — architectural cobalt rule draws on
  doubleAccent: 158,     // 2.64s

  // 3.32-6.88s: Product value ("Every plan. Every task. Every decision.")
  s2Start: 199,          // 3.32s — "Every plan."
  taskHit: 278,          // 4.64s — HUGE piano strike: "Every task."
  decisionHit: 319,      // 5.32s — "Every decision." + dependency click

  // 6.88-9.53s: Meet eFlow & Oversized AI Project Decomposer upload
  s3Start: 413,          // 6.88s — "Meet eFlow." + Decomposer morph
  pdfDrop: 479,          // 7.98s — Community Garden Pilot.pdf drops in
  pdfAttached: 533,      // 8.88s — Saved import + processing trigger

  // 9.53-15.09s: Signature AI Project Decomposer -> Live Main Table
  s4Start: 572,          // 9.53s — Proposal text peels into structure
  group1Lock: 626,       // 10.43s — Plan the pilot locks into table grid
  group2Lock: 705,       // 11.75s — Prepare launch + subtasks unfold
  columnsFill: 746,      // 12.43s — Owners, Priorities, Due dates cascade
  macroPush: 799,        // 13.32s — Macro zoom onto Dependencies + planner confirm
  depSelect: 836,        // 13.93s — Planner selects "Confirm site scope"
  depSave: 866,          // 14.43s — Planner clicks "Save dependencies" -> "Waiting for 1 task"

  // 15.09-17.53s: Connected Experience (Three.js PBR MacBook + iPhone)
  s5Start: 905,          // 15.09s — Seamless pull-back onto 3D MacBook Pro
  phoneEnter: 959,       // 15.98s — 3D iPhone 15 Pro Max glides into foreground
  devicesSettle: 998,    // 16.64s

  // 17.53-20.00s: Brand Finale
  s6Start: 1052,         // 17.53s — Official eFlow wordmark reveals
  finalChord: 1132,      // 18.86s — MASSIVE piano chord: "Make everything flow."
  platformIn: 1152,      // 19.20s — Proposed internal CTA fades in cleanly
  end: 1200,
} as const;

export const PALETTE = {
  canvas: '#F5F5F2',
  canvasCool: '#F2F4F8',
  surface: '#FFFFFF',
  surfaceMuted: '#F7F9FD',
  ink: '#0A1028',
  inkBody: '#161B35',
  inkMuted: '#505C77',
  border: '#D6DEED',
  borderSoft: '#E5EBF5',
  navy: '#00006B',
  cobalt: '#0073EA',
  cobaltSoft: '#E6F1FF',
  violet: '#7B61FF',
  violetSoft: '#EFEAFF',
  highBg: '#FDE8E8',
  highText: '#B42318',
  medBg: '#FEF3C7',
  medText: '#B45309',
  successBg: '#E7F7EF',
  successText: '#067647',
} as const;
