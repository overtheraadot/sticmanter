import numpy as np, soundfile as sf, json
from scipy import signal
SR = 44100
import json as _j, os as _os
WARP = _j.load(open('audio/warp.json')) if _os.path.exists('audio/warp.json') else None
def toNew(x):
    if not WARP: return x
    A = WARP['anchors']
    if x <= A[0][0]: return x - A[0][0] + A[0][1]
    for i in range(len(A) - 1):
        if x <= A[i + 1][0]: k = (x - A[i][0]) / (A[i + 1][0] - A[i][0]); return A[i][1] + k * (A[i + 1][1] - A[i][1])
    return x - A[-1][0] + A[-1][1]
# No warp file in this reel: video is 81.97s (last shot end), narration ends 81.37s.
DUR = 82.6
N = int(DUR * SR)
rng = np.random.default_rng(3)
def T(n): return np.arange(n) / SR
def env(n, a=.005, d=.2, curve=4):
    t = T(n); e = np.minimum(1, t / max(a, 1e-4)) * np.exp(-np.maximum(0, t - a) * curve / max(d, 1e-4)); return e
def place(buf, x, at, g=1.0):
    i = int(toNew(at) * SR); j = min(len(buf), i + len(x))
    if i < 0 or i >= len(buf): return
    buf[i:j] += x[:j - i] * g
def bp(x, lo, hi, order=2):
    b, a = signal.butter(order, [lo / (SR / 2), min(hi / (SR / 2), .99)], 'band'); return signal.lfilter(b, a, x)
def lp(x, f, order=2):
    b, a = signal.butter(order, f / (SR / 2), 'low'); return signal.lfilter(b, a, x)
def hp(x, f, order=2):
    b, a = signal.butter(order, f / (SR / 2), 'high'); return signal.lfilter(b, a, x)

# ---------------- SFX ----------------
def whoosh(dur=.35, up=True):
    n = int(dur * SR); x = rng.standard_normal(n); t = T(n)
    lo, hi = bp(x, 250, 1200), bp(x, 1500, 6000); k = np.linspace(0, 1, n) if up else np.linspace(1, 0, n)
    e = np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 1.5
    return (lo * (1 - k) + hi * k) * e * 1.6
def thud(f0=70, dur=.35, g=1):
    n = int(dur * SR); t = T(n); f = f0 * (1 + 1.5 * np.exp(-t * 30))
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 12)
    x += lp(rng.standard_normal(n), 900) * np.exp(-t * 40) * .6
    return x * g
def clang(f0=520, dur=1.0):
    n = int(dur * SR); t = T(n); x = np.zeros(n)
    for k, (r, a, d) in enumerate([(1, 1, 5), (2.76, .6, 7), (5.4, .4, 10), (8.9, .25, 14), (1.5, .5, 6)]):
        x += a * np.sin(2 * np.pi * f0 * r * t + k) * np.exp(-t * d)
    x += hp(rng.standard_normal(n), 2000) * np.exp(-t * 60) * .8
    return x * .5 + thud(90, dur, .7)[:n]
def pluck(f, dur=.5, bright=.5):
    n = int(dur * SR); p = int(SR / f); buf = rng.uniform(-1, 1, p); out = np.zeros(n)
    for i in range(n):
        out[i] = buf[i % p]; buf[i % p] = bright * buf[i % p] + (1 - bright) * .5 * (buf[i % p] + buf[(i + 1) % p]) * .996 if False else .5 * (buf[i % p] + buf[(i + 1) % p]) * .995
    return out
def chime(f=1760, dur=.8):
    n = int(dur * SR); t = T(n)
    return (np.sin(2 * np.pi * f * t) + .5 * np.sin(2 * np.pi * f * 2.01 * t) + .3 * np.sin(2 * np.pi * f * 3 * t)) * np.exp(-t * 6) * np.minimum(1, t / .003) * .5
def sparkle_sfx():
    out = np.zeros(int(.7 * SR))
    for i, f in enumerate([2093, 2637, 3136, 4186]): place(out, chime(f, .5) * .5, i * .05)
    return out
