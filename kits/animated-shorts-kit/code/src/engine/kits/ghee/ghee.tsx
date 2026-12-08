// ENGINE kit "ghee": a Gujarat village dairy yard — Otong's cow herd and humble
// hand-churn dairy shed. Built for video 09_ghee. This is NOT the grocery store,
// NOT the shed backyard (mie instan), NOT the sawah: no shelves, no shop sign, no
// street, no cars, no rice plots. Low-poly 3D with flat toon materials, procedural
// canvas textures and dark ink outlines (same visual language as the other kits).
// Layout: characters stand at z ~7.4, y = 0; the open-front dairy shed sits behind
// them (z 3.3..5.3); village huts and trees at the back (z -0.8..1.2); the Gir cow
// herd grazes at the sides (x <= -2.8 or x >= 2.8, z 4.2..6.5) so no cow ever
// blocks the characters or the camera. Churn, ghee jars, milk cans and the bicycle
// are props in front of the shed (z 6.7..7.0), clear of the characters' walk lane.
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
    // dairy shed: weathered vertical planks + mud-plaster back wall
    shedWall: wd('#8a6a48', {planks: 5, vertical: true, seed: 8}, 3, 1),
    shedWallD: wd('#77573a', {planks: 5, vertical: true, seed: 11}, 3, 1),
    plaster: toon({color: '#e8dcc0'}),
    plasterD: toon({color: '#d8c9a8'}),
    thatch: toon({color: '#c8a860'}),
    thatchD: toon({color: '#a88848'}),
    wood: wd('#a87a48', {planks: 4, seed: 1}),
    woodD: wd('#6e4a2a', {planks: 3, seed: 2}),
    woodLight: wd('#c79a5c', {planks: 3, seed: 14}),
    roof: toon({color: '#5a4638'}),
    roofEdge: toon({color: '#4a382c'}),
    brick: toon({map: brick}),
    trim: toon({color: '#f2e3c0'}),
    stone: toon({color: '#b8ad98'}),
    iron: toon({color: '#2e2a33'}),
    brass: toon({color: '#b8a04a'}),
    pot: toon({color: '#3a3a42'}),
    // Gir cows: white / light grey hide, darker muzzle + horns
    cow: toon({color: '#e8e2d4'}),
    cowD: toon({color: '#d8d0bc'}),
    cowMuzzle: toon({color: '#b8a888'}),
    cowHorn: toon({color: '#e0d8c0'}),
    cowDark: toon({color: '#241726'}),
    cowUdder: toon({color: '#d8a8a0'}),
    // ghee jars: golden ghee + turmeric / rose / saffron variants
    ghee: toon({color: '#d8a028'}),
    gheeTurmeric: toon({color: '#e8b820'}),
    gheeRose: toon({color: '#d88a9a'}),
    gheeSaffron: toon({color: '#e87820'}),
    gheePlain: toon({color: '#c89848'}),
    jarGlass: toon({color: '#f2e3a0'}),
    milk: toon({color: '#c8ccd0'}),
    milkD: toon({color: '#9aa0a8'}),
    hay: toon({color: '#d8b860'}),
    hayD: toon({color: '#b89848'}),
    foliage: toon({color: '#5a7a3a'}),
    foliage2: toon({color: '#6a8a4a'}),
    trunk: toon({color: '#6b4a2a'}),
    burlap: toon({map: drawBurlap()}),
    sky: new THREE.MeshBasicMaterial({map: drawSkyBack(), fog: false}),
    blob: new THREE.MeshBasicMaterial({color: '#000', transparent: true, opacity: 0.25, depthWrite: false}),
  };
  return mats;
}, []);
type Mats = ReturnType<typeof useMats>;

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1), circ = new THREE.CircleGeometry(1, 24), sph = new THREE.SphereGeometry(1, 10, 8), cone = new THREE.CylinderGeometry(0.3, 1, 1, 18, 1, true), torus = new THREE.TorusGeometry(1, 0.07, 8, 24);

