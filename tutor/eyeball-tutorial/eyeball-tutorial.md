# Eye Tracking Tutorial: Making Eyes Follow the Cursor

> Goal: Understand how the 3D character's eyes follow the cursor and how to wire it up on custom models.

---

## How It Works

The scene code searches meshes inside the model by name:
**Any mesh whose name includes `eye`** (case-insensitive, e.g. `eye`, `eyes`, `eye_L`) will automatically have cursor-following enabled.

---

## For Your Own Model

1. In your 3D modeling tool, name the eye mesh objects containing `eye`.
2. Export as `me.glb` and place into `web/public/models/me.glb`.
3. Start the dev server (`npm run dev`) and test cursor movement.