def tick(): n = int(.04 * SR); t = T(n); return hp(rng.standard_normal(n), 3000) * np.exp(-t * 200) * .8 + np.sin(2 * np.pi * 2400 * t) * np.exp(-t * 150) * .4
def pop(f=600):
    n = int(.12 * SR); t = T(n); fr = f * (1 + 2 * t * 10); return np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t * 40)

# --- construction SFX (new for Bangun Rumah) ---
def dig(dur=.3):
    # shovel into dirt: gritty scrape + soft low thud
    n = int(dur * SR); t = T(n)
    x = bp(rng.standard_normal(n), 250, 2200) * np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 1.2
    x += lp(rng.standard_normal(n), 500) * np.exp(-t * 25) * .8
    return x * .9 + thud(60, dur, .5)
def hammer():
    # sharp hammer knock on wood/beam: metallic ping + tick
    out = clang(740, .28) * .8
    tk = tick() * .7
    out[:len(tk)] += tk
    return out
def brick():
    # soft brick set down: low thud + short dusty tap
    n = int(.16 * SR); t = T(n)
    tap = bp(rng.standard_normal(n), 700, 3200) * np.exp(-t * 55) * .7
    return thud(95, .22, .8)[:n] + tap
def tile_clatter():
    # roof tiles clattering: 4-5 small high clacks
    out = np.zeros(int(.55 * SR))
    for i, f in enumerate([1250, 980, 1450, 1100, 1600]):
        n = int(.07 * SR); t = T(n)
        cl = (np.sin(2 * np.pi * f * t) * np.exp(-t * 90) * .6
              + bp(rng.standard_normal(n), 2000, 6000) * np.exp(-t * 120) * .5)
        place(out, cl, i * .09)
    return out
def scrape(dur=.45):
    # plaster trowel scrape: smooth bandpassed noise, slow attack
    n = int(dur * SR); t = T(n)
    x = bp(rng.standard_normal(n), 1100, 4200) * np.sin(np.pi * np.clip(t / dur, 0, 1)) ** .8
    return x * .55

# ---------------- SFX placement (whisper word times, audio/words_new.json) ----------------
# L0 0.09-8.60 hook | L1 8.71-16.40 urutannya | L2 16.51-25.10 pondasi
# L3 25.21-34.80 miring | L4 34.91-42.50 kolom-balok | L5 42.61-48.10 dinding
# L6 48.10-54.80 atap | L7 54.91-60.89 finishing | L8 61.11-68.10 kokoh
# L9 68.21-75.80 hubungan | L10 75.91-81.37 closing
sfx = np.zeros(N)
# L0 hook
place(sfx, pop(500), 2.30, .35)                 # "dibangun?" 2.25-3.12
place(sfx, whoosh(.5), 6.10, .3)                # "tiba-tiba" 6.07-7.18
# L1 urutannya
place(sfx, tick(), 10.60, .35)                  # "urutannya" 10.55-11.75
place(sfx, pop(650), 12.10, .4)                 # "bangun" 12.07-12.53
# L2 pondasi — shovel digs
place(sfx, dig(), 16.60, .5)                    # "Pertama," 16.51-17.44
place(sfx, dig(), 17.50, .55)                   # "pondasi." 17.44-18.64
place(sfx, dig(), 20.00, .45)
place(sfx, dig(), 22.50, .45)
place(sfx, thud(55, .4, .7), 24.00, .6)         # "beban." ~24.2
# L3 miring — worried ticks + soft thuds
place(sfx, tick(), 25.30, .35)
place(sfx, thud(60, .3, .6), 28.00, .55)        # "miring" ~27.5-28.5
place(sfx, tick(), 30.50, .3)
place(sfx, thud(55, .35, .6), 32.50, .5)
# L4 kolom-balok — hammer knocks
place(sfx, hammer(), 35.60, .6)                 # "kolom" 35.57-36.34
place(sfx, hammer(), 36.80, .6)                 # "balok" 36.78-37.33
place(sfx, hammer(), 38.60, .5)
place(sfx, hammer(), 40.20, .5)
# L5 dinding — soft brick thuds + plaster scrape
place(sfx, brick(), 43.00, .6)                  # "dinding" 42.96-43.76
place(sfx, brick(), 43.80, .6)                  # "bata" 43.76-44.35
place(sfx, brick(), 44.60, .5)
place(sfx, scrape(), 45.30, .5)                 # "diplester," 45.15-46.35
place(sfx, brick(), 46.80, .5)
# L6 atap — tile clatter
place(sfx, tile_clatter(), 48.20, .6)           # "Atap" 48.10-48.54
place(sfx, tile_clatter(), 49.80, .5)
place(sfx, tile_clatter(), 51.50, .5)
place(sfx, tile_clatter(), 53.00, .5)
# L7 finishing reveal — chime + sparkle
place(sfx, chime(1568, 1.0) * .6, 55.80, .4)   # "finishing:" 55.76-56.96
place(sfx, sparkle_sfx(), 57.10, .35)           # "lantai," 57.01-58.16
place(sfx, chime(1760, 1.0) * .6, 59.00, .35)
# L8 kokoh — warm chime
place(sfx, chime(1760, 1.2) * .6, 62.30, .4)   # "kokoh" 62.29-62.87
place(sfx, sparkle_sfx(), 65.00, .3)
# L9 hubungan — soft chime on fondasi
place(sfx, chime(1568, 1.0) * .5, 71.00, .3)   # "fondasinya" 70.95-71.57
place(sfx, tick(), 73.50, .3)
# L10 closing — sparkle + gentle chime
place(sfx, sparkle_sfx(), 76.00, .35)
place(sfx, chime(2093, 1.2) * .5, 79.50, .3)
place(sfx, pop(650), 80.50, .3)

