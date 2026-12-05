"""mix.py — EXP-01: nhạc (sample VCSL, CC0) + foley theo events.json + hum + lời đọc Hải Đăng → out/mix.wav
Chạy: "$LIB/.venv/bin/python" video/mix.py   (sau tools/prepare.py và core/render/events.mjs)
Nhạc theo TREATMENT §5: 108 BPM, A Dorian. STOP (K.stop → K.run): mọi track = 0 (im lặng thật); lặng thứ hai ở cuối cảnh 8.
"""
import json, os, sys
import numpy as np, soundfile as sf
from scipy.signal import resample_poly
from scipy.ndimage import uniform_filter1d
LIB = os.environ.get('LIB', os.path.expanduser('~/lemo-opuscar')); sys.path.insert(0, LIB)
from core.audio import sampler as S
from core.audio.sfx import SR, t_, env_exp, bp, lp, hp, noise, norm, brown, add, compress, limit

D = os.path.dirname(os.path.abspath(__file__)); EP = os.path.dirname(D)
OUT = os.environ.get('OUT', os.path.join(D, 'out')); os.makedirs(OUT, exist_ok=True)
TL = json.load(open(os.path.join(D, 'timeline.json'))); K = TL['K']; DUR = TL['dur']
EV = json.load(open(os.path.join(D, 'events.json')))['ev']
N = int(round(DUR * SR)); BEAT = 60 / TL['bpm']
rng = np.random.default_rng(67); S.seed(2026067)
mus = np.zeros((N, 2)); fol = np.zeros((N, 2)); amb = np.zeros((N, 2)); vox = np.zeros((N, 2))
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
STOP, RUN = K['stop'], K['run']
def sine(f, d, tau): return np.sin(2 * np.pi * f * t_(d)) * env_exp(d, tau)
def play(inst, t, m, d, v, pan=0.0, g=1.0):
    if 0 <= t < DUR: add(mus, S.note(inst, m, d, v), t, g, pan)
def zero(a, b):
    for x in (mus, fol, amb): x[int(a * SR):int(b * SR)] = 0

# ───────── Nhạc ─────────
A_DOR = [57, 59, 60, 62, 64, 66, 67]                      # A B C D E F# G
play('glockenspiel', 0.05, 93, 1.6, .5, 0, .6)           # một nốt chuông ở frame 0
# drone A1 (sine mềm + hài 2–3) suốt, trừ lặng
dr = lp(brown(DUR), 90)[:N]; dr = dr / (np.abs(dr).max() + 1e-9) * .15
tt = np.arange(N) / SR; drone = (np.sin(2 * np.pi * 55 * tt) + .35 * np.sin(2 * np.pi * 110 * tt) + .12 * np.sin(2 * np.pi * 165 * tt))
env = np.clip(tt / 3, 0, 1) * np.clip((DUR - tt) / 3, 0, 1)
for c in (0, 1): mus[:, c] += (drone * .5 + dr) * env * .55
# ostinato 2 → 3 nốt (cảnh 2–4): vibraphone; leo bậc theo bậc tải ở cảnh 4
PAT = [57, 64, 69]; t = K['beat2']; n = 0
while t < K['beat5'] - .05:
    k = 2 if t < K['beat3'] else 3
    lift = 0 if t < K['b4_10'] else min(5, int((t - K['b4_10']) / 1.2))
    if n % 4 < k:
        m = PAT[n % 4 % 3] + (2 * lift if lift else 0)
        play('vibraphone', t, m + 12 * (n % 8 > 5), .5, .28 + .02 * lift, .25 * ((n % 3) - 1), .5)
    t += BEAT / 2; n += 1
# cảnh 5–6: một nốt "kẹt" lặp mỗi phách, không phát triển
t = K['beat5'] + .9
while t < K['beat7'] - .05:
    play('marimba', t, 69, .3, .25, 0, .5); t += BEAT
