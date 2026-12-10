// JANGAN BUKA PINTU set: NEW interior — Otong's living room at night (ruang tamu).
// NOT a copy of the Mina Padi sawah or the Kolam Bambu pond. Built fresh for this story.
// Layout (metres): back wall z=-4 (door x=2.2, window x=-2.5, clock x=0), side walls
// x=±5, front OPEN at +z (camera side), no ceiling. Sofa (-2.2,-2.6) faces the camera,
// coffee table (-2.2,-1.3), rug, warm hanging lamp over the table, bookshelf (right wall),
// plant (left corner). Night: dark wood floor, warm lamp pool + cold moonlight from the window.
// TWIST PROP: the figure at the door is a PURE-BLACK SILHOUETTE behind the frosted door
// glass — no face, no peci, no batik. Visible during ketok..kaget, LOOMING (closer +
// bigger, pressed to the glass) during seram, GONE from balik on (Pak RT is inside).
// The back wall is built in SEGMENTS with real openings for the door and the window,
// so the silhouette and the night sky are actually visible through them.
// The phone sits on the coffee table (plain glowing screen), EXCEPT in mainhp where
// Otong holds it; its screen shows the warning message from 'pesan' onward.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {shotAt} from '../../engine/core/clock';
import type {Tod} from '../../engine/look/look';
import type {Stage} from './stage';
import {Box, noiseTex, canvasTex} from '../../engine/ticman/Toon3D';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({d, f}) => (<>
  <Set m={d} f={f} />
</>);
export const SetAfter: React.FC<P> = () => null;

// ---------- materials ----------
const useMats = () => useMemo(() => {
  const floorTex = noiseTex('#6b4a2f', ['#7d5a3a', '#54371f'], 5, [8, 8]);
  const wallTex = noiseTex('#8a7c6c', ['#97887a', '#77695c'], 3, [6, 4]);
  const rugTex = noiseTex('#7a2a2a', ['#8a3a30', '#5e1e1e'], 9, [4, 3]);
  // phone screen, plain: dark feed with light cards (glowing at night)
  const phonePlain = canvasTex(256, 512, (g) => {
    g.fillStyle = '#0b1220'; g.fillRect(0, 0, 256, 512);
    g.fillStyle = '#1b2a44'; g.fillRect(0, 0, 256, 54);
    g.fillStyle = '#8fa8d0'; g.font = 'bold 22px sans-serif'; g.fillText('  00:07', 12, 36);
    for (let i = 0; i < 4; i++) {
      g.fillStyle = '#22344f'; g.beginPath(); g.roundRect(16, 76 + i * 102, 224, 86, 12); g.fill();
      g.fillStyle = '#31465f'; g.fillRect(32, 92 + i * 102, 52, 52);
      g.fillStyle = '#4a6284'; g.fillRect(96, 96 + i * 102, 120, 12); g.fillRect(96, 118 + i * 102, 84, 12);
    }
  });
  // phone screen, the warning message (ONLY from 'pesan' onward):
  // "JANGAN BUKA PINTU! PAK RT YANG ASLI SEDANG TIDUR DI RUMAHNYA!"
  const phoneMsg = canvasTex(256, 512, (g) => {
    g.fillStyle = '#0b1410'; g.fillRect(0, 0, 256, 512);
    g.fillStyle = '#1b2a44'; g.fillRect(0, 0, 256, 54);
    g.fillStyle = '#9fb4d8'; g.font = 'bold 20px sans-serif'; g.fillText('Nomor tidak dikenal', 14, 34);
    // Message layout: 24px bold, 6 short lines — the old 5-line layout clipped
    // 'PAK RT YANG ASLI' (16 chars at 26px overflowed the 224px bubble, so S24
    // showed 'ASL' and the 00:12 stamp overlapped the last line). Each line now
    // fits inside the bubble with padding; the stamp sits below the last line.
    g.fillStyle = '#14532d'; g.beginPath(); g.roundRect(16, 76, 224, 232, 16); g.fill();
    g.fillStyle = '#ffffff'; g.font = 'bold 24px sans-serif';
    const lines = ['JANGAN BUKA', 'PINTU!', 'PAK RT YANG', 'ASLI SEDANG', 'TIDUR DI', 'RUMAHNYA!'];
    lines.forEach((ln, i) => g.fillText(ln, 30, 112 + i * 32));
    g.fillStyle = '#8fa8d0'; g.font = '20px sans-serif'; g.fillText('00:12', 190, 300);
  });
  return {floorTex, wallTex, rugTex, phonePlain, phoneMsg};
}, []);
type Mats = ReturnType<typeof useMats>;

