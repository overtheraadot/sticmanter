// ENGINE kit "becak": a village street + Otong's small backyard workshop — built for video
// 07_becakmesin (tukang becak builds a food-processing machine). This is NOT the grocery
// store and NOT mie instan's shed (gudang kecil): no shelves, no shop sign, no noodle props.
// Layout: dirt village road (characters stand at z ~7.4 on it), three plaster houses along
// the back (z ~0.4), an open-front workshop shed at the left (x -5.4..-2.4, z 3.2..5.4) with
// workbench, tools and metal parts, the finished food-processing machine in front of it,
// fruit crates, and Otong's becak (rickshaw) parked at the right (x 3.4, z 8.15).
// Low-poly 3D, flat toon materials, procedural canvas textures, dark ink outlines (same
// visual language as the other kits).
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {drawWood, drawBrick, drawSkyBack, drawAsphalt, drawBurlap} from '../../look/draw';
import type {V3} from '../../core/clock';

// ---------- materials ----------
const toon = lookToon;
const useMats = () => useMemo(() => {
  const wd = (c: string, o: any = {}, rx = 1, ry = 1) => { const t = drawWood(c, o); t.repeat.set(rx, ry); return toon({map: t}); };
  const dirt = drawAsphalt('#9a7a52'); dirt.repeat.set(10, 8);
  const brick = drawBrick('#a84a2a', '#cdbb98'); brick.repeat.set(4, 2);
  const mats = {
    dirt: toon({map: dirt}),
    grass: toon({color: '#6a8a4a'}),
    grassD: toon({color: '#5a7a3e'}),
    // houses: warm plaster + brick base
    plaster: toon({color: '#e8dcc0'}),
    plasterD: toon({color: '#d8c9a8'}),
    plaster2: toon({color: '#e0cfa8'}),
    brick: toon({map: brick}),
    roof: toon({color: '#7a3a28'}),
    roof2: toon({color: '#5a4638'}),
    roofEdge: toon({color: '#4a2c20'}),
    trim: toon({color: '#f2e3c0'}),
    // workshop shed: weathered vertical planks
    shedWall: wd('#8a6a48', {planks: 5, vertical: true, seed: 8}, 3, 1),
    shedWallD: wd('#77573a', {planks: 5, vertical: true, seed: 11}, 3, 1),
    wood: wd('#a87a48', {planks: 4, seed: 1}),
    woodD: wd('#6e4a2a', {planks: 3, seed: 2}),
    woodLight: wd('#c79a5c', {planks: 3, seed: 14}),
    stone: toon({color: '#b8ad98'}),
    iron: toon({color: '#2e2a33'}),
    steel: toon({color: '#8a8f96'}),
    steelD: toon({color: '#5e636a'}),
    brass: toon({color: '#b8a04a'}),
    copper: toon({color: '#b0703a'}),
    pot: toon({color: '#3a3a42'}),
    foliage: toon({color: '#5a7a3a'}),
    foliage2: toon({color: '#6a8a4a'}),
    trunk: toon({color: '#6b4a2a'}),
    burlap: toon({map: drawBurlap()}),
    glassWarm: new THREE.MeshBasicMaterial({color: new THREE.Color(1.6, 1.25, 0.6), toneMapped: true}),
    sky: new THREE.MeshBasicMaterial({map: drawSkyBack(), fog: false}),
    blob: new THREE.MeshBasicMaterial({color: '#000', transparent: true, opacity: 0.25, depthWrite: false}),
    // becak + machine + fruit
    canopy: toon({color: '#a83a2a'}),
    seatRed: toon({color: '#7a2a20'}),
    tire: toon({color: '#1e1a20'}),
    spoke: toon({color: '#c8c0b0'}),
    frameGreen: toon({color: '#2a6a4a'}),
    fruit: toon({color: '#e88030'}),
    fruit2: toon({color: '#f2b234'}),
    juice: toon({color: '#e8a020'}),
    jarGlass: toon({color: '#cfe0d8'}),
  };
  return mats;
}, []);
type Mats = ReturnType<typeof useMats>;

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1), circ = new THREE.CircleGeometry(1, 24), sph = new THREE.SphereGeometry(1, 10, 8), cone = new THREE.CylinderGeometry(0.3, 1, 1, 18, 1, true);

// ---------- mesh helpers (same pattern as the grocery / shed kits) ----------
const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;
const Tb: React.FC<{a: V3; b: V3; r?: number; m: THREE.Material; sq?: boolean}> = ({a, b, r = 0.012, m, sq}) => {
  const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  return <mesh geometry={sq ? box : cyl} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={sq ? [r * 2, len, r * 2] : [r, len, r]} castShadow />;
};

