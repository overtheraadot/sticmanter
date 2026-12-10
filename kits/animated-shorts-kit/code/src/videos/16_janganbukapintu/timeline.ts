// JANGAN BUKA PINTU timeline: STILLS ONLY — no voice audio, no narration words.
// The ONE exception is the title: the intro title card ("JANGAN BUKA PINTU JAM 12
// MALAM!") renders as the kit-native caption (WORDS/CAPS) during the 'judul' take
// (0-4 s), so S01/S02 show the title. When real narration is recorded later, these
// WORDS are replaced by the whisper alignment (the narration starts with the title).
// bundle10 (Zo review fixes, 2026-12-10): 52 stills, 103 s / 3090f. New take
// 'tutup' (S27/S28, the missing "decides not to open" beat); S24 phone hold 3 s;
// hesitation trims in siapa/pakrt/kaget; reveal holds longer in balik.
// Net: +4 s (tutup) +3 s (balik holds) +1 s (S24 hold) -1 s (siapa) -2 s (pakrt)
// -1 s (kaget) -1 s (S26 trim) = 100 s -> 103 s.
export const FPS = 30;
export const OLD_TOTAL = 3090;
export const WORDS: [string, number, number][] = [["JANGAN", 0, 0.7], ["BUKA", 0.7, 1.4], ["PINTU", 1.4, 2.1], ["JAM", 2.1, 2.7], ["12", 2.7, 3.2], ["MALAM!", 3.2, 4.0]];
export const CAPS: [number, number][] = [[0, 5]];
export const SHOT_START: Record<string, number> = {"judul": 0, "mainhp": 120, "ketok": 420, "siapa": 660, "pakrt": 810, "hampir": 990, "pesan": 1230, "tutup": 1470, "kaget": 1590, "seram": 1740, "mundur": 2040, "balik": 2220, "tenang": 2610, "teriak": 2790, "tamat": 2970};
export const SHOT_REAL: Record<string, number> = {"judul": 0.0, "mainhp": 4.0, "ketok": 14.0, "siapa": 22.0, "pakrt": 27.0, "hampir": 33.0, "pesan": 41.0, "tutup": 49.0, "kaget": 53.0, "seram": 58.0, "mundur": 68.0, "balik": 74.0, "tenang": 87.0, "teriak": 93.0, "tamat": 99.0};
export const WORDS_REAL: [string, number, number][] = [["JANGAN", 0, 0.7], ["BUKA", 0.7, 1.4], ["PINTU", 1.4, 2.1], ["JAM", 2.1, 2.7], ["12", 2.7, 3.2], ["MALAM!", 3.2, 4.0]];
export const END_REAL = 103;
export const VOICE_END = 103;
export const WARP: [number, number][] = [[0, 0], [103, 103]];
export const warp = (t: number) => t;
