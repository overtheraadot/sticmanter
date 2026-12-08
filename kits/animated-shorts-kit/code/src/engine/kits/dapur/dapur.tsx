// ENGINE kit "dapur": Otong's village kitchen + market stall (lapak pasar) in Kudus.
// Built for video 10_labukuning. This is NOT the grocery store, NOT the sawah, NOT the
// shed backyard: no shelves, no shop sign, no street, no cars, no rice field, no noodle rack.
// Low-poly 3D with flat toon materials, procedural canvas textures and dark ink outlines
// (same visual language as the other kits). Layout: characters stand at z ~7.4 on the dirt
// yard; the kitchen (stove/tungku + worktable with pumpkins and brownie trays) is back-left,
// the Elbina market stall (counter + striped awning + ELBINA sign) is back-right; house wall
// and trees at the very back (z ~0.3), sky backdrop at z ~-2.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {drawWood, drawBrick, drawSkyBack, drawAsphalt, drawBurlap, drawSign, drawAwning} from '../../look/draw';
import type {V3} from '../../core/clock';

// ---------- materials ----------
const toon = lookToon;
const useMats = () => useMemo(() => {
  const wd = (c: string, o: any = {}, rx = 1, ry = 1) => { const t = drawWood(c, o); t.repeat.set(rx, ry); return toon({map: t}); };
  const dirt = drawAsphalt('#9a7a52'); dirt.repeat.set(10, 8);
  const brick = drawBrick('#a84a2a', '#cdbb98'); brick.repeat.set(4, 2);
  const awn = drawAwning(); awn.repeat.set(3, 1);
  const mats = {
    dirt: toon({map: dirt}),
    grass: toon({color: '#6a8a4a'}),
    grassD: toon({color: '#5a7a3e'}),
    // kitchen walls: weathered vertical planks + plaster house wall
    kitchenWall: wd('#8a6a48', {planks: 5, vertical: true, seed: 8}, 3, 1),
    kitchenWallD: wd('#77573a', {planks: 5, vertical: true, seed: 11}, 3, 1),
    wood: wd('#a87a48', {planks: 4, seed: 1}),
    woodD: wd('#6e4a2a', {planks: 3, seed: 2}),
    woodLight: wd('#c79a5c', {planks: 3, seed: 14}),
    roof: toon({color: '#5a4638'}),
    roofEdge: toon({color: '#4a382c'}),
    plaster: toon({color: '#e8dcc0'}),
    plasterD: toon({color: '#d8c9a8'}),
    brick: toon({map: brick}),
    trim: toon({color: '#f2e3c0'}),
    stone: toon({color: '#b8ad98'}),
    iron: toon({color: '#2e2a33'}),
    brass: toon({color: '#b8a04a'}),
    pot: toon({color: '#3a3a42'}),
    // pumpkins: bright orange + deep orange + stem green
    pumpkin: toon({color: '#e88030'}),
    pumpkinD: toon({color: '#c85a1a'}),
    pumpkinL: toon({color: '#f2a54a'}),
    stem: toon({color: '#4a7a2e'}),
    // brownies: dark chocolate + tray
    brownie: toon({color: '#4a2410'}),
    brownieL: toon({color: '#6b3a1e'}),
    tray: toon({color: '#8a8a92'}),
    // Elbina boxes: cream with orange lid
    boxCream: toon({color: '#f6ead0'}),
    boxOrange: toon({color: '#e88030'}),
    // flour sacks (tepung labu)
    burlap: toon({map: drawBurlap()}),
    flour: toon({color: '#f2e3a0'}),
    foliage: toon({color: '#5a7a3a'}),
    foliage2: toon({color: '#6a8a4a'}),
    trunk: toon({color: '#6b4a2a'}),
    awning: toon({map: awn}),
    sign: toon({map: drawSign(['ELBINA', 'BRONIS LABU'], {bg: '#f2b234', fg: '#7a2e0d', border: '#7a2e0d'})}),
    glassWarm: new THREE.MeshBasicMaterial({color: new THREE.Color(1.6, 1.25, 0.6), toneMapped: true}),
    sky: new THREE.MeshBasicMaterial({map: drawSkyBack(), fog: false}),
    blob: new THREE.MeshBasicMaterial({color: '#000', transparent: true, opacity: 0.25, depthWrite: false}),
  };
  return mats;
}, []);
type Mats = ReturnType<typeof useMats>;

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1), sph = new THREE.SphereGeometry(1, 10, 8), cone = new THREE.CylinderGeometry(0.3, 1, 1, 18, 1, true);

// ---------- mesh helpers (same pattern as the shed kit) ----------
const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;

