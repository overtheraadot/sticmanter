// ENGINE kit "sawah" — FRESH BUILD 2026-12-08 (v1/v2 deleted by user order; built from zero, no old template).
// A flooded rice field as a SQUARE-PLOT GRID. Every plot is flooded sawah: grey-blue water is the
// plot surface, rice grows OUT OF the water in neat rows of THIN BLADES (not cones), divided by wide
// bright-green bunds (galengan) that form the grid. NO alternating dry/wet plots, NO green/blue
// strip bands — that was the v1/v2 layout failure ("tata letak beground kurang cocok").
// Reference: @JadiBeginiClip "Kenapa Bebek ini Diusir dari Sawah?" — square plots, wide bright-green
// bunds, grey-blue water covering each plot, young rice in thin rows from the water, mature rice tall
// and dense to waist height. Fish swim visibly between the rows (animated, never static dots).
// Rice grows across the story (young -> lush -> mature) as the time-jump cue.
// A sawah plot is like a SQUARE POND (kolam kotak) full of water, rice growing out of it.
// Low-poly 3D, flat toon materials, procedural canvas textures, dark ink outlines.
import React from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {drawWood, drawSkyBack} from '../../look/draw';
import {shotAt, type V3} from '../../core/clock';

// ---------- materials ----------
const toon = lookToon;
const useMats = () => {
  const wd = (c: string, o: any = {}, rx = 1, ry = 1) => { const t = drawWood(c, o); t.repeat.set(rx, ry); return toon({map: t}); };
  const mats = {
    // water: ONE grey-blue for every plot (all flooded, same — never alternating tones)
    water: toon({color: '#8ab1b8'}),
    // bunds: wide bright-green galengan (the grid lines)
    bund: toon({color: '#4da63e'}),
    bundL: toon({color: '#5cb84a'}),
    // earth / mud
    earth: toon({color: '#8a6a42'}),
    earthD: toon({color: '#6e5232'}),
    mud: toon({color: '#5a4632'}),
    base: toon({color: '#6a5138'}),
    // rice blades: young light green, mature deeper green (light enough that the toon shadow side stays green, not black)
    riceY: toon({color: '#63b844'}),
    riceY2: toon({color: '#55a83a'}),
    riceM: toon({color: '#4a8f30'}),
    riceM2: toon({color: '#3f7d28'}),
    // fish: NILA (tilapia) grey-silver, SMALL — user 2026-12-09: goldfish-orange was wrong
    // ("ikan masak warna ny mas ikan nila masih mending" — tilapia colour is better), and the
    // old fish were too big / cartoonish. Silver body, pale belly, dark grey back + tail.
    fishO: toon({color: '#9aa5a8'}),
    fishW: toon({color: '#c9d1d3'}),
    fishD: toon({color: '#6e7a7d'}),
    pest: new THREE.MeshBasicMaterial({color: '#2e2622'}),
    eye: new THREE.MeshBasicMaterial({color: '#241726'}),
    // gubuk / props
    wall: toon({color: '#e8d9b8'}),
    thatch: toon({color: '#c9a85a'}),
    wood: wd('#a87a48', {planks: 4, seed: 1}),
    woodD: wd('#6e4a2a', {planks: 3, seed: 2}),
    trunk: toon({color: '#6b4a2a'}),
    foliage: toon({color: '#3a7a2e'}),
    foliage2: toon({color: '#2e5a24'}),
    leaf: toon({color: '#4a9a3a'}),
    door: toon({color: '#5a3a22'}),
    shirt: toon({color: '#8a5a2a'}),
    wicker: toon({color: '#c8914a'}),
    wickerD: toon({color: '#a8703a'}),
    sky: new THREE.MeshBasicMaterial({map: drawSkyBack(), fog: false, side: THREE.BackSide}),
    bird: new THREE.MeshBasicMaterial({color: '#2e2622', fog: false}),
    ripple: new THREE.MeshBasicMaterial({color: '#d8ecf0', transparent: true, opacity: 0.35, depthWrite: false}),
    blob: new THREE.MeshBasicMaterial({color: '#000', transparent: true, opacity: 0.25, depthWrite: false}),
  };
  return mats;
};
type Mats = ReturnType<typeof useMats>;

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1), sph = new THREE.SphereGeometry(1, 10, 8), cone = new THREE.CylinderGeometry(0.02, 0.09, 1, 6);
const skyGeo = new THREE.CylinderGeometry(60, 60, 80, 48, 1, true); // open sky cylinder: no edges from any camera angle
const rippleGeo = new THREE.TorusGeometry(0.3, 0.02, 6, 28);

