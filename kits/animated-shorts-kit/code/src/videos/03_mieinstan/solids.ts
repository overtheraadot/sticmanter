// SHED solids for the checkers + gate waivers (every waiver needs a reason the user accepted).
// Boxes are [x0, x1, y0, y1, z0, z1, name]. The shed, fence, house, workbench, drying rack,
// tree and firewood of the backyard set. Characters stand at z ~7.4, in front of all of these.
type Box = [number, number, number, number, number, number, string];
const SHED: Box[] = [
  // shed: front wall (z 5.2), side walls, back wall, roof
  [-2.2, 2.2, 0, 2.4, 5.05, 5.35, 'shed front'],
  [-2.35, -2.05, 0, 2.9, 3.2, 5.2, 'shed left'],
  [2.05, 2.35, 0, 2.9, 3.2, 5.2, 'shed right'],
  [-2.2, 2.2, 0, 2.9, 3.05, 3.35, 'shed back'],
  [-2.4, 2.4, 2.4, 3.2, 2.9, 5.5, 'shed roof'],
  // fence: back (z 2.7) + sides (x +/-6)
  [-6, 6, 0, 1.1, 2.6, 2.8, 'fence back'],
  [-6.1, -5.9, 0, 1.1, 2.7, 10, 'fence left'],
  [5.9, 6.1, 0, 1.1, 2.7, 10, 'fence right'],
  // house wall behind the fence
  [-6, 6, 0, 3.2, 0.2, 0.5, 'house'],
  // workbench, drying rack, tree, firewood
  [-2.0, -0.4, 0, 1.0, 5.9, 6.5, 'workbench'],
  [1.5, 2.5, 0, 1.8, 6.1, 6.6, 'rack'],
  [-4.7, -4.3, 0, 2.2, 5.3, 5.7, 'tree'],
  [2.6, 3.4, 0, 0.9, 4.7, 5.3, 'firewood'],
];
export const SOLIDS: Box[] = [...SHED];
// LOGIC only counts ground-level obstacles (y0 < 1.0): the roof is high, people never stand in it.
export const LOGIC_SOLIDS: Box[] = SHED.filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
