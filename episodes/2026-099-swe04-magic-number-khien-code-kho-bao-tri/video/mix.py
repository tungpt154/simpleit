"""mix.py — SWE-04: nhạc 2 tầng + foley theo events.json + nền phòng + lời đọc Hải Đăng → out/mix.wav
Chạy: "$LIB/.venv/bin/python" video/mix.py   (sau tools/prepare.py và core/render/events.mjs)
Nhạc theo TREATMENT §8: 100 BPM; La thứ (nhịp 1–3) → Fa trưởng sau im lặng #1 (nhịp 4–9). Tầng hi-fi = bass điện (finger bass), guitar điện sạch, marimba, kalimba,
glockenspiel, vibraphone, harp, trống MuldjordKit (CC BY 4.0, FreePats) + VCSL (CC0); tầng nhân vật = xung vuông 25 % tổng hợp bằng numpy.
Im lặng #1: đóng băng trước "hai câu trả lời" (nhạc + foley = 0). Im lặng #2: nhịp 7 "gõ nhầm → vẫn chạy" (không nhạc, chỉ phím + nền phòng).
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
rng = np.random.default_rng(99); S.seed(2026099)
mus = np.zeros((N, 2)); fol = np.zeros((N, 2)); amb = np.zeros((N, 2)); vox = np.zeros((N, 2))
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
evt = lambda ty: [e for e in EV if e['type'] == ty]
FRZ = next(e['t'] for e in EV if e['type'] == 'freeze')
SIL1 = (FRZ - .05, K['beat4'] - .02)                                   # im lặng #1: đóng băng → hết nhịp 3 (nhạc + foley = 0)
SIL2 = (K['b7_go'] - .5, K['b7_ten'] - .05)                            # im lặng #2: nhịp 7, chỉ phím gõ + nền phòng
SIL = [SIL1, SIL2]
OUTRO = K['beat10']


def play(inst, t, m, d, v, pan=0.0, g=1.0):
    if t < 0 or t >= DUR: return
    add(mus, S.note(inst, m, d, v), t, g, pan)


def hit(inst, var, t, v, pan=0.0, g=1.0):
    if t < 0 or t >= DUR: return
    add(mus, S.hit(inst, var, v), t, g, pan)


def sine(f, d, tau): return np.sin(2 * np.pi * f * t_(d)) * env_exp(d, tau)
def mixpad(a, b):
    n = max(len(a), len(b)); o = np.zeros(n); o[:len(a)] += a; o[:len(b)] += b; return o
def pulse(f, d, duty=.25, tau=None, f1=None):
    """xung vuông 25 % (giọng của Nhãn)."""
    tt = t_(d); fr = f if f1 is None else f + (f1 - f) * tt / d
    ph = (np.cumsum(fr) / SR) % 1.0
    x = np.where(ph < duty, 1.0, -1.0) * .5
    e = np.minimum(1, tt / .004) * (env_exp(d, tau or d * .45))
    return lp(x * e, 5200)
def beats(t0, t1, step=BEAT):
    t = t0
    while t < t1 - 1e-6:
        yield t; t += step

B4, B5, B6, B7, B8, B9 = (K[f'beat{i}'] for i in (4, 5, 6, 7, 8, 9))
B1, B2, B3 = K['beat1'], K['beat2'], K['beat3']
BAR = 4 * BEAT
# ─────────── Nhạc ───────────
# La thứ (nhịp 1–3): bass điện La1, kalimba hai nốt "đang đợi", hi-hat bớt, vibraphone bowed pad ở nhịp 3
for i, t in enumerate(beats(0.0, SIL1[0] - .05, 2 * BEAT)):
    play('electric_bass', t, [33, 33, 40, 31][i % 4] if t < K['beat3'] else 33, 1.0, .42, 0, .9)
for i, t in enumerate(beats(.3, SIL1[0] - .15, BEAT)):
    play('kalimba', t, [69, 76][i % 2] if t < K['beat3'] else [57, 64][i % 2], .35, .20 if t < 5 else .24, -.2 + .4 * (i % 2), .8)
for i, t in enumerate(beats(B2 + .3, SIL1[0] - .1, BEAT / 2)):
    if i % 2: hit('drum_kit', 'hi_hat_closed', t, .16, .15, .6)
for t in beats(B2 + .0, SIL1[0] - .1, 2 * BEAT): hit('drum_kit', 'kick_drum_left', t, .30, 0, .7)
play('vibraphone_bowed', B3 + .3, 57, SIL1[0] - B3 - .3, .20, 0, .5)
for e in evt('chip'): pass
# ─── Fa trưởng (nhịp 4–6): nốt đầu tiên sau im lặng; F – Dm – B♭ – C mỗi ô nhịp
PROG = [(29, [53, 57, 60, 65]), (26, [50, 53, 57, 62]), (34, [58, 62, 65, 70]), (36, [60, 64, 67, 72])]      # (bass, hợp âm) F, Dm7?, B♭, C
def bar_chord(t, k, v=.3, inst='harp'):
    b, ch = PROG[k % 4]
    play('electric_bass', t, [29, 38, 34, 36][k % 4], 2.0, .46, 0, .9)
    for j, m in enumerate(ch): play(inst, t + j * .03, m, 2.2, v, -.3 + .2 * j, .8)
bar = 0
for t in beats(B4, B7 - .8, BAR):
    bar_chord(t, bar, .34 if bar == 0 else .26, 'harp' if bar == 0 else 'electric_guitar'); bar += 1
for t in beats(B4, B5 - .1, BEAT):
    hit('drum_kit', 'kick_drum_left', t, .26, 0, .7) if int(round((t - B4) / BEAT)) % 2 == 0 else hit('drum_kit', 'snare_1', t, .16, .1, .6)
for t in beats(B4 + BEAT / 2, B5 - .1, BEAT): hit('drum_kit', 'hi_hat_closed', t, .15, .2, .6)
play('glockenspiel', B4 + .0, 77, 2.0, .35, .2, .6)
# ✓ ở cuối nhịp 4: glockenspiel hai nốt
for e in evt('good'): play('glockenspiel', e['t'], 84, 1.6, .5, .2, .7); play('glockenspiel', e['t'] + .15, 89, 1.8, .45, -.1, .7)
# nhịp 5–6: arpeggio thưa Fa trưởng (marimba + kalimba), hi-hat chỉ ở nốt lệch
ARP = [65, 69, 72, 77, 72, 69, 67, 72]
for i, t in enumerate(beats(B5 + .1, B7 - .5, BEAT)):
    play('marimba', t, ARP[i % 8] - 12, .45, .22, .1 * ((i % 4) - 1.5), .8)
    if i % 2: play('kalimba', t + BEAT / 2, ARP[(i + 3) % 8], .3, .14, .3, .7)
# ─── nhịp 7: nhạc rút dần rồi im lặng #2; nốt đầu tiên sau im lặng rất khẽ
play('vibraphone_bowed', B7 + .1, 53, SIL2[0] - B7 - .1, .20, 0, .5)
play('harp', SIL2[1] + .05, 57, 2.4, .30, -.1, .7); play('harp', SIL2[1] + .12, 60, 2.4, .26, .1, .7); play('electric_bass', SIL2[1] + .05, 29, 2.4, .40, 0, .9)
# ─── nhịp 8: groove trở lại (gõ chân theo từng hàng), bass đi
for i, t in enumerate(beats(B8, B9 - .1, BEAT)):
    hit('drum_kit', 'kick_drum_left' if i % 2 == 0 else 'snare_1', t, .28 if i % 2 == 0 else .16, 0, .7)
    play('electric_bass', t, [29, 33, 36, 34][i % 4], .45, .42, 0, .95)
for t in beats(B8 + BEAT / 2, B9 - .1, BEAT / 2): hit('drum_kit', 'hi_hat_closed', t, .13, .2, .6)
for e in evt('ting'): play('glockenspiel', e['t'], 88, 1.4, .5, .25, .7)
# ─── nhịp 9 → kết: bớt dần (subtractive)
for i, t in enumerate(beats(B9, K['beat9_end'] + .1, BEAT)):
    keep = 3 if t < B9 + 1.8 else 2 if t < B9 + 3.0 else 1
    if i % 3 < keep: play('kalimba', t, [65, 69, 72][i % 3], .5, .20, .15 * (i % 3 - 1), .8)
    if i % 2 == 0: play('electric_bass', t, 29, .6, .34, 0, .8)
play('vibraphone_bowed', B9 + .3, 53, OUTRO - B9 + 1.5, .24, 0, .5)
play('vibraphone_bowed', B9 + .3, 60, OUTRO - B9 + 1.5, .18, .1, .5)
for j, m in enumerate([77, 81, 84]): play('glockenspiel', OUTRO + .15 + j * .45, m, 2.4, .5, -.1 + .1 * j, .7)
# tầng chiptune (Nhãn): đọc từ sự kiện
for e in EV:
    t, ty = e['t'], e['type']
    if ty == 'chip': add(mus, pulse(hz([69, 72, 76][e['n']]), .16, .25, .08) * .6, t, .5, -.3 + .3 * e['n'])
    elif ty == 'warn': add(mus, mixpad(pulse(hz(70), .14, .25, .07), pulse(hz(69), .3, .25, .14)), t, .5, 0)
    elif ty == 'magic': add(mus, mixpad(pulse(hz(81), .1, .25, .05), pulse(hz(84), .18, .25, .08)), t, .35, 0)
    elif ty == 'swap': add(mus, pulse(hz([72, 76, 79][e['i']]), .12, .25, .06), t, .42, -.2 + .2 * e['i'])
    elif ty == 'good': add(mus, mixpad(pulse(hz(84), .1, .25, .05), pulse(hz(91), .24, .25, .1)), t, .45, 0)
    elif ty == 'bad': add(mus, mixpad(pulse(hz(46), .4, .25, .18, hz(40)), pulse(hz(47), .4, .25, .18, hz(41))), t, .5, 0)
    elif ty == 'qmark': add(mus, mixpad(pulse(hz(79), .08, .25, .04), pulse(hz(86), .14, .25, .06)), t + .0, .4, 0)
    elif ty == 'hmm': add(mus, pulse(hz(60), .3, .25, .14, hz(58)), t, .35, 0)
    elif ty == 'sleep':
        d = 2.8; tt = t_(d); f = 87 + 3 * np.sin(2 * np.pi * .5 * tt); ph = np.cumsum(f) / SR
        add(mus, (np.sign(np.sin(2 * np.pi * ph)) * .3 * np.minimum(1, tt / .3) * np.exp(-tt / 1.2)), t, .35, 0)
for s in SIL: mus[int(s[0] * SR):int(s[1] * SR)] = 0

# ─────────── Foley ───────────
def key(v=1.):
    d = .06; p = 1 + rng.uniform(-.08, .08)
    return norm(bp(noise(d), 1400 * p, 5200 * p) * env_exp(d, .004) + sine(180 * p, d, .012) * .45) * v
def clk(big=False):
    d = .07; return norm(bp(noise(d), 2000, 7000) * env_exp(d, .004) + sine(140 if big else 220, d, .02) * .5)
def tickc(): d = .05; return norm(bp(noise(d), 2500, 6500) * env_exp(d, .005) + sine(1100, d, .008) * .4)
def pop(f=520): d = .12; tt = t_(d); fr = f * (1 + .6 * tt / d); return norm(np.sin(2 * np.pi * np.cumsum(fr) / SR) * env_exp(d, .04))
def whoosh(d=.3, lo=500, hi=4000):
    x = bp(noise(d), lo, hi) * np.sin(np.pi * t_(d) / d) ** 1.5; return norm(x)
def glass(f, d=.6): return norm(sine(f, d, d * .35) + sine(2 * f, d, d * .18) * .35 + sine(2.76 * f, d, d * .1) * .2)
def thump(f=70, d=.25): return norm(sine(f, d, .08) + lp(noise(d), 260) * env_exp(d, .02) * .6)
def rewind(d=.75):
    tt = t_(d); fr = 1900 - 1500 * (tt / d); x = np.sin(2 * np.pi * np.cumsum(fr) / SR) * .5
    q = bp(noise(d), 1500, 6500) * (.5 + .5 * np.sign(np.sin(2 * np.pi * 22 * tt)))
    return norm((x * .5 + q) * np.sin(np.pi * np.clip(tt / d, 0, 1)) ** .7)

KEEP = ('key', 'click', 'enter')            # trong im lặng #2 vẫn nghe tiếng gõ
for e in EV:
    t, ty, v = e['t'], e['type'], e.get('v', 1.)
    if SIL1[0] <= t < SIL1[1]: continue
    if SIL2[0] <= t < SIL2[1] and ty not in KEEP: continue
    if ty == 'key': add(fol, key(), t, .16 * v, rng.uniform(-.3, .3))
    elif ty == 'enter': add(fol, key(), t, .22, 0); add(fol, thump(150, .1), t, .12, 0)
    elif ty == 'click': add(fol, clk(), t, .22, .2)
    elif ty == 'tick': add(fol, tickc(), t, .07 * v, .1)
    elif ty == 'out': add(fol, bp(noise(.12), 900, 5200) * env_exp(.12, .03) * .6, t, .07, 0)
    elif ty == 'pop': add(fol, pop(), t, .15, 0)
    elif ty == 'rewind': add(fol, rewind(), t, .24, 0)
    elif ty == 'jump': add(fol, pulse(280, .14, .25, .06, 760), t, .18, 0)
    elif ty == 'land': add(fol, pulse(190, .12, .25, .05, 90) * .8, t, .2 * v, 0); add(fol, thump(90, .18), t, .12 * v, 0)
    elif ty == 'whoosh': add(fol, whoosh(.5, 300, 7000), t, .26, 0)
    elif ty == 'arrow': add(fol, whoosh(.2, 1200, 6000), t, .1, -.2 + .2 * e['i'])
    elif ty == 'swap': add(fol, pop(420 + 80 * e['i']), t, .12, -.2 + .2 * e['i'])
    elif ty == 'chime': add(fol, glass(hz(88)), t, .11, 0)
    elif ty == 'ok': add(fol, glass(hz(84), .4), t, .09, 0)
    elif ty == 'ting': add(fol, glass(hz(95), .4), t, .08, .2)
    elif ty == 'thud': add(fol, thump(110, .2), t, .12, 0)
    elif ty == 'good': add(fol, tickc(), t, .1, 0); add(fol, tickc(), t + .12, .08, 0)
    elif ty == 'outro': add(fol, glass(hz(96), .6), t, .06, 0)
for s in [SIL1]: fol[int(s[0] * SR):int(s[1] * SR)] = 0

# ─────────── Nền phòng (yên); gần 0 trong im lặng #1 ───────────
room = lp(brown(DUR), 220)[:N] * .010 + lp(noise(DUR), 700)[:N] * .002
amb[:, 0] = room; amb[:, 1] = np.roll(room, 37)
amb[int((SIL1[0] + .02) * SR):int((SIL1[1] - .02) * SR)] *= .15

# ─────────── Lời đọc ───────────
v, vsr = sf.read(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.vi.wav'), dtype='float32')
if v.ndim > 1: v = v.mean(1)
if vsr != SR: v = resample_poly(v, SR, vsr).astype('float32')
v = compress(v, .2, 3.0); v = norm(v, .9)
vox[:len(v), 0] = v[:N]; vox[:len(v), 1] = v[:N]
envv = uniform_filter1d(np.abs(vox[:, 0]), int(.12 * SR)); envv = np.clip(envv / (envv.max() * .15 + 1e-9), 0, 1)
envv = uniform_filter1d(envv, int(.25 * SR))
dm = 10 ** (-10 * envv / 20); df = 10 ** (-6 * envv / 20)
rms = lambda x: np.sqrt(np.mean(x[np.abs(x) > 1e-4] ** 2)) if np.any(np.abs(x) > 1e-4) else 1
mus *= (rms(vox[:, 0]) * 10 ** (-14 / 20)) / rms(mus[:, 0])          # nhạc ≈ 14 dB dưới lời
mix = vox + mus * dm[:, None] + fol * df[:, None] * .9 + amb
mix[:, 0] = limit(mix[:, 0], .95); mix[:, 1] = limit(mix[:, 1], .95)
sf.write(os.path.join(OUT, 'mix.wav'), mix.astype('float32'), SR)
for nm, b in [('music', mus), ('foley', fol), ('voice', vox)]: sf.write(os.path.join(OUT, f'stem_{nm}.wav'), b.astype('float32'), SR)
s1 = mix[int((SIL1[0] + .05) * SR):int((SIL1[1] - .05) * SR)] - vox[int((SIL1[0] + .05) * SR):int((SIL1[1] - .05) * SR)]
s2 = (mus[int((SIL2[0] + .05) * SR):int((SIL2[1] - .05) * SR)])
print(f'mix.wav {DUR}s · im lặng #1 {SIL1[0]:.2f}–{SIL1[1]:.2f}s (không kể lời) max {np.abs(s1).max():.2e} · im lặng #2 {SIL2[0]:.2f}–{SIL2[1]:.2f}s nhạc max {np.abs(s2).max():.2e}')
