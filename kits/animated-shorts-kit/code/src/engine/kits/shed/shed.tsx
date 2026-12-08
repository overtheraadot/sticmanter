// ENGINE kit "shed": Otong's small backyard workshop — a wooden shed (gudang kecil) in a dirt
// yard behind the house, post-war humble feel. Built for video 03_mieinstan. This is NOT the
// grocery store: no shelves, no products, no shop sign, no street, no cars. Low-poly 3D with
// flat toon materials, procedural canvas textures and dark ink outlines (same visual language
// as the other kits). Layout: characters stand at z ~7.4 on the dirt yard; the shed front wall
// is at z ~5.2 behind them; fence at z ~2.7; house wall at z ~0.3; sky backdrop at z ~-2.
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
    // shed walls: weathered vertical planks
    shedWall: wd('#8a6a48', {planks: 5, vertical: true, seed: 8}, 3, 1),
    shedWallD: wd('#77573a', {planks: 5, vertical: true, seed: 11}, 3, 1),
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
    noodle: toon({color: '#f2e3a0'}),
    dough: toon({color: '#f6ead0'}),
    foliage: toon({color: '#5a7a3a'}),
    foliage2: toon({color: '#6a8a4a'}),
    trunk: toon({color: '#6b4a2a'}),
    burlap: toon({map: drawBurlap()}),
    glassWarm: new THREE.MeshBasicMaterial({color: new THREE.Color(1.6, 1.25, 0.6), toneMapped: true}),
    sky: new THREE.MeshBasicMaterial({map: drawSkyBack(), fog: false}),
    blob: new THREE.MeshBasicMaterial({color: '#000', transparent: true, opacity: 0.25, depthWrite: false}),
  };
  return mats;
}, []);
type Mats = ReturnType<typeof useMats>;

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1), circ = new THREE.CircleGeometry(1, 24), sph = new THREE.SphereGeometry(1, 10, 8), cone = new THREE.CylinderGeometry(0.3, 1, 1, 18, 1, true);

// ---------- mesh helpers (same pattern as the grocery kit) ----------
const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;
const Tb: React.FC<{a: V3; b: V3; r?: number; m: THREE.Material; sq?: boolean}> = ({a, b, r = 0.012, m, sq}) => {
  const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  return <mesh geometry={sq ? box : cyl} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={sq ? [r * 2, len, r * 2] : [r, len, r]} castShadow />;
};

