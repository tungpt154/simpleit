"""mix.py — EXP-06 (ascii-crt): foley terminal tổng hợp + nhạc analog-synth tự viết + lời đọc Hải Đăng → out/mix.wav
Chạy: "$LIB/.venv/bin/python" video/mix.py   (sau tools/prepare.py và core/render/events.mjs)
Mọi âm thanh tổng hợp bằng code (numpy/scipy), không dùng sample ngoài. 100 BPM (1 phách 0,6 s), Rê thứ -> Rê trưởng ở nhịp 10.
Cấu trúc (TREATMENT §6): trống + xung 16 từ đầu tới lúc cắt điện (nhịp 6); từ tCut-0,1 tới đầu nhịp 10 nhạc về KHÔNG tuyệt đối (chỉ tiếng phím và tiếng phòng);
hợp âm sáng Dmaj7 ở đầu nhịp 10 khi đổi màu; sau đó pad nhẹ tới hết, tắt dần ở cuối."""
import json, os, sys
import numpy as np, soundfile as sf, soxr
from scipy.signal import butter, sosfilt
D = os.path.dirname(os.path.abspath(__file__)); EP = os.path.dirname(D)
OUT = os.environ.get('OUT', os.path.join(D, 'out')); os.makedirs(OUT, exist_ok=True)
SR = 48000
TLJ = json.load(open(os.path.join(D, 'timeline.json'))); K = TLJ['K']; DUR = TLJ['dur']
E = json.load(open(os.path.join(D, 'events.json')))['ev']
VOJ = json.load(open(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.json')))
NS = int(round(DUR * SR)); rng = np.random.default_rng(116)
T = lambda d: np.arange(int(round(d * SR))) / SR
nz = lambda d: rng.standard_normal(int(round(d * SR)))
def bp(x, lo, hi, o=2): return sosfilt(butter(o, [lo, hi], 'band', fs=SR, output='sos'), x)
def lp(x, f, o=2): return sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x)
def hp(x, f, o=2): return sosfilt(butter(o, f, 'high', fs=SR, output='sos'), x)
mtof = lambda m: 440.0 * 2 ** ((m - 69) / 12)
bus = {n: np.zeros((NS, 2), np.float32) for n in ['sfx', 'bed', 'vo', 'music']}
def add(name, x, at, g=1.0, pan=0.0):
    i = int(round(at * SR))
    if i < 0 or i >= NS or len(x) == 0: return
    x = np.asarray(x, np.float32)[:NS - i] * g
    l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
    bus[name][i:i + len(x), 0] += x * l * 1.414; bus[name][i:i + len(x), 1] += x * r * 1.414

# ───────── foley (tổng hợp)
def key(v=1.0, kind='key'):
    d = .09; t = T(d); p = rng.uniform(.93, 1.08)
    click = hp(nz(d), 2200) * np.exp(-t / .0028)
    ping = np.sin(2 * np.pi * 3400 * p * t) * np.exp(-t / .03) * .22 + np.sin(2 * np.pi * 5230 * p * t) * np.exp(-t / .015) * .1
    thock = bp(nz(d), 260 * p, 900 * p) * np.exp(-np.maximum(0, t - .012) / .012) * (t > .01) * 1.3
    if kind == 'enter': thock *= 2.0
    return (click * .8 + ping + thock) * v
def tick(v=1.0):
    d = .03; t = T(d); return (bp(nz(d), 1200, 4200) * np.exp(-t / .004) + np.sin(2 * np.pi * 1850 * t) * np.exp(-t / .008) * .3) * v
def relay(v=1.0):
    d = .12; t = T(d)
    return (hp(nz(d), 1500) * np.exp(-t / .004) * .8 + bp(nz(d), 80, 400) * np.exp(-t / .03) * 1.4 + hp(nz(d), 1500) * np.exp(-np.maximum(0, t - .035) / .003) * (t > .035) * .4) * v
def degauss(v=1.0):
    d = 1.3; t = T(d); wob = 1 + .04 * np.sin(2 * np.pi * 7 * t)
    hum = sum(np.sin(2 * np.pi * 60 * h * t * wob) / h for h in (1, 2, 3, 5)) * np.exp(-t / .35)
    return (np.tanh(hum * 1.5) * .6 + lp(nz(d), 120) * np.exp(-t / .08) * 3) * v
def chirp(v=1.0):
    d = .05; t = T(d); f = rng.choice([1200, 1500, 1800, 2200]); return np.sign(np.sin(2 * np.pi * f * t)) * np.exp(-t / .015) * .25 * v
def err(f=466, d=.16, v=1.0):
    t = T(d); x = np.sign(np.sin(2 * np.pi * f * t)) * .5 + np.sin(2 * np.pi * f * 2 * t) * .15
    return lp(np.tanh(x * 1.6), 3500) * np.minimum(1, t / .004) * np.minimum(1, (d - t) / .01) * v
def bel(v=1.0):
    d = .45; t = T(d); return (np.sin(2 * np.pi * 1000 * t) + .3 * np.sin(2 * np.pi * 2000 * t)) * np.exp(-t / .12) * np.minimum(1, t / .003) * v
def swell(d, v=1.0):
    t = T(d); e = np.sin(np.pi * np.clip(t / d, 0, 1)) ** 2; f = np.linspace(200, 1400, len(t))
    return (lp(nz(d), 900) * e * .6 + np.sin(2 * np.pi * np.cumsum(f) / SR) * e * .05) * v
def cut(v=1.0):
    d = 1.0; t = T(d); return (lp(nz(d), 150) * np.exp(-t / .06) * 2.5 + hp(nz(d), 3000) * np.exp(-t / .05) * .5) * v
tCut = K['b6_enospc'] - .85; tOn = K['b6_enospc'] - .1; COL = K['beat10']
for e in E:
    t, ty = e['t'], e['type']; pan = rng.uniform(-.25, .25)
    if ty == 'key': add('sfx', key(), t, .5, pan)
    elif ty == 'enter': add('sfx', key(1, 'enter'), t, .5, 0)
    elif ty == 'tick': add('sfx', tick(), t, .30, .15)
    elif ty == 'relay': add('sfx', relay(), t, .55)
    elif ty == 'chirp': add('sfx', chirp(), t, .45, pan)
    elif ty == 'swell': add('sfx', swell(.9), t, .22)
    elif ty == 'cut': add('sfx', cut(), t, .6)
    elif ty == 'degauss': add('sfx', degauss(), t, .55)
    elif ty == 'err': add('sfx', err(466), t, .34)
    elif ty == 'err2': add('sfx', err(233, .3), t, .30)
    elif ty == 'bel': add('sfx', bel(), t, .30)
# im lặng thật ở nhịp 6: tắt mọi foley trong khoảng đen (trừ tiếng bật lại)
i0, i1 = int((tCut + .05) * SR), int((tOn - .02) * SR)
# ───────── nhạc: saw/square lọc thông thấp, 100 BPM
BEAT = .6
def saw(f, d, det=0.):
    t = T(d); ph = (f * (1 + det / 100) * t) % 1.0; return 2 * ph - 1
def sq(f, d): t = T(d); return np.sign(np.sin(2 * np.pi * f * t))
def env(d, a=.01, r=.1):
    t = T(d); return np.minimum(1, t / a) * np.minimum(1, np.maximum(0, d - t) / r)
def pad(chord, d, cut_hz=900, a=.14):
    x = np.zeros(int(round(d * SR)))
    for m in chord:
        for dt in (-.09, .09): x += saw(mtof(m), d, dt)
    x = lp(x, cut_hz, 4) * (a / (2 * len(chord)))
    return x * env(d, 1.2, 1.5)
mus = bus['music']
def mput(x, t, g=1., pan=0.): add('music', x, t, g, pan)
# trang 1 (nhịp 1–6): drone Rê thứ + xung 16 thưa; dừng tuyệt đối từ tCut
PROG = [(38, 45, 50), (34, 41, 46), (41, 48, 53), (33, 40, 45)]            # Dm Bb F A (thấp)
tmax = tCut - .1
bar = 4 * BEAT
for j, t0 in enumerate(np.arange(0, tmax, bar)):
    d = min(bar + .4, tmax - t0 + .05)
    if d > .5: mput(pad(PROG[j % 4], d, 700 + 40 * j, .16), t0, 1., 0)
for i, t0 in enumerate(np.arange(0, tmax, BEAT / 4)):
    seq = [62, 69, 65, 69, 62, 72, 65, 69]
    m = seq[i % 8] - (12 if (i // 8) % 2 else 0)
    if t0 > BEAT * 2: mput(lp(sq(mtof(m), BEAT / 4), 1800) * env(BEAT / 4, .004, .05) * .09, t0, 1., -.2 + .05 * (i % 8))
# từ nhịp 10: Dmaj7 sáng, giữ; nốt lẻ ngũ cung Rê trưởng mỗi hai phách
tail = DUR - COL
mput(pad((50, 54, 57, 61), tail + .3, 1800, .2), COL, 1., 0)
for i, t0 in enumerate(np.arange(COL + 1.2, DUR - 1.8, BEAT * 2)):
    m = [74, 78, 81, 76, 73, 78][i % 6]
    mput(lp(saw(mtof(m), .5), 2600) * env(.5, .004, .35) * .09, t0, 1., .2 - .08 * (i % 5))
# ngắt nhạc tuyệt đối trong khoảng tCut..COL (kể cả đuôi pad); fade ngắn
def zero(buf, a, b, f=.02):
    i0, i1 = int(a * SR), int(b * SR); n = int(f * SR)
    buf[i0:i0 + n] *= np.linspace(1, 0, n)[:, None]; buf[i0 + n:i1] = 0
zero(mus, tmax, COL - .04)
mus[int((DUR - 1.5) * SR):] *= np.linspace(1, 0, NS - int((DUR - 1.5) * SR))[:, None]
# hợp âm sáng ở COL: tiếng chord ngắn
ct = T(.9); chord = sum(np.sin(2 * np.pi * mtof(m) * ct) for m in (62, 66, 69, 73)) * np.exp(-ct / .35) * .16
for e in E:
    if e['type'] == 'chord': mput(chord, e['t'], 1., 0)
# ───────── tiếng phòng, lời đọc
t = np.arange(NS) / SR
fan = lp(rng.standard_normal(NS), 700) * .005 + lp(rng.standard_normal(NS), 180) * .008 + np.sin(2 * np.pi * 120 * t) * .0015
whine = np.sin(2 * np.pi * 15734 * t) * .0006
fan = fan * np.clip(t / 1.2, 0, 1)
fan[int(tCut * SR):int(tOn * SR)] *= .25                                  # gần lặng khi cắt điện (máy vẫn có tiếng ù nhỏ)
bus['bed'][:, 0] += fan + whine; bus['bed'][:, 1] += np.roll(fan, 311) + whine
vo_m = np.zeros(NS, np.float32)
for b in VOJ['beats']:
    y, sr = sf.read(os.path.join(EP, 'assets', 'audio', 'vo.vi', f"beat_{b['beat']:02d}.wav")); y = y.astype(np.float32)
    if y.ndim > 1: y = y.mean(1)
    y = soxr.resample(y, sr, SR); i = int(b['start'] * SR); vo_m[i:i + len(y)] += y[:NS - i]
vo_m = hp(vo_m, 70)
lim = lambda x, th=.95: np.tanh(x / th) * th
peak = np.abs(vo_m).max() + 1e-9; vo_m = vo_m / peak * .8
bus['vo'][:, 0] = vo_m; bus['vo'][:, 1] = vo_m
env_ = np.convolve(np.abs(vo_m), np.ones(int(.05 * SR)) / int(.05 * SR), 'same'); on = (env_ > .02).astype(np.float32)
att, rel = int(.06 * SR), int(.35 * SR); dk = np.zeros(NS, np.float32); gg = 0.
for j in range(0, NS, 240):
    tg = on[j]; gg += (tg - gg) * (240 / att if tg > gg else 240 / rel); dk[j:j + 240] = gg
db = lambda x: 10 ** (x / 20)
rms = lambda x: float(np.sqrt(np.mean(x[np.abs(x).max(1) > 1e-4] ** 2))) if np.any(np.abs(x) > 1e-4) else 1.
vr, mr, fr = rms(bus['vo']), rms(bus['music']), rms(bus['sfx'])
mus_s = bus['music'] * (vr / mr) * db(-10) * (1 - (1 - db(-12)) * dk)[:, None]
sfx_s = bus['sfx'] * (vr / fr) * db(-14)
# giữ im lặng thật của nhạc (nhân hệ số giữ nguyên 0), foley chỉ có tiếng phím/tiếng bật lại trong khoảng đen
sfx_s[i0:i1] *= 0
mix = bus['vo'] + mus_s + sfx_s + bus['bed']
mix = np.stack([lim(mix[:, c]) for c in range(2)], 1)
sf.write(os.path.join(OUT, 'mix.wav'), mix[:NS].astype(np.float32), SR)
print('rms vo/music/sfx dB', [round(20 * np.log10(x), 1) for x in (vr, mr, fr)], 'peak', float(np.abs(mix).max()))
