# Pipeline notes

Concrete settings for the pipeline in the root README. These are the
values that produced the existing videos — use them as-is unless the
owner orders a change.

## Voices (Muse TTS)

Narration is generated with Muse TTS, language Indonesian
(`--language id`):

| Use | Voice | Speed |
|-----|-------|-------|
| Female explainer (default) | `avocado_v2:MAI_01` (Aria) | 70 |
| Male narration | `avocado_v2:MAI_03` (Helio) | 90 |

- Female speed 70 is the standard for explainer videos (rooster and cat
  videos used 65; 70 was approved as the new standard and used for the
  house video). Male narration for the Rp-logo story used speed 90.
- Voice tone for explainer narration: soft, a little flirty, gentle —
  the VN voice the owner approved. No kissing sounds in narration, ever.
- Save the narration as `audio/vo.wav` and keep the separate narration
  audio file: it is delivered to the owner together with the finished
  video so he can edit in CapCut himself.

## Word alignment (whisper.cpp)

- Tool: whisper.cpp, base model (`ggml-base.bin`), CLI `whisper-cli`.
- Run with `--output-json-full` on `audio/vo.wav`.
- Output: per-word timings, saved as `audio/words_new.json` (and
  mirrored as `web/words.js` for the renderer).
- These timings drive the captions and the SFX placement. **Keep them.**
  Never regenerate them later in the pipeline.

## Render steps (run manually, in order)

1. **Stills**: `node render.js stills` — renders one still per shot
   into `stills/`. Review every still, fix what is wrong, re-render the
   affected stills. Never skip this step.
2. **Sound**: run `audio.py` — mixes narration + SFX into the final
   audio, SFX placed on the whisper word times.
3. **Full video**: render the video (1080x1920, 30 fps, H.264 + AAC
   48 kHz). Verify the full decode is clean and spot-check frames
   mid-video (mid-drop, landing, caption sync) before delivering.

**Never run `make.sh`.** It re-runs the align step and overwrites the
whisper timings. Run each step by hand.

## Shot layout

- Frame: 1080x1920. Safe area: x 100–980, y 220–1500.
- Caption band: y ~1250–1420. Keep faces and props out of it.
- Captions: Poppins Bold, white with a dark outline, 1–2 words,
  lowercase, via the `capText()` helper. Text reveals progressively
  from the left (typewriter-style), not a news ticker.
- SFX gain around 0.38.
- Camera follows whoever is being narrated.
- If a character faces someone to the side, their face is NOT visible
  to the camera — only a character facing the camera shows their face.

## Blender background

- Blender 4.0.2, Eevee, CPU render (no GPU on the render machine).
- Golden-hour light: low warm sun (~18°), deeper blue sky, warm glowing
  windows, rich palette. A too-bright / flat daylight look is wrong.
- Same camera and framing for every stage of a project (35 mm lens in
  the house project; camera at (0, -16, 4.5)).
- `build_stages.py` writes `web/stages/proj.json`: the projection table
  mapping 3D world positions to 2D screen positions, used to place the
  stickman on the ground plane at the right scale.
- Drop layers (`build_drops.py`): transparent renders of only the newly
  added parts. Fall: ease-in ~1.0 s from above the frame. Landing:
  small bounce (~0.28 s) + dust puff at the base. Whoosh while falling,
  thud on landing.
