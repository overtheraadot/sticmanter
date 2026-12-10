// JANGAN BUKA PINTU staging: Otong alone in his living room at night, the knock,
// the voice at the door, the message, the retreat — then Pak RT is ALREADY INSIDE.
// TWIST RULE: the figure at the door is a SET PROP (dark silhouette behind the
// frosted door glass, in set.tsx) — never a Person. Pak RT as a Person appears
// ONLY from 'balik' (lf>=60) onward, clearly, smiling (expr 'grin').
// Otong walks: sofa -> door (siapa), door -> table (pesan), decides at the table
// (tutup — door stays shut), then retreats from the door (seram, mundur). Every action is SHOWN IN PROGRESS (reaching for the
// handle = 'push', walking = 'walk'/'tiredWalk', screaming = 'talk' + 'shock').
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
export {TOTAL, shotAt};
// No cars / meters / carts / street props in the room — the engine still expects
// the fields to exist, so they are returned empty.
export type Stage = {people: PersonP[]; carts: never[]; extra: string[]; cars: never[]; meters: never[]; things: Record<string, never>; clock: number; nStoryCars: number};
// linear walk (constant speed = the leg cycle pace, so no moonwalking): (x0,z0) -> (x1,z1) over `dur` local frames
const walkXZ = (lf: number, x0: number, z0: number, x1: number, z1: number, dur: number): [number, number] => {
  const k = Math.min(1, Math.max(0, lf / dur));
  return [x0 + (x1 - x0) * k, z0 + (z1 - z0) * k];
};
const DOOR: V3 = [2.2, 1.2, -3.9];   // the front door (gaze target when listening)
const PHONE: V3 = [-2.2, 0.5, -1.3]; // phone on the coffee table
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [];
  switch (s.name) {
    case 'judul':
      // empty room at night — title card shot (door + clock, no people)
      break;
    case 'mainhp':
      // Otong alone on the sofa, playing with his phone, smiling
      P.push({who: 'otong', p: [-2.2, 0, -2.6], act: 'idle', expr: 'happy', gaze: [-2.0, 0.5, -2.1], view: 'front', sit: true});
      break;
    case 'ketok': {
      // knock: he looks up from the phone, worried, then stands up (lf 120).
      // The reaction starts at lf 10 (not 40): the first still of the take (S08,
      // lf 21) must already show him STARTLED by the first TOK — with the old
      // lf 40 he was still smiling 'happy' in S08, which reads wrong for the beat.
      P.push({who: 'otong', p: [-2.2, 0, -2.6], ...seq(lf, [[0, 'idle', 'happy'], [10, 'idle', 'surprised'], [90, 'idle', 'worried']]),
        gaze: lf < 10 ? [-2.0, 0.5, -2.1] : DOOR, view: 'front', sit: lf < 120});
      break;
    }
    case 'siapa': {
      // walks from the sofa to the door — in TWO legs, stepping FORWARD off the
      // sofa first: the old leg 1 ran +x along z=-2.6, straight THROUGH the sofa
      // seat's footprint (seat spans z -3.05..-2.15), so S12 showed Otong standing
      // IN the sofa with his legs hidden and only his back-of-head in frame.
      // Leg 1 steps forward-RIGHT to (-1.2,-1.9): clear of the seat AND past the
      // coffee table's right end (x=-1.55) — the earlier (-1.9,-1.9) put the table
      // directly between the southern camera and his legs, so S12 showed only his
      // head + torso above the table. Leg 2 is 70f; walk still ends at lf 90.
      const [wx, wz] = lf < 20
        ? walkXZ(lf, -2.2, -2.6, -1.2, -1.9, 20)
        : walkXZ(lf - 20, -1.2, -1.9, 1.55, -3.35, 70);
      P.push({who: 'otong', p: [wx, 0, wz], ...seq(lf, [[0, 'walk', 'worried'], [90, 'idle', 'worried']]),
        view: lf < 120 ? 'back' : 'side', talk: lf >= 120});
      break;
    }
    case 'pakrt': {
      // at the door, listening — worried, then relieved when he hears Pak RT
      P.push({who: 'otong', p: [1.55, 0, -3.35], ...seq(lf, [[0, 'idle', 'worried'], [100, 'idle', 'happy']]),
        gaze: DOOR, view: lf < 180 ? 'side' : 'back'});
      break;
    }
    case 'hampir': {
      // hand REACHES for the handle ('push'), then the phone rings — he freezes
      // mid-reach and turns his head toward the phone
      P.push({who: 'otong', p: [1.55, 0, -3.35], ...seq(lf, [[0, 'push', 'worried'], [70, 'idle', 'surprised']]),
        gaze: lf < 70 ? DOOR : PHONE, view: 'side'});
      break;
    }
    case 'pesan': {
      // walks back to the coffee table (100f), reads the phone — face goes shock.
      // He stops at the SIDE of the table (-1.4, -0.9), not behind the phone:
      // standing dead behind it puts him 5 cm from the phone-CU lens (FGBLOCK).
      const [wx, wz] = walkXZ(lf, 1.55, -3.35, -1.4, -0.9, 100);
      P.push({who: 'otong', p: [wx, 0, wz], ...seq(lf, [[0, 'walk', 'worried'], [100, 'idle', 'shock']]),
        gaze: lf < 100 ? PHONE : [-2.2, 0.5, -1.3], view: 'front'});
      break;
    }
    case 'tutup':
      // Zo fix (bundle10) — the missing beat: after reading the warning, Otong
      // DECIDES not to open the door. Staging stays continuous: he is still at
      // the coffee table (-1.4, -0.9) where pesan left him, NOT at the door — so
      // the beat is the handle/latch CU (door still shut, silhouette still
      // outside) + Otong at the table deciding, hand never touching the knob.
      // Gaze stays on the door; expr worried (deciding, not relieved yet).
      P.push({who: 'otong', p: [-1.4, 0, -0.9], act: 'idle', expr: 'worried', gaze: DOOR, view: 'front'});
      break;
    case 'kaget':
      // "HAH?! TERUS SIAPA YANG DI LUAR?!" — shouts toward the door
      P.push({who: 'otong', p: [-1.4, 0, -0.9], act: 'talk', expr: 'shock', gaze: DOOR, view: 'front', talk: true});
      break;
    case 'seram': {
      // the voice turns scary — he backs away from the door, slowly, terrified,
      // face turned back toward the door (gaze) while his body retreats.
      // The retreat runs DEEP into the room (+z): during the silhouette close-up
      // the camera sits at z~-0.3, and Otong must stay BEHIND its plane, or the
      // framing checker reads him (standing beside the camera) as covering the
      // subject. Endpoint (-1.2, 1.2) keeps him behind the camera from lf~60 on.
      const [wx, wz] = walkXZ(lf, -1.4, -0.9, -1.2, 1.2, 200);
      P.push({who: 'otong', p: [wx, 0, wz], ...seq(lf, [[0, 'tiredWalk', 'worried'], [150, 'tiredWalk', 'shock']]),
        gaze: DOOR, view: 'front'});
      break;
    }
    case 'mundur': {
      // keeps backing away across the room, glancing back at the door — all the
      // way to (-0.6, 2.3), behind the Pak RT close-up camera's plane (z~2.0),
      // so he never straddles that lens during the reveal close-ups.
      const [wx, wz] = walkXZ(lf, -1.2, 1.2, -0.6, 2.3, 150);
      P.push({who: 'otong', p: [wx, 0, wz], act: 'tiredWalk', expr: 'worried', gaze: DOOR, view: 'front'});
      break;
    }
    case 'balik': {
      // he turns around — Pak RT is ALREADY standing inside the house, smiling.
      // Pak RT appears only from lf 60 (the S38 turn still must NOT show him).
      // Pak RT stands close in the room (0.3, 0.2), 1.9 m from Otong — a tight
      // reveal two-shot, not a wide split.
      P.push({who: 'otong', p: [-0.6, 0, 2.3], act: 'idle', expr: 'shock', view: lf < 50 ? 'side' : lf < 180 ? 'back' : 'front'});
      if (lf >= 60) P.push({who: 'pakrt', p: [0.3, 0, 0.2], act: 'idle', expr: 'grin', view: 'front'});
      break;
    }
    case 'tenang':
      // "Tenang, Tong. Aku sudah masuk dari tadi." — Pak RT talks, smiling; Otong frozen
      P.push({who: 'otong', p: [-0.6, 0, 2.3], act: 'idle', expr: 'shock', view: 'front'});
      P.push({who: 'pakrt', p: [0.3, 0, 0.2], act: 'talk', expr: 'grin', view: 'front', talk: true});
      break;
    case 'teriak':
      // Otong screams — mouth open, shock; Pak RT still smiling calmly
      P.push({who: 'otong', p: [-0.6, 0, 2.3], act: 'talk', expr: 'shock', view: 'front', talk: true});
      P.push({who: 'pakrt', p: [0.3, 0, 0.2], act: 'idle', expr: 'grin', view: 'front'});
      break;
    case 'tamat':
      // TAMAT — Otong slumped on the sofa, Pak RT standing, still smiling
      P.push({who: 'otong', p: [-2.2, 0, -2.6], act: 'slump', expr: 'shock', view: 'front', sit: true});
      P.push({who: 'pakrt', p: [0.5, 0, -2.0], act: 'idle', expr: 'grin', view: 'front'});
      break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 0, nStoryCars: 0};
}