// one pumpkin: squashed ribbed-looking sphere + stem
const Pumpkin: React.FC<{m: Mats; p: V3; s?: number}> = ({m, p, s = 1}) => (
  <group position={p}>
    <M m={m.pumpkin} g={sph} p={[0, 0.16 * s, 0]} s={[0.3 * s, 0.22 * s, 0.3 * s]} />
    <M m={m.pumpkinD} g={sph} p={[0, 0.16 * s, 0]} s={[0.3 * s, 0.22 * s, 0.1 * s]} sh={false} />
    <M m={m.pumpkinL} g={sph} p={[-0.1 * s, 0.2 * s, 0.12 * s]} s={[0.12 * s, 0.08 * s, 0.1 * s]} sh={false} />
    <M m={m.stem} g={cyl} p={[0, 0.36 * s, 0]} s={[0.04 * s, 0.1 * s, 0.04 * s]} />
  </group>
);

// one brownie tray: metal tray + dark brownie squares
const BrownieTray: React.FC<{m: Mats; p: V3; r?: number}> = ({m, p, r = 0}) => (
  <group position={p} rotation={[0, r, 0]}>
    <M m={m.tray} p={[0, 0.02, 0]} s={[0.5, 0.04, 0.35]} />
    {[-0.16, 0, 0.16].map((x) => [-0.09, 0.09].map((z) => (
      <M key={x + '-' + z} m={m.brownie} p={[x, 0.06, z]} s={[0.13, 0.05, 0.13]} sh={false} />
    )))}
    <M m={m.brownieL} p={[0, 0.06, 0]} s={[0.13, 0.05, 0.13]} sh={false} />
  </group>
);

