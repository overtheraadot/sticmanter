// BECAK MESIN set: a village street + Otong's small backyard workshop (engine/kits/becak).
// NOT the grocery store, NOT mie instan's shed: no shelves, no shop sign, no noodle props.
// Rendered before (SetBefore) and after (SetAfter) the characters.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, Set, type Mats} from '../../engine/kits/becak/becak';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '07_becakmesin/voice.wav', bed: null};   // SOUND RULE: narration only, no music bed
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({d, f}) => (<>
  <Set m={d} f={f} />
</>);
export const SetAfter: React.FC<P> = () => null;
