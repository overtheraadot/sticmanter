# Bangun Rumah — "Kenapa Rumah Dibangun Harus Urut"

Example project (82 s, 1080x1920, 30 fps). The full worked example for
the pipeline in the root README. Narration by Aria (female), speed 70.

## The idea

A house is built in a strict order, like cooking — you cannot skip
steps. The video explains the order: foundation first, then columns and
beams (the skeleton), then brick walls + plaster, then the roof last (so
workers inside don't get rained on), then finishing (floor, paint,
electricity, water). Closing: a sturdy house is about the right order,
not the price — "like a relationship, if the foundation is strong, any
storm still stands."

## v2 — parts fall from the sky

The v1 video cut abruptly between stages (a house suddenly appearing
with no origin). The v2 rebuild fixes that: **each part falls from the
sky in order** — foundation drops in, then the skeleton, then the walls,
then the roof, then the finishing details. Each drop is an ease-in fall
(~1.0 s) with a small landing bounce and a dust puff, a whoosh while
falling and a thud on landing. During the fall the base is the previous
stage; once landed, the base switches to the new stage.

## Files

- `script.json` — the approved 11-line narration (one line per shot).
- `build_stages.py` — Blender script that builds the house in 6 stages
  (stage 0 empty land → stage 5 finished detailed house) and renders
  each stage at 1080x1920 with the same camera, golden-hour light.
  Run: `blender -b --python build_stages.py`. It also writes
  `web/stages/proj.json`, the projection table that maps 3D world
  positions to 2D screen positions for placing the stickman.
- `build_drops.py` — Blender script that renders the 6 drop images:
  `stage0_empty.png` (full render of the empty plot) plus 5 transparent
  layers holding only the newly added parts (`drop_foundation.png`,
  `drop_skeleton.png`, `drop_walls.png`, `drop_roof.png`,
  `drop_finishing.png`). Same camera, lens, lights and materials as the
  stages. Run: `blender -b --python build_drops.py`.
- `web/shots.js` — one shot per narration line. Each shot draws the
  stage background and places the narrator (plain blue-shirt stickman,
  no hat, head tilt .22 — this video's narrator is an explainer, not
  the Rp-logo character, so no money logo). Drop shots use
  `dropShot(ctx, lt, fromStage, toStage, layerId)`: previous stage
  underneath while the layer falls, new stage once it has landed.
- `audio.py` — SFX mix placed on the whisper word timings: whoosh at
  "tiba-tiba", shovel digs on the foundation lines, thuds on "beban"
  and "miring", hammer on the skeleton, brick sets on the walls, tile
  clatter on the roof. Needs `audio/words_new.json` (whisper alignment)
  and `audio/vo.wav` (narration) — both generated during the project,
  not stored in this repo.

## Stage contents

- Stage 0: empty land (ground, tree, bush, clouds, sky).
- Stage 1: foundation (footings, slab).
- Stage 2: skeleton (columns + beams).
- Stage 3: brick walls + plaster.
- Stage 4: roof (tile rows + ridge cap, gutters).
- Stage 5: finished house — tile rows, glowing framed windows + blue
  shutters, paneled door, porch, steps, fence, stone path, plants,
  lamp, tree. Golden-hour light throughout.

## Notes

- The narrator's faces stay above the caption band (y 1250–1420).
- The finished master is ~308 MB. It exceeds the 100 MB
  Instagram/Threads cap — compress a separate post version (CRF 23)
  for those platforms; YouTube takes the master as-is.
- Known nits in v2: a scaffold / spare tiles pop out at the stage 4→5
  switch; the walls drop is invisible for its first ~0.4 s.
