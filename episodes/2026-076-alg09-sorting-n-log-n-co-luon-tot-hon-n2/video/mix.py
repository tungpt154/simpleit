"""mix.py — ALG-09 (swiss-motion): nhạc 90 BPM (vibraphone/marimba/glockenspiel/upright + bass + kick/hat tổng hợp) + foley giấy-in theo events.json + lời đọc → out/mix.wav
Hai lặng thật (nhạc + foley + nền = 0): sil1 (31,70–32,00, trước bước ngoặt sang dữ liệu ngẫu nhiên) và sil2 (52,52–52,82, trước "Nhưng số so sánh không phải mọi chi phí")."""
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
N = int(round(DUR * SR)); BEAT = 60 / 90; BAR = 4 * BEAT
rng = np.random.default_rng(76); S.seed(2026076)
mus = np.zeros((N, 2)); fol = np.zeros((N, 2)); amb = np.zeros((N, 2)); vox = np.zeros((N, 2))
SIL = [(K['sil1_a'], K['sil1_b']), (K['sil2_a'], K['sil2_b'])]
def play(inst, t, m, d, v, pan=0.0, g=1.0):
    if 0 <= t < DUR: add(mus, S.note(inst, m, d, v), t, g, pan)
def zero(a, b, bufs=(mus, fol, amb)):
    for x in bufs: x[int(a * SR):int(b * SR)] = 0
H = [0] + [K[f'H{i}'] + K['wipe'] for i in range(1, 11)]       # đầu từng tờ
CH = [(38, [62, 65, 69, 72]), (34, [58, 62, 65, 69]), (41, [60, 65, 69, 72]), (36, [57, 60, 64, 67])]   # Dm | Bb | F | Am
def arp(a, b, step, vel, inst='vibraphone', pat=(0, 1, 2, 1), off=0):
    t = a; i = 0
    while t < b - .01:
        r, ar = CH[int(t / BAR) % 4]; play(inst, t, ar[pat[i % len(pat)]] + off, step * 1.6, vel, .12 * ((i % 3) - 1), .5); t += step; i += 1
def bass(a, b, vel=.5):
    t = a
    while t < b - .01:
        play('contrabass_pizz', t, CH[int(t / BAR) % 4][0], .7, vel, 0, .8); t += BEAT
def kick(a, b, v=.5):
    t = a
    while t < b - .01: add(mus, thump(1.0, 55), t, v, 0); t += BEAT
def hat(a, b, v=.12):
    t = a + BEAT / 2
    while t < b: add(mus, hp(noise(.04), 6500) * env_exp(.04, .007), t, 1.0, v); t += BEAT / 2
