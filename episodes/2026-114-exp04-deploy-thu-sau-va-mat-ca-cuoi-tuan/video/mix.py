"""mix.py — EXP-04: nhạc (sample VCSL, CC0) + foley theo events.json + nền + lời đọc Hải Đăng → out/mix.wav
Chạy: "$LIB/.venv/bin/python" video/mix.py   (sau tools/prepare.py và core/render/events.mjs)
Nhạc: 90 BPM (nốt 1/16 = 4 khung ở 24 fps), Rê Dorian → Rê trưởng add9 ở danh sách bài học. Sonification: mỗi thanh một nốt, cao độ theo phần trăm người bị ảnh hưởng
(98,3% = nốt cao, 1,3% = nốt thấp). Một khoảng lặng thật (digital zero ở mọi lớp trừ lời đọc) ngay trước thanh 98,3%: K.sil.
"""
import json, os, sys
import numpy as np, soundfile as sf
from scipy.signal import resample_poly
from scipy.ndimage import uniform_filter1d
LIB = os.environ.get('LIB', os.path.expanduser('~/lemo-opuscar')); sys.path.insert(0, LIB)
from core.audio import sampler as S
from core.audio.sfx import SR, t_, env_exp, bp, lp, hp, noise, norm, brown, add, compress, limit, whoosh

D = os.path.dirname(os.path.abspath(__file__)); EP = os.path.dirname(D)
OUT = os.environ.get('OUT', os.path.join(D, 'out')); os.makedirs(OUT, exist_ok=True)
TL = json.load(open(os.path.join(D, 'timeline.json'))); K = TL['K']; DUR = TL['dur']; SIL = [tuple(x) for x in TL['sil']]
EV = json.load(open(os.path.join(D, 'events.json')))['ev']
N = int(round(DUR * SR)); BEAT = 60 / TL['bpm']; BAR = 4 * BEAT
rng = np.random.default_rng(114); S.seed(2026114)
mus = np.zeros((N, 2)); fol = np.zeros((N, 2)); amb = np.zeros((N, 2)); vox = np.zeros((N, 2))
DOR = [2, 4, 5, 7, 9, 11, 0]                                      # Rê Dorian: pitch class

def snap_d(m):
    return min(range(int(m) - 2, int(m) + 3), key=lambda x: (abs(x - m), x) if x % 12 in DOR else (99, x))
def play(inst, t, m, d, v, pan=0.0, g=1.0):
    if 0 <= t < DUR: add(mus, S.note(inst, m, d, v), t, g, pan)
def zero(a, b, bufs=(mus, fol, amb)):
    for x in bufs: x[int(a * SR):int(b * SR)] = 0
def pad(t, ms, d, v=.3):
    for j, m in enumerate(ms): play('vibraphone_bowed', t + j * .03, m, d, v, -.25 + .25 * j, .5)
def ost(t0, t1, step, notes, inst, v):
    t = t0; i = 0
    while t < t1 - .01:
        play(inst, t, notes[i % len(notes)], .5, v, .1 * ((i % 3) - 1), .45); t += step; i += 1
S16 = BEAT / 4
b = lambda n: K['beat%d' % n]
# ── Nhạc ──
play('glockenspiel', .05, 86, 1.8, .4, 0, .6)
pad(0.2, [38, 45], 8.0, .22); pad(b(3) - .1, [38, 45, 50], 5.5, .22)                       # nhịp 1–3: pad Rê–La, nốt chậm
ost(b(1) + 1.2, b(3) - .2, BEAT, [57, 62], 'vibraphone', .16)
ost(b(3) + .2, b(4) - .2, BEAT / 2, [57, 62, 65], 'marimba', .16)                           # bốn thẻ: móc đơn thưa
pad(b(4) + .2, [38, 45, 53], 5.0, .2)                                                       # nhịp 4: câu hỏi, Fa (♭3 giả) nhẹ
pad(b(5) + .2, [38, 45, 50], 10.0, .2)
for t in np.arange(b(5) + 1, b(6) - .5, BAR): play('marimba', t, [57, 60, 62][int((t - b(5)) / BAR) % 3], .8, .2, 0, .45)
# sonification: mỗi thanh một nốt (A đỏ = marimba, B xanh = vibraphone), cao độ ∝ phần trăm
for e in EV:
    if e['type'] != 'bar': continue
    m = snap_d(50 + 38 * e['val'] ** .6); inst = 'marimba' if e['ser'] == 'A' else 'vibraphone'
    play(inst, e['t'] + .02, m, 2.2 if e['val'] > .9 else 1.4, .8 if e['ser'] == 'A' else .65, -.2 if e['ser'] == 'A' else .2, .6)
    if e['val'] > .9: play('glockenspiel', e['t'] + .04, m + 12, 2.0, .26, 0, .5)
