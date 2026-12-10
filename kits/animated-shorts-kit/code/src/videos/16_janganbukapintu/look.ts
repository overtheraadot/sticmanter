// JANGAN BUKA PINTU — night interior horror: warm practical lamp over the
// coffee table + cold blue moonlight from the window, strong night mood.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'indoor']];
export const INTERIOR = {shots: ['judul', 'mainhp', 'ketok', 'siapa', 'pakrt', 'hampir', 'pesan', 'kaget', 'seram', 'mundur', 'balik', 'tenang', 'teriak', 'tamat'] as string[],
  centre: [-2.2, -1.6] as [number, number],
  pool: [-2.2, 0, -1.6] as [number, number, number],
  lamp: [-2.2, 2.3, -1.6] as [number, number, number],
  lampPt: [-2.2, 2.25, -1.6] as [number, number, number],
  cool: [-2.5, 2.0, -3.5] as [number, number, number],
  warm: [-2.2, 2.7, -1.6] as [number, number, number]};
/** night mood 0..1 (0 = none) — horror night: strong blue night throughout.
 *  0.7 (not 0.9): at 0.9 the room crushed to near-black — the door, the set and
 *  the characters stopped reading. 0.7 keeps the dark tense night but the room,
 *  the lamp pool and the faces stay visible. */
export const MOOD = (_f: number) => 0.7;