// ---------- mesh helpers (same pattern as the shed / sawah kits) ----------
const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;
const Tb: React.FC<{a: V3; b: V3; r?: number; m: THREE.Material; sq?: boolean}> = ({a, b, r = 0.012, m, sq}) => {
  const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  return <mesh geometry={sq ? box : cyl} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={sq ? [r * 2, len, r * 2] : [r, len, r]} castShadow />;
};

// ---------- Gir cow: humped white cow, ~1.5 m long, faces +x, origin at ground centre ----------
const Cow: React.FC<{m: Mats; p: V3; ry?: number; s?: number; f: number; ph?: number}> = ({m, p, ry = 0, s = 1, f, ph = 0}) => (
  <group position={p} rotation={[0, ry, 0]} scale={[s, s, s]}>
    {/* body + hump */}
    <M m={m.cow} g={sph} p={[0, 0.95, 0]} s={[0.85, 0.42, 0.45]} />
    <M m={m.cow} g={sph} p={[0.42, 1.28, 0]} s={[0.28, 0.22, 0.26]} />
    {/* head + muzzle + horns + ears */}
    <M m={m.cowD} p={[0.85, 1.15, 0]} s={[0.4, 0.42, 0.42]} />
    <M m={m.cowMuzzle} p={[1.06, 1.02, 0]} s={[0.22, 0.2, 0.3]} />
    <M m={m.cowHorn} g={cone} p={[0.78, 1.44, 0.18]} s={[0.06, 0.22, 0.06]} r={[0, 0, -0.35]} />
    <M m={m.cowHorn} g={cone} p={[0.78, 1.44, -0.18]} s={[0.06, 0.22, 0.06]} r={[0, 0, -0.35]} />
    <M m={m.cowD} p={[0.68, 1.32, 0.28]} s={[0.16, 0.06, 0.1]} r={[0.2, 0, 0]} />
    <M m={m.cowD} p={[0.68, 1.32, -0.28]} s={[0.16, 0.06, 0.1]} r={[-0.2, 0, 0]} />
    <M m={m.cowDark} g={sph} p={[1.04, 1.24, 0.2]} s={[0.035, 0.035, 0.035]} sh={false} />
    <M m={m.cowDark} g={sph} p={[1.04, 1.24, -0.2]} s={[0.035, 0.035, 0.035]} sh={false} />
    {/* legs */}
    {[[0.55, 0.25], [0.55, -0.25], [-0.55, 0.25], [-0.55, -0.25]].map(([x, z], i) => (
      <M key={i} m={m.cowD} g={cyl} p={[x, 0.32, z]} s={[0.07, 0.65, 0.07]} />
    ))}
    {/* tail: gentle swish with f */}
    <group position={[-0.85, 0.95, 0]} rotation={[0, 0, Math.sin(f * 0.08 + ph) * 0.18]}>
      <M m={m.cowD} g={cyl} p={[0, -0.35, 0]} s={[0.03, 0.7, 0.03]} />
      <M m={m.cowDark} g={sph} p={[0, -0.72, 0]} s={[0.07, 0.1, 0.07]} />
    </group>
    {/* udder */}
    <M m={m.cowUdder} g={sph} p={[0.1, 0.6, 0]} s={[0.16, 0.12, 0.16]} sh={false} />
  </group>
);

// ---------- village hut: plaster walls + thatch cone roof ----------
const Hut: React.FC<{m: Mats; p: V3; s?: number; ry?: number}> = ({m, p, s = 1, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]} scale={[s, s, s]}>
    <M m={m.plaster} p={[0, 0.95, 0]} s={[2.2, 1.9, 0.12]} />
    <M m={m.plasterD} p={[-1.1, 0.95, 0.9]} s={[0.12, 1.9, 1.8]} />
    <M m={m.plasterD} p={[1.1, 0.95, 0.9]} s={[0.12, 1.9, 1.8]} />
    <M m={m.plaster} p={[0, 0.95, 1.8]} s={[2.2, 1.9, 0.12]} />
    <M m={m.woodD} p={[0, 0.85, 1.87]} s={[0.7, 1.7, 0.06]} />
    <M m={m.thatch} g={cone} p={[0, 2.5, 0.9]} s={[1.9, 1.3, 1.9]} />
    <M m={m.thatchD} g={cone} p={[0, 2.15, 0.9]} s={[2.0, 0.35, 2.0]} />
  </group>
);

