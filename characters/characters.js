// ---------- channel characters v5: Otong, Pak RT, Mbah Dayem ----------
// V5 (2026-12-07, user-ordered "ga usah pakai sarung"): NO sarung for
// Pak RT, NO sarong for Mbah Dayem — both get thin stick legs + dark
// shoes exactly like Otong. Everything else is IDENTICAL to v4.
// V4 code preserved as characters-v4.js; v4 sheet: character-sheet-v4.png.
// Fixed identities for the @sticmanter stickman family.
// V4 REDO (2026-12-07, user-ordered "Bikin cok"): body = clothes, ONE
// round bean form — the ORI way. In the original stickman style (chars.js
// drawStick + the Rp-logo videos + the JadiBeginiClip reference) the torso
// IS the garment: one rounded roundRect bean filled with the garment's
// colour/pattern, belt/motif clipped INSIDE it, thin stick limbs. There is
// NO separate body underneath and NO clothes layered on top of a body.
// V3's mistake was exactly that separation: a custom torso path (neck dip,
// fitted waist pinch) + separate sleeve shapes sticking out + wide pant
// legs + a trapezoid sarung, so body and clothes read as two things.
// V4 goes back to the ORI bean (roundRect -.125,-.62,.25,.35, radii
// [.1,.1,.12,.12]) for all three. Garment details (collar, placket,
// buttons, motif, belt, sash) are drawn ON the bean only. Arms are thin
// stick lines for all three (no long-sleeve quads). Sarung/sarong is a
// ROUNDED skirt form (all curves, no trapezoid). Bodies stay SLIM.
// Heads, faces and traits are unchanged from v3 (they were already OK).
// Depends on lib.js + chars.js. Load order: lib.js -> chars.js -> this.
// Usage: drawCharacter(ctx, { ...OTONG, x, y, s, face, legs, arms })
// V3 code preserved as characters-v3.js; v3 sheet: character-sheet-v3.png.

// ---------- geometry (local body space, feet at y=0) ----------
// Head centre (0,-.72), head radius .22 (unchanged from v3).
// Bean (ORI): top -.62, hem -.27, half-width .125 (total .25 wide).
// Legs/sarung: hip -.3, feet at 0.
const HEAD_Y = -.72, HEAD_R = .22;
const BEAN = { tw: .25, tTop: -.62, tBot: -.27 };

// ---------- local-space helpers ----------
function bodySpace(ctx, o) {
  const s = o.s || 400;
  ctx.save();
  ctx.translate(o.x, o.y);
  ctx.scale(s * (o.flip || 1), s * (o.squash || 1));
  ctx.rotate(o.lean || 0);
  ctx.translate(0, o.bob || 0);
}
function headSpace(ctx, o) {
  bodySpace(ctx, o);
  ctx.translate(0, HEAD_Y);
  ctx.rotate(o.headTilt || 0);
  ctx.translate(0, -HEAD_Y);
}

// ---------- hair / hats (head space, hx=0, hy=HEAD_Y, hr=HEAD_R) ----------
function drawAnimeBangs(ctx, lw) {
  // Nobita-style spiky fringe: hair cap with pointed spikes hanging just
  // above the brows (brows sit at -.80).
  const hx = 0, hy = HEAD_Y, hr = HEAD_R;
  ctx.beginPath();
  ctx.moveTo(hx - hr * .97, hy - .02);
  ctx.quadraticCurveTo(hx - hr * .9, hy - hr * 1.06, hx, hy - hr * 1.06);
  ctx.quadraticCurveTo(hx + hr * .9, hy - hr * 1.02, hx + hr * .97, hy - .02);
  const spikes = [[.14, -.79], [.10, -.815], [.06, -.79], [.02, -.818],
                  [-.02, -.79], [-.06, -.815], [-.10, -.79], [-.14, -.812]];
  for (const [x, y] of spikes) ctx.lineTo(x, y);
  ctx.closePath();
  fillStroke(ctx, '#221c22', lw);
}

