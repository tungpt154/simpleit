"""mix.py — SEC-06 (glass-product): nhạc điện tử tối giản (tổng hợp numpy, 96 BPM, Rê thứ) + foley thuỷ tinh/kim loại + lời đọc Hải Đăng → out/mix.wav
Chạy: "$LIB/.venv/bin/python" video/mix.py   (sau tools/prepare.py). Mốc lấy từ timeline.json (K). Không dùng sample ngoài: license ở CREDITS.
Lặng thật (nhạc + foley = 0): K.sil1 (xung ngược tắt, B3a) · K.sil2 (trước "Đúng key thì…", key cắm)."""
import json, os, sys
import numpy as np, soundfile as sf, soxr
LIB = os.environ.get('LIB', os.path.expanduser('~/lemo-opuscar')); sys.path.insert(0, LIB)
from core.audio.sfx import SR, bp, lp, hp, add, compress, limit, noise, thump, t_, env_exp, norm, click, ding
D = os.path.dirname(os.path.abspath(__file__)); EP = os.path.dirname(D)
OUT = os.environ.get('OUT', os.path.join(D, 'out')); os.makedirs(OUT, exist_ok=True)
TL = json.load(open(os.path.join(D, 'timeline.json'))); K = TL['K']; DUR = float(TL['dur']); N = int(DUR * SR); SIL = [tuple(x) for x in TL['sil']]
rng = np.random.default_rng(92); tt = np.arange(N) / SR
v, vsr = sf.read(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.vi.wav'), dtype='float32')
if v.ndim > 1: v = v.mean(1)
if vsr != SR: v = soxr.resample(v, vsr, SR)
vo = np.zeros(N); vo[:min(N, len(v))] = v[:N]; vo = hp(vo, 90); vo = compress(vo / (np.abs(vo).max() + 1e-9) * 0.9, thr=0.22, ratio=3.0, att=0.003, rel=0.12)
smooth = lambda x, sec: np.convolve(x, np.ones(max(1, int(sec * SR))) / max(1, int(sec * SR)), 'same')
vmask = np.clip((smooth(np.abs(vo), .08) > .02).astype(float), 0, 1); vmask = np.clip(smooth(np.maximum(vmask, np.roll(vmask, int(.12 * SR))), .15) * 1.3, 0, 1)
def tone(f, d, parts=((1, 1, .9), (2.76, .35, .4), (5.4, .15, .18))):
    x = np.zeros(int(d * SR)); t = np.arange(len(x)) / SR
    for m, a, tau in parts: x += a * np.sin(2 * np.pi * f * m * t + rng.random() * 6) * np.exp(-t / tau)
    x[:int(.002 * SR)] *= np.linspace(0, 1, int(.002 * SR)); return x / (np.abs(x).max() + 1e-9)
def shimmer(d):
    n = noise(d); out = np.zeros_like(n); hop = 480
    for i in range(0, len(n), hop):
        f = 2500 + 5500 * (i / len(n)); s = bp(n[max(0, i - 4000):i + hop], f * .8, f * 1.25)[-hop:]; out[i:i + len(s)] = s
    t = t_(d); part = sum(a * np.sin(2 * np.pi * f * t + rng.random() * 6) for f, a in [(3136, .5), (4435, .35), (5274, .25)])
    return norm((out * .7 + part * .1) * np.sin(np.pi * t / d) ** 2)
def mclick(): d = .12; t = t_(d); return norm(hp(noise(d), 3000) * env_exp(d, .0012) + sum(a * np.sin(2 * np.pi * f * t) * env_exp(d, tau) for f, a, tau in [(3200, .55, .018), (5100, .35, .012)]) + np.sin(2 * np.pi * 120 * t) * env_exp(d, .018) * .6)
def whoosh(d, f0, f1):
    n = noise(d); out = np.zeros_like(n); hop = 480
    for i in range(0, len(n), hop):
        f = f0 + (f1 - f0) * i / len(n); s = bp(n[max(0, i - 3000):i + hop], f * .6, f * 1.5)[-hop:]; out[i:i + len(s)] = s
    return norm(out * np.sin(np.pi * t_(d) / d) ** 2)
def tick(): d = .02; t = t_(d); return np.sin(2 * np.pi * rng.uniform(8000, 12000) * t) * np.exp(-t / .004)
# ---------- foley (giây) ----------
fx = np.zeros((N, 2)); G = lambda x, at, g=1, p=0: add(fx, x, at, g, p)
cuts = [K['beat%d' % i] for i in range(2, 9)]
for c in cuts: G(shimmer(.5), c - .22, .22, 0); G(thump(v=1.0, f=55) * .6, c, .2, 0)
G(shimmer(1.2), .3, .25, 0)
for t0 in (1.8, 2.55, 3.05): G(tick(), t0, .4, 0)
G(tone(2349, 2.0), K['b1_chi'] + .9, .28, .3); G(thump(v=1.0, f=60), K['b1_chi'] + 1.0, .45, -.2)
for t0 in (K['b2_5'] - .1, K['b2_1tr'] - .15, K['b2_cung'] + .05, K['b2_cung'] + .65): G(whoosh(.5, 600, 2400), t0, .2, -.2)
for t0 in (K['b2_5'] + .9, K['b2_1tr'] + 1.4, K['b2_cung'] + 1.0, K['b2_cung'] + 1.6, K['b2_63'] + .2): G(tone(2637, 1.4), t0, .18, .2)
for i in range(60): G(tick(), K['b2_5'] + .9 + i * .012 if False else K['b2_hex'] - .2 + i * .012, .06, rng.uniform(-.7, .7))
G(thump(v=1.0, f=62), (SIL[0][0] + SIL[0][1]) / 2, .55, 0)           # B3a: một thump khô trong lặng
for t0 in (K['b3_nist'], K['b3_so'] + .1): G(tone(1760, 1.2), t0, .2, 0)
for i in range(6): G(tick(), K['b3_doan'] + i * .26 + .4, .35, -.3 + i * .12)
G(thump(v=1.0, f=60), K['b3_doi'] + .2, .4, 0); G(tone(1568, 1.6), K['b3_file'] + .3, .18, 0)
G(thump(v=1.0, f=48), K['beat4'] + .05, .55, 0); G(whoosh(2.6, 1500, 300), K['b4_ham'], .25, 0)
for t0 in (K['b5_cai'], K['b5_cai'] + .1): G(tick(), t0, .5, 0)
for t0 in (K['b5_hello'], K['b5_enc2']): G(whoosh(.45, 500, 1800), t0 - .1, .3, 0)
G(mclick(), SIL[1][1] + .0, .95, .2)                                  # câu đầu sau lặng 2 = click key đúng cắm
G(tone(2093, 2.6), K['b5_dung'] + .5, .42, 0)                         # hộp trong lại
G(mclick(), K['b5_sai'] + .45, .7, .2); G(thump(v=1.0, f=58), K['b5_sai'] + .75, .5, 0); G(tone(1396, 1.2), K['b5_hai1'] + .2, .22, -.3); G(tone(1480, 1.2), K['b5_hai1'] + .25, .22, .3)
G(shimmer(1.5), K['b6_rfc'] + .5, .22, 0); G(tone(2349, 1.4), K['b6_giai'], .3, .2)
G(tone(1760, 1.5), K['b7_lay'] + .6, .2, -.3); G(tone(2093, 1.5), K['b7_chi'] + .4, .2, .3); G(tone(784, 2.2), K['b7_con'], .25, 0); G(shimmer(.9), K['b7_theo'] - .3, .22, 0)
G(tone(1568, 3.0), K['beat8'] + .2, .3, 0)
fx *= (1 - .5 * vmask)[:, None]
# ---------- nhạc ----------
BT = 60 / 96; hz = lambda n: 440 * 2 ** ((n - 69) / 12)
mus = np.zeros((N, 2)); M = lambda x, at, g=1, p=0: add(mus, x, at, g, p)
def pad(notes, d):
    t = np.arange(int(d * SR)) / SR; L = np.zeros(len(t)); R = np.zeros(len(t))
    for n in notes:
        for k, c in enumerate(np.linspace(-10, 10, 4)):
            ff = hz(n) * 2 ** (c / 1200); saw = 2 * ((ff * t + rng.random()) % 1) - 1; (L if k % 2 else R).__iadd__(saw)
    e = np.minimum(1, t / 1.2) * np.clip((d - t) / 1.5, 0, 1); return np.stack([lp(L, 1500) * e, lp(R, 1500) * e], 1) / (len(notes) * 3)
CH = [[50, 53, 57, 60, 64], [46, 50, 53, 57, 62], [43, 46, 50, 53, 57], [45, 49, 52, 55, 62]]   # Dm9 · Bbmaj9 · Gm9 · A7
bar = BT * 4; nb = int(DUR / bar) + 1
for b in range(nb):
    t0 = b * bar; p = pad(CH[b % 4], bar + .5); sx = np.arange(len(p)); i0 = int(t0 * SR)
    amp = float(np.interp(t0, [0, K['beat2'], K['beat7'], K['beat8'], K['beat8'] + 2.5], [.5, .8, 1.0, .9, .0]))
    n_ = min(len(p), N - i0)
    if n_ > 0: mus[i0:i0 + n_] += p[:n_] * amp * .55
drone = (np.sin(2 * np.pi * hz(26) * tt) + .25 * np.sin(2 * np.pi * hz(38) * tt)) * np.interp(tt, [0, 2, K['beat8'], DUR], [.5, 1, 1, 0]) * (.6 + .4 * np.sin(2 * np.pi * tt / 9))
mus += (drone * .20)[:, None]
for b in range(nb):    # chuông kính: nốt thưa mỗi 2 ô nhịp, đổi theo hợp âm
    t0 = b * bar + (0 if b % 2 == 0 else 2 * BT)
    if t0 < DUR - 2 and t0 > .2: M(tone(hz(CH[b % 4][4] + 12), 2.2), t0, .12 * (1 if b % 2 == 0 else .7), .3 * np.sin(b))
for t0 in np.arange(K['beat2'], K['beat8'], BT / 2):               # lưới tick lọc (máy hash) từ B2
    if rng.random() < .55: M(tick(), t0, .06 if K['beat7'] > t0 else .09, rng.uniform(-.8, .8))
for t0 in np.arange(K['beat7'], K['beat8'] - .3, BT):             # đầy đủ nhất ở B7: kick mềm
    t = t_(.28); f = 48 + 62 * np.exp(-t / .025); k = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / .09); M(k, t0, .22, 0)