pad(K['barA'] + .3, [38, 45, 50], b(7) - K['barA'], .18)
for t in np.arange(b(6) + .4, b(7) - .5, BAR): play('vibraphone', t, [62, 57, 65][int((t - b(6)) / BAR) % 3], 1.2, .16, 0, .4)
ost(b(7), b(8), BEAT / 2, [57, 62, 65, 69], 'marimba', .15)                                 # nhịp 7: chậm phát hiện, nhịp chia đôi
pad(b(8), [38, 45, 52], b(9) - b(8) + .3, .2)                                               # nhịp 8: lỗi hiếm, Mi♭… (bán cung tối)
play('vibraphone', K['resc'] + 1.0, 53, 1.6, .3, 0, .5)
# nhịp 9–12: danh sách, hợp âm sáng dần → Rê trưởng add9
for j, (n, ch) in enumerate([(9, [38, 45, 50, 53]), (10, [38, 45, 52]), (11, [38, 45, 50, 54]), (12, [38, 45, 52, 54, 57])]):
    pad(b(n) + .05, ch, K['beat%d_end' % n] - b(n) + .2, .24)
    play('glockenspiel', K['p%d' % (j + 1)] + .02, 74 + 2 * j, 1.5, .3, 0, .5)
ost(b(11), b(12) - .2, BEAT / 2, [62, 66, 69], 'vibraphone', .14)
# nhịp 13: chốt, Rê trưởng add9 mở (D2 A2 E3 F#3 A3)
t2 = b(13) + .02
for j, m in enumerate([38, 45, 52, 54, 57]): play('vibraphone', t2 + j * .02, m, 7.0, .5, -.3 + .15 * j, .65)
ost(b(13) + 3.0, b(14) - .3, BEAT, [62, 66, 69, 73], 'marimba', .12)
play('vibraphone_bowed', b(14), 38, 4.5, .25, 0, .4); play('glockenspiel', b(14) + .1, 86, 2.5, .38, 0, .55); play('vibraphone', DUR - 3.2, 50, 3.0, .28, 0, .5)
mus[int((b(14) + 2.4) * SR):] *= .35
for a_, b_ in SIL: zero(a_, b_)

# ── Foley (graphite, paper, wood) ──
def nz(d): return rng.standard_normal(int(round(d * SR)))
def tap(v=1., bb=1.): d = .07; t = t_(d); return (bp(nz(d), 1800 * bb, 6500) * np.exp(-t / .0022) + bp(nz(d), 180, 900) * np.exp(-t / .009) * .7 + np.sin(2 * np.pi * 150 * t) * np.exp(-t / .01) * .35) * v
def scratch(d, rate=10, v=1., lo=1800, hi=6500):
    t = t_(d); n = bp(nz(d), lo, hi) + .35 * bp(nz(d), 500, 1500); ph = np.cumsum(rate * (1 + .35 * np.sin(2 * np.pi * .9 * t + rng.random() * 6)) / SR)
    st = np.abs(np.sin(np.pi * ph)) ** 1.6 * (.6 + .4 * np.sin(2 * np.pi * 2.3 * t) ** 2); return n * st * np.minimum(1, t / .03) * np.minimum(1, (d - t) / .05) * v