function drawPeci(ctx, lw) {
  // NORMAL-height black peci (songkok): a moderately tall tapered
  // cylinder sitting on the head, bottom edge just above the brows.
  // NOT the v2 top-hat (that one ran to -1.15). Reference height is
  // about .19 above the base — roughly one head-radius.
  const hx = 0, hy = HEAD_Y, hr = HEAD_R;
  const base = hy - .10;              // -.82, just above the brows
  const top = hy - hr * 1.05 - .05;   // -1.00
  ctx.beginPath();
  ctx.moveTo(hx - .19, base);
  ctx.lineTo(hx - .185, top + .03);
  ctx.quadraticCurveTo(hx - .185, top, hx - .16, top);
  ctx.lineTo(hx + .16, top);
  ctx.quadraticCurveTo(hx + .185, top, hx + .185, top + .03);
  ctx.lineTo(hx + .19, base);
  ctx.quadraticCurveTo(hx, base + .025, hx - .19, base);
  ctx.closePath();
  fillStroke(ctx, '#1e1a20', lw);
  // subtle sheen on the upper left
  ctx.beginPath();
  ctx.ellipse(hx - .07, top + .05, .06, .018, -.2, 0, TAU);
  ctx.fillStyle = 'rgba(255,255,255,.13)'; ctx.fill();
  // bottom band line
  line(ctx, hx - .19, base - .015, hx + .19, base - .015, .008, 'rgba(255,255,255,.18)');
}

function drawBunHair(ctx, lw) {
  // Elderly white hair, pulled back and tied in a bun on top.
  const hx = 0, hy = HEAD_Y, hr = HEAD_R;
  ctx.beginPath();
  ctx.moveTo(hx - hr * .97, hy - .035);
  ctx.quadraticCurveTo(hx - hr * .8, hy - hr * 1.04, hx, hy - hr * 1.06);
  ctx.quadraticCurveTo(hx + hr * .8, hy - hr * 1.04, hx + hr * .97, hy - .035);
  ctx.quadraticCurveTo(hx + hr * .45, hy - hr * .6, hx, hy - hr * .58);
  ctx.quadraticCurveTo(hx - hr * .45, hy - hr * .6, hx - hr * .97, hy - .035);
  ctx.closePath();
  fillStroke(ctx, '#f0ede6', lw);
  // bun: round knot on top
  circle(ctx, hx, hy - hr * 1.12, hr * .4);
  fillStroke(ctx, '#f0ede6', lw);
  // swirl line inside the bun
  ctx.beginPath();
  ctx.arc(hx, hy - hr * 1.12, hr * .2, .6, Math.PI * 1.4);
  ctx.lineWidth = lw * .6; ctx.strokeStyle = 'rgba(120,110,100,.6)'; ctx.stroke();
}

// ---------- face extras (head space) ----------
function drawRoundGlasses(ctx, lw) {
  // Round frames around the eyes (eyes at ±.085, -.725, rx .038).
  const hx = 0, hy = HEAD_Y, ex = .085, ey = hy - .005, r = .062;
  ctx.lineWidth = .012; ctx.strokeStyle = INK; ctx.lineCap = 'round';
  for (const side of [-1, 1]) {
    circle(ctx, hx + side * ex, ey, r);
    ctx.stroke();
  }
  line(ctx, hx - .024, ey - .005, hx + .024, ey - .005, .011);
  line(ctx, hx - .145, ey, hx - .205, ey - .01, .011);
  line(ctx, hx + .145, ey, hx + .205, ey - .01, .011);
}

function drawMustache(ctx, lw) {
  // WIDE thick mustache (reference style): two fat lobes meeting at the
  // centre, just above the open-smile mouth (mouth centre my = -.635).
  const my = HEAD_Y + .085;
  ctx.fillStyle = INK;
  ellipse(ctx, -.048, my - .02, .055, .02, -.12);
  ctx.fill();
  ellipse(ctx, .048, my - .02, .055, .02, .12);
  ctx.fill();
  ctx.lineWidth = lw * .6; ctx.strokeStyle = INK;
  ellipse(ctx, -.048, my - .02, .055, .02, -.12);
  ctx.stroke();
  ellipse(ctx, .048, my - .02, .055, .02, .12);
  ctx.stroke();
}

