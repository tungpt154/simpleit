"""mix.py — SWE-06 (circuit-board): synthesized hum + drone + relay/glock foley from events.json, two real silences, voice Hải Đăng.
Run: $LIB/.venv/bin/python video/tools/mix.py   (after core/render/events.mjs wrote video/events.json)"""
import json, os, sys
import numpy as np, soundfile as sf
from scipy.signal import resample_poly
LIB = os.environ.get('LIB', os.path.expanduser('~/lemo-opuscar')); sys.path.insert(0, LIB)
from core.audio.sfx import SR, t_, env_exp, bp, lp, hp, noise, norm, add

D = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); EP = os.path.dirname(D)
OUT = os.environ.get('OUT', os.path.join(D, 'out')); os.makedirs(OUT, exist_ok=True)
TL = json.load(open(os.path.join(D, 'timeline.json'))); DUR = TL['duration']
EV = json.load(open(os.path.join(D, 'events.json')))['ev']
N = int(round(DUR * SR)); rng = np.random.default_rng(2026101)
voice, vr = sf.read(os.path.join(EP, 'assets/audio/vo.vi/vo.vi.wav'), dtype='float32')
if voice.ndim > 1: voice = voice.mean(1)
if vr != SR: voice = resample_poly(voice, SR, vr).astype(np.float32)
SIL = [(32.0, 32.65), (58.15, 58.88)]               # real silences: only the mains hum stays under the voice
inSil = lambda t: any(a <= t <= b for a, b in SIL)
bed = np.zeros((N, 2)); fol = np.zeros((N, 2)); hum = np.zeros((N, 2))
tt = np.arange(N) / SR
# mains hum tuned to G1 (49 Hz) + 2nd harmonic
h = 0.5 * np.sin(2 * np.pi * 49 * tt) + 0.16 * np.sin(2 * np.pi * 98 * tt + 0.7); hum[:, 0] = hum[:, 1] = h * 0.5
# drone: G1 / D2 / G2 swell from the second beat, long note at the outro
C = TL['cuts']
def swell(t0, t1, f, g):
    m = (tt >= t0) & (tt < t1); e = np.zeros(N); x = (tt[m] - t0) / (t1 - t0); e[m] = np.minimum(1, x / 0.15) * np.minimum(1, (1 - x) / 0.2)
    return g * e * (np.sin(2 * np.pi * f * tt) + 0.3 * np.sin(2 * np.pi * f * 2.003 * tt))
dr = swell(C[1], C[12], 98, 0.18) + swell(C[1], C[12], 146.8, 0.10) + swell(C[2], C[12], 196, 0.06) + swell(C[12], DUR, 98, 0.22) + swell(C[12], DUR, 392, 0.05)
for a, b in SIL: dr[(tt > a) & (tt < b)] *= 0
bed[:, 0] += dr; bed[:, 1] += dr
BEAT = 0.6; S16 = 0.15
def tick(v=1.0):
    d = 0.05; return hp(noise(d), 5000) * env_exp(d, 0.006) * v
def kick(v=1.0):
    d = 0.3; f = 60 * (1 + 1.5 * np.exp(-t_(d) / 0.03)); return np.sin(2 * np.pi * np.cumsum(f) / SR) * env_exp(d, 0.09) * v
def relay(f=1.0, v=1.0):
    d = 0.09; x = np.zeros(int(d * SR)); a = bp(noise(0.012), 1500 * f, 4500 * f) * env_exp(0.012, 0.003)
    x[:len(a)] += a; s = int(0.035 * SR); b = bp(noise(0.012), 900 * f, 3000 * f) * env_exp(0.012, 0.004); x[s:s + len(b)] += b * 0.8
    x += np.sin(2 * np.pi * 180 * f * t_(d)) * env_exp(d, 0.02) * 0.3; return norm(x) * v
def glock(m=79, v=1.0, d=1.2):
    f = 440 * 2 ** ((m - 69) / 12); t = t_(d); mod = np.sin(2 * np.pi * f * 3.5 * t) * 2.0 * np.exp(-t / 0.15)
    return norm(np.sin(2 * np.pi * f * t + mod) * env_exp(d, 0.35)) * v
