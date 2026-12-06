"""mix.py — ALG-05 (blueprint): nhạc đối âm cơ khí (harpsichord, kalimba, glockenspiel, bassoon, harp; sample VCSL/VSCO CC0) + foley giấy/bút/đồng + nền phòng + lời đọc Hải Đăng → out/mix.wav
Chạy: "$LIB/.venv/bin/python" video/mix.py (sau tools/prepare.py và core/render/events.mjs).
100 BPM, 4/4. Lưới theo từng đoạn: mỗi đoạn bắt đầu ở một mốc cắt/pan (0; P1_0; cutB4; P5_0; cutB7; cutB9) nên mọi cú cắt cứng rơi đúng phách 1 của đoạn mới.
Hai lặng thật (nhạc + foley + nền = 0): sil1 (43,18–43,48) và sil2 (63,38–63,68), là khoảng nghỉ tự nhiên của lời đọc; âm đầu sau lặng là tiếng chặn giấy + nốt bassoon thấp."""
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
N = int(round(DUR * SR)); BEAT = .6; BAR = 4 * BEAT; E8 = BEAT / 2
rng = np.random.default_rng(72); S.seed(2026072)
mus = np.zeros((N, 2)); fol = np.zeros((N, 2)); amb = np.zeros((N, 2)); vox = np.zeros((N, 2))
SIL = [(K['sil1_a'], K['sil1_b']), (K['sil2_a'], K['sil2_b'])]
def play(inst, t, m, d, v, pan=0.0, g=1.0):
    if 0 <= t < DUR: add(mus, S.note(inst, m, d, v), t, g, pan)
def zero(a, b, bufs=(mus, fol, amb)):
    for x in bufs: x[int(a * SR):int(b * SR)] = 0
# Re thứ – Si giáng – Fa – La (mỗi hợp âm một ô nhịp); (bass, arpeggio)
CH = [(38, [62, 65, 69, 74]), (34, [58, 62, 65, 70]), (41, [60, 65, 69, 72]), (45, [61, 64, 69, 73])]
def arp(a, b, step, vel, inst='harpsichord', pat=(0, 1, 2, 3, 2, 1), off=0, g=.55, pan=0.0):
    t = a; i = 0
    while t < b - .01:
        bar = int((t - a) / BAR) % 4; play(inst, t, CH[bar][1][pat[i % len(pat)]] + off, step * 1.6, vel, pan + .08 * ((i % 3) - 1), g); t += step; i += 1
def bass(a, b, vel=.5, inst='bassoon'):
    t = a
    while t < b - .01:
        bar = int((t - a) / BAR) % 4; play(inst, t, CH[bar][0], 1.1, vel, 0, .8); t += 2 * BEAT
