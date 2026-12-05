"""mix.py — SWE-01: nhạc 2 tầng + foley theo events.json + nền phòng + lời đọc Hải Đăng → out/mix.wav
Chạy: "$LIB/.venv/bin/python" video/mix.py   (sau tools/prepare.py và core/render/events.mjs)
Nhạc theo TREATMENT §7: 112 BPM; Mi Dorian (nhịp 1–6) → Sol trưởng sau ReadTimeout. Tầng hi-fi = upright piano, contrabass pizz, cajón, hi-hat,
harp, xylophone, vibraphone (VSCO 2 CE + VCSL, CC0); tầng mascot = xung vuông 25 % tổng hợp bằng numpy.
Im lặng #1: khoảng lặng trước nhịp 6 (nhạc + foley = 0). Im lặng #2: sau click chạy lại, chỉ còn nền phòng + tick đồng hồ. Đóng băng: mọi track = 0 sau ReadTimeout.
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
rng = np.random.default_rng(64); S.seed(2026064)
mus = np.zeros((N, 2)); fol = np.zeros((N, 2)); amb = np.zeros((N, 2)); vox = np.zeros((N, 2))
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
RT = K['b7_rt']; CLICK = K['click']; B8 = K['beat8']
GAP1 = (K['b5_keo'] + .75, K['beat6'] - .02)        # im lặng #1
FREEZE = (RT + .06, RT + 1.0)                        # đóng băng
SIL = [GAP1, FREEZE]


def play(inst, t, m, d, v, pan=0.0, g=1.0):
    if t < 0 or t >= DUR: return
    add(mus, S.note(inst, m, d, v), t, g, pan)


def hit(inst, var, t, v, pan=0.0, g=1.0):
    add(mus, S.hit(inst, var, v), t, g, pan)


def sine(f, d, tau): return np.sin(2 * np.pi * f * t_(d)) * env_exp(d, tau)


def mixpad(a, b):
    n = max(len(a), len(b)); o = np.zeros(n); o[:len(a)] += a; o[:len(b)] += b; return o
def pulse(f, d, duty=.25, tau=None, f1=None):
    """xung vuông (giọng của Tiến): duty 25 %, quét tần số tuỳ chọn."""
    tt = t_(d); fr = f if f1 is None else f + (f1 - f) * tt / d
    ph = (np.cumsum(fr) / SR) % 1.0
    x = np.where(ph < duty, 1.0, -1.0) * .5
    e = np.minimum(1, tt / .004) * (env_exp(d, tau or d * .45))
    return lp(x * e, 5200)


def beats(t0, t1, step=BEAT):
    t = t0
    while t < t1 - 1e-6:
        yield t; t += step

# ─────────── Nhạc ───────────
E_DOR = [64, 66, 67, 69, 71, 73, 74]          # E F# G A B C# D
# Nhịp 1–2: chờ. piano hai nốt đều đặn (tích-tắc), bass pizz thưa
for i, t in enumerate(beats(0.0, K['beat3'])):
    play('upright', t, [59, 64][i % 2] + 12, .4, .20 if t < 5 else .24, -.15 + .3 * (i % 2), .8)
for i, t in enumerate(beats(2 * BEAT, K['beat3'], 2 * BEAT)):
    play('contrabass_pizz', t, [40, 47][i % 2], .5, .5, 0, .9)
for t in beats(K['beat2'] + .2, K['beat3'], 2 * BEAT): hit('cajon', 'tone', t + BEAT, .22, .1, .6)
# Nhịp 3: arpeggio piano hạ dần, hi-hat nhẹ
ARP = [76, 74, 71, 67, 69, 66, 64, 62]
for i, t in enumerate(beats(K['beat3'], K['beat4'], BEAT / 2)):
    play('upright', t, ARP[i % 8], .5, .26, .1 * ((i % 4) - 1.5), .8)
    if i % 2: hit('hihat', 'closed', t, .14, .25, .6)
for i, t in enumerate(beats(K['beat3'], K['beat4'], 2 * BEAT)): play('contrabass_pizz', t, [40, 45, 43, 47][i % 4], .6, .5, 0, .9)
# Nhịp 4: ổ cắm đầy dần — pedal E, hi-hat 8, piano B lặp nhanh dần; cuối "lan ra" thêm nốt Fa (bán cung) cho căng
for i, t in enumerate(beats(K['beat4'], K['beat5'] - .1, BEAT)): play('contrabass_pizz', t, 40, .45, .6, 0, .95)
for i, t in enumerate(beats(K['beat4'], K['beat5'] - .1, BEAT / 2)):
    hit('hihat', 'closed', t, .16 + .05 * min(1, (t - K['beat4']) / 6), .2, .6)
    if t > K['b4_nhieu']: play('upright', t, 71 if i % 4 else 76, .2, .24, -.2, .8)
play('upright', K['b4_loi'], 65, 1.6, .34, -.1, .9); play('upright', K['b4_loi'], 71, 1.6, .3, .1, .8)     # F + B: bán cung căng
# Nhịp 5: hàng đợi — bass pedal + tick nhẹ, thưa dần; dừng trước im lặng #1
for t in beats(K['beat5'], GAP1[0] - .2, BEAT): play('contrabass_pizz', t, 40, .45, .5, 0, .9)
for i, t in enumerate(beats(K['beat5'] + BEAT / 2, GAP1[0] - .3, BEAT)): hit('hihat', 'closed', t, .14, .25, .5)
play('upright', K['b5_viec3'], 64, 2.0, .3, 0, .9); play('upright', K['b5_viec3'], 71, 2.0, .26, .1, .8)
# Nhịp 6: sau im lặng — hợp âm Mi thứ 9 mềm, rồi thưa; "sửa" = hợp âm Do trưởng 7 (sáng lên, màu nhấn xanh)
for j, m in enumerate([40, 52, 59, 62, 66]): play('upright', K['beat6'] + .1 + j * .03, m, 2.4, .30, -.2 + .1 * j, .8)
FIX = K['b6_nam'] + .32
for j, m in enumerate([48, 55, 59, 64, 67]): play('harp', FIX + j * .035, m, 2.0, .45, -.25 + .12 * j, .7)
for t in beats(FIX + .2, CLICK - .05, 2 * BEAT): play('contrabass_pizz', t, 36, .6, .5, 0, .9)
# im lặng #2: từ lúc bấm chạy nhạc = 0 cho tới ReadTimeout
# ReadTimeout: nhát cajón + xung vuông giáng + tom (dừng gấp), rồi đóng băng, rồi hợp âm Sol trưởng đầu tiên
hit('cajon', 'bass', RT, .9, 0, 1.1); hit('toms', 'low_mallet', RT, .6, 0, .8)
add(mus, pulse(660, .5, .25, .14, 220) * .9, RT, .35, 0)
G0 = FREEZE[1]
for j, m in enumerate([43, 50, 55, 59, 62, 67]): play('harp', G0 + j * .03, m, 3.0, .55, -.3 + .12 * j, .85)
play('upright', G0, 31, 3.2, .5, 0, .9); play('vibraphone_bowed', G0, 62, 3.4, .28, .1, .5)
# sau đó: nhịp nhẹ Sol trưởng tới hết nhịp 7 (bass + piano pentatonic)
G_PENT = [67, 69, 71, 74, 76]
for i, t in enumerate(beats(G0 + 2 * BEAT, B8, BEAT)):
    play('contrabass_pizz', t, [31, 38, 35, 38][i % 4], .5, .5, 0, .9)
    if t > G0 + 4 * BEAT: play('upright', t + BEAT / 2, G_PENT[(i * 2) % 5], .3, .24, .2, .7)
# Nhịp 8: groove nhanh (time-lapse 2×): cajón + hi-hat 16 + bass đi + xylophone theo byte
for i, t in enumerate(beats(B8, K['beat9'] - .05, BEAT)):
    hit('cajon', 'bass' if i % 2 == 0 else 'slap', t, .38 if i % 2 == 0 else .26, .0, .7)
    play('contrabass_pizz', t, [31, 35, 38, 40][i % 4], .5, .5, 0, .95)
for i, t in enumerate(beats(B8, K['beat9'] - .05, BEAT / 4)): hit('hihat', 'closed', t, .10 + .05 * (i % 4 == 0), .3, .5)
for e in EV:
    if e['type'] == 'byte': play('xylophone', e['t'], [79, 81, 83, 86, 88][e['s'] // 2 - 1], .3, .62, .2 * (e['s'] / 10 - .5), .8)
# Nhịp 9 → kết: bớt dần (subtractive)
for i, t in enumerate(beats(K['beat9'], K['b9_dung'] + .1, BEAT)):
    keep = 3 if t < K['b9_giatri'] + 2 else 2 if t < K['b9_dat'] + 1 else 1
    if i % 3 < keep: play('upright', t, [67, 71, 74][i % 3], .5, .24, .15 * (i % 3 - 1), .8)
    if i % 2 == 0: play('contrabass_pizz', t, 31, .6, .4, 0, .8)
play('vibraphone_bowed', K['b9_dung'] + .2, 55, K['beat10'] - K['b9_dung'] + 2.2, .22, 0, .4)
play('harp', K['beat10'] + .1, 79, 2.4, .5, 0, .8); play('harp', K['beat10'] + .55, 83, 2.2, .4, .1, .6); play('harp', K['beat10'] + 1.0, 86, 2.2, .35, -.1, .6)
# tầng chiptune (Tiến): đọc từ sự kiện
CHIP = {'tap': (880, .02), 'blip': (None, .12)}
for e in EV:
    t, ty = e['t'], e['type']
    if ty == 'socket': add(mus, pulse(hz([64, 67, 69, 71, 74, 76, 79, 81][e['i']]), .16, .25, .08) * .5, t, .5, -.3 + .08 * e['i'])
    elif ty == 'job': add(mus, pulse(hz([64, 71, 76][e['i']]), .12, .25, .06), t, .5, -.2 + .2 * e['i'])
    elif ty == 'accent': add(mus, mixpad(pulse(hz(79), .1, .25, .05), pulse(hz(86), .22, .25, .1)), t, .4, 0)
    elif ty == 'blip': add(mus, pulse(hz(83 + 2 * e['n']), .12, .25, .06), t, .35, .2)
    elif ty == 'sleep':
        d = 2.8; tt = t_(d); f = 98 + 4 * np.sin(2 * np.pi * .5 * tt); ph = np.cumsum(f) / SR
        add(mus, (np.sign(np.sin(2 * np.pi * ph)) * .3 * np.minimum(1, tt / .3) * np.exp(-tt / 1.2)), t, .35, 0)
for s in SIL: mus[int(s[0] * SR):int(s[1] * SR)] = 0
mus[int((CLICK + .05) * SR):int(RT * SR)] = 0      # im lặng #2: không nhạc từ lúc bấm chạy tới ReadTimeout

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
def shatter():
    d = .7; x = np.zeros(int(d * SR))
    x += hp(noise(d), 2500) * env_exp(d, .05) * .8
    for k in range(10):
        o = int((.02 + k * .045 + rng.uniform(0, .02)) * SR); g = bp(noise(.05), 3000 + 500 * k, 9000) * env_exp(.05, .01)
        x[o:o + len(g)] += g[:len(x) - o] * (.8 - .05 * k)
    x += sine(520, d, .08) * .35
    return norm(x)
def bell(d=1.0):
    tt = t_(d); f = 1760; x = (np.sin(2 * np.pi * f * tt) + .5 * np.sin(2 * np.pi * f * 2.76 * tt) + .3 * np.sin(2 * np.pi * f * 5.4 * tt)) * env_exp(d, .5)
    return norm(x * (1 - .55 * (np.sin(2 * np.pi * 24 * tt) > 0)))
def glass(f, d=.6): return norm(sine(f, d, d * .35) + sine(2 * f, d, d * .18) * .35 + sine(2.76 * f, d, d * .1) * .2)
def thump(f=70, d=.25): return norm(sine(f, d, .08) + lp(noise(d), 260) * env_exp(d, .02) * .6)

for e in EV:
    t, ty, v = e['t'], e['type'], e.get('v', 1.)
    if any(s[0] <= t < s[1] for s in SIL) and ty not in ('tick', 'chord'): continue
    if ty == 'key': add(fol, key(), t, .16 * v, rng.uniform(-.3, .3))
    elif ty == 'enter': add(fol, key(), t, .22, 0); add(fol, thump(150, .1), t, .12, 0)
    elif ty == 'click': add(fol, clk(bool(e.get('big'))), t, .26 if e.get('big') else .2, .2)
    elif ty == 'tick': add(fol, tickc(), t, .07 * v, .1)
    elif ty == 'tap': add(fol, pulse(900, .03, .25, .012) * .8, t, .05 * v, 0)
    elif ty == 'qmark': add(fol, pulse(700, .08, .25, .04), t, .16, 0); add(fol, pulse(1050, .12, .25, .06), t + .09, .16, 0)
    elif ty == 'jump': add(fol, pulse(280, .14, .25, .06, 760), t, .22, 0)
    elif ty == 'land': add(fol, pulse(190, .12, .25, .05, 90) * .8, t, .24 * v, 0); add(fol, thump(90, .18), t, .14 * v, 0)
    elif ty == 'pop': add(fol, pop(), t, .16, 0)
    elif ty in ('throw',): add(fol, whoosh(.25, 900, 5200), t, .14, .3)
    elif ty == 'recv': add(fol, pop(300), t, .1, -.4)
    elif ty == 'glance': add(fol, tickc(), t, .05, 0)
    elif ty == 'whoosh': add(fol, whoosh(.55, 300, 7000), t, .3 if t > 20 and t < 30 else .24, 0)
    elif ty == 'socket': add(fol, clk(), t, .12, -.3 + .08 * e['i']); add(fol, thump(110, .12), t, .1, 0)
    elif ty == 'warn': add(fol, pulse(620, .12, .25, .06), t, .16, 0); add(fol, pulse(460, .2, .25, .1), t + .13, .16, 0)
    elif ty == 'sweat': add(fol, pulse(1500, .05, .25, .02, 900), t, .08, .3)
    elif ty == 'job': add(fol, clk(), t, .1, -.2 + .2 * e['i'])
    elif ty == 'timeout': add(fol, thump(65, .5) * 1.0, t, .5, 0)
    elif ty == 'shatter': add(fol, shatter(), t, .3, 0)
    elif ty == 'alarm': add(fol, bell(1.0), t, .18, 0)
    elif ty == 'byte': add(fol, clk(), t, .08, 0)
    elif ty == 'ding': add(fol, glass(hz(88)), t, .12, 0); add(fol, glass(hz(95), .5), t + .12, .09, 0)
    elif ty == 'ghost': add(fol, pulse(300, .35, .25, .2, 130) * .8, t, .16, 0)
    elif ty == 'accent': add(fol, glass(hz(91), .5), t, .06, 0)
for s in [GAP1]: fol[int(s[0] * SR):int(s[1] * SR)] = 0
fol[int(FREEZE[0] * SR):int(FREEZE[1] * SR)] = 0

# ─────────── Nền phòng (yên); = 0 trong khoảng đóng băng ───────────
room = lp(brown(DUR), 220)[:N] * .010 + lp(noise(DUR), 700)[:N] * .002
amb[:, 0] = room; amb[:, 1] = np.roll(room, 37)
amb[int(FREEZE[0] * SR):int(FREEZE[1] * SR)] = 0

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
z = mix[int((FREEZE[0] + .05) * SR):int((FREEZE[1] - .05) * SR)]
g1 = mix[int((GAP1[0] + .05) * SR):int((GAP1[1] - .05) * SR)]
print(f'mix.wav {DUR}s · đóng băng {FREEZE[0]:.2f}–{FREEZE[1]:.2f}s max {np.abs(z).max():.2e} · im lặng #1 {GAP1[0]:.2f}–{GAP1[1]:.2f}s max {np.abs(g1).max():.2e}')
