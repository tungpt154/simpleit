"""mix.py — IT-19 (whiteboard): nhạc 96 BPM La thứ (sample VCSL CC0 + tổng hợp) + foley theo events.json + tiếng phòng + lời đọc Hải Đăng → out/mix.wav
Chạy: "$LIB/.venv/bin/python" video/mix.py   (sau tools/prepare.py và core/render/events.mjs)
Cấu trúc nhạc (TREATMENT §6): mở thưa (marimba + kalimba) → mỗi bước của cơ chế thêm một nhạc cụ (1 marimba, 2 harp, 3 bass pizz) → glockenspiel
→ KHOẢNG LẶNG 1 (trước "Nhưng") → hocket hai marimba xen kẽ, có nốt nhầm (truy xuất sai) → bớt dần từng lớp khi bảng bị tẩy → KHOẢNG LẶNG 2 → một nốt glockenspiel."""
import json, os, sys
import numpy as np, soundfile as sf, soxr
LIB = os.environ.get('LIB', os.path.expanduser('~/lemo-opuscar')); sys.path.insert(0, LIB)
from core.audio.sfx import SR, bp, lp, hp, noise, add, compress, limit
from core.audio import sampler as S, pluck as PL
D = os.path.dirname(os.path.abspath(__file__)); EP = os.path.dirname(D)
OUT = os.environ.get('OUT', os.path.join(D, 'out')); os.makedirs(OUT, exist_ok=True)
TLJ = json.load(open(os.path.join(D, 'timeline.json'))); K = TLJ['K']
EVJ = json.load(open(os.path.join(D, 'events.json'))); E = EVJ['ev']; DUR = TLJ['dur']
C = next(e for e in E if e['type'] == 'cues'); S1, S2 = C['S1'], C['S2']
VOJ = json.load(open(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.json')))
NS = int(round(DUR * SR)); rng = np.random.default_rng(107); S.seed(2026107)
mus = np.zeros((NS, 2), np.float32); fol = np.zeros((NS, 2), np.float32); room = np.zeros((NS, 2), np.float32); vo = np.zeros((NS, 2), np.float32)
tt = lambda d: np.arange(int(d * SR)) / SR
db = lambda x: 10 ** (x / 20)
dec = lambda d, tau: np.exp(-tt(d) / tau)
def put(buf, x, t, g=1., pan=0.):
    if 0 <= t < DUR: add(buf, np.asarray(x, np.float32), t, g, pan)

# ───────── nhạc (96 BPM, La thứ)
BEAT = 0.625; BAR = 4 * BEAT
CH = {'Am': (57, 60, 64), 'F': (53, 57, 60), 'C': (60, 64, 67), 'G': (55, 59, 62)}
PROG = ['Am', 'F', 'C', 'G']
def quiet(t): return S1[0] <= t < S1[1] or S2[0] <= t < S2[1]
def note(inst, t, m, d, v, pan=0., g=1.):
    if quiet(t): return
    put(mus, S.note(inst, m, d, v), t, g, pan)
def bass(t, m, d=.5, v=.7):
    if quiet(t): return
    put(mus, PL.pluck('upright_bass_pizz', S.name(m), d, v), t, 1., 0.)
def kal(t, m, v=.6, pan=.3):
    if quiet(t): return
    put(mus, PL.pluck('kalimba', S.name(m), None, v), t, .8, pan)
def wood(t, v=.4, hi=False):
    if quiet(t): return
    f = 1900 if hi else 1400
    x = bp(rng.standard_normal(int(.004 * SR)), 1500, 6000) * np.linspace(1, 0, int(.004 * SR)); y = np.zeros(int(.12 * SR)); y[:len(x)] += x
    y += np.sin(2 * np.pi * f * tt(.12)) * dec(.12, .018) * .7
    put(mus, y, t, v, -.2)
def arp(t0, ch, n=8, vel=.5, pan=-.2, inst='marimba'):
    r, t3, f5 = CH[ch]
    pat = [r, t3, f5, r + 12, f5, t3, f5, t3 + 12][:n]
    for i, m in enumerate(pat): note(inst, t0 + i * BEAT / 2, m + 12, .3, vel * (1 if i % 2 == 0 else .82), pan, .9)
def bars(t0, t1, fn):
    t, k = t0, 0
    while t < t1 - .2: fn(t, PROG[k % 4], k); t += BAR; k += 1
# A 0–6.3: marimba thưa, kalimba đáp ở "còn sống"
for m, t in zip([57, 64, 60, 64], [.6, 2.5, 4.4, 5.6]): note('marimba', t, m + 12, .5, .5, -.2, .9)
kal(K['b1_chung'], 81, .5); kal(K['b1_song'] + .1, 76, .45)
# B–C 6.5–27: arp marimba + woodblock
def f_bc(t, ch, k):
    arp(t, ch, 8, .5)
    if t > 9:
        for i in range(4): wood(t + i * BEAT, .28 if i % 2 == 0 else .18, i % 2 == 1)
bars(6.5, K['beat4'], f_bc)
# D 27–38: thêm harp + bass; ba nốt đi xuống trùng 2→1→0
def f_d(t, ch, k):
    arp(t, ch, 8, .45); r, t3, f5 = CH[ch]
    for i, m in enumerate([r + 12, f5 + 12, t3 + 24, f5 + 12]): note('harp', t + i * BEAT, m, .8, .5, .25, .9)
    bass(t, r - 12, .6, .75); bass(t + 2 * BEAT, r - 5, .4, .6)
bars(K['beat4'], K['beat5'] - .1, f_d)
for dt, p in [(0.0, 'E5'), (.9, 'D5'), (1.8, 'C5')]: note('glockenspiel', K['b4_bo2'] - .3 + dt, p, .6, .55, .3, .8)
# E 38–47: hình lặp khép kín (chu trình): cùng 4 nốt hai marimba, không giải quyết
FIG = [57, 60, 64, 60]
t = K['beat5'] - .05; i = 0
while t < K['beat6'] - .3:
    note('marimba', t, FIG[i % 4] + 12, .3, .5, -.45, .9); note('marimba', t + BEAT / 2, FIG[(i + 2) % 4] + 12, .3, .42, .45, .85)
    bass(t, 45 if (i // 4) % 2 == 0 else 41, .6, .5) if i % 4 == 0 else None
    t += BEAT; i += 1
note('glockenspiel', K['b5_vi'] + .6, 'E6', 1.0, .5, .3, .8)
# F 47–56: thưa; sau khoảng lặng S1, arp đi xuống ở gc.collect() và glockenspiel ở "biến mất"
for j, m in enumerate([64, 60, 57, 52]): note('harp', K['b6_trong'] + j * BEAT * 2, m + 12, 1.0, .4, .2, .8)
for j, m in enumerate([81, 76, 72, 69, 64]): note('harp', S1[1] + .05 + j * .2, m, .9, .5, -.1, .8)
note('glockenspiel', K['b6_bien'] + .2, 'A5', 1.2, .55, .2, .8)
# G 56–63: bass kéo dài + harp giữ nốt (tham chiếu bị giữ); một nốt rơi khi tẩy
for j in range(3): bass(K['beat7'] + j * 2.4, 45, 2.0, .6)
for t, m in [(K['beat7'] + .2, 69), (K['beat7'] + 2.6, 72), (K['beat7'] + 4.8, 69)]: note('harp', t, m, 2.2, .35, .3, .8)
for j, m in enumerate([76, 72, 69]): note('marimba', K['beat7_end'] - .6 + j * .2, m, .5, .45, -.2, .9)
# H 63–67: thưa, tiếng gạt công tắc ở foley
for j, m in enumerate([57, 64, 60]): note('marimba', K['beat8'] + .7 + j * BEAT * 2, m + 12, .6, .4, -.1, .9)
# I 67.7–72.2: bớt lớp, kết trên La
def f_i(t, ch, k):
    if k == 0: arp(t, ch, 4, .4, -.15, 'harp'); bass(t, CH[ch][0] - 12, .6, .6)
    else: note('marimba', t + .3, CH[ch][0] + 12, 1.4, .4, -.1, .9)
bars(K['beat9'], S2[0], f_i)
note('glockenspiel', K['beat10'] + .02, 'A5', 1.5, .55, .1, .9)
for j, m in enumerate([57, 64, 69]): note('marimba', K['beat10'] + .1 + j * .03, m, 1.0, .45, -.1, .8)

# ───────── foley
_band = {}
def band(n, lo, hi):
    kk = (lo, hi)
    if kk not in _band: _band[kk] = bp(rng.standard_normal(SR * 8), lo, hi, 2).astype(np.float32)
    b = _band[kk]; i = int(rng.integers(0, len(b) - n - 1)); return b[i:i + n]
def marker(dur, length, kind, pen, z=1.):
    d = max(.03, dur); n = int(d * SR); u = np.linspace(0, 1, n); v = 1 - .8 * np.cos(2 * np.pi * u)
    a = (v / 1.8) ** .8 * np.minimum(1, u * d / .006) * np.minimum(1, (1 - u) * d / .012)
    br = {'black': 1.0, 'orange': 1.12, 'blue': .92}.get(pen, 1.)
    x = (band(n, 2200 * br, 7500 * br) * (.55 + .45 * v / 1.8) + band(n, 500 * br, 1500 * br) * .45 + bp((rng.random(n) < .004 * (1 + v)) * rng.standard_normal(n) * .8, 1500, 6000)) * a
    if length > 140 and rng.random() < .28:
        s0 = rng.uniform(.15, .55) * d; sd = min(d - s0, rng.uniform(.06, .16))
        if sd > .03:
            m = int(sd * SR); ts = np.arange(m) / SR; f = rng.uniform(1500, 2600) * br * (1 + .03 * np.sin(2 * np.pi * rng.uniform(7, 13) * ts))
            sq = (np.sin(2 * np.pi * np.cumsum(f) / SR) + .3 * np.sin(4 * np.pi * np.cumsum(f) / SR)) * np.sin(np.pi * ts / sd) ** 1.5 * .35
            i0 = int(s0 * SR); x[i0:i0 + m] += sq[:len(x) - i0]
    x[:int(.004 * SR)] += bp(rng.standard_normal(int(.004 * SR)), 2500, 6500) * np.linspace(1, 0, int(.004 * SR)) * 1.4
    return x * .32 * min(1.3, z ** .5)
def ring(fs, taus, amps, d):
    x = np.zeros(int(d * SR)); t = tt(d)
    for f, ta, am in zip(fs, taus, amps): x += np.sin(2 * np.pi * f * t + rng.uniform(0, 6)) * np.exp(-t / ta) * am
    return x
def magnet(big=0):
    d = .5; x = np.zeros(int(d * SR)); c = bp(rng.standard_normal(int(.005 * SR)), 2000, 9000) * np.linspace(1, 0, int(.005 * SR)) * 1.5; x[:len(c)] += c
    x += ring([830, 1370, 2210, 3120], [.07, .05, .035, .02], [.35, .25, .15, .08], d) + ring([140 + 30 * big], [.09 + .06 * big], [.9 + .6 * big], d) * .9
    return x * (.55 + .35 * big)
def magnet_off():
    d = .35; x = lp(rng.standard_normal(int(d * SR)), 1800) * np.minimum(1, tt(d) / .15) * dec(d, .1) * .25
    x[:int(.004 * SR)] += bp(rng.standard_normal(int(.004 * SR)), 2500, 8000) * .8; return x
def eraser(d):
    n = int(d * SR); t = tt(d); base = bp(rng.standard_normal(n), 250, 2600) * .6 + bp(rng.standard_normal(n), 2500, 6000) * .15
    return base * (.45 + .55 * np.abs(np.sin(np.pi * t / d * 7))) * np.minimum(1, t / .04) * np.minimum(1, (d - t) / .06) * .5
def whoosh(d, v=1.):
    n = int(d * SR); t = tt(d); return bp(rng.standard_normal(n), 300, 2400) * np.sin(np.pi * t / d) ** 2 * .35 * v
def cap_pop():
    d = .25; x = np.zeros(int(d * SR)); sl = bp(rng.standard_normal(int(.07 * SR)), 1200, 5000) * np.linspace(.2, 1, int(.07 * SR)) * .35; x[:len(sl)] += sl
    i = int(.07 * SR); p = ring([1750, 3400], [.03, .012], [.8, .3], d - .07); x[i:i + len(p)] += p; return x * .6
def cap_on():
    d = .2; x = np.zeros(int(d * SR))
    for kk, o in enumerate([0, .045]):
        i = int(o * SR); c = bp(rng.standard_normal(int(.006 * SR)), 2500, 9000) * np.linspace(1, 0, int(.006 * SR)); x[i:i + len(c)] += c * (1 - .4 * kk)
        r = ring([2600], [.015], [.4], .06); x[i:i + len(r)] += r
    return x * .7
def tick(kk):
    x = bp(rng.standard_normal(int(.004 * SR)), 3000, 9000) * 1.2; y = np.zeros(int(.25 * SR)); y[:len(x)] += x
    y += ring([1250 if kk % 2 else 1480, 2900], [.018, .01], [.35, .15], .25); return y * .22
for e in E:
    ty, t = e['type'], e['t']; pan = e.get('pan', 0); z = e.get('z', 1); off = db(-9) if e.get('on', 1) == 0 else 1
    pen = (e.get('pen') or '').replace('2', '')
    if ty in ('stroke', 'write', 'dash'): put(fol, marker(e['dur'], e['len'], ty, pen, z), t, off * (.8 if ty == 'write' else 1.), pan)
    elif ty == 'tap': put(fol, marker(.04, 5, 'tap', pen, z), t, off * .8, pan)
    elif ty == 'magnet': put(fol, magnet(e.get('big', 0)), t, 1.1, -.05)
    elif ty == 'magnetOff': put(fol, magnet_off(), t, 1, .2)
    elif ty == 'erase': put(fol, eraser(e['dur']), t, 1.1, .1)
    elif ty == 'whoosh': put(fol, whoosh(e['d'], e['v']), t, 1, 0)
    elif ty == 'cap': put(fol, cap_pop(), t, 1, .35)
    elif ty == 'capOn': put(fol, cap_on(), t, 1, .45)
by = {}
for e in E:
    if e['type'] in ('stroke', 'write', 'dash', 'tap'): by.setdefault(e['pen'], []).append(e)
for p, L in by.items():
    L.sort(key=lambda e: e['t'])
    for a, b in zip(L, L[1:]):
        if b['t'] - (a['t'] + a['dur']) > .75: put(fol, whoosh(.38, .3), a['t'] + a['dur'], 1, .5); put(fol, whoosh(.42, .4), b['t'] - .42, 1, .4)
    put(fol, whoosh(.42, .4), L[0]['t'] - .42, 1, .4)
# im lặng: không foley trong hai khoảng lặng (trừ tiếng nam nam châm đầu tiên sau S1)
SIL = [(S1[0], S1[1] - .12), (S2[0], S2[1] - .05)]
def silence(buf, a, b, fade=.25):
    i0, i1 = int(a * SR), int(b * SR); f = int(fade * SR); buf[i0:i0 + f] *= np.linspace(1, 0, f)[:, None]; buf[i0 + f:i1] = 0
for a, b in SIL: silence(fol, a, b, .05)
# phòng + đồng hồ treo tường (chủ nhân của hai khoảng lặng)
rt = lp(rng.standard_normal(NS), 900) * .010 + lp(rng.standard_normal(NS), 180) * .012
room[:, 0] += rt; room[:, 1] += np.roll(rt, 311)
for kk, t in enumerate(np.arange(1.0, DUR - .5, 1.0)):
    put(room, tick(kk), t, 1.3 if (S1[0] - .3 < t < S1[1] + .1 or S2[0] - .3 < t < S2[1] + .1) else .55, -.45)
room = S.room(room, size=.35, mix=.25)
# lời đọc
vo_m = np.zeros(NS, np.float32)
for b in VOJ['beats']:
    y, sr = sf.read(os.path.join(EP, 'assets', 'audio', 'vo.vi', f"beat_{b['beat']:02d}.wav")); y = y.astype(np.float32)
    if y.ndim > 1: y = y.mean(1)
    y = soxr.resample(y, sr, SR); i = int(b['start'] * SR); vo_m[i:i + len(y)] += y[:NS - i]
vo_m = hp(vo_m, 70); vo_m = compress(vo_m / (np.abs(vo_m).max() + 1e-9) * .8, thr=.2, ratio=3.0, att=.004, rel=.1)
vo[:, 0] = vo_m; vo[:, 1] = vo_m; vo = vo * .85 + S.room(vo, size=.2, mix=.1) * .15
# duck nhạc dưới lời; khoảng lặng thật
env = np.convolve(np.abs(vo_m), np.ones(int(.05 * SR)) / int(.05 * SR), 'same'); on = (env > .02).astype(np.float32)
att, rel = int(.06 * SR), int(.35 * SR); dk = np.zeros(NS, np.float32); g = 0.
for j in range(0, NS, 240):
    tg = on[j]; g += (tg - g) * (240 / att if tg > g else 240 / rel); dk[j:j + 240] = g
mus = mus * (1 - (1 - db(-14.5)) * dk)[:, None]
mus_pre = mus.copy()   # mức chuẩn hoá lấy trước trim để trim có tác dụng đủ
TRIM = [(0, 0), (9.6, 0), (10.2, -2.5), (26, -2.5), (27, -4.5), (37.5, -4.5), (38.5, -2.5), (62, -2.5), (63, -3.5), (71, -3.5), (72, 0)]   # dB thêm cho nhạc: ≥ 12 dB dưới lời ở mọi chỗ có lời
mus = mus * (10 ** (np.interp(np.arange(NS) / SR, *zip(*TRIM)) / 20)).astype(np.float32)[:, None]
for a, b in [(S1[0], S1[1]), (S2[0], S2[1])]: silence(mus, a, b, .3)
rms = lambda x: float(np.sqrt(np.mean(x[np.abs(x).max(1) > 1e-4] ** 2))) if np.any(np.abs(x) > 1e-4) else 1.
vr, mr, fr = rms(vo), rms(mus_pre), rms(fol)
mix = vo + mus * (vr / mr) * db(-8.5) + fol * (vr / fr) * db(-11) + room
mix = np.stack([limit(mix[:, c], .95) for c in range(2)], 1)
sf.write(os.path.join(OUT, 'mix.wav'), mix[:NS].astype(np.float32), SR)
st = os.path.join(OUT, 'stems'); os.makedirs(st, exist_ok=True)
for nme, x in [('vo', vo), ('music', mus * (vr / mr) * db(-8.5)), ('foley', fol * (vr / fr) * db(-11)), ('room', room)]: sf.write(os.path.join(st, nme + '.wav'), x[:NS].astype(np.float32), SR)
print('rms vo/music/foley dB', round(20 * np.log10(vr), 1), round(20 * np.log10(mr), 1), round(20 * np.log10(fr), 1), 'peak', float(np.abs(mix).max()))
