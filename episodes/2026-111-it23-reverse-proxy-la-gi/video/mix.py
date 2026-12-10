"""mix.py — IT-23 (pictogram-motion): nhạc 96 BPM Mi thứ (sample VCSL/FreePats CC0: frame drum, cajon, claves, shaker, log drum, kalimba, marimba, hang, glockenspiel)
+ foley theo events.json (khớp hình) + tiếng phòng + lời đọc Hải Đăng → out/mix.wav. Nhạc ≈ 14 dB dưới lời khi có lời (đo lại ở cuối, chỉnh tự động).
Chạy: "$LIB/.venv/bin/python" video/mix.py   (sau tools/prepare.py và core/render/events.mjs)
Cấu trúc (TREATMENT §6): 1 thưa (kalimba + claves + shaker) → 2–3 thêm marimba, log drum → 4 cajon + hang → 5 đầy nhất, mỗi thẻ một chuông → 6 rút còn kalimba
→ KHOẢNG LẶNG 1 (47,5–48,22, trước "Nhưng") → 7 bè trầm, kalimba lệch → 8 cắt nhạc ở 502, chỉ còn một nốt → 9 giải quyết → KHOẢNG LẶNG 2 (hết nhịp 9–đầu outro) → outro."""
import json, os, sys
import numpy as np, soundfile as sf, soxr
LIB = os.environ.get('LIB', os.path.expanduser('~/lemo-opuscar')); sys.path.insert(0, LIB)
from core.audio.sfx import SR, bp, lp, hp, add, compress, limit
from core.audio import sampler as S
D = os.path.dirname(os.path.abspath(__file__)); EP = os.path.dirname(D)
OUT = os.environ.get('OUT', os.path.join(D, 'out')); os.makedirs(OUT, exist_ok=True)
TLJ = json.load(open(os.path.join(D, 'timeline.json'))); K = TLJ['K']
EVJ = json.load(open(os.path.join(D, 'events.json'))); E = EVJ['ev']; DUR = TLJ['dur']
C = next(e for e in E if e['type'] == 'cues'); S1, S2 = C['S1'], C['S2']
VOJ = json.load(open(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.json')))
NS = int(round(DUR * SR)); rng = np.random.default_rng(2311); S.seed(20262311)
mus = np.zeros((NS, 2), np.float32); fol = np.zeros((NS, 2), np.float32); room = np.zeros((NS, 2), np.float32); vo = np.zeros((NS, 2), np.float32)
tt = lambda d: np.arange(int(d * SR)) / SR
db = lambda x: 10 ** (x / 20)
dec = lambda d, tau: np.exp(-tt(d) / tau)
def put(buf, x, t, g=1., pan=0.):
    if 0 <= t < DUR: add(buf, np.asarray(x, np.float32), t, g, pan)
def quiet(t): return S1[0] <= t < S1[1] or S2[0] <= t < S2[1]

BPM = 96; BEAT = 60 / BPM; BAR = 4 * BEAT
b = lambda n: K['beat' + str(n)]; be = lambda n: K['beat' + str(n) + '_end']
def note(inst, t, m, d, v, pan=0., g=1.):
    if quiet(t): return
    put(mus, S.note(inst, m, d, v), t, g, pan)
def hit(inst, t, v=.6, pan=0., g=1., var=None, buf=None):
    if buf is None and quiet(t): return
    put(mus if buf is None else buf, S.hit(inst, var, v), t, g, pan)
# Mi thứ: Em – C – G – D, mỗi hợp âm một ô nhịp
CH = [(52, 55, 59), (48, 52, 55), (55, 59, 62), (50, 54, 57)]
def bars(t0, t1, fn):
    t, k = t0, 0
    while t < t1 - .2: fn(t, CH[k % 4], k); t += BAR; k += 1
def arp(t0, ch, vel=.5, pan=-.2, inst='marimba', n=8):
    r, t3, f5 = ch; pat = [r, t3, f5, r + 12, f5, t3, f5, t3 + 12][:n]
    for i, m in enumerate(pat): note(inst, t0 + i * BEAT / 2, m + 12, .3, vel * (1 if i % 2 == 0 else .8), pan, .9)
def kal(t, m, v=.55, pan=.3): note('kalimba', t, m, 1.2, v, pan, .9)
def pulse(t0, t1, inst, v, off=0., every=1, var=None):   # nhịp đều
    t = t0; i = 0
    while t < t1 - .05:
        if i % every == 0: hit(inst, t + off, v * (1 if i % (2 * every) == 0 else .75), 0., 1., var)
        t += BEAT / 2 if every == 1 and inst in ('shaker',) else BEAT; i += 1

# 1 (0–9,1): thưa — kalimba + claves, shaker rất khẽ
for m, t in zip([76, 71, 67, 71, 76, 79], [.3, 2.2, 4.1, 5.4, 7.0, 8.0]): kal(t, m, .5)
pulse(1.25, b(2) - .5, 'claves', .22, 0, 2); pulse(.0, b(2) - .3, 'shaker', .16)
# 2–3 (9,1–24,2): arp marimba + log drum gốc + claves
def f23(t, ch, k):
    arp(t, ch, .46); hit('log_drum', t, .55, 0, .9); hit('log_drum', t + 2 * BEAT, .38, 0, .8)
bars(b(2) - .35, b(4), f23); pulse(b(2), b(4), 'claves', .22, BEAT / 2, 2); pulse(b(2), b(4), 'shaker', .18)
# 4 (24,3–32,4): + cajon, hang giai điệu theo hai đường
def f4(t, ch, k):
    arp(t, ch, .44, -.25, 'marimba'); hit('log_drum', t, .5, 0, .9)
    for i in range(4): hit('cajon', t + i * BEAT, .46 if i % 2 == 0 else .3, 0., .8, 'bass' if i % 2 == 0 and False else None)
bars(b(4) - .1, b(5), f4); pulse(b(4), b(5), 'shaker', .2)
for t, m in [(K['b4_A'], 76), (K['b4_A'] + .6, 79), (K['b4_B'], 71), (K['b4_B'] + .6, 74)]: note('hang', t, m + 0, 1.2, .5, .25, .9)
# 5 (32,4–40,5): đầy nhất
def f5(t, ch, k):
    arp(t, ch, .5, -.3, 'marimba'); r, t3, f5_ = ch
    for i, m in enumerate([f5_ + 12, t3 + 24, r + 24, f5_ + 12]): note('hang', t + i * BEAT, m, .7, .42, .3, .8)
    hit('log_drum', t, .6, 0, .9); hit('log_drum', t + 2.5 * BEAT, .4, 0, .8)
    for i in range(4): hit('cajon', t + i * BEAT, .5 if i % 2 == 0 else .32, 0., .8)
bars(b(5) - .1, b(6) - .1, f5); pulse(b(5), b(6), 'shaker', .22); pulse(b(5), b(6), 'claves', .2, BEAT / 2, 2)
# 6 (40,5–47,9): rút còn kalimba + frame drum khẽ
for j, m in enumerate([71, 76, 74, 71, 67, 71, 74, 76]): kal(b(6) + .2 + j * BEAT * 1.0, m, .5, .3 if j % 2 else -.2)
for j in range(4): hit('frame_drum', b(6) + .1 + j * BAR, .45 if j % 2 == 0 else .3, 0., .8)
# 7 (48,2–56,1): bè trầm kéo dài + kalimba lệch (nốt giả nằm cạnh nốt đúng)
for j in range(3): note('hang', b(7) + .4 + j * 2.6, 40, 2.4, .5, 0., .9)
for t, m in [(K['b7_client'] + .1, 77), (K['b7_client'] + .55, 76), (K['b7_proxy'] + .1, 83), (K['b7_noi'] + .3, 79), (K['b7_chi'] + .05, 76), (K['b7_chi'] + .55, 83)]: kal(t, m, .55, .1)
for j in range(6): hit('claves', b(7) + .6 + j * BEAT * 2, .25, 0.)
# 8 (56,2–64): nhạc bị cắt ở 502 (thud); sau đó một nốt; hết
for t, m in [(b(8) + .2, 71), (b(8) + 1.0, 67)]: kal(t, m, .5)
# (sau 502: không nhạc)  — một nốt cho "Theo mình"
note('marimba', K['b8_theo'] + .1, 64, 1.2, .38, 0., .9)
# 9 (64–68,5): giải quyết trên Mi
note('marimba', b(9) + .1, 64, 1.0, .5, -.2, .9); note('marimba', b(9) + .1 + BEAT, 71, 1.0, .46, .1, .9)
def f9(t, ch, k):
    if k == 0: arp(t, (52, 56, 59), .46, -.15, 'marimba', 8); hit('log_drum', t, .55, 0, .9)
    else: note('glockenspiel', t + .2, 76, 1.5, .4, .15, .9)
bars(b(9) + BAR * .0 + .5, S2[0], f9)
note('glockenspiel', K['b9_chuyen'] + .1, 83, 1.4, .5, .2, .9)
# outro (69,1–): hợp âm Mi trưởng mở + glockenspiel
for j, m in enumerate([52, 59, 64, 68]): note('marimba', b(10) + .05 + j * .03, m, 1.2, .5, -.1 + j * .06, .9)
note('glockenspiel', b(10) + .05, 88, 1.8, .55, .2, .8); hit('frame_drum', b(10) + .05, .6, 0., 1.)

# ───────── foley theo sự kiện
_band = {}
def band(n, lo, hi):
    kk = (lo, hi)
    if kk not in _band: _band[kk] = bp(rng.standard_normal(SR * 6), lo, hi, 2).astype(np.float32)
    bb = _band[kk]; i = int(rng.integers(0, len(bb) - n - 1)); return bb[i:i + n]
def ring(fs, taus, amps, d):
    x = np.zeros(int(d * SR)); t = tt(d)
    for f, ta, am in zip(fs, taus, amps): x += np.sin(2 * np.pi * f * t + rng.uniform(0, 6)) * np.exp(-t / ta) * am
    return x
def whoosh(d):
    n = int(d * SR); t = np.arange(n) / SR; u = t / d; f = 400 + 3200 * u
    x = band(n, 500, 5000) * np.sin(np.pi * u) ** 2 * .55
    return x
def rowtick(r):
    x = np.zeros(int(.12 * SR)); c = bp(rng.standard_normal(int(.004 * SR)), 2500, 7000) * np.linspace(1, 0, int(.004 * SR)); x[:len(c)] += c * 1.2
    return x + ring([900 + 70 * (r % 6)], [.012], [.5], .12)
def popf():
    d = .2; t = tt(d); return np.sin(2 * np.pi * (320 + 520 * np.exp(-t / .03)) * t) * np.exp(-t / .05) * .7
def pillf(back=0):
    d = .45; n = int(d * SR); u = np.arange(n) / n; x = band(n, 1200, 6000) * np.sin(np.pi * u) ** 2 * .25
    x = x[::-1].copy() if back else x; return x + ring([1500], [.02], [.35], d) * (np.arange(n) < int(.12 * SR))
def clickf(): return rowtick(3) * 1.4
def snipf():
    x = np.zeros(int(.3 * SR))
    for o in (0, .07): i = int(o * SR); c = bp(rng.standard_normal(int(.012 * SR)), 3000, 9000) * np.linspace(1, 0, int(.012 * SR)); x[i:i + len(c)] += c * 1.3
    return x + ring([2400], [.03], [.3], .3)
def warnf():
    d = .45; t = tt(d); return (np.sign(np.sin(2 * np.pi * 110 * t)) * .3 + np.sin(2 * np.pi * 156 * t) * .3) * np.exp(-t / .2) * np.minimum(1, t / .01)
def offf():
    d = .9; t = tt(d); f = 300 * np.exp(-t / .25) + 70; ph = 2 * np.pi * np.cumsum(f) / SR; return np.sin(ph) * np.exp(-t / .35) * .8
def thudf():
    d = 1.3; t = tt(d); f = 80 * np.exp(-t / .12) + 42; ph = 2 * np.pi * np.cumsum(f) / SR; return np.sin(ph) * np.exp(-t / .5) * 1.1
def fadef():
    d = .5; n = int(d * SR); u = np.arange(n) / n; return band(n, 300, 2500) * (1 - u) * .3
def qf():
    d = .3; t = tt(d); return np.sin(2 * np.pi * (500 + 700 * t / d) * t) * np.sin(np.pi * t / d) * .35
PENT = [64, 67, 69, 71, 74, 76, 79, 81, 83]   # Mi thứ pentatonic
for e in E:
    ty, t = e['type'], e['t']
    if ty == 'whoosh': put(fol, whoosh(e['d']), t, 1.0, 0)
    elif ty == 'rowtick': put(fol, rowtick(e['r']), t, .5, ((e['r'] % 4) - 1.5) * .25)
    elif ty == 'drum':
        if not quiet(t): put(fol, S.hit('frame_drum', None, .7 * e['v']), t, 1., 0)
    elif ty == 'pop': put(fol, popf(), t, .9, 0)
    elif ty == 'pill': put(fol, pillf(e.get('back', 0)), t, .9, .1)
    elif ty == 'chime': put(fol, S.note('glockenspiel', PENT[e['n'] % len(PENT)] + 12, .6, .5), t, .8, ((e['n'] % 5) - 2) * .12)
    elif ty == 'snip': put(fol, snipf(), t, .9, .1)
    elif ty == 'click': put(fol, clickf(), t, .9, .1)
    elif ty == 'tick': put(fol, rowtick(1), t, .8, 0)
    elif ty == 'warn': put(fol, warnf(), t, .5, -.1)
    elif ty == 'off': put(fol, offf(), t, .9, .2)
    elif ty == 'thud': put(fol, thudf(), t, 1.0, 0)
    elif ty == 'fade': put(fol, fadef(), t, .7, 0)
    elif ty == 'q': put(fol, qf(), t, .8, 0)
# nhạc cắt đúng ở 502: mọi nốt nhạc sau t502 đến "Theo mình" bị xoá (đã không viết), foley còn
def silence(buf, a, bb, fade=.05):
    i0, i1 = int(a * SR), int(bb * SR); f = int(fade * SR); buf[i0:i0 + f] *= np.linspace(1, 0, f)[:, None]; buf[i0 + f:i1] = 0
for a, bb in [(S1[0], S1[1]), (S2[0], S2[1])]: silence(fol, a, bb, .05)
# phòng
rt = lp(rng.standard_normal(NS), 900) * .008 + lp(rng.standard_normal(NS), 180) * .010
room[:, 0] += rt; room[:, 1] += np.roll(rt, 311)
for a, bb in [(S1[0], S1[1]), (S2[0], S2[1])]: silence(room, a + .05, bb, .08)
room = S.room(room, size=.3, mix=.2)
for a, bb in [(S1[0], S1[1]), (S2[0], S2[1])]: silence(room, a + .05, bb, .08)
# lời đọc
vo_m = np.zeros(NS, np.float32)
for bt in VOJ['beats']:
    y, sr = sf.read(os.path.join(EP, 'assets', 'audio', 'vo.vi', f"beat_{bt['beat']:02d}.wav")); y = y.astype(np.float32)
    if y.ndim > 1: y = y.mean(1)
    y = soxr.resample(y, sr, SR); i = int(bt['start'] * SR); vo_m[i:i + len(y)] += y[:NS - i]
vo_m = hp(vo_m, 70); vo_m = compress(vo_m / (np.abs(vo_m).max() + 1e-9) * .8, thr=.2, ratio=3.0, att=.004, rel=.1)
vo[:, 0] = vo_m; vo[:, 1] = vo_m; vo = vo * .85 + S.room(vo, size=.2, mix=.1) * .15
# duck nhạc dưới lời
env = np.convolve(np.abs(vo_m), np.ones(int(.05 * SR)) / int(.05 * SR), 'same'); on = (env > .02).astype(np.float32)
att, rel = int(.06 * SR), int(.35 * SR); dk = np.zeros(NS, np.float32); g = 0.
for j in range(0, NS, 240):
    tg = on[j]; g += (tg - g) * (240 / att if tg > g else 240 / rel); dk[j:j + 240] = g
mus_pre = mus.copy()
mus = mus * (1 - (1 - db(-6)) * dk)[:, None]            # duck −6 dB; mức cuối chỉnh theo đo bên dưới
for a, bb in [(S1[0], S1[1]), (S2[0], S2[1])]: silence(mus, a, bb, .12)
# nhạc tắt hẳn từ 502 đến "Theo mình"
silence(mus, K['b8_502'] - .02, K['b8_theo'] - .05, .05)
rms = lambda x: float(np.sqrt(np.mean(x[np.abs(x).max(1) > 1e-4] ** 2))) if np.any(np.abs(x) > 1e-4) else 1.
vr, fr = rms(vo), rms(fol)
sp = (dk > .5)                                           # lúc có lời: ép nhạc xuống đúng 14 dB dưới lời (RMS)
def rms_mask(x, m): xs = x[m]; return float(np.sqrt(np.mean(xs ** 2))) + 1e-12
g_mus = db(-14) * rms_mask(vo, sp) / rms_mask(mus, sp)
mus_f = mus * g_mus; fol_f = fol * (vr / fr) * db(-12)
mix = vo + mus_f + fol_f + room
mix = np.stack([limit(mix[:, c], .95) for c in range(2)], 1)
sf.write(os.path.join(OUT, 'mix.wav'), mix[:NS].astype(np.float32), SR)
st = os.path.join(OUT, 'stems'); os.makedirs(st, exist_ok=True)
for nme, x in [('vo', vo), ('music', mus_f), ('foley', fol_f), ('room', room)]: sf.write(os.path.join(st, nme + '.wav'), x[:NS].astype(np.float32), SR)
print('nhạc − lời (RMS khi có lời):', round(20 * np.log10(rms_mask(mus_f, sp) / rms_mask(vo, sp)), 1), 'dB; foley − lời:', round(20 * np.log10(rms(fol_f) / vr), 1), 'dB; peak', round(float(np.abs(mix).max()), 3))