// ---------- the becak (rickshaw): 3 wheels, passenger seat + canopy, handlebar, pedals.
// Faces -x (front wheel at -x). Group origin at the middle of the seat. ----------
const Becak: React.FC<{m: Mats; p: V3}> = ({m, p}) => (
  <group position={p}>
    {/* rear wheels (r 0.42) + front wheel (r 0.34): discs in the x-y plane, axle along z */}
    {[-0.5, 0.5].map((z) => (
      <group key={z}>
        <M m={m.tire} g={cyl} p={[0.55, 0.42, z]} s={[0.42, 0.06, 0.42]} r={[Math.PI / 2, 0, 0]} />
        <M m={m.spoke} g={cyl} p={[0.55, 0.42, z]} s={[0.3, 0.07, 0.3]} r={[Math.PI / 2, 0, 0]} sh={false} />
        <M m={m.brass} g={cyl} p={[0.55, 0.42, z]} s={[0.07, 0.08, 0.07]} r={[Math.PI / 2, 0, 0]} sh={false} />
      </group>
    ))}
    <M m={m.tire} g={cyl} p={[-0.78, 0.34, 0]} s={[0.34, 0.06, 0.34]} r={[Math.PI / 2, 0, 0]} />
    <M m={m.spoke} g={cyl} p={[-0.78, 0.34, 0]} s={[0.24, 0.07, 0.24]} r={[Math.PI / 2, 0, 0]} sh={false} />
    {/* frame tubes: front fork -> seat, seat -> rear axle */}
    <Tb a={[-0.78, 0.34, 0]} b={[0.55, 0.42, 0]} r={0.035} m={m.frameGreen} />
    <Tb a={[-0.78, 0.34, 0]} b={[-0.55, 0.95, 0]} r={0.03} m={m.frameGreen} />
    <Tb a={[0.55, 0.42, -0.5]} b={[0.55, 0.42, 0.5]} r={0.03} m={m.frameGreen} />
    {/* passenger seat + backrest + footrest */}
    <M m={m.seatRed} p={[0.55, 0.62, 0]} s={[0.75, 0.12, 1.0]} />
    <M m={m.seatRed} p={[0.95, 0.95, 0]} s={[0.1, 0.55, 1.0]} r={[0, 0, -0.12]} />
    <M m={m.woodD} p={[0.05, 0.3, 0]} s={[0.5, 0.05, 0.9]} />
    {/* canopy on 4 posts */}
    {[[-0.85, -0.45], [-0.85, 0.45], [0.15, -0.45], [0.15, 0.45]].map(([x, z], i) => (
      <M key={i} m={m.frameGreen} p={[0.55 + x, 1.1, z]} s={[0.05, 0.9, 0.05]} sh={false} />
    ))}
    <M m={m.canopy} p={[0.12, 1.58, 0]} s={[1.15, 0.06, 1.15]} r={[0, 0, 0.08]} />
    {/* handlebar + grips, pedal crank */}
    <M m={m.iron} g={cyl} p={[-0.82, 1.0, 0]} s={[0.03, 0.7, 0.03]} r={[Math.PI / 2, 0, 0]} />
    <M m={m.woodD} g={cyl} p={[-0.82, 1.0, -0.38]} s={[0.045, 0.14, 0.045]} r={[Math.PI / 2, 0, 0]} sh={false} />
    <M m={m.woodD} g={cyl} p={[-0.82, 1.0, 0.38]} s={[0.045, 0.14, 0.045]} r={[Math.PI / 2, 0, 0]} sh={false} />
    <M m={m.iron} g={cyl} p={[-0.35, 0.35, 0.18]} s={[0.02, 0.3, 0.02]} r={[Math.PI / 2, 0, 0]} />
    <M m={m.woodD} p={[-0.35, 0.35, 0.36]} s={[0.12, 0.05, 0.05]} sh={false} />
    <M m={m.woodD} p={[-0.35, 0.35, -0.02]} s={[0.12, 0.05, 0.05]} sh={false} />
  </group>
);

