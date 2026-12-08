// GALI AIR DI BUKIT set: a dry hillside (Karnataka feel) — Otong digs suranga
// tunnels into the hill looking for water.
// NOT the grocery store, NOT the sawah, NOT the shed: no shelves, no shop sign,
// no street, no cars, no paddy water, no shed.
// Rendered before (SetBefore) and after (SetAfter) the characters.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, Set, type Mats} from '../../engine/kits/bukit/bukit';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '06_galiair/voice.wav', bed: null};   // SOUND RULE: narration only, no music bed
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({d, f}) => (<>
  <Set m={d} f={f} />
</>);
export const SetAfter: React.FC<P> = () => null;
