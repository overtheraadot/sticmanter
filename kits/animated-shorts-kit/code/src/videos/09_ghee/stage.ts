// GEMBALA GHEE staging: Otong (cow herder) + Pak RT (mocker) in the Gujarat dairy yard.
// One shot per script line; camera follows whoever is narrated.
// Mouths stay closed except for the quoted line: Pak RT's mock (ejek), where the speaking
// character's mouth follows the real words (rig viseme).
// Walks run at the pace-matched ground speed so the feet do not slide: full-size ~1.0 m/s,
// Otong (0.72) ~0.72 m/s. Walk durations are ~1/3 of each shot's length (see timeline).
// CLOSING RULE: "Pak RT diem aja" is visual only — in 'akhir' Pak RT stands idle/neutral,
// no narration line, no on-screen text about him.
import {TOTAL, shotAt, W, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
export {TOTAL, shotAt};
// No cars / meters / carts / street props in the dairy-yard set — the engine still expects the
// fields to exist, so they are returned empty.
export type Stage = {people: PersonP[]; carts: never[]; extra: string[]; cars: never[]; meters: never[]; things: Record<string, never>; clock: number; nStoryCars: number};
// linear walk (constant speed = the leg cycle pace, so no moonwalking): x0 -> x1 over `dur` local frames
const walkX = (lf: number, x0: number, x1: number, dur: number) => x0 + (x1 - x0) * Math.min(1, Math.max(0, lf / dur));
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [];
  switch (s.name) {
    case 'hook':
      P.push({who: 'otong', p: [0, 0, 7.4], ...seq(lf, [[0, 'idle', 'proud'], [30, 'present', 'proud']]), gaze: 'cam'});
      break;
    case 'masuk': P.push({who: 'otong', p: [0, 0, 7.4], act: 'present', expr: 'happy', gaze: 'cam'}); break;
    case 'namanya':
      // young herder with his cows: walks the yard, then presents
      P.push({who: 'otong', p: [walkX(lf, -2.0, -0.6, 84), 0, 7.4], ...seq(lf, [[0, 'walk', 'happy'], [84, 'present', 'happy']]), gaze: 'cam'});
      break;
    case 'kota':
      // failed in the city: tired walk, then slumps (homeless)
      // NOTE: x must continue from namanya's end (-0.6): a teleport between shots
      // drags the smoothed camera anchor across the cut (CROP at the MCU end of ghee).
      P.push({who: 'otong', p: [walkX(lf, -0.6, 0.0, 36), 0, 7.4], ...seq(lf, [[0, 'walk', 'sad'], [36, 'slump', 'sad']]), gaze: 'cam'});
      break;
    case 'pulang':
      // home empty-handed: walks back, then stands with his cow behind him
      P.push({who: 'otong', p: [walkX(lf, 0.0, -0.4, 24), 0, 7.4], ...seq(lf, [[0, 'walk', 'neutral'], [24, 'present', 'neutral']]), gaze: 'cam'});
      break;
    case 'tanah':
      // manure + planting: points at the ground, then presents
      P.push({who: 'otong', p: [-0.4, 0, 7.4], ...seq(lf, [[0, 'point', 'proud'], [60, 'present', 'happy']]), gaze: 'cam'});
      break;
    case 'susu':
      // selling milk: Otong presents, Pak RT watches from the side
      P.push({who: 'otong', p: [-0.6, 0, 7.4], act: 'present', expr: 'happy', gaze: 'cam'});
      P.push({who: 'pakrt', p: [2.2, 0, 7.4], act: 'idle', expr: 'neutral'});
      break;
    case 'ejek': {
      const q0 = W('ejek', 'Jualan'), q1 = W('ejek', 'lu') + 36;   // quoted line: "Jualan susu aja dicampur air, Tong! Mana ada yang mau beli susu lu!"
      P.push({who: 'pakrt', p: [-0.7, 0, 7.3], act: 'talk', expr: 'grin', talk: lf >= q0 && lf <= q1});
      P.push({who: 'otong', p: [0.2, 0, 7.4], act: 'slump', expr: 'sad'});
      break;
    }
    case 'ghee':
      // hand-churning at the churn pot (churn at x 1.0, z 6.8, beside him): push = churning arms, then proud present
      P.push({who: 'otong', p: [0.2, 0, 7.4], ...seq(lf, [[0, 'push', 'happy'], [W('ghee', 'pakai'), 'present', 'proud']]), gaze: 'cam'});
      break;
    case 'jual':
      // door-to-door by bicycle (bike at x 2.2, z 6.6): Otong presents beside it
      P.push({who: 'otong', p: [0.4, 0, 7.4], act: 'present', expr: 'proud', gaze: 'cam'});
      break;
    case 'varian':
      // 40 premium variants: Otong presents by the jars bench
      P.push({who: 'otong', p: [-0.4, 0, 7.4], ...seq(lf, [[0, 'present', 'happy'], [W('varian', 'Sekarang'), 'present', 'proud']]), gaze: 'cam'});
      P.push({who: 'pakrt', p: [2.2, 0, 7.5], act: 'idle', expr: 'surprised'});
      break;
    case 'akhir':
      P.push({who: 'otong', p: [0, 0, 7.4], act: 'present', expr: 'proud', gaze: 'cam'});
      P.push({who: 'pakrt', p: [1.1, 0, 7.5], act: 'idle', expr: 'neutral'});
      break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 9 + f / 30 / 120, nStoryCars: 0};
}
