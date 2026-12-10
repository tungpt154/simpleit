"""mix.py — IT-21 (swiss-motion): vibraphone/kalimba/marimba/electric bass at 100 BPM (D minor), the score builds layer by layer like the stack on screen;
foley (print/hardware: tick, block snap, kernel thunk, slide, knife) from events.json; real silences (music + foley at digital zero) before the
word "kernel" in the hook and before "Windows có chế độ Hyper-V"; voice Hải Đăng from vo.vi.wav. Output out/mix.wav.
Run: $LIB/.venv/bin/python video/mix.py (after tools/prepare.py and core/render/events.mjs)."""
import json, os, sys
import numpy as np, soundfile as sf, soxr
LIB = os.environ.get('LIB', os.path.expanduser('~/lemo-opuscar')); sys.path.insert(0, LIB)
from core.audio.sfx import SR, bp, lp, hp, add, compress, limit
from core.audio import sampler as S
D = os.path.dirname(os.path.abspath(__file__)); EP = os.path.dirname(D)
OUT = os.environ.get('OUT', os.path.join(D, 'out')); os.makedirs(OUT, exist_ok=True)
TLJ = json.load(open(os.path.join(D, 'timeline.json'))); K = TLJ['K']; DUR = TLJ['dur']
E = json.load(open(os.path.join(D, 'events.json')))['ev']
NS = int(round(DUR * SR)); rng = np.random.default_rng(21); S.seed(2026021)
mus = np.zeros((NS, 2), np.float32); fol = np.zeros((NS, 2), np.float32); room = np.zeros((NS, 2), np.float32); vo = np.zeros((NS, 2), np.float32)
tt = lambda d: np.arange(int(d * SR)) / SR
db = lambda x: 10 ** (x / 20)
SIL = [(8.12, K['b1_kernel'] - .02), (62.3, K['b8_win'] - .02)]
quiet = lambda t: any(a <= t < b for a, b in SIL)
def put(buf, x, t, g=1., pan=0.):
    if 0 <= t < DUR: add(buf, np.asarray(x, np.float32), t, g, pan)
BEAT = .6; BAR = 4 * BEAT
CH = [('D', 50, (62, 65, 69)), ('Bb', 46, (58, 62, 65)), ('F', 53, (60, 65, 69)), ('C', 48, (60, 64, 67))]
def note(inst, t, m, d, v, pan=0., g=1.):
    if not quiet(t): put(mus, S.note(inst, m, d, v), t, g, pan)
