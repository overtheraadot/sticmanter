// MINA PADI camera: 26 setups — every narration beat gets its own shot, and the camera cuts
// to the STORY'S SUBJECT (fish, rice, water, harvest), not just Otong (shot-balance rule,
// user 2026-12-09: "kebanyakan vidio kita lihat kebanyakan karakter Otong"). Every still frames
// a DIFFERENT part of the sawah, so no two stills share a background. Whip moves between setups
// read as angle cuts.
//
// F03 (Ricks Clips camera grammar, approved 2026-12-08): the camera now MOVES INSIDE every
// shot, not just between shots. Every key carries an in-hold move (push-in / pull-back /
// arc / crane) that ramps over the hold and lands near the narration word; travels between
// keys stay whip/arc. Push-in is the default (~53%), pull-back on reveals (~22%),
// crane/tilt and arc for the rest.
// FRAMING SAFETY (do not loosen): Otong is small (scale 0.72, headK 1.12) with a big head —
// the engine's push creep at the default push 1.05 (+12.5%) cut his hair at the top on long
// holds (verified on mie instan hook f147). So Otong keys cap at push 1.03 (+7.5%), mostly
// 1.02 (+5%); pull-back 0.98 (-5%). Pak RT is full-size: Macy's 1.04-1.05 is safe for him.
// MS single-subject keys are extra safe: push only widens the head box, headroom is fixed.
// Gates (CROP/FGBLOCK/CAMFACE) validate every frame — if a move ever cuts a head, gates FAIL.
// Keys sit ~0.7 s before their still frame so the camera has settled by the still.
import {K, type Take, type Kick, type Whip, type Flash, type Props, type Dissolve} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {
  // water where the fish swim (z 5.5 row) — close-up target for "ikannya makanin hama" and the harvest fish
  fishwater: [[0, 0.0, 5.5], [1.1, 0.3, 0.9]],
  // rice rows mid-field — planting / growth / harvest close-ups. SMALL box: the camera frames a
  // patch of rows, not the whole field (a big box pushes the camera far back and puts Pak RT in
  // the foreground — FGBLOCK, verified by gates).
  ricerows: [[-1.75, 0.3, 2.0], [0.8, 0.3, 0.7]],
  // plot water + young rice — "ikan sama padi ditanam bareng" (no fish here yet). Small box, same reason.
  plotwater: [[0, 0.1, 5.5], [0.6, 0.3, 0.5]],
};
export const TAKES: Take[] = [
  {name: 'hook', why: 'hook: wide whole-field opener (WS, not EWS: EWS was half empty sky and Otong tiny, fish looming as white blobs), then whip to Otong cheering with the gubuk behind him', keys: [
    // F03: slow push-in + orbit over the field as the hook lands ("nebarin ikan di sawah").
    K(R.hook, 'otong', 'WS', 0, 6, 46, {push: 1.02, arc: 4}),
    // F03: push-in + slight rise on Otong cheering, landing on "panennya dobel".
    K(3.97, 'otong', 'MS', -45, 4, 40, {push: 1.03, crane: 1, move: 'whip'})]},
  {name: 'masuk', why: 'storyteller beat: Otong presents from the other side (palms behind)', keys: [
    // F03: quick push + arc over the short "Jadi gini critanya" beat.
    K(R.masuk, 'otong', 'MS', 40, 4, 40, {push: 1.02, arc: -4})]},
  {name: 'namanya', why: 'planting season: Otong walks the bund (3/4 front view, scarecrow side), then whips to Pak RT planting in his own plot', keys: [
    // f280 was shot at az -70: Otong came out BACK-TO-CAMERA with a giant head.
    // The old -25 worked (3/4 front). Whips stay on Pak RT (0 then 60).
    // F03: gentle push + arc following Otong's walk along the bund.
    K(R.namanya, 'otong', 'FS', -25, 6, 44, {push: 1.02, arc: 5}),
    // NEW (shot balance): close-up on the rice rows being planted ("Otong nanam padi kayak biasa")
    // — the rice is the story here, not only Otong. az +30 (from the east): the camera ray from
    // the west grazes the gubuk (OCCL); from the east it clears the hut and both characters
    // sit ~40deg off-axis, out of frame.
    K(11.5, 'prop:ricerows', 'MS', 30, 10, 40, {push: 1.02, move: 'whip'}),
    // swing from az -70 to az +60 is 130 deg: one whip glitches 1 frame (CROP).
    // Split into two whips via the front (70 deg + 60 deg), both within the safe range.
    // F03: arc drift while Pak RT plants.
    K(14.2, 'pakrt', 'FS', 0, 6, 40, {push: 1.02, arc: -4, move: 'whip'}),
    // F03: push-in on the planting, landing on "nanam padi".
    K(14.63, 'pakrt', 'FS', 60, 6, 40, {push: 1.03, crane: 1, move: 'whip'})]},
  {name: 'ide', why: 'the crazy idea: Otong points at the water, then presents from the gubuk side, then Pak RT sees him and laughs', keys: [
    // F03: push-in + orbit as the crazy idea lands ("ide gila: nebarin ikan").
    K(R.ide, 'otong', 'FS', -15, 5, 44, {push: 1.02, arc: 4}),
    // f650 was MS az 75: the camera sat 0.4 units from the basket, so the tiny
    // fish on its lid loomed as a giant orange blob. FS fixed the blob but the
    // big head + wide present arms got cut at the frame edges; WS fits it all.
    // WS az +75 put Pak RT at the frame edge during the whip (24 EDGE warnings),
    // so the swing goes west instead (az -75, background = east side).
    // F03: pull-back reveal (wide present) + arc, landing on "ikan sama padi bareng".
    K(20.97, 'otong', 'WS', -75, 6, 44, {push: 0.98, arc: -5, move: 'whip'}),
    // NEW (shot balance): the water + young rice together ("ikan sama padi ditanam bareng") —
    // no fish here yet: the fish only exist after the throw. az +30 (from the east): Otong
    // presenting on the west side stays out of frame.
    K(22.0, 'prop:plotwater', 'MS', 30, 12, 40, {push: 1.02, move: 'whip'}),
    // F03: orbit + tiny push on Pak RT spotting him and laughing ("langsung ketawa").
    // NOTE: the whip landing here is marginal — arc +4 / -2 put Otong's cheek at
    // x -1.01 / -0.99 (gates CROP, limit 0.99). arc -5 reproduces the old safe
    // landing path (cheek ~-0.98), so the orbit keeps its original direction.
    K(25.97, ['pakrt', 'otong'], 'FS', -20, 6, 44, {push: 1.01, arc: -5, move: 'whip'})]},
  {name: 'ejek', why: 'Pak RT laughs and delivers the mocking line (east side), then whip to Otong taking it (west side)', keys: [
    // F03: push-in + slight tilt down on the mocking face ("Ngapain nebar ikan di sawah, Tong?").
    K(R.ejek, 'pakrt', 'MS', -30, 4, 40, {push: 1.04, crane: -1}),
    // F03: push-in + arc on Otong taking it, landing on "Ngimpi lu!".
    K(32.63, 'otong', 'MS', 30, 4, 40, {push: 1.03, arc: -4, move: 'whip'})]},
  {name: 'coba', why: 'Otong walks in with the plastic bag of fish (FS 3/4), stops mid-field, then throws: whip to WS for the throw — in FS the arcing fish fly between the camera and his face and loom as giant orange blobs over his eyes (verified f1133); in WS the arc reads in the air in front of him, into the water.', keys: [
    // F03: gentle push + arc following the walk in with the bag.
    K(R.coba, 'otong', 'FS', -45, 5, 44, {push: 1.02, arc: 5}),
    // NEW (shot balance): close-up on the plastic bag of fish in his hand — the fish are the
    // story here, and the bag is their only appearance before the throw.
    K(35.3, 'hand:otong', 'MCU', -20, 6, 40, {push: 1.02, move: 'whip'}),
    // F03: push-in + slight rise for the throw reveal ("Dia tebarin ikan").
    K(36.4, 'otong', 'WS', -45, 6, 44, {push: 1.02, crane: 1, move: 'whip'})]},
  {name: 'hasil', why: 'the fish eat pests (CU into the water: fish + pests together), the rice grows lush (east side: scarecrow + gate), the fish grow big (fish close-up, second angle)', keys: [
    // F03: push-in + orbit on the fish eating pests.
    K(R.hasil, 'otong', 'WS', 10, 6, 44, {push: 1.02, arc: 5}),
    // NEW (user 2026-12-09): the camera ZOOMS INTO the water for a close-up of the fish eating
    // the pests ("ikannya makanin hama") — fish + pests in one frame, not just swimming fish.
    // az 55 puts Otong (on the bund at z 7.4) out of frame, so the water is the only subject.
    K(38.9, 'prop:fishwater', 'CU', 55, 20, 40, {push: 1.03, move: 'whip'}),
    // F03: pull-back reveal of the lush rice ("Padinya tumbuh lebih subur").
    K(40.97, 'otong', 'WS', -40, 6, 44, {push: 0.98, arc: -5, move: 'whip'}),
    // F03: push-in on the big fish ("ikannya juga gede-gede") — the fish themselves, second angle.
    K(43.97, 'prop:fishwater', 'MS', 20, 14, 40, {push: 1.02, move: 'whip'})]},
  {name: 'panen', why: 'double harvest: Otong cuts rice (front angle), rice-rows close-up for "panen dobel — padi", Otong presents the harvest, fish close-up for "sama ikan"', keys: [
    // F03: push-in + orbit on the double harvest.
    K(R.panen, 'otong', 'FS', 10, 6, 44, {push: 1.02, arc: 4}),
    // NEW (shot balance): close-up on the rice being cut ("Otong panen dobel — padi").
    K(47.0, 'prop:ricerows', 'MS', 40, 10, 40, {push: 1.02, move: 'whip'}),
    // F03: push-in + slight rise on the fish harvest ("padi sama ikan").
    K(48.4, 'otong', 'FS', -30, 6, 44, {push: 1.03, crane: 1, move: 'whip'}),
    // NEW (shot balance): the fish harvest ("sama ikan") — fish close-up from the west side.
    K(49.2, 'prop:fishwater', 'MS', -35, 16, 40, {push: 1.02, move: 'whip'})]},
  {name: 'akhir', why: 'the payoff: wide both-shot, Pak RT quiet beside him (visual only), then close on Otong for the CTA', keys: [
    // F03: slow push-in + orbit on the payoff wide ("panen dua kali lipat").
    K(R.akhir, ['otong', 'pakrt'], 'WS', 0, 8, 46, {push: 1.02, arc: 4}),
    // MS put the camera ~1.5 units from the MATURE (0.8-tall) front-row rice, so single blades
    // loomed as giant green bars across Otong's face (verified f1660). WS pulls the camera back:
    // the foreground rice reads as framing, his face stays clear.
    // F03: push-in + arc on the CTA ("Mau bahas apa lagi?").
    K(54.4, 'otong', 'WS', -40, 8, 40, {push: 1.03, arc: -4, move: 'arc'})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
// F03 DISSOLVES (2026-12-09): cross-dissolve at 7 of 8 shot boundaries, 0.1–0.2 s.
// hook→masuk (5.7 s) stays a HARD CUT: cold-open teaser ("Pria ini nebarin ikan...") rewinds
// to "Jadi gini critanya" — a narrative reset, not a continuous beat.
// 6f (0.20 s) on time jumps (coba→hasil: time passing; hasil→panen: weeks later),
// 4f (0.13 s) on same-scene continuous cuts.
// Windows are centred on the boundary; no still frame falls inside any window
// (nearest: f210 is 5f clear of [215,219], f800 is 8f clear of [808,812]).
export const DISSOLVES: Dissolve[] = [
  {t: R.namanya, frames: 4},
  {t: R.ide, frames: 4},
  {t: R.ejek, frames: 4},
  {t: R.coba, frames: 4},
  {t: R.hasil, frames: 6},
  {t: R.panen, frames: 6},
  {t: R.akhir, frames: 4},
];
