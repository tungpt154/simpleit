"""mix.py — IT-11 (iso-infographic): kalimba/marimba/bass pulse + foley from events.json + voice Hải Đăng.
Run: $LIB/.venv/bin/python video/tools/mix.py  (after core/render/events.mjs wrote video/events.json)"""
import json, os, sys
import numpy as np, soundfile as sf
from scipy.signal import resample_poly
LIB = os.environ.get('LIB', os.path.expanduser('~/lemo-opuscar')); sys.path.insert(0, LIB)
from core.audio import sampler as S
from core.audio.sfx import SR, t_, env_exp, bp, lp, hp, noise, norm, add
D = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); EP = os.path.dirname(D)
OUT = os.path.join(D, 'out'); os.makedirs(OUT, exist_ok=True)
TL = json.load(open(os.path.join(D, 'timeline.json'))); DUR = TL['duration']; C = TL['cuts']
EV = json.load(open(os.path.join(D, 'events.json')))['ev']
N = int(round(DUR * SR)); S.seed(11)
voice, vr = sf.read(os.path.join(EP, 'assets/audio/vo.vi/vo.vi.wav'), dtype='float32')
if voice.ndim > 1: voice = voice.mean(1)
if vr != SR: voice = resample_poly(voice, SR, vr).astype(np.float32)
SIL = [(3.72, 4.02), (49.1, 49.4)]            # real silences: music + foley at digital zero (voice stays)
inSil = lambda t: any(a <= t <= b for a, b in SIL)
mus = np.zeros((N, 2)); fol = np.zeros((N, 2)); amb = np.zeros((N, 2))
tt = np.arange(N) / SR
# ambience: faint room fan (low-passed noise) + 55 Hz hum
rng = np.random.default_rng(102); fan = lp(rng.standard_normal(N), 400, 2) * 0.05; hum = np.sin(2 * np.pi * 55 * tt) * 0.02
amb[:, 0] = amb[:, 1] = fan + hum
# music: ~92 BPM, Dm9 - Bb - F - C, 4 bars loop; 2.609 s per bar
B = 60 / 92; BAR = 4 * B
CH = [('D3', ['F4', 'A4', 'C5', 'E5']), ('Bb2', ['D4', 'F4', 'A4', 'D5']), ('F2', ['A3', 'C4', 'F4', 'A4']), ('C3', ['G3', 'E4', 'G4', 'C5'])]
def put(x, t, g=1.0, pan=0.0):
    if 0 <= t < DUR and not inSil(t): add(mus, x.astype(np.float32), t, g, pan)
sparse_until = C[1]; t = 0.0; bar = 0
while t < DUR - 1:
    root, arp = CH[bar % 4]
    full = t >= C[1] and t < C[8]
    for i, n in enumerate(arp * 2):
        tn = t + i * B / 2
        if tn >= DUR: break
        if not full and i % 2: continue
        put(S.note('kalimba', n, 0.6, vel=.55 if i % 4 else .7), tn, .55, .25)
    if full:
        put(S.note('electric_bass', root, B * 1.8, vel=.7), t, .8, 0)
        put(S.note('electric_bass', root, B * 1.0, vel=.6), t + 2 * B, .6, 0)
        if bar % 2 == 1: put(S.note('marimba', arp[2], .8, vel=.5), t + 1.5 * B, .5, -.3)
        for j in range(8):
            h = hp(noise(.05), 6000) * env_exp(.05, .012); put(h, t + j * B / 2, .08 if j % 2 else .12, .2)
    t += BAR; bar += 1
# final resolve at the outro: one marimba chord then stop
for n in ['D4', 'A4', 'F5']: put(S.note('marimba', n, 1.6, vel=.55), C[8] + .1, .6, 0)
# foley
def pop(): d = .12; return norm(np.sin(2 * np.pi * (500 + 2500 * np.exp(-t_(d) / .02)) * t_(d)) * env_exp(d, .025))
def thud(f=80): d = .25; return norm(np.sin(2 * np.pi * f * (1 + 1.2 * np.exp(-t_(d) / .03)) * t_(d)) * env_exp(d, .08))
def tick(): d = .04; return norm(hp(noise(d), 3000) * env_exp(d, .008))
def whoosh(d=.5):
    n = noise(d); o = np.zeros_like(n)
    for i in range(0, len(n), 480):
        hi = min(len(n), i + 480); f = 500 + 2400 * np.sin(np.pi * i / len(n)); o[i:hi] = bp(n[max(0, i - 2000):hi], f * .7, f * 1.3)[-(hi - i):]
    return norm(o * np.sin(np.pi * t_(d) / d) ** 2)
