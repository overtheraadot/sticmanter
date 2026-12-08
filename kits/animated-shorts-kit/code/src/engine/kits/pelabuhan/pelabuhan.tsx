// ENGINE kit "pelabuhan": a fishing village + harbour — Otong's pier where he sews
// his sail, boats moored behind, fishermen's houses at the back. Built for video
// 11_jahitlayar. This is NOT the grocery store, NOT the sawah, NOT any other
// story's set: no shelves, no shop sign, no rice plots, no street, no cars.
// Low-poly 3D with flat toon materials, procedural canvas textures and dark ink
// outlines (same visual language as the other kits). Layout: characters stand on
// the wooden pier at z ~7.4, y = 0; the sea sits 4 cm below the pier so the
// characters' feet stay on the floor (FLOOR gate: |y| <= 0.02). Otong's boat is
// moored behind (z ~4.0); its patchwork sail — panels sewn in OPPOSITE directions,
// the "salah jahit" — is furled on the boom until the 'hasil' shot, then raised
// and the boat heels as it sails fast. The sail he sews lies on a trestle on the
// pier (coba shot). A second boat with a plain sail, fishermen's houses, a
// fish-drying rack, crates, baskets and rope complete the village.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {drawWood, drawSkyBack} from '../../look/draw';
import {SHOT_START} from '@story/timeline';
import type {V3} from '../../core/clock';