def wood(v=1., f=1.): d = .08; t = t_(d); return (sum(a * np.sin(2 * np.pi * fr * f * t) * np.exp(-t / tau) for fr, a, tau in [(820, .6, .018), (1650, .4, .01), (2900, .25, .006)]) + hp(nz(d), 2000) * np.exp(-t / .002) * .5) * v
def key(v=1.): d = .03; t = t_(d); return (bp(nz(d), 2500, 9000) * np.exp(-t / .004) + np.sin(2 * np.pi * 1700 * t) * np.exp(-t / .006) * .3) * v
def paper(d, v=1.): t = t_(d); x = bp(nz(d), 300, 3500) * np.sin(np.pi * t / d) ** 1.4; x += hp(nz(d), 3000) * (rng.random(len(t)) > .992) * np.sin(np.pi * t / d); return x * v
for e in EV:
    ty, t0 = e['type'], e['t']
    if ty == 'bar': add(fol, tap(.5 if e['ser'] == 'A' else .4, 1. + .3 * rng.random()), t0 - .004, .30, -.2 if e['ser'] == 'A' else .2)
    elif ty == 'write': add(fol, scratch(e['d'], 11, .1), t0, 1., 0)
    elif ty == 'stroke': add(fol, scratch(e['d'], 7, .1), t0, 1., .1)
    elif ty == 'type':
        for j in range(e['n']): add(fol, key(.55), t0 + e['d'] * j / max(1, e['n']), .12, rng.uniform(-.2, .2))
    elif ty == 'ratchet': add(fol, wood(.5, (1.2 + .12 * e['i']) * (1 if e['up'] else .85)), t0, .3, -.3)
    elif ty == 'ped': add(fol, paper(e['d'], .35), t0, .22, 0)
for a_, b_ in SIL: zero(a_, b_)

# ── Nền: phòng yên ──
room = lp(brown(DUR), 260)[:N]; room = room / (np.abs(room).max() + 1e-9) * .012
amb[:, 0] = room; amb[:, 1] = np.roll(room, 41)
for a_, b_ in SIL: zero(a_, b_)

# ── Lời đọc + mix ──
v, vsr = sf.read(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.vi.wav'), dtype='float32')
if v.ndim > 1: v = v.mean(1)
if vsr != SR: v = resample_poly(v, SR, vsr).astype('float32')
v = compress(v, .2, 3.0); v = norm(v, .9)
vox[:len(v), 0] = v[:N]; vox[:len(v), 1] = v[:N]
envv = uniform_filter1d(np.abs(vox[:, 0]), int(.12 * SR)); envv = np.clip(envv / (envv.max() * .15 + 1e-9), 0, 1); envv = uniform_filter1d(envv, int(.25 * SR))
dm = 10 ** (-10 * envv / 20); df = 10 ** (-6 * envv / 20)
rms = lambda x: np.sqrt(np.mean(x[np.abs(x) > 1e-4] ** 2)) if np.any(np.abs(x) > 1e-4) else 1
mus *= (rms(vox[:, 0]) * 10 ** (-14 / 20)) / rms(mus[:, 0])
mix = vox + mus * dm[:, None] + fol * df[:, None] * .9 + amb
mix[:, 0] = limit(mix[:, 0], .95); mix[:, 1] = limit(mix[:, 1], .95)
sf.write(os.path.join(OUT, 'mix.wav'), mix.astype('float32'), SR)
for nm, bf in [('music', mus), ('foley', fol), ('voice', vox)]: sf.write(os.path.join(OUT, f'stem_{nm}.wav'), bf.astype('float32'), SR)
for i, (a_, b_) in enumerate(SIL, 1):
    z = np.concatenate([mus[int(a_ * SR):int(b_ * SR)], fol[int(a_ * SR):int(b_ * SR)], amb[int(a_ * SR):int(b_ * SR)]])
    print(f'lặng {i}: {a_:.2f}–{b_:.2f}s, nhạc/foley/nền max {np.abs(z).max():.2e}')
print(f'mix.wav {DUR}s')
