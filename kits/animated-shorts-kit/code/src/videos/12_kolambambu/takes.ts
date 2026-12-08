// KOLAM BAMBU camera: one continuous take per beat; camera follows whoever is narrated.
// NOTE: every key uses push: 1.0 (no push creep). The engine's push creep (up to +20% with
// the default push) makes Otong's big head (scale 0.72, headK 1.12) fill the frame and get cut
// at the top during long holds (verified on mie instan hook f147: hair cut off). Macy's push values
// (1.05-1.08) are safe for full-size Pak RT but not for small Otong.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'hook', why: 'Otong introduces the crazy idea, empty pond behind him, pull back as the hook lands', keys: [
    K(R.hook, 'otong', 'FS', 15, 6, 44, {push: 1.0}),
    K(T('hook', 'kolamnya'), 'otong', 'MS', 10, 4, 40, {push: 1.0})]},
  {name: 'masuk', why: 'storyteller beat: close on Otong as he starts the story', keys: [
    K(R.masuk, 'otong', 'MS', 10, 4, 40, {push: 1.0})]},
  {name: 'namanya', why: 'Otong walks the bund by his empty pond, Pak RT stands by his own pond beside him', keys: [
    K(R.namanya, 'otong', 'FS', -25, 6, 44, {push: 1.0}),
    K(T('namanya', 'Pak'), 'otong', 'MS', -15, 4, 40, {push: 1.0})]},
  {name: 'ejek', why: 'Pak RT laughs and delivers the mocking line; Otong takes it', keys: [
    K(R.ejek, ['pakrt', 'otong'], 'FS', 15, 6, 44, {push: 1.0}),
    K(T('ejek', 'Nancepin'), 'pakrt', 'MS', 10, 4, 40, {push: 1.0}),
    K(T('ejek', 'lu'), 'otong', 'MS', -10, 4, 40, {push: 1.0})]},
  {name: 'tancep', why: 'Otong ignores him and sticks the bamboo in his pond, then waits three weeks', keys: [
    K(R.tancep, 'otong', 'FS', 10, 6, 44, {push: 1.0}),
    K(T('tancep', 'Otong'), 'otong', 'MS', 5, 4, 40, {push: 1.0})]},
  {name: 'lumut', why: 'lumut grows on the bamboo, fish eat lumut and pelet and grow big', keys: [
    K(R.lumut, 'otong', 'MS', 10, 4, 40, {push: 1.0}),
    K(T('lumut', 'Terus'), 'otong', 'MCU', -10, 2, 38, {push: 1.0})]},
  {name: 'panen', why: 'harvest weighed together on the scale: both baskets level, same weight', keys: [
    K(R.panen, ['otong', 'pakrt'], 'FS', 15, 6, 44, {push: 1.0}),
    K(T('panen', 'hasil'), 'otong', 'MS', 10, 4, 40, {push: 1.0})]},
  {name: 'niru', why: 'Pak RT copies but sticks his bamboo under the big tree — no sun, dry bamboo, no lumut', keys: [
    K(R.niru, ['otong', 'pakrt'], 'FS', 15, 6, 44, {push: 1.0}),
    K(T('niru', 'Tapi'), 'pakrt', 'MS', 10, 4, 40, {push: 1.0})]},
  {name: 'jawab', why: 'Otong delivers the punchline to Pak RT', keys: [
    K(R.jawab, 'otong', 'MS', 10, 4, 40, {push: 1.0}),
    K(T('jawab', 'tebang'), 'otong', 'MCU', -10, 2, 38, {push: 1.0})]},
  {name: 'akhir', why: 'the payoff: Otong center, Pak RT quiet beside him (visual only), push in to end on Otong', keys: [
    K(R.akhir, ['otong', 'pakrt'], 'WS', 15, 8, 46, {push: 1.0}),
    K(T('akhir', 'panen'), 'otong', 'MS', 10, 4, 40, {push: 1.0})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
