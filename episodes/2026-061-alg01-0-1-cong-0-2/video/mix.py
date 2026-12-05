"""mix.py — ALG-01: nhạc (sample VCSL, CC0) + foley theo events.json + nền + lời đọc Hải Đăng → out/mix.wav
Chạy: "$LIB/.venv/bin/python" video/mix.py   (sau tools/prepare.py và core/render/events.mjs)
Nhạc theo TREATMENT §6: 96 BPM, Rê trưởng. Mở: cộng dần nốt marimba; Lặn: vibraphone; dải 0011 = glock 4 nốt/khối, khối nhanh dần
(chia nhỏ phách) và cụt ở nhát cắt; ĐÓNG BĂNG: mọi track = 0 (cả nền) tới bước ngoặt; Ngoặt: felt + sine rơi là âm đầu tiên;
True: một hợp âm D maj9 cùng một họ; kết: bớt dần tới còn một nốt.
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
N = int(round(DUR * SR)); BEAT = 60 / TL['bpm']; S16 = TL['s16']
rng = np.random.default_rng(61); S.seed(2026061)
mus = np.zeros((N, 2)); fol = np.zeros((N, 2)); amb = np.zeros((N, 2)); vox = np.zeros((N, 2))
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
FREEZE = next(e['t'] for e in EV if e['type'] == 'freeze'); TURN = K['beat7']; TRUE = K['b7_dugan']
OUTRO = K['beat10']


def play(inst, t, m, d, v, pan=0.0, g=1.0):
    add(mus, S.note(inst, m, d, v), t, g, pan)


def sine(f, d, tau): return np.sin(2 * np.pi * f * t_(d)) * env_exp(d, tau)

# ─────────── Nhạc ───────────
MOTIF = [62, 69, 76, 78]                                # D4 A4 E5 F#5
# Mở (1.875 → hết nhịp 2): sine trầm mỗi phách + marimba thêm một nốt mỗi ô nhịp
t = 1.875; bar = 0
while t < K['beat2_end'] + .2:
    for b in range(4):
        tb = t + b * BEAT
        if tb >= K['beat2_end'] + .2: break
        add(mus, sine(hz(38), .5, .12) * .5, tb, .5)
        for k in range(min(bar + 1, 4)):
            tn = tb + k * BEAT / 4
            if b % 2 == 0: play('marimba', tn, MOTIF[k], .2, .35 + .05 * k, -.2 + .13 * k, .55)
    t += 4 * BEAT; bar += 1
# Lặn (S4): vibraphone mềm, mỗi ô nhịp một hợp âm
CH = [[50, 54, 57, 61], [47, 50, 54, 57], [43, 50, 54, 59], [45, 49, 52, 57]]   # Dmaj7 Bm7 Gmaj7 A
t = K['beat3']; i = 0
while t < K['beat4'] - .2:
    for j, m in enumerate(CH[i % 4]): play('vibraphone', t + j * .02, m + 12, 2.2, .3, -.3 + .2 * j, .45)
    t += 4 * BEAT; i += 1
play('vibraphone_bowed', K['beat3'], 62, K['beat4'] - K['beat3'] - .3, .25, 0, .35)
# Dải 0011: mỗi khối 4 nốt (0 0 1 1 → D5 D5 A5 A5), khoảng nốt = khoảng khối / 4 ⇒ nhanh dần; cụt ở nhát cắt
blocks = [e for e in EV if e['type'] == 'block']
for k, e in enumerate(blocks):
    nxt = blocks[k + 1]['t'] if k + 1 < len(blocks) else K['b4_dung']
    step = (nxt - e['t']) / 4
    for q, m in enumerate([74, 74, 81, 81]):
        tq = e['t'] + q * step
        if tq < K['b4_dung']: play('glockenspiel', tq, m + 12 * (q > 1 and k > 9), .25, .45 + .03 * min(k, 10), .3 * (q - 1.5) / 1.5, .55)
for j, m in enumerate([50, 57, 62, 66]): play('vibraphone_bowed', K['b4_gandung'] - .3, m + 12, 1.3, .22, -.2 + .13 * j, .4)
# S6–S7: marimba móc đơn thưa, độ căng tăng (thêm G# Lydian), dừng tuyệt đối ở FREEZE
t = K['beat5']; n = 0
while t < FREEZE - .01:
    m = [62, 69, 74, 69][n % 4] + (12 if n % 8 > 5 else 0)
    play('marimba', t, m, .2, .22 + .2 * (t - K['beat5']) / (FREEZE - K['beat5']), .25 * ((n % 3) - 1), .5)
    if t > K['beat6'] and n % 4 == 0: play('vibraphone', t, 68 + 12, .6, .18, .3, .35)    # G#5: căng
    t += BEAT / 2; n += 1
# Ngoặt → True: một hợp âm cùng họ
for j, m in enumerate([62, 66, 69, 73, 76]):
    play('vibraphone', TRUE + j * .015, m, 2.8, .55, -.3 + .15 * j, .6); play('glockenspiel', TRUE + j * .03, m + 24, 1.2, .35, -.3 + .15 * j, .35)
play('vibraphone_bowed', TRUE, 62, K['beat9'] - TRUE, .3, 0, .4)
# S9–S10: motif sạch, nhẹ; S10 bớt dần (subtractive) tới còn một nốt ở outro
t = K['beat8']; n = 0
while t < OUTRO - .05:
    keep = 4 if t < K['beat9'] + 3 else 3 if t < K['beat9'] + 6 else 2 if t < OUTRO - 1.5 else 1
    if n % 4 < keep: play('marimba', t, MOTIF[n % 4] + 12, .2, .22, .25 * ((n % 4) - 1.5) / 1.5, .45)
    t += BEAT / 2; n += 1
play('glockenspiel', OUTRO + .1, 86, 1.6, .5, 0, .6); play('vibraphone_bowed', OUTRO + .1, 74, 2.6, .25, 0, .35)
# im lặng thật: mọi nhạc = 0 từ FREEZE tới TURN
mus[int(FREEZE * SR):int(TURN * SR)] = 0

# ─────────── Foley ───────────
def key(v=1.):
    d = .06; p = 1 + rng.uniform(-.08, .08)
    return norm(bp(noise(d), 1400 * p, 5200 * p) * env_exp(d, .004) + sine(180 * p, d, .012) * .45) * v
def felt(v=1., f=330): d = .09; return norm(sine(f, d, .018) + lp(noise(d), 1400) * env_exp(d, .006) * .7) * v
def glass(f, v=1., d=.5): return norm(sine(f, d, d * .35) + sine(2 * f, d, d * .18) * .35 + sine(2.76 * f, d, d * .1) * .2) * v
def whoosh(d=.3, lo=500, hi=4000, v=1.):
    x = bp(noise(d), lo, hi) * np.sin(np.pi * t_(d) / d) ** 1.5; return norm(x) * v
def glitch(v=1.):
    d = .18; tt = t_(d); sq = np.sign(np.sin(2 * np.pi * np.cumsum(900 * (1 - .8 * tt / d)) / SR))
    cr = np.repeat((np.round(noise(d) * 3) / 3)[::12], 12)[:len(tt)]
    return norm(sq * env_exp(d, .05) * .6 + bp(cr, 800, 7000) * env_exp(d, .03)) * v
def press():                                                 # felt mallet + sine trượt 55→40 Hz
    d = 2.4; tt = t_(d); f = 40 + 15 * np.exp(-tt / .35)
    return norm(np.sin(2 * np.pi * np.cumsum(f) / SR) * env_exp(d, .55) + lp(noise(d), 700) * env_exp(d, .012) * .9 + sine(140, d, .05) * .5)
def shimmer(d=1.4):
    x = whoosh(d, 3000, 9500) * .7
    for m, a in [(93, .25), (100, .18)]: x += np.sin(2 * np.pi * hz(m) * t_(d)) * np.sin(np.pi * t_(d) / d) ** 2 * a
    return norm(x)
def crt(): d = .5; tt = t_(d); f = 900 * np.exp(-tt / .12) + 120; return norm(np.sin(2 * np.pi * np.cumsum(f) / SR) * env_exp(d, .15) * .5 + whoosh(d, 300, 3000) * .5)
def cut():  d = .35; return norm(hp(noise(d), 3000) * env_exp(d, .02) + sine(hz(98), d, .08) * .6 + sine(hz(86), d, .2) * .4)
def thump(f=70): d = .3; return norm(sine(f, d, .08) + lp(noise(d), 260) * env_exp(d, .02) * .6)

for e in EV:
    t, ty, v = e['t'], e['type'], e.get('v', 1.)
    if FREEZE <= t < TURN: continue
    if ty == 'key': add(fol, key(), t, (.08 if t < 5.4 else .16) * v, rng.uniform(-.3, .3))
    elif ty == 'felt': add(fol, felt(f=hz(rng.choice([74, 78, 81, 86])) / 2), t, .14 * v, rng.uniform(-.2, .2))
    elif ty == 'digit': add(fol, bp(noise(.01), 2500, 9000) * env_exp(.01, .002), t, .07, rng.uniform(-.5, .5))
    elif ty == 'glitch': add(fol, glitch(), t, .22 * v, rng.uniform(-.4, .4))              # âm "lỗi": lệch, tản mát
    elif ty in ('expand', 'pull'): add(fol, whoosh(.28, 600, 4500), t - .1, .16 * v, 0)
    elif ty == 'dive': add(fol, whoosh(.8, 300, 7000), t, .3, 0)
    elif ty == 'pop': add(fol, glass(e.get('f', 700), d=.35), t, .12, 0)
    elif ty == 'tile': add(fol, felt(f=hz(62 + 2 * e['r'])), t, .1, -.35 + .1 * e['r'])
    elif ty == 'shimmer': add(fol, shimmer(e.get('d', 1.4)), t - .4, .1, 0)             # J: tiếng sáng tới trước ánh sáng
    elif ty == 'block': add(fol, glass(hz(86), d=.25), t, .06, 0)
    elif ty == 'cut': add(fol, cut(), t, .35, 0)
    elif ty == 'fall':
        for i in range(8): add(fol, thump(55 + 6 * i), t + .18 + i * .05, .08, rng.uniform(-.5, .5))
    elif ty == 'drop': add(fol, thump(90), t + .2, .18, 0); add(fol, glass(hz(81), d=.3), t + .2, .06, 0)
    elif ty == 'fly': add(fol, whoosh(.4, 800, 5000), t, .14, 0)
    elif ty == 'press': add(fol, press(), t, .5, 0)                                       # âm đầu tiên sau im lặng
    elif ty == 'true': add(fol, felt(f=hz(62)), t, .3, 0)
    elif ty == 'ding': add(fol, glass(hz(86), d=.6), t, .12 * v, 0)
    elif ty == 'crt': add(fol, crt(), t, .2, 0)
fol[int(FREEZE * SR):int(TURN * SR)] = 0

# ─────────── Nền: phòng yên; = 0 khi đóng băng ───────────
room = lp(brown(DUR), 220)[:N] * .010 + lp(noise(DUR), 700)[:N] * .002
amb[:, 0] = room; amb[:, 1] = np.roll(room, 37)
amb[int(FREEZE * SR):int(TURN * SR)] = 0

# ─────────── Lời đọc ───────────
v, vsr = sf.read(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.vi.wav'), dtype='float32')
if v.ndim > 1: v = v.mean(1)
if vsr != SR: v = resample_poly(v, SR, vsr).astype('float32')
v = compress(v, .2, 3.0) ; v = norm(v, .9)
vox[:len(v), 0] = v[:N]; vox[:len(v), 1] = v[:N]

# ducking: nhạc −8 dB, foley −4 dB dưới lời đọc (bao theo năng lượng lời)
envv = uniform_filter1d(np.abs(vox[:, 0]), int(.12 * SR)); envv = np.clip(envv / (envv.max() * .15 + 1e-9), 0, 1)
envv = uniform_filter1d(envv, int(.25 * SR))
dm = 10 ** (-10 * envv / 20); df = 10 ** (-6 * envv / 20)   # QA lần 3: lời ở hook bị át → duck sâu hơn STYLE (−8/−4)
rms = lambda x: np.sqrt(np.mean(x[np.abs(x) > 1e-4] ** 2)) if np.any(np.abs(x) > 1e-4) else 1
mus *= .20 / rms(mus[:, 0]) * (rms(vox[:, 0]) * 10 ** (-14 / 20)) / .20      # nhạc ≈ 14 dB dưới lời (TECHNIQUE §4 nói ~10; QA lần 3: hook khó nghe)
mix = vox + mus * dm[:, None] + fol * df[:, None] * .9 + amb
mix[:, 0] = limit(mix[:, 0], .95); mix[:, 1] = limit(mix[:, 1], .95)
sf.write(os.path.join(OUT, 'mix.wav'), mix.astype('float32'), SR)
for nm, b in [('music', mus), ('foley', fol), ('voice', vox)]: sf.write(os.path.join(OUT, f'stem_{nm}.wav'), b.astype('float32'), SR)
z = mix[int((FREEZE + .05) * SR):int((TURN - .05) * SR)]
print(f'mix.wav {DUR}s · im lặng {FREEZE:.2f}–{TURN:.2f}s max {np.abs(z).max() if len(z) else 0:.2e} (lời đọc kết thúc {K["beat6_end"]})')
