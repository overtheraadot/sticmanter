// ENGINE kit "kolam": a village fish pond (kolam ikan) — Otong's pond where he sticks
// bamboo poles, plus Pak RT's own pond beside it (normal method, no bamboo) and the big
// shade tree under which Pak RT wrongly sticks his bamboo. Built for video 12_kolambambu.
// NOT the grocery store, NOT the sawah rice field, NOT the shed backyard: no shelves,
// no shop sign, no street, no cars, no shed, no rice rows. Low-poly 3D with flat toon
// materials, procedural canvas textures and dark ink outlines (same visual language).
// Layout: characters stand on the bund path at z ~7.4, y = 0. Otong's back pond
// (x -6.5..2.2, z 2.2..6.4) holds the bamboo cluster; Pak RT's back pond
// (x 2.2..6.5, z 2.2..6.4) sits under the big tree; the front pond (z 8.2..12) holds
// the fish. Water 4 cm below the path so feet stay on the floor (FLOOR gate).
// SHOT-AWARE (Si Bolang lesson: the picture must show exactly what the narration says):
// the set changes with the shot — empty pond at first, bamboo appears when Otong sticks
// it ('tancep'), green lumut + fish appear once stocked ('lumut' on), Pak RT's dry bamboo
// under the tree appears only when he copies ('niru' on), the weighing scale appears at
// harvest ('panen' on).
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {drawWood, drawSkyBack} from '../../look/draw';
import {shotAt} from '../../core/clock';
import type {V3} from '../../core/clock';

