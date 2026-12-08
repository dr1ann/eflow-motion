export const V4_WIDTH = 3840;
export const V4_HEIGHT = 2160;
export const V4_FPS = 60;
export const V4_DURATION = 1200; // Exactly 20.000 seconds @ 60 fps

/**
 * Exact frame numbers derived from 24-bit PCM onset/flux analysis of
 * the solo piano soundtrack (Meaningful Love, 48 kHz stereo, 20.000s).
 * Strictly zero SFX — every cut, match-cut, and camera accent locks directly to the piano.
 */
export const V4_BEATS = {
  // Act I (0.00s - 3.30s): Emotional Opening
  openStart: 0,
  complexitySwell: 65,      // 1.08s — MASSIVE piano entry (rms=0.397): dark complexity slices open into daylight
  clarityReveal: 104,       // 1.73s — "became clarity?" settles in architectural focus
  clarityHold: 144,         // 2.40s — subtle accent hold

  // Act II (3.30s - 6.18s): Value Montage (3 distinct compositions)
  planHit: 198,             // 3.30s — HUGE chord (rms=0.357): "Every plan." (oblique 3D macro of real table)
  taskHit: 278,             // 4.63s — HUGE chord (rms=0.359): "Every task." (extreme close-up split)
  decisionHit: 318,         // 5.30s — HUGE chord (rms=0.369): "Every decision." (spotlight on Recommend staff)

  // Act III (6.18s - 9.40s): Meet eFlow & Real Import PDF
  meetStart: 371,           // 6.18s — STRONG chord (rms=0.243): "Meet eFlow." + real Import PDF modal
  pdfFlightStart: 439,      // 7.32s — Proposal PDF enters arc toward Choose PDF
  pdfAttachHit: 478,        // 7.97s — HUGE chord (rms=0.360): PDF lands -> Saved import + real processing state
  processingPeak: 525,      // 8.75s — Camera pushes into work table extraction

  // Act IV (9.40s - 15.07s): Signature Transformation -> Real Main Table + Staffing Confirmation
  transformStart: 564,      // 9.40s — Match-cut expansion directly into real Main Table
  tableSweep: 584,          // 9.73s — 3D PageCam sweep across Plan the pilot & Prepare launch
  group2Focus: 652,         // 10.87s — Focus glides to Prepare launch (Unassigned)
  staffingOpen: 745,        // 12.42s — MASSIVE chord (rms=0.393): Real Recommend staff dialog elevates
  staffingConfirm: 798,     // 13.30s — HUGE chord (rms=0.341): Confirm owner -> Build Lead assigned + In progress!
  staffedPullback: 825,     // 13.75s — Triumphant pull-back across complete living Main Table

  // Act V (15.07s - 17.97s): Connected Experience (Plinth Photorealistic Hardware)
  devicesStart: 904,        // 15.07s — Seamless transition from desktop screen into Plinth MacBook Pro
  phoneGlide: 947,          // 15.78s — Plinth iPhone Pro glides into foreground right
  devicesLock: 1011,        // 16.85s — STRONG chord (rms=0.246): Both devices lock in studio balance

  // Act VI (17.97s - 20.00s): Brand Finale (Midnight Navy Bookend)
  finaleStart: 1078,        // 17.97s — Match-cut portal into eFlow Midnight Navy + official wordmark
  taglineHit: 1131,         // 18.85s — STRONG chord (rms=0.256): "Make everything flow."
  platformResolve: 1171,    // 19.52s — RESOLVING chord (rms=0.203): "Web · Android · iOS"
  end: 1200,
} as const;

/** Canonical eFlow tokens verified directly from references/web/src/styles/foundation-tokens.css */
export const EFLOW_TOKENS = {
  midnight: '#0A1028',
  midnightSurface: '#141E3C',
  canvas: '#F5F7FC',
  surface: '#FFFFFF',
  subtle: '#F0F4FB',
  border: '#D6DEED',
  text: '#161B35',
  textSecondary: '#505C77',
  textMuted: '#5E6B85',
  navy: '#00006B',
  cobalt: '#0073EA',
  cobaltBright: '#4DA3FF',
  selected: '#E8EDFF',
  groupBlue: '#579BFC',
  groupViolet: '#8B6BE8',
  statusProgress: '#F4AE36',
  statusComplete: '#00B97D',
} as const;
