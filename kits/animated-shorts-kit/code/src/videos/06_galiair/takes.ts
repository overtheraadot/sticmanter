// GALI AIR DI BUKIT camera: one continuous take per beat; camera follows whoever is being narrated.
// NOTE: every key uses push: 1.0 (no push creep). The engine's push creep (up to +20% with
// the default push) makes Otong's big head (scale 0.72, headK 1.12) fill the frame and get cut
// at the top during long holds (verified on mie instan hook f147: hair cut off). Macy's push values
// (1.05-1.08) are safe for full-size Pak RT but not for small Otong.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'hook', why: 'Otong introduces the crazy idea, dry hill behind him, pull back as the hook lands', keys: [
    K(R.hook, 'otong', 'FS', 15, 6, 44, {push: 1.0}),
    K(T('hook', 'ketawa'), 'otong', 'MS', 10, 4, 40, {push: 1.0})]},
  {name: 'masuk', why: 'storyteller beat: close on Otong as he starts the story', keys: [
    K(R.masuk, 'otong', 'MS', 10, 4, 40, {push: 1.0})]},
  {name: 'namanya', why: 'Otong walks the path at the foot of the hill, points up at it; Pak RT stands aside (camera on the -x side so Pak RT at +x never blocks Otong)', keys: [
    K(R.namanya, 'otong', 'FS', -25, 6, 44, {push: 1.0}),
    K(T('namanya', 'ide'), 'otong', 'MS', -15, 4, 40, {push: 1.0})]},
  {name: 'ejek', why: 'Pak RT laughs and delivers the mocking line; Otong takes it', keys: [
    K(R.ejek, ['pakrt', 'otong'], 'FS', 15, 6, 44, {push: 1.0}),
    K(T('ejek', 'Ngapain'), 'pakrt', 'MS', 10, 4, 40, {push: 1.0}),
    K(T('ejek', 'lu'), 'otong', 'MS', -10, 4, 40, {push: 1.0})]},
  {name: 'gali', why: 'four failed digs: Otong pushes at the hill, then slumps tired as each tunnel comes up dry', keys: [
    K(R.gali, 'otong', 'FS', 15, 6, 44, {push: 1.0}),
    K(T('gali', 'Ketiga'), 'otong', 'MS', -10, 4, 40, {push: 1.0})]},
  {name: 'ketawa', why: 'the fifth tunnel: Otong climbs higher, water springs out — eureka moment', keys: [
    K(R.ketawa, 'otong', 'FS', 15, 6, 44, {push: 1.0}),
    K(T('ketawa', 'air'), 'otong', 'MCU', -10, 2, 38, {push: 1.0})]},
  {name: 'kebun', why: 'three tanks and the green garden: Otong presents the hill turned lush', keys: [
    K(R.kebun, 'otong', 'FS', 15, 6, 44, {push: 1.0}),
    K(T('kebun', 'kelapa'), 'otong', 'MS', 10, 4, 40, {push: 1.0})]},
  {name: 'akhir', why: 'the payoff: Otong center, Pak RT quiet beside him (visual only), push in to end on Otong', keys: [
    K(R.akhir, ['otong', 'pakrt'], 'WS', 15, 8, 46, {push: 1.0}),
    K(T('akhir', 'Mau'), 'otong', 'MS', 10, 4, 40, {push: 1.0})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
