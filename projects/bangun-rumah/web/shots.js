// ---------- Bangun Rumah: 2D stickman narrator + detailed 3D house stages ----------
// One shot per narration line. Background = Blender stage render (golden hour,
// same camera/framing for all stages). Stickman = Rp-logo PROTAG (blue shirt
// #4a7fb5, no hat, head tilt .22) WITHOUT the Rp money logo — this video's
// narrator is an explainer, not the Rp-logo character, so no badge.
// Placement uses the Blender projection table (web/stages/proj.json):
//   y_world -6.0 -> feet (540,1448) s 349 | -5.0 -> (540,1380) s 321
//   -4.5 -> (540,1350) s 309 | -4.0 -> (540,1322) s 297
// Faces stay above the caption band (y 1250-1420); captions draw on top.
const PROTAG = { cols: ['#4a7fb5', '#f6f1e8'] };          // plain blue shirt
const C = (base, extra) => Object.assign({}, base, extra);
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);

// one character (no logo, no chain): just the stick figure
function person(ctx, o) { drawStick(ctx, o); }

function walkLegs(t, ph = 0) { const a = Math.sin(t * 5 + ph) * .38; return { L: [a, -.06], R: [-a, -.06] }; }
function walkArms(t, ph = 0) { const a = Math.sin(t * 5 + ph) * .3; return { L: [-a, -.1], R: [a, -.1] }; }

const STAGE = n => document.getElementById('stage' + n);
const DROPIMG = id => document.getElementById(id);
function bg(ctx, n) { ctx.drawImage(STAGE(n), 0, 0, W, H); }
// ---------- drop-from-sky assembly (v2) ----------
// A drop layer is a transparent Blender render of ONLY the newly-added parts.
// It falls from above the frame (ease-in), lands with a small bounce + dust puff.
// During the fall the base is the PREVIOUS stage; once landed the base switches
// to the NEW stage (identical visual — the layer at rest == the new parts).
const DROP_DUR = 1.0, DROP_DIST = 1700, DROP_BOUNCE = 0.28;
function dropLayer(ctx, id, lt) {
  const img = DROPIMG(id);
  if (!img || !img.complete || !img.naturalWidth) return;
  const total = DROP_DUR + DROP_BOUNCE;
  if (lt < 0 || lt >= total) return;
  let off;
  if (lt < DROP_DUR) {
    const p = lt / DROP_DUR;
    off = -DROP_DIST * (1 - p * p); // ease-in: accelerates as it falls
  } else {
    const q = (lt - DROP_DUR) / DROP_BOUNCE;
    off = 14 * Math.sin(q * Math.PI) * (1 - q); // small landing bounce
  }
  ctx.drawImage(img, 0, off, W, H);
  // dust puff at the house base on landing
  if (lt >= DROP_DUR - 0.15) {
    const q = clamp((lt - (DROP_DUR - 0.15)) / 0.6);
    const a = 0.32 * (1 - q);
    if (a > 0.01) {
      const r = 130 + q * 280;
      const g = ctx.createRadialGradient(540, 1290, 0, 540, 1290, r);
      g.addColorStop(0, `rgba(212,192,150,${a})`);
      g.addColorStop(1, 'rgba(212,192,150,0)');
      ctx.save();
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.ellipse(540, 1290, r, r * 0.32, 0, 0, TAU); ctx.fill();
      ctx.restore();
    }
  }
}
// draw a shot whose stage arrives by drop: prev stage underneath while the
// layer falls, then the new stage once it has landed
function dropShot(ctx, lt, fromStage, toStage, layerId) {
  const total = DROP_DUR + DROP_BOUNCE;
  if (lt < total) { bg(ctx, fromStage); dropLayer(ctx, layerId, lt); }
  else bg(ctx, toStage);
}
const IDLE = { arms: { L: [.3, -.1], R: [.3, -.1] }, legs: { L: [.1, -.04], R: [.1, -.04] } };
const HIPS = { arms: { L: [.9, -2.2], R: [.9, -2.2] }, legs: { L: [.14, -.04], R: [.14, -.04] } };
const EXPLAIN = { arms: { L: [.3, -.1], R: [2.4, .3] }, legs: { L: [.1, -.04], R: [.1, -.04] } };
const POINT = { arms: { L: [.3, -.1], R: [.9, -.2] }, legs: { L: [.1, -.04], R: [.1, -.04] } };
const WAVE = { arms: { L: [.3, -.1], R: [2.5, .3] }, legs: { L: [.1, -.04], R: [.1, -.04] } };

