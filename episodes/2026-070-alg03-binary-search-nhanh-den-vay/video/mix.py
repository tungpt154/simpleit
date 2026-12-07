"""mix.py — ALG-03 (spreadsheet): nhạc office-pop (sample VCSL CC0) + foley bảng tính theo events.json + nền phòng + lời đọc Hải Đăng → out/mix.wav
Chạy: "$LIB/.venv/bin/python" video/mix.py   (sau tools/prepare.py và core/render/events.mjs)
Nhạc theo TREATMENT §5–6: 90 BPM, 4/4, C add9 → F → G → Am (mỗi vòng 4 ô nhịp); không đổi tempo, tăng độ dày: nốt tư → móc đơn → móc kép (B6, đếm 20 ô) → thưa sau lặng.
Hai lặng thật (nhạc + foley = 0, kể cả nền): K.sil1_a–b (47,10–47,40) và K.sil2_a–b (60,90–61,20) — là khoảng nghỉ tự nhiên của lời đọc.
"""
import json, os, sys
import numpy as np, soundfile as sf
from scipy.signal import resample_poly
from scipy.ndimage import uniform_filter1d
LIB = os.environ.get('LIB', os.path.expanduser('~/lemo-opuscar')); sys.path.insert(0, LIB)
from core.audio import sampler as S
from core.audio.sfx import SR, t_, env_exp, bp, lp, hp, noise, norm, brown, add, compress, limit, whoosh, ding, pop, clack, thump, click

D = os.path.dirname(os.path.abspath(__file__)); EP = os.path.dirname(D)
OUT = os.environ.get('OUT', os.path.join(D, 'out')); os.makedirs(OUT, exist_ok=True)
TL = json.load(open(os.path.join(D, 'timeline.json'))); K = TL['K']; DUR = TL['dur']
EV = json.load(open(os.path.join(D, 'events.json')))['ev']
N = int(round(DUR * SR)); BEAT = 60 / 90; BAR = 4 * BEAT; S16 = BEAT / 4
rng = np.random.default_rng(70); S.seed(2026070)
mus = np.zeros((N, 2)); fol = np.zeros((N, 2)); amb = np.zeros((N, 2)); vox = np.zeros((N, 2))
SIL = [(K['sil1_a'], K['sil1_b']), (K['sil2_a'], K['sil2_b'])]
def play(inst, t, m, d, v, pan=0.0, g=1.0):
    if 0 <= t < DUR: add(mus, S.note(inst, m, d, v), t, g, pan)
def zero(a, b, bufs=(mus, fol, amb)):
    for x in bufs: x[int(a * SR):int(b * SR)] = 0

# ───────── Nhạc ─────────
CH = [(36, [60, 64, 67, 71]), (41, [60, 65, 69, 72]), (43, [62, 67, 71, 74]), (45, [60, 64, 69, 72])]   # (bass, arpeggio) C add9 | F | G | Am
def section(a, b, step, vel, inst='marimba', pat=(0, 1, 2, 3), bass=True, off=0):
    t = a; i = 0
    while t < b - .01:
        bar = int((t - 0) / BAR) % 4; r, arp = CH[bar]
        play(inst, t, arp[pat[i % len(pat)]] + off, .5, vel, .1 * ((i % 3) - 1), .5); t += step; i += 1
def bass(a, b, vel=.5):
    t = a
    while t < b - .01:
        r = CH[int(t / BAR) % 4][0]; play('contrabass_pizz', t, r, .9, vel, 0, .8); t += 2 * BEAT