// ---------- the food-processing machine: steel body, hopper, crank wheel, chute, jars.
// Group origin at its base centre. ----------
const Machine: React.FC<{m: Mats; p: V3}> = ({m, p}) => (
  <group position={p}>
    {/* legs + body */}
    {[[-0.35, -0.22], [0.35, -0.22], [-0.35, 0.22], [0.35, 0.22]].map(([x, z], i) => (
      <M key={i} m={m.iron} p={[x, 0.15, z]} s={[0.07, 0.3, 0.07]} />
    ))}
    <M m={m.steel} p={[0, 0.65, 0]} s={[0.9, 0.7, 0.6]} />
    <M m={m.steelD} p={[0, 0.32, 0]} s={[0.94, 0.08, 0.64]} sh={false} />
    <M m={m.brass} p={[0, 1.02, 0]} s={[0.94, 0.05, 0.64]} sh={false} />
    {/* hopper: wide top, narrow throat */}
    <M m={m.steelD} g={cyl} p={[0, 1.22, 0]} s={[0.34, 0.35, 0.34]} />
    <M m={m.copper} g={cyl} p={[0, 1.42, 0]} s={[0.36, 0.03, 0.36]} sh={false} />
    {/* crank wheel on the +x side + handle knob */}
    <M m={m.iron} g={cyl} p={[0.5, 0.7, 0]} s={[0.3, 0.06, 0.3]} r={[0, 0, Math.PI / 2]} />
    <M m={m.brass} g={cyl} p={[0.5, 0.7, 0]} s={[0.07, 0.08, 0.07]} r={[0, 0, Math.PI / 2]} sh={false} />
    <M m={m.woodD} g={cyl} p={[0.56, 0.92, 0]} s={[0.04, 0.12, 0.04]} sh={false} />
    {/* outlet chute at the front (+z) + jar under it */}
    <M m={m.steelD} p={[0, 0.42, 0.36]} s={[0.22, 0.14, 0.2]} r={[0.35, 0, 0]} />
    <M m={m.jarGlass} g={cyl} p={[0, 0.14, 0.48]} s={[0.09, 0.22, 0.09]} />
    <M m={m.juice} g={cyl} p={[0, 0.1, 0.48]} s={[0.075, 0.12, 0.075]} sh={false} />
    {/* jars of juice / jam on a crate beside the machine */}
    <M m={m.wood} p={[0.85, 0.15, 0.25]} s={[0.5, 0.3, 0.4]} />
    <M m={m.jarGlass} g={cyl} p={[0.72, 0.42, 0.18]} s={[0.09, 0.2, 0.09]} />
    <M m={m.juice} g={cyl} p={[0.72, 0.38, 0.18]} s={[0.075, 0.12, 0.075]} sh={false} />
    <M m={m.jarGlass} g={cyl} p={[0.98, 0.42, 0.32]} s={[0.09, 0.2, 0.09]} />
    <M m={m.fruit2} g={cyl} p={[0.98, 0.38, 0.32]} s={[0.075, 0.12, 0.075]} sh={false} />
  </group>
);

