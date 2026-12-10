"""mix.py — IT-22 (spreadsheet): nhạc office-pop 120 BPM Đô trưởng (mẫu VCSL CC0 + kick/hat/bass tổng hợp) + foley theo events.json + tiếng phòng + lời đọc Hải Đăng → out/mix.wav
Cấu trúc: hat → + kick (trang 1) → + marimba/xylophone, bass (trang 2) → ô nhịp gần lặng ở lúc xoá Pod (36,0–37,25) → vào đủ khi Pod mới hiện → KHOẢNG LẶNG (55,875–56,125) → kick+bass+glock → kết trên Đô. Foley từ events.json: phím gõ, Enter, nhảy ô, tô ô, xoá, cuộn.
Một nốt sine trượt theo thanh "thực tế" (59,4–60,9) là phần tử duy nhất "hát"."""
import json, os, sys
import numpy as np, soundfile as sf, soxr
LIB = os.environ.get('LIB', os.path.expanduser('~/lemo-opuscar')); sys.path.insert(0, LIB)
from core.audio.sfx import SR, bp, lp, hp, add, compress, limit
from core.audio import sampler as S, pluck as PL
D = os.path.dirname(os.path.abspath(__file__)); EP = os.path.dirname(D)
OUT = os.environ.get('OUT', os.path.join(D, 'out')); os.makedirs(OUT, exist_ok=True)
TLJ = json.load(open(os.path.join(D, 'timeline.json'))); K = TLJ['K']; DUR = TLJ['dur']
E = json.load(open(os.path.join(D, 'events.json')))['ev']
VOJ = json.load(open(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.json')))
NS = int(round(DUR * SR)); rng = np.random.default_rng(110); S.seed(2026110)
mus = np.zeros((NS, 2), np.float32); fol = np.zeros((NS, 2), np.float32); room = np.zeros((NS, 2), np.float32); vo = np.zeros((NS, 2), np.float32)
tt = lambda d: np.arange(int(d * SR)) / SR
db = lambda x: 10 ** (x / 20)
dec = lambda d, tau: np.exp(-tt(d) / tau)
def put(buf, x, t, g=1., pan=0.):
    if 0 <= t < DUR: add(buf, np.asarray(x, np.float32), t, g, pan)
END_VO = K['beat10_end']; S1 = (55.875, 56.125); NEAR = (36.0, K['b5_tao'] - .125)
def quiet(t): return S1[0] <= t < S1[1] or t >= END_VO + .05
def near(t): return NEAR[0] <= t < NEAR[1]
BEAT = .5; BAR = 2.0
CH = {'C': (48, 52, 55), 'Am': (45, 48, 52), 'F': (53, 57, 60), 'G': (43, 47, 50)}; PROG = ['C', 'Am', 'F', 'G']
def note(inst, t, m, d, v, pan=0., g=1.):
    if quiet(t): return
    put(mus, S.note(inst, m, d, v), t, g, pan)
def kick(t, v=1.):
    if quiet(t): return
    n = int(.28 * SR); x = np.sin(2 * np.pi * np.cumsum(48 + 90 * np.exp(-tt(.28) / .03)) / SR) * dec(.28, .09); x[:int(.003 * SR)] += bp(rng.standard_normal(int(.003 * SR)), 1500, 6000) * .6
    put(mus, x * .9, t, v)
def hat(t, v=.3):
    if quiet(t): return
    n = int(.05 * SR); put(mus, hp(rng.standard_normal(n), 7000) * dec(.05, .012) * .6, t, v, .15)
def bass(t, m, d=.45, v=.7):
    if quiet(t): return
    put(mus, PL.pluck('upright_bass_pizz', S.name(m), d, v), t, 1., 0.)
def arp(t0, ch, layers):
    r, t3, f5 = CH[ch]
    pat = [r + 24, f5 + 12, t3 + 24, f5 + 12, r + 24, t3 + 24, f5 + 24, t3 + 12]
    for i, m in enumerate(pat):
        inst = 'xylophone' if layers >= 2 and i % 2 else 'marimba'
        if layers == 0 and i % 4: continue
        note(inst, t0 + i * BEAT / 2, m, .35, .5 if i % 2 == 0 else .4, -.2 if i % 2 else .2, .9)
def bars(t0, t1, fn):
    t, k = t0, 0
    while t < t1 - .2: fn(t, PROG[k % 4], k); t += BAR; k += 1
def layer(t0, t1, lv, drums=True):
    def f(t, ch, k):
        if near(t): note('marimba', t + .5, CH[ch][2] + 24, 1.2, .35, 0, .9); return
        arp(t, ch, 0 if lv == 0 else 1 if lv == 1 else 2)
        for i in range(8):
            tb = t + i * BEAT / 2
            if near(tb): continue
            if lv >= 0: hat(tb, .25 if i % 2 else .18)
            if lv >= 1 and i % 4 == 0: kick(tb, .8)
            if lv >= 1 and i in (2,) and lv >= 2: kick(tb + BEAT / 2, .45)
        if lv >= 2 and not near(t): bass(t, CH[ch][0] - 12, .5, .7); bass(t + BEAT * 2, CH[ch][0] - 12 + 7, .4, .55)
    bars(t0, t1, f)
P = lambda i: 0
layer(0, 14.4, 0)
layer(14.4, K['beat4'], 1)                          # trang 1: + kick
layer(K['beat4'], 38.4, 2)                          # trang 2: + marimba, bass (có ô nhịp gần lặng ở NEAR)
layer(38.4, 55.875, 2)                              # Scheduler, Service, runtime: đủ
for t in [K['b5_tao'] - .05]: note('glockenspiel', t, 'C6', .8, .5, .2, .8)          # "tạo Pod mới": nốt vào đúng lúc
note('glockenspiel', 40.875, 'G5', .8, .45, .2, .8)
# 56.6–60.9: kick + bass + glock (nghe rõ từng nốt)
def f_end(t, ch, k):
    kick(t, .8); kick(t + BEAT * 2, .8); bass(t, CH[ch][0] - 12, .8, .7)
    for i, m in enumerate([CH[ch][2] + 24, CH[ch][1] + 24]): note('glockenspiel', t + i * BEAT * 2 + .02, m, .9, .45, .15, .8)
bars(56.625, 60.875, f_end)
# kết: hợp âm Rê
note('glockenspiel', 61.875, 'C5', 2.5, .5, .1, .8)
for j, m in enumerate([48, 55, 64]): note('marimba', 61.9 + j * .03, m, 2.0, .45, -.1, .8)
bass(61.875, 36, 2.0, .6)

# ───────── foley
_band = {}
def band(n, lo, hi):
    kk = (lo, hi)
    if kk not in _band: _band[kk] = bp(rng.standard_normal(SR * 8), lo, hi, 2).astype(np.float32)
    b = _band[kk]; i = int(rng.integers(0, len(b) - n - 1)); return b[i:i + n]
def ring(fs, taus, amps, d):
    x = np.zeros(int(d * SR)); t = tt(d)
    for f, ta, am in zip(fs, taus, amps): x += np.sin(2 * np.pi * f * t + rng.uniform(0, 6)) * np.exp(-t / ta) * am
    return x
def key(v=1.):     # phím gõ
    d = .05; x = bp(rng.standard_normal(int(d * SR)), 1800, 7000) * dec(d, .008) * .9; x[:int(.0015 * SR)] *= 1.6; return x * .5 * v * rng.uniform(.7, 1.)
def enter(v=1.):   # clack + thump
    d = .22; x = np.zeros(int(d * SR)); c = bp(rng.standard_normal(int(.006 * SR)), 1500, 8000) * np.linspace(1, 0, int(.006 * SR)) * 1.4; x[:len(c)] += c
    x += np.sin(2 * np.pi * 90 * tt(d)) * dec(d, .05) * .8; return x * .6 * v
def hop(): d = .08; return bp(rng.standard_normal(int(d * SR)), 2200, 6000) * dec(d, .015) * .5
def paint(): d = .3; n = int(d * SR); return band(n, 900, 6000) * np.minimum(1, tt(d) / .01) * dec(d, .1) * .35
def dele(): d = .2; return bp(rng.standard_normal(int(d * SR)), 600, 3500) * dec(d, .04) * .45
def slide(d, v=1.):
    n = int(d * SR); t = tt(d); return band(n, 400, 3500) * np.sin(np.pi * t / d) ** 1.5 * .45 * v
def push(d): n = int(d * SR); t = tt(d); return lp(rng.standard_normal(n), 1200) * np.sin(np.pi * t / d) * .25
def thunk(v=1.): d = .3; x = np.sin(2 * np.pi * 62 * tt(d)) * dec(d, .08) + lp(rng.standard_normal(int(d * SR)), 500) * dec(d, .02) * .4; return x * .8 * v
def tick(): x = bp(rng.standard_normal(int(.004 * SR)), 3000, 9000) * 1.2; y = np.zeros(int(.2 * SR)); y[:len(x)] += x; y += ring([1480, 2900], [.015, .008], [.35, .15], .2); return y * .3
for e in E:
    ty, t = e['type'], e['t']; v = e.get('v', 1.)
    if ty == 'key': put(fol, key(v), t, 1, rng.uniform(-.1, .1))
    elif ty == 'enter': put(fol, enter(v), t, 1, 0)
    elif ty == 'hop': put(fol, hop(), t, 1, .1)
    elif ty == 'paint': put(fol, paint(), t, 1, 0)
    elif ty == 'del': put(fol, dele(), t, 1, 0)
    elif ty == 'slide': put(fol, slide(e['d'], v), t, 1, 0)
    elif ty == 'push': put(fol, push(e['d']), t, 1, 0)
    elif ty == 'thunk': put(fol, thunk(v), t, 1, 0)
    elif ty == 'tick': put(fol, tick(), t, 1, .2)
# im lặng S1 và đuôi: không foley
def silence(buf, a, b, fade=.03):
    i0, i1 = int(a * SR), min(NS, int(b * SR)); f = int(fade * SR); buf[i0:i0 + f] *= np.linspace(1, 0, f)[:, None]; buf[i0 + f:i1] = 0
silence(fol, S1[0], S1[1] + .45); silence(mus, S1[0], S1[1], .05); silence(fol, END_VO + .1, DUR)
# phòng
rt = lp(rng.standard_normal(NS), 900) * .010 + lp(rng.standard_normal(NS), 180) * .012
room[:, 0] += rt; room[:, 1] += np.roll(rt, 311); room = S.room(room, size=.3, mix=.2)
# lời đọc
vo_m = np.zeros(NS, np.float32)
for b in VOJ['beats']:
    y, sr = sf.read(os.path.join(EP, 'assets', 'audio', 'vo.vi', f"beat_{b['beat']:02d}.wav")); y = y.astype(np.float32)
    if y.ndim > 1: y = y.mean(1)
    y = soxr.resample(y, sr, SR); i = int(b['start'] * SR); vo_m[i:i + len(y)] += y[:NS - i]
vo_m = hp(vo_m, 70); vo_m = compress(vo_m / (np.abs(vo_m).max() + 1e-9) * .8, thr=.2, ratio=3.0, att=.004, rel=.1)
vo[:, 0] = vo_m; vo[:, 1] = vo_m; vo = vo * .85 + S.room(vo, size=.2, mix=.1) * .15
env = np.convolve(np.abs(vo_m), np.ones(int(.05 * SR)) / int(.05 * SR), 'same'); on = (env > .02).astype(np.float32)
att, rel = int(.06 * SR), int(.35 * SR); dk = np.zeros(NS, np.float32); g = 0.
for j in range(0, NS, 240):
    tg = on[j]; g += (tg - g) * (240 / att if tg > g else 240 / rel); dk[j:j + 240] = g
speech = on > 0
rms = lambda x: float(np.sqrt(np.mean(x ** 2))) if x.size else 1.
vr = rms(vo[speech]); mr_raw = rms(mus[speech]); fr = rms(fol[speech]) if np.any(fol[speech]) else 1.
MUS_DB = float(os.environ.get('MUS_DB', -8.7))     # nhạc ≈ 14 dB dưới lời (RMS trong lúc có lời, đã duck)
mus_g = vr / (mr_raw + 1e-9) * db(MUS_DB)
mus = mus * (1 - (1 - db(-6)) * dk)[:, None] * mus_g
fol_g = vr / (fr + 1e-9) * db(-12)
mix = vo + mus + fol * fol_g + room
mix = np.stack([limit(mix[:, c], .95) for c in range(2)], 1)
sf.write(os.path.join(OUT, 'mix.wav'), mix[:NS].astype(np.float32), SR)
st = os.path.join(OUT, 'stems'); os.makedirs(st, exist_ok=True)
for nme, x in [('vo', vo), ('music', mus), ('foley', fol * fol_g), ('room', room)]: sf.write(os.path.join(st, nme + '.wav'), x[:NS].astype(np.float32), SR)
print('trong lúc có lời: vo %.1f dB, nhạc %.1f dB (%.1f dB dưới lời), foley %.1f dB' % (20 * np.log10(rms(vo[speech])), 20 * np.log10(rms(mus[speech]) + 1e-9), 20 * np.log10(rms(vo[speech]) / (rms(mus[speech]) + 1e-9)), 20 * np.log10(rms((fol * fol_g)[speech]) + 1e-9)), 'peak', float(np.abs(mix).max()))
