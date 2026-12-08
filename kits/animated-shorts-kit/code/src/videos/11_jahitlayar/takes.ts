// SALAH JAHIT LAYAR camera: one continuous take per beat; camera follows whoever is being narrated.
// NOTE: every key uses push: 1.0 (no push creep). The engine's push creep (up to +20% with
// the default push) makes Otong's big head (scale 0.72, headK 1.12) fill the frame and get cut
// at the top during long holds (verified on mie instan hook f147: hair cut off). Macy's push values
// (1.05-1.08) are safe for full-size Pak RT but not for small Otong.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'hook', why: 'Otong introduces the poor fisherman and his wrong-sewn sail, boats behind, pull back as the hook lands', keys: [
    K(R.hook, 'otong', 'FS', 15, 6, 44, {push: 1.0}),
    K(T('hook', 'Tapi'), 'otong', 'MS', 10, 4, 40, {push: 1.0})]},
  {name: 'masuk', why: 'storyteller beat: close on Otong as he starts the story', keys: [
    K(R.masuk, 'otong', 'MS', 10, 4, 40, {push: 1.0})]},
  {name: 'namanya', why: 'Otong walks the pier past the moored boats, Pak RT stands by the crates in his own spot (camera on the -x side so Pak RT at +x never blocks Otong)', keys: [
    K(R.namanya, 'otong', 'FS', -25, 6, 44, {push: 1.0}),
    K(T('namanya', 'robek'), 'otong', 'MS', -15, 4, 40, {push: 1.0})]},
  {name: 'ide', why: 'the crazy idea: Otong lights up and points at the sail cloth, then presents; Pak RT watches', keys: [
    K(R.ide, 'otong', 'FS', 10, 6, 44, {push: 1.0}),
    K(T('ide', 'jahit'), 'otong', 'MS', 5, 4, 40, {push: 1.0})]},
  {name: 'ejek', why: 'Pak RT laughs and delivers the mocking line; Otong takes it', keys: [
    K(R.ejek, ['pakrt', 'otong'], 'FS', 15, 6, 44, {push: 1.0}),
    K(T('ejek', 'Ngimpi'), 'pakrt', 'MS', 10, 4, 40, {push: 1.0}),
    K(T('ejek', 'pabrik'), 'otong', 'MS', -10, 4, 40, {push: 1.0})]},
  {name: 'coba', why: 'Otong ignores him and sews the sail on the trestle: pulling thread, then presenting the wrong-sewn panels', keys: [
    K(R.coba, 'otong', 'MS', -15, 4, 40, {push: 1.0}),
    K(T('coba', 'Panel'), 'otong', 'MS', 10, 4, 40, {push: 1.0})]},
  {name: 'hasil', why: 'the wrong-sewn sail goes up and the boat flies: Otong presents as his boat heels behind him', keys: [
    K(R.hasil, 'otong', 'MS', 10, 4, 40, {push: 1.0}),
    K(T('hasil', 'Ternyata'), 'otong', 'MCU', -10, 2, 38, {push: 1.0})]},
  {name: 'panen', why: 'first boat back every day: Otong presents proudly, Pak RT stunned at the side', keys: [
    K(R.panen, ['otong', 'pakrt'], 'FS', 15, 6, 44, {push: 1.0}),
    K(T('panen', 'Nelayan'), 'otong', 'MS', 10, 4, 40, {push: 1.0})]},
  {name: 'akhir', why: 'the payoff: Otong center, Pak RT quiet beside him (visual only), push in to end on Otong', keys: [
    K(R.akhir, ['otong', 'pakrt'], 'WS', 15, 8, 46, {push: 1.0}),
    K(T('akhir', 'Mau'), 'otong', 'MS', 10, 4, 40, {push: 1.0})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