// ---------- materials ----------
const toon = lookToon;
const useMats = () => useMemo(() => {
  const wd = (c: string, o: any = {}, rx = 1, ry = 1) => { const t = drawWood(c, o); t.repeat.set(rx, ry); return toon({map: t}); };
  const mats = {
    // pond water: pale blue-green, slightly glossy flat toon
    water: toon({color: '#7ec4c8'}),
    waterD: toon({color: '#6ab0b8'}),
    // mud bunds (galengan) and path
    mud: toon({color: '#8a6a48'}),
    mudD: toon({color: '#77573a'}),
    mudWet: toon({color: '#6e5238'}),
    // bamboo poles: fresh green-yellow bamboo, dry brown bamboo (no sun, no lumut)
    bamboo: wd('#b8a04a', {planks: 4, vertical: true, seed: 5}, 2, 1),
    bambooD: wd('#8a7a3a', {planks: 4, vertical: true, seed: 9}, 2, 1),
    bambooDry: wd('#a08050', {planks: 4, vertical: true, seed: 3}, 2, 1),
    // lumut (algae): dark green tufts on the bamboo at the waterline
    lumut: toon({color: '#2e7a2e'}),
    lumutL: toon({color: '#4a9a3a'}),
    // hut (gubuk): bamboo walls, thatch roof
    hutBamboo: wd('#c79a5c', {planks: 4, vertical: true, seed: 5}, 2, 1),
    hutBambooD: wd('#a87a48', {planks: 4, vertical: true, seed: 9}, 2, 1),
    thatch: toon({color: '#c8a860'}),
    thatchD: toon({color: '#a88848'}),
    wood: wd('#a87a48', {planks: 4, seed: 1}),
    woodD: wd('#6e4a2a', {planks: 3, seed: 2}),
    // trees
    foliage: toon({color: '#3a7a2e'}),
    foliage2: toon({color: '#4a8a3a'}),
    foliageD: toon({color: '#2e5e24'}),
    trunk: toon({color: '#6b4a2a'}),
    palmLeaf: toon({color: '#4a9a3a'}),
    // fish: orange (ikan mas) and silver
    fishO: toon({color: '#e88030'}),
    fishS: toon({color: '#c8ccd0'}),
    // pelet sack + pellets
    burlap: toon({color: '#d6b98a'}),
    pelet: toon({color: '#8a6a3a'}),
    // weighing scale (timbangan): iron post + beam + baskets
    iron: toon({color: '#5a5a60'}),
    ironD: toon({color: '#3a3a40'}),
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

// Otong's bamboo cluster (fresh poles in his back pond)
const OTONG_POLES: {x: number; z: number; h: number; tilt: number}[] = [
  {x: -2.4, z: 3.2, h: 1.5, tilt: 0.06}, {x: -1.7, z: 4.4, h: 1.7, tilt: -0.05},
  {x: -1.0, z: 3.4, h: 1.4, tilt: 0.04}, {x: -0.3, z: 4.8, h: 1.6, tilt: -0.07},
  {x: 0.4, z: 3.6, h: 1.5, tilt: 0.05}, {x: -2.0, z: 5.4, h: 1.3, tilt: -0.04},
  {x: -0.7, z: 5.6, h: 1.6, tilt: 0.06}, {x: 1.0, z: 5.0, h: 1.4, tilt: -0.05},
];
// Pak RT's wrong bamboo: dry poles stuck under the big shade tree (no sun, no lumut)
const TREE_POLES: {x: number; z: number; h: number; tilt: number}[] = [
  {x: 4.1, z: 3.0, h: 1.3, tilt: 0.12}, {x: 4.7, z: 3.6, h: 1.2, tilt: -0.14},
  {x: 5.3, z: 3.1, h: 1.35, tilt: 0.1}, {x: 4.4, z: 2.6, h: 1.1, tilt: -0.09},
  {x: 5.0, z: 2.7, h: 1.25, tilt: 0.13},
];

// ---------- the set ----------
const Set: React.FC<{m: Mats; f: number}> = ({m, f}) => {
  const shot = shotAt(f).name;
  const showBamboo = ['tancep', 'lumut', 'panen', 'niru', 'jawab', 'akhir'].includes(shot);
  const showLumut = ['lumut', 'panen', 'niru', 'jawab', 'akhir'].includes(shot);
  const showFish = ['lumut', 'panen', 'niru', 'jawab', 'akhir'].includes(shot);
  const showTreeBamboo = ['niru', 'jawab', 'akhir'].includes(shot);
  const showScale = ['panen', 'niru', 'jawab', 'akhir'].includes(shot);
  // fish: front pond (visible to camera) + a few in Otong's back pond once stocked
  const fish: {x: number; z: number; o: number; s: number}[] = [
    {x: -2.4, z: 9.0, o: 0, s: 1}, {x: -1.2, z: 10.2, o: 2, s: 0.8}, {x: 0.4, z: 8.8, o: 4, s: 1.1},
    {x: 1.6, z: 9.8, o: 1, s: 0.9}, {x: 2.8, z: 11.0, o: 3, s: 1}, {x: -3.6, z: 10.6, o: 5, s: 0.85},
    {x: 3.8, z: 9.2, o: 2.5, s: 0.9}, {x: -0.6, z: 11.4, o: 0.5, s: 1},
    {x: -1.5, z: 4.0, o: 1.5, s: 0.9}, {x: 0.2, z: 5.2, o: 3.5, s: 0.8},
  ];
  return (
    <group>
      {/* ---- sky backdrop + water ---- */}
      <M m={m.sky} g={plane} p={[0, 6, -2]} s={[44, 14, 1]} sh={false} rc={false} />
      {/* pond water: one big plane 4 cm below the path */}
      <M m={m.water} g={plane} p={[0, -0.04, 7]} s={[32, 26, 1]} r={[-Math.PI / 2, 0, 0]} sh={false} />
      {/* darker water strips between plots for depth */}
      <M m={m.waterD} g={plane} p={[0, -0.035, 3.0]} s={[13, 1.2, 1]} r={[-Math.PI / 2, 0, 0]} sh={false} />
      <M m={m.waterD} g={plane} p={[0, -0.035, 10.0]} s={[13, 1.2, 1]} r={[-Math.PI / 2, 0, 0]} sh={false} />

      {/* ---- mud bunds (galengan) dividing the ponds ---- */}
      {[2.2, 3.8, 5.4, 6.4, 8.2, 9.9, 11.7].map((z) => (
        <M key={'b' + z} m={m.mud} p={[0, -0.01, z]} s={[13, 0.06, 0.35]} sh={false} />
      ))}
      {/* divider between Otong's pond (left) and Pak RT's pond (right), back plots only */}
      <M m={m.mud} p={[2.2, -0.01, 4.3]} s={[0.35, 0.06, 4.2]} sh={false} />
      {/* ---- main bund path the characters stand on (top at y = 0) ---- */}
      <M m={m.mud} g={plane} p={[0, 0, 7.3]} s={[13, 1.6, 1]} r={[-Math.PI / 2, 0, 0]} sh={false} />
      <M m={m.mudD} g={plane} p={[0, 0.005, 6.55]} s={[13, 0.1, 1]} r={[-Math.PI / 2, 0, 0]} sh={false} />
      <M m={m.mudD} g={plane} p={[0, 0.005, 8.05]} s={[13, 0.1, 1]} r={[-Math.PI / 2, 0, 0]} sh={false} />

      {/* ---- Otong's bamboo poles (fresh, stuck in his pond) ---- */}
      {showBamboo && OTONG_POLES.map((po, i) => (
        <group key={'op' + i} position={[po.x, 0, po.z]} rotation={[0, 0, po.tilt]}>
          <M m={i % 2 ? m.bambooD : m.bamboo} g={cyl} p={[0, po.h / 2 - 0.1, 0]} s={[0.05, po.h, 0.05]} />
          {/* lumut: green tufts at the waterline once the bamboo has sat 3 weeks */}
          {showLumut && (
            <group>
              <M m={i % 2 ? m.lumutL : m.lumut} g={sph} p={[0, 0.12, 0]} s={[0.09, 0.16, 0.09]} sh={false} />
              <M m={m.lumut} g={sph} p={[0.05, 0.06, 0.03]} s={[0.06, 0.1, 0.06]} sh={false} />
              <M m={m.lumutL} g={sph} p={[-0.05, 0.05, -0.03]} s={[0.05, 0.09, 0.05]} sh={false} />
            </group>
          )}
        </group>
      ))}

      {/* ---- Pak RT's dry bamboo under the big tree (no sun, no lumut) ---- */}
      {showTreeBamboo && TREE_POLES.map((po, i) => (
        <group key={'tp' + i} position={[po.x, 0, po.z]} rotation={[0, 0, po.tilt]}>
          <M m={m.bambooDry} g={cyl} p={[0, po.h / 2 - 0.1, 0]} s={[0.05, po.h, 0.05]} />
        </group>
      ))}

      {/* ---- fish swimming once stocked ---- */}
      {showFish && fish.map((fi, i) => (
        <group key={i} position={[fi.x + Math.sin(f * 0.06 + fi.o) * 0.12, -0.01 + Math.abs(Math.sin(f * 0.09 + fi.o)) * 0.02, fi.z]}
          rotation={[0, Math.sin(f * 0.05 + fi.o) * 0.5, 0]}>
          <M m={i % 3 === 2 ? m.fishS : m.fishO} g={sph} p={[0, 0, 0]} s={[0.16 * fi.s, 0.05 * fi.s, 0.07 * fi.s]} sh={false} />
          <M m={i % 3 === 2 ? m.fishS : m.fishO} g={cone} p={[-0.17 * fi.s, 0, 0]} s={[0.07 * fi.s, 0.09 * fi.s, 0.02]} r={[0, 0, -Math.PI / 2]} sh={false} />
        </group>
      ))}

      {/* ---- weighing scale (timbangan): both baskets hang level — same weight ---- */}
      {showScale && (
        <group position={[3.4, 0, 7.35]}>
          <M m={m.iron} g={cyl} p={[0, 0.55, 0]} s={[0.04, 1.1, 0.04]} />
          <M m={m.ironD} p={[0, 0.02, 0]} s={[0.3, 0.04, 0.3]} sh={false} />
          <M m={m.iron} p={[0, 1.08, 0]} s={[0.9, 0.04, 0.04]} />
          {[-0.42, 0.42].map((x) => (
            <group key={x}>
              <M m={m.ironD} g={cyl} p={[x, 0.92, 0]} s={[0.01, 0.28, 0.01]} sh={false} />
              <M m={m.burlap} g={cyl} p={[x, 0.72, 0]} s={[0.16, 0.12, 0.16]} />
              <M m={m.fishO} g={sph} p={[x - 0.04, 0.79, 0]} s={[0.07, 0.03, 0.04]} sh={false} />
              <M m={m.fishS} g={sph} p={[x + 0.05, 0.79, 0]} s={[0.06, 0.03, 0.04]} sh={false} />
            </group>
          ))}
        </group>
      )}

      {/* ---- pelet sack by the path (pelet = the main feed; lumut is only a snack) ---- */}
      <group position={[-2.6, 0, 7.9]}>
        <M m={m.burlap} g={cyl} p={[0, 0.16, 0]} s={[0.26, 0.32, 0.26]} />
        <M m={m.woodD} g={cyl} p={[0, 0.33, 0]} s={[0.27, 0.03, 0.27]} sh={false} />
        <M m={m.pelet} g={sph} p={[-0.08, 0.36, 0]} s={[0.05, 0.03, 0.05]} sh={false} />
        <M m={m.pelet} g={sph} p={[0.07, 0.36, 0.02]} s={[0.05, 0.03, 0.05]} sh={false} />
        <M m={m.pelet} g={sph} p={[0.0, 0.36, -0.06]} s={[0.05, 0.03, 0.05]} sh={false} />
      </group>

      {/* ---- gubuk (small field hut) at the back left ---- */}
      <group position={[-4.6, 0, 4.4]}>
        <M m={m.hutBamboo} p={[0, 0.9, 0]} s={[2.0, 1.8, 0.12]} />
        <M m={m.hutBambooD} p={[-1.0, 0.9, 0.9]} s={[0.12, 1.8, 1.8]} />
        <M m={m.hutBambooD} p={[1.0, 0.9, 0.9]} s={[0.12, 1.8, 1.8]} />
        <M m={m.thatch} p={[0, 2.05, 0.45]} s={[2.5, 0.12, 2.2]} r={[0.25, 0, 0]} />
        <M m={m.thatchD} p={[0, 2.15, 0.45]} s={[2.5, 0.1, 0.5]} r={[0, 0, 0]} />
        {[-0.95, 0.95].map((x) => <M key={x} m={m.woodD} p={[x, 0.9, 0.1]} s={[0.12, 1.8, 0.1]} sh={false} />)}
        <M m={m.woodD} p={[0, 0.1, 0.1]} s={[2.0, 0.2, 0.1]} sh={false} />
        {/* dark doorway */}
        <M m={m.woodD} p={[-0.4, 0.75, 0.08]} s={[0.7, 1.5, 0.05]} sh={false} />
      </group>

      {/* ---- coconut palm at the back left ---- */}
      <group position={[-5.8, 0, 2.2]}>
        <M m={m.trunk} g={cyl} p={[0, 1.6, 0]} s={[0.14, 3.2, 0.14]} r={[0, 0, 0.08]} />
        {[0, 1, 2, 3, 4, 5].map((k) => (
          <M key={k} m={m.palmLeaf} g={cone} p={[Math.cos(k * 1.05) * 0.9, 3.2, Math.sin(k * 1.05) * 0.9]} s={[0.5, 1.1, 0.12]} r={[Math.sin(k * 1.05) * 0.9, 0, -Math.cos(k * 1.05) * 0.9]} sh={false} />
        ))}
        <M m={m.foliage2} g={sph} p={[0, 3.1, 0]} s={[0.3, 0.25, 0.3]} sh={false} />
      </group>

      {/* ---- BIG shade tree (right): Pak RT sticks his bamboo under this one ---- */}
      <group position={[4.8, 0, 2.6]}>
        <M m={m.trunk} g={cyl} p={[0, 1.1, 0]} s={[0.2, 2.2, 0.2]} />
        <M m={m.foliageD} g={sph} p={[0, 2.6, 0]} s={[1.5, 1.1, 1.5]} />
        <M m={m.foliage} g={sph} p={[-0.9, 2.2, 0.4]} s={[0.9, 0.7, 0.9]} />
        <M m={m.foliage2} g={sph} p={[0.9, 2.3, -0.3]} s={[0.9, 0.7, 0.9]} />
        <M m={m.foliage2} g={sph} p={[0, 3.2, 0.2]} s={[0.8, 0.6, 0.8]} />
      </group>

      {/* ---- distant tree line ---- */}
      {[-3.5, -2.2, 0.8, 2.4].map((x, i) => (
        <group key={i} position={[x, 0, 0.6]}>
          <M m={m.trunk} g={cyl} p={[0, 0.7, 0]} s={[0.12, 1.4, 0.12]} />
          <M m={i % 2 ? m.foliage2 : m.foliage} g={sph} p={[0, 1.7, 0]} s={[0.8, 0.7, 0.8]} />
        </group>
      ))}
    </group>
  );
};

export {useMats, Set};
export type {Mats};
