// PELABUHAN solids for the checkers + gate waivers (every waiver needs a reason the user accepted).
// Boxes are [x0, x1, y0, y1, z0, z1, name]. The fishermen's houses, lighthouse, moored
// boats, drying rack, sail-sewing trestle and crates of the harbour set. Characters
// stand on the pier at z ~7.3, in front of all of these. Sea and pier are ground-level, not solids.
type Box = [number, number, number, number, number, number, string];
const PELABUHAN: Box[] = [
  // fishermen's houses at z ~0.7-0.9 (walls + roofs)
  [-5.7, -3.5, 0, 1.8, 0.2, 1.6, 'house 1'],
  [-5.95, -3.25, 1.8, 2.4, 0.0, 1.8, 'house 1 roof'],
  [-1.7, 0.5, 0, 1.8, 0.0, 1.4, 'house 2'],
  [-1.95, 0.75, 1.8, 2.4, -0.2, 1.6, 'house 2 roof'],
  [2.8, 5.0, 0, 1.8, 0.2, 1.6, 'house 3'],
  [2.55, 5.25, 1.8, 2.4, 0.0, 1.8, 'house 3 roof'],
  // lighthouse at (6.4, -0.6)
  [5.9, 6.9, 0, 4.1, -1.1, -0.1, 'lighthouse'],
  // moored boats: other boat (-3.4, 4.2) + Otong's boat (1.8, 4.0), hull + mast + sail
  [-4.9, -1.9, 0, 3.2, 3.7, 4.7, 'boat other'],
  [0.3, 3.3, 0, 3.2, 3.5, 4.5, 'boat otong'],
  // fish-drying rack at (4.9, 6.6)
  [4.1, 5.7, 0, 1.6, 6.5, 6.7, 'drying rack'],
  // sail-sewing trestle on the pier at (-3.2, 6.9)
  [-4.2, -2.2, 0, 0.5, 6.3, 7.5, 'sewing trestle'],
  // crates on the pier
  [4.3, 4.9, 0, 0.9, 7.6, 8.2, 'crates right'],
  [-5.5, -4.9, 0, 0.6, 7.6, 8.2, 'crates left'],
  // fish basket by the path at (1.6, 7.9)
  [1.3, 1.9, 0, 0.4, 7.6, 8.2, 'fish basket'],
];
export const SOLIDS: Box[] = [...PELABUHAN];
// LOGIC only counts ground-level obstacles (y0 < 1.0): roofs and masts are high, people never stand in them.
export const LOGIC_SOLIDS: Box[] = PELABUHAN.filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
