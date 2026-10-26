"""ds04 mix: TTS voice-over (unchanged, at 0.00 s) + foley (synthesised) + a short original score (CC0 samples) -> mix.wav
Foley recipes adapted from the Đông Hồ style demo (itself adapted from the Lemo-Opuscar ukiyoe demo, MIT).
Usage: LIB=~/lemo-opuscar OUT=<folder> $LIB/.venv/bin/python mix.py     (build.sh does it all; events.json comes from events.mjs)
Levels: music ~8 dB under the voice while it speaks (ducked from the real voice envelope), foley ~4 dB under; mux.sh then normalises to -14 LUFS."""
import os, sys, json
import numpy as np, soundfile as sf

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.environ.get('OUT') or HERE
LIB = os.environ['LIB']
sys.path.insert(0, LIB)
from core.audio import sampler as S, pluck as P
from core.audio.sfx import SR, t_, env_exp, bp, lp, hp, norm, whoosh, limit, add

E = json.load(open(os.path.join(OUT, 'events.json'))); DUR = E['dur']; EV = E['ev']
N = int(DUR * SR)
rng = np.random.default_rng(23); S.seed(7)
def nz(d): return rng.standard_normal(int(round(d * SR)))
def sines(fs, d, taus, amps):
    tt = t_(d); return sum(a * np.sin(2 * np.pi * f * tt) * np.exp(-tt / tau) for f, tau, a in zip(fs, taus, amps))

def W(t): return float(t)   # ds04: the voice-over is final, no warp

# ---------------- foley ----------------
def baren(d=.5, v=1):
    tt = t_(d); m = .55 + .45 * np.abs(np.sin(2 * np.pi * 4.6 * tt)); e = np.sin(np.pi * tt / d) ** .7
    return norm(bp(nz(d), 700, 5200) * m * e + lp(nz(d), 500) * e * .3) * v
def slip(v=1):
    d = .28; tt = t_(d); return norm(hp(nz(d), 1800) * np.sin(np.pi * tt / d) ** 2 * (1 - tt / d * .5)) * v
def stamp(v=1):
    d = .35; x = sines([88, 180], d, [.07, .03], [1, .4]); x[:int(.012 * SR)] += bp(nz(.012), 200, 1500) * .9
    y = np.zeros(int(.5 * SR)); y[:len(x)] += x; k = int(.22 * SR); c = hp(nz(.08), 3000) * env_exp(.08, .02) * .15; y[k:k + len(c)] += c
    return norm(lp(y, 2500)) * v
def block(v=1):
    d = .2; x = sines([180, 410, 960], d, [.05, .03, .015], [1, .6, .3]); x[:int(.004 * SR)] += nz(.004) * .5; return norm(lp(x, 3000)) * v
def tach(v=1):      # a short wooden tick (a diagram part is printed)
    d = .12; x = sines([880, 1760, 2650], d, [.025, .015, .008], [1, .5, .25]); x[:int(.002 * SR)] += nz(.002) * .4; return norm(x) * v
def paper(v=1):     # a sheet shifting
    d = .22; tt = t_(d); return norm(bp(nz(d), 1500, 7000) * np.sin(np.pi * tt / d) ** 1.5 * (.6 + .4 * rng.random(len(tt)))) * v
def clink(v=1):     # cold metal, once
    d = .5; return norm(sines([1750, 2980, 4300], d, [.12, .07, .04], [1, .6, .3])) * v
def rip(d=.5, v=1): # paper torn apart
    tt = t_(d); bursts = (rng.random(len(tt)) > .9965) * 1.0; env = np.convolve(bursts, np.exp(-np.arange(900) / 160.), 'same')
    return norm(hp(nz(d), 2500) * (env + .15) * np.sin(np.pi * tt / d)) * v
