export const V30R_WIDTH = 3840;
export const V30R_HEIGHT = 2160;
export const V30R_FPS = 60;
export const V30R_DURATION = 1800; // Exactly 30.000 seconds @ 60 fps

/**
 * 9-Scene Musical Timeline synced to actual 60 fps piano accents in
 * public/audio/eflow-piano-30s-loop.wav (48 kHz stereo, 30.000s loop).
 */
export const BR = {
  // Scene 1 (00:00.0 - 00:03.5, f0 - f209): Expressive Intro + Continuous Loop Push-Through
  s1Start: 0,
  s1PortalClear: 28,      // Official eFlow ribbon arcs clear edges at matched forward velocity
  s1ComplexLock: 14,      // Stratified "What if complexity..." enters with subtle 3D push
  s1ClaritySnap: 98,      // 1.63s piano accent -> strata snap + daylight architectural wipe -> "became clarity?"
  s1ClaritySettle: 140,   // 2.33s accent -> tracking settles & camera straightens

  // Scene 2 (00:03.5 - 00:06.0, f210 - f359): "Every plan."
  s2Start: 210,
  s2Group1: 226,
  s2Group2: 253,          // 4.22s MASSIVE piano chord (rms=0.444)
  s2Group3: 292,
  s2ChordSettle: 323,     // 5.38s STRONG chord (rms=0.373)

  // Scene 3 (00:06.0 - 00:09.0, f360 - f539): "Every task."
  s3Start: 360,
  s3SubtaskOpen: 421,     // 7.02s piano chord -> nested subtask unfolds cleanly
  s3StatusShift: 477,     // 7.95s piano accent -> subtask transitions To Do -> Completed

  // Scene 4 (00:09.0 - 00:12.0, f540 - f719): "Every decision."
  s4Start: 540,
  s4CardsIn: 562,         // 9.37s STRONG chord -> candidate cards lock in
  s4SelectMaria: 604,     // Cursor selects Maria Santos card (authentic Vibe focus)
  s4AssignClick: 642,     // Cursor clicks authentic navy "Assign lead" action
  s4AvatarFlight: 648,    // Maria's portrait lifts (no duplicate!) & curves into People cell

  // Scene 5 (00:12.0 - 00:13.5, f720 - f809): "Meet eFlow."
  s5Start: 720,           // Centered brand introduction ONLY — breathes cleanly
  s5RiseStart: 766,       // Headline smoothly rises upward as eFlow Intelligence emerges underneath
  s5ChordHit: 787,        // 13.12s STRONG chord (rms=0.342) -> Intelligence surface locks in

  // Scene 6 (00:13.5 - 00:16.5, f810 - f989): "Introducing eFlow Intelligence"
  s6Start: 810,
  s6DragStart: 832,       // Curved PDF drag with subtle tilt, shadow tighten & motion blur
  s6AttachHit: 887,       // 14.78s MASSIVE chord (rms=0.423) -> seamless attached file state
  s6GenerateClick: 958,   // Cursor clicks "Generate work plan"

  // Scene 7 (00:16.5 - 00:23.0, f990 - f1379): "From ideas to execution." (Signature Sequence)
  s7Start: 990,           // Shared container smoothly expands into angled work plan
  s7Stage1: 994,          // "Analyzing document..."
  s7Stage2: 1018,         // "Structuring tasks..."
  s7Group1Type: 1022,     // Event Planning rapidly types letter-by-letter (zero blank gap!)
  s7Subtask1: 1088,       // Nested subtask "Prepare venue checklist" unfolds
  s7Group2Expand: 1124,   // Event Implementation expands & types + "Matching people..."
  s7Stage3: 1140,         // "Matching people..."
  s7Group3Expand: 1196,   // Post-Event Evaluation expands (20.38s chord at f1223)
  s7Stage4: 1223,         // "Organizing timelines..."
  s7AvatarsPopulate: 1228,// Multi-person Vibe avatar groups glide into People cells
  s7StraightenLock: 1323, // 22.05s MASSIVE chord (rms=0.446) -> camera straightens to crisp flat read

  // Scene 8 (00:23.0 - 00:26.0, f1380 - f1559): "Your work. Wherever you go."
  s8Start: 1380,
  s8PhoneEnter: 1418,
  s8OrbitLock: 1462,      // 24.37s STRONG chord (rms=0.343)

  // Scene 9 (00:26.0 - 00:30.0, f1560 - f1799): Redesigned Brand Outro + Continuous Loop Push
  s9Start: 1560,          // 26.00s (MASSIVE chord at f1562, rms=0.419)
  s9Tagline: 1606,        // "Make everything flow." kinetic reveal
  s9Platforms: 1656,      // "Available on" + clean Web / Android / iOS vector icons (no pills)
  s9LoopPushStart: 1744,  // Continuous accelerating forward push through official eFlow ribbon geometry
  s9FinalChord: 1773,     // 29.55s MASSIVE resolving chord (rms=0.444)
  end: 1800,
} as const;

/** Source-verified eFlow Vibe Design System palette (foundation-tokens.css) */
export const CR = {
  midnight: '#080E24',      // Crisp architectural dark stage (loop-matched f1799 <-> f0)
  midnightSurface: '#121B3A',
  canvas: '#F5F7FC',        // --eflow-canvas
  surface: '#FFFFFF',       // --eflow-surface
  subtle: '#F0F4FB',        // --eflow-subtle
  border: '#D6DEED',        // --eflow-border
  borderSoft: '#E6ECF7',
  text: '#161B35',          // --eflow-text
  textSec: '#505C77',       // --eflow-text-secondary
  textMuted: '#5E6B85',     // --eflow-text-muted
  navy: '#00006B',          // --eflow-primary
  navyDeep: '#00004F',      // --eflow-primary-hover
  cobalt: '#0073EA',        // eFlow primary blue accent
  cobaltBright: '#60A5FA',  // Official eflow-light.svg interlocking "o" blue!
  selected: '#E8EDFF',      // --eflow-selected
  selectedCard: '#E6F2FF',  // --primary-selected-color (staffing.css)
  groupBlue: '#579BFC',
  groupViolet: '#8B6BE8',
  groupEmerald: '#00B97D',
  statusTodo: '#579BFC',
  statusScheduled: '#6E7F9F',
  statusProgress: '#F4AE36',
  statusReview: '#9B6CEB',
  statusComplete: '#00B97D',
  highText: '#C92A3A',
  highBg: '#FDE9E8',
  medText: '#795008',
  medBg: '#FFF2D8',
} as const;

export const GRIDR = {
  marginX: 220,
  contentW: 3400, // 3840 - 440
} as const;
