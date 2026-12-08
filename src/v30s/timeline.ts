export const V30_WIDTH = 3840;
export const V30_HEIGHT = 2160;
export const V30_FPS = 60;
export const V30_DURATION = 1800; // Exactly 30.000 seconds @ 60 fps

/**
 * Exact 60 fps musical accents derived from 24-bit PCM analysis of
 * public/audio/eflow-piano-30s-loop.wav (48 kHz stereo, 30.000s seamless loop).
 */
export const B30 = {
  // Scene 1 (00:00 - 00:04, f0 - f239): Emotional Opening + Loop Entry
  s1Start: 0,
  loopRingClear: 44,      // Loop ring from Scene 8 finishes expanding smoothly past frame edges
  s1ClarityOpen: 98,      // 1.63s piano accent -> dark complexity opens into daylight clarity
  s1RuleDraw: 140,        // 2.33s accent -> cobalt architectural rule draws beneath "clarity?"

  // Scene 2 (00:04 - 00:07, f240 - f419): "Every plan." (Ormoc MSME Trade Fair proposal)
  s2Start: 240,
  s2HeroChord: 253,       // 4.22s MASSIVE chord (rms=0.444) -> proposal pillars lock in
  s2PhaseSweep: 323,      // 5.38s STRONG chord (rms=0.373) -> phase progression pulse

  // Scene 3 (00:07 - 00:10, f420 - f599): "Every task." (Aligned real eFlow hierarchy)
  s3Start: 420,           // 7.00s (chord at 421, rms=0.222)
  s3SubtaskOpen: 477,     // 7.95s -> nested subtask "Prepare venue checklist" expands cleanly
  s3StatusDone: 562,      // 9.37s STRONG chord (rms=0.340) -> subtask completes in emerald #00B97D

  // Scene 4 (00:10 - 00:13, f600 - f779): "Every decision." (Clean Staffing Recommendations)
  s4Start: 600,
  s4CardsIn: 619,         // 10.32s chord -> Maria Santos & Daniel Reyes cards arrive
  s4SelectMaria: 675,     // 11.25s -> cursor selects Maria Santos card (authentic eFlow focus)
  s4ConfirmClick: 718,    // 11.97s -> cursor clicks "Confirm owner"
  s4AvatarFlight: 724,    // Maria's portrait avatar glides smoothly into Owner cell

  // Scene 5 (00:13 - 00:17, f780 - f1019): "Meet eFlow." (Concise Import PDF + Smooth Drag)
  s5Start: 780,           // 13.00s (STRONG chord at 787, rms=0.342)
  s5DragStart: 830,       // Smooth cursor drag of "Ormoc MSME Trade Fair.pdf" begins
  s5AttachHit: 887,       // 14.78s MASSIVE chord (rms=0.423) -> PDF attaches smoothly
  s5ImportClick: 964,     // 16.07s -> cursor clicks "Start import" -> seamless transition

  // Scene 6 (00:17 - 00:23, f1020 - f1379): MAIN ATTRACTION — Proposal -> Living Project Table
  s6Start: 1020,
  s6Group1Type: 1054,     // 17.57s STRONG chord (rms=0.274) -> "Event Planning" + tasks type in
  s6Subtask1: 1110,       // 18.50s chord -> nested subtasks assemble
  s6Group2Expand: 1152,   // "Event Implementation" expands smoothly + types tasks
  s6Group3Expand: 1223,   // 20.38s HUGE chord (rms=0.360) -> "Post-Event Evaluation" expands
  s6AvatarsFly: 1248,     // Realistic staff avatars glide into Owner cells (Office Head confirmed)
  s6MetadataLock: 1323,   // 22.05s MASSIVE chord (rms=0.446) -> Status, Priority & Dates lock; holds readable

  // Scene 7 (00:23 - 00:26, f1380 - f1559): "Your work. Wherever you go."
  s7Start: 1380,
  s7PhoneEnter: 1427,     // Plinth iPhone 18 Pro (real Mobile Homepage) glides in
  s7LockChord: 1462,      // 24.37s STRONG chord (rms=0.343) -> MacBook + iPhone settle in balance

  // Scene 8 (00:26 - 00:30, f1560 - f1799): Brand Finale + Seamless Loop Bridge
  s8Start: 1560,          // 26.00s (MASSIVE chord at 1562, rms=0.419)
  s8Tagline: 1613,        // 26.88s -> "Make everything flow."
  s8Platforms: 1673,      // 27.88s STRONG chord (rms=0.352) -> "Available on" + Web / Android / iOS
  s8LoopPrep: 1742,       // 29.03s -> text releases, cobalt "o" ring centers & expands smoothly to f1799
  s8FinalChord: 1773,     // 29.55s MASSIVE resolving chord (rms=0.444) -> seamless bridge to f0!
  end: 1800,
} as const;

export const C30 = {
  midnight: '#0A1028',
  midnightGlow: '#13204C',
  canvas: '#F5F7FC',
  surface: '#FFFFFF',
  subtle: '#F0F4FB',
  border: '#D6DEED',
  borderSoft: '#E6ECF7',
  text: '#161B35',
  textSec: '#505C77',
  textMuted: '#5E6B85',
  navy: '#00006B',
  cobalt: '#0073EA',
  cobaltBright: '#4DA3FF',
  selected: '#E8EDFF',
  selectedCard: '#E6F2FF',
  groupBlue: '#579BFC',
  groupViolet: '#8B6BE8',
  groupEmerald: '#00B97D',
  statusProgress: '#F4AE36',
  statusComplete: '#00B97D',
  statusTodo: '#579BFC',
  highText: '#C92A3A',
  highBg: '#FDE9E8',
  medText: '#877219',
  medBg: '#FFF2D8',
} as const;

/** Shared TV-safe 4K editorial grid margins */
export const GRID30 = {
  marginX: 220,
  marginY: 150,
  contentW: 3400, // 3840 - 440
} as const;