S_ = lambda x: round(x / BEAT) * BEAT
play('glockenspiel', .05, 84, 1.5, .4, 0, .6)
section(.7, K['beat2'] - .2, BEAT, .4); bass(.0, K['beat2'] - .2, .45)                                   # B1: nốt tư, thưa
section(K['beat2'], K['H2_1'], BEAT, .4); bass(K['beat2'], K['H2_1'], .5)                                # B2
section(K['H2_1'], K['range0'] - .2, BEAT / 2, .34); bass(K['H2_1'], K['range0'], .55)                  # B3: móc đơn
section(K['range0'], K['H3_0'], BEAT / 2, .36, 'marimba', (0, 2, 1, 3)); section(K['range0'], K['H3_0'], S16 * 2, .0)
for a_ in (K['foldA0'], K['foldB0'], K['foldC0']): play('xylophone', a_, 84, .5, .45, 0, .5)             # mỗi lần gập
bass(K['range0'], K['H3_0'], .55)
section(K['H3_1'], K['H4_0'], BEAT, .3, 'marimba'); bass(K['H3_1'], K['H4_0'], .45)                      # B5: thưa
section(K['H4_1'], K['cnt0'], BEAT / 2, .3); bass(K['H4_1'], K['cnt0'], .45)                             # B6 mở
t = K['cnt0']; q = 0
while t < K['cnt1'] + .02: play('xylophone', t, 72 + (q * 12) // 19, .4, .38 + .01 * q, .0, .5); t += (K['cnt1'] - K['cnt0']) / 19; q += 1   # 20 nốt đếm tăng cao độ
play('glockenspiel', K['cnt1'] + .02, 91, 1.8, .45, 0, .6)
section(K['cnt1'] + .3, K['sil1_a'] - .02, BEAT / 2, .3); bass(K['cnt1'], K['sil1_a'] - .02, .45)
# lặng 1 (47,10–47,40) → B7 sau lặng: marimba trầm một nốt rồi thưa
play('marimba', K['sil1_b'] + .02, 48, 2.0, .55, 0, .7)
section(K['H5_1'], K['H6_0'], BEAT, .26, 'marimba'); bass(K['H5_1'] + .5, K['H6_0'], .4)
section(K['H6_1'], K['sil2_a'] - .02, BEAT, .24, 'marimba', (1, 3, 2, 0)); bass(K['H6_1'], K['sil2_a'] - .02, .38)   # B8: thưa
# lặng 2 (60,90–61,20) → B9: xây lại
play('marimba', K['sil2_b'] + .02, 48, 1.6, .5, 0, .7)
section(K['H7_1'], K['t3_0'], BEAT / 2, .3); bass(K['H7_1'], K['t3_0'], .5)
section(K['t3_0'], K['merge0'] - .02, BEAT / 2, .38, 'marimba', (0, 2, 1, 3)); section(K['t3_0'], K['merge0'] - .02, S16, .14, 'xylophone'); bass(K['t3_0'], K['merge0'] - .02, .55)
play('upright', K['pop20'], 60, 1.2, .5, -.1, .6); play('upright', K['pop20'], 64, 1.2, .45, 0, .6); play('upright', K['pop20'], 67, 1.2, .45, .1, .6)
# B10: tan dần còn một nốt Do
for j, m in enumerate([60, 64, 67, 71]): play('vibraphone', K['merge1'] + .02 + j * .02, m, 3.5, .35, -.2 + .13 * j, .6)
play('glockenspiel', K['merge1'] + .1, 96, 2.5, .35, 0, .5); play('marimba', K['dur'] - 2.8, 48, 2.6, .35, 0, .6)
mus[int((K['merge1'] + 2.4) * SR):] *= .45
for a, b in SIL: zero(a, b, (mus,))
# hat nhẹ theo phách lẻ ở B3–B6 và B9 (tổng hợp)
def hat(v): d = .05; return hp(noise(d), 6500) * env_exp(d, .008) * v
for a, b in [(K['H2_1'], K['H3_0']), (K['H4_1'], K['sil1_a']), (K['t3_0'], K['merge0'])]:
    t = a + BEAT / 2
    while t < b: add(mus, hat(.05), t, 1.0, .15); t += BEAT

# ───────── Foley bảng tính ─────────
def nz(d): return rng.standard_normal(int(round(d * SR)))
def key(v=1.): d = .03; t = t_(d); return (bp(nz(d), 2500, 9000) * np.exp(-t / .004) + np.sin(2 * np.pi * 1700 * t) * np.exp(-t / .006) * .3) * v
def tick(v=1., f=2400): d = .035; t = t_(d); return (np.sin(2 * np.pi * f * t) * np.exp(-t / .006) + hp(nz(d), 3000) * np.exp(-t / .003) * .4) * v
def blip(i, n, v=.5): d = .09; t = t_(d); f = 520 * 2 ** (1.0 * i / max(1, n - 1)); return np.sin(2 * np.pi * f * t) * np.exp(-t / .03) * np.minimum(1, t / .003) * v
def wood(v=1., f=1.): d = .08; t = t_(d); return (sum(a * np.sin(2 * np.pi * fr * f * t) * np.exp(-t / tau) for fr, a, tau in [(820, .6, .018), (1650, .4, .01), (2900, .25, .006)]) + hp(nz(d), 2000) * np.exp(-t / .002) * .5) * v
for e in EV:
    ty, t0 = e['type'], e['t']
    if ty == 'type':
        for j in range(e['n']): add(fol, key(.55), t0 + e['d'] * j / max(1, e['n']), .13, rng.uniform(-.2, .2))
    elif ty == 'enter': add(fol, clack(1.0, .5), t0, .22, 0); add(fol, thump(.5, 80), t0, .2, 0)
    elif ty == 'hop': add(fol, tick(.6), t0, .26, 0)
    elif ty == 'tick': add(fol, tick(.7, 1900), t0, .25, 0)
    elif ty == 'pop': add(fol, pop(.5), t0, .22, 0)
    elif ty == 'blip': add(fol, blip(e['i'], e['n'], .45 if e.get('soft') else .6), t0, .25, -.2 + .4 * e['i'] / max(1, e['n'] - 1))
    elif ty == 'ratchet':
        for j in range(e['n']): add(fol, wood(.5, (1.2 + .08 * j) * (1 if e['up'] else .85)), t0 + e['d'] * j / max(1, e['n']), .24, -.3)
    elif ty == 'whoosh': add(fol, whoosh(e['d'] if e['d'] > .2 else .4, .45 if not e.get('soft') else .2), t0, .34, 0)
    elif ty == 'ding': add(fol, ding(.6), t0, .3, 0)
    elif ty == 'click': add(fol, click(.6, 1.0), t0, .3, 0)
# nền phòng yên
room = lp(brown(DUR), 260)[:N]; room = room / (np.abs(room).max() + 1e-9) * .010
amb[:, 0] = room; amb[:, 1] = np.roll(room, 41)
for a, b in SIL: zero(a, b)

# ───────── Lời đọc + mix ─────────
v, vsr = sf.read(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.vi.wav'), dtype='float32')
if v.ndim > 1: v = v.mean(1)
if vsr != SR: v = resample_poly(v, SR, vsr).astype('float32')
v = compress(v, .2, 3.0); v = norm(v, .9)
vox[:len(v), 0] = v[:N]; vox[:len(v), 1] = v[:N]
envv = uniform_filter1d(np.abs(vox[:, 0]), int(.12 * SR)); envv = np.clip(envv / (envv.max() * .15 + 1e-9), 0, 1); envv = uniform_filter1d(envv, int(.25 * SR))
dm = 10 ** (-10 * envv / 20); df = 10 ** (-6 * envv / 20)
rms = lambda x: np.sqrt(np.mean(x[np.abs(x) > 1e-4] ** 2)) if np.any(np.abs(x) > 1e-4) else 1
mus *= (rms(vox[:, 0]) * 10 ** (-14 / 20)) / rms(mus[:, 0])                         # nhạc ≈ 14 dB dưới lời
mix = vox + mus * dm[:, None] + fol * df[:, None] * .9 + amb
mix[:, 0] = limit(mix[:, 0], .95); mix[:, 1] = limit(mix[:, 1], .95)
sf.write(os.path.join(OUT, 'mix.wav'), mix.astype('float32'), SR)
for nm, b in [('music', mus), ('foley', fol), ('voice', vox)]: sf.write(os.path.join(OUT, f'stem_{nm}.wav'), b.astype('float32'), SR)
for i, (a, b) in enumerate(SIL, 1):
    z = np.concatenate([mus[int(a * SR):int(b * SR)], fol[int(a * SR):int(b * SR)], amb[int(a * SR):int(b * SR)]])
    print(f'lặng {i}: {a:.2f}–{b:.2f}s, nhạc/foley/nền max {np.abs(z).max():.2e}')
print(f'mix.wav {DUR}s')