# cảnh 7: nốt giữ thưa (vibraphone bowed)
play('vibraphone_bowed', K['beat7'] + .1, 57, 4.8, .3, 0, .45); play('vibraphone_bowed', K['beat7'] + .1, 64, 4.8, .22, -.2, .35)
# cảnh 8 sau RUN: chuông sạch + hợp âm mở Amaj7sus (A E B D) + bass mềm
for j, m in enumerate([45, 52, 59, 62, 69]): play('vibraphone', RUN + .12 + j * .02, m + (12 if j > 2 else 0), 3.2, .5, -.3 + .15 * j, .55)
play('glockenspiel', RUN + .1, 93, 1.4, .45, 0, .55)
t = RUN + 2.2
while t < K['beat8_end'] - .1:
    play('marimba', t, [57, 64, 69, 64][int((t - RUN) / (BEAT / 2)) % 4] + 12, .25, .22, .25, .4); t += BEAT
# cảnh 9: hợp âm giữ + motif nhẹ; outro: bớt dần còn một nốt
for j, m in enumerate([57, 64, 69, 71]): play('vibraphone', K['beat9'] + .05 + j * .02, m, 5.0, .5, -.3 + .2 * j, .5)
play('vibraphone_bowed', K['beat9'], 57, K['beat10'] - K['beat9'], .28, 0, .4)
t = K['beat9'] + 2.2; n = 0
while t < K['beat10'] - .3:
    play('marimba', t, [69, 76, 74, 71][n % 4], .2, .2, .2, .4); t += BEAT; n += 1
play('glockenspiel', K['beat10'] + .1, 93, 1.8, .5, 0, .6)
mus[int(K['beat10'] * SR + 2.4 * SR):] *= 0.35
LOCK2 = (K['beat8_end'] + .05, K['beat9'] - .02)           # lặng thứ hai: chỉ còn hum
zero(STOP, RUN)                                           # im lặng thật (digital zero) giữa STOP và RUN
mus[int(LOCK2[0] * SR):int(LOCK2[1] * SR)] = 0

# ───────── Foley ─────────
def blip(f=1400, v=1.): d = .05; return norm(sine(f, d, .012) + bp(noise(d), 2000, 6000) * env_exp(d, .006) * .3) * v
def tick(): d = .02; return norm(bp(noise(d), 2500, 9000) * env_exp(d, .003))
def relay(): d = .16; return norm(bp(noise(d), 700, 4000) * env_exp(d, .012) + sine(190, d, .03) * .5)
def sweep(d=.8, lo=300, hi=6000, rev=False):
    x = bp(noise(d), lo, hi) * np.sin(np.pi * t_(d) / d) ** 1.5
    return norm(x[::-1] if rev else x)
def knob(): d = .05; return norm(bp(noise(d), 1200, 5000) * env_exp(d, .005) + sine(240, d, .01) * .6)
def glass(f, d=.5): return norm(sine(f, d, d * .35) + sine(2 * f, d, d * .18) * .35 + sine(2.76 * f, d, d * .1) * .2)
def thump(f=70): d = .3; return norm(sine(f, d, .08) + lp(noise(d), 260) * env_exp(d, .02) * .6)
for e in EV:
    t, ty, v = e['t'], e['type'], e.get('v', 1.)
    if STOP <= t < RUN and ty != 'run': continue
    if ty == 'blip': add(fol, blip(1200 + 200 * rng.random(), v), t, .10, rng.uniform(-.3, .3))
    elif ty == 'relay': add(fol, relay(), t, .22, 0)
    elif ty == 'run': add(fol, relay(), t, .26, 0); add(fol, glass(hz(93), .8), t + .02, .10, 0)
    elif ty == 'stop': add(fol, relay(), t - .12, .2, 0)
    elif ty == 'rewind': add(fol, sweep(e.get('d', 1.5), 300, 5000, rev=True), t, .14, 0)
    elif ty == 'tick': add(fol, tick(), t, .08, rng.uniform(-.3, .3))
    elif ty == 'dup': add(fol, blip(900, 1), t, .16, -.2); add(fol, blip(1100, 1), t + .08, .16, .2)
    elif ty == 'fail': add(fol, thump(55), t, .3, 0)
    elif ty == 'recover': add(fol, glass(hz(81), .5), t, .10, 0)
    elif ty == 'step': add(fol, blip(500 + 120 * e.get('n', 1), 1), t, .12, 0)
    elif ty in ('dive', 'sweep'): add(fol, sweep(e.get('d', .8), 300, 7000), t, .18, 0)
    elif ty == 'pull': add(fol, sweep(.5, 600, 4500, rev=True), t - .1, .12, 0)
    elif ty == 'knob': add(fol, knob(), t, .14, rng.uniform(-.2, .2))
    elif ty == 'peak': add(fol, glass(hz(88), .35), t, .10, 0)
    elif ty in ('ding', 'lock'): add(fol, glass(hz(86 if ty == 'ding' else 93), .6), t, .12 * v if ty == 'ding' else .14, 0)