# ---------------- drop SFX (v2: house parts fall from the sky) ----------------
# Each drop starts at its shot start and lands ~1.0s later (DROP_DUR in shots.js).
# whoosh(1.0, up=False) = descending sweep across the fall; thud() = landing impact.
# Foundation drop (shot 2, L2 "Pertama, pondasi")
place(sfx, whoosh(1.0, up=False), 16.46, .5)
place(sfx, thud(65, .4, .8), 17.46, .8)
# Skeleton drop (shot 4, L4 "kolom sama balok")
place(sfx, whoosh(1.0, up=False), 34.86, .5)
place(sfx, thud(65, .4, .8), 35.86, .8)
# Walls drop (shot 5, L5 "dinding bata")
place(sfx, whoosh(1.0, up=False), 42.56, .5)
place(sfx, thud(65, .4, .8), 43.56, .8)
# Roof drop (shot 6, L6 "Atap dipasang")
place(sfx, whoosh(1.0, up=False), 48.10, .5)
place(sfx, thud(60, .45, .9), 49.10, .9)
# Finishing drop (shot 7, L7 "Terakhir finishing")
place(sfx, whoosh(1.0, up=False), 54.86, .5)
place(sfx, thud(60, .45, .9), 55.86, .9)

# ---------------- music (quiet plucked underscore, ~0.38 gain, same helpers as cat reel) ----------------
BPM = 104
BEAT = 60 / BPM
def midi(m): return 440 * 2 ** ((m - 69) / 12)
plk_cache = {}
def pizz(m, dur=.45, g=1.0):
    k = ('pz', m, round(dur, 2))
    if k not in plk_cache:
        x = pluck(midi(m), dur); n = len(x); t = T(n)
        x = bp(x, 180, 3500) * np.exp(-t * 7) + bp(rng.standard_normal(n), 1500, 5000) * np.exp(-t * 300) * .15
        plk_cache[k] = x / (np.max(np.abs(x)) + 1e-9)
    return plk_cache[k] * g
def glock(m, dur=1.2, g=1.0):
    n = int(dur * SR); t = T(n); f = midi(m)
    x = (np.sin(2 * np.pi * f * t) + .35 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t * 6) + .15 * np.sin(2 * np.pi * f * 5.4 * t) * np.exp(-t * 12))
    return x * np.exp(-t * 3.5) * np.minimum(1, t / .002) * .5 * g
