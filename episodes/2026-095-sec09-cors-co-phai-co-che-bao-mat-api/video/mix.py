"""mix.py — SEC-09 (pictogram-motion): bộ gõ điện tử + pluck/mallet tổng hợp (numpy, 108 BPM, Sol thứ) + foley + lời đọc Hải Đăng → out/mix.wav
Chạy: "$LIB/.venv/bin/python" video/mix.py (sau tools/prepare.py). Mốc từ timeline.json (K). Không sample ngoài.
Lặng thật (nhạc+foley = 0): TL.sil (ngay trước "401"). Pedal: TL.pedal (73,14→74,04, chỉ còn drone nhẹ)."""
import json, os, sys
import numpy as np, soundfile as sf, soxr
LIB = os.environ.get('LIB', os.path.expanduser('~/lemo-opuscar')); sys.path.insert(0, LIB)
from core.audio.sfx import SR, bp, lp, hp, add, compress, limit, noise, thump, t_, env_exp, norm, ding, click
D = os.path.dirname(os.path.abspath(__file__)); EP = os.path.dirname(D)
OUT = os.environ.get('OUT', os.path.join(D, 'out')); os.makedirs(OUT, exist_ok=True)
TL = json.load(open(os.path.join(D, 'timeline.json'))); K = TL['K']; DUR = float(TL['dur']); N = int(DUR * SR); SIL = [tuple(x) for x in TL['sil']]; PED = [tuple(x) for x in TL['pedal']]
rng = np.random.default_rng(95); tt = np.arange(N) / SR
v, vsr = sf.read(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.vi.wav'), dtype='float32')
if v.ndim > 1: v = v.mean(1)
if vsr != SR: v = soxr.resample(v, vsr, SR)
vo = np.zeros(N); vo[:min(N, len(v))] = v[:N]; vo = hp(vo, 90); vo = compress(vo / (np.abs(vo).max() + 1e-9) * 0.9, thr=0.22, ratio=3.0, att=0.003, rel=0.12)
smooth = lambda x, sec: np.convolve(x, np.ones(max(1, int(sec * SR))) / max(1, int(sec * SR)), 'same')
vmask = (smooth(np.abs(vo), .08) > .02).astype(float); vmask = np.clip(smooth(np.maximum(vmask, np.roll(vmask, int(.12 * SR))), .15) * 1.3, 0, 1)
def pluck(f, d=1.2):
    n = int(SR / f); buf = rng.uniform(-1, 1, n); out = np.zeros(int(d * SR))
    for i in range(len(out)): out[i] = buf[i % n]; buf[i % n] = .5 * (buf[i % n] + buf[(i + 1) % n]) * .996
    return norm(out) * np.exp(-t_(d) / (d * .45))
def mallet(f, d=1.4):
    t = t_(d); x = sum(a * np.sin(2 * np.pi * f * m * t + rng.random() * 6) * np.exp(-t / tau) for m, a, tau in [(1, 1, .5), (3.9, .3, .12), (9.2, .1, .05)]); x[:int(.002 * SR)] *= np.linspace(0, 1, int(.002 * SR)); return norm(x)
def kick(): t = t_(.3); f = 46 + 70 * np.exp(-t / .025); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / .1)
def rim(): d = .08; t = t_(d); return norm(hp(noise(d), 1500) * env_exp(d, .005) + np.sin(2 * np.pi * 1700 * t) * env_exp(d, .01))
def clap(): d = .22; x = bp(noise(d), 1000, 3500) * env_exp(d, .05); return norm(x * (1 + .6 * (np.sin(2 * np.pi * 90 * t_(d)) > 0)))
def hat(): d = .05; return norm(hp(noise(d), 7000) * env_exp(d, .012))
def tick(): d = .02; t = t_(d); return np.sin(2 * np.pi * rng.uniform(8000, 12000) * t) * np.exp(-t / .004)
def whoosh(d, f0, f1):
    n = noise(d); out = np.zeros_like(n); hop = 480
    for i in range(0, len(n), hop): f = f0 + (f1 - f0) * i / len(n); s = bp(n[max(0, i - 3000):i + hop], f * .6, f * 1.5)[-hop:]; out[i:i + len(s)] = s
    return norm(out * np.sin(np.pi * t_(d) / d) ** 2)