def crowd(d=7, v=1): # a market murmur that swells
    tt = t_(d); m = .6 + .4 * np.sin(2 * np.pi * .7 * tt + 1) * np.sin(2 * np.pi * 1.9 * tt); e = np.minimum(1, tt / 3.0) * np.minimum(1, (d - tt) / .8)
    return norm(bp(nz(d), 220, 1500) * m * e + bp(nz(d), 900, 2800) * m * e * .3) * v
def steps(d=1.1, v=1): # five pairs of bare feet running, hollow wood
    out = np.zeros(int(d * SR))
    for k in range(5):
        for j in range(int(d * 7)):
            s = int((j / 7 + k * .018 + rng.random() * .02) * SR)
            if s < len(out) - 9000: b = block(.35 + .3 * rng.random()); out[s:s + len(b)] += b[:len(out) - s] * (.7 + .3 * rng.random())
    return norm(out) * v
def tick(d=1.4, v=1):  # clock ticks that speed up
    out = np.zeros(int(d * SR)); t = 0.0; gap = .24
    while t < d - .05: s = int(t * SR); b = tach(.8); out[s:s + len(b)] += b[:len(out) - s]; t += gap; gap = max(.06, gap * .88)
    return norm(out) * v
def fall(v=1):         # papers dropped and a short whoosh
    d = .5; x = whoosh(d, .5); y = np.zeros(int(d * SR)); y[:len(x)] += x
    for k in range(4): s = int((.1 + k * .07) * SR); p = paper(.6); y[s:s + len(p)] += p[:len(y) - s]
    return norm(y) * v
def flip(d=.9, v=1):   # the sheet turned over: rubbing + a slide + a soft thud when it lands
    tt = t_(d); e = np.sin(np.pi * np.minimum(tt / d, 1)) ** 1.2; f = np.interp(tt, [0, d], [900, 3400]); x = np.zeros_like(tt); blk = 2400; src = nz(d)
    for i in range(0, len(tt), blk): x[i:i + blk] = bp(src[max(0, i - 4800):i + blk], f[i] * .6, f[i] * 1.6)[-len(x[i:i + blk]):]
    y = norm(x * e) * .8; k = int((d - .08) * SR); b = block(.6); y[k:k + len(b)] += b[:len(y) - k]; return norm(y) * v
def slide(d, v=1):
    tt = t_(d); e = np.sin(np.pi * np.minimum(tt / d, 1)) ** 1.2; f = np.interp(tt, [0, d], [1200, 3200]); x = np.zeros_like(tt); blk = 2400; src = nz(d)
    for i in range(0, len(tt), blk): x[i:i + blk] = bp(src[max(0, i - 4800):i + blk], f[i] * .6, f[i] * 1.6)[-len(x[i:i + blk]):]
    return norm(x * e + lp(hp(nz(d), 4000) * (rng.random(len(tt)) > .9985) * 3, 9000) * e * .4) * v
def wash(d, v=1):
    tt = t_(d); f = np.interp(tt, [0, d], [600, 5200]); x = np.zeros_like(tt); blk = 2400; src = nz(d)
    for i in range(0, len(tt), blk): x[i:i + blk] = bp(src[max(0, i - 4800):i + blk], f[i] * .5, f[i] * 1.5)[-len(x[i:i + blk]):]
    e = np.sin(np.pi * np.minimum(tt / d, 1)) ** .8 * (1 - .5 * tt / d); return norm(x * e) * v

def fan(d=2.6, v=1): # hand fans swished at different rhythms
    tt = t_(d); m = (.5 + .5 * np.sin(2 * np.pi * 2.3 * tt)) * (.6 + .4 * np.sin(2 * np.pi * 3.1 * tt + 1)); e = np.minimum(1, tt / .4) * np.minimum(1, (d - tt) / .5)
    return norm(bp(nz(d), 500, 2600) * m * e) * v
def wind(d=5, v=1):  # wind in the bamboo + far hens (a few soft chirps)
    tt = t_(d); m = .6 + .4 * np.sin(2 * np.pi * .4 * tt); e = np.minimum(1, tt / 1.0) * np.minimum(1, (d - tt) / 1.0)
    return norm(bp(nz(d), 300, 2200) * m * e) * v