t = 0.; bar = 0; PAGES = [0, 9.40, 19.15, 27.08, 35.10, 41.15, 49.70, 59.35, 69.40]
while t < K['b9_kh'] + 1.5:
    root, bm, tr = CH[bar % 4]
    # vibraphone arpeggio: sparse in the hook, full from page 2
    for i in range(8):
        tn = t + i * BEAT / 2
        if tn < 9.4 and i % 2: continue
        if tn > K['b9_kh'] + .2: break
        note('vibraphone', tn, tr[(i * 2 + (i // 3)) % 3] + 12, .35, .5 if i % 2 == 0 else .38, -.2, .8)
    if 19.15 <= t < 69.4 or t >= 69.4 and t < 70:
        note('electric_bass', t, bm - 12, BEAT * 1.8, .7, 0, .8); note('electric_bass', t + 2 * BEAT, bm - 12 + (7 if bar % 2 else 0), BEAT * .9, .6, 0, .6)
    if 35.1 <= t < 59.35 or 59.35 <= t < 68:
        for j in (1, 3, 5, 7): note('marimba', t + j * BEAT / 2, tr[j % 3] + 12 + (12 if j == 7 else 0), .25, .4, .3, .7)
    t += BAR; bar += 1
# resolve: marimba chord on "có thể kết hợp"
for m in (50, 57, 62, 66): note('marimba', K['b9_kh'] + .15, m + 12, 1.6, .5, 0, .8)
note('glockenspiel', K['b9_kh'] + .15, 'D6', 2.0, .45, .1, .7)
note('glockenspiel', K['b1_kernel'] + .02, 'A5', 1.5, .5, 0, .8)       # first sound after silence 1: the kernel
note('glockenspiel', K['b8_win'] + .02, 'F5', 1.5, .5, 0, .8)          # first sound after silence 2
# hi-hat-like ticks (printing-press pulse) from page 4 to page 8
for k in range(int((59.35 - 27.08) / (BEAT / 2))):
    tn = 27.08 + k * BEAT / 2
    if not quiet(tn):
        x = hp(rng.standard_normal(int(.03 * SR)), 6000) * np.exp(-tt(.03) / .006); put(mus, x, tn, .07 if k % 2 else .11, .25)
# foley
def tick(): x = hp(rng.standard_normal(int(.012 * SR)), 3500) * np.exp(-tt(.012) / .003); y = np.sin(2 * np.pi * 1900 * tt(.06)) * np.exp(-tt(.06) / .012) * .4; y[:len(x)] += x; return y * .5
def snap(v=1.): d = .16; y = np.sin(2 * np.pi * (260 + 520 * np.exp(-tt(d) / .02)) * tt(d)) * np.exp(-tt(d) / .035) * .8; c = bp(rng.standard_normal(int(.01 * SR)), 1500, 7000) * np.exp(-tt(.01) / .003); y[:len(c)] += c * .9; return y * (.7 + .3 * v)
def thunk(v=1.): d = .5; f = 62 * (1 + 1.4 * np.exp(-tt(d) / .05)); y = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt(d) / .16); c = bp(rng.standard_normal(int(.01 * SR)), 800, 4000) * np.exp(-tt(.01) / .003); y[:len(c)] += c * .7; return y * (.8 + .4 * v)
def slide(): d = .35; n = bp(rng.standard_normal(int(d * SR)), 700, 4500) * np.sin(np.pi * tt(d) / d) ** 2; return n * .35
def knife(): d = .25; n = bp(rng.standard_normal(int(d * SR)), 3000, 9000) * np.exp(-tt(d) / .05) * np.minimum(1, tt(d) / .01); return n * .55
def pan(): d = .5; n = bp(rng.standard_normal(int(d * SR)), 250, 2600) * np.sin(np.pi * tt(d) / d) ** 2; return n * .5
for e in E:
    t, ty, v = e['t'], e['type'], e.get('v', .6)
    if quiet(t) and ty != 'thunk': continue
    if ty == 'tick': put(fol, tick(), t, .5, 0)
    elif ty == 'snap': put(fol, snap(v), t, .6, rng.uniform(-.2, .2))
    elif ty == 'thunk': put(fol, thunk(v), t, .75, 0)
    elif ty == 'slide': put(fol, slide(), t, .6, 0)
    elif ty == 'knife': put(fol, knife(), t, .6, rng.uniform(-.2, .2))
    elif ty == 'pan': put(fol, pan(), t - .05, .6, 0)
def silence(buf, a, b, fade=.05):
    i0, i1 = int(a * SR), int(b * SR); f = int(fade * SR); buf[i0:i0 + f] *= np.linspace(1, 0, f)[:, None]; buf[i0 + f:i1] = 0
for a, b in SIL: silence(fol, a, b - .02, .03)
# faint room tone (drops out in silences too: a real silence has nothing but the voice)
rt = lp(rng.standard_normal(NS), 700) * .006; room[:, 0] += rt; room[:, 1] += np.roll(rt, 211)
for a, b in SIL: silence(room, a, b, .1)
# voice
v, sr = sf.read(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.vi.wav'), dtype='float32')
if v.ndim > 1: v = v.mean(1)
v = soxr.resample(v, sr, SR); vo_m = np.zeros(NS, np.float32); vo_m[:min(NS, len(v))] = v[:NS]
vo_m = hp(vo_m, 70); vo_m = compress(vo_m / (np.abs(vo_m).max() + 1e-9) * .8, thr=.2, ratio=3.0, att=.004, rel=.1)
vo[:, 0] = vo[:, 1] = vo_m
env = np.convolve(np.abs(vo_m), np.ones(int(.05 * SR)) / int(.05 * SR), 'same'); on = (env > .02).astype(np.float32)
att, rel = int(.06 * SR), int(.35 * SR); dk = np.zeros(NS, np.float32); g = 0.
for j in range(0, NS, 240):
    tg = on[j]; g += (tg - g) * (240 / att if tg > g else 240 / rel); dk[j:j + 240] = g
mus = mus * (1 - (1 - db(-6)) * dk)[:, None]
rms = lambda x: float(np.sqrt(np.mean(x[np.abs(x).max(1) > 1e-4] ** 2))) if np.any(np.abs(x) > 1e-4) else 1.
act = np.abs(vo_m) > .02
def lvl(x): m = x.mean(1)[act]; return float(np.sqrt(np.mean(m ** 2))) if len(m) else 1.
vr = float(np.sqrt(np.mean(vo_m[act] ** 2)))
mus_g = vr * db(-14) / max(lvl(mus), 1e-9); fol_g = vr * db(-12) / max(lvl(fol), 1e-9)
mix = vo + mus * mus_g + fol * fol_g + room
mix = np.stack([limit(mix[:, c], .95) for c in range(2)], 1)
sf.write(os.path.join(OUT, 'mix.wav'), mix[:NS].astype(np.float32), SR)
st = os.path.join(OUT, 'stems'); os.makedirs(st, exist_ok=True)
for nme, x in [('vo', vo), ('music', mus * mus_g), ('foley', fol * fol_g), ('room', room)]: sf.write(os.path.join(st, nme + '.wav'), x[:NS].astype(np.float32), SR)
print('voice rms dB', round(20 * np.log10(vr), 1), 'music/voice dB', round(20 * np.log10(lvl(mus * mus_g) / vr), 1), 'peak', float(np.abs(mix).max()))
