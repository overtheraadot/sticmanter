// SAWAH solids for the checkers + gate waivers (every waiver needs a reason the user accepted).
// Boxes are [x0, x1, y0, y1, z0, z1, name]. The gubuk hut, coconut palms, distant trees,
// scarecrow, banana tree and water gate of the rice-field set. Characters stand on the bund path at z ~7.3,
// in front of all of these. Water and rice tufts are ground-level, not solids.
type Box = [number, number, number, number, number, number, string];
const SAWAH: Box[] = [
  // gubuk hut at (-4.6, 4.4): walls + thatch roof
  [-5.6, -3.6, 0, 1.8, 3.5, 5.3, 'gubuk'],
  [-5.85, -3.35, 1.8, 2.4, 3.3, 5.5, 'gubuk roof'],
  // coconut palms at the back corners (-9.3, -2.5) and (9.3, -2.5)
  // (2026-12-08: moved from (-5.8, 2.2) / (5.6, 2.2), which was inside a flooded plot)
  [-9.6, -9.0, 0, 3.2, -2.8, -2.2, 'palm left'],
  [9.0, 9.6, 0, 3.2, -2.8, -2.2, 'palm right'],
  // distant trees: back tree line at z -4.5 (2026-12-08: moved from z 0.6, mid-field)
  [-7.4, -6.6, 0, 2.4, -4.7, -4.3, 'tree 1'],
  [-3.9, -3.1, 0, 2.4, -4.7, -4.3, 'tree 2'],
  [-0.4, 0.4, 0, 2.4, -4.7, -4.3, 'tree 3'],
  [3.1, 3.9, 0, 2.4, -4.7, -4.3, 'tree 4'],
  [6.6, 7.4, 0, 2.4, -4.7, -4.3, 'tree 5'],
  // (fish basket removed 2026-12-08: it loomed as a giant orange blob in close shots)
  // scarecrow at (3.8, 3.2)
  [3.4, 4.2, 0, 1.9, 2.8, 3.6, 'scarecrow'],
  // banana tree at the west path end (-9.3, 7.0)
  // (2026-12-08: moved from (-6.3, 6.0), which was inside the west plot)
  [-9.7, -8.9, 0, 2.6, 6.6, 7.4, 'banana tree'],
  // irrigation gate at (6.3, 3.0)
  [6.0, 6.6, 0, 1.3, 2.7, 3.3, 'water gate'],
];
export const SOLIDS: Box[] = [...SAWAH];
// LOGIC only counts ground-level obstacles (y0 < 1.0): the roof is high, people never stand in it.
export const LOGIC_SOLIDS: Box[] = SAWAH.filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
