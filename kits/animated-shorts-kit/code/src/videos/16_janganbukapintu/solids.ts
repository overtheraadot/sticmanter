// JANGAN BUKA PINTU solids for the checkers + gate waivers.
// Boxes are [x0, x1, y0, y1, z0, z1, name]. The room: back wall (one box for the
// checkers — the RENDERED wall has real door/window openings), side walls, door,
// sofa, coffee table, bookshelf, plant. Otong walks sofa -> door -> table and
// retreats across the room; he never enters any of these boxes.
// Sofa + coffee table are in SOLIDS (framing) but NOT in LOGIC_SOLIDS: Otong SITS
// on the sofa and stands AT the table — those are not "through" violations.
type Box = [number, number, number, number, number, number, string];
// Back wall in SEGMENTS (the RENDERED wall has real door + window openings, so the
// ray to the silhouette must pass through the door opening, not through a solid):
// left of window, under window, over window, mid (window..door), over door, right of door.
const BACKWALL: Box[] = [
  [-5, -3.2, 0, 3, -4.1, -3.9, 'back wall left'],
  [-3.2, -1.8, 0, 1.2, -4.1, -3.9, 'back wall under window'],
  [-3.2, -1.8, 2.4, 3, -4.1, -3.9, 'back wall over window'],
  [-1.8, 1.7, 0, 3, -4.1, -3.9, 'back wall mid'],
  [1.7, 2.7, 2.2, 3, -4.1, -3.9, 'back wall over door'],
  [2.7, 5, 0, 3, -4.1, -3.9, 'back wall right'],
];
// Front door in PANELS (the frosted-glass slit x 2.06..2.34, y 0.6..2.0 stays OPEN
// so the silhouette behind it is visible through the glass, not "behind a solid").
const DOOR: Box[] = [
  [1.7, 2.06, 0, 2.2, -4.0, -3.9, 'door left'],
  [2.34, 2.7, 0, 2.2, -4.0, -3.9, 'door right'],
  [2.06, 2.34, 0, 0.6, -4.0, -3.9, 'door bottom'],
  [2.06, 2.34, 2.0, 2.2, -4.0, -3.9, 'door top'],
];
const ROOM: Box[] = [
  ...BACKWALL,
  ...DOOR,
  // side walls
  [-5.1, -4.9, 0, 3, -4, 4, 'left wall'],
  [4.9, 5.1, 0, 3, -4, 4, 'right wall'],
  // sofa BACKREST only (the seat base would swallow Otong's seated face in the
  // occlusion check — his face sits right at the old box's edge)
  [-3.3, -1.1, 0.45, 1.2, -3.12, -2.88, 'sofa back'],
  // coffee table (Otong stands at its edge — framing only, not logic)
  [-2.85, -1.55, 0, 0.48, -1.65, -0.95, 'coffee table'],
  // bookshelf (right wall)
  [4.6, 5.0, 0, 2.0, -2.3, -0.7, 'bookshelf'],
  // plant (left corner)
  [-4.7, -4.3, 0, 0.9, -3.7, -3.3, 'plant'],
];
export const SOLIDS: Box[] = [...ROOM];
export const LOGIC_SOLIDS: Box[] = ROOM.filter((b) => b[6] !== 'coffee table');
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
