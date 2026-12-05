"""mix.py — SEC-01 (ascii-crt): nhạc analog-synth tổng hợp bằng numpy/numba (không sample, không chiptune) + foley tổng hợp theo events.json + nền phòng + lời đọc Hải Đăng → out/mix.wav
Chạy: "$LIB/.venv/bin/python" video/mix.py   (sau tools/prepare.py và core/render/events.mjs)
Nhạc: 88 BPM, Mi thứ; lưới ô nhịp neo sao cho mốc ĐỔI MÀU (K.b4_chuoi) là phách 1 của một ô nhịp.
  S1–S3 drone Mi1 + xung S&H thưa, bộ lọc mở dần theo lời · IM LẶNG 1 (nhạc = 0 cứng) · S4 pad thứ lơ lửng; ĐỔI MÀU: lead unison lệch tần vào + hợp âm mở
  S5 xung vuông 1/8 căng (Fa tự nhiên) tới cụt cứng tại hết lời · IM LẶNG 2: mọi lớp = 0 (digital zero) · S6 degauss là âm đầu tiên, pad quay lại
  S7 duy nhất MỘT hợp âm trưởng (Mi trưởng) trên "False" · S8–S9 thưa dần · outro: một nốt, đuôi reverb.
"""
import json, os, sys
import numpy as np, soundfile as sf
from numba import njit
from scipy.signal import resample_poly, butter, sosfilt, fftconvolve
from scipy.ndimage import uniform_filter1d
LIB = os.environ.get('LIB', os.path.expanduser('~/lemo-opuscar')); sys.path.insert(0, LIB)
from core.audio.sfx import SR, t_, env_exp, bp, lp, hp, noise, norm, brown, add, compress, limit

D = os.path.dirname(os.path.abspath(__file__)); EP = os.path.dirname(D)
OUT = os.environ.get('OUT', os.path.join(D, 'out')); os.makedirs(OUT, exist_ok=True)
TL = json.load(open(os.path.join(D, 'timeline.json'))); K = TL['K']; DUR = TL['dur']
EV = json.load(open(os.path.join(D, 'events.json')))['ev']
N = int(round(DUR * SR)); BPM = TL['bpm']; BEAT = 60 / BPM; BAR = 4 * BEAT
G0 = K['b4_chuoi'] % BAR
rng = np.random.default_rng(63); _r = np.random.default_rng(2026063)
mus = np.zeros((N, 2)); fol = np.zeros((N, 2)); amb = np.zeros((N, 2)); vox = np.zeros((N, 2))
mf = lambda m: 440 * 2 ** ((m - 69) / 12)
S1_END, S2_START = K['beat3_end'], K['beat4']; CUT2, DEG = K['beat5_end'], K['beat6']; TCOL = K['b4_chuoi']; TFALSE = K['b7_false']

# ───────── DSP: PolyBLEP saw/square + ladder 4 cực (cutoff đổi theo mẫu) ─────────
@njit(cache=True)
def osc(freq, ph0, kind):
    n = len(freq); out = np.empty(n); ph = ph0
    for i in range(n):
        dt = freq[i] / 48000.0; v = 2.0 * ph - 1.0
        if ph < dt: t = ph / dt; v -= t + t - t * t - 1.0
        elif ph > 1.0 - dt: t = (ph - 1.0) / dt; v -= t * t + t + t + 1.0
        if kind == 1:
            p2 = ph + .5
            if p2 >= 1.0: p2 -= 1.0
            w = 2.0 * p2 - 1.0
            if p2 < dt: t = p2 / dt; w -= t + t - t * t - 1.0
            elif p2 > 1.0 - dt: t = (p2 - 1.0) / dt; w -= t * t + t + t + 1.0
            v = (v - w) * .5
        out[i] = v; ph += dt
        if ph >= 1.0: ph -= 1.0
    return out