function drawWrinkles(ctx) {
  // BOLD age lines (kept from v3 — they read): darker (#6b4a35),
  // thicker (.012): forehead, under-eye bags, crow's feet, nasolabial
  // folds, mouth corners, chin crease.
  const hx = 0, hy = HEAD_Y, ex = .085, ey = hy - .005, my = hy + .085;
  ctx.lineWidth = .012; ctx.strokeStyle = '#6b4a35'; ctx.lineCap = 'round';
  // forehead lines (2, above the brows)
  for (const dy of [-.135, -.155]) {
    ctx.beginPath();
    ctx.moveTo(hx - .08, hy + dy);
    ctx.quadraticCurveTo(hx, hy + dy - .012, hx + .08, hy + dy);
    ctx.stroke();
  }
  for (const side of [-1, 1]) {
    // under-eye bags (2 lines under each eye)
    for (const dy of [.05, .066]) {
      ctx.beginPath();
      ctx.moveTo(hx + side * ex - .04, ey + dy);
      ctx.quadraticCurveTo(hx + side * ex, ey + dy + .008, hx + side * ex + .04, ey + dy);
      ctx.stroke();
    }
    // crow's feet: 3 short lines fanning from the outer eye corner
    for (const [dx, dy, ex2, ey2] of [[.055, -.02, .077, -.028], [.058, 0, .08, -.002], [.055, .02, .075, .026]]) {
      ctx.beginPath();
      ctx.moveTo(hx + side * (ex + dx), ey + dy);
      ctx.lineTo(hx + side * (ex + ex2), ey + ey2);
      ctx.stroke();
    }
    // nasolabial fold: nose side down toward (not past) the mouth corner
    ctx.beginPath();
    ctx.moveTo(hx + side * .048, hy + .045);
    ctx.quadraticCurveTo(hx + side * .066, hy + .07, hx + side * .058, my - .025);
    ctx.stroke();
    // smile line at the mouth corner
    ctx.beginPath();
    ctx.moveTo(hx + side * .054, my - .008);
    ctx.quadraticCurveTo(hx + side * .07, my, hx + side * .06, my + .014);
    ctx.stroke();
  }
  // chin crease under the mouth
  ctx.beginPath();
  ctx.moveTo(hx - .032, my + .05);
  ctx.quadraticCurveTo(hx, my + .056, hx + .032, my + .05);
  ctx.stroke();
}

// ---------- reference-style face (head space) ----------
// Big round head look: solid black oval eyes with white highlights, thin
// brow arcs, pink blush cheeks, smile mouth. Same for all three (family
// consistency); Pak RT gets the open smile + mustache on top.
function drawRefFace(ctx, o) {
  const hx = 0, hy = HEAD_Y, hr = HEAD_R;
  const ex = .085, ey = hy - .005, my = hy + .085;
  // brows
  ctx.lineWidth = .012; ctx.strokeStyle = INK; ctx.lineCap = 'round';
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(hx + side * ex - .04, hy - .085);
    ctx.quadraticCurveTo(hx + side * ex, hy - .098, hx + side * ex + .04, hy - .085);
    ctx.stroke();
  }
  // eyes: solid black vertical ovals with a white highlight dot
  for (const side of [-1, 1]) {
    ellipse(ctx, hx + side * ex, ey, .038, .055);
    ctx.fillStyle = INK; ctx.fill();
    circle(ctx, hx + side * ex - .012, ey - .02, .012);
    ctx.fillStyle = '#fff'; ctx.fill();
  }
  // blush cheeks
  ctx.fillStyle = 'rgba(240,120,120,.55)';
  ellipse(ctx, hx - .13, hy + .045, .03, .018); ctx.fill();
  ellipse(ctx, hx + .13, hy + .045, .03, .018); ctx.fill();
  // mouth
  if (o.mouth === 'open') {
    // open smile (Pak RT): wide dark-red filled smile
    ctx.beginPath();
    ctx.moveTo(hx - .075, my - .005);
    ctx.quadraticCurveTo(hx, my + .075, hx + .075, my - .005);
    ctx.quadraticCurveTo(hx, my + .02, hx - .075, my - .005);
    ctx.closePath();
    fillStroke(ctx, '#7a2630', .01);
    // teeth strip at the top of the open mouth
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(hx - .075, my - .005);
    ctx.quadraticCurveTo(hx, my + .075, hx + .075, my - .005);
    ctx.quadraticCurveTo(hx, my + .02, hx - .075, my - .005);
    ctx.closePath(); ctx.clip();
    ctx.fillStyle = '#fff';
    ctx.fillRect(hx - .08, my - .012, .16, .022);
    ctx.restore();
  } else {
    // gentle smile arc
    ctx.lineWidth = .013; ctx.strokeStyle = INK; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(hx, my - .04, .045, .5, Math.PI - .5);
    ctx.stroke();
  }
}