const SHOTS = [];
// 0 — hook: EMPTY land, "awalnya cuma tanah kosong" (stage 0; foundation drops in at shot 2)
SHOTS.push({ start: 0, end: 8.65, draw(ctx, lt, t) {
  bg(ctx, 0);
  person(ctx, C(PROTAG, { x: 540, y: 1448, s: 349, hat: 'none', headTilt: .22,
    bob: Math.sin(t * 2) * .01, ...IDLE,
    face: { eyes: 'normal', look: [0, 0], mouth: 'smile' } }));
} });
// 1 — "Rahasianya ada di urutannya" (stage 0 empty land, explaining)
SHOTS.push({ start: 8.65, end: 16.46, draw(ctx, lt, t) {
  bg(ctx, 0);
  person(ctx, C(PROTAG, { x: 400, y: 1380, s: 321, hat: 'none', headTilt: .22,
    bob: Math.sin(t * 2) * .01, ...EXPLAIN,
    face: { eyes: 'happy', look: [0, 0], mouth: 'smile' } }));
} });
// 2 — "Pertama, pondasi" (foundation DROPS from the sky onto empty land)
SHOTS.push({ start: 16.46, end: 25.16, draw(ctx, lt, t) {
  dropShot(ctx, lt, 0, 1, 'dropF');
  person(ctx, C(PROTAG, { x: 540, y: 1322, s: 297, hat: 'none', headTilt: .22,
    bob: Math.sin(t * 2) * .01, ...POINT,
    face: { eyes: 'normal', look: [0, 0], mouth: 'smile' } }));
} });
// 3 — "Kalo pondasinya miring dikit aja..." (stage 1, worried)
SHOTS.push({ start: 25.16, end: 34.86, draw(ctx, lt, t) {
  bg(ctx, 1);
  person(ctx, C(PROTAG, { x: 660, y: 1380, s: 321, hat: 'none', headTilt: .22,
    bob: Math.sin(t * 2) * .01, ...IDLE,
    face: { eyes: 'wide', look: [0, 0], mouth: 'flat', browAng: .2 } }));
} });
// 4 — "Abis itu kolom sama balok" (skeleton DROPS onto the foundation)
SHOTS.push({ start: 34.86, end: 42.56, draw(ctx, lt, t) {
  dropShot(ctx, lt, 1, 2, 'dropS');
  person(ctx, C(PROTAG, { x: 540, y: 1380, s: 321, hat: 'none', headTilt: .22,
    bob: Math.sin(t * 2) * .01, ...IDLE,
    face: { eyes: 'wide', look: [0, -.6], mouth: 'o' } }));
} });
// 5 — "Baru dinding bata disusun, diplester" (walls DROP onto the skeleton)
SHOTS.push({ start: 42.56, end: 48.10, draw(ctx, lt, t) {
  dropShot(ctx, lt, 2, 3, 'dropW');
  person(ctx, C(PROTAG, { x: 420, y: 1350, s: 309, hat: 'none', headTilt: .22,
    bob: Math.sin(t * 2) * .01, ...HIPS,
    face: { eyes: 'normal', look: [0, 0], mouth: 'smile' } }));
} });
// 6 — "Atap dipasang belakangan" (roof DROPS onto the walls)
SHOTS.push({ start: 48.10, end: 54.86, draw(ctx, lt, t) {
  dropShot(ctx, lt, 3, 4, 'dropR');
  person(ctx, C(PROTAG, { x: 540, y: 1380, s: 321, hat: 'none', headTilt: .22,
    bob: Math.sin(t * 2) * .01, ...IDLE,
    face: { eyes: 'normal', look: [0, -.6], mouth: 'smile' } }));
} });
// 7 — "Terakhir finishing" (finishing details DROP onto the roofed house)
SHOTS.push({ start: 54.86, end: 61.00, draw(ctx, lt, t) {
  dropShot(ctx, lt, 4, 5, 'dropFi');
  person(ctx, C(PROTAG, { x: 540, y: 1322, s: 297, hat: 'none', headTilt: .22,
    bob: Math.sin(t * 2) * .01, ...IDLE,
    face: { eyes: 'happy', look: [0, 0], mouth: 'smile' } }));
} });
// 8 — "Jadi rumah kokoh itu bukan soal mahal" (stage 5, proud hands on hips)
SHOTS.push({ start: 61.00, end: 68.16, draw(ctx, lt, t) {
  bg(ctx, 5);
  person(ctx, C(PROTAG, { x: 540, y: 1380, s: 321, hat: 'none', headTilt: .22,
    bob: Math.sin(t * 2) * .01, ...HIPS,
    face: { eyes: 'happy', look: [0, 0], mouth: 'smile' } }));
} });
// 9 — "Kayak hubungan, kalo fondasinya kuat" (stage 5, warm smile)
SHOTS.push({ start: 68.16, end: 75.86, draw(ctx, lt, t) {
  bg(ctx, 5);
  person(ctx, C(PROTAG, { x: 450, y: 1380, s: 321, hat: 'none', headTilt: .22,
    bob: Math.sin(t * 2) * .01, ...IDLE,
    face: { eyes: 'happy', look: [0, 0], mouth: 'smile' } }));
} });
// 10 — closing "Kalo gua yang bangunin rumah buat lu..." (stage 5, waving)
SHOTS.push({ start: 75.86, end: 81.97, draw(ctx, lt, t) {
  bg(ctx, 5);
  person(ctx, C(PROTAG, { x: 540, y: 1350, s: 309, hat: 'none', headTilt: .22,
    bob: Math.sin(t * 2) * .01, ...WAVE,
    face: { eyes: 'happy', look: [0, 0], mouth: 'smile' } }));
} });
