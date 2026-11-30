# Process 3D Model with intro3d: Export your me.glb without Blender

> Goal: Prepare and export `me.glb` directly in the browser via intro3d editor without opening Blender.

---

## Overview

The 3D background in this résumé is a `me.glb` containing **camera animation** and **focus empties**.
intro3d provides a visual web editor where you position your model and setup timeline camera viewpoints, then export a ready-to-use `me.glb`.

---

## Steps After Export

1. **Replace model**: Copy the exported `me.glb` to `web/public/models/me.glb`.
2. **Align focus points**: Copy the `FOCUS_POINTS` array from intro3d into `web/src/data/focusPoints.ts`, ensuring the count matches entries in `web/src/ui/Resume.tsx`.

Run `cd web && npm run dev` to preview.

