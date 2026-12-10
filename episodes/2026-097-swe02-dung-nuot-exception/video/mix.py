"""mix.py — SWE-02 telestrator: nhạc nhóm 120 BPM (khởi động lại ở đầu mỗi đoạn chiếu, dừng khi đóng băng) + foley theo events + lời Hải Đăng.
Chạy: "$LIB/.venv/bin/python" video/mix.py  (sau tools/prepare.py). Mẫu: MuldjordKit (CC BY 4.0), VSCO 2 CE / FreePats / VCSL (CC0).
"""
import json, os, sys
import numpy as np, soundfile as sf
LIB = os.environ.get('LIB', os.path.expanduser('~/lemo-opuscar')); sys.path.insert(0, LIB)
from core.audio import sampler as S
from core.audio.sfx import SR, t_, env_exp, bp, lp, hp, noise, add

D = os.path.dirname(os.path.abspath(__file__)); EP = os.path.dirname(D)
OUT = os.environ.get('OUT', os.path.join(D, 'out')); os.makedirs(OUT, exist_ok=True)
TL = json.load(open(os.path.join(D, 'timeline.json'))); DUR = TL['duration']
vo, vsr = sf.read(os.path.join(EP, 'assets/audio/vo.vi/vo.vi.wav'), dtype='float32')
if vo.ndim > 1: vo = vo.mean(axis=1)
assert vsr == SR, (vsr, SR)
N = int(round(DUR * SR)); BEAT = .5
S.seed(2026097); rng = np.random.default_rng(97)
mus = np.zeros((N, 2)); fol = np.zeros((N, 2))
EV = TL['events']; K = TL['K']


def hit(inst, var, t, v, pan=0., g=1.):
    if 0 <= t < DUR: add(mus, S.hit(inst, var, v), t, g, pan)
def note(inst, m, t, d, v, pan=0., g=1.):
    if 0 <= t < DUR: add(mus, S.note(inst, m, d, v), t, g, pan)
def fx(x, t, g=1., pan=0.):
    if 0 <= t < DUR: add(fol, x, t, g, pan)

BASS = ['A1', 'A1', 'C2', 'A1', 'E2', 'D2', 'C2', 'E1']
for t0, t1 in TL['plays']:
    n = 0; t = t0
    while t < t1 - .05:
        hit('drum_kit', 'hi_hat_closed', t, .35 + .1 * (n % 2 == 0), .2, .8)
        if n % 2 == 0:
            beat = n // 2
            if beat % 2 == 0: hit('drum_kit', 'kick_drum_left', t, .6, 0, 1.0)
            else: hit('drum_kit', 'snare_1', t, .45, -.1, .8)
            note('electric_bass', BASS[beat % 8], t, .45, .6, 0, .9)
        t += BEAT / 2; n += 1

def shutter(t):
    fx(bp(noise(.06) * env_exp(.06, .012), 1800, 7000), t, .5); fx(bp(noise(.03) * env_exp(.03, .006), 3000, 9000), t + .07, .35)
for f in TL['freezes']:
    t = f['t']
    note('trumpet_stac', 'A4', t, .3, .8, .1, 1.0); note('trumpet_stac', 'E5', t, .3, .7, -.1, .8)
    hit('timpani', 'drum1', t, .8, 0, 1.0); hit('bass_drum', None, t, .7, 0, .8); shutter(t)
    for k in range(1, 3):
        if t + k * BEAT < f['t1']: hit('drum_kit', 'hi_hat_closed', t + k * BEAT, .25, .2, .6)

def squeak(t, d=.28, f0=3000):
    tt = t_(d); w = bp(noise(d), f0 * .8, f0 * 1.6) * (1 + .5 * np.sin(2 * np.pi * 38 * tt)) * np.minimum(1, tt / .02) * np.minimum(1, (d - tt) / .06)
    fx(w, t, .55)
def tick(t, g=.5): fx(bp(noise(.04) * env_exp(.04, .008), 1500, 5000), t, g)
def pop(t, g=.5):
    tt = t_(.1); fx(np.sin(2 * np.pi * (240 + 500 * np.exp(-tt * 40)) * tt) * env_exp(.1, .03), t, g)
