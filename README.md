# Sticmanter

Stickman explainer videos for the `@sticmanter` channel (9:16 vertical
shorts, 1080x1920, 30 fps). This repo holds the **code and the
instructions** so any AI can reproduce the same videos — same characters,
same pipeline, same result.

**What is NOT in this repo:** the finished video files. They are 300+ MB
each and GitHub refuses files over 100 MB. Videos live with the editor;
this repo holds everything needed to rebuild them. The stick-figure
animation kit is also NOT in this repo — it is a prerequisite installed
separately (see below).

## Two methods — pick one per video

- **Method 1 (this repo's own method):** 2D stickman drawn on canvas +
  detailed 3D Blender backgrounds, with the fixed characters Otong,
  Pak RT and Mbah Dayem. This is the pipeline in the sections below.
- **Method 2 (3D kit):** the characters AND the world rendered in 3D
  with Three.js + Remotion — ball-head stick figures in a real 3D set,
  one continuous camera move, captions synced to every word. The kit
  lives in `kits/animated-shorts-kit/` with its own labeled README.
  The kit was made by Styx (@styxscales) and is free to use; it is
  included here with credit, unmodified, so the workflow is
  self-contained. Do not relabel it as our own work.

## Who this is for

An AI (or a human) that has to make the next `@sticmanter` video and get
the same look as the existing ones: the ayam berkokok video, the kucing
mendarat video, the Rp-logo story, and the bangun rumah video. Read this
README top to bottom, then follow `docs/pipeline.md` and `docs/style.md`.

## The characters

Three fixed identities, used in every video. Their code is
`characters/characters.js` (v5 is the approved official identity) and
their reference sheet is `characters/character-sheet-v5.png`. Read
`characters/README.md` for the design rules.

- **Otong** — kid, anime bangs in front (Nobita-style fringe), round
  glasses, orange shirt.
- **Pak RT** — black peci (songkok, normal height), mustache, brown batik
  shirt with a dense, HD-clear yellow flower motif. **No sarung.**
- **Mbah Dayem** — white hair tied in a bun, clear wrinkles, pink kebaya.
  **No sarong.**

The one rule that defines them: **body = clothes, one round bean form.**
The torso IS the garment — one rounded bean shape filled with the
shirt/kebaya/batik colour and pattern, belt and motif drawn on it. There
is no separate body underneath and no clothes layered on top of a body.
Bodies are slim and round (never fat, never boxy). Legs are thin navy
stick lines with dark shoes.

## Prerequisites (installed separately, not in this repo)

- **Stick-figure animation kit** — the 2D canvas engine that draws the
  stickman, renders stills and the full video, and handles captions and
  SFX. It is a prerequisite: install it first, then drop this repo's
  `characters/characters.js` and per-project `web/shots.js` into it.
  The kit itself is third-party and is deliberately not copied here.
- **Animated Shorts Kit (Method 2)** — included in this repo at
  `kits/animated-shorts-kit/` (see its README for the labeled file map).
  Needs Node.js 18+ and ffmpeg. Made by Styx (@styxscales), free to
  use, credited in the kit folder — not our work, do not relabel it.
- **Blender 4.0.2** — for the 3D backgrounds (Eevee, CPU render).
- **FFmpeg** — for the final encode (H.264 + AAC, 48 kHz).
- **Node.js** — for the still/video render steps.
- **whisper.cpp** — for word-level narration alignment (base model,
  `--output-json-full`).
- **Muse TTS** — for narration voices (see `docs/pipeline.md`).
- **Python 3** with `numpy`, `scipy`, `soundfile` — for the SFX mix
  (`audio.py`).

## The pipeline (in order — do not skip steps)

### 1. Story first, approval before anything
Find a REAL story first (something that actually happened — not news, not
a TV show). Send it to the channel owner for approval. **Build nothing
until it is approved.** One narration line becomes one shot. Every
narrated action must be visibly happening on screen — if the narration
says it, the video must show it.

### 2. Narration script (`script.json`)
Write the narration as a JSON array of strings, one line per shot. Show
the script to the owner and get it approved before animating. Example:
`projects/bangun-rumah/script.json` (11 lines). Female explainer voice
is the default; use a male voice only when the story calls for it.

### 3. Narration audio
Generate the voice with Muse TTS, language Indonesian:
- Female explainer: voice `avocado_v2:MAI_01` (Aria), speed **70**.
- Male narration: voice `avocado_v2:MAI_03` (Helio), speed **90**.
Save as `audio/vo.wav`. Keep the separate narration audio file — it is
delivered to the owner together with the finished video.

### 4. Word alignment
Run whisper.cpp on the narration audio with the base model and
`--output-json-full`. This produces the per-word timings
(`audio/words_new.json`) that drive captions and SFX placement. Keep
these timings — never regenerate them later in the pipeline.

### 5. Shots (`web/shots.js`)
Write one shot per narration line. Each shot draws the background and
places the character(s). Rules:
- Frame is 1080x1920. Safe area: x 100–980, y 220–1500.
- **Caption band is y ~1250–1420.** Keep faces and props out of it.
- Captions: Poppins Bold, white with a dark outline, 1–2 words,
  lowercase, via the `capText()` helper (typewriter reveal from the
  left).
- SFX gain around 0.38.
- Camera follows whoever is being narrated.
- See `projects/bangun-rumah/web/shots.js` for a complete example.

### 6. Background — 2D stickman + detailed 3D world
The house / background is a detailed 3D Blender build, not a flat
drawing: golden-hour light (low warm sun, deeper blue sky, warm glowing
windows), same camera and framing for every stage. Build it in stages
(one stage per construction step) with `build_stages.py`. For the
drop-from-sky variant, render transparent layers of only the newly added
parts with `build_drops.py` — each part falls from above the frame
(ease-in, ~1.0 s), lands with a small bounce and a dust puff, with a
whoosh on falling and a thud on landing.

### 7. Stills first, then motion, then video
Render stills (`node render.js stills`), review them, fix what is wrong.
Only then render the full video. On a fix, change ONLY what was named —
never rebuild everything from scratch.

### 8. Sound (`audio.py`)
Mix the SFX on the whisper word timings: whoosh, thud, dig, hammer,
brick, tile clatter, chime. SFX are placed at the words they belong to,
not at fixed times. See `projects/bangun-rumah/audio.py`.

### 9. Full render
Render the video at 1080x1920, 30 fps, H.264 + AAC 48 kHz. Verify the
full decode is clean and check frames mid-video before delivering.

### 10. Delivery
Send BOTH the video file AND the separate narration audio (the owner
edits in CapCut). Subtitles stay in the video. Never put scene titles,
numbers or timestamps on screen. Every video carries a small corner
watermark: platform logo + `@sticmanter` (IG, FB, TikTok each paired
with the username), small, not overlapping captions or the main action.
Post only when the owner confirms what to post and when. Note: the
master file is ~300 MB — it exceeds the 100 MB Instagram/Threads cap,
so compress a separate post version (CRF 23) for those platforms;
YouTube takes the master as-is.

## Rules that must not be broken

- **Story approval first.** No build, no stills, no render before the
  story is approved.
- **Stills before video.** Review stills, fix, then render.
- **Change only what was named** on a fix.
- **Run render steps manually. Never run `make.sh`** — it re-runs the
  align step and overwrites the whisper timings.
- **Discussion is not an order.** Talking about an idea, an example, or
  a document is not an instruction to build it. Only a clear, explicit
  instruction starts a build, a recording, or an upload. A stop order
  halts work immediately in the named scope.
- **Free only.** No paid tools, no paid plans, no Flow credits.
- **Original work only.** The videos are built by us (Blender, stickman
  code) — stock footage is not used, and other people's content is not
  taken. Third-party kits used in this repo (the stick-figure kit, the
  Animated Shorts Kit) stay credited to their makers in their own
  folders and are never relabeled as our work.

## Repo layout

```
README.md                  this file
characters/
  characters.js            v5 canonical character code (approved identity)
  character-sheet-v5.png   approved reference sheet (v5)
  character-sheet-v4.png   earlier version (reference only)
  character-sheet-v3.png   earlier version (reference only)
  README.md                character design rules
kits/
  animated-shorts-kit/     Method 2: 3D stickman kit by Styx (@styxscales),
                           free to use, credited — see its README.md for
                           the labeled file map (SKILL.md, references/,
                           library/, code/)
projects/
  bangun-rumah/            example project: "Kenapa Rumah Dibangun Harus Urut"
    script.json            approved 11-line narration
    build_stages.py        Blender 3D house stages
    build_drops.py         Blender transparent drop layers
    audio.py               SFX mix on whisper word times
    web/shots.js           shot definitions (one per narration line)
    README.md              project notes
docs/
  pipeline.md              voices, whisper alignment, render steps
  style.md                 watermark spec, caption spec, delivery rules
```

## Example project

`projects/bangun-rumah/` is the full worked example: "Kenapa Rumah
Dibangun Harus Urut" (82 s). Its v2 rebuild makes each house part fall
from the sky in order (foundation, skeleton, walls, roof, finishing)
instead of cutting between stages. Start there when making a new video.
