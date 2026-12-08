// MINA PADI staging: Otong (fish-spreader) + Pak RT (mocker) on the bund path (galengan)
// of the flooded rice field. 18 beats, one still per narration action — every action is
// SHOWN IN PROGRESS (scattering fish = push toward the water from a 3/4 angle,
// planting = bent over working the plot, harvesting = bent over cutting rice),
// never just standing with the result.
// Mouths stay closed except for the quoted line: Pak RT's mock (ejek), where the speaking
// character's mouth follows the real words (rig viseme).
// Walks run at the pace-matched ground speed so the feet do not slide: full-size ~1.0 m/s,
// Otong (0.72) ~0.72 m/s.
// CLOSING RULE: "Pak RT diem aja" is visual only — in 'akhir' Pak RT stands idle/neutral,
// no narration line, no on-screen text about him.
import {TOTAL, shotAt, W, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
export {TOTAL, shotAt};
// No cars / meters / carts / street props in the sawah set — the engine still expects the
// fields to exist, so they are returned empty.
export type Stage = {people: PersonP[]; carts: never[]; extra: string[]; cars: never[]; meters: never[]; things: Record<string, never>; clock: number; nStoryCars: number};
// linear walk (constant speed = the leg cycle pace, so no moonwalking): x0 -> x1 over `dur` local frames
const walkX = (lf: number, x0: number, x1: number, dur: number) => x0 + (x1 - x0) * Math.min(1, Math.max(0, lf / dur));
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [];
  switch (s.name) {
    case 'hook':
      P.push({who: 'otong', p: [0, 0, 7.4], ...seq(lf, [[0, 'idle', 'proud'], [30, 'present', 'proud'], [W('hook', 'Tapi'), 'cheer', 'proud']]), gaze: 'cam'});
      break;
    case 'masuk': P.push({who: 'otong', p: [0, 0, 7.4], act: 'present', expr: 'happy', gaze: 'cam'}); break;
    case 'namanya':
      P.push({who: 'otong', p: [walkX(lf, -2.0, -0.6, 84), 0, 7.4], ...seq(lf, [[0, 'walk', 'happy'], [84, 'present', 'happy']]), gaze: 'cam'});
      // Pak RT plants rice in his own plot: bent over pressing seedlings into the mud
      // mound at his feet (set: mud mound + seedling tray), then stands. 'plant' (new
      // action) reaches down with open hands; 'tired' only read as catching his breath.
      P.push({who: 'pakrt', p: [2.2, 0, 7.4], ...seq(lf, [[0, 'idle', 'neutral'], [W('namanya', 'Pak'), 'plant', 'neutral'], [W('namanya', 'Pak') + 70, 'idle', 'neutral']])});
      break;
    case 'ide':
      P.push({who: 'otong', p: [-0.4, 0, 7.4], ...seq(lf, [[0, 'point', 'proud'], [60, 'present', 'happy']]), gaze: 'cam'});
      // Pak RT sees Otong scattering fish and LAUGHS (f800): talk+grin from the
      // "Pak RT liat" word, mouth animated so the laugh reads on screen.
      P.push({who: 'pakrt', p: [2.2, 0, 7.4], ...seq(lf, [[0, 'idle', 'neutral'], [W('ide', 'Pak'), 'talk', 'grin']]), talk: lf >= W('ide', 'Pak')});
      break;
    case 'ejek': {
      const q0 = W('ejek', 'Ngapain'), q1 = W('ejek', 'lu') + 36;   // quoted line: "Ngapain nebar ikan di sawah, Tong? ... Ngimpi lu!"
      P.push({who: 'pakrt', p: [-0.7, 0, 7.3], act: 'talk', expr: 'grin', talk: lf >= q0 && lf <= q1});
      P.push({who: 'otong', p: [0.6, 0, 7.4], act: 'slump', expr: 'sad'});
      break;
    }
    case 'coba': {
      // Otong SCATTERS the fish — walk first, stop, THEN throw (never at the same time):
      // he carries the plastic bag of fish from the bund (1.2, 7.4) into the middle of
      // the plot (1.2, 6.2) over 50 frames at his pace (0.72 u/s), stops, then throws
      // (the `throw` action, bag already released — the set draws the thrown fish arcing
      // into the water). Walking while scattering would trample the rice and kill the fish.
      // WADING (user 2026-12-09: "harusnya tengelam kaku nya bukan di atas air"): once he steps
      // off the bund (z < 7.0) into the flooded plot, his feet + lower legs sink BELOW the water
      // surface (wade 0.3 ≈ 0.22 m for Otong) — he walks THROUGH the water, never on top of it.
      // The bag stays in his hand the whole walk (applyCarry lifts it clear of the water).
      const wz = 7.4 + (6.2 - 7.4) * Math.min(1, Math.max(0, lf / 50));
      const wade = 0.3 * Math.min(1, Math.max(0, (7.0 - wz) / 0.3));
      P.push({who: 'otong', p: [1.2, 0, wz], ...seq(lf, [[0, 'walk', 'happy'], [50, 'idle', 'happy'], [64, 'throw', 'happy']]), gaze: 'cam', bag: lf < 64, wade});
      break;
    }
    case 'hasil':
      // fish eat pests: Otong points DOWN at the fish in the water, then presents the
      // lush rice, then cheers at the big fish by the basket.
      P.push({who: 'otong', p: [0, 0, 7.4], ...seq(lf, [[0, 'point', 'happy'], [70, 'present', 'happy'], [W('hasil', 'Padinya'), 'present', 'proud'], [W('hasil', 'terus'), 'cheer', 'proud']]), gaze: 'cam'});
      break;
    case 'panen':
      // double harvest: Otong cuts rice (bent over working the rows), then presents
      // the basket of fish and cheers. 'push' from the front read as hands-on-hips;
      // 'tired' (bent over, arms down) reads as harvesting. Pak RT stunned at the side.
      P.push({who: 'otong', p: [1.2, 0, 7.4], ...seq(lf, [[0, 'tired', 'happy'], [55, 'present', 'proud'], [85, 'cheer', 'proud']]), gaze: 'cam'});
      P.push({who: 'pakrt', p: [2.2, 0, 7.5], act: 'idle', expr: 'surprised'});
      break;
    case 'akhir':
      P.push({who: 'otong', p: [0, 0, 7.4], act: 'present', expr: 'proud', gaze: 'cam'});
      // Pak RT stands at x 2.2: visible in the wide payoff, fully OUT of the close CTA
      // frame (an EDGE warning fired when he sat at the MS frame edge).
      P.push({who: 'pakrt', p: [2.2, 0, 7.5], act: 'idle', expr: 'neutral'});
      break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 9 + f / 30 / 120, nStoryCars: 0};
}