def thud(v=1):       # a dull wooden thump
    d = .3; x = sines([95, 190], d, [.08, .04], [1, .5]); x[:int(.01 * SR)] += bp(nz(.01), 150, 900) * .8; return norm(lp(x, 1800)) * v
def dull(v=1):       # a hollow wooden knock
    d = .22; x = sines([150, 330], d, [.04, .02], [1, .5]); x[:int(.004 * SR)] += nz(.004) * .4; return norm(lp(x, 2200)) * v
def pulse(v=1):      # a soft heartbeat tick
    d = .16; x = sines([300, 600], d, [.03, .015], [1, .4]); return norm(lp(x, 2500)) * v
def hammer(v=1):     # a far hammer on an anvil, muffled
    d = .6; x = sines([1250, 2100, 3300], d, [.1, .06, .03], [1, .5, .25]); x[:int(.003 * SR)] += nz(.003) * .5; return norm(lp(x, 2200)) * v
def pen(d=.9, v=1):   # a brush scratching paper: two short strokes
    tt = t_(d); e = np.where(((tt > .05) & (tt < .38)) | ((tt > .5) & (tt < .8)), 1.0, 0.0) * np.sin(np.pi * np.clip((tt % .45) / .33, 0, 1)) ** .8
    return norm(bp(nz(d), 1800, 6500) * e * (.6 + .4 * rng.random(len(tt)))) * v
def anvil(v=1):       # hammer on iron: a bright ring + a click
    d = .55; x = sines([1450, 2480, 3900], d, [.14, .09, .05], [1, .6, .35]); x[:int(.003 * SR)] += bp(nz(.003), 1500, 6000) * .9
    y = lp(sines([180], d, [.05], [.5]), 900); x[:len(y)] += y; return norm(x) * v
def fire(d=5, v=1):    # a forge fire murmuring, a few pops
    tt = t_(d); e = np.minimum(1, tt / .5) * np.minimum(1, (d - tt) / .6); pops = (rng.random(len(tt)) > .9992) * 1.0
    pp = np.convolve(pops, np.exp(-np.arange(400) / 60.), 'same')
    return norm(lp(nz(d), 900) * e * (.7 + .3 * np.sin(2 * np.pi * 1.3 * tt)) + hp(nz(d), 2500) * pp * e * .6) * v
def field(d=1.6, v=1): # wind over rice
    tt = t_(d); e = np.minimum(1, tt / .5) * np.minimum(1, (d - tt) / .5)
    return norm(bp(nz(d), 700, 3800) * e * (.6 + .4 * np.sin(2 * np.pi * .9 * tt))) * v
def water(d=2.2, v=1): # lapping water at the landing
    tt = t_(d); e = np.minimum(1, tt / .4) * np.minimum(1, (d - tt) / .6); m = .55 + .45 * np.sin(2 * np.pi * 2.6 * tt + 2 * np.sin(2 * np.pi * .7 * tt))
    return norm(bp(nz(d), 180, 1100) * e * m) * v
def lock(v=1):         # a dry wooden "cạch"
    d = .25; x = sines([420, 980, 1900], d, [.04, .02, .01], [1, .6, .3]); x[:int(.003 * SR)] += bp(nz(.003), 800, 4000); return norm(lp(x, 3500)) * v
def rain(d=3, v=1):   # steady rain: a soft hiss with fine drops
    tt = t_(d); e = np.minimum(1, tt / .6) * np.minimum(1, (d - tt) / .6); drops = (rng.random(len(tt)) > .9985) * 1.0
    dd = np.convolve(drops, np.exp(-np.arange(300) / 40.), 'same')
    return norm(bp(nz(d), 2500, 9000) * e * .6 + hp(nz(d), 4000) * dd * e * .8 + lp(nz(d), 1200) * e * .15) * v
def drip(v=1):        # one drop into a puddle
    d = .3; tt = t_(d); f = 900 + 700 * np.exp(-tt / .03); x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt / .05)
    return norm(lp(x, 3000)) * v