def whoosh(t, d=.4, g=.5):
    tt = t_(d); x = lp(noise(d), 4500) * np.sin(np.pi * tt / d) ** 2; fx(bp(x, 600, 3500), t, g)
def whine(t, d, g=.35):
    tt = t_(d); f = 700 + 2400 * np.sin(np.pi * tt / d); ph = np.cumsum(f) / SR
    x = (np.sin(2 * np.pi * ph) + .3 * noise(d)) * np.minimum(1, tt / .03) * np.minimum(1, (d - tt) / .08); fx(lp(x, 5000), t, g)
def thump(t, g=.7):
    tt = t_(.4); fx(np.sin(2 * np.pi * (55 + 90 * np.exp(-tt * 18)) * tt) * env_exp(.4, .12), t, g)
def sparkle(t, g=.4, base=1319.5):
    for i, f in enumerate([base, base * 1.25, base * 1.5]):
        tt = t_(.5); fx(np.sin(2 * np.pi * f * tt) * env_exp(.5, .14), t + i * .06, g * .5)
for e in EV:
    t, k = e['t'], e['k']
    if k in ('ring', 'label'): squeak(t); pop(t + .3, .3)
    elif k == 'red': whoosh(t, .4, .3); squeak(t + .05, .3, 2200)
    elif k == 'rewind': whine(t, e['d']); whoosh(t, e['d'], .25)
    elif k == 'wipe': whoosh(t, .45, .6)
    elif k in ('error', 'bolt'):
        tt = t_(.45); fx((np.sin(2 * np.pi * 311 * tt) + np.sin(2 * np.pi * 329 * tt)) * env_exp(.45, .12), t, .22); thump(t, .4)
    elif k == 'freeze_soft': shutter(t)
    elif k == 'path': whoosh(t, .5, .3)
    elif k == 'type':
        for i in range(8): tick(t + i * .05, .25)
    elif k == 'goal':
        for m in ['A3', 'C#4', 'E4']: note('trumpet_stac', m, t, .5, .85, 0, .9)
        hit('crash', None, t, .7, 0, .6); note('glockenspiel', 'A6', t + .05, .6, .7, .2, .8); whoosh(t, .4, .4)
    elif k == 'tick': tick(t, .55)
    elif k == 'circle': squeak(t, .35); pop(t + .35, .4)
    elif k == 'fold': whoosh(t, .5, .4)
    elif k == 'file': sparkle(t)
    elif k == 'flatten': whoosh(t, e['d'] + .3, .6); hit('timpani', 'drum2', t + e['d'] - .1, .8, 0, 1.0)
    elif k == 'stamp': thump(t, .9); hit('timpani', 'drum1', t, .9, 0, 1.0); hit('crash', None, t, .5, 0, .5)
note('glockenspiel', 'E6', TL['wipes'][2] + .1, 1.2, .6, 0, .8)
note('vibraphone_bowed', 'A3', K['FLAT1'], 2.5, .4, 0, .5); note('vibraphone_bowed', 'E4', K['FLAT1'], 2.5, .35, 0, .5)

for a, b in TL['silences']:
    i0, i1 = int(a * SR), int(b * SR); mus[i0:i1] = 0; fol[i0:i1] = 0
mus *= .20; fol *= .30
w = 720; act = np.pad(np.abs(vo), (0, (-len(vo)) % w)).reshape(-1, w).mean(1)
gain = np.where(act > .018, .30, 1.0); gain = np.convolve(gain, np.ones(5) / 5, 'same')
duck = np.ones(N); n = min(len(vo), N); duck[:n] = np.interp(np.arange(n), np.arange(len(gain)) * w, gain)
mix = (mus + fol) * duck[:, None]
mix[:n, 0] += vo[:n] * .89; mix[:n, 1] += vo[:n] * .89
pk = np.abs(mix).max(); print('peak', round(float(pk), 3))
if pk > .97: mix *= .97 / pk
sf.write(os.path.join(OUT, 'mix.wav'), mix.astype(np.float32), SR, subtype='PCM_24')
print('mix ok', round(DUR, 2))