// ---------- the set ----------
const Set: React.FC<{m: Mats; f: number}> = ({m, f}) => {
  return (
    <group>
      {/* ---- sky backdrop + ground ---- */}
      <M m={m.sky} g={plane} p={[0, 6, -2]} s={[44, 14, 1]} sh={false} rc={false} />
      <M m={m.grass} g={plane} p={[0, -0.01, 7]} s={[32, 24, 1]} r={[-Math.PI / 2, 0, 0]} sh={false} />
      <M m={m.dirt} g={plane} p={[0, 0, 7]} s={[14, 20, 1]} r={[-Math.PI / 2, 0, 0]} sh={false} />
      {/* stone path: shed -> yard */}
      {[5.7, 6.3, 6.9].map((z) => <M key={z} m={m.stone} p={[-1.2, 0.015, z]} s={[0.7, 0.03, 0.5]} sh={false} />)}

      {/* ---- village huts at the back ---- */}
      <Hut m={m} p={[-4.6, 0, 1.0]} />
      <Hut m={m} p={[4.8, 0, 0.6]} s={1.1} ry={0.15} />
      <Hut m={m} p={[1.2, 0, -0.9]} s={0.85} ry={-0.1} />

      {/* ---- trees ---- */}
      <group position={[-6.2, 0, 2.2]}>
        <M m={m.trunk} g={cyl} p={[0, 1.1, 0]} s={[0.18, 2.2, 0.18]} />
        <M m={m.foliage} g={sph} p={[0, 2.6, 0]} s={[1.0, 0.9, 1.0]} />
        <M m={m.foliage2} g={sph} p={[-0.6, 2.1, 0.2]} s={[0.65, 0.55, 0.65]} />
        <M m={m.foliage2} g={sph} p={[0.6, 2.2, -0.15]} s={[0.6, 0.5, 0.6]} />
      </group>
      <group position={[6.4, 0, 1.8]}>
        <M m={m.trunk} g={cyl} p={[0, 1.0, 0]} s={[0.16, 2.0, 0.16]} />
        <M m={m.foliage2} g={sph} p={[0, 2.4, 0]} s={[0.9, 0.8, 0.9]} />
        <M m={m.foliage} g={sph} p={[0.5, 2.0, 0.15]} s={[0.55, 0.45, 0.55]} />
      </group>

      {/* ---- the dairy shed (open front): back wall z 3.3, side walls, roof, posts ---- */}
      <M m={m.shedWall} p={[0, 1.45, 3.3]} s={[4.8, 2.9, 0.15]} />
      <M m={m.shedWallD} p={[-2.4, 1.45, 4.3]} s={[0.15, 2.9, 2.0]} />
      <M m={m.shedWallD} p={[2.4, 1.45, 4.3]} s={[0.15, 2.9, 2.0]} />
      {/* gable roof: two slabs meeting at the ridge (z 4.3, y 3.15) */}
      <M m={m.roof} p={[0, 2.78, 4.95]} s={[5.3, 0.1, 1.5]} r={[0.55, 0, 0]} />
      <M m={m.roof} p={[0, 2.78, 3.65]} s={[5.3, 0.1, 1.5]} r={[-0.55, 0, 0]} />
      <M m={m.roofEdge} p={[0, 3.18, 4.3]} s={[5.4, 0.12, 0.18]} />
      {/* front posts + base trim */}
      {[-2.4, 2.4].map((x) => <M key={x} m={m.woodD} p={[x, 1.45, 5.3]} s={[0.16, 2.9, 0.16]} sh={false} />)}
      <M m={m.woodD} p={[0, 0.08, 5.3]} s={[4.8, 0.16, 0.06]} sh={false} />
      {/* shelf with ghee jars on the back wall, inside the shed */}
      <M m={m.wood} p={[-1.2, 1.15, 3.45]} s={[1.8, 0.07, 0.4]} />
      {[[-1.9, m.ghee], [-1.55, m.gheeTurmeric], [-1.2, m.gheeRose], [-0.85, m.gheeSaffron], [-0.5, m.gheePlain]].map(([x, mat], i) => (
        <group key={i}>
          <M m={mat as THREE.Material} g={cyl} p={[x as number, 1.3, 3.45]} s={[0.09, 0.18, 0.09]} />
          <M m={m.woodD} g={cyl} p={[x as number, 1.4, 3.45]} s={[0.095, 0.03, 0.095]} sh={false} />
        </group>
      ))}
      {/* milk cans inside the shed */}
      <M m={m.milk} g={cyl} p={[1.6, 0.35, 3.9]} s={[0.22, 0.7, 0.22]} />
      <M m={m.milkD} g={cyl} p={[1.6, 0.72, 3.9]} s={[0.24, 0.05, 0.24]} sh={false} />
      <M m={m.milk} g={cyl} p={[2.05, 0.3, 4.1]} s={[0.2, 0.6, 0.2]} />
      <M m={m.milkD} g={cyl} p={[2.05, 0.62, 4.1]} s={[0.22, 0.05, 0.22]} sh={false} />
      {/* hay bales inside the shed */}
      <M m={m.hay} g={sph} p={[-1.9, 0.25, 4.0]} s={[0.45, 0.3, 0.4]} />
      <M m={m.hayD} g={sph} p={[-1.5, 0.2, 4.3]} s={[0.35, 0.25, 0.32]} />

      {/* ---- hand churn (Bilona): wooden pot + churn stick, in front of the shed ---- */}
      <group position={[1.0, 0, 6.8]}>
        <M m={m.wood} g={cyl} p={[0, 0.28, 0]} s={[0.3, 0.55, 0.3]} />
        <M m={m.woodD} g={cyl} p={[0, 0.57, 0]} s={[0.32, 0.04, 0.32]} sh={false} />
        <M m={m.woodLight} g={cyl} p={[0, 1.0, 0]} s={[0.035, 1.0, 0.035]} />
        <M m={m.woodD} g={cyl} p={[0, 0.62, 0]} s={[0.16, 0.05, 0.16]} r={[0, 0, Math.PI / 2]} />
        <M m={m.ghee} g={cyl} p={[0, 0.5, 0]} s={[0.24, 0.03, 0.24]} sh={false} />
      </group>
      {/* stool beside the churn */}
      <M m={m.woodD} g={cyl} p={[0.35, 0.22, 7.0]} s={[0.2, 0.44, 0.2]} />
      <M m={m.wood} g={cyl} p={[0.35, 0.45, 7.0]} s={[0.24, 0.05, 0.24]} sh={false} />

      {/* ---- ghee jars bench: the 40 variants, in front of the shed ---- */}
      <group position={[-1.6, 0, 6.7]}>
        <M m={m.wood} p={[0, 0.55, 0]} s={[1.7, 0.08, 0.7]} />
        {[[-0.7, -0.22], [0.7, -0.22], [-0.7, 0.22], [0.7, 0.22]].map(([x, z], i) => <M key={i} m={m.woodD} p={[x, 0.27, z]} s={[0.08, 0.54, 0.08]} />)}
        {[[-0.6, m.ghee], [-0.3, m.gheeTurmeric], [0, m.gheeRose], [0.3, m.gheeSaffron], [0.6, m.gheePlain], [-0.45, m.gheeTurmeric], [0.45, m.ghee]].map(([x, mat], i) => (
          <group key={i}>
            <M m={mat as THREE.Material} g={cyl} p={[x as number, 0.68, i % 2 === 0 ? -0.15 : 0.15]} s={[0.09, 0.17, 0.09]} />
            <M m={m.woodD} g={cyl} p={[x as number, 0.78, i % 2 === 0 ? -0.15 : 0.15]} s={[0.095, 0.03, 0.095]} sh={false} />
          </group>
        ))}
      </group>

      {/* ---- bicycle (door-to-door): two wheels + frame + front basket with jars ---- */}
      <group position={[2.2, 0, 6.6]} rotation={[0, -0.35, 0]}>
        <M m={m.iron} g={torus} p={[-0.55, 0.34, 0]} s={[0.34, 0.34, 0.34]} r={[0, Math.PI / 2, 0]} />
        <M m={m.iron} g={torus} p={[0.55, 0.34, 0]} s={[0.34, 0.34, 0.34]} r={[0, Math.PI / 2, 0]} />
        <Tb a={[-0.55, 0.34, 0]} b={[0, 0.35, 0]} r={0.025} m={m.iron} />
        <Tb a={[0.55, 0.34, 0]} b={[0, 0.35, 0]} r={0.025} m={m.iron} />
        <Tb a={[0, 0.35, 0]} b={[-0.15, 0.85, 0]} r={0.025} m={m.iron} />
        <Tb a={[0, 0.35, 0]} b={[0.5, 0.9, 0]} r={0.025} m={m.iron} />
        <Tb a={[-0.15, 0.85, 0]} b={[0.5, 0.9, 0]} r={0.022} m={m.iron} />
        <M m={m.woodD} p={[-0.18, 0.88, 0]} s={[0.22, 0.05, 0.12]} />
        <Tb a={[0.5, 0.9, -0.2]} b={[0.5, 0.9, 0.2]} r={0.02} m={m.iron} />
        <M m={m.woodLight} p={[0.62, 0.62, 0]} s={[0.22, 0.22, 0.3]} />
        <M m={m.ghee} g={cyl} p={[0.62, 0.76, -0.07]} s={[0.06, 0.1, 0.06]} sh={false} />
        <M m={m.gheeTurmeric} g={cyl} p={[0.62, 0.76, 0.07]} s={[0.06, 0.1, 0.06]} sh={false} />
      </group>

      {/* ---- the Gir cow herd (sides only, never in the walk lane) ---- */}
      <Cow m={m} p={[-3.6, 0, 4.6]} ry={-1.2} f={f} ph={0} />
      <Cow m={m} p={[-4.9, 0, 5.7]} ry={2.6} s={1.05} f={f} ph={2} />
      <Cow m={m} p={[-3.0, 0, 6.0]} ry={-0.6} s={0.85} f={f} ph={4} />
      <Cow m={m} p={[3.9, 0, 4.4]} ry={1.1} f={f} ph={1} />
      <Cow m={m} p={[5.1, 0, 5.5]} ry={-2.4} s={0.95} f={f} ph={3} />
      <Cow m={m} p={[3.5, 0, 6.2]} ry={0.5} s={0.8} f={f} ph={5} />

      {/* ---- haystack ---- */}
      <group position={[-3.4, 0, 6.3]}>
        <M m={m.hay} g={cone} p={[0, 0.55, 0]} s={[1.1, 1.1, 1.1]} />
        <M m={m.hayD} g={cone} p={[0, 0.25, 0]} s={[1.15, 0.5, 1.15]} />
      </group>

      {/* ---- grass tufts scattered on the dirt ---- */}
      {[[-3.2, 8.6], [3.4, 8.8], [-3.8, 6.4], [4.2, 6.2], [0.8, 9.4], [-5.2, 7.6], [5.4, 7.8]].map(([x, z], i) => (
        <M key={i} m={m.grassD} g={cone} p={[x, 0.09, z]} s={[0.16, 0.2, 0.16]} sh={false} />
      ))}
    </group>
  );
};

export {useMats, Set};
export type {Mats};