// ---------- the set ----------
const Set: React.FC<{m: Mats; f: number}> = ({m, f}) => {
  void f;
  return (
    <group>
      {/* ---- sky backdrop + ground ---- */}
      <M m={m.sky} g={plane} p={[0, 6, -2]} s={[44, 14, 1]} sh={false} rc={false} />
      <M m={m.grass} g={plane} p={[0, -0.01, 7]} s={[32, 24, 1]} r={[-Math.PI / 2, 0, 0]} sh={false} />
      <M m={m.dirt} g={plane} p={[0, 0, 7]} s={[14, 20, 1]} r={[-Math.PI / 2, 0, 0]} sh={false} />
      {/* stone path: kitchen -> yard */}
      {[5.7, 6.3, 6.9].map((z) => <M key={z} m={m.stone} p={[-1.2, 0.015, z]} s={[0.7, 0.03, 0.5]} sh={false} />)}

      {/* ---- house wall behind everything ---- */}
      <M m={m.plaster} p={[0, 1.6, 0.35]} s={[13, 3.2, 0.2]} />
      <M m={m.roof} p={[0, 3.3, 0.35]} s={[13.4, 0.25, 0.6]} sh={false} />
      <M m={m.plasterD} p={[0, 0.15, 0.48]} s={[13, 0.3, 0.05]} sh={false} />
      {/* house windows: warm glass, wood frames */}
      {[-3.5, 3.5].map((x) => <group key={x}>
        <M m={m.woodD} p={[x, 1.8, 0.48]} s={[1.1, 1.3, 0.06]} />
        <M m={m.glassWarm} g={plane} p={[x, 1.8, 0.52]} s={[0.9, 1.1, 1]} sh={false} rc={false} />
        <M m={m.woodD} p={[x, 1.8, 0.53]} s={[0.06, 1.1, 0.03]} sh={false} />
        <M m={m.woodD} p={[x, 1.8, 0.53]} s={[0.9, 0.06, 0.03]} sh={false} />
        <M m={m.woodD} p={[x, 1.1, 0.56]} s={[1.2, 0.06, 0.18]} sh={false} />
      </group>)}

      {/* ---- kitchen lean-to (dapur) back-left: plank wall + roof over the stove ---- */}
      <M m={m.kitchenWall} p={[-3.4, 1.2, 5.0]} s={[3.6, 2.4, 0.15]} />
      <M m={m.roof} p={[-3.4, 2.6, 5.3]} s={[4.0, 0.1, 1.6]} r={[0.35, 0, 0]} />
      <M m={m.woodD} p={[-5.2, 1.2, 5.0]} s={[0.16, 2.4, 0.16]} sh={false} />
      <M m={m.woodD} p={[-1.6, 1.2, 5.0]} s={[0.16, 2.4, 0.16]} sh={false} />

      {/* ---- stove (tungku): brick base + black pot, steam wisps ---- */}
      <group position={[-4.3, 0, 5.9]}>
        <M m={m.brick} p={[0, 0.35, 0]} s={[0.9, 0.7, 0.7]} />
        <M m={m.iron} p={[0, 0.72, 0]} s={[0.95, 0.06, 0.75]} />
        <M m={m.pot} g={cyl} p={[0, 0.95, 0]} s={[0.32, 0.4, 0.32]} />
        <M m={m.brass} g={cyl} p={[0, 1.16, 0]} s={[0.34, 0.03, 0.34]} sh={false} />
        <M m={m.pumpkinL} g={sph} p={[0, 1.18, 0]} s={[0.26, 0.03, 0.26]} sh={false} />
        {/* firewood under the stove */}
        {[0, 1, 2].map((i) => <M key={i} m={m.trunk} g={cyl} p={[-0.2 + i * 0.2, 0.08, 0.42]} s={[0.07, 0.5, 0.07]} r={[Math.PI / 2, 0, 0]} />)}
      </group>

      {/* ---- kitchen worktable: pumpkins + brownie trays + pumpkin flour sacks ---- */}
      <group position={[-1.9, 0, 5.9]}>
        <M m={m.wood} p={[0, 0.85, 0]} s={[1.9, 0.08, 0.85]} />
        {[[-0.85, -0.35], [0.85, -0.35], [-0.85, 0.35], [0.85, 0.35]].map(([x, z], i) => <M key={i} m={m.woodD} p={[x, 0.42, z]} s={[0.09, 0.84, 0.09]} />)}
        <M m={m.woodD} p={[0, 0.25, 0]} s={[1.7, 0.05, 0.65]} />
        {/* pumpkins on the table */}
        <Pumpkin m={m} p={[-0.65, 0.89, -0.1]} s={1} />
        <Pumpkin m={m} p={[-0.3, 0.89, 0.12]} s={0.8} />
        {/* brownie trays on the table */}
        <BrownieTray m={m} p={[0.35, 0.89, -0.08]} r={0.1} />
        <BrownieTray m={m} p={[0.45, 0.89, 0.18]} r={-0.15} />
        {/* pumpkin flour sacks under the table */}
        <M m={m.burlap} g={sph} p={[-0.55, 0.18, 0]} s={[0.28, 0.24, 0.24]} />
        <M m={m.flour} g={sph} p={[0.55, 0.16, 0]} s={[0.26, 0.22, 0.22]} />
      </group>

      {/* ---- pumpkin pile on the ground by the kitchen ---- */}
      <Pumpkin m={m} p={[-3.1, 0, 6.7]} s={1.2} />
      <Pumpkin m={m} p={[-2.6, 0, 6.9]} s={1} />
      <Pumpkin m={m} p={[-2.85, 0, 6.55]} s={0.85} />
      <Pumpkin m={m} p={[-0.9, 0, 6.8]} s={0.9} />

      {/* ---- market stall (lapak pasar) back-right: counter + awning + ELBINA sign ---- */}
      <group position={[3.1, 0, 5.7]}>
        {/* posts + counter */}
        {[-1.1, 1.1].map((x) => <M key={x} m={m.woodD} p={[x, 1.1, -0.3]} s={[0.12, 2.2, 0.12]} />)}
        {[-1.1, 1.1].map((x) => <M key={'f' + x} m={m.woodD} p={[x, 1.0, 0.45]} s={[0.12, 2.0, 0.12]} />)}
        <M m={m.wood} p={[0, 0.95, 0.1]} s={[2.4, 0.08, 0.9]} />
        <M m={m.woodD} p={[0, 0.5, 0.5]} s={[2.4, 0.9, 0.08]} />
        <M m={m.kitchenWallD} p={[0, 0.5, -0.3]} s={[2.4, 0.9, 0.08]} sh={false} />
        {/* striped awning */}
        <M m={m.awning} p={[0, 2.3, 0.15]} s={[2.7, 0.06, 1.1]} r={[0.25, 0, 0]} />
        {/* ELBINA sign board */}
        <M m={m.sign} p={[0, 1.85, 0.55]} s={[2.0, 1.0, 0.06]} sh={false} />
        {/* Elbina brownie boxes on the counter */}
        {[-0.7, -0.35, 0, 0.35].map((x, i) => (
          <group key={i} position={[x, 0.99, 0.05]}>
            <M m={m.boxCream} p={[0, 0.09, 0]} s={[0.3, 0.18, 0.24]} />
            <M m={m.boxOrange} p={[0, 0.19, 0]} s={[0.3, 0.04, 0.24]} sh={false} />
          </group>
        ))}
        <BrownieTray m={m} p={[0.75, 0.99, 0.15]} r={0.2} />
        {/* pumpkins for sale beside the stall */}
        <Pumpkin m={m} p={[-1.5, 0, 0.7]} s={1.1} />
        <Pumpkin m={m} p={[-1.15, 0, 0.9]} s={0.9} />
      </group>

      {/* ---- tree at the left of the yard ---- */}
      <group position={[-5.2, 0, 4.2]}>
        <M m={m.trunk} g={cyl} p={[0, 1.1, 0]} s={[0.18, 2.2, 0.18]} />
        <M m={m.foliage} g={sph} p={[0, 2.6, 0]} s={[1.0, 0.9, 1.0]} />
        <M m={m.foliage2} g={sph} p={[-0.6, 2.1, 0.2]} s={[0.65, 0.55, 0.65]} />
        <M m={m.foliage2} g={sph} p={[0.6, 2.2, -0.15]} s={[0.6, 0.5, 0.6]} />
      </group>

      {/* ---- grass tufts scattered on the dirt ---- */}
      {[[-3.2, 8.6], [3.4, 8.8], [-3.8, 6.4], [4.2, 6.2], [0.8, 9.4]].map(([x, z], i) => (
        <M key={i} m={m.grassD} g={cone} p={[x, 0.09, z]} s={[0.16, 0.2, 0.16]} sh={false} />
      ))}
    </group>
  );
};

export {useMats, Set};
export type {Mats};