// ---------- head (body space + head tilt) ----------
function drawHead(ctx, o, lw) {
  const hx = 0, hy = HEAD_Y, hr = HEAD_R;
  ctx.save();
  ctx.translate(hx, hy);
  ctx.rotate(o.headTilt || 0);
  ctx.translate(-hx, -hy);
  circle(ctx, hx, hy, hr); ctx.fillStyle = HEAD; ctx.fill();
  ctx.save(); circle(ctx, hx, hy, hr); ctx.clip();
  ctx.beginPath(); ctx.arc(hx, hy, hr + .01, 0, TAU);
  ctx.arc(hx - .05, hy - .05, hr * 1.0, 0, TAU, true);
  ctx.fillStyle = HEAD_SH; ctx.fill(); ctx.restore();
  circle(ctx, hx, hy, hr); fillStroke(ctx, null, lw);
  drawRefFace(ctx, o);
  ctx.restore();
}

// ---------- THE BEAN: body = garment (ORI) ----------
// One rounded roundRect, exactly like chars.js drawStick: the bean IS the
// shirt/kebaya/batik. Fill it with the garment colour; motif, belt, sash,
// collar and placket are drawn ON it (clipped inside where they could
// overflow). No neck dip, no waist pinch, no separate sleeves.
function beanPath(ctx) {
  ctx.beginPath();
  ctx.roundRect(-BEAN.tw / 2, BEAN.tTop, BEAN.tw, BEAN.tBot - BEAN.tTop, [.1, .1, .12, .12]);
}

function drawFlower(ctx, x, y, r, col) {
  // one 4-petal flower (batik motif): 4 petals + centre dot
  ctx.fillStyle = col;
  for (const a of [0, Math.PI / 2, Math.PI / 4, -Math.PI / 4]) {
    ellipse(ctx, x + Math.cos(a) * r * .55, y + Math.sin(a) * r * .55, r * .32, r * .62, a);
    ctx.fill();
  }
  circle(ctx, x, y, r * .22); ctx.fill();
}

function drawBatikMotif(ctx, col) {
  // DENSE clear yellow flowers (reference style): tight grid clipped to
  // the bean, rows only in the visible band (the head covers the bean
  // top down to about -.50). 7 rows x ~5 cols of small flowers, so the
  // motif reads HD-clear like the JadiBeginiClip shirt.
  ctx.save(); beanPath(ctx); ctx.clip();
  for (let row = 0; row < 7; row++) {
    const y = -.49 + row * .026;
    for (let ci = -2; ci <= 2; ci++) {
      const x = ci * .048 + (row % 2 ? .024 : 0);
      if (Math.abs(x) > .11) continue;
      drawFlower(ctx, x, y, .018, col);
    }
  }
  ctx.restore();
}

function drawKebayaMotif(ctx) {
  // sparser small cream flowers on the kebaya, clipped to the bean
  ctx.save(); beanPath(ctx); ctx.clip();
  for (let row = 0; row < 4; row++) {
    const y = -.48 + row * .05;
    for (let ci = -1; ci <= 1; ci++) {
      const x = ci * .07 + (row % 2 ? .035 : 0);
      if (Math.abs(x) > .105) continue;
      drawFlower(ctx, x, y, .015, '#f6e8c9');
    }
  }
  ctx.restore();
}

