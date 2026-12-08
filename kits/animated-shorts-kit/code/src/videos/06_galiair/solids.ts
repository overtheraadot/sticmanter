// BUKIT solids for the checkers + gate waivers (every waiver needs a reason the user accepted).
// Boxes are [x0, x1, y0, y1, z0, z1, name]. The dry hill is three stacked terraces
// (low y 0..1.2 z -1..5.5, mid y 1.2..2.2 z -1..4.0, top y 2.2..3.2 z -1..2.5),
// plus the 3 water tanks, the palms and the dry trees. Characters stand on the dirt
// path at z ~7.3, in front of all of these. The water pool/stream and garden bushes
// are ground-level, not solids. The pickaxe lies by the path at (1.6, 7.9).
type Box = [number, number, number, number, number, number, string];
const BUKIT: Box[] = [
  // dry hill terraces
  [-9.0, 9.0, 0, 1.2, -1.0, 5.5, 'hill low'],
  [-9.0, 9.0, 1.2, 2.2, -1.0, 4.0, 'hill mid'],
  [-9.0, 9.0, 2.2, 3.2, -1.0, 2.5, 'hill top'],
  // 3 water tanks at (3.6 / 4.6 / 5.5, 6.0)
  [3.3, 3.9, 0, 1.2, 5.7, 6.3, 'tank 1'],
  [4.3, 4.9, 0, 1.2, 5.7, 6.3, 'tank 2'],
  [5.2, 5.8, 0, 1.2, 5.7, 6.3, 'tank 3'],
  // palms at (-6.4, 6.0) and (6.4, 6.0)
  [-6.6, -6.2, 0, 2.4, 5.8, 6.2, 'palm left'],
  [6.2, 6.6, 0, 2.4, 5.8, 6.2, 'palm right'],
  // dry trees on the hilltop (y 3.2..5.0)
  [-4.2, -3.8, 3.2, 5.0, 0.6, 1.0, 'dry tree 1'],
  [4.3, 4.7, 3.2, 5.0, 0.3, 0.7, 'dry tree 2'],
  // pickaxe by the path at (1.6, 7.9)
  [1.3, 1.9, 0, 0.9, 7.6, 8.2, 'pickaxe'],
];
export const SOLIDS: Box[] = [...BUKIT];
// LOGIC only counts ground-level obstacles (y0 < 1.0): the upper terraces and the
// hilltop trees are high, people never stand in them.
export const LOGIC_SOLIDS: Box[] = BUKIT.filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
