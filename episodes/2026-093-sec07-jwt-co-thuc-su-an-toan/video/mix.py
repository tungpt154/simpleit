"""mix.py — SEC-07: nhạc + foley + tone console TỰ TỔNG HỢP bằng numpy (không sample ngoài) + lời đọc Hải Đăng -> out/mix.wav
Chạy: ~/lemo-opuscar/.venv/bin/python video/mix.py   (sau tools/prepare.py)
Palette (STYLE §7): họ tone console (sine + hài bậc 2, mép mềm), foley máy (hum, tick/relay, servo, thump, power-down), nhạc = pizzicato Karplus–Strong rất nhẹ.
Im lặng thật: nhạc và foley = 0 từ 30,2 đến 31,6 (quanh tem False); chỉ một thump ở 30,51 (khe lặng của lời đọc 30,47–30,56). Đuôi sau 68,8 s = hum tắt (im).
"""
import json, os
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
D = os.path.dirname(os.path.abspath(__file__)); EP = os.path.dirname(D)
OUT = os.environ.get('OUT', os.path.join(D, 'out')); os.makedirs(OUT, exist_ok=True)
TL = json.load(open(os.path.join(D, 'timeline.json'))); K = TL['K']; DUR = TL['dur']; SW = TL['sweeps']; SF = TL['stamp_false']
SR = 48000; N = int(DUR * SR); rng = np.random.default_rng(93)
vox = np.zeros(N); mus = np.zeros(N); fol = np.zeros(N); tone = np.zeros(N)
def add(buf, x, t, g=1.0):
    i = int(t * SR); j = min(N, i + len(x))
    if i < N and j > i: buf[i:j] += x[:j - i] * g
t_ = lambda d: np.arange(int(d * SR)) / SR
def env(d, a=.005, tau=.1):
    x = t_(d); e = np.exp(-x / tau); e *= np.minimum(1, x / a); e[-int(.004 * SR):] *= np.linspace(1, 0, int(.004 * SR)); return e
def tn(f, d, tau=.12, h2=.25):   # tone console
    x = t_(d); return (np.sin(2 * np.pi * f * x) + h2 * np.sin(4 * np.pi * f * x)) * env(d, .006, tau)
def bp(x, lo, hi): return sosfilt(butter(2, [lo, hi], 'band', fs=SR, output='sos'), x)
def lp(x, f): return sosfilt(butter(2, f, 'low', fs=SR, output='sos'), x)
def noise(d): return rng.standard_normal(int(d * SR))
def click(): return bp(noise(.03), 1500, 5000) * env(.03, .001, .006)
def tick(): return tn(1900, .03, .008, 0) * .6
def thump(f=70, d=.22): x = t_(d); return np.sin(2 * np.pi * (f + 40 * np.exp(-x / .03)) * x) * env(d, .002, .07)
def whoosh(d=.4):
    x = noise(d) ; n = len(x); y = np.zeros(n)
    for k in range(0, n, 2048):
        fc = 5000 - 4200 * (k / n); y[k:k + 2048] = bp(x[k:k + 2048 + 0], max(300, fc * .6), min(20000, fc * 1.4))[:len(y[k:k + 2048])] if len(x[k:k + 2048]) > 100 else 0
    return y * np.sin(np.pi * np.linspace(0, 1, n)) * .6
def servo(d=.8):
    x = t_(d); f = 260 + 380 * (x / d); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * x / d) * .5
def pizz(f, d=1.2):   # Karplus–Strong
    n = int(SR / f); buf = rng.uniform(-1, 1, n) * np.hanning(n) ** .5; out = np.zeros(int(d * SR))
    for i in range(len(out)):
        out[i] = buf[i % n]; buf[i % n] = .5 * (buf[i % n] + buf[(i + 1) % n]) * .996
    return out * np.minimum(1, t_(d) / .002)
