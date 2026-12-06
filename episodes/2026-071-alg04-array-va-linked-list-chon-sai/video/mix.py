"""mix.py — ALG-04 (brick-toy): nhạc đồ chơi (ukulele, glockenspiel, kalimba, woodblock; sample CC0/CC-BY của thư viện) + foley gạch (tổng hợp) + nền phòng + lời đọc Hải Đăng → out/mix.wav
Chạy: "$LIB/.venv/bin/python" video/mix.py   (sau tools/prepare.py và core/render/events.mjs)
Nhạc: 100 BPM, 4/4, C → G → Am → F (mỗi hợp âm một ô nhịp). Dày dần: ukulele thưa → có glockenspiel → có woodblock ở B6–B8 → thưa ở B9 → tan ở outro.
Hai lặng thật (nhạc + foley + nền = 0): K.sil1_a–b (31,84–32,14, trước "Chưa có nút…") và K.sil2_a–b (45,64–45,94, trước "Xoá phần tử đầu…").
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
N = int(round(DUR * SR)); BPM = 100; BEAT = 60 / BPM; BAR = 4 * BEAT
rng = np.random.default_rng(71); S.seed(2026071)
mus = np.zeros((N, 2)); fol = np.zeros((N, 2)); amb = np.zeros((N, 2)); vox = np.zeros((N, 2))
SIL = [(K['sil1_a'], K['sil1_b']), (K['sil2_a'], K['sil2_b'])]
def play(inst, t, m, d, v, pan=0.0, g=1.0):
    if 0 <= t < DUR: add(mus, S.note(inst, m, d, v), t, g, pan)
def zero(a, b, bufs=(mus, fol, amb)):
    for x in bufs: x[int(a * SR):int(b * SR)] = 0

# ───────── Nhạc ─────────
CH = [(48, [60, 64, 67, 72]), (43, [59, 62, 67, 71]), (45, [60, 64, 69, 72]), (41, [60, 65, 69, 72])]   # (bass, arpeggio) C | G | Am | F
def strum(a, b, step, vel, inst='ukulele', pat=(0, 1, 2, 1, 3, 1, 2, 1)):
    t = a; i = 0
    while t < b - .01:
        bar = int(t / BAR) % 4; arp = CH[bar][1]
        play(inst, t, arp[pat[i % len(pat)]], .4, vel * (1.1 if i % 4 == 0 else .85), .12 * ((i % 3) - 1), .55); t += step; i += 1
def bass(a, b, vel=.5, inst='upright'):
    t = a
    while t < b - .01:
        play(inst, t, CH[int(t / BAR) % 4][0] - 12, .7, vel, 0, .6); t += 2 * BEAT
def bells(a, b, vel=.3):
    t = a
    while t < b - .01:
        bar = int(t / BAR) % 4; play('glockenspiel', t, CH[bar][1][3] + 12, 1.0, vel, .15, .45); t += BAR
def wood(a, b, vel=.3):
    t = a
    while t < b - .01: play('woodblock', t, 72, .1, vel, -.2, .4); t += BEAT / 2 * 3 if False else BEAT
E8 = BEAT / 2
play('glockenspiel', .05, 91, 1.5, .4, 0, .6)
strum(.4, K['H1_0'], BEAT, .38); bass(0, K['H1_0'], .4)                                                    # B1
strum(K['H1_1'], K['H2_0'], E8, .34); bass(K['H1_1'], K['H2_0'], .45)                                      # B2
strum(K['H2_1'], K['H3_0'], E8, .36); bass(K['H2_1'], K['H3_0'], .5); bells(K['H2_1'], K['H3_0'])         # B3
strum(K['H3_1'], K['H4_0'], E8, .36); bass(K['H3_1'], K['H4_0'], .5); bells(K['H3_1'], K['H4_0'])         # B4
strum(K['H4_1'], K['sil1_a'] - .02, E8, .34); bass(K['H4_1'], K['sil1_a'] - .02, .5); bells(K['H4_1'], K['sil1_a'])  # B5
play('kalimba', K['sil1_b'] + .02, 60, 1.6, .5, 0, .7)                                                      # sau lặng 1
strum(K['H5_1'], K['H6_0'], E8, .32, 'ukulele', (0, 2, 1, 3)); bass(K['H5_1'], K['H6_0'], .5); wood(K['H5_1'], K['H6_0'], .28)   # B6
strum(K['H6_1'], K['sil2_a'] - .02, E8, .3); bass(K['H6_1'], K['sil2_a'] - .02, .45); wood(K['H6_1'], K['sil2_a'], .24)             # B7
play('kalimba', K['sil2_b'] + .02, 55, 1.6, .5, 0, .7)                                                      # sau lặng 2
strum(K['H7_1'], K['H8_0'], E8, .32); bass(K['H7_1'], K['H8_0'], .5); wood(K['H7_1'], K['H8_0'], .26); bells(K['H7_1'], K['H8_0'], .3)  # B8
strum(K['H8_1'], K['H9_0'], BEAT, .28); bass(K['H8_1'], K['H9_0'], .4)                                      # B9 thưa
strum(K['H9_1'], K['H10_0'], E8, .34); bass(K['H9_1'], K['H10_0'], .5); bells(K['H9_1'], K['H10_0'], .34)  # B10
for j, m in enumerate([60, 64, 67, 72]): play('glockenspiel', K['trio0'] + .5 + j * .03, m + 12, 2.5, .38, -.2 + .13 * j, .6)
play('ukulele', K['trio0'] + .5, 60, 2.0, .5, 0, .6); play('upright', K['trio0'] + .5, 36, 3.0, .45, 0, .6)
play('kalimba', K['dur'] - 2.4, 72, 2.2, .4, 0, .6)
mus[int((K['trio0'] + 2.4) * SR):] *= .5
for a, b in SIL: zero(a, b, (mus,))

# ───────── Foley gạch ─────────
def nz(d): return rng.standard_normal(int(round(d * SR)))
def snap(v=1.):     # click gạch: transient ngắn + cộng hưởng ~2,9 và 4,6 kHz
    d = .07; t = t_(d); x = bp(nz(d), 2000, 8000) * np.exp(-t / .004) * .6
    for fr, a, tau in [(2900, .7, .012), (4600, .45, .008), (1200, .3, .02)]: x = x + a * np.sin(2 * np.pi * fr * t) * np.exp(-t / tau)
    return x * v
def tap(v=1., f=2100): d = .04; t = t_(d); return (np.sin(2 * np.pi * f * t) * np.exp(-t / .006) + hp(nz(d), 3500) * np.exp(-t / .003) * .35) * v
def hopf(v=1.): d = .05; t = t_(d); return (bp(nz(d), 1800, 6000) * np.exp(-t / .005) * .6 + np.sin(2 * np.pi * 1500 * t) * np.exp(-t / .008) * .35) * v
def wood_clack(v=1.): d = .09; t = t_(d); return (sum(a * np.sin(2 * np.pi * fr * t) * np.exp(-t / tau) for fr, a, tau in [(820, .6, .018), (1650, .4, .01), (2900, .25, .006)]) + hp(nz(d), 2000) * np.exp(-t / .002) * .5) * v
def slide(d, v=.5): d = max(.1, d); return bp(nz(d + .05), 600, 4500) * np.hanning(int(round((d + .05) * SR))) * v
for e in EV:
    ty, t0 = e['type'], e['t']
    if ty == 'click': add(fol, snap(.9), t0, .3, rng.uniform(-.15, .15))
    elif ty == 'hop': add(fol, hopf(.9), t0, .22, rng.uniform(-.2, .2))
    elif ty == 'tick': add(fol, tap(.7), t0, .24, 0)
    elif ty == 'slide': add(fol, slide(e.get('d', .3)), t0, .26, 0)
    elif ty == 'whoosh': add(fol, whoosh(e['d'] if e['d'] > .2 else .4, .45), t0, .34, 0)
    elif ty == 'ding': add(fol, ding(.6), t0, .28, 0)
    elif ty == 'clack': add(fol, wood_clack(1.0), t0, .32, 0); add(fol, thump(.4, 90), t0, .2, 0)
room = lp(brown(DUR), 240)[:N]; room = room / (np.abs(room).max() + 1e-9) * .010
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
mus *= (rms(vox[:, 0]) * 10 ** (-14 / 20)) / rms(mus[:, 0])
mix = vox + mus * dm[:, None] + fol * df[:, None] * .9 + amb
mix[:, 0] = limit(mix[:, 0], .95); mix[:, 1] = limit(mix[:, 1], .95)
sf.write(os.path.join(OUT, 'mix.wav'), mix.astype('float32'), SR)
for nm, b in [('music', mus), ('foley', fol), ('voice', vox)]: sf.write(os.path.join(OUT, f'stem_{nm}.wav'), b.astype('float32'), SR)
for i, (a, b) in enumerate(SIL, 1):
    z = np.concatenate([mus[int(a * SR):int(b * SR)], fol[int(a * SR):int(b * SR)], amb[int(a * SR):int(b * SR)]])
    print(f'lặng {i}: {a:.2f}–{b:.2f}s, nhạc/foley/nền max {np.abs(z).max():.2e}')
print(f'mix.wav {DUR}s')