@njit(cache=True)
def ladder(x, fc, res):
    y1 = y2 = y3 = y4 = 0.0; out = np.empty(len(x))
    for i in range(len(x)):
        f = min(max(fc[i], 20.0), 20000.0); g = 1.0 - np.exp(-2.0 * np.pi * f / 48000.0)
        u = np.tanh(x[i] - 4.0 * res * y4)
        y1 += g * (u - np.tanh(y1)); y2 += g * (np.tanh(y1) - np.tanh(y2)); y3 += g * (np.tanh(y2) - np.tanh(y3)); y4 += g * (np.tanh(y3) - np.tanh(y4)); out[i] = y4
    return out
def wow(n, t0): t = t0 + np.arange(n) / SR; return 2 ** ((3 / 1200) * (np.sin(2 * np.pi * .37 * t) * .7 + np.sin(2 * np.pi * .91 * t + 1.3) * .3))
def voice(m, dur, t0, det=(-7, 0, 7), cut=900., res=.2, amp=1., a=.02, r=.4, kind=0, fenv=0., fdec=.2, cut_end=None):
    n = int(SR * (dur + r * 4)); w = wow(n, t0); sig = np.zeros((n, 2)); k = len(det)
    for j, c in enumerate(det):
        o = osc(mf(m) * 2 ** (c / 1200) * w, _r.random(), kind); p = 0 if k == 1 else (j / (k - 1) * 2 - 1) * .6
        ang = (p + 1) * np.pi / 4; sig += np.stack([o * np.cos(ang), o * np.sin(ang)], 1) / np.sqrt(k)
    t = np.arange(n) / SR; fc = (cut if cut_end is None else cut + (cut_end - cut) * np.clip(t / dur, 0, 1)) * (1 + fenv * np.exp(-t / fdec))
    e = np.minimum(1, t / a); e = np.where(t > dur, e * np.exp(-(t - dur) / r), e)
    return np.stack([ladder(sig[:, 0], fc, res), ladder(sig[:, 1], fc, res)], 1) * e[:, None] * amp
def play(m, dur, t, g=1., **kw):
    if t >= DUR: return
    x = voice(m, dur, t, **kw) * g; i = int(t * SR); L = min(len(x), N - i); mus[i:i + L] += x[:L]
def reverb(x, dec=3.2, wet=.25):
    n = int(SR * dec * 1.5); tt = np.arange(n) / SR; ir = _r.standard_normal((n, 2)) * np.exp(-tt / (dec / 6.9))[:, None]; ir[:int(.02 * SR)] = 0
    ir = sosfilt(butter(1, 5000, 'low', fs=SR, output='sos'), ir, axis=0); ir /= np.sqrt((ir ** 2).sum(0).mean())
    return x + wet * np.stack([fftconvolve(x[:, c], ir[:, c])[:len(x)] for c in range(2)], 1) * .15

# ───────── Nhạc ─────────
E_MIN = [40, 47, 52, 55, 59, 62, 64]            # Mi thứ (E1..): tông chủ quãng trống
PENT = [64, 67, 69, 71, 74, 76]                 # E5 G5 A5 B5 D6 E6
def bars_from(t0): return np.arange(G0 + BAR * np.ceil((t0 - G0) / BAR), DUR, BAR)
# drone Mi1 + Mi2 (bộ lọc mở dần), từ giây 0 tới hết S3
play(28, S1_END - 0, 0.0, .55, det=(-5, 5), cut=140., cut_end=520., res=.15, a=.8, r=.05)
# xung S&H thưa (nốt ngẫu nhiên có hạt giống, thang ngũ cung), dày dần theo nhịp 1→3
t = 1.0
while t < S1_END:
    p = np.clip((t - 1) / (S1_END - 1), 0, 1)
    if _r.random() < .25 + .5 * p: play(int(_r.choice(PENT)) - 12, .12, t, .10 + .12 * p, det=(0,), kind=1, cut=1100 + 2500 * p, res=.3, a=.004, r=.07)
    t += BEAT / 2
