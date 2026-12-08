// BIKIN HUTAN staging: Otong (zaï-pit digger) + Pak RT (mocker) on the dry barren land
// of Burkina Faso that becomes a forest. One shot per script line; camera follows whoever
// is being narrated. Mouths stay closed except for the quoted line: Pak RT's mock (ejek),
// where the speaking character's mouth follows the real words (rig viseme).
// Walks run at the pace-matched ground speed so the feet do not slide: full-size ~1.0 m/s,
// Otong (0.72) ~0.72 m/s.
// CLOSING RULE: "Pak RT diem aja" is visual only — in 'akhir' Pak RT stands idle/neutral,
// no narration line, no on-screen text about him. NO kisah nyata label, NO real-person photo.
import {TOTAL, shotAt, W, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
export {TOTAL, shotAt};
// No cars / meters / carts / street props in the hutan set — the engine still expects the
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
    case 'ide':
      P.push({who: 'otong', p: [-0.4, 0, 7.4], ...seq(lf, [[0, 'eureka', 'proud'], [60, 'present', 'happy']]), gaze: 'cam'});
      P.push({who: 'pakrt', p: [2.2, 0, 7.4], act: 'idle', expr: 'neutral'});
      break;
    case 'ejek': {
      const q0 = W('ejek', 'Ngapain'), q1 = W('ejek', 'apa-apa') + 36;   // quoted line: "Ngapain gali lubang di tanah mati, Tong? Gila lu! Nggak bakal tumbuh apa-apa!"
      P.push({who: 'pakrt', p: [-0.7, 0, 7.3], act: 'talk', expr: 'grin', talk: lf >= q0 && lf <= q1});
      P.push({who: 'otong', p: [0.6, 0, 7.4], act: 'slump', expr: 'sad'});
      break;
    }
    case 'coba':
      // Otong walks to the pit, digs (push, leaning into the hoe), then presents the sprouting pits
      P.push({who: 'otong', p: [walkX(lf, -2.0, -0.6, 84), 0, 7.4], ...seq(lf, [[0, 'walk', 'happy'], [84, 'push', 'happy'], [W('coba', 'Lubang'), 'present', 'proud']]), gaze: 'cam'});
      break;
    case 'bakar':
      // forest burnt: Otong slumps at the loss, then stands determined to replant
      P.push({who: 'otong', p: [0, 0, 7.4], ...seq(lf, [[0, 'slump', 'sad'], [W('bakar', 'nyerah'), 'present', 'proud']]), gaze: 'cam'});
      break;
    case 'panen':
      P.push({who: 'otong', p: [0, 0, 7.4], act: 'present', expr: 'proud', gaze: 'cam'});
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
