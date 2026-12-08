# eFlow Motion

The Phase 2 `EFlowCommercial` composition runs for 20 seconds at 1920 × 1080 and 60 fps. It uses the supplied narration and local, sanitized product views. Open it with `npm run dev`, or review the [render, contact sheet and timing notes](docs/motion/animatic-review.md).

## Hero comparison

A five-second original, deterministic SVG motion experiment inspired by the reference videos' clean typography, staged workflows and product reveals. This is not a production advertisement or a verified recreation of the current eFlow interface.

## Quick preview (no dependencies)
Open `standalone-preview.html` in a browser. Play, pause and scrub the scene.

## Remotion on Windows
Install Node.js 22 LTS, then open PowerShell inside this folder:

```powershell
npm install
npm run dev
```

Select composition `Hero`. It is configured at 1920 × 1080, 60 fps, 300 frames. To export:

```powershell
npm run render
```

Remotion dependency installation and CLI rendering could not be tested in the isolated creation environment (npm registry unavailable). The standalone scene and SVG frame rendering were tested independently. If the Remotion packages resolve to different versions, align `remotion` and `@remotion/cli` to the same exact installed version.

## Files
- `src/scene.mjs`: deterministic original scene; edit this to iterate.
- `src/index.tsx`: Remotion composition adapter.
- `preview.html` and `preview-server.mjs`: development preview without npm packages (`node preview-server.mjs`).
- `standalone-preview.html`: portable snapshot of the scene; regenerate or edit separately when changing source.
- `AGENTS.md`: next-stage design direction.

## Timeline
0–1.5s: Meet eFlow / proposal scanning. 1.5–3.6s: structured task table emerges with nested rows and priority labels. 3.6–5s: desktop workspace and mobile reveal. This simulates an edited AI result, not real inference time. All UI content and branding are illustrative. No soundtrack or narration has been added. The preview does not establish platform release availability.