def wet(v=1):         # a wet paper falling flat
    d = .25; tt = t_(d); return norm(lp(nz(d), 1500) * np.exp(-tt / .06) + bp(nz(d), 300, 900) * np.exp(-tt / .1) * .5) * v
def thunder(v=1):     # far thunder, a low rumble
    d = 2.2; tt = t_(d); e = np.minimum(1, tt / .15) * np.exp(-tt / .9); m = .6 + .4 * np.sin(2 * np.pi * 7 * tt)
    return norm(lp(nz(d), 220) * e * m + lp(nz(d), 90) * e * .8) * v
def cricket(d=2.6, v=1):  # a few synthesised chirps, sparse
    out = np.zeros(int(d * SR)); t = .2
    while t < d - .3:
        for j in range(3):
            s0 = int((t + j * .07) * SR); tt = t_(.05); c = np.sin(2 * np.pi * 4300 * tt) * np.sin(np.pi * tt / .05) ** 2
            if s0 + len(c) < len(out): out[s0:s0 + len(c)] += c * .6
        t += .55 + rng.random() * .5
    return norm(out) * v
FOLEY = {'baren': lambda e: baren(e.get('d', .5), e.get('v', 1)), 'slip': lambda e: slip(e.get('v', 1)), 'seal': lambda e: stamp(e.get('v', 1)),
         'block': lambda e: block(e.get('v', 1)), 'tach': lambda e: tach(e.get('v', 1)), 'paper': lambda e: paper(e.get('v', 1)), 'clink': lambda e: clink(e.get('v', 1)),
         'rip': lambda e: rip(e.get('d', .5), e.get('v', 1)), 'crowd': lambda e: crowd(e.get('d', 7), e.get('v', 1)), 'steps': lambda e: steps(e.get('d', 1.1), e.get('v', 1)),
         'tick': lambda e: tick(e.get('d', 1.4), e.get('v', 1)), 'fall': lambda e: fall(e.get('v', 1)), 'flip': lambda e: flip(e.get('d', .9), e.get('v', 1)),
         'scroll': lambda e: slide(e.get('d', 1.5), e.get('v', 1)), 'wash': lambda e: wash(e.get('d', 1.5), e.get('v', 1)),
         'fan': lambda e: fan(e.get('d', 2.6), e.get('v', 1)), 'wind': lambda e: wind(e.get('d', 5), e.get('v', 1)), 'thud': lambda e: thud(e.get('v', 1)), 'dull': lambda e: dull(e.get('v', 1)),
         'pulse': lambda e: pulse(e.get('v', 1)), 'hammer': lambda e: hammer(e.get('v', 1)),
         'pen': lambda e: pen(e.get('d', .9), e.get('v', 1)), 'anvil': lambda e: anvil(e.get('v', 1)), 'fire': lambda e: fire(e.get('d', 5), e.get('v', 1)),
         'field': lambda e: field(e.get('d', 1.6), e.get('v', 1)), 'water': lambda e: water(e.get('d', 2.2), e.get('v', 1)), 'lock': lambda e: lock(e.get('v', 1)),
         'rain': lambda e: rain(e.get('d', 3), e.get('v', 1)), 'drip': lambda e: drip(e.get('v', 1)), 'wet': lambda e: wet(e.get('v', 1)), 'thunder': lambda e: thunder(e.get('v', 1)), 'cricket': lambda e: cricket(e.get('d', 2.6), e.get('v', 1))}
