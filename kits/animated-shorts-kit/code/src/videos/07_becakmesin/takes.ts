// BECAK MESIN camera: one continuous take per beat; camera follows whoever is being narrated.
// NOTE: every key uses push: 1.0 (no push creep). The engine's push creep (up to +20% with
// the default push) makes Otong's big head (scale 0.72, headK 1.12) fill the frame and get cut
// at the top during long holds (verified on mie instan hook f147: hair cut off). Macy's push values
// (1.05-1.08) are safe for full-size Pak RT but not for small Otong.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'hook', why: 'Otong introduces himself with the becak beside him on the village street', keys: [
    K(R.hook, 'otong', 'FS', 15, 6, 44, {push: 1.0}),
    K(T('hook', 'mesin'), 'otong', 'MS', 10, 4, 40, {push: 1.0})]},
  {name: 'masuk', why: 'storyteller beat: close on Otong as he starts the story', keys: [
    K(R.masuk, 'otong', 'MS', 10, 4, 40, {push: 1.0})]},
  {name: 'namanya', why: 'hard life in the village: Otong walks the road, head down', keys: [
    K(R.namanya, 'otong', 'FS', -25, 6, 44, {push: 1.0}),
    K(T('namanya', 'ibunya'), 'otong', 'MS', -15, 4, 40, {push: 1.0})]},
  {name: 'kota', why: 'to the city: Otong pulls up beside his becak and presents it — WS so the becak (parked right, x 3.4) stays in frame', keys: [
    K(R.kota, 'otong', 'WS', 15, 8, 46, {push: 1.0}),
    K(T('kota', 'becak'), 'otong', 'MS', 10, 4, 40, {push: 1.0})]},
  {name: 'ide', why: 'the idea: Otong thinks, then points — fruit crates behind him', keys: [
    K(R.ide, 'otong', 'FS', 10, 6, 44, {push: 1.0}),
    K(T('ide', 'kenapa'), 'otong', 'MS', 5, 4, 40, {push: 1.0})]},
  {name: 'celaka', why: 'the accident: close on Otong, tired and slumped', keys: [
    K(R.celaka, 'otong', 'MS', -15, 4, 40, {push: 1.0}),
    K(T('celaka', 'patah'), 'otong', 'MCU', -10, 2, 38, {push: 1.0})]},
  {name: 'lab', why: 'the little lab: Otong experiments by the workshop, eureka moment', keys: [
    K(R.lab, 'otong', 'FS', 10, 6, 44, {push: 1.0}),
    K(T('lab', 'eksperimen'), 'otong', 'MS', 5, 4, 40, {push: 1.0})]},
  {name: 'ejek', why: 'Pak RT laughs and delivers the mocking line; Otong takes it', keys: [
    K(R.ejek, ['pakrt', 'otong'], 'FS', 15, 6, 44, {push: 1.0}),
    K(T('ejek', 'Narik'), 'pakrt', 'MS', 10, 4, 40, {push: 1.0}),
    K(T('ejek', 'Tong'), 'otong', 'MS', -10, 4, 40, {push: 1.0})]},
  {name: 'coba', why: 'Otong ignores him and builds the machine: presenting it', keys: [
    K(R.coba, 'otong', 'MS', -15, 4, 40, {push: 1.0}),
    K(T('coba', 'jus'), 'otong', 'MS', 10, 4, 40, {push: 1.0})]},
  {name: 'laku', why: 'sold to five countries: Otong presents proudly, Pak RT stunned at the side', keys: [
    K(R.laku, ['otong', 'pakrt'], 'FS', 15, 6, 44, {push: 1.0}),
    K(T('laku', 'negara'), 'otong', 'MS', 10, 4, 40, {push: 1.0})]},
  {name: 'akhir', why: 'the payoff: Otong center, Pak RT quiet beside him (visual only), push in to end on Otong', keys: [
    K(R.akhir, ['otong', 'pakrt'], 'WS', 15, 8, 46, {push: 1.0}),
    K(T('akhir', 'penemu'), 'otong', 'MS', 10, 4, 40, {push: 1.0})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
