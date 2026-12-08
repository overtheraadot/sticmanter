// ENGINE kit "bukit": a dry hillside (Karnataka feel) — Otong digs suranga
// tunnels into the hill looking for water. Built for video 06_galiair. This is NOT
// the grocery store, NOT the sawah, NOT the shed: no shelves, no shop sign, no street,
// no cars, no paddy water, no shed. Low-poly 3D with flat toon materials, procedural
// canvas textures and dark ink outlines (same visual language as the other kits).
// Layout: characters stand on the dirt path at z ~7.4, y = 0; the dry hill rises
// behind them as three stacked terraces (stepped hillside, faces at z 5.5 / 4.0 / 2.5)
// so the slope reads as a hill even in a tight full shot. Five dark tunnel mouths
// are cut into the terrace faces and appear progressively by shot (gali: mouths 1-4
// appear one by one as he digs; ketawa onwards: mouth 5 + water springing out;
// kebun/akhir: + 3 water tanks + green garden).
// Water, tanks and garden are NOT shown in the early shots — the hill starts dry.
import React from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {drawWood, drawSkyBack} from '../../look/draw';
import {shotAt} from '../../core/clock';
import type {V3} from '../../core/clock';

// ---------- materials ----------
const toon = lookToon;
const useMats = () => React.useMemo(() => {
  const wd = (c: string, o: any = {}, rx = 1, ry = 1) => { const t = drawWood(c, o); t.repeat.set(rx, ry); return toon({map: t}); };
  const mats = {
    // dry hill + ground: sun-baked tan / brown earth
    earth: toon({color: '#b98d5a'}),
    earthD: toon({color: '#9a744a'}),
    earthL: toon({color: '#cba06a'}),
    hill: toon({color: '#a87c4e'}),
    hillD: toon({color: '#8a653c'}),
    path: toon({color: '#8a6a48'}),
    pathD: toon({color: '#77573a'}),
    // tunnel mouths: near-black dark holes + stone rim
    dark: new THREE.MeshBasicMaterial({color: '#17100a'}),
    rock: toon({color: '#7a6a58'}),
    rockD: toon({color: '#5e5145'}),
    // water: spring blue
    water: toon({color: '#4fa8c8'}),
    waterL: toon({color: '#7ec4e0'}),
    foam: toon({color: '#e8f4f8'}),
    // tanks: grey-blue metal
    tank: toon({color: '#8a9aa8'}),
    tankD: toon({color: '#6a7a88'}),
    tankTop: toon({color: '#5a6a78'}),
    // garden: greens (only after the water comes)
    leaf: toon({color: '#3a7a2e'}),
    leaf2: toon({color: '#4a8a3a'}),
    leafL: toon({color: '#6aba4a'}),
    trunk: toon({color: '#6b4a2a'}),
    palmLeaf: toon({color: '#4a9a3a'}),
    // dry grass + dry trees
    dryGrass: toon({color: '#c8a860'}),
    dryGrassD: toon({color: '#a88848'}),
    wood: wd('#a87a48', {planks: 4, seed: 1}),
    woodD: wd('#6e4a2a', {planks: 3, seed: 2}),
    iron: toon({color: '#3a3a42'}),
    sky: new THREE.MeshBasicMaterial({map: drawSkyBack(), fog: false}),
    blob: new THREE.MeshBasicMaterial({color: '#000', transparent: true, opacity: 0.25, depthWrite: false}),
  };
  return mats;
}, []);
type Mats = ReturnType<typeof useMats>;

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1), sph = new THREE.SphereGeometry(1, 10, 8), cone = new THREE.CylinderGeometry(0.02, 0.09, 1, 6);

// ---------- mesh helpers (same pattern as the sawah kit) ----------
const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;

// Tunnel mouths cut into the terrace faces: (x, y, z) on the face, 5th highest.
// low face z=5.5 (y 0..1.2), mid face z=4.0 (y 1.2..2.2), top face z=2.5 (y 2.2..3.2).
const MOUTHS: {x: number; y: number; z: number; s: number}[] = [
  {x: -4.2, y: 0.6, z: 5.56, s: 1.0},
  {x: 2.6, y: 0.6, z: 5.56, s: 1.0},
  {x: -2.0, y: 1.7, z: 4.06, s: 1.05},
  {x: 2.4, y: 1.7, z: 4.06, s: 1.05},
  {x: 0.9, y: 2.7, z: 2.56, s: 1.15},   // the fifth — highest up the hill, where the water springs out
];