// ---------- the set ----------
const Set: React.FC<{m: Mats; f: number}> = ({m}) => {
  // fence planks along the back (z 2.7) and the two sides (x +/-6)
  const fenceBack: number[] = []; for (let x = -6; x <= 6; x += 0.22) fenceBack.push(x);
  const fenceSide: number[] = []; for (let z = 2.9; z <= 10; z += 0.22) fenceSide.push(z);
  return (
    <group>
      {/* ---- sky backdrop + ground ---- */}
      <M m={m.sky} g={plane} p={[0, 6, -2]} s={[44, 14, 1]} sh={false} rc={false} />
      <M m={m.grass} g={plane} p={[0, -0.01, 7]} s={[32, 24, 1]} r={[-Math.PI / 2, 0, 0]} sh={false} />
      <M m={m.dirt} g={plane} p={[0, 0, 7]} s={[14, 20, 1]} r={[-Math.PI / 2, 0, 0]} sh={false} />
      {/* stone path: shed door -> yard */}
      {[5.7, 6.3, 6.9].map((z) => <M key={z} m={m.stone} p={[-1.2, 0.015, z]} s={[0.7, 0.03, 0.5]} sh={false} />)}

      {/* ---- house wall behind the fence ---- */}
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

      {/* ---- fence: back + sides ---- */}
      {fenceBack.map((x) => <M key={'fb' + x} m={m.woodD} p={[x, 0.55, 2.7]} s={[0.12, 1.1, 0.04]} sh={false} />)}
      <M m={m.wood} p={[0, 0.95, 2.7]} s={[12.2, 0.08, 0.05]} sh={false} />
      <M m={m.wood} p={[0, 0.35, 2.7]} s={[12.2, 0.08, 0.05]} sh={false} />
      {fenceSide.map((z) => <M key={'fl' + z} m={m.woodD} p={[-6, 0.55, z]} s={[0.04, 1.1, 0.12]} sh={false} />)}
      {fenceSide.map((z) => <M key={'fr' + z} m={m.woodD} p={[6, 0.55, z]} s={[0.04, 1.1, 0.12]} sh={false} />)}
      <M m={m.wood} p={[-6, 0.95, 6.35]} s={[0.05, 0.08, 7.5]} sh={false} />
      <M m={m.wood} p={[6, 0.95, 6.35]} s={[0.05, 0.08, 7.5]} sh={false} />

      {/* ---- the shed (gudang kecil): front wall z 5.2, back wall z 3.2, x -2.2..2.2 ---- */}
      <M m={m.shedWall} p={[0, 1.2, 5.2]} s={[4.4, 2.4, 0.15]} />
      <M m={m.shedWallD} p={[-2.2, 1.45, 4.2]} s={[0.15, 2.9, 2.0]} />
      <M m={m.shedWallD} p={[2.2, 1.45, 4.2]} s={[0.15, 2.9, 2.0]} />
      <M m={m.shedWall} p={[0, 1.45, 3.2]} s={[4.4, 2.9, 0.15]} />
      {/* gable filler above the front wall */}
      <M m={m.shedWall} p={[0, 2.7, 5.2]} s={[4.4, 0.6, 0.12]} />
      {/* gable roof: two slabs meeting at the ridge (z 4.2, y 3.15) */}
      <M m={m.roof} p={[0, 2.78, 4.85]} s={[4.9, 0.1, 1.5]} r={[0.55, 0, 0]} />
      <M m={m.roof} p={[0, 2.78, 3.55]} s={[4.9, 0.1, 1.5]} r={[-0.55, 0, 0]} />
      <M m={m.roofEdge} p={[0, 3.18, 4.2]} s={[5.0, 0.12, 0.18]} />
      {/* corner posts + base trim */}
      {[-2.2, 2.2].map((x) => <M key={x} m={m.woodD} p={[x, 1.2, 5.28]} s={[0.16, 2.4, 0.06]} sh={false} />)}
      <M m={m.woodD} p={[0, 0.08, 5.28]} s={[4.4, 0.16, 0.06]} sh={false} />
      {/* door: darker planks, on the front wall at x -1.2 */}
      <M m={m.woodD} p={[-1.2, 0.95, 5.32]} s={[0.95, 1.9, 0.06]} />
      <M m={m.wood} p={[-1.2, 1.55, 5.36]} s={[0.95, 0.08, 0.03]} sh={false} />
      <M m={m.wood} p={[-1.2, 0.35, 5.36]} s={[0.95, 0.08, 0.03]} sh={false} />
      <mesh geometry={sph} material={m.brass} position={[-0.82, 0.95, 5.38]} scale={0.045} />
      {/* window: warm glass on the front wall at x 1.2 */}
      <M m={m.woodD} p={[1.2, 1.7, 5.3]} s={[0.95, 0.95, 0.06]} />
      <M m={m.glassWarm} g={plane} p={[1.2, 1.7, 5.34]} s={[0.75, 0.75, 1]} sh={false} rc={false} />
      <M m={m.woodD} p={[1.2, 1.7, 5.35]} s={[0.05, 0.75, 0.03]} sh={false} />
      <M m={m.woodD} p={[1.2, 1.7, 5.35]} s={[0.75, 0.05, 0.03]} sh={false} />
      {/* planks leaning on the shed's right side */}
      <M m={m.woodLight} p={[2.45, 0.7, 5.0]} s={[0.16, 1.5, 0.04]} r={[0, 0, 0.22]} />
      <M m={m.woodLight} p={[2.6, 0.65, 4.85]} s={[0.16, 1.4, 0.04]} r={[0, 0, 0.3]} />
      {/* firewood stack beside the shed */}
      {[0, 1, 2].map((r) => [0, 1, 2].map((c) => (
        <M key={r + '-' + c} m={m.trunk} g={cyl} p={[2.85 + c * 0.2, 0.12 + r * 0.22, 4.9]} s={[0.09, 0.55, 0.09]} r={[Math.PI / 2, 0, 0]} />
      )))}
      <M m={m.woodD} p={[3.05, 0.02, 4.9]} s={[0.7, 0.04, 0.6]} sh={false} />

      {/* ---- workbench: table + noodle-making props, in front of the shed door ---- */}
      <group position={[-1.2, 0, 6.2]}>
        <M m={m.wood} p={[0, 0.85, 0]} s={[1.6, 0.08, 0.75]} />
        {[[-0.7, -0.3], [0.7, -0.3], [-0.7, 0.3], [0.7, 0.3]].map(([x, z], i) => <M key={i} m={m.woodD} p={[x, 0.42, z]} s={[0.09, 0.84, 0.09]} />)}
        <M m={m.woodD} p={[0, 0.25, 0]} s={[1.4, 0.05, 0.6]} />
        {/* big pot */}
        <M m={m.pot} g={cyl} p={[-0.45, 1.05, -0.05]} s={[0.26, 0.35, 0.26]} />
        <M m={m.brass} g={cyl} p={[-0.45, 1.23, -0.05]} s={[0.28, 0.03, 0.28]} sh={false} />
        <M m={m.dough} g={cyl} p={[-0.45, 1.24, -0.05]} s={[0.22, 0.02, 0.22]} sh={false} />
        {/* dough board + rolling pin + bowl */}
        <M m={m.woodLight} p={[0.25, 0.9, 0.1]} s={[0.55, 0.04, 0.4]} />
        <M m={m.dough} g={sph} p={[0.25, 0.95, 0.1]} s={[0.16, 0.07, 0.16]} />
        <M m={m.woodD} g={cyl} p={[0.55, 0.93, -0.18]} s={[0.03, 0.3, 0.03]} r={[0, 0, Math.PI / 2]} />
        <M m={m.pot} g={cyl} p={[0.55, 0.97, 0.18]} s={[0.14, 0.1, 0.14]} />
        {/* flour sack under the bench */}
        <M m={m.burlap} g={sph} p={[0.45, 0.18, 0]} s={[0.28, 0.24, 0.24]} />
      </group>

      {/* ---- noodle drying rack: posts + crossbar + hanging noodle strands ---- */}
      <group position={[1.9, 0, 6.35]}>
        <M m={m.woodD} p={[-0.45, 0.85, 0]} s={[0.07, 1.7, 0.07]} />
        <M m={m.woodD} p={[0.45, 0.85, 0]} s={[0.07, 1.7, 0.07]} />
        <M m={m.wood} p={[0, 1.68, 0]} s={[1.0, 0.06, 0.06]} />
        {[-0.36, -0.18, 0, 0.18, 0.36].map((x, i) => (
          <M key={i} m={m.noodle} p={[x, 1.32, 0]} s={[0.09, 0.62 + (i % 2) * 0.08, 0.015]} sh={false} />
        ))}
      </group>

      {/* ---- basket + sack by the rack ---- */}
      <M m={m.woodLight} g={cyl} p={[2.9, 0.18, 6.6]} s={[0.28, 0.36, 0.28]} />
      <M m={m.burlap} g={sph} p={[3.35, 0.16, 6.4]} s={[0.26, 0.22, 0.22]} />

      {/* ---- tree at the left of the yard ---- */}
      <group position={[-4.5, 0, 5.5]}>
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