// ---------- mesh helper (same pattern as the other kits) ----------
const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;

// ---------- grid layout: 5 cols x 4 rows of 3.0 x 3.0 square plots, 0.5 bunds, pitch 3.5 ----------
// x plot centres: -7, -3.5, 0, 3.5, 7   (plots span -8.5..8.5, bunds between)
// z plot centres: 9.0 (front, by the camera), 5.5, 2.0, -1.5 (back)
// The main bund path where the characters walk is the z=7.25 bund (z 7..7.5); characters stand at z 7.3-7.5.
// Water surface y=-0.06 (just below the bund tops at y=0 — bunds are raised above the water, like real sawah).
const COLS = [-7, -3.5, 0, 3.5, 7];
const ROWS = [9.0, 5.5, 2.0, -1.5];
const WATER_Y = -0.06;

// ---------- clear zones: no rice where a hut / prop stands (footprints [x0, x1, z0, z1]) ----------
// NOTE 2026-12-08: trees, palms and banana MOVED to the field edges (back tree line, back
// corners, west path end) — their old mid-field footprints are DELETED here so rice grows back
// in the plots where they stood. Scarecrow stays mid-field (that is where scarecrows belong).
const CLEAR: [number, number, number, number][] = [
  [-5.9, -3.3, 3.2, 5.6],   // gubuk + platform
  [3.1, 4.5, 2.5, 3.9],     // scarecrow
  [5.7, 6.9, 2.4, 3.6],     // water gate
  [0.8, 2.4, 7.1, 8.7],     // seedling tray (front row edge)
  [1.7, 2.7, 6.4, 7.4],     // mud mound (planting spot)
];
const inClear = (x: number, z: number) => CLEAR.some(([x0, x1, z0, z1]) => x >= x0 && x <= x1 && z >= z0 && z <= z1);

// ---------- rice tufts: 5x5 per plot on a 0.6 grid, 3 thin blades per tuft ----------
// A blade is a TALL THIN tapered cone (base ~0.03 wide, height 0.35-0.8) — a grass blade, NOT a fat spike.
// Deterministic hash so the field is identical every frame.
const hash = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
type Tuft = {x: number; z: number; a: number; b: number};
const TUFTS: Tuft[] = [];
{
  const OFF = [-1.2, -0.6, 0, 0.6, 1.2];
  let n = 0;
  for (const cx of COLS) for (const cz of ROWS) for (const ox of OFF) for (const oz of OFF) {
    const x = cx + ox, z = cz + oz;
    if (inClear(x, z)) continue;
    TUFTS.push({x, z, a: hash(n), b: hash(n + 500)}); n++;
  }
}