def strings(ms, dur, g=1.0):
    n = int(dur * SR); t = T(n); x = np.zeros(n)
    for m in ms:
        for d in (-.004, 0, .005):
            ph = np.cumsum(midi(m) * (1 + d) * (1 + .003 * np.sin(2 * np.pi * 5 * t))) / SR; x += 2 * (ph % 1) - 1
    x = lp(x / (len(ms) * 3), 1100); e = np.minimum(1, t / .5) * np.minimum(1, (dur - t) / .5)
    return x * e * g
DM = [(38, (62, 65, 69)), (43, (62, 67, 71)), (38, (62, 65, 69)), (45, (61, 64, 67))]   # Dm G Dm A7
DMAJ = [(38, (62, 66, 69)), (43, (62, 67, 71)), (45, (61, 64, 69)), (38, (62, 66, 69))]  # D G A D
motif = [(0, 74), (.5, 77), (1, 81), (2, 79), (2.5, 77), (3, 76)]
music = np.zeros(N)
def playful(t0, t1, prog, g=1.0, glock_on=True, stabs=True):
    t = t0; bar = 0
    while t < t1 - .05:
        root, ch = prog[bar % 4]
        place(music, pizz(root, .5, .9), t, g); place(music, pizz(root + 7, .5, .7), t + 2 * BEAT, g)
        if stabs:
            for bt in (1, 3):
                for m in ch: place(music, pizz(m - 12, .3, .28), t + bt * BEAT, g)
        if glock_on and bar % 2 == 0:
            for (bt, m) in motif:
                mm = m if prog is DM else m + (1 if m % 12 in (5,) else 0)
                if t + bt * BEAT < t1: place(music, glock(mm, 1.0, .35), t + bt * BEAT, g)
        t += 4 * BEAT; bar += 1
# quiet plucked underscore throughout (~0.38 gain), no glock except the reveal
playful(0, 42.56, DM, .38, glock_on=False, stabs=False)
playful(42.56, 54.86, DM, .38, glock_on=False)
playful(54.86, 81.97, DMAJ, .38, glock_on=False)
# finishing reveal swell + light glock arpeggio
place(music, strings((50, 57, 62, 66), 3.9, .4), 54.86)
for k, m in enumerate([62, 66, 69, 74, 78]): place(music, glock(m, .9, .28), 55.9 + k * .25)
place(music, strings((50, 57, 62, 66), 1.6, .5), 79.5)
for m in (62, 66, 69, 74): place(music, pizz(m - 12, .8, .5), 79.5); place(music, glock(m + 12, 1.3, .25), 79.5)
music = lp(music, 6000)

# ---------------- VO + mix ----------------
vo, vsr = sf.read('audio/vo.wav')
if vo.ndim > 1: vo = vo.mean(1)
vo = signal.resample_poly(vo, SR, vsr)
vo = hp(vo, 90)
# gentle compression
envv = np.abs(signal.hilbert(vo)); envv = lp(envv, 20)
gain = np.where(envv > .15, (.15 / np.maximum(envv, 1e-6)) ** .4, 1.0); vo = vo * gain
vo = vo / np.max(np.abs(vo)) * .9
VO = np.zeros(N); VO[:min(N, len(vo))] = vo[:N]
# duck music under VO
venv = lp(np.abs(VO), 6); vtrack = np.clip(venv / .05, 0, 1)
duck = 1 - .55 * vtrack
mixL = VO * 1.0 + music * .22 * duck + sfx * .7
mixR = mixL.copy()
out = np.stack([mixL, mixR], 1)
fade = np.ones(N); fl = int(.5 * SR); fade[-fl:] = np.linspace(1, 0, fl); out *= fade[:, None]
pk = np.max(np.abs(out)); out = out / pk * .89
sf.write('audio/mix.wav', out, SR)
print('done', out.shape, 'rms dB', 20 * np.log10(np.sqrt(np.mean(out ** 2))))
