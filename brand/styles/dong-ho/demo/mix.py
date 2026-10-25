"""Mix for the Đông Hồ style demo: material foley (paper, wood, stamp; all synthesised) + an original short score
(đàn tranh and flute samples, mõ / wood, small gong, a modelled single-string glide) → mix.wav
Foley recipes adapted from the Lemo-Opuscar ukiyoe demo (MIT). Usage (from the library root):
  LIB=<library> OUT=<folder> .venv/bin/python mix.py       (build.sh does it all)"""
import os, sys, json
import numpy as np, soundfile as sf

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.environ.get('OUT') or HERE      # events.json is read from, and mix.wav written to, OUT (build.sh sets it outside demo/)
LIB = os.environ['LIB']
sys.path.insert(0, LIB)
from core.audio import sampler as S, pluck as P
from core.audio.sfx import SR, t_, env_exp, bp, lp, hp, norm, whoosh, limit, add

E = json.load(open(os.path.join(OUT, 'events.json'))); DUR = E['dur']; EV = E['ev']
N = int(DUR * SR)
rng = np.random.default_rng(23)
S.seed(7)
def nz(d): return rng.standard_normal(int(round(d * SR)))
def sines(fs, d, taus, amps):
    tt = t_(d); return sum(a * np.sin(2 * np.pi * f * tt) * np.exp(-tt / tau) for f, tau, a in zip(fs, taus, amps))

# —— Paper ——
def baren(d=.5, v=1):     # the hand rubbing pad circling on the back of the sheet: band-passed noise, ~9 Hz circular modulation
    tt = t_(d); m = .55 + .45 * np.abs(np.sin(2 * np.pi * 4.6 * tt)); e = np.sin(np.pi * tt / d) ** .7
    return norm(bp(nz(d), 700, 5200) * m * e + lp(nz(d), 500) * e * .3) * v
def slip(v=1):            # a paper slip dropping
    d = .28; tt = t_(d); return norm(hp(nz(d), 1800) * np.sin(np.pi * tt / d) ** 2 * (1 - tt / d * .5)) * v
def stamp(v=1):           # red stamp pressed on paper: dull thud + the fine tack of the paste pulling away
    d = .35; x = sines([88, 180], d, [.07, .03], [1, .4]); x[:int(.012 * SR)] += bp(nz(.012), 200, 1500) * .9
    y = np.zeros(int(.5 * SR)); y[:len(x)] += x; k = int(.22 * SR); c = hp(nz(.08), 3000) * env_exp(.08, .02) * .15; y[k:k + len(c)] += c
    return norm(lp(y, 2500)) * v
def block(v=1):           # a woodblock set down
    d = .2; x = sines([180, 410, 960], d, [.05, .03, .015], [1, .6, .3]); x[:int(.004 * SR)] += nz(.004) * .5; return norm(lp(x, 3000)) * v
def texture(d, v=1):      # looking into the paper: a hush of fibres with sparse crinkles
    tt = t_(d); e = np.minimum(1, np.minimum(tt / .5, (d - tt) / .6)).clip(0, 1)
    bed = bp(nz(d), 900, 4200) * .35 + lp(nz(d), 400) * .25
    cr = hp(nz(d), 4500) * (rng.random(len(tt)) > .9992) * 4
    return norm((bed + lp(cr, 9000) * .5) * e) * v
def slide(d, v=1):        # a long paper slide with small crinkles
    tt = t_(d); e = np.sin(np.pi * np.minimum(tt / d, 1)) ** 1.2
    f = np.interp(tt, [0, d], [1200, 3200]); x = np.zeros_like(tt); blk = 2400; src = nz(d)
    for i in range(0, len(tt), blk): x[i:i + blk] = bp(src[max(0, i - 4800):i + blk], f[i] * .6, f[i] * 1.6)[-len(x[i:i + blk]):]
    return norm(x * e + lp(hp(nz(d), 4000) * (rng.random(len(tt)) > .9985) * 3, 9000) * e * .4) * v
def wash(d, v=1):         # the print lifting off the sheet: a wiping sweep that thins out
    tt = t_(d); f = np.interp(tt, [0, d], [600, 5200]); x = np.zeros_like(tt); blk = 2400; src = nz(d)
    for i in range(0, len(tt), blk): x[i:i + blk] = bp(src[max(0, i - 4800):i + blk], f[i] * .5, f[i] * 1.5)[-len(x[i:i + blk]):]
    e = np.sin(np.pi * np.minimum(tt / d, 1)) ** .8 * (1 - .5 * tt / d)
    return norm(x * e) * v

FOLEY = {'baren': lambda e: baren(e.get('d', .5), e.get('v', 1)), 'slip': lambda e: slip(e.get('v', 1)), 'seal': lambda e: stamp(e.get('v', 1)),
         'block': lambda e: block(e.get('v', 1)), 'whoosh': lambda e: whoosh(e.get('d', 1.2), e.get('v', 1)), 'texture': lambda e: texture(e.get('d', 2), e.get('v', 1)),
         'scroll': lambda e: slide(e.get('d', 1.5), e.get('v', 1)), 'wash': lambda e: wash(e.get('d', 1.5), e.get('v', 1))}
