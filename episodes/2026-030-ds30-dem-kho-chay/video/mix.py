"""ds30 mix: TTS voice-over (unchanged, at 0.00 s) + foley (synthesised) + a short original score (CC0 samples) -> mix.wav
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

def W(t): return float(t)   # ds30: all times are already on the final timeline (story.js)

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
def creak(v=1):       # bamboo creaking under load: a slow squeaky band sweep
    d = .55; tt = t_(d); f = np.interp(tt, [0, d], [520, 880]) * (1 + .08 * np.sin(2 * np.pi * 9 * tt)); x = np.zeros_like(tt); blk = 2400; src = nz(d)
    for i in range(0, len(tt), blk): x[i:i + blk] = bp(src[max(0, i - 4800):i + blk], f[i] * .85, f[i] * 1.2)[-len(x[i:i + blk]):]
    return norm(x * np.sin(np.pi * tt / d) ** .8 * (.6 + .4 * np.abs(np.sin(2 * np.pi * 13 * tt)))) * v
def snap(v=1):        # dry bamboo cracking (not the mo): a sharp burst and a short dull body
    d = .3; x = hp(nz(d), 1500) * env_exp(d, .018) * .9 + sines([210, 430], d, [.04, .02], [1, .5]); return norm(lp(x, 4500)) * v
def rice(v=1):        # grains falling on wood: tiny bright ticks
    d = .5; out = np.zeros(int(d * SR))
    for j in range(14):
        s0 = int((rng.random() * .38) * SR); c = hp(nz(.02), 4000) * env_exp(.02, .005); out[s0:s0 + len(c)] += c * (.4 + .6 * rng.random())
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
         'rain': lambda e: rain(e.get('d', 3), e.get('v', 1)), 'drip': lambda e: drip(e.get('v', 1)), 'wet': lambda e: wet(e.get('v', 1)), 'thunder': lambda e: thunder(e.get('v', 1)), 'cricket': lambda e: cricket(e.get('d', 2.6), e.get('v', 1)), 'creak': lambda e: creak(e.get('v', 1)), 'snap': lambda e: snap(e.get('v', 1)), 'rice': lambda e: rice(e.get('v', 1))}
GAIN = {'baren': .30, 'slip': .22, 'seal': .62, 'block': .40, 'tach': .30, 'paper': .20, 'clink': .22, 'rip': .24, 'crowd': .20, 'steps': .26, 'tick': .26, 'fall': .26, 'flip': .30, 'scroll': .26, 'wash': .28, 'fan': .16, 'wind': .12, 'thud': .45, 'dull': .38, 'pulse': .28, 'hammer': .20, 'pen': .26, 'anvil': .34, 'fire': .14, 'field': .12, 'water': .12, 'lock': .40, 'rain': .22, 'drip': .35, 'wet': .30, 'thunder': .5, 'cricket': .12, 'creak': .30, 'snap': .5, 'rice': .30}
fo = np.zeros((N, 2), dtype=np.float64)
mo_times = []
for e in EV:
    if e['type'] == 'mo': mo_times.append((e['t'], e.get('v', 1))); continue
    if e['type'] == 'sighcue': continue   # the sigh is a flute note in the score
    add(fo, FOLEY[e['type']](e), e['t'], GAIN[e['type']] * e.get('v', 1), e.get('pan', 0))
# room tone: absent at the very start, nearly gone from 81.84 s (the quiet before the outro), fully silent from 82.40 s
tone = lp(nz(DUR), 700) * .014
ramp = np.interp(np.arange(N) / SR, [0, .3, 81.80, 82.40, 84.72, 85.5, DUR], [0, 1, 1, .15, .15, 0, 0])
fo[:, 0] += tone[:N] * ramp; fo[:, 1] += np.roll(tone[:N], 700) * ramp

# ---------------- score: D minor pentatonic (D F G A C); the mõ (log_drum) is used ONCE, at the turn of the sheet (31.30 s) ----------------
ev = []
def note(t, inst, p, d, v, pan=0): ev.append((W(t), inst, p, d, v, pan))
for t, v in mo_times: ev.append((t, 'log_drum', 'lo', None, .55 * v, 0)); ev.append((t + .01, 'woodblock', 'a', None, .22 * v, .1))
# B1: silence for 0.1 s, then one plucked note; the fire spreads: a low tremolo
note(.10, 'dan_tranh', 'D4', 2.0, .5, -.15); note(1.3, 'dan_tranh', 'A3', 1.0, .2, .1)
for t, p in [(2.0, 'D3'), (2.6, 'A3')]: note(t, 'dan_tranh_trem', p, 1.0, .22, 0)
# B2-B3: a quiet village day, then an ordinary day: even notes
for i, (t, p) in enumerate([(3.9, 'A3'), (5.0, 'D4'), (6.2, 'F4'), (7.4, 'A3'), (8.4, 'D4')]): note(t, 'dan_tranh', p, 1.8, .26, -.2 + .1 * i)
for t, p in [(9.3, 'D4'), (10.1, 'A3'), (10.9, 'F4')]: note(t, 'dan_tranh', p, 1.2, .24, 0)
# B4: the night of the fire: faster tremolo, low notes under the drum
for t, p in [(12.1, 'D3'), (12.9, 'A3'), (13.7, 'D3'), (14.5, 'A3'), (15.3, 'D3')]: note(t, 'dan_tranh_trem', p, 1.0, .24, 0)
note(16.05, 'flute', 'F4', 1.0, .14, .2)
# B5: the morning after: sparse, a flute hangs
note(16.9, 'dan_tranh', 'D3', 1.8, .26, 0); note(18.1, 'flute', 'D4', 1.4, .16, .2); note(19.2, 'dan_tranh', 'A3', 1.4, .22, 0)
# B6: cụ Bá's rule: a gentle melody, then slower
for t, p in [(20.4, 'D4'), (21.5, 'F4'), (22.8, 'G4'), (24.0, 'D4'), (25.4, 'A3'), (26.6, 'C4'), (28.0, 'A3'), (29.6, 'D4'), (30.6, 'A3')]: note(t, 'dan_tranh', p, 1.6, .24, -.1)
# the turn: the mo (once, 31.30), a pause, then a serious low note ("explaining plainly")
note(31.90, 'dan_tranh', 'D3', 2.4, .42, -.1); note(36.90, 'gong2', 'small', None, .18, 0)
# B8-B9: sparse zither notes under the diagrams
for t, p in [(37.4, 'A3'), (39.0, 'D4'), (40.8, 'A3'), (42.4, 'F4'), (44.1, 'D4')]: note(t, 'dan_tranh', p, 1.5, .22, 0)
for t, p in [(46.7, 'D4'), (48.0, 'F4'), (49.4, 'A3')]: note(t, 'dan_tranh', p, 1.5, .24, .1)
# B10-B11: RPO / RTO: a lower, slower line; a flute stroke at the check mark
for t, p in [(50.8, 'D3'), (52.6, 'A3'), (54.6, 'D3'), (56.6, 'F4')]: note(t, 'dan_tranh', p, 1.6, .26, 0)
for t, p in [(58.8, 'D3'), (60.2, 'A3'), (61.4, 'D4')]: note(t, 'dan_tranh', p, 1.5, .26, 0)
note(61.55, 'flute', 'A4', 1.0, .14, .2)
# B12: the counters that must agree — never fully resolved
note(62.75, 'gong2', 'small', None, .16, 0)
for t, p in [(63.2, 'D4'), (65.0, 'A3'), (67.0, 'F4'), (69.0, 'A3'), (70.8, 'D3')]: note(t, 'dan_tranh', p, 1.3, .24, 0)
# B13: the full, warm melody and a sustained flute
for t, p in [(72.3, 'D4'), (73.5, 'A3'), (74.5, 'F4')]: note(t, 'dan_tranh', p, 2.0, .30, -.1)
note(72.35, 'flute', 'A4', 2.6, .34, .25)
# B14: the retrospective: a light, quick run of notes
for i, (t, p) in enumerate(zip([75.95, 76.45, 76.95, 77.45, 77.95, 78.45], ['D4', 'F4', 'G4', 'A4', 'G4', 'F4'])): note(t, 'dan_tranh', p, 1.0, .20, -.15 + .06 * i)
# B15: the flute hangs on an unresolved note (G)
note(79.35, 'flute', 'G4', 2.4, .36, .2); note(79.55, 'dan_tranh', 'A3', 2.0, .24, -.2)
# outro: one zither note under the seal (+0.36 s, about 10 dB under the voice), then silence
note(82.76, 'dan_tranh', 'D3', 3.4, .30, 0)
score = S.render(ev, dur=DUR, master=False); score = S.room(score, size=.35, mix=.13)
if score.shape[0] < N: score = np.vstack([score, np.zeros((N - score.shape[0], 2))])
score = score[:N].astype(np.float64)
# silences asked for by the storyboard: the music thins out in the quiet before the outro (81.84-82.40, the outro note comes in at 82.76); fades 85.0-86.4, silent for the last ~0.6 s
gate = np.ones(N); tt = np.arange(N) / SR
gate *= np.interp(tt, [81.84, 82.12, 82.40, 82.60], [1, 0, 0, 1])
gate *= np.interp(tt, [85.0, 86.4], [1, 0])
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