mus[int(S1_END * SR):int(S2_START * SR)] = 0          # IM LẶNG 1: cắt cứng
# S4: pad Mi thứ lơ lửng (Mi2 Si2 Sol3), rồi ĐỔI MÀU: lead unison + hợp âm mở (thêm Si3, Fa#4)
play(40, TCOL - S2_START + .1, S2_START + .05, .4, det=(-6, 6), cut=260., cut_end=700., a=.7, r=.4)
for j, m in enumerate([52, 59, 67]): play(m, TCOL - S2_START - .3, S2_START + .3, .16, det=(-8, 0, 8), cut=700, a=.9, r=.3)
t = S2_START + .8
while t < TCOL - .05:
    if _r.random() < .45: play(int(_r.choice(PENT)) - 12, .1, t, .08, det=(0,), kind=1, cut=1500, a=.004, r=.06)
    t += BEAT / 2
for j, m in enumerate([40, 52, 59, 62, 66, 71]): play(m, K['beat5'] - TCOL + .2, TCOL, .20 if j else .32, det=(-9, 0, 9), cut=900 + 300 * j, fenv=1.5, fdec=.5, a=.01, r=.5)
play(76, 1.4, TCOL, .16, det=(-12, 0, 12), kind=0, cut=3200, res=.25, a=.01, r=.9)             # lead unison lệch tần: nốt giai điệu đầu tiên
# S5: xung vuông 1/8 trên Mi2 với Fa tự nhiên (căng), cụt cứng hết lời
t = K['beat5']; n = 0
while t < CUT2:
    m = [40, 40, 41, 40, 47, 40, 41, 40][n % 8]; play(m + 12, .16, t, .14 + .1 * (t - K['beat5']) / (CUT2 - K['beat5']), det=(0,), kind=1, cut=700 + 120 * (n % 8), res=.35, a=.003, r=.05); t += BEAT / 2; n += 1
mus[int(CUT2 * SR):int(DEG * SR)] = 0                  # IM LẶNG 2: digital zero
# S6: sau degauss, pad một nốt + xung chậm; ổn định
play(40, K['beat7'] - DEG, DEG + .5, .38, det=(-6, 6), cut=300., cut_end=900., a=.9, r=.6)
t = DEG + 1.0
while t < K['beat7'] - .1:
    play(52 + [0, 7, 3, 7][int((t - DEG) / BEAT) % 4], .2, t, .09, det=(0,), kind=1, cut=1000, a=.004, r=.1); t += BEAT; 
# S7: MỘT hợp âm trưởng duy nhất (Mi trưởng) trên False, giữ rồi lùi dần
for j, m in enumerate([40, 52, 56, 59, 64, 68]): play(m, 4.8, TFALSE, .28 if j else .4, det=(-8, 0, 8), cut=1100 + 250 * j, fenv=1.2, fdec=.6, a=.015, r=1.2)
# S8–S9: thưa dần
for t0, m in [(K['beat8'] + .2, 40), (K['beat9'] + .2, 40)]: play(m, 5., t0, .25, det=(-6, 6), cut=400., a=.9, r=1.)
t = K['beat8'] + .5; n = 0
while t < K['beat10']:
    keep = 3 if t < K['beat9'] else 2 if t < K['beat9'] + 5 else 1
    if n % 4 < keep: play([64, 67, 71, 67][n % 4] - 12, .14, t, .09 / (1 + (t > K['beat9'])), det=(0,), kind=1, cut=900, a=.004, r=.1)
    t += BEAT; n += 1
play(64, 3.0, K['beat10'] + .1, .30, det=(-6, 0, 6), cut=1200, a=.02, r=1.6)
mus = reverb(mus, 3.2, .8); mus = mus[:N]
mus[int(S1_END * SR):int(S2_START * SR)] = 0; mus[int(CUT2 * SR):int(DEG * SR)] = 0      # tail reverb cũng = 0