function drawCollar(ctx, col) {
  // two pointed collar triangles peeking from under the chin, drawn ON
  // the bean (tops hidden behind the head, tips visible below the chin)
  const c = col || '#f6f1e8';
  path(ctx, [[-.075, -.54], [-.005, -.475], [-.05, -.46]]);
  fillStroke(ctx, c, .01);
  path(ctx, [[.075, -.54], [.005, -.475], [.05, -.46]]);
  fillStroke(ctx, c, .01);
}

function drawPlacket(ctx, btnCol, btnR) {
  // centre placket line + 3 buttons down the bean front, ending above
  // the belt
  line(ctx, 0, -.455, 0, -.35, .008, 'rgba(34,28,34,.55)');
  ctx.fillStyle = btnCol || INK;
  for (const y of [-.44, -.40, -.36]) { circle(ctx, 0, y, btnR || .011); ctx.fill(); }
}

function drawBelt(ctx) {
  // ORI belt at -.34, clipped inside the bean, with gold buckle
  ctx.save(); beanPath(ctx); ctx.clip();
  ctx.fillStyle = '#4a2c1c'; ctx.fillRect(-.25, -.34, .5, .035);
  ctx.fillStyle = '#e8c04a'; ctx.fillRect(-.022, -.343, .044, .041);
  ctx.restore();
}

function drawKebayaTrim(ctx, lw) {
  // V-neck skin panel + gold trim + brooch + placket + waist sash,
  // all drawn ON the bean (the sash is clipped inside it).
  ctx.beginPath();
  ctx.moveTo(-.06, -.525); ctx.lineTo(0, -.45); ctx.lineTo(.06, -.525);
  ctx.quadraticCurveTo(0, -.50, -.06, -.525);
  ctx.closePath();
  fillStroke(ctx, HEAD, .01);
  ctx.lineWidth = .008; ctx.strokeStyle = '#e8c04a'; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-.06, -.525); ctx.lineTo(0, -.45); ctx.lineTo(.06, -.525); ctx.stroke();
  circle(ctx, 0, -.45, .016); fillStroke(ctx, '#e8c04a', .008);
  line(ctx, 0, -.44, 0, -.37, .008, 'rgba(120,40,70,.5)');
  // waist sash across, clipped inside the bean
  ctx.save(); beanPath(ctx); ctx.clip();
  ctx.beginPath(); ctx.roundRect(-.125, -.42, .25, .035, .015);
  ctx.fillStyle = '#a85a72'; ctx.fill();
  ctx.restore();
  circle(ctx, .075, -.402, .012); ctx.fillStyle = '#a85a72'; ctx.fill();
}

// ---------- lower body (body space) ----------
function drawStickLegs(ctx, o, col) {
  // ORI stick legs, coloured (navy = pants): thin lines from the hips,
  // tops hidden behind the bean; dark shoes on the ground line.
  const legs = o.legs || { L: [.12, -.05], R: [.12, -.05] };
  const hipY = -.3;
  for (const [k, side] of [['L', -1], ['R', 1]]) {
    const [a1, a2] = legs[k];
    const p = limbPts(side * .055, hipY, side, a1, a2, .155, .155);
    ctx.beginPath(); ctx.moveTo(p[0][0], p[0][1]); ctx.lineTo(p[1][0], p[1][1]); ctx.lineTo(p[2][0], p[2][1]);
    ctx.lineWidth = .028; ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke();
    ellipse(ctx, p[2][0] + side * .022, p[2][1] + .004, .042, .022);
    ctx.fillStyle = INK; ctx.fill();
  }
}

