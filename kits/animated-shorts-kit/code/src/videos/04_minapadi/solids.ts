// SAWAH solids for the checkers + gate waivers (every waiver needs a reason the user accepted).
// Boxes are [x0, x1, y0, y1, z0, z1, name]. The gubuk hut, coconut palms, distant trees and
// the fish basket of the rice-field set. Characters stand on the bund path at z ~7.3,
// in front of all of these. Water and rice tufts are ground-level, not solids.
type Box = [number, number, number, number, number, number, string];
const SAWAH: Box[] = [
  // gubuk hut at (-4.6, 4.4): walls + thatch roof
  [-5.6, -3.6, 0, 1.8, 3.5, 5.3, 'gubuk'],
  [-5.85, -3.35, 1.8, 2.4, 3.3, 5.5, 'gubuk roof'],
  // coconut palms at (-5.8, 2.2) and (5.6, 2.2)
  [-6.0, -5.6, 0, 3.2, 2.0, 2.4, 'palm left'],
  [5.4, 5.8, 0, 3.2, 2.0, 2.4, 'palm right'],
  // distant trees at z 0.6
  [-3.9, -3.1, 0, 2.4, 0.4, 0.8, 'tree 1'],
  [-2.6, -1.8, 0, 2.4, 0.4, 0.8, 'tree 2'],
  [0.4, 1.2, 0, 2.4, 0.4, 0.8, 'tree 3'],
  [2.0, 2.8, 0, 2.4, 0.4, 0.8, 'tree 4'],
  [3.8, 4.6, 0, 2.4, 0.4, 0.8, 'tree 5'],
  // fish basket by the path at (1.6, 7.9)
  [1.3, 1.9, 0, 0.4, 7.6, 8.2, 'fish basket'],
];
export const SOLIDS: Box[] = [...SAWAH];
// LOGIC only counts ground-level obstacles (y0 < 1.0): the roof is high, people never stand in it.
export const LOGIC_SOLIDS: Box[] = SAWAH.filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
