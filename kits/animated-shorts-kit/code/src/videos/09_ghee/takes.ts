// GEMBALA GHEE camera: one continuous take per beat; camera follows whoever is being narrated.
// NOTE: every key uses push: 1.0 (no push creep). The engine's push creep (up to +20% with
// the default push) makes Otong's big head (scale 0.72, headK 1.12) fill the frame and get cut
// at the top during long holds (verified on mie instan hook f147: hair cut off). Macy's push values
// (1.05-1.08) are safe for full-size Pak RT but not for small Otong.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'hook', why: 'Otong introduces the herder, cows and dairy shed behind him, pull back as the hook lands', keys: [
    K(R.hook, 'otong', 'FS', 15, 6, 44, {push: 1.0}),
    K(T('hook', 'Tapi'), 'otong', 'MS', 10, 4, 40, {push: 1.0})]},
  {name: 'masuk', why: 'storyteller beat: close on Otong as he starts the story', keys: [
    K(R.masuk, 'otong', 'MS', 10, 4, 40, {push: 1.0})]},
  {name: 'namanya', why: 'young herder: Otong walks the dairy yard with the cows behind him', keys: [
    K(R.namanya, 'otong', 'FS', -25, 6, 44, {push: 1.0}),
    K(T('namanya', 'Dia'), 'otong', 'MS', -15, 4, 40, {push: 1.0})]},
  {name: 'kota', why: 'failed in the city: Otong walks tired, then slumps', keys: [
    K(R.kota, 'otong', 'FS', -15, 6, 44, {push: 1.0}),
    K(T('kota', 'gagal'), 'otong', 'MS', 10, 4, 40, {push: 1.0})]},
  {name: 'pulang', why: 'home empty-handed: Otong walks back, stands with his cow behind him', keys: [
    K(R.pulang, 'otong', 'FS', 15, 6, 44, {push: 1.0}),
    K(T('pulang', 'cuma'), 'otong', 'MS', -10, 4, 40, {push: 1.0})]},
  {name: 'tanah', why: 'manure + planting: Otong points at the ground, then presents', keys: [
    K(R.tanah, 'otong', 'MS', 10, 4, 40, {push: 1.0}),
    K(T('tanah', 'terus'), 'otong', 'MCU', -10, 2, 38, {push: 1.0})]},
  {name: 'susu', why: 'selling milk: Otong presents, Pak RT watches from the side', keys: [
    K(R.susu, 'otong', 'FS', 10, 6, 44, {push: 1.0}),
    K(T('susu', 'Tapi'), 'otong', 'MS', 5, 4, 40, {push: 1.0})]},
  {name: 'ejek', why: 'Pak RT laughs and delivers the mocking line; Otong takes it', keys: [
    K(R.ejek, ['pakrt', 'otong'], 'FS', 15, 6, 44, {push: 1.0}),
    K(T('ejek', 'Jualan'), 'pakrt', 'MS', 10, 4, 40, {push: 1.0}),
    K(T('ejek', 'lu'), 'otong', 'MS', -10, 4, 40, {push: 1.0})]},
  {name: 'ghee', why: 'hand-churning at the churn pot: Otong works the churn, then presents proudly', keys: [
    K(R.ghee, 'otong', 'MS', -10, 4, 40, {push: 1.0}),
    K(T('ghee', 'pakai'), 'otong', 'MCU', 10, 2, 38, {push: 1.0})]},
  {name: 'jual', why: 'door-to-door by bicycle: Otong presents beside the bike with its jar basket', keys: [
    K(R.jual, 'otong', 'FS', 15, 6, 44, {push: 1.0}),
    K(T('jual', 'Pesanan'), 'otong', 'MS', 10, 4, 40, {push: 1.0})]},
  {name: 'varian', why: '40 premium variants: Otong presents by the jars bench, Pak RT stunned at the side', keys: [
    K(R.varian, 'otong', 'MS', 10, 4, 40, {push: 1.0}),
    K(T('varian', 'Sekarang'), 'otong', 'MCU', -10, 2, 38, {push: 1.0})]},
  {name: 'akhir', why: 'the payoff: Otong center, Pak RT quiet beside him (visual only), push in to end on Otong', keys: [
    K(R.akhir, ['otong', 'pakrt'], 'WS', 15, 8, 46, {push: 1.0}),
    K(T('akhir', 'Mau'), 'otong', 'MS', 10, 4, 40, {push: 1.0})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