// ---------- fish: SMALL nila, clearly visible, swimming inside their home plot (never crossing a bund) ----------
// NO fish in the front row (z 9.0): in FS/MS shots the camera comes to z ~10 and a front-row fish
// looms as a giant orange blob at the frame edge (same blob problem v2 fought). Fish live in the
// rows behind the path, where the camera always sees them at a safe distance.
// TIMING (user 2026-12-09, the fish bug): swimming fish + ripples are visible ONLY from the
// 'hasil' shot (frame 1148+) — before Otong throws them there are NO fish in the water.
// The thrown-fish arc during 'coba' is separate (below) and unchanged.
type FishDef = {hx: number; hz: number; ph: number; white?: boolean; s?: number};
const FISH: FishDef[] = [
  {hx: -3.5, hz: 5.5, ph: 0.9}, {hx: 0, hz: 5.5, ph: 2.5, s: 1.2}, {hx: 3.5, hz: 5.5, ph: 4.4, white: true},
  {hx: 0, hz: 2.0, ph: 1.2}, {hx: 3.5, hz: 2.0, ph: 5.2},
  {hx: -3.5, hz: -1.5, ph: 3.8, s: 1.3}, {hx: 0, hz: -1.5, ph: 2.9},
];
const Fish: React.FC<{m: Mats; d: FishDef; f: number}> = ({m, d, f}) => {
  const x = d.hx + Math.sin(f * 0.02 + d.ph) * 0.6;
  const z = d.hz + Math.cos(f * 0.016 + d.ph * 1.3) * 0.4;
  const dx = 0.6 * 0.02 * Math.cos(f * 0.02 + d.ph);
  const dz = -0.4 * 0.016 * Math.sin(f * 0.016 + d.ph * 1.3);
  const yaw = Math.atan2(-dz, dx); // body (+x) faces the swim direction
  const wag = Math.sin(f * 0.45 + d.ph) * 0.3; // tail wag
  const bob = Math.sin(f * 0.05 + d.ph) * 0.012;
  const s = d.s ?? 1;
  const body = d.white ? m.fishW : m.fishO;
  return (
    <group position={[x, -0.01 + bob, z]} rotation={[0, yaw, 0]} scale={[s, s, s]}>
      <M m={body} g={sph} p={[0, 0, 0]} s={[0.11, 0.045, 0.05]} sh={false} />
      <M m={m.fishD} g={cone} p={[-0.12, 0, 0]} s={[0.55, 0.1, 0.06]} r={[0, wag, 0]} sh={false} />
      <M m={m.eye} g={sph} p={[0.075, 0.013, 0.038]} s={[0.012, 0.012, 0.012]} sh={false} rc={false} />
      <M m={m.eye} g={sph} p={[0.075, 0.013, -0.038]} s={[0.012, 0.012, 0.012]} sh={false} rc={false} />
    </group>
  );
};

// ---------- pests (hama) on the water: what the fish eat ("ikannya makanin hama") ----------
// tiny dark specks drifting on the surface near the centre fish's path (z 5.5 row) — the
// fish-eating close-up frames fish + pests together, so the eating reads on screen.
const PESTS: [number, number, number][] = [
  [0.35, 5.35, 0], [-0.4, 5.65, 1.7], [0.75, 5.75, 3.1], [-0.15, 5.25, 4.4], [0.55, 5.45, 5.6],
];

// ---------- birds: small dark silhouettes drifting across the sky (living world) ----------
const Bird: React.FC<{m: Mats; p: V3; f: number; phase: number; scale?: number}> = ({m, p, f, phase, scale = 1}) => {
  const sway = Math.sin(f * 0.02 + phase) * 0.8;
  const bob = Math.sin(f * 0.035 + phase * 2) * 0.25;
  const flap = Math.sin(f * 0.3 + phase) * 0.16;
  return (
    <group position={[p[0] + sway, p[1] + bob, p[2]]} scale={[scale, scale, scale]}>
      <M m={m.bird} p={[0, 0, 0]} s={[0.06, 0.04, 0.04]} sh={false} rc={false} />
      <M m={m.bird} p={[-0.075, 0.04, 0]} s={[0.15, 0.02, 0.07]} r={[0, 0, 0.5 + flap]} sh={false} rc={false} />
      <M m={m.bird} p={[0.075, 0.04, 0]} s={[0.15, 0.02, 0.07]} r={[0, 0, -0.5 - flap]} sh={false} rc={false} />
    </group>
  );
};

// ---------- rice growth per shot (time jump: the field grows with the story) ----------
// hook..coba = young rows (water visible between the rows); hasil = lush; panen/akhir = mature tall dense.
const growOf = (name: string) => (name === 'hasil' ? 1.7 : name === 'panen' || name === 'akhir' ? 2.3 : 1);

// Otong's throw seed (rig computePose: seed = who.length*1.37 + p.x*3.1 + p.z*1.7, Otong at [1.2, 0, 6.2] while throwing).
// The thrown-fish arc below is keyed to the SAME throw cycle u as the rig's `throw` action, so the fish
// leave his hand exactly when the arm releases. If stage.ts moves Otong's throw position, update this.
const OTONG_THROW_SEED = 5 * 1.37 + 1.2 * 3.1 + 6.2 * 1.7;

