// ENGINE kit "sawah": a flooded rice field (sawah) in a rural village — Otong's paddy
// where he spreads fish among the rice. Built for video 04_minapadi. This is NOT the
// grocery store and NOT the shed backyard: no shelves, no shop sign, no street, no cars,
// no shed. Low-poly 3D with flat toon materials, procedural canvas textures and dark ink
// outlines (same visual language as the other kits). Layout: characters stand on the main
// bund path (galengan) at z ~7.4, y = 0; flooded paddy plots with rice rows sit behind
// them (z 2..6) and in front toward the camera (z 8.2..12), water 4 cm below the path so
// the characters' feet stay on the floor (FLOOR gate: |y| <= 0.02). Fish swim in the front
// plots, visible to the camera. A small gubuk hut and coconut palms stand at the back.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {drawWood, drawSkyBack} from '../../look/draw';
import type {V3} from '../../core/clock';

// ---------- materials ----------
const toon = lookToon;
const useMats = () => useMemo(() => {
  const wd = (c: string, o: any = {}, rx = 1, ry = 1) => { const t = drawWood(c, o); t.repeat.set(rx, ry); return toon({map: t}); };
  const mats = {
    // flooded paddy water: pale blue-green, slightly glossy flat toon
    water: toon({color: '#7ec4c8'}),
    waterD: toon({color: '#6ab0b8'}),
    // mud bunds (galengan) and path
    mud: toon({color: '#8a6a48'}),
    mudD: toon({color: '#77573a'}),
    mudWet: toon({color: '#6e5238'}),
    // rice plants: two greens
    rice: toon({color: '#5a9a3a'}),
    riceL: toon({color: '#7aba4a'}),
    riceD: toon({color: '#4a7a2e'}),
    // hut (gubuk): bamboo walls, thatch roof
    bamboo: wd('#c79a5c', {planks: 4, vertical: true, seed: 5}, 2, 1),
    bambooD: wd('#a87a48', {planks: 4, vertical: true, seed: 9}, 2, 1),
    thatch: toon({color: '#c8a860'}),
    thatchD: toon({color: '#a88848'}),
    wood: wd('#a87a48', {planks: 4, seed: 1}),
    woodD: wd('#6e4a2a', {planks: 3, seed: 2}),
    // trees
    foliage: toon({color: '#3a7a2e'}),
    foliage2: toon({color: '#4a8a3a'}),
    trunk: toon({color: '#6b4a2a'}),
    palmLeaf: toon({color: '#4a9a3a'}),
    // fish: orange (ikan mas) and silver
    fishO: toon({color: '#e88030'}),
    fishS: toon({color: '#c8ccd0'}),
    fishD: toon({color: '#b2391f'}),
    // basket
    burlap: toon({color: '#d6b98a'}),
    sky: new THREE.MeshBasicMaterial({map: drawSkyBack(), fog: false}),
    blob: new THREE.MeshBasicMaterial({color: '#000', transparent: true, opacity: 0.25, depthWrite: false}),
  };
  return mats;
}, []);
type Mats = ReturnType<typeof useMats>;

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1), sph = new THREE.SphereGeometry(1, 10, 8), cone = new THREE.CylinderGeometry(0.02, 0.09, 1, 6);

// ---------- mesh helpers (same pattern as the shed kit) ----------
const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;

