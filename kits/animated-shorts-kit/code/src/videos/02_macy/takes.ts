// MACY camera: one continuous take per beat; camera follows whoever is being narrated.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'hook', why: 'Pak RT introduces himself, push in as the hook lands', keys: [
    K(R.hook, 'pakrt', 'FS', 15, 6, 44, {push: 1.08}),
    K(T('hook', 'toko'), 'pakrt', 'MS', 10, 4, 40, {push: 1.05})]},
  {name: 'shop', why: 'Pak RT walks to his small shop, then presents it', keys: [
    K(R.shop, 'pakrt', 'FS', 25, 6, 44),
    K(T('shop', 'toko'), 'pakrt', 'MS', 15, 4, 40, {push: 1.06})]},
  {name: 'fail', why: 'four failures: close on his slumped, tired face', keys: [
    K(R.fail, 'pakrt', 'MS', -15, 4, 40),
    K(T('fail', 'bangkrut'), 'pakrt', 'MCU', -10, 2, 38, {push: 1.04})]},
  {name: 'haggle', why: 'the haggling pair, then Pak RT watching and disapproving', keys: [
    K(R.haggle, ['shopper2', 'youngwoman', 'pakrt'], 'WS', 20, 8, 46),
    K(T('haggle', 'Penjual'), ['shopper2', 'youngwoman'], 'FS', 15, 6, 44),
    K(T('haggle', 'Pak'), 'pakrt', 'MS', -15, 4, 40)]},
  {name: 'price', why: 'Pak RT points at the fixed price tags, then presents the shop', keys: [
    K(R.price, 'pakrt', 'FS', 10, 6, 44, {push: 1.05}),
    K(T('price', 'koran'), 'pakrt', 'MS', 5, 4, 40)]},
  {name: 'laugh', why: 'merchants laugh; the spokesman delivers the quoted line; Pak RT takes it', keys: [
    K(R.laugh, ['banker', 'shopper2', 'pakrt'], 'FS', 15, 6, 44),
    K(T('laugh', 'Siapa'), 'banker', 'MS', 10, 4, 40),
    K(T('laugh', 'kata'), 'pakrt', 'MS', -10, 4, 40)]},
  {name: 'day1', why: 'first day, empty shop: close on Pak RT counting almost nothing', keys: [
    K(R.day1, 'pakrt', 'MS', 15, 5, 42),
    K(T('day1', 'sebelas'), 'pakrt', 'MCU', 10, 3, 38, {push: 1.05})]},
  {name: 'trust', why: 'money-back promise: Pak RT and the customer, open hands', keys: [
    K(R.trust, ['pakrt', 'shopper'], 'FS', 15, 6, 44),
    K(T('trust', 'uang'), 'pakrt', 'MS', 10, 4, 40)]},
  {name: 'otong', why: 'Otong walks in and trusts him; camera tracks the walk, then the greeting', keys: [
    K(R.otong, 'otong', 'FS', 25, 6, 44),
    K(T('otong', 'teman-temannya'), ['otong', 'pakrt', 'kid'], 'FS', 15, 6, 44)]},
  {name: 'grow', why: 'one building, then two, then eleven: pull back to reveal the row', keys: [
    K(R.grow, 'pakrt', 'MS', 10, 5, 40),
    K(T('grow', 'sebelas'), ['pakrt', 'otong', 'kid'], 'WS', 15, 8, 46)]},
  {name: 'big', why: 'the biggest store in town, everyone around Pak RT, push in to end on him', keys: [
    K(R.big, ['pakrt', 'otong', 'kid'], 'WS', 15, 8, 46),
    K(T('big', 'terbesar'), 'pakrt', 'MS', 10, 4, 40, {push: 1.06})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
