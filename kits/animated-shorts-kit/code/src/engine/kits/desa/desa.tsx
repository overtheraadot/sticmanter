// ENGINE kit "desa": a dry village street in Gunung Kidul — Otong's dawet / es pisang ijo
// route. Built for video 08_modal400rb. This is NOT the grocery store and NOT the sawah:
// no shelves, no shop sign, no street cars, no flooded plots. Low-poly 3D with flat toon
// materials, procedural canvas textures and dark ink outlines (same visual language as the
// other kits). Layout: characters stand on the dirt road at z ~7.4, y = 0; village houses,
// banana trees and karst hills sit behind them (z 0..6). Gerobak food carts stand behind
// the people line (z 6.2..7.0, never between camera and subject) so they can never occlude
// anyone; the count grows with the story: 1 cart until 'hasil', 2 at "kedua", 3 at "ketiga",
// 7 carts from 'panen' on.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {drawWood, drawSkyBack, drawSign, drawBrick} from '../../look/draw';
import {shotAt, W, type V3} from '../../core/clock';

// ---------- materials ----------
const toon = lookToon;
const useMats = () => useMemo(() => {
  const wd = (c: string, o: any = {}, rx = 1, ry = 1) => { const t = drawWood(c, o); t.repeat.set(rx, ry); return toon({map: t}); };
  const mats = {
    // dirt road (Gunung Kidul dry earth) + wheel ruts
    dirt: toon({color: '#a8845a'}),
    dirtD: toon({color: '#8a6a42'}),
    rut: toon({color: '#77573a'}),
    // dry grass verges
    grass: toon({color: '#9a8a4a'}),
    grassD: toon({color: '#7a6a38'}),
    // houses: plaster walls, terracotta tile roofs
    wall: toon({color: '#f2e8d0'}),
    wall2: toon({color: '#e8d9b8'}),
    roof: toon({color: '#b5502a'}),
    roofD: toon({color: '#96401f'}),
    door: toon({color: '#5a3a22'}),
    window: toon({color: '#2a2a3a'}),
    brick: toon({map: drawBrick('#b9552f')}),
    // gerobak wood + canopy
    wood: wd('#a87a48', {planks: 4, seed: 1}),
    woodD: wd('#6e4a2a', {planks: 3, seed: 2}),
    woodL: wd('#c79a5c', {planks: 4, seed: 5}),
    canopy: toon({color: '#d0532f'}),
    canopy2: toon({color: '#f2b234'}),
    glass: toon({color: '#bfe0d8'}),
    tire: toon({color: '#2a2320'}),
    hub: toon({color: '#8a8a8a'}),
    // food: dawet cendol green, es pisang ijo green, telo ungu purple
    cendol: toon({color: '#3a8a3a'}),
    pisang: toon({color: '#7aba4a'}),
    telo: toon({color: '#7a4a9a'}),
    bowl: toon({color: '#f4ead6'}),
    // trees
    foliage: toon({color: '#3a7a2e'}),
    foliage2: toon({color: '#4a8a3a'}),
    bananaLeaf: toon({color: '#4a9a3a'}),
    palmLeaf: toon({color: '#4a9a3a'}),
    trunk: toon({color: '#6b4a2a'}),
    // karst hills: dry grey-green
    hill: toon({color: '#8a9a7a'}),
    hillD: toon({color: '#6a7a5e'}),
    stone: toon({color: '#9a958a'}),
    sign: new THREE.MeshBasicMaterial({map: drawSign(['DAWET'], {bg: '#f2e3c0'}), fog: false}),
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

// ---------- gerobak: wooden push-cart food stall ----------
// Local frame: body centred at x=0, wheels on the x sides, push handles toward +z (road side).
// Footprint ~1.3 (x) by 0.9 (z), height 1.5 with canopy. Sits on the ground (y=0).
export type GerobakP = {p: V3; ry?: number};
const Gerobak: React.FC<{m: Mats; c: GerobakP; f: number}> = ({m, c}) => (
  <group position={c.p} rotation={[0, c.ry ?? 0, 0]}>
    {/* contact blob */}
    <M m={m.blob} g={plane} p={[0, 0.01, 0]} s={[1.5, 0.9, 1]} r={[-Math.PI / 2, 0, 0]} sh={false} rc={false} />
    {/* big spoked wheels on the sides */}
    {[-0.62, 0.62].map((x) => (
      <group key={x} position={[x, 0.34, 0]}>
        <M m={m.tire} g={cyl} p={[0, 0, 0]} s={[0.34, 0.06, 0.34]} r={[0, 0, Math.PI / 2]} />
        <M m={m.hub} g={cyl} p={[0, 0, 0]} s={[0.1, 0.08, 0.1]} r={[0, 0, Math.PI / 2]} sh={false} />
        {[0, 1, 2, 3].map((k) => <M key={k} m={m.woodD} p={[0, 0, 0]} s={[0.03, 0.6, 0.03]} r={[k * Math.PI / 4, 0, 0]} sh={false} />)}
      </group>
    ))}
    {/* body: wooden box */}
    <M m={m.wood} p={[0, 0.78, 0]} s={[1.15, 0.55, 0.8]} />
    <M m={m.woodD} p={[0, 0.52, 0]} s={[1.2, 0.08, 0.85]} sh={false} />
    {/* glass display case on top */}
    <M m={m.glass} p={[0, 1.16, 0]} s={[1.0, 0.28, 0.65]} />
    <M m={m.woodD} p={[0, 1.32, 0]} s={[1.05, 0.05, 0.7]} sh={false} />
    {/* bowls inside the case: dawet cendol (green), es pisang ijo (light green), telo ungu (purple) */}
    <M m={m.bowl} g={cyl} p={[-0.32, 1.06, 0]} s={[0.13, 0.08, 0.13]} sh={false} />
    <M m={m.cendol} g={sph} p={[-0.32, 1.1, 0]} s={[0.11, 0.04, 0.11]} sh={false} />
    <M m={m.bowl} g={cyl} p={[0, 1.06, 0]} s={[0.13, 0.08, 0.13]} sh={false} />
    <M m={m.pisang} g={sph} p={[0, 1.1, 0]} s={[0.11, 0.04, 0.11]} sh={false} />
    <M m={m.bowl} g={cyl} p={[0.32, 1.06, 0]} s={[0.13, 0.08, 0.13]} sh={false} />
    <M m={m.telo} g={sph} p={[0.32, 1.1, 0]} s={[0.11, 0.04, 0.11]} sh={false} />
    {/* canopy: 4 poles + sloped roof */}
    {[[-0.5, -0.32], [0.5, -0.32], [-0.5, 0.32], [0.5, 0.32]].map(([x, z]) => (
      <M key={x + '' + z} m={m.woodD} g={cyl} p={[x, 1.55, z]} s={[0.025, 0.55, 0.025]} sh={false} />
    ))}
    <M m={m.canopy} p={[0, 1.86, 0]} s={[1.35, 0.06, 1.0]} r={[0.1, 0, 0]} />
    <M m={m.canopy2} p={[0, 1.9, 0]} s={[1.35, 0.04, 0.3]} r={[0.1, 0, 0]} sh={false} />
    {/* DAWET sign on the front (+z face, toward the camera) */}
    <M m={m.sign} g={plane} p={[0, 0.82, 0.42]} s={[0.9, 0.45, 1]} sh={false} rc={false} />
    {/* push handles toward +z */}
    {[-0.4, 0.4].map((x) => <M key={x} m={m.woodD} g={cyl} p={[x, 0.62, 0.62]} s={[0.03, 0.55, 0.03]} r={[1.1, 0, 0]} sh={false} />)}
  </group>
);

// ---------- cart count / positions per shot ----------
// 7 cart spots along the road (all behind the people line z 7.3, carts z 6.4..6.9).
export const CART_SPOTS: GerobakP[] = [
  {p: [-1.3, 0, 6.7], ry: -0.12},
  {p: [1.7, 0, 6.6], ry: 0.1},
  {p: [-3.3, 0, 6.8], ry: -0.08},
  {p: [3.4, 0, 6.7], ry: 0.12},
  {p: [-5.0, 0, 6.6], ry: -0.1},
  {p: [5.1, 0, 6.8], ry: 0.08},
  {p: [0.6, 0, 6.4], ry: 0.0},
];
export const cartsAt = (f: number): GerobakP[] => {
  const s = shotAt(f);
  if (s.name === 'panen' || s.name === 'akhir') return CART_SPOTS;
  if (s.name === 'hasil') {
    // grows during the shot: 2nd cart at "kedua", 3rd at "ketiga"
    let n = 1;
    try { if (s.lf >= W('hasil', 'kedua')) n = 2; } catch { /* word timing missing */ }
    try { if (s.lf >= W('hasil', 'ketiga')) n = 3; } catch { /* word timing missing */ }
    return CART_SPOTS.slice(0, n);
  }
  return CART_SPOTS.slice(0, 1);
};

// ---------- the set ----------
const Set: React.FC<{m: Mats; f: number}> = ({m, f}) => {
  const carts = cartsAt(f);
  return (
    <group>
      {/* ---- sky backdrop ---- */}
      <M m={m.sky} g={plane} p={[0, 6, -2]} s={[44, 14, 1]} sh={false} rc={false} />

      {/* ---- karst hills at the far back (Gunung Kidul) ---- */}
      <M m={m.hill} g={sph} p={[-7, 0.4, 0.2]} s={[4.5, 1.6, 2.0]} sh={false} />
      <M m={m.hillD} g={sph} p={[1, 0.2, 0.0]} s={[5.5, 1.3, 2.2]} sh={false} />
      <M m={m.hill} g={sph} p={[8, 0.5, 0.4]} s={[4.0, 1.8, 2.0]} sh={false} />

      {/* ---- ground: dirt road + dry grass verges ---- */}
      <M m={m.dirt} g={plane} p={[0, 0, 7]} s={[32, 26, 1]} r={[-Math.PI / 2, 0, 0]} sh={false} />
      {/* wheel ruts along the road */}
      <M m={m.rut} g={plane} p={[-0.7, 0.005, 7]} s={[0.35, 24, 1]} r={[-Math.PI / 2, 0, 0]} sh={false} />
      <M m={m.rut} g={plane} p={[0.7, 0.005, 7]} s={[0.35, 24, 1]} r={[-Math.PI / 2, 0, 0]} sh={false} />
      {/* grass verges at the back and sides */}
      <M m={m.grass} g={plane} p={[0, 0.01, 2.2]} s={[32, 3.2, 1]} r={[-Math.PI / 2, 0, 0]} sh={false} />
      <M m={m.grassD} g={plane} p={[-8.5, 0.01, 7]} s={[15, 26, 1]} r={[-Math.PI / 2, 0, 0]} sh={false} />
      <M m={m.grassD} g={plane} p={[8.5, 0.01, 7]} s={[15, 26, 1]} r={[-Math.PI / 2, 0, 0]} sh={false} />

      {/* ---- dry grass tufts along the road edges ---- */}
      {[-6.5, -4.2, -2.8, 2.6, 4.4, 6.3].map((x, i) => (
        <group key={i} position={[x, 0, i % 2 ? 5.6 : 8.6]}>
          <M m={i % 2 ? m.grass : m.grassD} g={cone} p={[0, 0.14, 0]} s={[1.2, 0.3, 1.2]} sh={false} />
          <M m={i % 2 ? m.grassD : m.grass} g={cone} p={[0.1, 0.12, 0.05]} s={[1.0, 0.26, 1.0]} r={[0.1, 0, -0.12]} sh={false} />
        </group>
      ))}
      {/* a few stones by the road */}
      {[-2.2, 3.0].map((x, i) => <M key={i} m={m.stone} g={sph} p={[x, 0.05, 8.9]} s={[0.14, 0.1, 0.12]} sh={false} />)}

      {/* ---- village houses at the back ---- */}
      {[{x: -4.6, w: 3.2}, {x: 4.4, w: 3.6}].map((h, i) => (
        <group key={i} position={[h.x, 0, 2.6]}>
          <M m={i % 2 ? m.wall2 : m.wall} p={[0, 1.0, 0]} s={[h.w, 2.0, 0.15]} />
          {/* pitched tile roof: two slabs */}
          <M m={m.roof} p={[-h.w / 4, 2.35, 0]} s={[h.w / 2 + 0.3, 0.1, 1.4]} r={[0, 0, 0.5]} />
          <M m={m.roofD} p={[h.w / 4, 2.35, 0]} s={[h.w / 2 + 0.3, 0.1, 1.4]} r={[0, 0, -0.5]} />
          <M m={m.roof} p={[0, 2.62, 0]} s={[h.w + 0.4, 0.08, 1.5]} sh={false} />
          {/* door + windows */}
          <M m={m.door} p={[-0.6, 0.75, 0.09]} s={[0.7, 1.5, 0.05]} sh={false} />
          <M m={m.window} p={[0.7, 1.2, 0.09]} s={[0.6, 0.6, 0.05]} sh={false} />
          <M m={m.window} p={[1.3, 1.2, 0.09]} s={[0.5, 0.6, 0.05]} sh={false} />
        </group>
      ))}

      {/* ---- banana trees (pisang grows in the village) ---- */}
      {[-6.2, 6.4].map((x, i) => (
        <group key={i} position={[x, 0, 3.4]}>
          <M m={m.trunk} g={cyl} p={[0, 0.9, 0]} s={[0.16, 1.8, 0.16]} />
          {[0, 1, 2, 3, 4, 5].map((k) => (
            <M key={k} m={m.bananaLeaf} g={cone} p={[Math.cos(k * 1.05) * 0.8, 1.95, Math.sin(k * 1.05) * 0.8]} s={[0.55, 1.5, 0.1]} r={[Math.sin(k * 1.05) * 1.0, 0, -Math.cos(k * 1.05) * 1.0]} sh={false} />
          ))}
          {/* banana bunch */}
          <M m={m.pisang} g={sph} p={[0.3, 1.5, 0.2]} s={[0.16, 0.28, 0.16]} sh={false} />
          <M m={m.pisang} g={sph} p={[-0.25, 1.45, -0.15]} s={[0.14, 0.24, 0.14]} sh={false} />
        </group>
      ))}

      {/* ---- coconut palm at the back ---- */}
      <group position={[-0.5, 0, 1.6]}>
        <M m={m.trunk} g={cyl} p={[0, 1.6, 0]} s={[0.14, 3.2, 0.14]} r={[0, 0, 0.06]} />
        {[0, 1, 2, 3, 4, 5].map((k) => (
          <M key={k} m={m.palmLeaf} g={cone} p={[Math.cos(k * 1.05) * 0.9, 3.2, Math.sin(k * 1.05) * 0.9]} s={[0.5, 1.1, 0.12]} r={[Math.sin(k * 1.05) * 0.9, 0, -Math.cos(k * 1.05) * 0.9]} sh={false} />
        ))}
        <M m={m.foliage2} g={sph} p={[0, 3.1, 0]} s={[0.3, 0.25, 0.3]} sh={false} />
      </group>

      {/* ---- distant tree line ---- */}
      {[-2.6, 2.2].map((x, i) => (
        <group key={i} position={[x, 0, 0.8]}>
          <M m={m.trunk} g={cyl} p={[0, 0.7, 0]} s={[0.12, 1.4, 0.12]} />
          <M m={i % 2 ? m.foliage2 : m.foliage} g={sph} p={[0, 1.7, 0]} s={[0.8, 0.7, 0.8]} />
        </group>
      ))}

      {/* ---- the gerobak carts (count grows with the story) ---- */}
      {carts.map((c, i) => <Gerobak key={i} m={m} c={c} f={f} />)}
    </group>
  );
};

export {useMats, Set, Gerobak};
export type {Mats};