GAIN = {'baren': .30, 'slip': .22, 'seal': .62, 'block': .40, 'tach': .30, 'paper': .20, 'clink': .22, 'rip': .24, 'crowd': .20, 'steps': .26, 'tick': .26, 'fall': .26, 'flip': .30, 'scroll': .26, 'wash': .28, 'fan': .16, 'wind': .12, 'thud': .45, 'dull': .38, 'pulse': .28, 'hammer': .20, 'pen': .26, 'anvil': .34, 'fire': .14, 'field': .12, 'water': .12, 'lock': .40, 'rain': .22, 'drip': .35, 'wet': .30, 'thunder': .5, 'cricket': .12}
fo = np.zeros((N, 2), dtype=np.float64)
mo_times = []
for e in EV:
    if e['type'] == 'mo': mo_times.append((e['t'], e.get('v', 1))); continue
    if e['type'] == 'sighcue': continue   # the sigh is a flute note in the score
    add(fo, FOLEY[e['type']](e), e['t'], GAIN[e['type']] * e.get('v', 1), e.get('pan', 0))
# room tone: paper in a quiet room; absent at the very start, and gone for the silent tail
tone = lp(nz(DUR), 700) * .014
ramp = np.interp(np.arange(N) / SR, [0, .3, 78.56, 79.36, 81.16, 82.38, DUR], [0, 1, 1, .6, .2, 0, 0])
fo[:, 0] += tone[:N] * ramp; fo[:, 1] += np.roll(tone[:N], 700) * ramp

# ---------------- score: D minor pentatonic (D F G A C); the mõ (log_drum) is used ONCE, at the turn of the sheet ----------------
ev = []
def note(t, inst, p, d, v, pan=0): ev.append((W(t), inst, p, d, v, pan))
for t, v in mo_times: ev.append((t, 'log_drum', 'lo', None, .55 * v, 0)); ev.append((t + .01, 'woodblock', 'a', None, .22 * v, .1))
# B1: silence for 0.15 s, then one plucked note
note(.15, 'dan_tranh', 'D4', 2.4, .5, -.15); note(1.5, 'dan_tranh', 'A3', 1.6, .2, .1)
# B2: slow zither ostinato under the narration
for i, (t, p) in enumerate([(3.5, 'A3'), (5.0, 'D4'), (6.5, 'F4'), (8.0, 'A3'), (9.5, 'D4')]): note(t, 'dan_tranh', p, 2.2, .26, -.2 + .1 * i)
# B3 (ordinary day, warm): flute + sparse woodblock
for t, p, d, v in [(11.6, 'A4', 1.4, .30), (13.3, 'C5', 1.2, .28)]: note(t, 'flute', p, d, v, .25)
for t in [12.0, 12.9, 13.7]: note(t, 'woodblock', 'a', None, .11, .1)
# B4 (lean season): the zither gets tighter; a woodblock for every step the box rises
for t, p in [(14.55, 'D3'), (15.9, 'A3'), (17.2, 'D3'), (18.5, 'F3')]: note(t, 'dan_tranh_trem', p, 1.7, .26, 0)
for t in [15.45, 16.65, 17.4]: note(t, 'woodblock', 'a', None, .14, .1)
# B5 (market day, rain): low, a bit tense; one low note rings when the old woman turns away
for t, p in [(19.9, 'D3'), (21.4, 'A3'), (22.9, 'D3')]: note(t, 'dan_tranh_trem', p, 1.8, .26, 0)
for i, t in enumerate([22.0, 22.25, 22.5, 22.7]): note(t, 'woodblock', 'a', None, .10 + .01 * i, .1)
note(25.2, 'dan_tranh', 'D3', 2.4, .36, -.1)
# B6 (the village adapts): gentler melody
for t, p in [(26.1, 'D4'), (27.4, 'F4'), (28.6, 'G4'), (30.0, 'A4'), (31.4, 'C5'), (33.0, 'A3'), (34.5, 'D4')]: note(t, 'dan_tranh', p, 1.6, .26, -.1)
# the turn: the mõ, a pause, then a serious low note ("explaining plainly")
note(36.40, 'dan_tranh', 'D3', 2.6, .42, -.1); note(37.9, 'gong2', 'small', None, .22, 0)
# B8 (queue backlog grows): a steady low pulse that sinks a little
for i in range(8): note(41.26 + i * .7, 'dan_tranh', 'D3' if i % 3 else 'A3', .9, .16 - .004 * i, 0)
# B9 (bounded): a woodblock for each part, a chosen note at the cross
for t in [48.26, 48.76]: note(t, 'woodblock', 'a', None, .13, .1)
note(51.36, 'dan_tranh', 'F4', 1.4, .28, 0)
# B10 (backpressure): one note when the sign hangs, one ringing at the cross
note(53.36, 'dan_tranh', 'A3', 1.6, .24, 0); note(57.46, 'dan_tranh', 'D3', 1.8, .28, 0)
# B11: the notes rise as consumers join, a thinner echo at the store
for t, p in [(58.76, 'D4'), (59.96, 'F4'), (61.36, 'G4'), (61.86, 'A4')]: note(t, 'dan_tranh', p, 1.3, .24, .1)
note(64.46, 'flute', 'A4', 1.6, .22, .25)
# B12: sparse, one note slightly off (a G); the music rests from 71.6 to prepare the turn
note(66.26, 'dan_tranh', 'D3', 2.0, .22, 0); note(68.96, 'dan_tranh', 'A3', 2.0, .20, 0); note(70.26, 'dan_tranh', 'G3', 1.0, .18, 0)
# B13: warm again, fuller melody, a long flute
for t, p in [(72.46, 'D3'), (73.66, 'A3'), (74.86, 'F3')]: note(t, 'dan_tranh', p, 2.4, .34, -.2)
for t, p, d, v in [(72.51, 'A4', 1.4, .40), (74.36, 'C5', 1.7, .42)]: note(t, 'flute', p, d, v, .25)
# B14: the flute hangs on an unresolved note (G), the lamps flicker
note(76.36, 'flute', 'G4', 3.0, .40, .2); note(76.66, 'dan_tranh', 'A3', 2.4, .26, -.2)
# tail: one low zither note under the seal, then silence
note(79.71, 'dan_tranh', 'D3', 2.8, .5, 0)
score = S.render(ev, dur=DUR, master=False); score = S.room(score, size=.35, mix=.13)
if score.shape[0] < N: score = np.vstack([score, np.zeros((N - score.shape[0], 2))])
score = score[:N].astype(np.float64)
# silences asked for by the storyboard: the music stops at the end of B12 (71.6-72.0) and fades out in the tail (silence 82.22-82.70)
gate = np.ones(N); tt = np.arange(N) / SR
for a, b in [(71.76, 72.21)]:
    gate *= np.interp(tt, [a - .1, a, b, b + .1], [1, 0, 0, 1])