// ---------- the set ----------
const Set: React.FC<{m: Mats; f: number}> = ({m}) => {
  // three village houses along the back (z 0.4): plaster walls, tile roofs, doors + windows
  const houses: {x: number; roof: any; wall: any}[] = [
    {x: -4.6, roof: m.roof, wall: m.plaster},
    {x: 0, roof: m.roof2, wall: m.plaster2},
    {x: 4.6, roof: m.roof, wall: m.plaster},
  ];
  return (
    <group>
      {/* ---- sky backdrop + ground: grass yard + dirt village road ---- */}
      <M m={m.sky} g={plane} p={[0, 6, -2]} s={[44, 14, 1]} sh={false} rc={false} />
      <M m={m.grass} g={plane} p={[0, -0.01, 5]} s={[32, 26, 1]} r={[-Math.PI / 2, 0, 0]} sh={false} />
      <M m={m.dirt} g={plane} p={[0, 0, 8]} s={[16, 7, 1]} r={[-Math.PI / 2, 0, 0]} sh={false} />
      {/* stone path: houses -> road */}
      {[5.7, 6.3, 6.9].map((z) => <M key={z} m={m.stone} p={[0, 0.015, z]} s={[0.7, 0.03, 0.5]} sh={false} />)}

      {/* ---- houses row ---- */}
      {houses.map((h, i) => (
        <group key={i} position={[h.x, 0, 0]}>
          <M m={h.wall} p={[0, 1.3, 0.4]} s={[3.4, 2.6, 0.2]} />
          <M m={m.brick} p={[0, 0.25, 0.52]} s={[3.4, 0.5, 0.05]} sh={false} />
          <M m={h.roof} p={[0, 2.85, 0.4]} s={[3.8, 0.18, 1.1]} r={[0.18, 0, 0]} />
          <M m={m.roofEdge} p={[0, 2.98, 0.4]} s={[3.9, 0.1, 0.2]} sh={false} />
          {/* door + windows */}
          <M m={m.woodD} p={[-0.7, 0.85, 0.52]} s={[0.8, 1.7, 0.06]} />
          <M m={m.brass} g={sph} p={[-0.38, 0.85, 0.56]} s={[0.04, 0.04, 0.04]} sh={false} />
          <M m={m.woodD} p={[0.85, 1.5, 0.52]} s={[0.9, 0.9, 0.06]} />
          <M m={m.glassWarm} g={plane} p={[0.85, 1.5, 0.56]} s={[0.7, 0.7, 1]} sh={false} rc={false} />
          <M m={m.woodD} p={[0.85, 1.5, 0.57]} s={[0.05, 0.7, 0.03]} sh={false} />
          <M m={m.woodD} p={[0.85, 1.5, 0.57]} s={[0.7, 0.05, 0.03]} sh={false} />
        </group>
      ))}

      {/* ---- workshop shed, open front (x -5.4..-2.4, z 3.2..5.4) ---- */}
      <M m={m.shedWall} p={[-3.9, 1.45, 3.2]} s={[3.0, 2.9, 0.15]} />
      <M m={m.shedWallD} p={[-5.4, 1.45, 4.3]} s={[0.15, 2.9, 2.2]} />
      <M m={m.shedWallD} p={[-2.4, 1.45, 4.3]} s={[0.15, 2.9, 2.2]} />
      <M m={m.shedWall} p={[-3.9, 2.7, 3.2]} s={[3.0, 0.6, 0.12]} />
      {/* gable roof: two slabs meeting at the ridge (z 4.3, y 3.15) */}
      <M m={m.roof2} p={[-3.9, 2.78, 4.95]} s={[3.5, 0.1, 1.5]} r={[0.55, 0, 0]} />
      <M m={m.roof2} p={[-3.9, 2.78, 3.65]} s={[3.5, 0.1, 1.5]} r={[-0.55, 0, 0]} />
      <M m={m.roofEdge} p={[-3.9, 3.18, 4.3]} s={[3.6, 0.12, 0.18]} />
      {[-5.4, -2.4].map((x) => <M key={x} m={m.woodD} p={[x, 1.45, 5.48]} s={[0.16, 2.9, 0.06]} sh={false} />)}
      {/* tools hanging on the shed back wall (visible through the open front) */}
      <M m={m.iron} p={[-4.6, 1.9, 3.32]} s={[0.22, 0.1, 0.04]} sh={false} />
      <M m={m.woodD} p={[-4.6, 1.6, 3.32]} s={[0.05, 0.55, 0.04]} sh={false} />
      <M m={m.steel} p={[-4.2, 1.85, 3.32]} s={[0.06, 0.5, 0.04]} sh={false} />
      <M m={m.steel} p={[-3.9, 1.8, 3.32]} s={[0.3, 0.06, 0.04]} sh={false} />
      <M m={m.copper} g={cyl} p={[-3.4, 1.7, 3.34]} s={[0.12, 0.12, 0.04]} r={[Math.PI / 2, 0, 0]} sh={false} />

      {/* ---- workbench in front of the shed + tools and metal parts on it ---- */}
      <group position={[-3.9, 0, 6.1]}>
        <M m={m.wood} p={[0, 0.85, 0]} s={[1.6, 0.08, 0.75]} />
        {[[-0.7, -0.3], [0.7, -0.3], [-0.7, 0.3], [0.7, 0.3]].map(([x, z], i) => <M key={i} m={m.woodD} p={[x, 0.42, z]} s={[0.09, 0.84, 0.09]} />)}
        <M m={m.woodD} p={[0, 0.25, 0]} s={[1.4, 0.05, 0.6]} />
        {/* hammer + wrench on the bench */}
        <M m={m.woodD} g={cyl} p={[-0.4, 0.92, 0.1]} s={[0.03, 0.35, 0.03]} r={[0, 0, Math.PI / 2]} />
        <M m={m.iron} p={[-0.22, 0.92, 0.1]} s={[0.12, 0.08, 0.05]} sh={false} />
        <M m={m.steel} p={[0.3, 0.92, -0.1]} s={[0.3, 0.04, 0.07]} sh={false} />
        {/* metal pipes stacked under the bench + gear discs leaning on the shed */}
        <M m={m.steel} g={cyl} p={[0, 0.12, 0]} s={[0.07, 0.9, 0.07]} r={[0, 0, Math.PI / 2]} />
        <M m={m.steelD} g={cyl} p={[0, 0.26, 0]} s={[0.06, 0.9, 0.06]} r={[0, 0, Math.PI / 2]} />
        {/* glass jars: the little lab */}
        <M m={m.jarGlass} g={cyl} p={[0.55, 0.98, 0.15]} s={[0.09, 0.18, 0.09]} />
        <M m={m.juice} g={cyl} p={[0.55, 0.94, 0.15]} s={[0.075, 0.1, 0.075]} sh={false} />
        <M m={m.jarGlass} g={cyl} p={[0.55, 0.98, -0.15]} s={[0.09, 0.18, 0.09]} />
        <M m={m.fruit2} g={cyl} p={[0.55, 0.94, -0.15]} s={[0.075, 0.1, 0.075]} sh={false} />
      </group>
      {/* gear discs + pipe stack beside the shed */}
      <M m={m.steelD} g={cyl} p={[-5.7, 0.35, 5.9]} s={[0.35, 0.05, 0.35]} r={[0.5, 0, 0]} />
      <M m={m.steel} g={cyl} p={[-5.75, 0.3, 6.3]} s={[0.28, 0.05, 0.28]} r={[0.5, 0, 0]} />
      <M m={m.steel} g={cyl} p={[-5.6, 0.12, 6.5]} s={[0.06, 1.1, 0.06]} r={[0, 0, Math.PI / 2]} />
      <M m={m.copper} g={cyl} p={[-5.6, 0.24, 6.5]} s={[0.05, 1.1, 0.05]} r={[0, 0, Math.PI / 2]} />

      {/* ---- the finished machine (in front of the workshop) + the becak (right, on the road
           behind the character line so it never occludes a face) ---- */}
      <Machine m={m} p={[-1.2, 0, 6.35]} />
      <Becak m={m} p={[3.4, 0, 6.6]} />

      {/* ---- fruit crates: harvest for the machine ---- */}
      <group position={[1.6, 0, 6.7]}>
        <M m={m.wood} p={[0, 0.15, 0]} s={[0.55, 0.3, 0.4]} />
        {[[-0.15, -0.08], [0.05, 0.05], [0.16, -0.1], [-0.02, -0.12], [0.12, 0.12]].map(([x, z], i) => (
          <M key={i} m={m.fruit} g={sph} p={[x, 0.36, z]} s={[0.09, 0.09, 0.09]} sh={false} />
        ))}
      </group>
      <group position={[2.3, 0, 6.95]}>
        <M m={m.wood} p={[0, 0.15, 0]} s={[0.55, 0.3, 0.4]} />
        {[[-0.12, 0.05], [0.08, -0.08], [0.15, 0.08]].map(([x, z], i) => (
          <M key={i} m={m.fruit2} g={sph} p={[x, 0.36, z]} s={[0.09, 0.09, 0.09]} sh={false} />
        ))}
      </group>
      <M m={m.burlap} g={sph} p={[1.15, 0.16, 7.0]} s={[0.26, 0.22, 0.22]} />

      {/* ---- trees + grass tufts ---- */}
      <group position={[-6.2, 0, 6.2]}>
        <M m={m.trunk} g={cyl} p={[0, 1.1, 0]} s={[0.18, 2.2, 0.18]} />
        <M m={m.foliage} g={sph} p={[0, 2.6, 0]} s={[1.0, 0.9, 1.0]} />
        <M m={m.foliage2} g={sph} p={[-0.6, 2.1, 0.2]} s={[0.65, 0.55, 0.65]} />
        <M m={m.foliage2} g={sph} p={[0.6, 2.2, -0.15]} s={[0.6, 0.5, 0.6]} />
      </group>
      <group position={[5.9, 0, 5.0]}>
        <M m={m.trunk} g={cyl} p={[0, 1.0, 0]} s={[0.16, 2.0, 0.16]} />
        <M m={m.foliage2} g={sph} p={[0, 2.4, 0]} s={[0.9, 0.8, 0.9]} />
        <M m={m.foliage} g={sph} p={[0.55, 2.0, 0.15]} s={[0.55, 0.45, 0.55]} />
      </group>
      {[[-3.2, 9.4], [4.6, 9.6], [-2.2, 5.9], [4.4, 6.0], [0.9, 9.8]].map(([x, z], i) => (
        <M key={i} m={m.grassD} g={cone} p={[x, 0.09, z]} s={[0.16, 0.2, 0.16]} sh={false} />
      ))}
    </group>
  );
};

export {useMats, Set};
export type {Mats};