// ---------- materials ----------
const toon = lookToon;
const useMats = () => useMemo(() => {
  const wd = (c: string, o: any = {}, rx = 1, ry = 1) => { const t = drawWood(c, o); t.repeat.set(rx, ry); return toon({map: t}); };
  const mats = {
    // sea: blue-green, slightly glossy flat toon
    sea: toon({color: '#4a90b8'}),
    seaD: toon({color: '#3a78a0'}),
    foam: toon({color: '#e8f4f4'}),
    // pier planks
    pier: wd('#a87a48', {planks: 5, seed: 3}, 6, 1),
    pierD: wd('#8a6238', {planks: 5, seed: 7}, 6, 1),
    post: wd('#6e4a2a', {planks: 2, seed: 4}),
    wood: wd('#a87a48', {planks: 4, seed: 1}),
    woodD: wd('#6e4a2a', {planks: 3, seed: 2}),
    // boat hulls: painted wood (Otong's boat red-brown, other boat teal)
    hull: wd('#8a4a2a', {planks: 3, seed: 6}),
    hullB: wd('#2f6f73', {planks: 3, seed: 8}),
    hullTrim: toon({color: '#f4ead6'}),
    // sails: cream canvas; Otong's patchwork panels alternate cream shades
    sail: toon({color: '#f4ead6'}),
    sailP1: toon({color: '#f4ead6'}),
    sailP2: toon({color: '#e8d9b8'}),
    sailP3: toon({color: '#efe0c0'}),
    seam: toon({color: '#8a7a5c'}),
    // houses: whitewash walls, terracotta roofs, dark doors
    wall: toon({color: '#f2e8d8'}),
    wallB: toon({color: '#e8dcc8'}),
    roof: toon({color: '#b9552f'}),
    roofD: toon({color: '#96422a'}),
    door: toon({color: '#4a3220'}),
    // drying rack + fish
    rack: wd('#8a6a48', {planks: 3, seed: 5}),
    fishO: toon({color: '#e88030'}),
    fishS: toon({color: '#c8ccd0'}),
    // rope, basket, crates
    rope: toon({color: '#c8a860'}),
    burlap: toon({color: '#d6b98a'}),
    crate: wd('#c79a5c', {planks: 3, seed: 14}),
    // lighthouse: white + red bands
    lightW: toon({color: '#f6f1e4'}),
    lightR: toon({color: '#b2391f'}),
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

// ---------- a moored fishing boat (hull + mast + boom; sail drawn by caller) ----------
const Boat: React.FC<{m: Mats; x: number; z: number; ry: number; hull: THREE.Material; heel?: number; bob?: number}> = ({m, x, z, ry, hull, heel = 0, bob = 0}) => (
  <group position={[x, bob, z]} rotation={[0, ry, heel]}>
    {/* hull: long box + tapered bow/stern */}
    <M m={hull} p={[0, 0.18, 0]} s={[2.4, 0.45, 0.9]} />
    <M m={hull} g={cone} p={[1.35, 0.18, 0]} s={[0.9, 0.9, 0.9]} r={[0, 0, -Math.PI / 2]} />
    <M m={hull} g={cone} p={[-1.35, 0.18, 0]} s={[0.9, 0.9, 0.9]} r={[0, 0, Math.PI / 2]} />
    <M m={m.hullTrim} p={[0, 0.42, 0]} s={[2.4, 0.06, 0.94]} sh={false} />
    {/* small cabin + mast + boom */}
    <M m={m.woodD} p={[-0.7, 0.55, 0]} s={[0.7, 0.35, 0.6]} />
    <M m={m.post} g={cyl} p={[0.3, 1.6, 0]} s={[0.06, 2.6, 0.06]} />
    <M m={m.post} g={cyl} p={[0.3, 0.95, 0]} s={[0.05, 1.9, 0.05]} r={[0, 0, Math.PI / 2]} />
  </group>
);

// ---------- Otong's patchwork sail: 6 panels, seams alternate vertical / horizontal ----------
// (the "salah jahit": panels sewn in opposite directions). Furled = rolled on the boom.
const PatchSail: React.FC<{m: Mats; raised: boolean}> = ({m, raised}) => {
  if (!raised) {
    return <M m={m.sailP2} g={cyl} p={[0.3, 0.95, 0]} s={[0.09, 1.9, 0.09]} r={[0, 0, Math.PI / 2]} />;
  }
  const panels = [m.sailP1, m.sailP2, m.sailP3, m.sailP1, m.sailP2, m.sailP3];
  return (
    <group>
      {panels.map((pm, i) => {
        const y = 1.15 + i * 0.32, w = 1.5 - i * 0.1;
        return (
          <group key={i} position={[0.3 - 0.05 * i, y, 0]}>
            <M m={pm} g={plane} p={[0, 0, 0]} s={[w, 0.32, 1]} sh={false} />
            {/* seam lines: odd panels vertical, even panels horizontal — opposite directions */}
            {i % 2 === 0
              ? [-0.3, 0, 0.3].map((dx) => <M key={dx} m={m.seam} g={plane} p={[dx * w, 0, 0.001]} s={[0.015, 0.32, 1]} sh={false} />)
              : <M m={m.seam} g={plane} p={[0, 0, 0.001]} s={[w, 0.015, 1]} sh={false} />}
          </group>
        );
      })}
    </group>
  );
};

// ---------- the set ----------
const Set: React.FC<{m: Mats; f: number}> = ({m, f}) => {
  const raised = f >= (SHOT_START['hasil'] ?? 1e9);   // Otong's sail goes up when he sails out
  const bobA = Math.sin(f * 0.05) * 0.02, bobB = Math.sin(f * 0.05 + 2) * 0.02;
  return (
    <group>
      {/* ---- sky backdrop + sea ---- */}
      <M m={m.sky} g={plane} p={[0, 6, -2]} s={[44, 14, 1]} sh={false} rc={false} />
      {/* sea: one big plane 4 cm below the pier */}
      <M m={m.sea} g={plane} p={[0, -0.04, 5]} s={[36, 30, 1]} r={[-Math.PI / 2, 0, 0]} sh={false} />
      {/* darker sea strips for depth */}
      <M m={m.seaD} g={plane} p={[0, -0.035, 1.5]} s={[16, 1.2, 1]} r={[-Math.PI / 2, 0, 0]} sh={false} />
      <M m={m.seaD} g={plane} p={[0, -0.035, 5.6]} s={[16, 1.0, 1]} r={[-Math.PI / 2, 0, 0]} sh={false} />

      {/* ---- wooden pier the characters stand on (top at y = 0) ---- */}
      <M m={m.pier} g={plane} p={[0, 0, 7.3]} s={[13, 1.6, 1]} r={[-Math.PI / 2, 0, 0]} sh={false} />
      <M m={m.pierD} g={plane} p={[0, 0.005, 6.55]} s={[13, 0.1, 1]} r={[-Math.PI / 2, 0, 0]} sh={false} />
      <M m={m.pierD} g={plane} p={[0, 0.005, 8.05]} s={[13, 0.1, 1]} r={[-Math.PI / 2, 0, 0]} sh={false} />
      {/* pier posts at the water edge */}
      {[-5.5, -2.5, 0.5, 3.5, 6.0].map((x) => (
        <M key={x} m={m.post} g={cyl} p={[x, -0.1, 8.15]} s={[0.09, 0.9, 0.09]} />
      ))}
      {/* pier support beams under the edge */}
      <M m={m.post} p={[0, -0.25, 8.1]} s={[13, 0.3, 0.12]} sh={false} />

      {/* ---- other fisherman's boat (plain sail up) at the back left ---- */}
      <group position={[-3.4, bobA, 4.2]} rotation={[0, 0.15, 0]}>
        <Boat m={m} x={0} z={0} ry={0} hull={m.hullB} bob={0} />
        <M m={m.sail} g={plane} p={[0.3, 1.9, 0]} s={[1.4, 1.9, 1]} sh={false} />
        <M m={m.seam} g={plane} p={[0.3, 1.9, 0.001]} s={[0.015, 1.9, 1]} sh={false} />
      </group>

      {/* ---- Otong's boat (patchwork sail) at the back right ---- */}
      <group position={[1.8, bobB, 4.0]} rotation={[0, -0.1, raised ? 0.1 : 0]}>
        <Boat m={m} x={0} z={0} ry={0} hull={m.hull} bob={0} />
        <PatchSail m={m} raised={raised} />
      </group>
      {/* bow wave when Otong's boat sails fast */}
      {raised && <M m={m.foam} g={plane} p={[3.3, -0.02, 4.4]} s={[1.2, 0.5, 1]} r={[-Math.PI / 2, 0, 0.3]} sh={false} />}

      {/* ---- fishermen's houses at the back ---- */}
      {[[-4.6, 0.9], [-0.6, 0.7], [3.9, 0.9]].map(([x, z], i) => (
        <group key={i} position={[x, 0, z]}>
          <M m={i % 2 ? m.wallB : m.wall} p={[0, 0.9, 0]} s={[2.2, 1.8, 0.12]} />
          <M m={i % 2 ? m.wallB : m.wall} p={[-1.1, 0.9, 0.7]} s={[0.12, 1.8, 1.4]} />
          <M m={i % 2 ? m.wallB : m.wall} p={[1.1, 0.9, 0.7]} s={[0.12, 1.8, 1.4]} />
          <M m={m.roof} p={[0, 2.0, 0.45]} s={[2.6, 0.14, 1.9]} r={[0.3, 0, 0]} />
          <M m={m.roofD} p={[0, 2.1, 0.45]} s={[2.6, 0.1, 0.4]} />
          <M m={m.door} p={[-0.4, 0.75, 0.08]} s={[0.7, 1.5, 0.05]} sh={false} />
          <M m={m.door} p={[0.55, 1.1, 0.08]} s={[0.5, 0.5, 0.05]} sh={false} />
        </group>
      ))}

      {/* ---- lighthouse at the far back right ---- */}
      <group position={[6.4, 0, -0.6]}>
        <M m={m.lightW} g={cyl} p={[0, 1.6, 0]} s={[0.45, 3.2, 0.45]} />
        <M m={m.lightR} g={cyl} p={[0, 1.1, 0]} s={[0.47, 0.5, 0.47]} sh={false} />
        <M m={m.lightR} g={cyl} p={[0, 2.3, 0]} s={[0.47, 0.5, 0.47]} sh={false} />
        <M m={m.door} g={cyl} p={[0, 3.35, 0]} s={[0.35, 0.4, 0.35]} />
        <M m={m.roof} g={cone} p={[0, 3.75, 0]} s={[0.5, 0.7, 0.5]} />
      </group>

      {/* ---- sail-sewing trestle on the pier (the sail Otong sews) ---- */}
      <group position={[-3.2, 0, 6.9]}>
        <M m={m.wood} p={[0, 0.28, 0]} s={[1.9, 0.1, 1.1]} />
        {[-0.85, 0.85].map((x) => [-0.45, 0.45].map((z) => (
          <M key={`${x}-${z}`} m={m.woodD} p={[x, 0.13, z]} s={[0.1, 0.26, 0.1]} sh={false} />
        )))}
        {/* the sail cloth being sewn: patchwork panels, seams opposite directions */}
        <M m={m.sailP1} g={plane} p={[-0.45, 0.34, 0]} s={[0.9, 0.95, 1]} r={[-Math.PI / 2, 0, 0]} sh={false} />
        <M m={m.sailP2} g={plane} p={[0.45, 0.34, 0]} s={[0.9, 0.95, 1]} r={[-Math.PI / 2, 0, 0]} sh={false} />
        <M m={m.seam} g={plane} p={[-0.45, 0.345, 0]} s={[0.02, 0.95, 1]} r={[-Math.PI / 2, 0, 0]} sh={false} />
        <M m={m.seam} g={plane} p={[0.45, 0.345, 0]} s={[0.9, 0.02, 1]} r={[-Math.PI / 2, 0, 0]} sh={false} />
        {/* loose cloth roll + thread spool beside it */}
        <M m={m.sailP3} g={cyl} p={[0.75, 0.42, 0.35]} s={[0.09, 0.5, 0.09]} r={[0, 0, Math.PI / 2]} sh={false} />
        <M m={m.rope} g={cyl} p={[-0.8, 0.4, 0.35]} s={[0.07, 0.12, 0.07]} sh={false} />
      </group>

      {/* ---- fish-drying rack at the back right of the pier ---- */}
      <group position={[4.9, 0, 6.6]}>
        {[-0.7, 0.7].map((x) => <M key={x} m={m.rack} p={[x, 0.8, 0]} s={[0.1, 1.6, 0.1]} />)}
        <M m={m.rack} p={[0, 1.55, 0]} s={[1.5, 0.08, 0.08]} />
        <M m={m.rack} p={[0, 1.1, 0]} s={[1.5, 0.08, 0.08]} />
        {[-0.5, -0.15, 0.2, 0.55].map((x, i) => (
          <M key={i} m={i % 2 ? m.fishO : m.fishS} g={sph} p={[x, 1.32, 0]} s={[0.16, 0.05, 0.07]} sh={false} />
        ))}
      </group>

      {/* ---- crates, rope coil and fish basket on the pier ---- */}
      <group position={[4.6, 0, 7.9]}>
        <M m={m.crate} p={[0, 0.25, 0]} s={[0.55, 0.5, 0.55]} />
        <M m={m.crate} p={[0.1, 0.7, 0]} s={[0.45, 0.4, 0.45]} r={[0, 0.3, 0]} />
      </group>
      <group position={[-5.2, 0, 7.9]}>
        <M m={m.crate} p={[0, 0.25, 0]} s={[0.55, 0.5, 0.55]} />
        <M m={m.woodD} g={cyl} p={[0.4, 0.3, 0]} s={[0.24, 0.6, 0.24]} />
      </group>
      <group position={[-1.8, 0, 7.9]}>
        <M m={m.rope} g={cyl} p={[0, 0.08, 0]} s={[0.28, 0.16, 0.28]} sh={false} />
        <M m={m.rope} g={cyl} p={[0, 0.16, 0]} s={[0.2, 0.08, 0.2]} sh={false} />
      </group>
      {/* woven basket with fish by the path (Otong's catch) */}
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