GAIN = {'baren': .30, 'slip': .22, 'seal': .62, 'block': .40, 'whoosh': .26, 'texture': .17, 'scroll': .26, 'wash': .28}

fo = np.zeros((N, 2), dtype=np.float64)
for e in EV:
    if e['type'] in FOLEY: add(fo, FOLEY[e['type']](e), e['t'], GAIN[e['type']] * e.get('v', 1), e.get('pan', 0))
# faint room tone under the printing (paper in a quiet room), absent at the very start and the very end
tone = lp(nz(DUR), 700) * .015; ramp = np.interp(np.arange(N) / SR, [0, 1.0, 4.6, 5.4, 17.5, 19.3, 19.8], [0, 0, 1, .5, .5, 1, 0])
fo[:, 0] += tone[:N] * ramp; fo[:, 1] += np.roll(tone[:N], 700) * ramp

# —— Score: D minor pentatonic (D F G A C); đàn tranh, flute, mõ/wood, small gong, a modelled single-string glide ——
ev = []
def note(t, inst, p, d, v, pan=0): ev.append((t, inst, p, d, v, pan))
# printing: each block lands on a đàn tranh note
for t, p, v in [(1.6, 'D4', .55), (2.6, 'A3', .5), (3.4, 'F4', .5), (4.2, 'G4', .5), (4.9, 'D5', .55)]: note(t, 'dan_tranh', p, 2.4, v, -.15 if v < .55 else .1)
note(5.6, 'gong2', 'small', None, .5)
# pulse under the push: mõ and a quiet wood tick on the off-beats
for k in range(0, 13):
    t = 6.0 + k * 1.0
    if t < 13.0: note(t, 'log_drum', 'lo', None, .26 if k % 4 == 0 else .16, -.1); note(t + .5, 'woodblock', 'a', None, .10, .1)
for t, p in [(6.0, 'D3'), (8.0, 'A3'), (10.0, 'D3'), (12.0, 'F3')]: note(t, 'dan_tranh', p, 2.4, .36, -.2)
# flute, two breath phrases
for t, p, d, v in [(6.0, 'G4', .22, .33), (6.15, 'A4', 1.8, .5), (8.2, 'C5', 1.2, .48), (9.3, 'A4', 2.2, .45),
                   (10.1, 'D5', 1.4, .5), (11.4, 'C5', .9, .46), (12.2, 'A4', 1.5, .42)]: note(t, 'flute', p, d, v, .25)
# crash-zoom: gong and a rising tremolo
note(13.0, 'gong2', 'big', None, .55)
note(12.75, 'frame_drum', 'small', None, .42, -.1); note(13.0, 'frame_drum', 'large', None, .5, .1)
for t, p, d in [(13.0, 'D3', 1.0), (13.35, 'A3', 1.0), (13.7, 'D4', 1.2)]: note(t, 'dan_tranh_trem', p, d, .42, 0)
# the look into the paper: almost nothing, two high notes
note(14.9, 'dan_tranh', 'A5', 2.6, .34, .3); note(15.9, 'dan_tranh', 'D5', 2.6, .3, -.3)
# pull-back: flute rises, mõ gathers pace
for t, p, d, v in [(16.4, 'A4', 1.1, .44), (17.2, 'D5', 1.8, .5)]: note(t, 'flute', p, d, v, .2)
for t in [16.4, 16.9, 17.3, 17.6, 17.8]: note(t, 'log_drum', 'hi', None, .22, 0)
for t, v in [(16.4, .30), (17.0, .26), (17.5, .30)]: note(t, 'frame_drum', 'hand', None, v, .1)
score = S.render(ev, dur=DUR, master=False)
score = S.room(score, size=.35, mix=.13)
if score.shape[0] < N: score = np.vstack([score, np.zeros((N - score.shape[0], 2))])
score = score[:N].astype(np.float64)
# the wash: a modelled single string sliding down (a đàn-bầu-like glide; an approximation, not a recording)
glide = P.pluck('guqin', 'G4', 2.0, .7, bend=[(0, 0), (.5, 0), (1.5, -7)], vib=(5.2, .22, .6))
g = np.zeros((N, 2)); add(g, glide.astype(np.float64), 17.9, .55, .0)
# the end: one low note rings under the big stamp, then silence
add(g, S.note('dan_tranh', 'D3', 1.2, vel=.6).astype(np.float64), 19.5, .6, 0)
score = score + g
# cut the score before the final silence
cutoff = np.interp(np.arange(N) / SR, [0, 19.9, 20.5, DUR], [1, 1, 0, 0]); score *= cutoff[:, None]

mix = fo + score * .85
for c in range(2): mix[:, c] = limit(mix[:, c], .85)
out = os.path.join(OUT, 'mix.wav'); sf.write(out, mix.astype(np.float32), SR)
print('mix.wav', f'{DUR:.1f}s', 'peak', float(np.abs(mix).max()))
