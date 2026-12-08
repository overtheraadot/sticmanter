// HUTAN solids for the checkers + gate waivers (every waiver needs a reason the user accepted).
// Boxes are [x0, x1, y0, y1, z0, z1, name]. Dead trees, forest trees, charred stumps,
// the hoe and the manure basket of the dry-land set. Characters stand on the dry ground
// at z ~7.3, in front of all the trees. Zaï pits, cracks and sprouts are ground-level, not solids.
type Box = [number, number, number, number, number, number, string];
const HUTAN: Box[] = [
  // dead trees at the back (barren stage)
  [-4.4, -4.0, 0, 2.6, 1.2, 1.6, 'dead tree 1'],
  [-2.0, -1.6, 0, 3.0, 0.6, 1.0, 'dead tree 2'],
  [2.0, 2.4, 0, 2.8, 0.8, 1.2, 'dead tree 3'],
  [4.4, 4.8, 0, 2.4, 1.4, 1.8, 'dead tree 4'],
  // forest trees (forest stage): trunk + canopy boxes
  [-5.6, -5.2, 0, 3.4, 1.0, 1.4, 'forest tree 1'],
  [-4.2, -3.8, 0, 2.8, 1.8, 2.2, 'forest tree 2'],
  [-2.8, -2.4, 0, 3.8, 0.8, 1.2, 'forest tree 3'],
  [-1.4, -1.0, 0, 3.0, 2.0, 2.4, 'forest tree 4'],
  [0.0, 0.4, 0, 3.6, 0.7, 1.1, 'forest tree 5'],
  [1.4, 1.8, 0, 2.6, 1.8, 2.2, 'forest tree 6'],
  [2.8, 3.2, 0, 3.4, 0.9, 1.3, 'forest tree 7'],
  [4.2, 4.6, 0, 2.9, 2.0, 2.4, 'forest tree 8'],
  [5.3, 5.7, 0, 3.2, 1.1, 1.5, 'forest tree 9'],
  [-5.0, -4.6, 0, 2.4, 3.4, 3.8, 'forest tree 10'],
  [-3.4, -3.0, 0, 2.7, 4.2, 4.6, 'forest tree 11'],
  [-0.8, -0.4, 0, 2.2, 3.8, 4.2, 'forest tree 12'],
  [2.2, 2.6, 0, 2.5, 4.0, 4.4, 'forest tree 13'],
  [4.6, 5.0, 0, 2.3, 3.8, 4.2, 'forest tree 14'],
  [-5.8, -5.4, 0, 2.0, 5.2, 5.6, 'forest tree 15'],
  [5.6, 6.0, 0, 2.1, 5.0, 5.4, 'forest tree 16'],
  // charred stumps (burnt stage)
  [-3.6, -3.2, 0, 0.9, 3.0, 3.4, 'stump 1'],
  [-1.2, -0.8, 0, 1.1, 2.4, 2.8, 'stump 2'],
  [1.2, 1.6, 0, 0.8, 3.2, 3.6, 'stump 3'],
  [3.4, 3.8, 0, 1.0, 2.6, 3.0, 'stump 4'],
  [-4.8, -4.4, 0, 0.7, 4.8, 5.2, 'stump 5'],
  [2.6, 3.0, 0, 0.9, 5.0, 5.4, 'stump 6'],
  [0.0, 0.4, 0, 0.7, 4.4, 4.8, 'stump 7'],
  [4.8, 5.2, 0, 0.8, 4.4, 4.8, 'stump 8'],
  // hoe resting at the side of the path (1.5, 7.9) — kept out of the camera-to-face line
  [1.35, 1.65, 0, 1.1, 7.75, 8.05, 'hoe rest'],
  // manure basket by the path at (-1.7, 8.0)
  [-2.0, -1.4, 0, 0.4, 7.7, 8.3, 'manure basket'],
];
export const SOLIDS: Box[] = [...HUTAN];
// LOGIC only counts ground-level obstacles (y0 < 1.0): tree canopies are high, people never stand in them.
export const LOGIC_SOLIDS: Box[] = HUTAN.filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
