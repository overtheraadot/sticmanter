// KOLAM BAMBU set: a village fish pond (kolam ikan) — Otong's pond with bamboo poles,
// Pak RT's own pond beside it, and the big shade tree. NOT the grocery store, NOT the
// sawah rice field, NOT the shed backyard: no shelves, no shop sign, no street, no cars,
// no shed, no rice rows.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, Set, type Mats} from '../../engine/kits/kolam/kolam';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '12_kolambambu/voice.wav', bed: null};   // SOUND RULE: narration only, no music bed
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({d, f}) => (<>
  <Set m={d} f={f} />
</>);
export const SetAfter: React.FC<P> = () => null;