def whoosh(d=0.5, v=1.0):
    n = noise(d); out = np.zeros_like(n)
    for i in range(0, len(n), 480):
        hi = min(len(n), i + 480); f = 500 + 2400 * np.sin(np.pi * i / len(n)); out[i:hi] = bp(n[max(0, i - 2000):hi], f * .7, f * 1.3)[-(hi - i):]
    return norm(out * np.sin(np.pi * t_(d) / d) ** 2) * v
def scratch(d=0.35, v=1.0):
    return norm(bp(noise(d), 2500, 6500) * (rng.random(int(d * SR)) > 0.55)) * np.minimum(1, t_(d) / 0.02) * np.exp(-t_(d) / 0.3) * v
# sparse pulse: 16th ticks on odd 16ths and soft kick on beats in the "running" sections
for a, b in [(C[2], C[4]), (C[6], C[8]), (C[9], C[12])]:
    t = a; i = 0
    while t < b - 0.3:
        if not inSil(t):
            if i % 4 == 0: add(bed, kick(0.5), t, 0.5)
            elif i % 2 == 1: add(bed, tick(), t, 0.10 + 0.05 * (i % 4 == 3))
        t += S16; i += 1
G = [67, 71, 74, 79, 83]
for e in EV:
    t = e['t']; ty = e['type']
    if t < 0 or inSil(t): continue
    if ty == 'whip': add(fol, whoosh(0.46), t, 0.55, 0)
    elif ty == 'gate': add(fol, relay(1.0), t, 0.5, -0.2)
    elif ty == 'closed': add(fol, relay(0.7), t, 0.7, -0.3); add(fol, glock(55, 0.5, 1.0), t, 0.4, -0.3)
    elif ty == 'full': add(fol, relay(0.85), t, 0.6, 0.3); add(fol, glock(62, 0.5, 1.0), t, 0.4, 0.3)
    elif ty == 'ok': add(fol, relay(1.2), t, 0.6); add(fol, glock(79, 0.8, 1.6), t, 0.55)
    elif ty == 'led': add(fol, glock(91, 0.8, 3.0), t, 0.6); add(fol, glock(79, 0.6, 3.0), t, 0.4)
    elif ty == 'pad': add(fol, glock(G[int(abs(hash(e['id'])) % 5)] + 12, 0.5, 0.7), t, 0.22)
    elif ty == 'plot': add(fol, scratch(0.3), t, 0.12)
    elif ty == 'pulse' and e.get('col') == 's': add(fol, glock(86, 0.4, 0.6), t, 0.15, 0.4)
# bed to ~16 dB under the voice, foley ~11 dB under
act = np.abs(voice) > 0.02
vrms = np.sqrt(np.mean(voice[act] ** 2)); L = len(voice)
def level(x):
    m = x[:L][act]; return np.sqrt(np.mean(m ** 2)) if len(m) else 1.0
tot_bed = bed + hum
bed_g = vrms * 10 ** (-16 / 20) / max(level(tot_bed.mean(1)), 1e-9)
fol_g = vrms * 10 ** (-11 / 20) / max(level(fol.mean(1)), 1e-9)
# duck the bed under speech (smooth), raise in gaps
win = 2400; lv = np.abs(voice); lv = np.pad(lv, (0, (-L) % win)).reshape(-1, win).mean(1)
g = np.interp(np.arange(L), np.arange(len(lv)) * win, np.where(lv > 0.012, 0.8, 1.15)); duck = np.ones(N); duck[:L] = g
mix = tot_bed * bed_g * duck[:, None] + fol * fol_g
mix[:L, 0] += voice; mix[:L, 1] += voice
for a, b in SIL:                                      # digital zero except hum + voice
    m = (tt > a) & (tt < b); mix[m, 0] = hum[m, 0] * bed_g * 0.8 + (voice[m[:L]] if False else 0); mix[m, 1] = mix[m, 0]
    vm = np.zeros(N, bool); vm[:L] = m[:L]; mix[vm, 0] += voice[m[:L]]; mix[vm, 1] += voice[m[:L]]
mix = np.clip(mix, -0.98, 0.98)
sf.write(os.path.join(OUT, 'mix.wav'), mix.astype(np.float32), SR, subtype='PCM_24')
print('mix ok', DUR, 'voice rms', round(float(vrms), 4), 'bed', round(float(bed_g), 3), 'fol', round(float(fol_g), 3))