function drawSkirt(ctx, skirt, lw) {
  // ROUNDED skirt form (sarung/sarong): one soft shape, all curves —
  // top hidden behind the bean, sides bow gently out, bottom fully
  // rounded. NOT a trapezoid. Waistband, hem band, wrap folds and
  // motif dots are drawn ON it.
  const skirtPath = () => {
    ctx.beginPath();
    ctx.moveTo(-.125, -.33);
    ctx.lineTo(.125, -.33);
    ctx.quadraticCurveTo(.155, -.20, .16, -.08);
    ctx.quadraticCurveTo(.16, -.015, .10, -.008);
    ctx.quadraticCurveTo(0, -.002, -.10, -.008);
    ctx.quadraticCurveTo(-.16, -.015, -.16, -.08);
    ctx.quadraticCurveTo(-.155, -.20, -.125, -.33);
    ctx.closePath();
  };
  skirtPath(); ctx.fillStyle = skirt.col; ctx.fill();
  ctx.save(); skirtPath(); ctx.clip();
  // waistband: dark band just below the bean hem
  ctx.fillStyle = 'rgba(0,0,0,.22)';
  ctx.fillRect(-.17, -.27, .34, .025);
  line(ctx, -.17, -.243, .17, -.243, .006, 'rgba(255,255,255,.25)');
  // hem band
  ctx.fillStyle = skirt.hem;
  ctx.fillRect(-.17, -.045, .34, .028);
  // wrap overlap: two SOFT diagonal folds (curved, not straight)
  ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.lineWidth = .01; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-.04, -.27); ctx.quadraticCurveTo(.02, -.15, .08, -.02); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(.01, -.27); ctx.quadraticCurveTo(.07, -.15, .12, -.02); ctx.stroke();
  // vertical fold lines (soft curves)
  ctx.strokeStyle = 'rgba(0,0,0,.15)'; ctx.lineWidth = .008;
  ctx.beginPath(); ctx.moveTo(-.09, -.23); ctx.quadraticCurveTo(-.10, -.13, -.11, -.03); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(.09, -.23); ctx.quadraticCurveTo(.10, -.13, .11, -.03); ctx.stroke();
  if (skirt.motif) {
    ctx.fillStyle = skirt.hem;
    const R = rng(23);
    for (let i = 0; i < 8; i++) {
      circle(ctx, -.12 + R() * .24, -.16 + R() * .07, .009);
      ctx.fill();
    }
  }
  ctx.restore();
  skirtPath(); ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
  // shoes peeking below the hem
  for (const side of [-1, 1]) {
    ellipse(ctx, side * .06, -.002, .04, .018);
    fillStroke(ctx, '#1e1a20', lw * .8);
  }
}

// ---------- arms (body space) ----------
function drawArms(ctx, o, lw) {
  // ORI arms: thin stick lines from the shoulders, drawn AFTER the bean
  // so they emerge from the shirt. Same for all three — no long sleeves,
  // the kebaya IS the bean.
  const arms = o.arms || { L: [.3, -.1], R: [.3, -.1] };
  const shY = -.535, al = o.armLen || 1;
  for (const [k, side] of [['L', -1], ['R', 1]]) {
    let a1, a2;
    if (arms[k].ik) [a1, a2] = ik(side, side * .1, shY, arms[k].ik[0], arms[k].ik[1], .14 * al, .13 * al, arms[k].bend || 1);
    else [a1, a2] = arms[k];
    const p = limbPts(side * .1, shY, side, a1, a2, .14 * al, .13 * al);
    ctx.beginPath(); ctx.moveTo(p[0][0], p[0][1]); ctx.lineTo(p[1][0], p[1][1]); ctx.lineTo(p[2][0], p[2][1]);
    ctx.lineWidth = .028; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke();
    circle(ctx, p[2][0], p[2][1], .03); ctx.fillStyle = INK; ctx.fill();
  }
}

// ---------- the three characters (full specs) ----------
const OTONG = {
  name: 'OTONG',
  desc: 'rambut wibu • kacamata',
  cols: ['#e8590c', '#e8590c'], // bright orange collared shirt (the bean IS the shirt)
  spec: { hair: 'bangs', glasses: true, shirt: 'collar', pants: '#2a3f8f', belt: true },
  face: { eyes: 'happy', mouth: 'smile' },
  arms: { L: [.55, -.25], R: [.55, -.25] }, // hang clear of the bean
  headTilt: .06,
  s: 680, // a kid: shorter than the adults
};