# tín hiệu nghe được: tần số bám giá trị tải tại đầu vẽ (cùng mảng với hình)
for e in EV:
    if e['type'] != 'tone': continue
    P = np.array(e['pts']); t0, t1 = P[0, 0], P[-1, 0]
    n0, n1 = int(t0 * SR), min(N, int(t1 * SR)); tt = np.arange(n0, n1) / SR
    f = np.interp(tt, P[:, 0], np.clip(P[:, 1], 80, 600))
    ph = 2 * np.pi * np.cumsum(f) / SR
    env_ = np.clip((tt - t0) / .15, 0, 1) * np.clip((t1 - tt) / .2, 0, 1)
    sig = (np.sin(ph) + .25 * np.sin(2 * ph)) * env_ * .05
    fol[n0:n1, 0] += sig; fol[n0:n1, 1] += sig
zero(STOP, RUN); fol[int(LOCK2[0] * SR):int(LOCK2[1] * SR)] = 0
# QA lần 1: foley chỉ cách lời ≈4 dB ở 15,7 · 21,4 · 26,5 s → hạ thêm 4 dB (cửa sổ cosin ±0,35 s)
for tc in (15.7, 21.4, 26.5):
    i0, i1 = int((tc - .35) * SR), int((tc + .35) * SR); w = .5 * (1 - np.cos(2 * np.pi * (np.arange(i0, i1) - i0) / (i1 - i0)))
    fol[i0:i1] *= (1 - w * (1 - 10 ** (-4 / 20)))[:, None]

# ───────── Nền: hum điện + phòng; = 0 khi STOP ─────────
tt_ = np.arange(N) / SR
hum = np.sin(2 * np.pi * 100 * tt_) * .004 + lp(brown(DUR), 220)[:N] * .008
amb[:, 0] = hum; amb[:, 1] = np.roll(hum, 31)
amb[int(STOP * SR):int(RUN * SR)] = 0
amb[int(LOCK2[0] * SR):int(LOCK2[1] * SR)] *= .35

# ───────── Lời đọc ─────────
v, vsr = sf.read(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.vi.wav'), dtype='float32')
if v.ndim > 1: v = v.mean(1)
if vsr != SR: v = resample_poly(v, SR, vsr).astype('float32')
v = compress(v, .2, 3.0); v = norm(v, .9)
vox[:len(v), 0] = v[:N]; vox[:len(v), 1] = v[:N]
envv = uniform_filter1d(np.abs(vox[:, 0]), int(.12 * SR)); envv = np.clip(envv / (envv.max() * .15 + 1e-9), 0, 1)
envv = uniform_filter1d(envv, int(.25 * SR))
dm = 10 ** (-10 * envv / 20); df = 10 ** (-6 * envv / 20)
rms = lambda x: np.sqrt(np.mean(x[np.abs(x) > 1e-4] ** 2)) if np.any(np.abs(x) > 1e-4) else 1
mus *= .20 / rms(mus[:, 0]) * (rms(vox[:, 0]) * 10 ** (-14 / 20)) / .20          # nhạc ≈ 14 dB dưới lời
mix = vox + mus * dm[:, None] + fol * df[:, None] * .9 + amb
mix[:, 0] = limit(mix[:, 0], .95); mix[:, 1] = limit(mix[:, 1], .95)
mix[int(STOP * SR):int(RUN * SR)] = 0                                            # digital zero thật sự
sf.write(os.path.join(OUT, 'mix.wav'), mix.astype('float32'), SR)
for nm, b in [('music', mus), ('foley', fol), ('voice', vox)]: sf.write(os.path.join(OUT, f'stem_{nm}.wav'), b.astype('float32'), SR)
z = mix[int((STOP + .05) * SR):int((RUN - .05) * SR)]
print(f'mix.wav {DUR}s · im lặng {STOP:.2f}–{RUN:.2f}s max {np.abs(z).max() if len(z) else 0:.2e}')
