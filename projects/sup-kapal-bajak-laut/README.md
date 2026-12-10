# Sup di Kapal Bajak Laut — video assembly brief (for Zo agent)

Story: pirate-ship cook story, example short01 from the 3d-stickman skill.
The skill has NO script/code for it — only stills. Narration was written
from the story beats (see script.txt, Indonesian, user's own wording
approved in chat).

## Inputs (this folder)
- `stills/f01.jpg` .. `stills/f60.jpg` — 60 stills, 90x160 each, in story
  order (extracted from the example contact sheet). They are SMALL — upscale
  to 1080x1920 with lanczos; expect softness, that is the source quality.
- `stills/short01_0060.jpg`, `stills/short01_0180.jpg` — 2 reference frames
  at 540x960 (optional; use only if they clearly match a beat, else ignore).
- `narasi.mp3` — narration, 44.9s, Indonesian, single narrator voice.
- `script.txt` — narration text (for reference only, audio is authoritative).

## Output
- One MP4: 1080x1920, H.264 + AAC, duration = narration length (~45s).
- Each still shows for narration_duration / 60 seconds (~0.75s), in order
  f01..f60. Crossfade/dissolve ~0.15s between stills.
- Audio = narasi.mp3 only (no music, no extra SFX).
- Watermark: text-only "@sticmanter", small dark pill, top-left corner.
  No other text/titles on screen.
- No re-render of 3D, no new stills — assemble from the given stills only.

## Deliver
- Upload the finished MP4 to Zo Knowledge and report the file ID + size +
  ffprobe duration/resolution.
- Then STOP the machine / destroy it when done (credit is limited).
