// KOLAM BAMBU staging: Otong (bamboo-sticker) + Pak RT (mocker, then copycat) on the bund
// path of the village fish pond. One shot per script line; camera follows whoever is narrated.
// Mouths stay closed except for the quoted lines: Pak RT's mock (ejek) and Otong's reply
// (jawab), where the speaking character's mouth follows the real words (rig viseme).
// Walks run at the pace-matched ground speed so the feet do not slide: full-size ~1.0 m/s,
// Otong (0.72) ~0.72 m/s.
// CLOSING RULE: "Pak RT diem aja" is visual only — in 'akhir' Pak RT stands idle/neutral,
// no narration line, no on-screen text about him.
// STORY RULES: lumut is only a snack (fish eat lumut AND pelet); the harvest is weighed
// together and comes out EQUAL; no pellet-seller character.
import {TOTAL, shotAt, W, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
export {TOTAL, shotAt};
// No cars / meters / carts / street props in the kolam set — the engine still expects the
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
      P.push({who: 'otong', p: [walkX(lf, -2.0, -0.6, 84), 0, 7.4], ...seq(lf, [[0, 'walk', 'happy'], [84, 'present', 'happy']]), gaze: 'cam'});
      P.push({who: 'pakrt', p: [2.2, 0, 7.4], act: 'idle', expr: 'neutral'});
      break;
    case 'ejek': {
      const q0 = W('ejek', 'Nancepin'), q1 = W('ejek', 'lu') + 36;   // quoted line: "Nancepin bambu di kolam? ... Ngimpi lu!"
      P.push({who: 'pakrt', p: [-0.7, 0, 7.3], act: 'talk', expr: 'grin', talk: lf >= q0 && lf <= q1});
      P.push({who: 'otong', p: [0.6, 0, 7.4], act: 'slump', expr: 'sad'});
      break;
    }
    case 'tancep':
      P.push({who: 'otong', p: [-0.4, 0, 7.4], ...seq(lf, [[0, 'point', 'happy'], [60, 'present', 'happy']]), gaze: 'cam'});
      P.push({who: 'pakrt', p: [2.2, 0, 7.4], act: 'idle', expr: 'neutral'});
      break;
    case 'lumut':
      P.push({who: 'otong', p: [0, 0, 7.4], ...seq(lf, [[0, 'present', 'happy'], [W('lumut', 'Terus'), 'present', 'proud']]), gaze: 'cam'});
      break;
    case 'panen':
      P.push({who: 'otong', p: [0, 0, 7.4], act: 'present', expr: 'proud', gaze: 'cam'});
      P.push({who: 'pakrt', p: [2.2, 0, 7.5], act: 'idle', expr: 'surprised'});
      break;
    case 'niru':
      P.push({who: 'otong', p: [-0.5, 0, 7.4], act: 'idle', expr: 'neutral'});
      P.push({who: 'pakrt', p: [2.9, 0, 7.4], ...seq(lf, [[0, 'present', 'proud'], [W('niru', 'Tapi'), 'point', 'proud']]), gaze: 'cam'});
      break;
    case 'jawab': {
      const q0 = W('jawab', 'Pohon'), q1 = W('jawab', 'dulu') + 36;   // quoted line: "Pohon lu, tebang dulu."
      P.push({who: 'otong', p: [0, 0, 7.4], act: 'talk', expr: 'proud', talk: lf >= q0 && lf <= q1});
      P.push({who: 'pakrt', p: [1.1, 0, 7.5], act: 'idle', expr: 'neutral'});
      break;
    }
    case 'akhir':
      P.push({who: 'otong', p: [0, 0, 7.4], act: 'present', expr: 'proud', gaze: 'cam'});
      P.push({who: 'pakrt', p: [1.1, 0, 7.5], act: 'idle', expr: 'neutral'});
      break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 9 + f / 30 / 120, nStoryCars: 0};
}
