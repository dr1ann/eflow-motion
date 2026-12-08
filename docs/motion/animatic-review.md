# EFlowCommercial · Phase 2 review

[Animatic MP4](../../out/eflow-animatic.mp4) · [Contact sheet](../../out/eflow-contact-sheet.png) · [Phase 1 storyboard](storyboard.md)

`EFlowCommercial` is 1,200 frames at 1920 × 1080 and 60 fps. The review export is 960 × 540 at 60 fps. Open the project with `npm run dev` to review either the commercial or the 300-frame `Hero`. The supplied narration begins at frame zero without a timing edit. The composition’s optional `music` prop accepts a local `public/` file path, `startFrame`, `trimStart` and `volume`. Its default is `null`.

## Narration alignment

The ElevenLabs source is mono, 48 kHz, 16-bit PCM and 17.475896 seconds long. The full-file RMS is −18.3 dBFS and peak is −2.1 dBFS. Phrase boundaries were located using 10 ms RMS windows and a −40 dBFS onset threshold, checked against the script order. Brief intra-phrase gaps under about 120 ms were grouped. The result is a phrase map with approximate boundaries rather than phoneme-level alignment. [`timeline.ts`](../../src/commercial/timeline.ts) converts source seconds to the nearest 60 fps frame.

| Narration | Measured interval | Start frame |
| --- | ---: | ---: |
| What if complexity… | 0.23–1.52 s | 14 |
| became clarity? | 1.75–2.88 s | 105 |
| Every plan. | 4.02–4.92 s | 241 |
| Every task. | 5.17–6.05 s | 310 |
| Every decision. | 6.22–7.21 s | 373 |
| Working together, | 7.44–8.50 s | 446 |
| effortlessly. | 8.68–9.52 s | 521 |
| Less friction. | 9.99–11.00 s | 599 |
| More momentum. | 11.20–12.18 s | 672 |
| Meet | 12.82–13.17 s | 769 |
| eFlow. | 13.31–13.88 s | 799 |
| From ideas to execution. | 14.06–15.95 s | 844 |
| Make everything flow. | 16.13–17.48 s | 968 |

The mid-sentence gap after “became clarity?” gives the paper time to settle before the overhead reset. The file moves toward the chooser during “More momentum.” The “Meet” and eFlow mark reveals align individually with those two measured words. Imported rows land on “From ideas to execution.” The last line carries through the device pullback and resolves into the brand card. Its copy settles by frame 1082 and holds through frame 1199.

## Editorial and product decisions

- **f0–748.** An off-axis printed proposal and asymmetrical large type establish the subject. The overhead view uses a changing crop and in-document highlights. Three source fragments align to a single grid, then a dark edge mask carries the proposal toward the product.
- **f749–864.** A cropped chooser gives way to the saved filename and import activity. At f813 the film leaves the importer explicitly with **After processing**. The ready plate arrives at f847. The interval is edited and the UI never shows a time-to-complete estimate.
- **f865–975.** The ready surface opens into the Main table matte. The two groups, parent rows and expanded children resolve into their final slots. A planner opens **Depends on**, selects **Confirm site scope** for **Schedule the build**, saves and gets **Waiting for 1 task**. The importer leaves that cell empty before the planner action.
- **f976–1049.** The same React table surface becomes the monitor during a perspective pullback. A shallow phone turn places the repeated task in the native Main table. The plinth is a Three.js camera projection and the connected screens use CSS perspective with limited subframe blur on fast exterior motion.
- **f1050–1199.** An angle-matched mask passes into the original white eFlow lockup. The public-safe card leaves out the conditional platform line. It retains both approved tagline lines through the final hold.

## UI and asset provenance

The three importer plates came from the actual `ProjectPdfImportPanel` body rendered in a disposable browser harness. It used the original layout CSS, a local dialog shell and injected offline choose, checking and ready states. The two phone row plates came from the original `ProjectTableCells` and its row styles, with a browser adapter for the native primitives. The surrounding native shell and the staggered desktop table are React presentation adaptations from the audited source. The desktop adaptation keeps the original foundation and table styling. These are sanitized fixture views, with native-device and authenticated-app visual parity still pending. A full-app capture attempt in the disposable web copy did not get past the sign-in locator. The five isolated source-capture cases passed.

All names and dates in the product sequence come from the synthetic Community Garden Pilot fixture. Capture requests were restricted to loopback. Figtree and Host Grotesk came from the cached versions declared by the reference apps. Their font licenses are in `public/brand` alongside the original eFlow wordmark paths. No reference footage, music or platform badges appear in the animatic.

## Critique and revision

| Reference | Evaluation of this cut |
| --- | --- |
| 2923 Flowboard | The moving rule carries emphasis across page intake without bathing the interface in color. The pullback retains eFlow’s real work as the focal point. |
| 2924 Authenticator | Repeating **Schedule the build** creates the screen-to-screen relationship. Detailed mobile labels are secondary in the wide shot and easier to inspect in the full-resolution still. |
| 2925 Notion | The overhead scene holds a single typographic hierarchy and gives the document its own readable surface. The first render’s dependency push clipped the surrounding web chrome. The revised crop brings that chrome into frame while keeping the two task names and the editor readable. |
| 2926 Gemini | The paper and one traveling accent draw attention to saved analysis. The cutaway and elapsed-time title give the result room to arrive without implying a processing duration. |
| 2927 Zapier | Row slots and parent-child spacing hold their positions as each row arrives. Keeping the dependency edit after the generated rows distinguishes two actions even at the narration’s compressed pace. |
| 2928 Tutorial | The first render changed abruptly from the ready modal to a bright full-screen table. The revision expands the table from the modal’s region so the cut inherits its location and direction. Frame inspection also caught outgoing lettering crossing the opening wipe. Isolating each scene’s stacking context keeps it behind the incoming matte. The brand wipe carries the angled page edge from earlier scenes. |
| 2929 FlowDesk | A continuous camera move converts the table read into device depth. The plinth and screen reflections remain art-directed animatic treatments. The close phone pass and calmer screen pose establish a visual hierarchy for a future finish pass. |

## Verification

- TypeScript passed. Remotion reported `Hero` as 300 frames and `EFlowCommercial` as 1,200 frames, both at 1920 × 1080 and 60 fps. Two independent 1080p renders of dependency frame 955 had identical PNG hashes.
- FFprobe confirmed the review export’s 960 × 540 H.264 stream, 60 fps, all 1,200 video frames and a 20.000-second container. The review mux trimmed trailing AAC padding without re-encoding the picture. Chromium played the full file and reported 1,200 total video frames and zero drops.
- Comparing the decoded narration envelope with the source gave 1.00000 correlation at zero lag on the 10 ms grid. The supplied WAV disappeared from its named location during render verification. Two Remotion bundles had byte-identical copies, so that original was restored to the named path without overwriting the music bed present in `public/audio`.
- Reviewed the final contact sheet, closely spaced transition frames, and 1080p stills of the dependency and device shots. Both reference repositories still reported clean worktrees.
