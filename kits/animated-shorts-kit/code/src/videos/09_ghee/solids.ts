// GHEE solids for the checkers + gate waivers (every waiver needs a reason the user accepted).
// Boxes are [x0, x1, y0, y1, z0, z1, name]. The dairy shed, village huts, trees,
// Gir cow herd, haystack, churn, stool, jars bench and bicycle of the Gujarat set.
// Characters stand/walk at z ~7.3-7.4, x -2.0..2.2 — every solid is clear of that lane
// (churn z1 7.1, stool z1 7.24, bike z1 7.0, cows |x| >= 2.3, jars bench z1 7.05).
type Box = [number, number, number, number, number, number, string];
const GHEE: Box[] = [
  // village huts at the back
  [-5.7, -3.5, 0, 1.9, 0.1, 1.9, 'hut left'],
  [-5.85, -3.35, 1.9, 3.0, -0.1, 2.1, 'hut left roof'],
  [3.7, 5.9, 0, 1.9, -0.3, 1.5, 'hut right'],
  [3.55, 6.05, 1.9, 3.0, -0.5, 1.7, 'hut right roof'],
  [0.26, 2.14, 0, 1.6, -1.66, -0.14, 'hut centre'],
  [0.12, 2.28, 1.6, 2.6, -1.8, 0.0, 'hut centre roof'],
  // trees
  [-6.4, -6.0, 0, 3.2, 2.0, 2.4, 'tree left'],
  [6.2, 6.6, 0, 3.0, 1.6, 2.0, 'tree right'],
  // dairy shed: back wall + side walls + roof (roof y0 > 1, excluded from LOGIC)
  [-2.4, 2.4, 0, 2.9, 3.22, 3.38, 'shed back wall'],
  [-2.48, -2.32, 0, 2.9, 3.3, 5.3, 'shed left wall'],
  [2.32, 2.48, 0, 2.9, 3.3, 5.3, 'shed right wall'],
  [-2.65, 2.65, 2.7, 3.25, 3.1, 5.5, 'shed roof'],
  [-2.48, -2.32, 0, 2.9, 5.22, 5.38, 'shed post left'],
  [2.32, 2.48, 0, 2.9, 5.22, 5.38, 'shed post right'],
  // shed interior: shelf + jars, milk cans, hay bales
  [-2.1, -0.3, 1.1, 1.5, 3.3, 3.6, 'shed shelf'],
  [1.35, 1.85, 0, 0.75, 3.65, 4.15, 'milk can 1'],
  [1.83, 2.27, 0, 0.65, 3.88, 4.32, 'milk can 2'],
  [-2.35, -1.45, 0, 0.55, 3.6, 4.4, 'hay bales'],
  // churn + stool in front of the shed
  [0.7, 1.3, 0, 1.5, 6.5, 7.1, 'churn'],
  [0.11, 0.59, 0, 0.5, 6.76, 7.24, 'stool'],
  // ghee jars bench
  [-2.45, -0.75, 0, 0.8, 6.35, 7.05, 'jars bench'],
  // bicycle (door-to-door)
  [1.4, 3.0, 0, 0.95, 6.2, 7.0, 'bicycle'],
  // Gir cow herd (sides only)
  [-4.5, -2.7, 0, 1.5, 3.8, 5.4, 'cow 1'],
  [-5.8, -4.0, 0, 1.5, 4.9, 6.5, 'cow 2'],
  [-3.7, -2.3, 0, 1.3, 5.4, 6.6, 'cow 3'],
  [3.1, 4.7, 0, 1.5, 3.7, 5.1, 'cow 4'],
  [4.4, 5.8, 0, 1.5, 4.8, 6.2, 'cow 5'],
  [2.9, 4.1, 0, 1.3, 5.6, 6.8, 'cow 6'],
  // haystack
  [-3.95, -2.85, 0, 1.1, 5.75, 6.85, 'haystack'],
];
export const SOLIDS: Box[] = [...GHEE];
// LOGIC only counts ground-level obstacles (y0 < 1.0): the roofs are high, people never stand in them.
export const LOGIC_SOLIDS: Box[] = GHEE.filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
