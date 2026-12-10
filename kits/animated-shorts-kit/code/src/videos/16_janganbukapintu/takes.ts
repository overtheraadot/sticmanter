// JANGAN BUKA PINTU camera: 15 takes, 52 keys — one still per key (still = key + 21f).
// Every narration beat gets its own shot; the camera cuts to the STORY'S SUBJECT
// (door, phone, silhouette, clock), not just Otong.
// F03 (approved 2026-12-08): in-hold moves (push-in default, pull-back on reveals,
// arc, crane) that land near the narration word; travels between keys are whips.
// FRAMING SAFETY: Otong keys cap at push 1.03, Pak RT 1.04 (Macy's values are safe
// for him). Keys sit ~0.7 s before their still frame so the camera has settled.
// INTERIOR RULE: the room is open at +z (camera side). az 0 = from the open front;
// az ±45-90 only for close-ups (the camera must stay inside the room, x ±5, z -4..+8).
import {K, type Take, type Kick, type Whip, type Flash, type Props, type Dissolve} from '../../engine/camera/takes_api';
export const PROPS: Props = {
  // front door (back wall, x 2.2) — the horror subject
  door: [[2.2, 1.1, -3.9], [0.7, 1.1, 0.15]],
  // dark silhouette behind the frosted door glass (set prop, z -4.3)
  silhouette: [[2.2, 0.95, -4.3], [0.45, 0.95, 0.15]],
  // phone in Otong's hands while he sits on the sofa
  phoneHand: [[-2.05, 0.52, -2.15], [0.15, 0.1, 0.1]],
  // phone on the coffee table (rings + the message)
  phoneTable: [[-2.2, 0.55, -1.3], [0.2, 0.12, 0.12]],
  // door handle (for the reaching-hand + handle close-ups)
  handle: [[1.78, 1.05, -3.89], [0.12, 0.12, 0.05]],
  // wall clock showing 12 (back wall, x 0)
  clock: [[0, 2.6, -3.95], [0.35, 0.35, 0.05]],
  // sofa (Otong's seat, back-left)
  sofa: [[-2.2, 0.6, -2.6], [1.1, 0.6, 0.5]],
  // night window (back wall, x -2.5)
  window: [[-2.5, 1.8, -3.95], [0.7, 0.7, 0.05]],
};
export const TAKES: Take[] = [
  {name: 'judul', why: 'title card: empty night room, door + clock (no people)', keys: [
    K(0, 'prop:door', 'WS', 0, 6, 46, {push: 1.02, arc: 4}),
    K(2, 'prop:clock', 'CU', 0, 4, 40, {push: 1.03, move: 'whip'})]},
  {name: 'mainhp', why: 'Otong alone on the sofa playing with his phone, smiling', keys: [
    // S03 is an MS from a 3/4 angle (az 30): head-on, the coffee table + rug stacked
    // into flat horizontal bands across the foreground and the window loomed over
    // Otong. From az 30 the sofa reads in 3/4 and the bands break up.
    K(4, 'otong', 'MS', 30, 4, 42, {push: 1.02, arc: 4}),
    K(6, 'otong', 'MS', 0, 4, 42, {push: 1.02, move: 'whip'}),
    K(8, 'otong', 'MCU', 20, 4, 40, {push: 1.02, arc: -4, move: 'whip'}),
    K(10, 'prop:phoneHand', 'CU', 0, 15, 32, {push: 1.03, move: 'whip'}),
    // S07 az 40 (not 60): at az 60 the camera sat beside the sofa's end and the
    // sofa back/arm blocked half of Otong. Az 40 is still a side view (sofa +
    // table + window behind) but frontal enough that he stays clear of the sofa.
    K(12, 'otong', 'MS', 40, 4, 42, {push: 1.02, move: 'whip'})]},
  {name: 'ketok', why: 'the knock — Otong looks up, the door, he stands', keys: [
    K(14, 'otong', 'MS', 0, 4, 42, {push: 1.02, arc: 4}),
    K(16, 'prop:door', 'CU', 0, 4, 40, {push: 1.03, move: 'whip'}),
    K(18, 'otong', 'MS', -30, 4, 42, {push: 1.02, arc: -4, move: 'whip'}),
    // S11 mixed subject ['otong','prop:door']: a WS on Otong alone centred on
    // him + the window and cropped the door out entirely (door is 4.4 m to his
    // right, ~41 deg off-axis). The mixed subject makes the camera fit BOTH, so
    // the wide shot finally shows Otong + the door with the silhouette, as the
    // beat demands. sampleAt handles a person + prop in one subject list.
    K(20, ['otong', 'prop:door'], 'WS', 0, 6, 46, {push: 0.98, arc: 4, move: 'whip'})]},
  {name: 'siapa', why: 'Otong walks to the door and asks "Siapa di luar?"', keys: [
    // S12 WS el 12 (not FS az 45 / FS az 15): the FS was too tight and low, so the
    // sofa hid his legs and his back-of-head filled the frame. A WS from above
    // shows his whole body + stepping legs + the sofa and the room, and the walk
    // (now stepping forward off the seat) reads as a real walk to the door.
    K(22, 'otong', 'WS', 15, 12, 46, {push: 1.02, arc: 4}),
    // Zo fix (bundle10): S13 trimmed 24->23 — the over-shoulder beat holds 1 s
    // instead of 2 s; the walk (lf 51, still stepping) and the question (K26,
    // lf 141, talk) are unchanged. Take duration 6 s -> 5 s.
    K(23, 'otong', 'MS', 0, 4, 42, {push: 1.02, move: 'whip'}),
    K(26, 'otong', 'MCU', 90, 4, 40, {push: 1.02, arc: -4, move: 'whip'})]},
  {name: 'pakrt', why: 'the voice at the door — silhouette in the glass, Otong relieved', keys: [
    // Zo fix (bundle10): hesitation compressed — keys 27/28/30/32 instead of
    // 28/30/32/34 (take 8 s -> 6 s). S17 (K30, lf 111) is still 'happy' (lf>=100);
    // S18 (K32, lf 171) is now a side/profile view, not back (lf<180).
    K(27, 'prop:silhouette', 'CU', 0, 4, 40, {push: 1.03}),
    K(28, 'otong', 'MS', 60, 4, 42, {push: 1.02, move: 'whip'}),
    K(30, 'otong', 'MCU', 45, 4, 40, {push: 1.02, arc: -4, move: 'whip'}),
    K(32, 'otong', 'WS', 0, 6, 46, {push: 0.98, move: 'whip'})]},
  {name: 'hampir', why: 'hand reaches for the handle — the phone rings, he freezes', keys: [
    // S19 is an MCU on OTONG (not a door CU): a close camera on the door would sit
    // outside the room (right wall) or inside his head (CAMFACE) — his reaching arm
    // + the door behind him read the same beat, from inside the room.
    K(33, 'otong', 'MCU', 60, 6, 40, {push: 1.02, arc: -4}),
    K(35, 'prop:phoneTable', 'CU', 0, 10, 38, {push: 1.03, move: 'whip'}),
    K(37, 'otong', 'MS', 45, 4, 42, {push: 1.02, move: 'whip'}),
    K(39, 'otong', 'WS', 0, 6, 46, {push: 0.98, arc: 4, move: 'whip'})]},
  {name: 'pesan', why: 'walks back to the table, reads the unknown-number message', keys: [
    K(41, 'otong', 'FS', -45, 5, 44, {push: 1.02, arc: -4}),
    // Zo fix (bundle10): S24 phone CU now HOLDS 3 s (K43 -> K46) instead of 2 s,
    // so the 6-line warning reads fully on a phone screen. Camera TIGHTENED too
    // (fov 38->28, push 1.03->1.08, el 10->18): at the old framing the phone
    // filled only ~1/5 of the frame width and the 6 lines were tiny on a phone
    // screen — the text read fully only when zoomed in at full res. The tighter
    // CU + the 3 s hold together make one full read possible. Text unchanged
    // (user's script verbatim).
    K(43, 'prop:phoneTable', 'CU', 0, 18, 28, {push: 1.08, move: 'whip'}),
    K(46, 'otong', 'MCU', -30, 4, 40, {push: 1.02, arc: 4, move: 'whip'}),
    // S26 was an over-shoulder on the phone — Otong stands between the camera and
    // the phone (96% FGBLOCK). Now an MS on Otong at the table (phone in the lower
    // foreground, door behind him to the right); same beat, no block.
    // Zo fix (bundle10): S26 trimmed 50->47 (1 s hold) to offset the S24 hold.
    K(47, 'otong', 'MS', 70, 4, 42, {push: 1.02, move: 'whip'})]},
  {name: 'tutup', why: 'Zo fix (bundle10) — the missing beat: Otong DECIDES not to open the door and we SEE it stay shut. Handle/latch CU (door still closed, silhouette still outside), then Otong at the table deciding — his hand never touches the knob. Staging stays continuous: he is at the coffee table (-1.4,-0.9) after pesan, NOT at the door.', keys: [
    K(49, 'prop:handle', 'CU', 25, 6, 40, {push: 1.03}),
    // smooth: 0 + track: 0 (snap, like the reveal keys): the whip in from the
    // door-handle CU smeared across the settle and pushed Otong's head top out
    // of frame for 1 frame (CROP tutup1 f1536) — a snap cut has no smear.
    K(51, 'otong', 'MCU', -30, 4, 40, {push: 1.02, arc: 4, smooth: 0, track: 0, move: 'whip'})]},
  {name: 'kaget', why: '"HAH?! TERUS SIAPA YANG DI LUAR?!" — shouts at the door', keys: [
    // Zo fix (bundle10): reaction compressed to 1 s gaps (53/54/55) — the shout
    // and the shock CU are behaviour-change moments, the held hesitation is cut.
    // Take duration 6 s -> 5 s.
    K(53, 'otong', 'MS', 0, 4, 42, {push: 1.02, arc: 4}),
    K(54, 'otong', 'CU', -20, 4, 38, {push: 1.03, move: 'whip'}),
    K(55, 'prop:door', 'CU', 0, 4, 40, {push: 1.03, move: 'whip'})]},
  {name: 'seram', why: 'the voice turns scary — the silhouette looms, Otong backs away', keys: [
    K(58, 'otong', 'WS', 0, 6, 46, {push: 1.02, arc: 4}),
    K(60, 'prop:silhouette', 'CU', 0, 4, 40, {push: 1.03, move: 'whip'}),
    K(62, 'otong', 'MS', 30, 4, 42, {push: 1.02, arc: -4, move: 'whip'}),
    // S33 is a CU on the HANDLE (small prop, camera stays inside the room) — a CU
    // on the whole door at az 70 put the camera outside the right wall. Otong is
    // retreating by now, so no CAMFACE risk here.
    K(64, 'prop:handle', 'CU', 25, 6, 40, {push: 1.03, move: 'whip'}),
    K(66, 'otong', 'MCU', -25, 4, 40, {push: 1.01, arc: 4, move: 'whip', track: 0, smooth: 0})]},
  {name: 'mundur', why: 'Otong backs away across the room, glancing at the door', keys: [
    K(68, 'otong', 'FS', 0, 5, 44, {push: 1.02, arc: 4}),
    K(70, 'otong', 'MS', 0, 4, 42, {push: 1.02, move: 'whip'}),
    K(72, 'otong', 'WS', 0, 6, 46, {push: 0.98, arc: -4, move: 'whip'})]},
  {name: 'balik', why: 'he turns — REVEAL: Pak RT is already standing inside, smiling', keys: [
    // S40 az 20 (not 45): a smaller swing into the reveal, so Pak RT's cheek never
    // exits the frame during the settle. S41 + S42 use smooth: 0 (snap): the ±5f
    // camera smoothing smeared the whip travel across the settle frames and pushed
    // faces out / pulled Otong across the lens plane — a snap cut has no smear.
    K(74, 'otong', 'MS', 20, 4, 42, {push: 1.02, arc: 4}),
    // Zo fix (bundle10): reveal WS holds LONGER (K76 -> K80, 4 s) so the audience
    // spots Pak RT behind Otong before the smile CU; the smile CU also holds a
    // fraction longer (K80 -> K83, 3 s). Take duration 10 s -> 13 s.
    K(76, ['otong', 'pakrt'], 'WS', 0, 6, 46, {push: 1.0, smooth: 0, move: 'whip', track: 0}),
    K(80, 'pakrt', 'CU', 0, 4, 38, {push: 1.04, smooth: 0, move: 'whip'}),
    K(83, 'otong', 'CU', 30, 4, 38, {push: 1.03, arc: -4, move: 'whip'}),
    K(85, ['otong', 'pakrt'], 'MS', 20, 4, 42, {push: 1.02, move: 'whip'})]},
  {name: 'tenang', why: '"Tenang, Tong. Aku sudah masuk dari tadi." — Pak RT talks, smiling', keys: [
    K(87, 'pakrt', 'MS', 0, 4, 42, {push: 1.04, arc: 4}),
    K(89, 'pakrt', 'CU', -15, 4, 38, {push: 1.04, move: 'whip'}),
    K(91, 'otong', 'MCU', 20, 4, 40, {push: 1.02, arc: -4, move: 'whip'})]},
  {name: 'teriak', why: 'Otong screams — Pak RT still smiling calmly', keys: [
    K(93, 'otong', 'MS', 0, 4, 42, {push: 1.02, arc: 4}),
    K(95, 'otong', 'CU', 10, 4, 38, {push: 1.03, move: 'whip'}),
    K(97, ['otong', 'pakrt'], 'WS', 0, 6, 46, {push: 1.02, arc: -4, move: 'whip'})]},
  {name: 'tamat', why: 'TAMAT — Otong slumped on the sofa, Pak RT smiling, the door glass EMPTY', keys: [
    K(99, ['otong', 'pakrt'], 'WS', 0, 6, 46, {push: 1.02, arc: 4}),
    K(101, 'prop:door', 'CU', 0, 4, 40, {push: 1.03, move: 'whip'})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
// F03 DISSOLVES: cross-dissolve at take boundaries, 4f (0.13 s). judul->mainhp stays a
// HARD CUT: the title card is a cold open, the story starts after it. No still frame
// falls inside any dissolve window (nearest still is +21f after its key).
export const DISSOLVES: Dissolve[] = [
  {t: 14, frames: 4},
  {t: 22, frames: 4},
  {t: 27, frames: 4},
  {t: 33, frames: 4},
  {t: 41, frames: 4},
  {t: 49, frames: 4},
  {t: 53, frames: 4},
  {t: 58, frames: 4},
  {t: 68, frames: 4},
  {t: 74, frames: 4},
  {t: 87, frames: 4},
  {t: 93, frames: 4},
  {t: 99, frames: 4},
];