# ───────── Foley (tổng hợp) ─────────
def key(v=1., kind='key'):
    d = .09; p = rng.uniform(.93, 1.08); tt = t_(d)
    click = hp(noise(d), 2200) * np.exp(-tt / .0028); ping = np.sin(2 * np.pi * 3400 * p * tt) * np.exp(-tt / .03) * .22
    th = bp(noise(d), 260 * p, 900 * p) * np.exp(-np.maximum(0, tt - .012) / .012) * (tt > .01) * 1.3
    if kind == 'space': th = lp(th * 1.6, 500); ping *= .4
    if kind == 'enter': th *= 2.0
    return (click * .8 + ping + th) * v
def tick(v=1.): d = .03; tt = t_(d); return (bp(noise(d), 1200, 4200) * np.exp(-tt / .004) + np.sin(2 * np.pi * 1850 * tt) * np.exp(-tt / .008) * .3) * v
def relay(): d = .12; tt = t_(d); return hp(noise(d), 1500) * np.exp(-tt / .004) * .8 + bp(noise(d), 80, 400) * np.exp(-tt / .03) * 1.4 + hp(noise(d), 1500) * np.exp(-np.maximum(0, tt - .035) / .003) * (tt > .035) * .4
def degauss():
    d = 1.3; tt = t_(d); wb = 1 + .04 * np.sin(2 * np.pi * 7 * tt)
    hum = sum(np.sin(2 * np.pi * 60 * h * tt * wb) / h for h in (1, 2, 3, 5)) * np.exp(-tt / .35)
    return np.tanh(hum * 1.5) * .6 + lp(noise(d), 120) * np.exp(-tt / .08) * 3
def bel(): d = .45; tt = t_(d); return (np.sin(2 * np.pi * 1000 * tt) + .3 * np.sin(2 * np.pi * 2000 * tt)) * np.exp(-tt / .12) * np.minimum(1, tt / .003)
def swell(d, down=False):
    tt = t_(d); e = np.sin(np.pi * np.clip(tt / d, 0, 1)) ** 2; f = np.linspace(200, 1400, len(tt)) if not down else np.linspace(1400, 200, len(tt))
    return lp(noise(d), 900) * e * .6 + np.sin(2 * np.pi * np.cumsum(f) / SR) * e * .05
def ping(f=1760, d=.5): tt = t_(d); return (np.sin(2 * np.pi * f * tt) + .35 * np.sin(2 * np.pi * 2.76 * f * tt)) * np.exp(-tt / (d * .3)) * np.minimum(1, tt / .002)
def lockclk(): d = .25; tt = t_(d); return hp(noise(d), 1800) * np.exp(-tt / .003) + (np.sin(2 * np.pi * 2300 * tt) * np.exp(-tt / .02) + np.sin(2 * np.pi * 760 * tt) * np.exp(-tt / .05)) * .5 + bp(noise(d), 100, 500) * np.exp(-np.maximum(0, tt - .06) / .02) * (tt > .06) * .8
def land(): d = .02; tt = t_(d); x = np.zeros_like(tt); [x.__iadd__(np.sin(2 * np.pi * rng.uniform(2200, 6000) * tt) * np.exp(-tt / .003)) for _ in range(3)]; return x
for e in EV:
    t, ty = e['t'], e['type']; pan = rng.uniform(-.25, .25)
    if CUT2 <= t < DEG and ty != 'degauss': continue
    if S1_END <= t < S2_START and ty in ('key', 'mk', 'out'): continue
    if ty in ('key', 'mk'): add(fol, key(1., 'space' if e.get('sp') else 'key'), t, .5 if ty == 'key' else .26, pan)
    elif ty == 'enter': add(fol, key(1., 'enter'), t, .7, 0)
    elif ty == 'out': add(fol, tick(), t, .32, .15)
    elif ty == 'relay': add(fol, relay(), t, .8, 0)
    elif ty == 'degauss': add(fol, degauss(), t - .25, .4, 0)   # sửa sau QA lần 1: sớm 0,25 s và nhỏ hơn để không che "Trong" (44,14 s)
    elif ty == 'bel': add(fol, bel(), t, .3, 0)
    elif ty == 'push': add(fol, swell(e['d'] + .3), t, .3, 0)
    elif ty == 'pull': add(fol, swell(e['d'] + .3, True), t, .26, 0)
    elif ty == 'colour': add(fol, ping(1568, .9), t, .22, 0); add(fol, ping(2349, .7), t + .03, .12, 0)
    elif ty == 'flip': [add(fol, tick(), t + i * e['d'] / max(1, e['n']), .4, .0) for i in range(e['n'])]
    elif ty in ('lock', 'lockc'): add(fol, lockclk(), t, .5, 0)
    elif ty == 'snap': add(fol, tick(), t, .5, 0)
    elif ty == 'land': add(fol, land(), t, .12, rng.uniform(-.5, .5))
    elif ty in ('mark', 'markd'): add(fol, ping(2093 if ty == 'mark' else 1568, .25), t, .1, 0)
    elif ty == 'scroll': [add(fol, relay(), t + i * e['d'], .2, 0) for i in range(e['n'])]
