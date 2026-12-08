// KOLAM BAMBU solids for the checkers + gate waivers (every waiver needs a reason the user accepted).
// Boxes are [x0, x1, y0, y1, z0, z1, name]. The gubuk hut, coconut palm, big shade tree,
// distant trees, pelet sack, weighing scale and the two bamboo clusters of the fish-pond
// set. Characters stand on the bund path at z ~7.3, in front of all of these. Water and
// fish are ground-level, not solids. The bamboo clusters sit in the back ponds (z 2.5..5.7),
// behind the characters, so they never occlude them.
type Box = [number, number, number, number, number, number, string];
const KOLAM: Box[] = [
  // gubuk hut at (-4.6, 4.4): walls + thatch roof
  [-5.6, -3.6, 0, 1.8, 3.5, 5.3, 'gubuk'],
  [-5.85, -3.35, 1.8, 2.4, 3.3, 5.5, 'gubuk roof'],
  // coconut palm at (-5.8, 2.2)
  [-6.0, -5.6, 0, 3.2, 2.0, 2.4, 'palm left'],
  // BIG shade tree at (4.8, 2.6): trunk + canopy
  [4.6, 5.0, 0, 2.2, 2.4, 2.8, 'big tree trunk'],
  [3.3, 6.3, 1.5, 3.8, 1.1, 4.1, 'big tree canopy'],
  // distant trees at z 0.6
  [-3.9, -3.1, 0, 2.4, 0.4, 0.8, 'tree 1'],
  [-2.6, -1.8, 0, 2.4, 0.4, 0.8, 'tree 2'],
  [0.4, 1.2, 0, 2.4, 0.4, 0.8, 'tree 3'],
  [2.0, 2.8, 0, 2.4, 0.4, 0.8, 'tree 4'],
  // Otong's bamboo cluster in his back pond (x -2.4..1.0, z 3.2..5.6)
  [-2.5, 1.1, 0, 1.8, 3.1, 5.7, 'bamboo Otong'],
  // Pak RT's dry bamboo under the big tree (x 4.1..5.3, z 2.6..3.6)
  [4.0, 5.4, 0, 1.4, 2.5, 3.7, 'bamboo Pak RT (dry)'],
  // pelet sack by the path at (-2.6, 7.9)
  [-2.9, -2.3, 0, 0.35, 7.6, 8.2, 'pelet sack'],
  // weighing scale at (3.9, 7.35): post + beam + two baskets, both level
  [3.6, 4.2, 0, 1.1, 7.05, 7.65, 'scale'],
];
export const SOLIDS: Box[] = [...KOLAM];
// LOGIC only counts ground-level obstacles (y0 < 1.0): the roof and canopy are high, people never stand in them.
export const LOGIC_SOLIDS: Box[] = KOLAM.filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
