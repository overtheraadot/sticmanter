// MIE INSTAN camera: one continuous take per beat; camera follows whoever is being narrated.
// NOTE: every key uses push: 1.0 (no push creep). The engine's push creep (up to +20% with
// the default push) makes Otong's big head (scale 0.72, headK 1.12) fill the frame and get cut
// at the top during long holds (verified on hook f147: hair cut off). Macy's push values
// (1.05-1.08) are safe for full-size Pak RT but not for small Otong.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'hook', why: 'Otong introduces himself, queue behind him, pull back as the hook lands', keys: [
    K(R.hook, 'otong', 'FS', 15, 6, 44, {push: 1.0}),
    K(T('hook', 'gudang'), 'otong', 'MS', 10, 4, 40, {push: 1.0})]},
  {name: 'masuk', why: 'storyteller beat: close on Otong as he starts the story', keys: [
    K(R.masuk, 'otong', 'MS', 10, 4, 40, {push: 1.0})]},
  {name: 'namanya', why: 'post-war queue: Otong walks in, queue waits at the side', keys: [
    K(R.namanya, 'otong', 'FS', 25, 6, 44, {push: 1.0}),
    K(T('namanya', 'antre'), 'otong', 'MS', 15, 4, 40, {push: 1.0})]},
  {name: 'ide', why: 'the crazy idea: Otong points, then presents', keys: [
    K(R.ide, 'otong', 'FS', 10, 6, 44, {push: 1.0}),
    K(T('ide', 'air'), 'otong', 'MS', 5, 4, 40, {push: 1.0})]},
  {name: 'ejek', why: 'Pak RT laughs and delivers the mocking line; Otong takes it', keys: [
    K(R.ejek, ['pakrt', 'otong'], 'FS', 15, 6, 44, {push: 1.0}),
    K(T('ejek', 'Mana'), 'pakrt', 'MS', 10, 4, 40, {push: 1.0}),
    K(T('ejek', 'Ngimpi'), 'otong', 'MS', -10, 4, 40, {push: 1.0})]},
  {name: 'coba', why: 'a year of failing in the shed, then the discovery: close on his face turning', keys: [
    K(R.coba, 'otong', 'MS', -15, 4, 40, {push: 1.0}),
    K(T('coba', 'Sampai'), 'otong', 'MCU', -10, 2, 38, {push: 1.0})]},
  {name: 'rasa', why: 'Ujang tastes it first: the quoted line, then Otong watching', keys: [
    K(R.rasa, ['ujang', 'otong'], 'FS', 15, 6, 44, {push: 1.0}),
    K(T('rasa', 'Wah'), 'ujang', 'MS', 10, 4, 40, {push: 1.0}),
    K(T('rasa', 'katanya'), 'otong', 'MS', -10, 4, 40, {push: 1.0})]},
  {name: 'teman', why: 'Ujang brings his friends: track the walk in, then the greeting', keys: [
    K(R.teman, ['ujang', 'kid', 'otong'], 'FS', 25, 6, 44, {push: 1.0})]},
  {name: 'lahir', why: 'Chicken Ramen is born: Otong presents, friends cheer, Pak RT stunned', keys: [
    K(R.lahir, 'otong', 'MS', 10, 5, 40, {push: 1.0}),
    K(T('lahir', 'Chicken'), ['otong', 'ujang', 'pakrt'], 'FS', 15, 6, 44, {push: 1.0})]},
  {name: 'akhir', why: 'the payoff: everyone around Otong, push in to end on him', keys: [
    K(R.akhir, ['otong', 'ujang', 'pakrt'], 'WS', 15, 8, 46, {push: 1.0}),
    K(T('akhir', 'miliaran'), 'otong', 'MS', 10, 4, 40, {push: 1.0})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