def paper(d=.3): return norm(bp(noise(d), 1500, 6000) * (rng.random(int(d * SR)) > .5) * env_exp(d, .12))
def err(d=.35): return norm(bp(noise(d), 800, 2500) * np.sign(np.sin(2 * np.pi * 90 * t_(d))) * env_exp(d, .15))
def tone(m, d=.9): f = 440 * 2 ** ((m - 69) / 12); tt_ = t_(d); return norm(np.sin(2 * np.pi * f * tt_ + 2 * np.exp(-tt_ / .1) * np.sin(2 * np.pi * f * 3.5 * tt_)) * env_exp(d, .3))
def put_f(x, t, g=1.0, pan=0.0):
    if 0 <= t < DUR and not inSil(t): add(fol, x.astype(np.float32), t, g, pan)
for e in EV:
    t, ty = e['t'], e['type']
    if ty == 'whip': put_f(whoosh(.46), t, .6); put_f(thud(55), t + .3, .4)
    elif ty == 'land': put_f(thud(90), t, .7); put_f(tick(), t, .4)
    elif ty == 'drop': put_f(thud(110), t, .5); put_f(paper(.2), t, .3)
    elif ty == 'pop': put_f(pop(), t, .5)
    elif ty == 'flip': put_f(tone(88, .6), t, .6); put_f(thud(70), t, .5)
    elif ty == 'open': put_f(paper(.4), t, .7); put_f(thud(60), t + .1, .4)
    elif ty == 'run': put_f(whoosh(.5), t, .35)
    elif ty == 'split': put_f(paper(.5), t, .8); put_f(pop(), t + .1, .5)
    elif ty == 'bridge': put_f(tone(79, .8), t, .4); put_f(tick(), t, .3)
    elif ty == 'key': put_f(tick(), t, .6); put_f(tick(), t + .07, .4)
    elif ty == 'clash': put_f(err(.3), t, .5)
    elif ty == 'flicker':
        for j in range(4): put_f(pop(), t + j * .36, .35)
    elif ty == 'stamp': put_f(thud(65), t, .8); put_f(tone(91, 1.2), t + .05, .6)
    elif ty == 'err': put_f(err(.4), t, .6)
    elif ty == 'dead': put_f(thud(45), t, .9); put_f(lp(noise(.8), 600) * env_exp(.8, .3), t, .5)
    elif ty == 'note': put_f(tone(79, 1.2), t, .5)
act = np.abs(voice) > 0.02; L = len(voice); vrms = np.sqrt(np.mean(voice[act] ** 2))
def lvl(x):
    m = x[:L][act]; return np.sqrt(np.mean(m ** 2)) if len(m) else 1.0
mus_g = vrms * 10 ** (-14 / 20) / max(lvl(mus.mean(1)), 1e-9); fol_g = vrms * 10 ** (-11 / 20) / max(lvl(fol.mean(1)), 1e-9); amb_g = vrms * 10 ** (-24 / 20) / max(lvl(amb.mean(1)), 1e-9)
win = 2400; lv = np.abs(voice); lv = np.pad(lv, (0, (-L) % win)).reshape(-1, win).mean(1)
g = np.interp(np.arange(L), np.arange(len(lv)) * win, np.where(lv > 0.012, 0.75, 1.1)); duck = np.ones(N); duck[:L] = g
mix = mus * mus_g * duck[:, None] + fol * fol_g + amb * amb_g
mix[:L, 0] += voice; mix[:L, 1] += voice
for a, b in SIL:                                       # digital zero except the ambience and the voice
    m = (tt > a) & (tt < b); mix[m] = amb[m] * amb_g * .5
    vm = np.zeros(N, bool); vm[:L] = m[:L]; mix[vm, 0] += voice[m[:L]]; mix[vm, 1] += voice[m[:L]]
mix = np.clip(mix, -.98, .98)
sf.write(os.path.join(OUT, 'mix.wav'), mix.astype(np.float32), SR, subtype='PCM_24')
print('mix ok', DUR, 'voice rms', round(float(vrms), 4))
