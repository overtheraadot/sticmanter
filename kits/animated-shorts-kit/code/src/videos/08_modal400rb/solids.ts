// DESA solids for the checkers + gate waivers (every waiver needs a reason the user accepted).
// Boxes are [x0, x1, y0, y1, z0, z1, name]. The village houses, banana trees, coconut palm,
// distant trees and karst hills of the Gunung Kidul road set, plus all 7 gerobak cart spots
// (the carts stand behind the people line z 7.3, never between camera and subject).
// Characters stand on the dirt road at z ~7.4, in front of all of these.
type Box = [number, number, number, number, number, number, string];
const DESA: Box[] = [
  // houses at (-4.6, 2.6) and (4.4, 2.6): walls + pitched roofs
  [-6.2, -3.0, 0, 2.0, 2.5, 2.7, 'house left'],
  [-6.4, -2.8, 2.0, 2.7, 2.0, 3.2, 'house left roof'],
  [2.6, 6.2, 0, 2.0, 2.5, 2.7, 'house right'],
  [2.4, 6.4, 2.0, 2.7, 2.0, 3.2, 'house right roof'],
  // banana trees at (-6.2, 3.4) and (6.4, 3.4)
  [-6.6, -5.8, 0, 2.2, 3.0, 3.8, 'banana left'],
  [6.0, 6.8, 0, 2.2, 3.0, 3.8, 'banana right'],
  // coconut palm at (-0.5, 1.6)
  [-0.8, -0.2, 0, 3.2, 1.3, 1.9, 'palm'],
  // distant trees at z 0.8
  [-3.0, -2.2, 0, 2.4, 0.6, 1.0, 'tree 1'],
  [1.8, 2.6, 0, 2.4, 0.6, 1.0, 'tree 2'],
  // karst hills at z ~0
  [-11.5, -2.5, 0, 2.0, -1.8, 2.2, 'hill left'],
  [-4.5, 6.5, 0, 1.5, -2.2, 2.2, 'hill middle'],
  [4.0, 12.0, 0, 2.3, -1.6, 2.4, 'hill right'],
  // gerobak carts (all 7 spots; count varies per shot but boxes are static, conservative)
  // spot 1 (-1.3, 6.7)
  [-1.95, -0.65, 0, 1.9, 6.25, 7.15, 'gerobak 1'],
  // spot 2 (1.7, 6.6)
  [1.05, 2.35, 0, 1.9, 6.15, 7.05, 'gerobak 2'],
  // spot 3 (-3.3, 6.8)
  [-3.95, -2.65, 0, 1.9, 6.35, 7.25, 'gerobak 3'],
  // spot 4 (3.4, 6.7)
  [2.75, 4.05, 0, 1.9, 6.25, 7.15, 'gerobak 4'],
  // spot 5 (-5.0, 6.6)
  [-5.65, -4.35, 0, 1.9, 6.15, 7.05, 'gerobak 5'],
  // spot 6 (5.1, 6.8)
  [4.45, 5.75, 0, 1.9, 6.35, 7.25, 'gerobak 6'],
  // spot 7 (0.6, 6.4)
  [-0.05, 1.25, 0, 1.9, 5.95, 6.85, 'gerobak 7'],
];
export const SOLIDS: Box[] = [...DESA];
// LOGIC only counts ground-level obstacles (y0 < 1.0): roofs and hills are high, people never stand in them.
export const LOGIC_SOLIDS: Box[] = DESA.filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