// Water stream: droplets cascading down the terrace faces from mouth 5 to the pool.
const STREAM: {x: number; y: number; z: number; s: number}[] = [
  {x: 0.9, y: 2.45, z: 2.7, s: 0.16},
  {x: 0.9, y: 2.1, z: 3.9, s: 0.15},
  {x: 0.9, y: 1.9, z: 4.15, s: 0.14},
  {x: 0.9, y: 1.35, z: 4.25, s: 0.13},
  {x: 0.9, y: 1.25, z: 4.9, s: 0.13},
  {x: 0.9, y: 1.25, z: 5.3, s: 0.12},
  {x: 0.9, y: 0.7, z: 5.65, s: 0.12},
  {x: 0.9, y: 0.3, z: 5.9, s: 0.11},
];

// ---------- the set ----------
const Set: React.FC<{m: Mats; f: number}> = ({m, f}) => {
  const shot = shotAt(f).name, lf = shotAt(f).lf;
  // progressive digging: in 'gali' a new mouth appears every ~60 local frames (4 failed digs);
  // before that the hill is untouched; from 'ketawa' all five are open and the water flows.
  const nMouths = shot === 'gali' ? Math.min(4, 1 + Math.floor(lf / 60)) : (['ketawa', 'kebun', 'akhir'].includes(shot) ? 5 : 0);
  const showWater = ['ketawa', 'kebun', 'akhir'].includes(shot);
  const showGarden = ['kebun', 'akhir'].includes(shot);
  // dry grass tufts on the ground: keep off the centre path (characters walk x -2..-0.6 at z ~7.4)
  const tufts: {x: number; z: number; s: number}[] = [];
  for (let i = 0; i < 26; i++) {
    const x = -6.2 + ((i * 37) % 13) * 1.0, z = 5.6 + ((i * 53) % 11) * 0.55;
    if (Math.abs(x) < 2.8 && z > 6.4 && z < 8.6) continue;
    tufts.push({x, z, s: 0.7 + ((i * 7) % 5) * 0.12});
  }
  // dry grass tufts on the terrace tops, peeking above each ledge
  const terraceTufts: {x: number; y: number; z: number}[] = [
    {x: -6, y: 1.2, z: 5.2}, {x: -3.5, y: 1.2, z: 5.2}, {x: 1.5, y: 1.2, z: 5.2}, {x: 4.5, y: 1.2, z: 5.2},
    {x: -5, y: 2.2, z: 3.7}, {x: 0.5, y: 2.2, z: 3.7}, {x: 5.5, y: 2.2, z: 3.7},
    {x: -3, y: 3.2, z: 2.2}, {x: 3.8, y: 3.2, z: 2.2},
  ];
  return (
    <group>
      {/* ---- sky backdrop + dry ground ---- */}
      <M m={m.sky} g={plane} p={[0, 6, -2]} s={[44, 14, 1]} sh={false} rc={false} />
      <M m={m.earth} g={plane} p={[0, -0.02, 7]} s={[32, 26, 1]} r={[-Math.PI / 2, 0, 0]} sh={false} />
      <M m={m.earthD} g={plane} p={[0, -0.015, 3.0]} s={[13, 1.2, 1]} r={[-Math.PI / 2, 0, 0]} sh={false} />

      {/* ---- the dry hill: three stacked terraces (stepped hillside) ---- */}
      <M m={m.earth} p={[0, 0.6, 2.25]} s={[18, 1.2, 6.5]} />
      <M m={m.hill} p={[0, 1.7, 1.5]} s={[18, 1.0, 5.0]} />
      <M m={m.hillD} p={[0, 2.7, 0.75]} s={[18, 1.0, 3.5]} />
      {/* darker strata stripes on each face, so the layers read */}
      <M m={m.earthD} p={[0, 0.55, 5.52]} s={[18, 0.12, 0.06]} sh={false} />
      <M m={m.hillD} p={[0, 1.65, 4.02]} s={[18, 0.12, 0.06]} sh={false} />
      <M m={m.earthD} p={[0, 2.65, 2.52]} s={[18, 0.12, 0.06]} sh={false} />
      {/* hill crest silhouette */}
      <M m={m.hillD} g={sph} p={[-5.5, 3.2, 0.5]} s={[3.2, 1.2, 2.0]} sh={false} />
      <M m={m.hill} g={sph} p={[5.2, 3.2, 0.2]} s={[3.6, 1.3, 2.2]} sh={false} />

      {/* ---- dirt path the characters stand on (top at y = 0) ---- */}
      <M m={m.path} g={plane} p={[0, 0, 7.3]} s={[13, 1.6, 1]} r={[-Math.PI / 2, 0, 0]} sh={false} />
      <M m={m.pathD} g={plane} p={[0, 0.005, 6.55]} s={[13, 0.1, 1]} r={[-Math.PI / 2, 0, 0]} sh={false} />
      <M m={m.pathD} g={plane} p={[0, 0.005, 8.05]} s={[13, 0.1, 1]} r={[-Math.PI / 2, 0, 0]} sh={false} />

      {/* ---- tunnel mouths (suranga) in the terrace faces ---- */}
      {MOUTHS.slice(0, nMouths).map((mo, i) => (
        <group key={i} position={[mo.x, mo.y, mo.z]}>
          {/* stone rim */}
          <M m={m.rock} g={sph} p={[0, 0, -0.04]} s={[0.62 * mo.s, 0.48 * mo.s, 0.12]} sh={false} />
          {/* dark hole */}
          <M m={m.dark} g={sph} p={[0, 0, 0.06]} s={[0.5 * mo.s, 0.38 * mo.s, 0.1]} sh={false} rc={false} />
          {/* loose rocks at the mouth */}
          <M m={m.rockD} g={sph} p={[-0.55 * mo.s, -0.32 * mo.s, 0.1]} s={[0.16, 0.12, 0.12]} sh={false} />
          <M m={m.rockD} g={sph} p={[0.5 * mo.s, -0.36 * mo.s, 0.12]} s={[0.14, 0.1, 0.1]} sh={false} />
        </group>
      ))}

      {/* ---- rocks stuck on the terrace faces ---- */}
      {[[-5.5, 0.9, 5.56], [4.8, 0.8, 5.56], [-3.6, 1.9, 4.06], [5.0, 1.8, 4.06], [-2.5, 2.8, 2.56]].map(([x, y, z], i) => (
        <M key={i} m={i % 2 ? m.rock : m.rockD} g={sph} p={[x, y, z]} s={[0.22, 0.16, 0.08]} sh={false} />
      ))}

      {/* ---- water springing out of the fifth tunnel (ketawa onwards) ---- */}
      {showWater && (<>
        {STREAM.map((d, i) => (
          <M key={i} m={i % 2 ? m.waterL : m.water} g={sph} p={[d.x, d.y, d.z]} s={[d.s, d.s, d.s]} sh={false} />
        ))}
        {/* pool at the base of the hill */}
        <M m={m.water} g={sph} p={[0.9, 0.03, 6.3]} s={[1.15, 0.1, 0.75]} sh={false} />
        <M m={m.waterL} g={sph} p={[0.9, 0.05, 6.3]} s={[0.8, 0.08, 0.5]} sh={false} />
        {/* splash flecks */}
        <M m={m.foam} g={sph} p={[0.6, 0.14, 6.0]} s={[0.12, 0.08, 0.12]} sh={false} />
        <M m={m.foam} g={sph} p={[1.25, 0.12, 6.5]} s={[0.1, 0.07, 0.1]} sh={false} />
      </>)}

      {/* ---- 3 water tanks + green garden (kebun onwards: the hill turns lush) ---- */}
      {showGarden && (<>
        {[3.6, 4.6, 5.5].map((x, i) => (
          <group key={i} position={[x, 0, 6.0]}>
            <M m={m.tank} g={cyl} p={[0, 0.55, 0]} s={[0.55, 1.1, 0.55]} />
            <M m={m.tankTop} g={cyl} p={[0, 1.12, 0]} s={[0.57, 0.08, 0.57]} sh={false} />
            <M m={m.tankD} g={cyl} p={[0, 0.3, 0]} s={[0.56, 0.06, 0.56]} sh={false} />
          </group>
        ))}
        {/* garden bushes along the hill base */}
        {[-5.2, -3.4, -1.6, 1.8, 3.0].map((x, i) => (
          <group key={i} position={[x, 0, 6.2]}>
            <M m={i % 2 ? m.leaf2 : m.leaf} g={sph} p={[0, 0.35, 0]} s={[0.55, 0.42, 0.55]} sh={false} />
            <M m={m.leafL} g={sph} p={[0.2, 0.55, 0.1]} s={[0.32, 0.26, 0.32]} sh={false} />
          </group>
        ))}
        {/* banana / coconut plants at the sides of the base */}
        {[[-6.4, 6.0], [6.4, 6.0]].map(([x, z], i) => (
          <group key={i} position={[x, 0, z]}>
            <M m={m.trunk} g={cyl} p={[0, 1.1, 0]} s={[0.12, 2.2, 0.12]} />
            {[0, 1, 2, 3, 4].map((k) => (
              <M key={k} m={m.palmLeaf} g={cone} p={[Math.cos(k * 1.26) * 0.8, 2.3, Math.sin(k * 1.26) * 0.8]} s={[0.5, 1.0, 0.12]} r={[Math.sin(k * 1.26) * 0.9, 0, -Math.cos(k * 1.26) * 0.9]} sh={false} />
            ))}
          </group>
        ))}
      </>)}

      {/* ---- dry grass tufts (the hill starts dry) ---- */}
      {!showGarden && (<>
        {tufts.map((t, i) => (
          <group key={'g' + i} position={[t.x, 0, t.z]}>
            <M m={i % 2 ? m.dryGrass : m.dryGrassD} g={cone} p={[0, 0.14 * t.s, 0]} s={[1.0 * t.s, 0.3 * t.s, 1.0 * t.s]} sh={false} />
            <M m={m.dryGrass} g={cone} p={[0.08, 0.12 * t.s, 0.04]} s={[0.8 * t.s, 0.26 * t.s, 0.8 * t.s]} r={[0.1, 0, 0.12]} sh={false} />
          </group>
        ))}
        {terraceTufts.map((t, i) => (
          <group key={'t' + i} position={[t.x, t.y, t.z]}>
            <M m={i % 2 ? m.dryGrass : m.dryGrassD} g={cone} p={[0, 0.14, 0]} s={[1.0, 0.3, 1.0]} sh={false} />
            <M m={m.dryGrass} g={cone} p={[0.08, 0.12, 0.04]} s={[0.8, 0.26, 0.8]} r={[0.1, 0, 0.12]} sh={false} />
          </group>
        ))}
      </>)}

      {/* ---- dry bare trees on the hilltop ---- */}
      {[[-4.0, 0.8], [4.5, 0.5]].map(([x, z], i) => (
        <group key={i} position={[x, 3.2, z]}>
          <M m={m.trunk} g={cyl} p={[0, 0.9, 0]} s={[0.11, 1.8, 0.11]} r={[0, 0, i === 0 ? 0.06 : -0.06]} />
          <M m={m.trunk} g={cyl} p={[0.3, 1.7, 0]} s={[0.05, 0.8, 0.05]} r={[0, 0, -0.7]} sh={false} />
          <M m={m.trunk} g={cyl} p={[-0.3, 1.65, 0]} s={[0.05, 0.7, 0.05]} r={[0, 0, 0.7]} sh={false} />
        </group>
      ))}

      {/* ---- scattered rocks at the hill base ---- */}
      {[[-5.6, 6.4], [-1.2, 6.6], [3.4, 6.5], [5.8, 6.3]].map(([x, z], i) => (
        <M key={i} m={i % 2 ? m.rock : m.rockD} g={sph} p={[x, 0.1, z]} s={[0.28, 0.18, 0.24]} sh={false} />
      ))}

      {/* ---- pickaxe leaning by the path (Otong's tool) ---- */}
      <group position={[1.6, 0, 7.9]}>
        <M m={m.wood} g={cyl} p={[0, 0.4, 0]} s={[0.05, 0.85, 0.05]} r={[0, 0, 0.5]} />
        <M m={m.iron} p={[-0.32, 0.78, 0]} s={[0.5, 0.09, 0.09]} r={[0, 0, 0.5]} />
      </group>
    </group>
  );
};

export {useMats, Set};
export type {Mats};