e1 = K['sil1_a']; e2 = K['sil2_a']
# P1–P2: vibraphone hai nốt + hat; P3: + bass; P4: + kick; trước lặng 1: đủ dàn
arp(.2, H[1], BEAT, .38, pat=(0, 2)); hat(0, H[1], .1)
arp(H[1], H[2], BEAT, .36); hat(H[1], H[2]); bass(H[1], H[2], .45)
arp(H[2], H[3], BEAT / 2, .34); bass(H[2], H[3], .5); kick(H[2], H[3], .4); hat(H[2], H[3])
arp(H[3], e1 - .02, BEAT / 2, .34, 'marimba'); arp(H[3], e1 - .02, BEAT / 4, .1, 'glockenspiel', off=12); bass(H[3], e1 - .02, .55); kick(H[3], e1 - .02, .5); hat(H[3], e1 - .02, .14)
# lặng 1 → P5: giữ kick + bass, thêm lead glockenspiel khi số đếm lên
play('marimba', K['sil1_b'] + .02, 38, 2, .5, 0, .7)
arp(H[4] + .2, H[5], BEAT, .3); bass(H[4], H[5], .5); kick(H[4], H[5], .45); hat(H[4], H[5])
play('glockenspiel', K['p5_roll1_1'], 86, 1.6, .45, 0, .6)
arp(H[5], H[6], BEAT, .26, 'marimba', (0, 2, 1, 3)); bass(H[5], H[6], .4)                    # P6 thưa
arp(H[6], e2 - .02, BEAT / 2, .3); bass(H[6], e2 - .02, .5); kick(H[6], e2 - .02, .4); hat(H[6], e2 - .02)
# lặng 2 → P8–P9: lai, đầy nhất rồi thưa
play('marimba', K['sil2_b'] + .02, 38, 1.8, .5, 0, .7)
arp(H[7], H[9], BEAT / 2, .32, 'marimba', (0, 2, 1, 3)); arp(H[7], H[9], BEAT / 4, .1, 'glockenspiel', off=12); bass(H[7], H[9], .55); kick(H[7], H[9], .45); hat(H[7], H[9], .14)
arp(H[9], H[10], BEAT, .3); bass(H[9], H[10], .45)
for j, m in enumerate([62, 65, 69, 74]): play('vibraphone', H[10] + .1 + j * .03, m, 3.5, .35, -.2 + .13 * j, .6)
play('glockenspiel', H[10] + .2, 98, 2.5, .3, 0, .5); play('upright', K['dur'] - 3.0, 38, 2.8, .4, 0, .6)
mus[int((H[10] + 2.4) * SR):] *= .5
for a, b in SIL: zero(a, b, (mus,))
# ───────── foley giấy-in ─────────
def nz(d): return rng.standard_normal(int(round(d * SR)))
def tick(v=1., f=2200): d = .035; t = t_(d); return (np.sin(2 * np.pi * f * t) * np.exp(-t / .006) + hp(nz(d), 3000) * np.exp(-t / .003) * .4) * v
def knife(v=1.): d = .12; t = t_(d); return (bp(nz(d), 1800, 7000) * np.exp(-t / .03) * np.minimum(1, t / .004) + np.sin(2 * np.pi * 3100 * t) * np.exp(-t / .008) * .35) * v
def tss(d, v=.5): t = t_(d); return bp(nz(d), 3500, 9000) * np.minimum(1, t / .02) * np.minimum(1, (d - t) / .03) * v
def glide(d, f0, f1, v=.25): t = t_(d); f = f0 * (f1 / f0) ** (t / d); ph = 2 * np.pi * np.cumsum(f) / SR; return np.sin(ph) * np.minimum(1, t / .02) * np.minimum(1, (d - t) / .05) * v
def paper(d, v=.5): n = int(d * SR); t = t_(d); x = bp(nz(d), 700, 4500) * (np.sin(np.pi * t / d) ** 1.5); return x * v
for e in EV:
    ty, t0 = e['type'], e['t']
    if ty == 'clack': add(fol, clack(1.0, .55 * e.get('v', 1)), t0, .2, rng.uniform(-.2, .2))
    elif ty == 'thunk': add(fol, thump(.6, 90), t0, .3, 0); add(fol, clack(.9, .8), t0, .2, 0)
    elif ty == 'hit': add(fol, ding(.5), t0, .25, 0)
    elif ty == 'tss': add(fol, tss(max(.1, e['d'])), t0, .22, 0)
    elif ty == 'snap': add(fol, clack(.8, .8), t0, .24 * e.get('v', 1), 0)
    elif ty == 'knife': add(fol, knife(.8), t0, .3, 0)
    elif ty == 'tick': add(fol, tick(.7), t0, .24, 0)
    elif ty == 'glide': add(fol, glide(max(.2, e['d']), e['f0'], e['f1']), t0, .3, 0)
    elif ty == 'paper': add(fol, paper(e['d']), t0, .5, 0); add(fol, knife(.8), t0 + e['d'] * .85, .22, 0)
room = lp(brown(DUR), 260)[:N]; room = room / (np.abs(room).max() + 1e-9) * .010
amb[:, 0] = room; amb[:, 1] = np.roll(room, 41)
for a, b in SIL: zero(a, b)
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
for a, b in SIL: mix[int(a * SR):int(b * SR)] = vox[int(a * SR):int(b * SR)]
sf.write(os.path.join(OUT, 'mix.wav'), mix.astype('float32'), SR)
for nm, b in [('music', mus), ('foley', fol), ('voice', vox)]: sf.write(os.path.join(OUT, f'stem_{nm}.wav'), b.astype('float32'), SR)
for i, (a, b) in enumerate(SIL, 1):
    z = np.concatenate([mus[int(a * SR):int(b * SR)], fol[int(a * SR):int(b * SR)], amb[int(a * SR):int(b * SR)]]); print(f'lặng {i}: {a:.2f}–{b:.2f}s max {np.abs(z).max():.2e}')
print(f'mix.wav {DUR}s')