add(fol, lockclk(), TFALSE + .1, .5, 0)
fol[int(CUT2 * SR):int(DEG * SR)] = 0; fol[int(S1_END * SR):int(S2_START * SR)] = 0

# ───────── Nền phòng (quạt + hum; rít cao áp rất khẽ) ─────────
tt = np.arange(N) / SR
room = lp(brown(DUR), 220)[:N] * .010 + lp(noise(DUR), 700)[:N] * .0025 + np.sin(2 * np.pi * 120 * tt) * .0012
whine = np.sin(2 * np.pi * 15734 * tt) * .0006
amb[:, 0] = room + whine; amb[:, 1] = np.roll(room, 37) + whine
amb[int(CUT2 * SR):int(DEG * SR)] = 0

# ───────── Lời đọc + trộn ─────────
v, vsr = sf.read(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.vi.wav'), dtype='float32')
if v.ndim > 1: v = v.mean(1)
if vsr != SR: v = resample_poly(v, SR, vsr).astype('float32')
v = compress(v, .10, 4.5); v = limit(v, .6); v = norm(v, .9); vox[:min(len(v), N), 0] = v[:N]; vox[:min(len(v), N), 1] = v[:N]
envv = uniform_filter1d(np.abs(vox[:, 0]), int(.12 * SR)); envv = np.clip(envv / (envv.max() * .15 + 1e-9), 0, 1); envv = uniform_filter1d(envv, int(.25 * SR))
dm = 10 ** (-10 * envv / 20); df = 10 ** (-6 * envv / 20)
rms = lambda x: np.sqrt(np.mean(x[np.abs(x) > 1e-4] ** 2)) if np.any(np.abs(x) > 1e-4) else 1
mus *= (rms(vox[:, 0]) * 10 ** (-14 / 20)) / rms(mus[:, 0])
mix = vox + mus * dm[:, None] + fol * df[:, None] * .9 + amb
for c in (0, 1): mix[:, c] = limit(mix[:, c], .84)
mix[int(CUT2 * SR):int(DEG * SR)] = 0
sf.write(os.path.join(OUT, 'mix.wav'), mix.astype('float32'), SR)
z = mix[int((CUT2 + .02) * SR):int((DEG - .02) * SR)]; z1 = mix[int((S1_END + .02) * SR):int((S2_START - .02) * SR)]
print(f'mix.wav {DUR}s · lặng 2 {CUT2:.2f}–{DEG:.2f}s max {np.abs(z).max():.1e} · lặng 1 {S1_END:.2f}–{S2_START:.2f}s max {np.abs(z1).max():.1e} (chỉ nền phòng)')
