// SALAH JAHIT LAYAR set: a fishing village + harbour (pelabuhan kit) — Otong's pier
// where he sews his sail, boats moored behind, fishermen's houses at the back.
// NOT the grocery store, NOT the sawah: no shelves, no shop sign, no rice plots,
// no street, no cars. Rendered before (SetBefore) and after (SetAfter) the characters.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, Set, type Mats} from '../../engine/kits/pelabuhan/pelabuhan';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '11_jahitlayar/voice.wav', bed: null};   // SOUND RULE: narration only, no music bed
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({d, f}) => (<>
  <Set m={d} f={f} />
</>);
export const SetAfter: React.FC<P> = () => null;
