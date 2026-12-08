// ENGINE kit "hutan": dry barren savanna land in Burkina Faso that becomes a forest —
// Otong's zaï-pit field. Built for video 05_bikinhutan. This is NOT the grocery store,
// NOT the sawah, NOT the shed backyard: no shelves, no shop sign, no street, no cars,
// no water, no rice. Low-poly 3D with flat toon materials, procedural canvas textures
// and dark ink outlines (same visual language as the other kits). Layout: characters
// stand on the dry ground path at z ~7.4, y = 0; zaï pits sit in the field behind them
// (z 2..6) and in front toward the camera (z 8.2..12). The set changes with the story:
//   barren (hook..ejek) — cracked dry earth, empty zaï pits, dry bushes, dead trees
//   sprouts (coba)      — green sprouts rising from the pits
//   burnt (bakar)       — blackened patch, charred stumps, small flames, smoke
//   forest (panen, akhir) — dense young forest, many trees, grass tufts
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {drawWood, drawSkyBack} from '../../look/draw';
import {shotAt, type V3} from '../../core/clock';

// ---------- materials ----------
const toon = lookToon;
const useMats = () => useMemo(() => {
  const wd = (c: string, o: any = {}, rx = 1, ry = 1) => { const t = drawWood(c, o); t.repeat.set(rx, ry); return toon({map: t}); };
  const mats = {
    // dry cracked earth: pale tan, darker patches
    earth: toon({color: '#b98a56'}),
    earthD: toon({color: '#a1763f'}),
    earthL: toon({color: '#c99a63'}),
    crack: toon({color: '#7a5a34'}),
    // zaï pits: dark fertile holes with a lighter dug rim
    pit: toon({color: '#4a2f1c'}),
    pitRim: toon({color: '#8a6a42'}),
    // sprouts / young plants: two greens
    sprout: toon({color: '#5a9a3a'}),
    sproutL: toon({color: '#7aba4a'}),
    sproutD: toon({color: '#4a7a2e'}),
    // dry bushes: straw brown
    bush: toon({color: '#a8843c'}),
    bushD: toon({color: '#8a6a2e'}),
    // dead trees: grey-brown bare trunks
    deadWood: wd('#7a6a58', {planks: 3, seed: 3}),
    deadWoodD: toon({color: '#5e5142'}),
    // living trees
    foliage: toon({color: '#3a7a2e'}),
    foliage2: toon({color: '#4a8a3a'}),
    foliage3: toon({color: '#2e6a26'}),
    trunk: toon({color: '#6b4a2a'}),
    trunkD: toon({color: '#54371f'}),
    // burnt: charred black, ash grey
    char: toon({color: '#221a14'}),
    charD: toon({color: '#171210'}),
    ash: toon({color: '#6e6a64'}),
    smoke: new THREE.MeshBasicMaterial({color: '#9a9a9a', transparent: true, opacity: 0.35, depthWrite: false}),
    // flames: orange / yellow / red
    flame: new THREE.MeshBasicMaterial({color: '#ff7a1a'}),
    flameY: new THREE.MeshBasicMaterial({color: '#ffc21a'}),
    flameR: new THREE.MeshBasicMaterial({color: '#d8381a'}),
    // hoe + basket props
    wood: wd('#a87a48', {planks: 4, seed: 1}),
    woodD: wd('#6e4a2a', {planks: 3, seed: 2}),
    iron: toon({color: '#5a5e66'}),
    burlap: toon({color: '#d6b98a'}),
    // manure in the basket: dark brown lumps
    manure: toon({color: '#4a3520'}),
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

// ---------- fixed layout data ----------
// zaï pit grid: rows behind the characters (z 2.6..6.0) and in front (z 8.2..11.6)
const PIT_ROWS = [2.6, 3.5, 4.4, 5.3, 8.4, 9.4, 10.4, 11.4];
const PIT_XS: number[] = []; for (let x = -5.4; x <= 5.4; x += 0.9) PIT_XS.push(Math.round(x * 100) / 100);
// dry cracks: fixed thin dark strips on the ground
const CRACKS: {x: number; z: number; ry: number; l: number}[] = [
  {x: -3.2, z: 4.2, ry: 0.5, l: 1.6}, {x: -1.1, z: 5.6, ry: -0.4, l: 1.2}, {x: 1.4, z: 3.4, ry: 0.9, l: 1.8},
  {x: 3.1, z: 5.1, ry: 0.2, l: 1.4}, {x: -4.4, z: 8.8, ry: -0.7, l: 1.5}, {x: 0.6, z: 9.6, ry: 0.4, l: 1.3},
  {x: 2.6, z: 10.8, ry: -0.3, l: 1.6}, {x: -2.2, z: 11.2, ry: 0.8, l: 1.2}, {x: 4.4, z: 8.6, ry: 0.1, l: 1.1},
  {x: -0.4, z: 6.6, ry: 0.6, l: 1.0}, {x: -5.0, z: 3.2, ry: -0.2, l: 1.3}, {x: 4.8, z: 4.6, ry: -0.6, l: 1.4},
];
// dry bushes (barren stage)
const BUSHES: {x: number; z: number; s: number}[] = [
  {x: -4.8, z: 3.4, s: 1}, {x: -2.6, z: 6.2, s: 0.8}, {x: 3.4, z: 6.4, s: 0.9}, {x: 5.0, z: 3.0, s: 1.1},
  {x: -5.2, z: 10.4, s: 0.9}, {x: 4.6, z: 11.2, s: 1}, {x: 1.8, z: 2.4, s: 0.7}, {x: -1.6, z: 2.2, s: 0.8},
];
// dead trees (barren stage): bare trunks with bare branches at the back
const DEAD: {x: number; z: number; h: number; lean: number}[] = [
  {x: -4.2, z: 1.4, h: 2.6, lean: 0.06}, {x: -1.8, z: 0.8, h: 3.0, lean: -0.05},
  {x: 2.2, z: 1.0, h: 2.8, lean: 0.04}, {x: 4.6, z: 1.6, h: 2.4, lean: -0.07},
];
// forest trees (forest stage): positions + sizes, dense at the back, sparser toward the path
const TREES: {x: number; z: number; h: number; c: number}[] = [
  {x: -5.4, z: 1.2, h: 3.4, c: 0}, {x: -4.0, z: 2.0, h: 2.8, c: 1}, {x: -2.6, z: 1.0, h: 3.8, c: 2},
  {x: -1.2, z: 2.2, h: 3.0, c: 1}, {x: 0.2, z: 0.9, h: 3.6, c: 0}, {x: 1.6, z: 2.0, h: 2.6, c: 2},
  {x: 3.0, z: 1.1, h: 3.4, c: 1}, {x: 4.4, z: 2.2, h: 2.9, c: 0}, {x: 5.5, z: 1.3, h: 3.2, c: 2},
  {x: -4.8, z: 3.6, h: 2.4, c: 1}, {x: -3.2, z: 4.4, h: 2.7, c: 2}, {x: -0.6, z: 4.0, h: 2.2, c: 0},
  {x: 2.4, z: 4.2, h: 2.5, c: 1}, {x: 4.8, z: 4.0, h: 2.3, c: 2}, {x: -5.6, z: 5.4, h: 2.0, c: 0},
  {x: 5.8, z: 5.2, h: 2.1, c: 1}, {x: -2.0, z: 5.6, h: 1.9, c: 2}, {x: 0.8, z: 5.4, h: 2.0, c: 0},
  {x: 3.6, z: 5.8, h: 1.8, c: 1},
];
// charred stumps (burnt stage)
const STUMPS: {x: number; z: number; h: number}[] = [
  {x: -3.4, z: 3.2, h: 0.9}, {x: -1.0, z: 2.6, h: 1.1}, {x: 1.4, z: 3.4, h: 0.8},
  {x: 3.6, z: 2.8, h: 1.0}, {x: -4.6, z: 5.0, h: 0.7}, {x: 2.8, z: 5.2, h: 0.9},
  {x: 0.2, z: 4.6, h: 0.7}, {x: 5.0, z: 4.6, h: 0.8},
];
// flame spots (burnt stage): small fires still burning
const FLAMES: {x: number; z: number; s: number; o: number}[] = [
  {x: -2.2, z: 3.8, s: 1, o: 0}, {x: 0.8, z: 2.8, s: 0.8, o: 2}, {x: 2.6, z: 4.4, s: 1.1, o: 4},
  {x: -4.2, z: 4.4, s: 0.9, o: 1}, {x: 4.2, z: 3.4, s: 0.8, o: 3},
];

// ---------- the set ----------
const Set: React.FC<{m: Mats; f: number}> = ({m, f}) => {
  const shot = shotAt(f).name;
  const stage = shot === 'bakar' ? 'burnt' : (shot === 'panen' || shot === 'akhir') ? 'forest' : (shot === 'coba' ? 'sprouts' : 'barren');
  const fol = (c: number) => (c === 0 ? m.foliage : c === 1 ? m.foliage2 : m.foliage3);
  return (
    <group>
      {/* ---- sky backdrop + dry ground ---- */}
      <M m={m.sky} g={plane} p={[0, 6, -2]} s={[44, 14, 1]} sh={false} rc={false} />
      {/* dry earth: one big plane; the path the characters stand on is the same ground (y = 0) */}
      <M m={stage === 'burnt' ? m.earthD : m.earth} g={plane} p={[0, 0, 7]} s={[32, 26, 1]} r={[-Math.PI / 2, 0, 0]} sh={false} />
      {/* darker dry patches for depth */}
      <M m={m.earthD} g={plane} p={[-3.5, 0.002, 4.0]} s={[7, 3.2, 1]} r={[-Math.PI / 2, 0, 0]} sh={false} />
      <M m={m.earthL} g={plane} p={[3.2, 0.002, 9.6]} s={[6, 3.0, 1]} r={[-Math.PI / 2, 0, 0]} sh={false} />
      <M m={m.earthD} g={plane} p={[0, 0.002, 7.3]} s={[13, 1.6, 1]} r={[-Math.PI / 2, 0, 0]} sh={false} />

      {/* ---- cracks in the dry earth (barren + sprouts stages) ---- */}
      {stage !== 'forest' && CRACKS.map((c, i) => (
        <M key={'c' + i} m={stage === 'burnt' ? m.char : m.crack} g={box} p={[c.x, 0.012, c.z]} s={[c.l, 0.02, 0.07]} r={[0, c.ry, 0]} sh={false} />
      ))}

      {/* ---- zaï pits: dark holes with dug rims (all stages; burnt pits stay as ash holes) ---- */}
      {PIT_ROWS.map((z) => PIT_XS.map((x, i) => {
        const sprout = stage === 'sprouts' || stage === 'forest';
        const mat = (i + Math.round(z * 2)) % 3 === 0 ? m.sproutL : ((i + Math.round(z * 2)) % 3 === 1 ? m.sprout : m.sproutD);
        return (
          <group key={`${z}-${x}`} position={[x, 0, z]}>
            <M m={m.pitRim} g={cyl} p={[0, 0.015, 0]} s={[0.22, 0.03, 0.22]} sh={false} />
            <M m={stage === 'burnt' ? m.char : m.pit} g={cyl} p={[0, 0.02, 0]} s={[0.16, 0.03, 0.16]} sh={false} />
            {sprout && (i % 2 === 0) && (
              <group>
                <M m={mat} g={cone} p={[0, 0.16, 0]} s={[1.0, 0.3, 1.0]} sh={false} />
                <M m={mat} g={cone} p={[-0.06, 0.13, 0.03]} s={[0.8, 0.24, 0.8]} r={[0.12, 0, 0.15]} sh={false} />
                <M m={mat} g={cone} p={[0.06, 0.13, -0.03]} s={[0.8, 0.24, 0.8]} r={[-0.12, 0, -0.15]} sh={false} />
              </group>
            )}
          </group>
        );
      }))}

      {/* ---- dry bushes (barren + sprouts only) ---- */}
      {(stage === 'barren' || stage === 'sprouts') && BUSHES.map((b, i) => (
        <group key={'b' + i} position={[b.x, 0, b.z]}>
          <M m={i % 2 ? m.bushD : m.bush} g={cone} p={[0, 0.2 * b.s, 0]} s={[1.6 * b.s, 0.42 * b.s, 1.6 * b.s]} sh={false} />
          <M m={i % 2 ? m.bush : m.bushD} g={cone} p={[0.12 * b.s, 0.16 * b.s, 0.05]} s={[1.2 * b.s, 0.34 * b.s, 1.2 * b.s]} r={[0.1, 0, -0.12]} sh={false} />
        </group>
      ))}

      {/* ---- dead trees (barren + sprouts only) ---- */}
      {(stage === 'barren' || stage === 'sprouts') && DEAD.map((d, i) => (
        <group key={'d' + i} position={[d.x, 0, d.z]} rotation={[0, 0, d.lean]}>
          <M m={m.deadWood} g={cyl} p={[0, d.h / 2, 0]} s={[0.11, d.h, 0.11]} />
          <M m={m.deadWoodD} g={cyl} p={[0.3, d.h * 0.82, 0]} s={[0.05, d.h * 0.45, 0.05]} r={[0, 0, -0.7]} sh={false} />
          <M m={m.deadWoodD} g={cyl} p={[-0.28, d.h * 0.88, 0]} s={[0.05, d.h * 0.4, 0.05]} r={[0, 0, 0.65]} sh={false} />
          <M m={m.deadWoodD} g={cyl} p={[0.05, d.h * 0.95, 0.1]} s={[0.04, d.h * 0.3, 0.04]} r={[0.5, 0, -0.2]} sh={false} />
        </group>
      ))}

      {/* ---- burnt stage: blackened patch, charred stumps, flames, smoke ---- */}
      {stage === 'burnt' && (<>
        <M m={m.char} g={plane} p={[0, 0.004, 3.6]} s={[12, 4.6, 1]} r={[-Math.PI / 2, 0, 0]} sh={false} />
        <M m={m.ash} g={plane} p={[-2.5, 0.006, 4.4]} s={[3.5, 1.8, 1]} r={[-Math.PI / 2, 0, 0]} sh={false} />
        {STUMPS.map((s, i) => (
          <group key={'s' + i} position={[s.x, 0, s.z]}>
            <M m={m.char} g={cyl} p={[0, s.h / 2, 0]} s={[0.16, s.h, 0.16]} />
            <M m={m.charD} g={cyl} p={[0, s.h + 0.01, 0]} s={[0.17, 0.03, 0.17]} sh={false} />
          </group>
        ))}
        {FLAMES.map((fl, i) => {
          const flick = 1 + 0.15 * Math.sin(f * 0.35 + fl.o);
          return (
            <group key={'f' + i} position={[fl.x, 0, fl.z]}>
              <M m={m.flameR} g={cone} p={[0, 0.22 * fl.s * flick, 0]} s={[1.6 * fl.s, 0.45 * fl.s * flick, 1.6 * fl.s]} sh={false} />
              <M m={m.flame} g={cone} p={[0, 0.16 * fl.s * flick, 0]} s={[1.1 * fl.s, 0.32 * fl.s * flick, 1.1 * fl.s]} sh={false} />
              <M m={m.flameY} g={cone} p={[0, 0.1 * fl.s * flick, 0]} s={[0.6 * fl.s, 0.2 * fl.s * flick, 0.6 * fl.s]} sh={false} />
              <M m={m.smoke} g={cone} p={[0.1 + Math.sin(f * 0.05 + fl.o) * 0.1, 1.1, 0]} s={[0.5, 1.6, 0.5]} r={[0.1, 0, 0.12]} sh={false} />
            </group>
          );
        })}
      </>)}

      {/* ---- forest stage: dense young trees + grass tufts ---- */}
      {stage === 'forest' && (<>
        {TREES.map((t, i) => (
          <group key={'t' + i} position={[t.x, 0, t.z]}>
            <M m={i % 2 ? m.trunkD : m.trunk} g={cyl} p={[0, t.h * 0.42, 0]} s={[0.13, t.h * 0.85, 0.13]} />
            <M m={fol(t.c)} g={sph} p={[0, t.h * 0.95, 0]} s={[0.75, 0.65, 0.75]} />
            <M m={fol((t.c + 1) % 3)} g={sph} p={[0.35, t.h * 0.8, 0.15]} s={[0.5, 0.42, 0.5]} sh={false} />
            <M m={fol((t.c + 2) % 3)} g={sph} p={[-0.32, t.h * 0.82, -0.1]} s={[0.45, 0.4, 0.45]} sh={false} />
          </group>
        ))}
        {/* grass tufts between the front pits */}
        {[-4.2, -2.8, -0.9, 1.1, 2.9, 4.4].map((x, i) => (
          <group key={'g' + i} position={[x, 0, 8.6 + (i % 2) * 1.8]}>
            <M m={i % 2 ? m.sproutL : m.sprout} g={cone} p={[0, 0.14, 0]} s={[1.0, 0.28, 1.0]} sh={false} />
            <M m={i % 2 ? m.sprout : m.sproutD} g={cone} p={[-0.07, 0.11, 0.03]} s={[0.8, 0.22, 0.8]} r={[0.12, 0, 0.15]} sh={false} />
          </group>
        ))}
      </>)}

      {/* ---- hoe stuck in the ground at the side of the path (kept clear of the
           camera-to-face line: a hoe in front of Otong occludes his face per the OCCL gate) ---- */}
      {(stage === 'barren' || stage === 'sprouts') && (
        <group position={[1.5, 0, 7.9]} rotation={[0, 0, -0.28]}>
          <M m={m.wood} g={cyl} p={[0, 0.55, 0]} s={[0.035, 1.1, 0.035]} />
          <M m={m.iron} g={box} p={[0.1, 0.06, 0]} s={[0.22, 0.16, 0.04]} r={[0, 0, 0.5]} />
        </group>
      )}

      {/* ---- basket of manure (pupuk kandang) by the path ---- */}
      <group position={[-1.7, 0, 8.0]}>
        <M m={m.burlap} g={cyl} p={[0, 0.16, 0]} s={[0.26, 0.32, 0.26]} />
        <M m={m.woodD} g={cyl} p={[0, 0.33, 0]} s={[0.27, 0.03, 0.27]} sh={false} />
        <M m={m.manure} g={sph} p={[-0.08, 0.36, 0]} s={[0.12, 0.05, 0.1]} sh={false} />
        <M m={m.manure} g={sph} p={[0.09, 0.36, 0.02]} s={[0.1, 0.05, 0.09]} sh={false} />
      </group>
    </group>
  );
};

export {useMats, Set};
export type {Mats};
