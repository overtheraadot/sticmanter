// MIE INSTAN staging: Otong (inventor) + Pak RT (mocker) + Ujang (first taster) in the dirt yard
// in front of the small shed (gudang kecil). One shot per script line; camera follows whoever is narrated.
// Mouths stay closed except for quoted lines: Pak RT's mock (ejek) and Ujang's taste (rasa),
// where the speaking character's mouth follows the real words (rig viseme).
// Walks run at the pace-matched ground speed so the feet do not slide: full-size ~1.0 m/s,
// Otong (0.72) ~0.72 m/s, Ujang (0.9) ~0.9 m/s, kid (0.64) ~0.64 m/s.
import {TOTAL, shotAt, W, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
export {TOTAL, shotAt};
// No cars / meters / carts / street props in the backyard set — the engine still expects the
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
      break;
    case 'ide': P.push({who: 'otong', p: [-0.4, 0, 7.4], ...seq(lf, [[0, 'point', 'proud'], [60, 'present', 'happy']]), gaze: 'cam'}); break;
    case 'ejek': {
      const q0 = W('ejek', 'Mana'), q1 = W('ejek', 'Tong') + 36;   // quoted line: "Mana bisa mie instan? ... Ngimpi lu, Tong!"
      P.push({who: 'pakrt', p: [-0.7, 0, 7.3], act: 'talk', expr: 'grin', talk: lf >= q0 && lf <= q1});
      P.push({who: 'otong', p: [0.6, 0, 7.4], act: 'slump', expr: 'sad'});
      break;
    }
    case 'coba':
      P.push({who: 'otong', p: [-0.4, 0, 7.4], ...seq(lf, [[0, 'slump', 'sad'], [W('coba', 'Sampai'), 'present', 'happy']]), gaze: 'cam'});
      break;
    case 'rasa': {
      const q0 = W('rasa', 'Wah'), q1 = W('rasa', 'mie') + 36;   // quoted line: "Wah, ini beneran mie!"
      P.push({who: 'ujang', p: [-0.7, 0, 7.3], act: 'talk', expr: 'happy', talk: lf >= q0 && lf <= q1});
      P.push({who: 'otong', p: [0.6, 0, 7.4], act: 'present', expr: 'happy'});
      break;
    }
    case 'teman':
      P.push({who: 'ujang', p: [walkX(lf, -2.6, -0.8, 60), 0, 7.4], ...seq(lf, [[0, 'walk', 'happy'], [60, 'wave', 'happy']]), gaze: 'cam'});
      P.push({who: 'kid', p: [walkX(lf, -3.0, -1.4, 84), 0, 7.6], ...seq(lf, [[0, 'walk', 'happy'], [84, 'idle', 'happy']])});
      P.push({who: 'otong', p: [0.6, 0, 7.4], act: 'wave', expr: 'happy'});
      break;
    case 'lahir':
      P.push({who: 'otong', p: [0, 0, 7.4], act: 'present', expr: 'proud', gaze: 'cam'});
      P.push({who: 'ujang', p: [-1.0, 0, 7.5], act: 'cheer', expr: 'happy'});
      P.push({who: 'pakrt', p: [1.0, 0, 7.5], act: 'idle', expr: 'surprised'});
      break;
    case 'akhir':
      P.push({who: 'otong', p: [0, 0, 7.4], act: 'present', expr: 'proud', gaze: 'cam'});
      P.push({who: 'ujang', p: [-1.1, 0, 7.5], act: 'idle', expr: 'happy'});
      P.push({who: 'pakrt', p: [1.1, 0, 7.5], act: 'idle', expr: 'neutral'});
      break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 9 + f / 30 / 120, nStoryCars: 0};
}
