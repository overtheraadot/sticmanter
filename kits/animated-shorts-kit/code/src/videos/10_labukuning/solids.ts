// DAPUR solids for the checkers + gate waivers (every waiver needs a reason the user accepted).
// Boxes are [x0, x1, y0, y1, z0, z1, name]. The house wall, kitchen lean-to (plank wall +
// stove + worktable) back-left, the Elbina market stall back-right, and the yard tree.
// Characters stand on the dirt yard at z ~7.4, in front of all of these.
type Box = [number, number, number, number, number, number, string];
const DAPUR: Box[] = [
  // house wall + roofline at z 0.35
  [-6.5, 6.5, 0, 3.2, 0.25, 0.45, 'house wall'],
  [-6.7, 6.7, 3.2, 3.45, 0.05, 0.65, 'house roof edge'],
  // kitchen lean-to plank wall at (-3.4, 5.0)
  [-5.2, -1.6, 0, 2.4, 4.9, 5.1, 'kitchen wall'],
  [-5.4, -1.4, 2.4, 2.7, 4.5, 6.1, 'kitchen roof'],
  // stove (tungku) at (-4.3, 5.9)
  [-4.75, -3.85, 0, 1.2, 5.55, 6.25, 'tungku'],
  // kitchen worktable at (-1.9, 5.9)
  [-2.85, -0.95, 0, 0.95, 5.45, 6.35, 'worktable'],
  // pumpkin pile on the ground by the kitchen
  [-3.4, -2.3, 0, 0.5, 6.4, 7.0, 'pumpkin pile'],
  [-1.2, -0.6, 0, 0.4, 6.5, 7.0, 'pumpkin'],
  // market stall (lapak pasar) at (3.1, 5.7): counter + sign
  [1.9, 4.3, 0, 1.0, 5.25, 6.2, 'stall counter'],
  [2.1, 4.1, 1.35, 2.35, 6.15, 6.3, 'elbina sign'],
  [2.0, 4.2, 2.2, 2.4, 5.0, 6.4, 'stall awning'],
  // pumpkins for sale beside the stall
  [1.4, 2.2, 0, 0.5, 6.2, 6.8, 'stall pumpkins'],
  // yard tree at (-5.2, 4.2)
  [-5.4, -5.0, 0, 2.2, 4.0, 4.4, 'tree'],
];
export const SOLIDS: Box[] = [...DAPUR];
// LOGIC only counts ground-level obstacles (y0 < 1.0): the roof, awning and sign are high, people never stand in them.
export const LOGIC_SOLIDS: Box[] = DAPUR.filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
