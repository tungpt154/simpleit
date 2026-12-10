"""mix.py — SWE-12 (countdown): CC0 sampled score (timpani, marimba, glockenspiel, tubular bells, electric bass, hats; core/audio/sampler.py)
+ synthesized foley from events.json + voice Hải Đăng. 72 BPM. Two real silences (music + foley at digital zero).
Run: $LIB/.venv/bin/python video/tools/mix.py  (after core/render/events.mjs wrote video/events.json)"""
import json, os, sys
import numpy as np, soundfile as sf
from scipy.signal import resample_poly
LIB = os.environ.get('LIB', os.path.expanduser('~/lemo-opuscar')); sys.path.insert(0, LIB)
from core.audio import sampler as S
from core.audio.sfx import SR, t_, env_exp, bp, lp, hp, noise, norm, add
D = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); EP = os.path.dirname(D)
OUT = os.path.join(D, 'out'); os.makedirs(OUT, exist_ok=True)
TL = json.load(open(os.path.join(D, 'timeline.json'))); DUR = TL['duration']; C = TL['cuts']; HT = TL['hits']
EV = json.load(open(os.path.join(D, 'events.json')))['ev']
N = int(round(DUR * SR)); S.seed(12); rng = np.random.default_rng(2026118)
voice, vr = sf.read(os.path.join(EP, 'assets/audio/vo.vi/vo.vi.wav'), dtype='float32')
if voice.ndim > 1: voice = voice.mean(1)
if vr != SR: voice = resample_poly(voice, SR, vr).astype(np.float32)
# real silences: music + foley drop to digital zero, the voice stays (a quarter second before the first debounce run; just before the caveat beat)
SIL = [(HT['a4run1'] - 0.55, HT['a4run1'] - 0.12), (C[8] - 0.5, C[8] + 0.08)]
inSil = lambda t: any(a <= t <= b for a, b in SIL)
mus = np.zeros((N, 2)); fol = np.zeros((N, 2)); amb = np.zeros((N, 2)); tt = np.arange(N) / SR
fan = lp(rng.standard_normal(N), 300, 2) * 0.04; hum = np.sin(2 * np.pi * 50 * tt) * 0.02 + np.sin(2 * np.pi * 100 * tt) * 0.006
amb[:, 0] = amb[:, 1] = fan + hum
B = 60 / 72; BAR = 4 * B
def put(x, t, g=1.0, pan=0.0, dst=None):
    dst = mus if dst is None else dst
    if 0 <= t < DUR and not inSil(t): add(dst, x.astype(np.float32), t, g, pan)
# score: A minor pentatonic; sparse until the debounce beat, fuller in the throttle beats, thin again, one chord at the merge
SEC = [(0, C[2], 'intro'), (C[2], C[4], 'deb'), (C[4], C[6], 'thr'), (C[6], C[8], 'cards'), (C[8], C[9], 'doc'), (C[9], HT['merge'], 'sum'), (HT['merge'], DUR, 'end')]
sec = lambda t: next((n for a, b, n in SEC if a <= t < b), 'end')
ROOT = ['A2', 'F2', 'C3', 'G2']; ARP = ['A3', 'C4', 'E4', 'G4']
t = 0.0; bar = 0
while t < DUR - 0.5:
    s = sec(t); r = ROOT[bar % 4]
    if s != 'end' or t < HT['merge'] + 0.3:
        put(S.note('timpani', r, 1.2, vel=.5 if s == 'intro' else .65), t, .7, 0)
    for i in range(4):
        tn = t + i * B
        if s in ('deb', 'thr', 'cards') and i % 2 == 0: put(S.note('marimba', ARP[(i + bar) % 4], .5, vel=.45), tn + B / 2, .45, -.25)
        if s == 'thr':
            put(S.note('electric_bass', r, B * .9, vel=.7), tn, .7, 0)
            h = hp(noise(.05), 6000) * env_exp(.05, .012); put(h, tn + B / 2, .10, .2)
        if s == 'deb' and i == 0: put(S.note('electric_bass', r, BAR * .8, vel=.6), tn, .6, 0)
        if s in ('sum',) and i % 2 == 0: put(S.note('kalimba', ARP[(i + bar) % 4], .6, vel=.5), tn + B / 2, .45, .25)
    t += BAR; bar += 1
# cadence: the merge chord and the CTA bell
for n, g in [('A3', .7), ('E4', .5), ('A4', .5)]: put(S.note('tubular_bells', n, 3.0, vel=.6), HT['merge'], g * .8, 0)
put(S.hit('crash', None, .5), HT['merge'], .35, 0); put(S.hit('bass_drum', None, .8), HT['merge'], .8, 0)
put(S.note('glockenspiel', 'A5', 1.5, vel=.6), C[10] + .15, .5, 0); put(S.note('tubular_bells', 'A3', 3.0, vel=.5), C[10] + .1, .5, 0)
# foley
def snap(f=1.0, d=.09):
    x = bp(noise(d), 1800 * f, 5200 * f) * env_exp(d, .02); x[:int(.004 * SR)] *= 2; return norm(x + .5 * np.sin(2 * np.pi * 620 * f * t_(d)) * env_exp(d, .03))
