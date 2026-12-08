/**
 * Rebalanced 30-second (1,800 frames @ 60 fps) timeline for EFlowCommercial30sPolish.
 * Preserves the exact 30.000s runtime and official circle loop (f1736 -> f1799 -> f0)
 * while giving:
 *   - Scene 1 opening typography room to breathe cleanly (f0–f215)
 *   - Scene 6 continuous shared-element PDF upload a tactile 1.45s (87 frames: f808–f895)
 *   - Scene 8 living Apple-style MacBook + Mobile My Work reveal 3.95s + calm midnight dissolve
 */
export const BP = {
  // Scene 1 (00:00.0 – 00:03.6, f0 – f215): Spatially stable "What if" + smooth complexity -> clarity transform
  s1Start: 0,
  s1PortalClear: 30,
  s1TransformStart: 96,      // Dark -> light gradual dissolve + complexity -> became clarity?
  s1TransformEnd: 146,       // Calm 0.83s ambient & typographic transformation

  // Scene 2 (00:03.6 – 00:06.1, f216 – f365): Restored "Every plan." + cinematic angled Ormoc Main Table
  s2Start: 216,
  s2ChordSettle: 324,

  // Scene 3 (00:06.1 – 00:08.8, f366 – f527): "Every task."
  s3Start: 366,
  s3SubtaskOpen: 422,
  s3StatusShift: 472,

  // Scene 4 (00:08.8 – 00:11.6, f528 – f695): "Every decision."
  s4Start: 528,
  s4CardsIn: 552,
  s4SelectMaria: 590,
  s4AssignClick: 626,
  s4AvatarFlight: 632,

  // Scene 5 (00:11.6 – 00:13.0, f696 – f779): "Meet eFlow" (no period)
  s5Start: 696,
  s5RiseStart: 740,

  // Scene 6 (00:13.0 – 00:16.2, f780 – f971): eFlow Intelligence + 1.45s continuous shared-element PDF upload
  s6Start: 780,
  s6DragStart: 808,          // File enters naturally with subtle rotation
  s6CenterArrive: 856,       // Decelerates smoothly into drop-zone center (0.80s)
  s6ExpandDone: 895,         // Same component expands horizontally into attached layout (0.65s -> 1.45s total!)
  s6ClickFrame: 950,         // Cursor glides smoothly onto active "Generate work plan" and clicks

  // Scene 7 (00:16.2 – 00:22.1, f972 – f1325): Preserved continuous work plan generation
  s7StraightenLock: 1296,    // Camera pulls back and straightens cleanly

  // Scene 8 (00:22.1 – 00:26.05, f1326 – f1563): Living Apple-style MacBook Main Table + Mobile My Work
  s8Start: 1326,
  s8PhoneEnter: 1364,
  s8HeadlineExitStart: 1506, // "Your work. Wherever you go." begins calm exit
  s8HeadlineGone: 1534,      // 100% gone well before Scene 9!
  s8DevicesFadeStart: 1536,  // Subtle camera pullback + gentle light-to-navy environment dissolve
  s8DevicesGone: 1584,       // Devices completely gone before logo appears

  // Scene 9 (00:26.05 – 00:30.0, f1564 – f1799): Calm midnight outro + preserved official circle loop
  s9BgStart: 1536,           // Gradual light -> midnight lighting shift
  s9LogoStart: 1592,         // Logo reveals ONLY after headline & devices are 100% gone!
  s9Tagline: 1624,           // "Getting things done"
  s9Platforms: 1656,         // "Available on" Web · Android · iOS
  // Official circle loop preserved identically at f1736 -> f1799 -> f0
  end: 1800,
} as const;