def kbd(): d = .05; t = t_(d); return norm(hp(noise(d), 2500) * env_exp(d, .003) + np.sin(2 * np.pi * 2200 * t) * env_exp(d, .008))
fx = np.zeros((N, 2)); G = lambda x, at, g=1, p=0: add(fx, x, at, g, p)
cuts = [K['beat%d' % i] for i in range(2, 9)]
G(thump(v=1.0, f=60), .02, .55, 0); G(clap(), .02, .3, 0)
for c in cuts: G(whoosh(.3, 500, 3000), c - .3, .25, 0); G(clap(), c, .32, 0); G(thump(v=1.0, f=55), c, .45, 0)
for t0 in (K['b1_req'], K['b1_resp']): G(tick(), t0, .45, 0)
G(ding(1.0), K['b1_ok'], .35, .2); G(rim(), K['b1_flash'], .3, 0)
G(thump(v=1.0, f=58), K['b2b'] - .75 + .1, .3, 0); G(thump(v=1.0, f=50), K['b2_x'], .5, 0); G(ding(1.0), K['b2c'] + .1, .35, 0)
for i in range(4): G(kbd(), K['beat3'] + .35 + i * .18, .4, -.3 + .2 * i)
G(rim(), K['b3_hl_a'], .35, 0)
for i in range(7): G(kbd(), K['b3b'] + .2 + i * .18, .35, -.3 + .1 * i)
G(ding(1.0), K['b3_out'] + .2, .38, 0); G(thump(v=1.0, f=50), K['b3_x'], .5, 0); G(rim(), K['b3c'], .25, 0)
G(tick(), K['b4_req'], .45, -.3); G(tick(), K['b4_tick'], .5, -.4); G(thump(v=1.0, f=52), K['b4_drop'] + .1, .6, 0); G(tick(), K['b4_up'], .4, .3)
G(tick(), K['b5_a1'], .45, -.3); G(ding(1.0), K['b5_tick'], .35, -.4); G(tick(), K['b5c'] + .3, .45, .3); G(ding(1.0), K['b5c'] + .3, .3, .3)
G(tick(), K['b6_run'], .4, 0); G(thump(v=1.0, f=45), K['b6_slam'], .75, 0); G(rim(), K['b6_slam'], .35, 0)
G(mallet(587), K['b6_ok'], .3, .2); G(click(), K['b6b'] + .1, .5, 0); G(mallet(392, 2.0), K['b6c'] + .6, .2, 0)
for i in range(6): G(tick(), K['b7_pass'] + i * .42, .3, -.6 + .24 * i)
G(thump(v=1.0, f=55), K['b7_x'] + .1, .4, 0); G(clap(), K['b7_plate'], .22, 0); G(ding(1.0), K['b7_ok'], .38, 0)
G(mallet(392, 2.5), K['b8_r1'], .3, -.2); G(mallet(466, 2.5), K['b8_r2'], .3, .2); G(thump(v=1.0, f=48), K['b8b'] + .2, .5, 0); G(mallet(587, 3.0), K['b8b'] + .25, .25, 0)
for j in range(8): G(ding(1.0), K['tick_done'] + j * .12, .12 + .02 * j, -.5 + j * .14)
fx *= (1 - .5 * vmask)[:, None]
BT = 60 / 108; bar = BT * 4; hz = lambda n: 440 * 2 ** ((n - 69) / 12); mus = np.zeros((N, 2)); M = lambda x, at, g=1, p=0: add(mus, x, at, g, p)
CH = [[43, 50, 58], [39, 46, 55], [46, 53, 62], [41, 48, 57]]   # Gm · Ebmaj7 · Bb · F
nb = int(DUR / bar) + 1
amp = lambda t: float(np.interp(t, [0, 8, 24, 42, 52, 61, 74.0, 75.8, DUR], [.7, .8, .9, 1, 1, 1, .45, .3, 0]))
for b in range(nb):
    t0 = b * bar; ch = CH[b % 4]
    if t0 > DUR - 1.5: break
    G_ = lambda x, at, g, p=0: M(x, at, g * amp(at), p)
    for k in range(4):
        if (b + k) % 2 == 0 or k == 0: G_(kick(), t0 + k * BT, .22 if k == 0 else .14)
    for k in range(8): G_(hat(), t0 + k * BT / 2, .035 if k % 2 else .02, rng.uniform(-.5, .5))
    G_(clap(), t0 + BT, .06); G_(clap(), t0 + 3 * BT, .06)
    for k, n in enumerate((ch[0] + 12, ch[1] + 12, ch[2], ch[1] + 12)): G_(pluck(hz(n), 1.0), t0 + k * BT + BT / 2, .1, -.3 + .2 * k)
    if b % 2 == 0: G_(mallet(hz(ch[2] + 12), 1.8), t0, .07, .3)
drone = np.sin(2 * np.pi * hz(31) * tt) * np.interp(tt, [0, 2, DUR - 2, DUR], [.3, 1, 1, 0]); mus += (drone * .08)[:, None]
mus *= (1 - .5 * vmask)[:, None]
for a, b in PED:   # pedal: bỏ bộ gõ, chỉ còn drone
    i0, i1 = int(a * SR), int(b * SR); mus[i0:i1] = (drone[i0:i1] * .08)[:, None]; fx[i0:i1] = 0
for a, b in SIL:
    i0, i1 = int(a * SR), int(b * SR); r = int(.03 * SR)
    for x in (mus, fx): x[i0:i1] = 0; x[i0 - r:i0] *= np.linspace(1, 0, r)[:, None]
mus *= np.clip((DUR - tt) / 1.2, 0, 1)[:, None]
rms = lambda x: float(np.sqrt(np.mean(np.square(x)) + 1e-12)); db = lambda x: 20 * np.log10(x + 1e-12); sp = vmask > .5
mus *= 10 ** ((db(rms(vo[sp])) - 14 - db(rms(mus[sp]))) / 20); fx *= 10 ** ((db(rms(vo[sp])) - 12 - db(rms(fx[sp]))) / 20)
mix = np.stack([vo, vo], 1) * .95 + mus + fx; pk = np.abs(mix).max(); mix = mix / pk * .89; mix = np.stack([limit(mix[:, 0], .63), limit(mix[:, 1], .63)], 1) / .63 * .85
sf.write(os.path.join(OUT, 'mix.wav'), mix.astype(np.float32), SR, subtype='FLOAT')
print('mix.wav', DUR, 's | lời hơn nhạc', round(db(rms(vo[sp])) - db(rms(mus[sp])), 1), 'dB | hơn foley', round(db(rms(vo[sp])) - db(rms(fx[sp])), 1), 'dB')
