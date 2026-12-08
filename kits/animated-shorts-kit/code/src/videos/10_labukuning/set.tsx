// LABU KUNING set: Otong's village kitchen (dapur) + Elbina market stall (lapak pasar) in Kudus.
// NOT the grocery store, NOT the sawah, NOT the shed backyard: no shelves, no shop sign, no
// street, no cars, no rice field, no noodle rack. Kitchen (tungku stove + worktable with
// pumpkins, brownie trays, pumpkin-flour sacks) back-left; Elbina stall (counter + striped
// awning + ELBINA sign + brownie boxes) back-right; house wall + trees at the very back.
// Rendered before (SetBefore) and after (SetAfter) the characters.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, Set, type Mats} from '../../engine/kits/dapur/dapur';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '10_labukuning/voice.wav', bed: null};   // SOUND RULE: narration only, no music bed
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({d, f}) => (<>
  <Set m={d} f={f} />
</>);
export const SetAfter: React.FC<P> = () => null;