const PAK_RT = {
  name: 'PAK RT',
  desc: 'peci • batik',
  cols: ['#8a5a33', '#8a5a33'], // brown batik base (the bean IS the batik shirt)
  spec: {
    hair: 'peci', mustache: true, shirt: 'batik', belt: true,
    pants: '#2a3f8f', // thin stick legs like Otong (user ordered NO sarung, v5)
  },
  mouth: 'open', // reference-style open smile
  face: { eyes: 'normal', mouth: 'smile' },
  arms: POSE.hips.arms, // hands on hips: the neighbourhood chief
  s: 720,
};

const MBAH_DAYEM = {
  name: 'MBAH DAYEM',
  desc: 'rambut putih • kebaya',
  cols: ['#cf7d92', '#cf7d92'], // dusty pink kebaya (the bean IS the kebaya)
  spec: {
    hair: 'bun', wrinkles: true, shirt: 'kebaya',
    pants: '#2a3f8f', // thin stick legs like Otong (user ordered NO sarong, v5)
  },
  face: { eyes: 'happy', mouth: 'smile' },
  arms: { L: [.45, -.2], R: [.45, -.2] }, // thin stick arms, like the ORI
  lean: .03, // slight elderly stoop
  s: 700,
};

const CHANNEL_CHARS = [OTONG, PAK_RT, MBAH_DAYEM];

// ---------- main entry: draw one character ----------
// Same option object as drawStick/person (x,y = feet in px; s = scale).
// Painter's order (ORI): shadow -> lower body -> bean -> arms -> head -> extras.
function drawCharacter(ctx, o) {
  const spec = o.spec || {};
  const lw = .017;
  // 0. contact shadow
  bodySpace(ctx, o);
  ellipse(ctx, 0, 0, .14, .03); ctx.fillStyle = 'rgba(40,20,30,.22)'; ctx.fill();
  ctx.restore();
  // 1. lower body: thin stick legs for all three (v5: sarung/sarong removed)
  bodySpace(ctx, o);
  if (spec.pants) drawStickLegs(ctx, o, spec.pants);
  if (spec.skirt) drawSkirt(ctx, spec.skirt, lw);
  ctx.restore();
  // 2. THE BEAN: one rounded form that IS the garment
  bodySpace(ctx, o);
  beanPath(ctx);
  ctx.fillStyle = o.cols[0]; ctx.fill();
  if (spec.shirt === 'batik') drawBatikMotif(ctx, '#f2c230');
  if (spec.shirt === 'kebaya') drawKebayaMotif(ctx);
  if (spec.shirt === 'collar') { drawCollar(ctx, '#f6f1e8'); drawPlacket(ctx, INK, .011); }
  if (spec.shirt === 'batik') { drawCollar(ctx, '#f6e8c9'); drawPlacket(ctx, '#5a3a22', .01); }
  if (spec.shirt === 'kebaya') drawKebayaTrim(ctx, lw);
  if (spec.belt) drawBelt(ctx);
  shadeShape(ctx, () => beanPath(ctx), 1, .18, .38, [-.125, -.62, .25, .35]);
  beanPath(ctx); fillStroke(ctx, null, lw);
  ctx.restore();
  // 3. arms (after the bean, so they emerge from the shirt)
  bodySpace(ctx, o);
  drawArms(ctx, o, lw);
  ctx.restore();
  // 4. head + reference face
  bodySpace(ctx, o);
  drawHead(ctx, o, lw);
  ctx.restore();
  // 5. head extras
  if (spec.hair === 'bangs') { headSpace(ctx, o); drawAnimeBangs(ctx, lw); ctx.restore(); }
  if (spec.hair === 'peci') { headSpace(ctx, o); drawPeci(ctx, lw); ctx.restore(); }
  if (spec.hair === 'bun') { headSpace(ctx, o); drawBunHair(ctx, lw); ctx.restore(); }
  if (spec.glasses) { headSpace(ctx, o); drawRoundGlasses(ctx, lw); ctx.restore(); }
  if (spec.mustache) { headSpace(ctx, o); drawMustache(ctx, lw); ctx.restore(); }
  if (spec.wrinkles) { headSpace(ctx, o); drawWrinkles(ctx); ctx.restore(); }
}