gate *= np.interp(tt, [DUR - 3.4, DUR - 0.48], [1, 0])
score *= gate[:, None]

# ---------------- the voice, and ducking from its real envelope ----------------
vo, sr = sf.read(os.path.join(HERE, '..', 'assets', 'audio', 'vo.vi', 'vo.vi.wav'))
assert sr == SR, sr
if vo.ndim > 1: vo = vo.mean(1)
VO = np.zeros(N); VO[:min(N, len(vo))] = vo[:N]
w = int(.05 * SR); rms = np.sqrt(np.convolve(VO ** 2, np.ones(w) / w, 'same'))
voiced = (rms > 0.01).astype(float)
duck = 1 - (1 - 10 ** (-8 / 20)) * np.convolve(voiced, np.hanning(int(.25 * SR)) / np.hanning(int(.25 * SR)).sum(), 'same')
fo_duck = 1 - (1 - 10 ** (-3 / 20)) * np.convolve(voiced, np.hanning(int(.2 * SR)) / np.hanning(int(.2 * SR)).sum(), 'same')
mix = np.stack([VO, VO], 1) * 1.0 + score * .62 * duck[:, None] + fo * fo_duck[:, None]
for c in range(2): mix[:, c] = limit(mix[:, c], .9)
out = os.path.join(OUT, 'mix.wav'); sf.write(out, mix.astype(np.float32), SR)
print('mix.wav', f'{DUR:.1f}s', 'peak', float(np.abs(mix).max()), 'score peak', float(np.abs(score).max()))