// silhouette: pure black (unlit, no fog) — a void behind the glass, never a face
const Silhouette: React.FC<{z: number; s: number}> = ({z, s}) => (
  <group position={[2.2, 0, z]} scale={[s, s, s]}>
    <mesh position={[0, 0.58, 0]}>
      <cylinderGeometry args={[0.19, 0.27, 1.15, 12]} />
      <meshBasicMaterial color="#050505" fog={false} />
    </mesh>
    <mesh position={[0, 1.45, 0]}>
      <sphereGeometry args={[0.22, 16, 12]} />
      <meshBasicMaterial color="#050505" fog={false} />
    </mesh>
  </group>
);

// phone: dark body + glowing screen plane (texture by shot).
// The screen MUST face the camera: its plane normal is +y in group space, so the
// group tilt has to be POSITIVE about X (toward +z / the camera). A negative tilt
// (the old -0.9 / -PI/2) turns the screen AWAY from the camera and the phone
// renders as a dead black slab — that is what S06 showed.
const Phone: React.FC<{m: Mats; hand: boolean; msg: boolean}> = ({m, hand, msg}) => (
  <group position={hand ? [-2.05, 0.55, -2.12] : [-2.2, 0.54, -1.3]} rotation={hand ? [0.9, 0, -0.15] : [0.6, 0, 0]}>
    <Box s={[0.09, 0.015, 0.17]} p={[0, 0, 0]} color="#111418" ink={false} shadow={false} />
    <mesh position={[0, 0.009, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[0.08, 0.15]} />
      <meshBasicMaterial map={msg ? m.phoneMsg : m.phonePlain} toneMapped={false} />
    </mesh>
  </group>
);

const Set: React.FC<{m: Mats; f: number}> = ({m, f}) => {
  const shot = shotAt(f).name;
  // the silhouette is at the door from the first knock until the scary voice,
  // then it is GONE (Pak RT is inside from 'balik' on)
  const silVisible = ['ketok', 'siapa', 'pakrt', 'hampir', 'pesan', 'tutup', 'kaget', 'seram'].includes(shot);
  const silLoom = shot === 'seram'; // pressed against the glass, bigger
  const phoneMsg = ['pesan', 'tutup', 'kaget', 'seram', 'mundur', 'balik', 'tenang', 'teriak', 'tamat'].includes(shot);
  const phoneHand = shot === 'mainhp'; // Otong holds it only while playing with it
  return (<>
    {/* floor: dark wood + night ground outside the room */}
    <Box s={[10, 0.2, 8]} p={[0, -0.1, 0]} color="#6b4a2f" map={m.floorTex} ink={false} shadow />
    <Box s={[60, 0.2, 60]} p={[0, -0.15, 0]} color="#0e1420" ink={false} />
    {/* back wall in SEGMENTS (real openings for the door + window) */}
    <Box s={[1.8, 3, 0.2]} p={[-4.1, 1.5, -4.0]} color="#8a7c6c" map={m.wallTex} ink={false} />
    <Box s={[3.5, 3, 0.2]} p={[-0.05, 1.5, -4.0]} color="#8a7c6c" map={m.wallTex} ink={false} />
    <Box s={[2.3, 3, 0.2]} p={[3.85, 1.5, -4.0]} color="#8a7c6c" map={m.wallTex} ink={false} />
    <Box s={[1.4, 0.6, 0.2]} p={[-2.5, 2.7, -4.0]} color="#8a7c6c" map={m.wallTex} ink={false} />
    <Box s={[1.4, 1.2, 0.2]} p={[-2.5, 0.6, -4.0]} color="#8a7c6c" map={m.wallTex} ink={false} />
    <Box s={[1.0, 0.8, 0.2]} p={[2.2, 2.6, -4.0]} color="#8a7c6c" map={m.wallTex} ink={false} />
    {/* side walls */}
    <Box s={[0.2, 3, 8]} p={[-5, 1.5, 0]} color="#8a7c6c" map={m.wallTex} ink={false} />
    <Box s={[0.2, 3, 8]} p={[5, 1.5, 0]} color="#8a7c6c" map={m.wallTex} ink={false} />
    {/* warm fill so the room reads at night: the engine lamp only pools over the
        coffee table, the door side would otherwise crush to black (S01). A dim
        centre fill + a small one by the door — the night mood stays, the set reads. */}
    <pointLight position={[0.5, 2.4, -0.5]} intensity={6} distance={9} decay={1.4} color={'#ffd9a0'} />
    <pointLight position={[2.2, 2.0, -2.6]} intensity={3} distance={5} decay={1.4} color={'#ffd9a0'} />
    {/* --- front door (x 1.7..2.7, y 0..2.2): panels around a frosted-glass slit
        (x 2.06..2.34, y 0.6..2.0) so the silhouette shows through the glass --- */}
    <Box s={[0.36, 2.2, 0.08]} p={[1.88, 1.1, -3.95]} color="#6e4a2a" ink={false} />
    <Box s={[0.36, 2.2, 0.08]} p={[2.52, 1.1, -3.95]} color="#6e4a2a" ink={false} />
    <Box s={[0.28, 0.6, 0.08]} p={[2.2, 0.3, -3.95]} color="#6e4a2a" ink={false} />
    <Box s={[0.28, 0.2, 0.08]} p={[2.2, 2.1, -3.95]} color="#6e4a2a" ink={false} />
    <mesh position={[2.2, 1.3, -3.94]}>
      <boxGeometry args={[0.28, 1.4, 0.02]} />
      <meshStandardMaterial color="#bcd2ff" transparent opacity={0.35} roughness={0.7} />
    </mesh>
    {/* door frame + handle */}
    <Box s={[0.08, 2.3, 0.12]} p={[1.66, 1.15, -3.95]} color="#4a3220" ink={false} />
    <Box s={[0.08, 2.3, 0.12]} p={[2.74, 1.15, -3.95]} color="#4a3220" ink={false} />
    <Box s={[1.16, 0.1, 0.12]} p={[2.2, 2.25, -3.95]} color="#4a3220" ink={false} />
    <mesh position={[1.78, 1.05, -3.89]}>
      <sphereGeometry args={[0.035, 12, 10]} />
      <meshStandardMaterial color="#2a2a2e" roughness={0.4} metalness={0.6} />
    </mesh>
    {/* the silhouette behind the glass (never a face, never Pak RT) */}
    {silVisible && <Silhouette z={silLoom ? -4.0 : -4.1} s={silLoom ? 1.2 : 1.1} />}
    {/* --- night window (x -3.2..-1.8, y 1.2..2.4): dark sky + moon behind the opening --- */}
    <Box s={[3, 2.5, 0.05]} p={[-2.5, 1.8, -4.6]} color="#0d1730" ink={false} />
    <mesh position={[-2.75, 2.05, -4.55]}>
      <circleGeometry args={[0.18, 24]} />
      <meshBasicMaterial color="#e8f0ff" fog={false} />
    </mesh>
    <Box s={[1.5, 0.06, 0.06]} p={[-2.5, 2.43, -3.89]} color="#f4ead6" ink={false} />
    <Box s={[1.5, 0.06, 0.06]} p={[-2.5, 1.17, -3.89]} color="#f4ead6" ink={false} />
    <Box s={[0.06, 1.32, 0.06]} p={[-3.23, 1.8, -3.89]} color="#f4ead6" ink={false} />
    <Box s={[0.06, 1.32, 0.06]} p={[-1.77, 1.8, -3.89]} color="#f4ead6" ink={false} />
    <Box s={[0.04, 1.26, 0.04]} p={[-2.5, 1.8, -3.89]} color="#f4ead6" ink={false} />
    {/* --- wall clock, 12:00 (both hands straight up) ---
        Hour hand short + wide, minute hand long + thin — both pointing up, so
        both stay visible (the old pair had the long hand wider, hiding the short
        one behind it, and the face read as a single bar). 12 dots mark the hours. */}
    <mesh position={[0, 2.6, -3.88]} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.32, 0.32, 0.04, 24]} />
      <meshStandardMaterial color="#f4ead6" roughness={0.6} />
    </mesh>
    {Array.from({length: 12}, (_, i) => { const a = (i * 30 * Math.PI) / 180; return (<Box key={'tick' + i} s={[0.03, 0.03, 0.01]} p={[0.28 * Math.sin(a), 2.6 + 0.28 * Math.cos(a), -3.86]} color="#222222" ink={false} />); })}
    <Box s={[0.035, 0.17, 0.01]} p={[0, 2.685, -3.86]} color="#222222" ink={false} />
    <Box s={[0.02, 0.26, 0.01]} p={[0, 2.73, -3.86]} color="#222222" ink={false} />
    {/* --- sofa (Otong's seat) --- */}
    <Box s={[2.2, 0.45, 0.9]} p={[-2.2, 0.225, -2.6]} color="#4a6a72" />
    <Box s={[2.2, 0.75, 0.25]} p={[-2.2, 0.82, -3.0]} color="#4a6a72" />
    <Box s={[0.25, 0.65, 0.9]} p={[-3.2, 0.55, -2.6]} color="#42606a" />
    <Box s={[0.25, 0.65, 0.9]} p={[-1.2, 0.55, -2.6]} color="#42606a" />
    <Box s={[0.95, 0.12, 0.7]} p={[-2.68, 0.44, -2.55]} color="#5a7a82" ink={false} />
    <Box s={[0.95, 0.12, 0.7]} p={[-1.72, 0.44, -2.55]} color="#5a7a82" ink={false} />
    {/* --- coffee table + rug --- */}
    <Box s={[1.3, 0.06, 0.7]} p={[-2.2, 0.45, -1.3]} color="#6e4a2a" />
    <Box s={[0.06, 0.42, 0.06]} p={[-2.8, 0.21, -1.6]} color="#4a3220" ink={false} />
    <Box s={[0.06, 0.42, 0.06]} p={[-1.6, 0.21, -1.6]} color="#4a3220" ink={false} />
    <Box s={[0.06, 0.42, 0.06]} p={[-2.8, 0.21, -1.0]} color="#4a3220" ink={false} />
    <Box s={[0.06, 0.42, 0.06]} p={[-1.6, 0.21, -1.0]} color="#4a3220" ink={false} />
    <Box s={[2.6, 0.02, 1.8]} p={[-2.2, 0.01, -1.6]} color="#7a2a2a" map={m.rugTex} ink={false} />
    {/* --- hanging lamp over the coffee table (matches INTERIOR.lamp) --- */}
    <mesh position={[-2.2, 2.7, -1.6]}>
      <cylinderGeometry args={[0.02, 0.02, 0.6, 8]} />
      <meshStandardMaterial color="#2a2a2e" roughness={0.5} />
    </mesh>
    <mesh position={[-2.2, 2.35, -1.6]}>
      <cylinderGeometry args={[0.08, 0.28, 0.25, 16, 1, true]} />
      <meshStandardMaterial color="#d8a04a" roughness={0.5} side={THREE.DoubleSide} />
    </mesh>
    <mesh position={[-2.2, 2.22, -1.6]}>
      <sphereGeometry args={[0.06, 12, 10]} />
      <meshBasicMaterial color="#ffd9a0" fog={false} />
    </mesh>
    {/* --- bookshelf (right wall) + books --- */}
    <Box s={[0.35, 2.0, 1.6]} p={[4.82, 1.0, -1.5]} color="#6e4a2a" />
    <Box s={[0.3, 0.04, 1.5]} p={[4.78, 0.6, -1.5]} color="#4a3220" ink={false} />
    <Box s={[0.3, 0.04, 1.5]} p={[4.78, 1.2, -1.5]} color="#4a3220" ink={false} />
    <Box s={[0.3, 0.04, 1.5]} p={[4.78, 1.8, -1.5]} color="#4a3220" ink={false} />
    <Box s={[0.08, 0.28, 0.18]} p={[4.78, 0.78, -2.0]} color="#a83a3a" ink={false} />
    <Box s={[0.08, 0.24, 0.18]} p={[4.78, 0.76, -1.8]} color="#3a6aa8" ink={false} />
    <Box s={[0.08, 0.3, 0.18]} p={[4.78, 0.79, -1.6]} color="#3a8a4a" ink={false} />
    <Box s={[0.08, 0.22, 0.18]} p={[4.78, 0.75, -1.4]} color="#d8a04a" ink={false} />
    <Box s={[0.08, 0.26, 0.18]} p={[4.78, 1.38, -1.9]} color="#6a4a8a" ink={false} />
    <Box s={[0.08, 0.24, 0.18]} p={[4.78, 1.37, -1.7]} color="#a85a3a" ink={false} />
    {/* --- plant (left corner) --- */}
    <mesh position={[-4.5, 0.15, -3.5]}>
      <cylinderGeometry args={[0.14, 0.18, 0.3, 12]} />
      <meshStandardMaterial color="#a85a30" roughness={0.7} />
    </mesh>
    <mesh position={[-4.5, 0.65, -3.5]} rotation={[0, 0, 0.15]}>
      <coneGeometry args={[0.12, 0.7, 8]} />
      <meshStandardMaterial color="#3a6a3a" roughness={0.7} />
    </mesh>
    <mesh position={[-4.62, 0.6, -3.42]} rotation={[0, 0, -0.3]}>
      <coneGeometry args={[0.1, 0.55, 8]} />
      <meshStandardMaterial color="#4a7a4a" roughness={0.7} />
    </mesh>
    <mesh position={[-4.38, 0.6, -3.58]} rotation={[0.2, 0, 0.1]}>
      <coneGeometry args={[0.1, 0.55, 8]} />
      <meshStandardMaterial color="#2e5a2e" roughness={0.7} />
    </mesh>
    {/* --- the phone (hand or table, plain or message screen) --- */}
    <Phone m={m} hand={phoneHand} msg={phoneMsg} />
  </>);
};
