// GEMBALA GHEE set: a Gujarat village dairy yard — Otong's Gir cow herd and his
// humble hand-churn dairy shed. NOT the grocery store, NOT the shed backyard
// (mie instan), NOT the sawah: no shelves, no shop sign, no street, no cars,
// no rice plots. Rendered before (SetBefore) and after (SetAfter) the characters.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, Set, type Mats} from '../../engine/kits/ghee/ghee';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '09_ghee/voice.wav', bed: null};   // SOUND RULE: narration only, no music bed
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({d, f}) => (<>
  <Set m={d} f={f} />
</>);
export const SetAfter: React.FC<P> = () => null;
