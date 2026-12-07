# Animated Shorts Kit — 3D stickman video method (Method 2)

## What this is

A complete starter kit for making viral-style 3D stickman animated Shorts
(YouTube Shorts, TikTok, Reels): ball-head characters in a real 3D world,
one smooth camera move from start to finish, and captions synced to every
word. Built on Three.js + Remotion (TypeScript). Free to use. Works on
Windows, Mac and Linux.

## Source and credit

**This kit was made by Styx (@styxscales).** It is NOT made by
overtheraadot. Original download page:
https://stickmankit.styxscales.workers.dev/ — free to use.

It is included in this repo (in its own folder, unmodified) so the
sticmanter workflow is self-contained: any AI that reads this repo can
follow the kit's method without hunting for a separate download. The
kit's own files keep their original content and structure. Do not
relabel this kit as your own work.

## How it differs from Method 1

- **Method 1** (this repo's own method, see the main README): 2D stickman
  drawn on canvas + detailed 3D Blender backgrounds, with the fixed
  characters Otong, Pak RT and Mbah Dayem.
- **Method 2** (this kit): the characters AND the world are rendered in
  3D (Three.js/Remotion). The characters are ball-head stick figures in
  a real 3D set (grocery store, 1930s downtown street). One continuous
  camera move instead of cuts. Pick the method that fits the story.

## Labeled file map — read this first

| Label | Path | What it is — when to read it |
|---|---|---|
| START HERE | `SKILL.md` | The kit's own entry point: what is inside, the workflow in short, how to work with the user. Read first. |
| WORKFLOW | `references/01_WORKFLOW.md` | The 4-step method + versions, render, checks. Read before starting any video. |
| STORY | `references/02_STORY_FORMULA.md` | Hook, story arc, details, ending, captions, sound. Read when writing the script. |
| CAMERA | `references/03_CAMERA_GRAMMAR.md` | Measured camera rules: push-ins, travel instead of cutting, framing. Read when planning shots. |
| SHAPES | `references/04_SHAPE_GUIDE.md` | Character shapes, proportions, line weight. Read when building or editing characters. |
| AGENT TEAM | `references/05_AGENT_TEAM.md` | Ready prompts for the agent team, the director and the judge. Read when improving a version. |
| CHECKS | `references/06_CHECKS.md` | Logic + framing checklists and hard gates. Read before every render — run them with code, not by eye. |
| LIGHT (basic) | `references/07_BASIC_LIGHT.md` | Simple light rules. Read when lighting a scene. |
| LIGHT (premium) | `references/08_PREMIUM_LIGHT.md` | Premium light: measure → compare → prompt, two tiers Lite / Full. Read after v1, always. |
| CHARACTERS | `library/characters/characters.json` + `CHARACTERS.md` | 20 ready characters (looks, shapes, expressions). Cast from here first. |
| SETS | `library/environments/ENVIRONMENTS.md` | Grocery store, workshop, downtown street, cars, props, base palette. Build sets from here first. |
| STUDIO CODE | `code/` | The working mini studio (Three.js + @react-three/fiber + Remotion, TypeScript). See `code/CODE_README.md` for the run commands and the file map. |
| EXAMPLE VIDEO | `code/src/videos/01_example/` | A complete example video project (timeline, stage, takes, set, look). Copy this folder to start a new video. |
| TEMPLATE | `code/src/videos/_template/` | Empty template for a new video. Copy it when the example does not fit. |
| CHARACTER ENGINE | `code/src/engine/chars/` | 20 characters (looks, shapes), body parts, faces, 16 expressions (`charparts.ts`); rig: poses, walk, grips, gaze, mouth (`rig.tsx`). |
| CHARACTER ENGINE (Full light) | `code/src/engine/chars_full/` | Full-light variants: sun-following ball face shading, brush line weight, wedge brows, black glasses. Swapped in when `REMOTION_LOOK=full`. |
| SETS (code) | `code/src/engine/kits/` | Grocery interior + shop front + cart (`grocery/`); 1930s street block, 28 shops, cars, parking meters (`downtown/`); streetcar (`streetcar/`). |
| LOOK / LIGHT | `code/src/engine/look/` | Procedural textures (`draw.ts`); premium light + colour, Lite tier (`look.ts`, `premium.ts`, `ink.ts`). |
| CAMERA | `code/src/engine/camera/` | Framing solver + continuous camera "takes" (`camera.ts`, `takes_api.ts`). |
| CHECKERS | `code/src/engine/check/` | Logic checker, framing checker, hard gates (`check_logic.ts`, `check_framing.ts`, `gates.ts`). |
| CORE | `code/src/engine/core/` | Clock (shots/words → frames), staging (paths, cars, seats, auto-gaze). |
| RENDER | `code/src/engine/render/Video.tsx` | Render: lights, post chain (AO > bloom > ink > lens > tone > colour > grade > grain), captions. |
| TOOLS | `code/src/engine/tools/` | `timeline.py` (voice words → timeline), `sheet.py` (contact sheets), `align.py`, `sbs.py`, `stills.mjs`, `estimate_timeline.py`, `camdbg.ts`. |

## Setup (5 steps)

1. Unzip — already done here; this folder IS the unzipped kit.
2. Install the tools (skip any you already have): **Node.js 18+** and
   **ffmpeg**.
   - Windows (PowerShell): `winget install OpenJS.NodeJS.LTS; winget install Gyan.FFmpeg`
   - Mac: `brew install node ffmpeg`
3. Install the studio once, inside the `code/` folder (takes a couple
   of minutes): `npm install`
4. Open this `animated-shorts-kit` folder in Claude Code (or any coding
   agent that can read the files) and paste the director prompt below.
   The agent reads the rules in the kit and walks you through it: idea,
   script for your OK, voice, checks, then render.
5. Render a preview on your own computer (fast). Preview lands in
   `code/out/`. Prefer to tweak live? Run `npm run studio`. On Windows
   you can also double-click `render.bat`.

## The director prompt (paste into Claude Code)

```
You are my 3D stickman video director. This folder is the Animated Shorts Kit.

1. Read SKILL.md first, then references/01_WORKFLOW.md and code/CODE_README.md.
2. Ask me what my story is (or suggest 3 ideas). Fact-check it and check nobody has made the same short.
3. Write the script with references/02_STORY_FORMULA.md: 45-65 seconds, a one-sentence hook, no "once upon a time" opening. Show it to me and wait for my OK.
4. Cast the stickman characters from library/characters, build the set from library/environments, and plan the camera with references/03_CAMERA_GRAMMAR.md.
5. Copy code/src/videos/01_example to a new folder and edit timeline, stage, takes and set.
6. Run the logic + framing checks (references/06_CHECKS.md) with code, not by eye. Do not render until they pass.
7. Render a preview on my computer with npm run preview (Lite light) and npm run preview:full (Full light), look at the WHOLE video as contact sheets, fix what a viewer would notice, and keep every version (v1, v2, v3...).

Start by asking me for the story idea.
```

## Render commands (inside `code/`)

- `npm run gates` — run the logic + framing checks.
- `npm run still` / `npm run still:full` — one frame, Lite / Full light.
- `npm run preview` / `npm run preview:full` — preview render, Lite / Full light. Output in `code/out/`.
- `npm run studio` — live tweak mode.
- Mac: double-click `render.command`. Windows: double-click `render.bat`.

## Rules from the kit (do not skip)

- Story approval first, same as Method 1: build nothing until the
  story is approved.
- Run the checks with code, not by eye. Do not render until they pass.
- Watch the WHOLE preview as contact sheets (every ~0.5 s), fix what a
  viewer would notice, keep every version (v1, v2, v3...).
- Try both light tiers (Lite and Full) on the first preview and compare.
- The user is the final judge.
