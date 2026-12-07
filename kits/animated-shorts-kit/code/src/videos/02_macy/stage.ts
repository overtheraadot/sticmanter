// MACY staging: Pak RT (seller) + Otong (buyer) on the downtown sidewalk in front of the grocery store.
// One shot per script line; camera follows whoever is being narrated. Mouths stay closed except for the
// one quoted line (laugh shot), where the speaking merchant's mouth follows the real words (rig viseme).
// Walks run at the pace-matched ground speed so the feet do not slide: full-size ~1.0 m/s, Otong (0.72) ~0.72 m/s.
import {TOTAL, shotAt, W, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
// linear walk (constant speed = the leg cycle pace, so no moonwalking): x0 -> x1 over `dur` local frames
const walkX = (lf: number, x0: number, x1: number, dur: number) => x0 + (x1 - x0) * Math.min(1, Math.max(0, lf / dur));
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [];
  K.push({p: [6.75, 0, 9.45], ry: Math.PI, col: '#2f4f6a'}, {p: [-6.75, 0, 9.45], ry: Math.PI, col: '#a8443a'});
  switch (s.name) {
    case 'hook': P.push({who: 'pakrt', p: [0, 0, 7.4], ...seq(lf, [[0, 'idle', 'proud'], [30, 'present', 'proud']]), gaze: 'cam'}); break;
    case 'shop': P.push({who: 'pakrt', p: [walkX(lf, -2.0, -0.6, 42), 0, 7.4], ...seq(lf, [[0, 'walk', 'neutral'], [42, 'present', 'proud']]), gaze: 'cam'}); break;
    case 'fail': P.push({who: 'pakrt', p: [-0.4, 0, 7.4], act: 'slump', expr: 'sad'}); break;
    case 'haggle':
      P.push({who: 'shopper2', p: [-0.9, 0, 7.3], act: 'talk', expr: 'smirk'});
      P.push({who: 'youngwoman', p: [0.0, 0, 7.5], act: 'shrug', expr: 'worried'});
      P.push({who: 'pakrt', p: [1.3, 0, 7.4], act: 'cross', expr: 'worried'});
      break;
    case 'price': P.push({who: 'pakrt', p: [-0.4, 0, 7.2], ...seq(lf, [[0, 'point', 'proud'], [60, 'present', 'happy']]), gaze: 'cam'}); break;
    case 'laugh': {
      const q0 = W('laugh', 'Siapa'), q1 = W('laugh', 'tawar-menawar') + 36;   // quoted line: 37.11-40.59 s
      P.push({who: 'banker', p: [-0.7, 0, 7.3], act: 'talk', expr: 'smirk', talk: lf >= q0 && lf <= q1});
      P.push({who: 'shopper2', p: [0.4, 0, 7.5], act: 'cheer', expr: 'grin'});
      P.push({who: 'pakrt', p: [1.3, 0, 7.4], act: 'slump', expr: 'sad'});
      break;
    }
    case 'day1': P.push({who: 'pakrt', p: [-0.4, 0, 7.3], act: 'slump', expr: 'sad'}); break;
    case 'trust':
      P.push({who: 'pakrt', p: [-0.5, 0, 7.3], act: 'present', expr: 'happy'});
      P.push({who: 'shopper', p: [0.5, 0, 7.5], act: 'idle', expr: 'happy'});
      break;
    case 'otong':
      P.push({who: 'otong', p: [walkX(lf, -2.6, -0.6, 84), 0, 7.4], ...seq(lf, [[0, 'walk', 'happy'], [84, 'wave', 'happy'], [130, 'idle', 'happy']]), gaze: 'cam'});
      P.push({who: 'kid', p: [walkX(lf, -3.0, -1.2, 84), 0, 7.6], ...seq(lf, [[0, 'walk', 'happy'], [84, 'idle', 'happy']])});
      P.push({who: 'pakrt', p: [0.6, 0, 7.4], act: 'wave', expr: 'happy'});
      break;
    case 'grow':
      P.push({who: 'pakrt', p: [0, 0, 7.4], act: 'present', expr: 'proud', gaze: 'cam'});
      P.push({who: 'otong', p: [-1.0, 0, 7.5], act: 'cheer', expr: 'happy'});
      P.push({who: 'kid', p: [1.0, 0, 7.5], act: 'idle', expr: 'happy'});
      break;
    case 'big':
      P.push({who: 'pakrt', p: [0, 0, 7.4], act: 'present', expr: 'proud', gaze: 'cam'});
      P.push({who: 'otong', p: [-1.1, 0, 7.5], act: 'idle', expr: 'happy'});
      P.push({who: 'kid', p: [1.1, 0, 7.5], act: 'idle', expr: 'happy'});
      break;
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 9 + f / 30 / 120, nStoryCars: K.length};
}
