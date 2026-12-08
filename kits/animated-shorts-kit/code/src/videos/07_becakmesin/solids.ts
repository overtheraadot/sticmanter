// BECAK solids for the checkers + gate waivers (every waiver needs a reason the user accepted).
// Boxes are [x0, x1, y0, y1, z0, z1, name]. The three houses, the open-front workshop shed,
// workbench, metal parts, the finished machine, the becak, fruit crates and trees of the
// village-street set. Characters stand on the road at z ~7.4, in front of all of these
// (the becak sits behind the character line at z 6.05..7.15, so it never occludes a face).
type Box = [number, number, number, number, number, number, string];
const BECAK: Box[] = [
  // houses row at z 0.4 (+ roofs)
  [-6.3, -2.9, 0, 2.6, 0.3, 0.5, 'house left'],
  [-6.5, -2.7, 2.7, 3.1, -0.2, 1.0, 'house left roof'],
  [-1.7, 1.7, 0, 2.6, 0.3, 0.5, 'house mid'],
  [-1.9, 1.9, 2.7, 3.1, -0.2, 1.0, 'house mid roof'],
  [2.9, 6.3, 0, 2.6, 0.3, 0.5, 'house right'],
  [2.7, 6.5, 2.7, 3.1, -0.2, 1.0, 'house right roof'],
  // workshop shed: back wall, side walls, roof (open front, no front wall)
  [-5.4, -2.4, 0, 2.9, 3.12, 3.28, 'shed back'],
  [-5.48, -5.32, 0, 2.9, 3.2, 5.4, 'shed left'],
  [-2.48, -2.32, 0, 2.9, 3.2, 5.4, 'shed right'],
  [-5.6, -2.2, 2.4, 3.2, 3.0, 5.6, 'shed roof'],
  // workbench + metal parts beside the shed
  [-4.7, -3.1, 0, 1.0, 5.72, 6.48, 'workbench'],
  [-6.0, -5.3, 0, 0.7, 5.7, 6.7, 'metal parts'],
  // the finished food-processing machine (+ its jar crate)
  [-1.7, -0.05, 0, 1.45, 6.0, 6.85, 'machine'],
  // the becak (rickshaw) parked right on the road, BEHIND the character line (z < 7.3)
  // so it can never sit between the camera and a face
  [2.2, 4.8, 0, 1.6, 6.05, 7.15, 'becak'],
  // fruit crates + sack
  [1.3, 1.9, 0, 0.45, 6.5, 6.9, 'fruit crate 1'],
  [2.0, 2.6, 0, 0.45, 6.75, 7.15, 'fruit crate 2'],
  [0.89, 1.41, 0, 0.4, 6.78, 7.22, 'sack'],
  // trees
  [-6.4, -6.0, 0, 2.2, 6.0, 6.4, 'tree left'],
  [5.7, 6.1, 0, 2.0, 4.8, 5.2, 'tree right'],
];
export const SOLIDS: Box[] = [...BECAK];
// LOGIC only counts ground-level obstacles (y0 < 1.0): roofs are high, people never stand in them.
export const LOGIC_SOLIDS: Box[] = BECAK.filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