# S1 + pan
arp(0.0, K['P1_0'], BEAT, .34); bass(0.0, K['P1_0'], .4)
# FIG.2–3
a = K['P1_0']; arp(a, K['cutB4'], E8, .36, g=.5); bass(a, K['cutB4'], .5)
# FIG.4: thêm đối âm (canon) kalimba sau 1 phách + violins pizz
a = K['cutB4']; arp(a, K['P5_0'], E8, .38, g=.5); arp(a + BEAT, K['P5_0'], E8, .3, 'kalimba', off=12, g=.5, pan=.25); bass(a, K['P5_0'], .5, 'cellos_pizz')
# FIG.5–6
a = K['P5_0']; arp(a, K['hdr6'], BEAT, .3); bass(a, K['hdr6'], .42)
arp(K['hdr6'], K['sil1_a'] - .02, E8, .34, pat=(0, 2, 1, 3, 2, 1), g=.5); bass(K['hdr6'], K['sil1_a'] - .02, .48)
# lặng 1 → cú chặn giấy, bassoon thấp
play('bassoon', K['sil1_b'] + .02, 38, 2.6, .6, 0, .9)
# FIG.7 thưa, chồng nốt trầm theo từng chip rơi
for j, e in enumerate(['e_1', 'e_2', 'e_3', 'e_4', 'e_5', 'e_6']): play('cellos_pizz', K[e] + K['ed_' + e[2:]] - .04, 50 - j * 2, .8, .45, -.2 + .08 * j, .7)
arp(K['on0'], K['P8_0'], BEAT, .26, 'harp', pat=(0, 1, 2, 3), g=.5); bass(K['bad0'], K['P8_0'], .4)
# FIG.8: hai máy luân phiên (harpsichord – kalimba)
a = K['P8_0']; arp(a, K['sil2_a'] - .02, BEAT, .3, 'harpsichord', pat=(0, 2, 1, 3), g=.5); arp(a + E8, K['sil2_a'] - .02, BEAT, .26, 'kalimba', off=12, pat=(3, 1, 2, 0), g=.5, pan=.25); bass(a, K['sil2_a'] - .02, .4)
# lặng 2 → FIG.9 xây lại
play('bassoon', K['sil2_b'] + .02, 38, 2.4, .55, 0, .9)
a = K['cutB9']; arp(a + BAR, K['stamp'] - .02, E8, .36, g=.5); bass(a + BAR, K['stamp'] - .02, .5)
# dấu xác nhận: cadence đầy đủ, Re trưởng
t0 = K['stamp']
for m, p in [(50, -.2), (57, -.1), (62, 0), (66, .1), (69, .2)]: play('harpsichord', t0, m, 1.5, .55, p, .6)
play('glockenspiel', t0 + .02, 86, 2.5, .45, 0, .6); play('bassoon', t0, 38, 3.0, .6, 0, .9)
# outro: arpeggio Re trưởng tan dần
for j, m in enumerate([62, 66, 69, 74, 78]): play('harp', K['merge'] + .1 + j * .16, m, 2.2, .3 - .03 * j, -.2 + .1 * j, .6)
play('bassoon', DUR - 3.0, 38, 2.8, .35, 0, .8)
mus[int((K['merge'] + 2.2) * SR):] *= .5
for a_, b_ in SIL: zero(a_, b_, (mus,))
# ───────── Foley ─────────
def nz(d): return rng.standard_normal(int(round(d * SR)))
def scratch(d, v=.5): n = int(d * SR); x = hp(bp(nz(d), 2200, 7000), 1500) * (0.55 + 0.45 * np.sin(2 * np.pi * np.cumsum(rng.uniform(25, 60, n)) / SR)); return x * np.minimum(1, np.minimum(np.arange(n) / (.02 * SR), np.arange(n)[::-1] / (.03 * SR))) * v
def keypen(v=1.): d = .03; t = t_(d); return (bp(nz(d), 2500, 8000) * np.exp(-t / .004) + np.sin(2 * np.pi * 1500 * t) * np.exp(-t / .005) * .25) * v
def tick(v=1., f=2200): d = .035; t = t_(d); return (np.sin(2 * np.pi * f * t) * np.exp(-t / .006) + hp(nz(d), 3000) * np.exp(-t / .003) * .4) * v
def brass(v=1., f=1.): d = .09; t = t_(d); return (sum(a * np.sin(2 * np.pi * fr * f * t) * np.exp(-t / tau) for fr, a, tau in [(3200, .5, .012), (4300, .35, .008), (1700, .5, .02)]) + hp(nz(d), 2500) * np.exp(-t / .002) * .4) * v
def blip(i, n, v=.5): d = .1; t = t_(d); f = 880 * 2 ** (-1.2 * i / max(1, n - 1)); return np.sin(2 * np.pi * f * t) * np.exp(-t / .035) * np.minimum(1, t / .003) * v
def swallow(v=.4): d = .09; t = t_(d); f = 700 - 3000 * t; return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / .03) * v
def slap(v=1.): d = .18; t = t_(d); return (lp(nz(d), 3500) * np.exp(-t / .03) * .9 + np.sin(2 * np.pi * 110 * t) * np.exp(-t / .05) * .7) * v
PENT = [74, 76, 77, 79, 81, 82, 84, 86]
for e in EV:
    ty, t0 = e['type'], e['t']
    if ty == 'pen': add(fol, scratch(max(.15, e.get('d', .4)), .4), t0, .13, rng.uniform(-.2, .2))
    elif ty == 'type':
        for j in range(e['n']): add(fol, keypen(.5), t0 + e['d'] * j / max(1, e['n']), .1, rng.uniform(-.25, .25))
    elif ty == 'tick': add(fol, tick(.7), t0, .22, 0)
    elif ty == 'slide': add(fol, whoosh(max(.4, e['d']), .22 if e.get('soft') else .4), t0, .3, 0)
    elif ty == 'slap': add(fol, slap(1.), t0, .4, 0)
    elif ty == 'ding': add(fol, ding(.6), t0, .26, 0)
    elif ty == 'swallow': add(fol, swallow(), t0, .2, 0)
    elif ty == 'land':
        add(fol, brass(.8, 1.0 if not e.get('low') else .75), t0, .3, -.4 + .8 * e['i'] / 7 if not e.get('low') else -.5); 
        if not e.get('low'): play('glockenspiel', t0, PENT[e['i']], 1.0, .42, -.4 + .8 * e['i'] / 7, .5)
    elif ty == 'swish': add(fol, whoosh(max(.4, e['d']), .18), t0, .26, 0)
    elif ty == 'click': add(fol, click(.6, 1.0), t0, .28, 0)
    elif ty == 'blip': add(fol, blip(e['i'], e['n']), t0, .26, 0)
    elif ty == 'ratchet':
        for j in range(e['n']): add(fol, brass(.5, 1.0 + .06 * j), t0 + e['d'] * j / max(1, e['n']), .24, -.3 + .15 * j)
    elif ty == 'stamp': add(fol, thump(1., 70), t0, .5, 0); add(fol, slap(.8), t0, .35, 0)
room = lp(brown(DUR), 260)[:N]; room = room / (np.abs(room).max() + 1e-9) * .010
amb[:, 0] = room; amb[:, 1] = np.roll(room, 41)
for a_, b_ in SIL: zero(a_, b_)
# ───────── Lời đọc + mix ─────────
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
for nm, b in [('music', mus), ('foley', fol), ('voice', vox)]: sf.write(os.path.join(OUT, f'stem_{nm}.wav'), b.astype('float32'), SR)
for i, (a_, b_) in enumerate(SIL, 1):
    z = np.concatenate([mus[int(a_ * SR):int(b_ * SR)], fol[int(a_ * SR):int(b_ * SR)], amb[int(a_ * SR):int(b_ * SR)]])
    print(f'lặng {i}: {a_:.2f}–{b_:.2f}s, nhạc/foley/nền max {np.abs(z).max():.2e}')
print(f'mix.wav {DUR}s')