mus *= (1 - .5 * vmask)[:, None]
for a, b in SIL:
    i0, i1 = int(a * SR), int(b * SR); r = int(.03 * SR)
    for x in (mus, fx): x[i0:i1] = 0; x[i0 - r:i0] *= np.linspace(1, 0, r)[:, None]
mus *= np.clip((DUR - tt) / 1.2, 0, 1)[:, None]
# ---------- cân bằng: lời hơn nhạc ≈ 14 dB RMS (khi nói), foley −6 dB dưới lời ----------
rms = lambda x: float(np.sqrt(np.mean(np.square(x)) + 1e-12)); db = lambda x: 20 * np.log10(x + 1e-12)
sp = vmask > .5
mus *= 10 ** ((db(rms(vo[sp])) - 14 - db(rms(mus[sp]))) / 20); fx *= 10 ** ((db(rms(vo[sp])) - 12 - db(rms(fx[sp]))) / 20)
mix = np.stack([vo, vo], 1) * .95 + mus + fx
pk = np.abs(mix).max(); mix = mix / pk * .89; mix = np.stack([limit(mix[:, 0], .63), limit(mix[:, 1], .63)], 1) / .63 * .85
sf.write(os.path.join(OUT, 'mix.wav'), mix.astype(np.float32), SR, subtype='FLOAT')
print('mix.wav', DUR, 's | lời hơn nhạc', round(db(rms(vo[sp])) - db(rms(mus[sp])), 1), 'dB | hơn foley', round(db(rms(vo[sp])) - db(rms(fx[sp])), 1), 'dB')