def tick(d=.04): return norm(hp(noise(d), 3000) * env_exp(d, .008))
def thud(f=80, d=.2): return norm(np.sin(2 * np.pi * f * (1 + 1.1 * np.exp(-t_(d) / .03)) * t_(d)) * env_exp(d, .07))
def pop(): d = .12; return norm(np.sin(2 * np.pi * (500 + 2400 * np.exp(-t_(d) / .02)) * t_(d)) * env_exp(d, .025))
def whoosh(d=.4):
    n = noise(d); o = np.zeros_like(n)
    for i in range(0, len(n), 480):
        hi = min(len(n), i + 480); f = 500 + 2400 * np.sin(np.pi * i / len(n)); o[i:hi] = bp(n[max(0, i - 2000):hi], f * .7, f * 1.3)[-(hi - i):]
    return norm(o * np.sin(np.pi * t_(d) / d) ** 2)
def paper(d=.3): return norm(bp(noise(d), 1500, 6000) * (rng.random(int(d * SR)) > .5) * env_exp(d, .12))
GN = ['E5', 'A5', 'C6', 'E6']
for e in EV:
    t, ty = e['t'], e['type']
    if t < 0: continue
    if ty == 'layout': put(whoosh(.4), t, .6, dst=fol); put(snap(.8), t + .3, .5, dst=fol)
    elif ty == 'reset': put(snap(1.0 + (int(e['id'][1:]) % 3) * .08), t, .55, -.2, dst=fol)
    elif ty == 'bpass': put(tick(), t, .5, .2, dst=fol)
    elif ty == 'drop': put(thud(120, .08), t, .25, .2, dst=fol)
    elif ty == 'rev': put(tick(), t, .35, 0, dst=fol)
    elif ty == 'run':
        i = 0 if e['cell'] == 'A' else 1 + int(np.searchsorted([0, 500, 1000, 3000], e['ms']))
        put(S.note('glockenspiel', 'E5' if e['cell'] == 'A' else GN[int(np.searchsorted([0, 500, 1000, 3000], e['ms'], side='left')) % 4], 1.0, vel=.7), t, .6, -.2 if e['cell'] == 'A' else .2, dst=fol)
        put(thud(70, .25), t, .5, 0, dst=fol)
    elif ty == 'card': put(pop(), t, .5, dst=fol); put(tick(), t + .05, .3, dst=fol)
    elif ty == 'paper': put(paper(.45), t, .8, dst=fol); put(thud(60), t + .1, .4, dst=fol)
    elif ty == 'row': put(tick(), t, .5, dst=fol); put(paper(.2), t, .4, dst=fol)
    elif ty == 'merge': put(whoosh(.4), t - .1, .6, dst=fol)
# levels: music ~14 dB under the voice, foley ~11 dB, ambience ~24 dB; duck music under speech
act = np.abs(voice) > 0.02; L = len(voice); vrms = np.sqrt(np.mean(voice[act] ** 2))
def lvl(x):
    m = x[:L][act]; return np.sqrt(np.mean(m ** 2)) if len(m) else 1.0
mg = vrms * 10 ** (-14 / 20) / max(lvl(mus.mean(1)), 1e-9); fg = vrms * 10 ** (-11 / 20) / max(lvl(fol.mean(1)), 1e-9); ag = vrms * 10 ** (-24 / 20) / max(lvl(amb.mean(1)), 1e-9)
win = 2400; lv = np.abs(voice); lv = np.pad(lv, (0, (-L) % win)).reshape(-1, win).mean(1)
g = np.interp(np.arange(L), np.arange(len(lv)) * win, np.where(lv > 0.012, 0.75, 1.1)); duck = np.ones(N); duck[:L] = g
mix = mus * mg * duck[:, None] + fol * fg + amb * ag
mix[:L, 0] += voice; mix[:L, 1] += voice
for a, b in SIL:                                       # digital zero except the ambience and the voice
    m = (tt > a) & (tt < b); mix[m] = amb[m] * ag * .3
    vm = np.zeros(N, bool); vm[:L] = m[:L]; mix[vm, 0] += voice[m[:L]]; mix[vm, 1] += voice[m[:L]]
mix = np.clip(mix, -.98, .98)
sf.write(os.path.join(OUT, 'mix.wav'), mix.astype(np.float32), SR, subtype='PCM_24')
print('mix ok', DUR, 'voice rms', round(float(vrms), 4))