// ---------- the set ----------
const Set: React.FC<{m: Mats; f: number}> = ({m, f}) => {
  const s = shotAt(f);
  const name = s.name;
  const grow = growOf(name);
  // FISH TIMING: swimming fish + ripples + pests exist only AFTER the throw (hasil/panen/akhir).
  // Before that the water is empty — no fish swimming around before Otong spreads them.
  const fishVisible = name === 'hasil' || name === 'panen' || name === 'akhir';
  const H = 0.35 * grow; // young blade height (0.35 young, 0.6 lush, 0.8 mature)
  // thrown fish during 'coba': the rig's throw releases at u 0.4-0.58 of each 30-frame cycle;
  // the fish arc from Otong's hand (1.2, 1.1, 6.2) down into the plot in front of him.
  const u = (((f + OTONG_THROW_SEED * 7) % 30) + 30) % 30 / 30;
  const throwing = name === 'coba' && s.lf >= 64 && u > 0.45;
  const av = throwing ? (u - 0.45) / 0.55 : 0; // 0..1 along the arc
  // The throw swings FORWARD (toward the camera), so the fish land in the water at the plot's
  // front edge — but OFFSET TO HIS LEFT: an arc straight ahead (x ~1.2) flies through his own
  // body in screen space and the fish read as orange blobs on his face/chest (verified f1133,
  // twice). Landing left of him, they fan out past his side and into the water.
  const ARC_LAND: [number, number][] = [[-0.6, 6.9], [0.1, 7.0], [0.9, 6.8]];
  return (
    <group>
      {/* ---- sky backdrop: a cylinder around the whole field, not a flat wall ----
          2026-12-08: a flat wall at z -9 could not cover the most oblique views — its east
          edge showed as a hard blue wedge in f650 (az -75, camera SW looking NE, wall nearly
          edge-on; widening 70 -> 200 -> 400 only pushed the edge from 72% to 88% of the frame).
          A cylinder has NO edges from any angle. Seam (u=0) sits at +z, behind the cameras.
          Gradient is vertical so it maps the same as the wall (horizon = same warm orange). */}
      <M m={m.sky} g={skyGeo} p={[0, 20, 2.5]} s={[1, 1, 1]} sh={false} rc={false} />

      {/* ---- birds in the sky ---- */}
      <Bird m={m} p={[-8, 4.5, 2.5]} f={f} phase={0} />
      <Bird m={m} p={[-5, 4.8, 1.5]} f={f} phase={1.7} scale={0.85} />
      <Bird m={m} p={[-1, 4.3, 3.0]} f={f} phase={3.1} />
      <Bird m={m} p={[2, 4.6, 2.0]} f={f} phase={4.4} scale={0.9} />
      <Bird m={m} p={[5, 4.2, 3.5]} f={f} phase={0.9} />
      <Bird m={m} p={[8, 4.7, 1.5]} f={f} phase={2.5} scale={0.85} />

      {/* ---- distant tree line (low dark-green hedge, NOT a mountain) ---- */}
      <M m={m.foliage2} p={[0, 0.45, -3.6]} s={[18, 0.9, 0.6]} sh={false} />

      {/* ---- base ground under everything (dark earth, only visible past the grid edges) ---- */}
      <M m={m.base} g={plane} p={[0, -0.12, 2.5]} s={[30, 20, 1]} r={[-Math.PI / 2, 0, 0]} sh={false} />

      {/* ---- bunds: wide bright-green grid lines (tops at y=0, water sits below them) ---- */}
      {/* x-long bunds (between rows + outer edges) */}
      {[10.75, 7.25, 3.75, 0.25, -3.25].map((z, i) => (
        <M key={i} m={i === 1 ? m.bundL : m.bund} p={[0, -0.1, z]} s={[18, 0.2, 0.5]} sh={false} />
      ))}
      {/* z-long bunds (between cols + outer edges) */}
      {[-8.75, -5.25, -1.75, 1.75, 5.25, 8.75].map((x, i) => (
        <M key={i} m={m.bund} p={[x, -0.1, 3.75]} s={[0.5, 0.2, 14.5]} sh={false} />
      ))}

      {/* ---- water: one grey-blue plane per plot (the plot surface — every plot flooded) ---- */}
      {COLS.map((cx) => ROWS.map((cz) => (
        <M key={`${cx},${cz}`} m={m.water} g={plane} p={[cx, WATER_Y, cz]} s={[3.0, 3.0, 1]} r={[-Math.PI / 2, 0, 0]} sh={false} />
      )))}

      {/* ---- rice: thin blades in neat rows, growing OUT OF the water ---- */}
      {/* A blade is a TALL THIN tapered cone (base ~0.036 wide, height 0.35-0.8) splayed in a fan
          of 4 per tuft — a grass tuft, NOT a fat spike. (First test: 3 fat blades/tuft read as cones.) */}
      {TUFTS.map((t, i) => {
        const mat = grow > 1.5 ? (t.a > 0.5 ? m.riceM : m.riceM2) : (t.a > 0.5 ? m.riceY : m.riceY2);
        const blades: {dx: number; dz: number; tx: number; tz: number; h: number}[] = [
          {dx: 0, dz: 0, tx: 0.05, tz: 0.03, h: H},
          {dx: -0.04, dz: 0.02, tx: -0.22, tz: 0.08, h: H * 0.92},
          {dx: 0.04, dz: -0.02, tx: 0.22, tz: -0.06, h: H * 0.95},
          {dx: 0.01, dz: 0.05, tx: 0.02, tz: -0.18, h: H * 0.88},
        ];
        return (
          <group key={i}>
            {blades.map((b, k) => (
              <M key={k} m={mat} g={cone} p={[t.x + b.dx, WATER_Y + b.h / 2, t.z + b.dz]} s={[0.2, b.h, 0.07]} r={[b.tz, 0, b.tx]} sh={false} />
            ))}
          </group>
        );
      })}

      {/* ---- fish swimming between the rice rows (only AFTER the throw — see fishVisible) ---- */}
      {fishVisible && FISH.map((d, i) => (<Fish key={i} m={m} d={d} f={f} />))}

      {/* ---- ripples where the fish swim (growing rings on the water) ---- */}
      {fishVisible && [[0, 5.5, 0], [3.5, 5.5, 1.3], [-3.5, 5.5, 2.6], [0, 2.0, 4.1]].map(([x, z, ph], i) => {
        const rr = 0.7 + 0.45 * Math.sin(f * 0.03 + ph);
        return <M key={i} m={m.ripple} g={rippleGeo} p={[x, -0.04, z]} s={[rr, rr, rr]} r={[-Math.PI / 2, 0, 0]} sh={false} rc={false} />;
      })}

      {/* ---- pests (hama) on the water surface — the fish eat these ---- */}
      {fishVisible && PESTS.map(([x, z, ph], i) => (
        <M key={i} m={m.pest} g={sph} p={[x + Math.sin(f * 0.01 + ph) * 0.06, -0.03, z]} s={[0.022, 0.012, 0.022]} sh={false} rc={false} />
      ))}

      {/* ---- thrown fish arc during 'coba' (Otong scatters the fish into the plot) ---- */}
      {throwing && ARC_LAND.map(([lx, lz], k) => {
        // Start beside his body (x 0.8), not from his centre: the fish leave from his side and
        // fan out left, so mid-flight they are clear of his torso instead of crossing it.
        const x = 0.8 + (lx - 0.8) * av, z = 6.2 + (lz - 6.2) * av;
        // Low parabola (peak ~0.71, waist height): the 'coba' camera looks slightly down, and a
        // 1.1-high start put the fish at the frame's top edge, cut off — then at face height,
        // overlapping his head. Now they fly at waist height, past his left side, into the water.
        const y = 0.7 * (1 - av) + 0.9 * av * (1 - av);
        return (
          <group key={k} position={[x, y, z]} rotation={[0, 0, -1.2]}>
            <M m={m.fishO} g={sph} p={[0, 0, 0]} s={[0.07, 0.032, 0.032]} sh={false} />
            {/* tail fin, like the swimming fish — without it the arc fish read as grey blobs */}
            <M m={m.fishD} g={cone} p={[-0.085, 0, 0]} s={[0.35, 0.06, 0.04]} sh={false} />
          </group>
        );
      })}
      {/* landing ripples once the thrown fish hit the water */}
      {throwing && av > 0.8 && ARC_LAND.map(([lx, lz], k) => (
        <M key={k} m={m.ripple} g={rippleGeo} p={[lx, -0.04, lz]} s={[0.5 + av, 0.5 + av, 0.5 + av]} r={[-Math.PI / 2, 0, 0]} sh={false} rc={false} />
      ))}

      {/* ---- gubuk hut (west side) on a dry earth platform ---- */}
      <M m={m.earth} p={[-4.6, -0.125, 4.4]} s={[2.6, 0.25, 2.4]} sh={false} />
      <M m={m.wall} p={[-4.6, 0.9, 4.4]} s={[2.0, 1.8, 1.6]} />
      <M m={m.thatch} p={[-5.15, 2.15, 4.4]} s={[1.3, 0.1, 1.9]} r={[0, 0, 0.5]} />
      <M m={m.thatch} p={[-4.05, 2.15, 4.4]} s={[1.3, 0.1, 1.9]} r={[0, 0, -0.5]} />
      <M m={m.thatch} p={[-4.6, 2.45, 4.4]} s={[2.5, 0.08, 1.9]} sh={false} />
      <M m={m.door} p={[-4.9, 0.6, 5.22]} s={[0.6, 1.2, 0.05]} sh={false} />
      <M m={m.woodD} p={[-4.1, 1.1, 5.22]} s={[0.5, 0.5, 0.05]} sh={false} />

      {/* ---- coconut palms: back corners, OUTSIDE the flooded plots ----
          (2026-12-08: moved from (-5.8, 2.2) / (5.6, 2.2), where they stood in the middle of a plot) */}
      {[[-9.3, -2.5], [9.3, -2.5]].map(([x, z], i) => (
        <group key={i} position={[x, 0, z]}>
          <M m={m.earth} g={sph} p={[0, -0.05, 0]} s={[0.9, 0.25, 0.9]} sh={false} />
          <M m={m.trunk} g={cyl} p={[0, 1.6, 0]} s={[0.14, 3.2, 0.14]} r={[0, 0, 0.06]} />
          {[0, 1, 2, 3, 4, 5].map((k) => (
            <M key={k} m={m.leaf} g={cone} p={[Math.cos(k * 1.05) * 0.9, 3.2, Math.sin(k * 1.05) * 0.9]} s={[0.5, 1.1, 0.12]} r={[Math.sin(k * 1.05) * 0.9, 0, -Math.cos(k * 1.05) * 0.9]} sh={false} />
          ))}
        </group>
      ))}

      {/* ---- distant trees: tree line at the BACK EDGE (z -4.5, behind the back bund),
          NOT in the middle of the field — real sawah has trees at the edge, never in a flooded plot.
          (2026-12-08: moved from z 0.6, where they read as trees growing in the middle of the sawah.) */}
      {[-7, -3.5, 0, 3.5, 7].map((x, i) => (
        <group key={i} position={[x, 0, -4.5]}>
          <M m={m.earth} g={sph} p={[0, -0.05, 0]} s={[0.7, 0.2, 0.7]} sh={false} />
          <M m={m.trunk} g={cyl} p={[0, 0.6, 0]} s={[0.12, 1.2, 0.12]} />
          <M m={i % 2 ? m.foliage2 : m.foliage} g={sph} p={[0, 1.9, 0]} s={[1.0, 0.9, 1.0]} sh={false} />
        </group>
      ))}

      {/* ---- scarecrow (east side) ---- */}
      <group position={[3.8, 0, 3.2]}>
        <M m={m.earth} g={sph} p={[0, -0.05, 0]} s={[0.6, 0.18, 0.6]} sh={false} />
        <M m={m.woodD} g={cyl} p={[0, 0.95, 0]} s={[0.05, 1.9, 0.05]} />
        <M m={m.woodD} g={cyl} p={[0, 1.4, 0]} s={[0.04, 1.2, 0.04]} r={[0, 0, Math.PI / 2]} />
        <M m={m.shirt} p={[0, 1.25, 0]} s={[0.7, 0.6, 0.08]} />
        <M m={m.thatch} g={cone} p={[0, 1.85, 0]} s={[0.8, 0.35, 0.8]} sh={false} />
      </group>

      {/* ---- water gate (irrigation sluice, east side) ---- */}
      <group position={[6.3, 0, 3.0]}>
        <M m={m.earth} g={sph} p={[0, -0.05, 0]} s={[0.8, 0.2, 0.8]} sh={false} />
        <M m={m.woodD} g={cyl} p={[-0.3, 0.65, 0]} s={[0.08, 1.3, 0.08]} />
        <M m={m.woodD} g={cyl} p={[0.3, 0.65, 0]} s={[0.08, 1.3, 0.08]} />
        <M m={m.wood} p={[0, 0.9, 0]} s={[0.8, 0.5, 0.08]} />
      </group>

      {/* ---- banana tree: west edge by the path, OUTSIDE the plots ----
          (2026-12-08: moved from (-6.3, 6.0), which was inside the west plot) */}
      <group position={[-9.3, 0, 7.0]}>
        <M m={m.earth} g={sph} p={[0, -0.05, 0]} s={[0.8, 0.2, 0.8]} sh={false} />
        <M m={m.trunk} g={cyl} p={[0, 0.9, 0]} s={[0.16, 1.8, 0.16]} />
        {[0, 1, 2, 3, 4].map((k) => (
          <M key={k} m={m.leaf} g={cone} p={[Math.cos(k * 1.26) * 0.8, 1.95, Math.sin(k * 1.26) * 0.8]} s={[0.55, 1.5, 0.1]} r={[Math.sin(k * 1.26) * 1.0, 0, -Math.cos(k * 1.26) * 1.0]} sh={false} />
        ))}
      </group>

      {/* ---- fish basket: REMOVED 2026-12-08 — it loomed as a giant orange blob in every close
          front/left shot (f140, f280, f550, f1660): a 0.56-wide basket 2.5 units from the camera
          fills half the frame. No shot needs it (the tray + mound carry the harvest dressing);
          moving it just moved the blob to another shot's foreground, so it is gone. ---- */}

      {/* ---- seedling tray on the path (Pak RT's seedlings) ---- */}
      <group position={[1.7, 0, 7.5]}>
        <M m={m.woodD} p={[0, 0.04, 0]} s={[0.5, 0.08, 0.35]} sh={false} />
        {[[-0.15, -0.08], [0, -0.08], [0.15, -0.08], [-0.08, 0.08], [0.08, 0.08]].map(([x, z], i) => (
          <group key={i} position={[x, 0.08, z]}>
            <M m={m.riceY} g={cone} p={[0, 0.09, 0]} s={[0.3, 0.18, 0.1]} r={[0, 0, 0.1]} sh={false} />
            <M m={m.riceY2} g={cone} p={[0.03, 0.08, 0.01]} s={[0.3, 0.16, 0.1]} r={[0.05, 0, -0.12]} sh={false} />
          </group>
        ))}
      </group>

      {/* ---- mud mound in the plot (planting spot, where Pak RT plants) ---- */}
      <group position={[2.2, 0, 6.9]}>
        <M m={m.mud} g={sph} p={[0, -0.02, 0]} s={[0.55, 0.22, 0.55]} sh={false} />
        {[[-0.15, 0.1], [0.1, -0.12], [0.18, 0.12]].map(([x, z], i) => (
          <group key={i} position={[x, 0.08, z]}>
            <M m={m.riceY} g={cone} p={[0, 0.12, 0]} s={[0.3, 0.25, 0.1]} r={[0, 0, 0.1]} sh={false} />
            <M m={m.riceY2} g={cone} p={[0.03, 0.11, 0.01]} s={[0.3, 0.22, 0.1]} r={[0.05, 0, -0.12]} sh={false} />
          </group>
        ))}
      </group>
    </group>
  );
};

export {useMats, Set};
export type {Mats};
