// MODAL 400 RIBU camera: one continuous take per beat; camera follows whoever is being narrated.
// NOTE: every key uses push: 1.0 (no push creep). The engine's push creep (up to +20% with
// the default push) makes Otong's big head (scale 0.72, headK 1.12) fill the frame and get cut
// at the top during long holds (verified on mie instan hook f147: hair cut off). Macy's push values
// (1.05-1.08) are safe for full-size Pak RT but not for small Otong.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'hook', why: 'Otong introduces the crazy idea: one small cart beside him on the village road, pull back as the hook lands', keys: [
    K(R.hook, 'otong', 'FS', 15, 6, 44, {push: 1.0}),
    K(T('hook', 'Tapi'), 'otong', 'MS', 10, 4, 40, {push: 1.0})]},
  {name: 'masuk', why: 'storyteller beat: close on Otong as he starts the story', keys: [
    K(R.masuk, 'otong', 'MS', 10, 4, 40, {push: 1.0})]},
  {name: 'namanya', why: 'dry village: Otong walks the dirt road, Pak RT stands by his house plot beside him', keys: [
    K(R.namanya, 'otong', 'FS', -25, 6, 44, {push: 1.0}),
    K(T('namanya', 'Tanah'), 'otong', 'MS', -15, 4, 40, {push: 1.0})]},
  {name: 'ide', why: 'the crazy idea: Otong points at his cart, then presents; Pak RT watches', keys: [
    K(R.ide, 'otong', 'FS', 10, 6, 44, {push: 1.0}),
    K(T('ide', 'pakai'), 'otong', 'MS', 5, 4, 40, {push: 1.0})]},
  {name: 'ejek', why: 'Pak RT laughs and delivers the mocking line; Otong takes it', keys: [
    K(R.ejek, ['pakrt', 'otong'], 'FS', 15, 6, 44, {push: 1.0}),
    K(T('ejek', 'Jualan'), 'pakrt', 'MS', 10, 4, 40, {push: 1.0}),
    K(T('ejek', 'Ngimpi'), 'otong', 'MS', -10, 4, 40, {push: 1.0})]},
  {name: 'coba', why: 'Otong ignores him and starts selling from his one cart', keys: [
    K(R.coba, 'otong', 'MS', -15, 4, 40, {push: 1.0}),
    K(T('coba', 'Dia'), 'otong', 'MS', 10, 4, 40, {push: 1.0})]},
  {name: 'hasil', why: 'the dawet sells, a second cart appears, then a third: Otong presents the growing row', keys: [
    K(R.hasil, 'otong', 'MS', 10, 4, 40, {push: 1.0}),
    K(T('hasil', 'Terus'), 'otong', 'FS', 10, 6, 44, {push: 1.0})]},
  {name: 'panen', why: 'seven carts along the road, village friends now working with him, Pak RT stunned at the side', keys: [
    K(R.panen, ['otong', 'pakrt'], 'WS', 15, 8, 46, {push: 1.0}),
    K(T('panen', 'Teman-teman'), 'otong', 'MS', 10, 4, 40, {push: 1.0})]},
  {name: 'akhir', why: 'the payoff: Otong center, Pak RT quiet beside him (visual only), friends working, all seven carts behind', keys: [
    K(R.akhir, ['otong', 'pakrt'], 'WS', 15, 8, 46, {push: 1.0}),
    K(T('akhir', 'Mau'), 'otong', 'MS', 10, 4, 40, {push: 1.0})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