# ── lời đọc ──
v, sr = sf.read(os.path.join(EP, 'assets/audio/vo.vi/vo.vi.wav')); v = v if v.ndim == 1 else v.mean(1)
assert sr == SR; vox[:len(v)] = v[:N]
act = np.abs(vox) > 1e-3; rms = np.sqrt(np.mean(vox[act] ** 2)); vox *= 10 ** (-20 / 20) / rms
h = int(.05 * SR); venv = np.sqrt(np.convolve(vox ** 2, np.ones(h) / h, 'same')); venv = np.convolve(venv > 10 ** (-42 / 20), np.ones(int(.3 * SR)) / (.3 * SR), 'same').clip(0, 1)   # 0..1 giọng đang nói
# ── hum nền ──
T = t_(DUR); hum = (np.sin(2 * np.pi * 55 * T) * .5 + np.sin(2 * np.pi * 110 * T) * .25 + lp(noise(DUR), 400) * .6)
off = np.clip((T - 67.3) / 1.5, 0, 1); hum *= (1 - off) ** 1.5 * (T < 68.9)
fol += hum * .035
# ── sự kiện ──
add(tone, np.sin(2 * np.pi * np.cumsum(np.linspace(500, 1300, int(.14 * SR))) / SR) * env(.14, .005, .08), 0.02, .5)   # tự-kiểm chirp
for a, b in SW: add(fol, whoosh(b - a), a, .12); add(tone, tn(1250 - 0, .08, .03), a, .05)
add(fol, click(), K['b1_phangiua'] + .12, .7); add(tone, tn(880, .5, .2), K['b1_doidang'] + .85, .55)
for k_, f in (('b2_dau', 1), ('b2_noidung', 1), ('b2_chuky', 1)): add(fol, tick(), K[k_] + .1, .7)
add(fol, tick(), K['b2_cham'] - .1, .5); add(fol, tick(), K['b2_cham'] + .35, .5)
add(tone, tn(660, .6, .25), K['b2_voi'] - .3, .35); add(fol, click(), K['b2_jwe'] - .5, .5)
add(fol, servo(.8), 18.7, .35); add(tone, tn(740, .4, .15), 19.5, .3)
for i, tt in enumerate((K['b3_theo'] - .12, K['b3_theo'] + .55)): add(tone, tn(700 + 120 * i, .25, .08), tt, .3)
add(fol, thump(90, .18), 22.65, .5); add(tone, tn(980, .25, .08), 22.7, .3)
add(tone, tn(520, .9, .35), 25.0 - .3, .3)
add(fol, tick(), 56.15, .5)
add(tone, tn(1000, .9, .4, .15), 27.2, .5)                       # True: một tone sạch, trong khe lặng 27,11–27,29
add(fol, thump(62, .28), SF, 1.0)                                # False: thump khô thấp, trong khe lặng 30,47–30,56
for i in range(9): add(fol, tick(), SW[3][0] + .02 + i * .07, .5)
for tt in (K['b5_tinh'] - .1, K['b5_so'] - .1, K['b5_doc'] - .1): add(fol, click(), tt, .8)
add(tone, tn(600, .5, .2), 38.2, .3); add(tone, tn(600, .5, .2), 40.6, .25); add(fol, thump(80, .2), K['b6_token'] - .1, .6)
for i, tt in enumerate((K['b7_het'] - .15, K['b7_ben'] - .1, K['b7_nhan'] - .1)): add(tone, tn(700 + 90 * i, .35, .12), tt, .35)
add(tone, tn(1000, .25, .08), K['b7_theo'] - .1, .25); add(tone, tn(1100, .25, .08), K['b7_ungdung'] - .1, .25)
for i in range(3): add(fol, tick(), K['b8_thu'] + .15 + i * .3, .6)
add(tone, tn(780, .6, .3), 55.0, .3); add(fol, click(), 57.0, .7); add(fol, tick(), 57.8, .5); add(fol, thump(80, .2), 40.95, .5)
add(tone, tn(880, .5, .2), K['b9_theo'] - .2, .3)
add(fol, thump(55, .35), 67.45, .9)
x = t_(.9); add(tone, np.sin(2 * np.pi * np.cumsum(np.linspace(520, 70, len(x))) / SR) * np.linspace(1, 0, len(x)) ** 1.5, 67.9, .35)   # power-down
# ── nhạc: pizzicato thưa, 84 BPM, thang ngũ cung D ──
BEAT = 60 / TL['bpm']; sc = [146.83, 220.0, 293.66, 349.23, 440.0, 587.33]; t = 6.9; n = 0
while t < 66.2:
    if not (30.1 < t < 31.7) and not (K['b4_cho'] < t < K['b4_cho'] - 99):
        f = sc[[0, 2, 4, 1, 3, 2, 5, 3][n % 8]]; add(mus, pizz(f, 1.0), t, .55 if n % 4 == 0 else .35)
    t += BEAT * 2; n += 1
mus[int(30.1 * SR):int(31.7 * SR)] = 0; fol[int(30.2 * SR):int(31.6 * SR)] *= 0.0
add(fol, thump(62, .28), SF, 1.0); add(fol, hum[:int(1.4 * SR)] * .02, 30.2, 1.0)    # chỉ hum rất khẽ + thump
# ── trộn ──
duck = 1 - .68 * venv                    # nhạc −10 dB khi có giọng
mus_lv = 10 ** (-14 / 20) * 1.0
mix = vox * 1.0 + mus * duck * (np.sqrt(np.mean(vox[act] ** 2)) / max(1e-6, np.sqrt(np.mean(mus[mus != 0] ** 2)))) * mus_lv * .5 + fol * 1.2 * (1 - .5 * venv) + tone * .9
mix = sosfilt(butter(4, 48, 'high', fs=SR, output='sos'), mix)
pk = np.max(np.abs(mix)); mix = mix / pk * .85 if pk > .85 else mix
sf.write(os.path.join(OUT, 'mix.wav'), np.stack([mix, mix], 1), SR, subtype='FLOAT')
print('mix.wav', DUR, 's, peak', round(float(np.max(np.abs(mix))), 3))