// ---------- the set ----------
const Set: React.FC<{m: Mats; f: number}> = ({m, f}) => {
  // rice rows: BACK plots only (z 2.6..6.0). The front plots (z 8.2..12) are water + fish
  // only — rice tufts there sit between the camera and the characters and block them
  // (verified on hook f100: a front-row tuft covered Otong's torso).
  const rowZ = [2.6, 3.4, 4.2, 5.0, 5.8];
  const rowX: number[] = []; for (let x = -5.8; x <= 5.8; x += 0.45) rowX.push(Math.round(x * 100) / 100);
  // fish in the front plots: fixed spots, gentle bob + wiggle with f
  const fish: {x: number; z: number; o: number; s: number}[] = [
    {x: -2.4, z: 9.0, o: 0, s: 1}, {x: -1.2, z: 10.2, o: 2, s: 0.8}, {x: 0.4, z: 8.8, o: 4, s: 1.1},
    {x: 1.6, z: 9.8, o: 1, s: 0.9}, {x: 2.8, z: 11.0, o: 3, s: 1}, {x: -3.6, z: 10.6, o: 5, s: 0.85},
    {x: 3.8, z: 9.2, o: 2.5, s: 0.9}, {x: -0.6, z: 11.4, o: 0.5, s: 1},
  ];
  return (
    <group>
      {/* ---- sky backdrop + water ---- */}
      <M m={m.sky} g={plane} p={[0, 6, -2]} s={[44, 14, 1]} sh={false} rc={false} />
      {/* flooded paddy: one big water plane 4 cm below the path */}
      <M m={m.water} g={plane} p={[0, -0.04, 7]} s={[32, 26, 1]} r={[-Math.PI / 2, 0, 0]} sh={false} />
      {/* darker water strips between plots for depth */}
      <M m={m.waterD} g={plane} p={[0, -0.035, 3.0]} s={[13, 1.2, 1]} r={[-Math.PI / 2, 0, 0]} sh={false} />
      <M m={m.waterD} g={plane} p={[0, -0.035, 10.0]} s={[13, 1.2, 1]} r={[-Math.PI / 2, 0, 0]} sh={false} />

      {/* ---- mud bunds (galengan) dividing the plots ---- */}
      {[2.2, 3.8, 5.4, 6.4, 8.2, 9.9, 11.7].map((z) => (
        <M key={'b' + z} m={m.mud} p={[0, -0.01, z]} s={[13, 0.06, 0.35]} sh={false} />
      ))}
      {/* ---- main bund path the characters stand on (top at y = 0) ---- */}
      <M m={m.mud} g={plane} p={[0, 0, 7.3]} s={[13, 1.6, 1]} r={[-Math.PI / 2, 0, 0]} sh={false} />
      <M m={m.mudD} g={plane} p={[0, 0.005, 6.55]} s={[13, 0.1, 1]} r={[-Math.PI / 2, 0, 0]} sh={false} />
      <M m={m.mudD} g={plane} p={[0, 0.005, 8.05]} s={[13, 0.1, 1]} r={[-Math.PI / 2, 0, 0]} sh={false} />

      {/* ---- rice tufts in rows: 3 short blades per tuft, bushy not spiky ---- */}
      {rowZ.map((z) => rowX.map((x, i) => {
        const mat = (i + Math.round(z * 2)) % 3 === 0 ? m.riceL : ((i + Math.round(z * 2)) % 3 === 1 ? m.rice : m.riceD);
        const h = 0.3 + ((i * 7 + Math.round(z * 10)) % 3) * 0.05;
        return (
          <group key={`${z}-${x}`} position={[x, 0, z]}>
            <M m={mat} g={cone} p={[0, h / 2 - 0.03, 0]} s={[1.4, h, 1.4]} sh={false} />
            <M m={mat} g={cone} p={[-0.09, h / 2 - 0.05, 0.04]} s={[1.1, h * 0.85, 1.1]} r={[0.12, 0, 0.15]} sh={false} />
            <M m={mat} g={cone} p={[0.09, h / 2 - 0.05, -0.04]} s={[1.1, h * 0.85, 1.1]} r={[-0.12, 0, -0.15]} sh={false} />
          </group>
        );
      }))}

      {/* ---- fish swimming in the front plots ---- */}
      {fish.map((fi, i) => (
        <group key={i} position={[fi.x + Math.sin(f * 0.06 + fi.o) * 0.12, -0.01 + Math.abs(Math.sin(f * 0.09 + fi.o)) * 0.02, fi.z]}
          rotation={[0, Math.sin(f * 0.05 + fi.o) * 0.5, 0]}>
          <M m={i % 3 === 2 ? m.fishS : m.fishO} g={sph} p={[0, 0, 0]} s={[0.16 * fi.s, 0.05 * fi.s, 0.07 * fi.s]} sh={false} />
          <M m={i % 3 === 2 ? m.fishS : m.fishO} g={cone} p={[-0.17 * fi.s, 0, 0]} s={[0.07 * fi.s, 0.09 * fi.s, 0.02]} r={[0, 0, -Math.PI / 2]} sh={false} />
        </group>
      ))}

      {/* ---- gubuk (small field hut) at the back left ---- */}
      <group position={[-4.6, 0, 4.4]}>
        <M m={m.bamboo} p={[0, 0.9, 0]} s={[2.0, 1.8, 0.12]} />
        <M m={m.bambooD} p={[-1.0, 0.9, 0.9]} s={[0.12, 1.8, 1.8]} />
        <M m={m.bambooD} p={[1.0, 0.9, 0.9]} s={[0.12, 1.8, 1.8]} />
        <M m={m.thatch} p={[0, 2.05, 0.45]} s={[2.5, 0.12, 2.2]} r={[0.25, 0, 0]} />
        <M m={m.thatchD} p={[0, 2.15, 0.45]} s={[2.5, 0.1, 0.5]} r={[0, 0, 0]} />
        {[-0.95, 0.95].map((x) => <M key={x} m={m.woodD} p={[x, 0.9, 0.1]} s={[0.12, 1.8, 0.1]} sh={false} />)}
        <M m={m.woodD} p={[0, 0.1, 0.1]} s={[2.0, 0.2, 0.1]} sh={false} />
        {/* dark doorway */}
        <M m={m.woodD} p={[-0.4, 0.75, 0.08]} s={[0.7, 1.5, 0.05]} sh={false} />
      </group>

      {/* ---- coconut palms at the back ---- */}
      {[-5.8, 5.6].map((x, i) => (
        <group key={i} position={[x, 0, 2.2]}>
          <M m={m.trunk} g={cyl} p={[0, 1.6, 0]} s={[0.14, 3.2, 0.14]} r={[0, 0, i === 0 ? 0.08 : -0.08]} />
          {[0, 1, 2, 3, 4, 5].map((k) => (
            <M key={k} m={m.palmLeaf} g={cone} p={[Math.cos(k * 1.05) * 0.9, 3.2, Math.sin(k * 1.05) * 0.9]} s={[0.5, 1.1, 0.12]} r={[Math.sin(k * 1.05) * 0.9, 0, -Math.cos(k * 1.05) * 0.9]} sh={false} />
          ))}
          <M m={m.foliage2} g={sph} p={[0, 3.1, 0]} s={[0.3, 0.25, 0.3]} sh={false} />
        </group>
      ))}

      {/* ---- distant tree line ---- */}
      {[-3.5, -2.2, 0.8, 2.4, 4.2].map((x, i) => (
        <group key={i} position={[x, 0, 0.6]}>
          <M m={m.trunk} g={cyl} p={[0, 0.7, 0]} s={[0.12, 1.4, 0.12]} />
          <M m={i % 2 ? m.foliage2 : m.foliage} g={sph} p={[0, 1.7, 0]} s={[0.8, 0.7, 0.8]} />
        </group>
      ))}

      {/* ---- woven basket with fish by the path (Otong's catch) ---- */}
      <group position={[1.6, 0, 7.9]}>
        <M m={m.burlap} g={cyl} p={[0, 0.16, 0]} s={[0.26, 0.32, 0.26]} />
        <M m={m.woodD} g={cyl} p={[0, 0.33, 0]} s={[0.27, 0.03, 0.27]} sh={false} />
        <M m={m.fishO} g={sph} p={[-0.08, 0.36, 0]} s={[0.12, 0.04, 0.05]} sh={false} />
        <M m={m.fishS} g={sph} p={[0.09, 0.36, 0.02]} s={[0.11, 0.04, 0.05]} sh={false} />
      </group>
    </group>
  );
};

export {useMats, Set};
export type {Mats};
