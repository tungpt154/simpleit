"""mix.py — EXP-03 (thermal-camera): nhạc 96 BPM La thứ (sample CC0: vibraphone, glockenspiel, harp, marimba, cello, violin, timpani) thưa và lạnh + âm máy ảnh nhiệt (quạt, vạch quét, bíp khoá, clack màn chắn, cảnh báo 2 âm)
+ tiếng phòng + lời đọc Hải Đăng → out/mix.wav. Chạy: "$LIB/.venv/bin/python" video/mix.py (sau tools/prepare.py và core/render/events.mjs). Khoảng lặng thật: S1 trước "search" (nhịp 6), S2 trước nhịp 9."""
import json, os, sys
import numpy as np, soundfile as sf, soxr
LIB = os.environ.get('LIB', os.path.expanduser('~/lemo-opuscar')); sys.path.insert(0, LIB)
from core.audio.sfx import SR, bp, lp, hp, noise, add, compress, limit
from core.audio import sampler as S, pluck as PL
D = os.path.dirname(os.path.abspath(__file__)); EP = os.path.dirname(D)
OUT = os.environ.get('OUT', os.path.join(D, 'out')); os.makedirs(OUT, exist_ok=True)
TLJ = json.load(open(os.path.join(D, 'timeline.json'))); K = TLJ['K']
EVJ = json.load(open(os.path.join(D, 'events.json'))); E = EVJ['ev']; DUR = TLJ['dur']
C = next(e for e in E if e['type'] == 'cues'); S1, S2 = C['S1'], C['S2']
VOJ = json.load(open(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.json')))
NS = int(round(DUR * SR)); rng = np.random.default_rng(113); S.seed(2026113)
mus = np.zeros((NS, 2), np.float32); fol = np.zeros((NS, 2), np.float32); room = np.zeros((NS, 2), np.float32); vo = np.zeros((NS, 2), np.float32)
tt = lambda d: np.arange(int(d * SR)) / SR
db = lambda x: 10 ** (x / 20)
dec = lambda d, tau: np.exp(-tt(d) / tau)
def put(buf, x, t, g=1., pan=0.):
    if 0 <= t < DUR: add(buf, np.asarray(x, np.float32), t, g, pan)

# ───────── nhạc (96 BPM, La thứ)
BEAT = 60 / 96; BAR = 4 * BEAT
def quiet(t): return S1[0] <= t < S1[1] or S2[0] <= t < S2[1]
def note(inst, t, m, d, v, pan=0., g=1.):
    if quiet(t): return
    put(mus, S.note(inst, m, d, v), t, g, pan)
def bar_grid(t0, t1): return np.arange(t0, t1 - .2, BAR)
A2, E3, A3, C4, E4, A4, C5, E5, A5, G4, F4, D4 = 45, 52, 57, 60, 64, 69, 72, 76, 81, 67, 65, 62
# A (hook): một nốt vibraphone mỗi 2 nhịp, cello A2 thưa; không giai điệu
for j, t0 in enumerate(bar_grid(0, K['beat2'])):
    if j % 2 == 0: note('vibraphone', t0 + BEAT, [A4, E5][j // 2 % 2], 1.6, .42, .2, .9)
    note('cellos_pizz', t0, A2, .8, .5, -.1, .9)
# B (bảng số): glockenspiel thưa; mỗi hàng bảng một nốt lên
for j, t0 in enumerate(bar_grid(K['beat2'], K['beat4'])):
    for i, m in enumerate([A4, C5, E5, C5]): note('glockenspiel', t0 + i * BEAT, m + 12, .5, .3, .3, .8)
    note('cellos_pizz', t0, [A2, F4 - 24, G4 - 24, A2][j % 4], .8, .55, -.1, .9)
for m, t in zip([A4, C5, E5, A5], [K['b3_1000'], K['b3_row2'], K['b3_row3'], K['b3_row4']]): note('vibraphone', t + .05, m, 1.2, .5, .1, .9)
# C (quét lặp): nhịp tim timpani nhẹ tăng dần + cello dài
note('cellos', K['beat4'] + .1, A2, 5.0, .45, 0, .9)
for j, t in enumerate(np.arange(K['beat4'] + .3, K['beat5'] - .1, BEAT)): note('timpani', t, 33, .6, .22 + .035 * j, 0, .9)
# D (SCAN): dây trầm giữ, vibraphone thưa
note('cellos', K['beat5'] + .1, A2, 7.0, .42, 0, .9); note('cellos', K['beat5'] + .1, E3, 7.0, .3, 0, .9)
for t, m in zip([K['b5_ex'], K['b5_scan'], K['b5_toan']], [A4, G4, E4]): note('vibraphone', t + .05, m, 1.0, .38, .2, .9)
# E (SEARCH): một hợp âm ấm duy nhất khi bộ theo dõi nhảy tới ô; harp rải
tS = K['b6_search'] + .55
for j, m in enumerate([57, 61, 64, 69, 73]): note('harp', tS + j * .08, m, 2.0, .5, -.2 + .1 * j, .9)
note('violins', tS, 64, 4.0, .3, 0, .9); note('cellos', tS, A2, 4.5, .4, 0, .9)
note('glockenspiel', K['b6_vai'] + .02, 'A5', 1.4, .45, .2, .8)
# F (bảng nhỏ, chi phí index): marimba + vibraphone thưa
for j, t0 in enumerate(bar_grid(K['beat7'], K['beat9'] - .2)):
    note('marimba', t0, [A3, C4, D4, E4][j % 4], .6, .45, -.3, .9); note('vibraphone', t0 + 2 * BEAT, [E5, G4 + 12, F4 + 12, E5][j % 4], .8, .3, .3, .8)
# G (hai bẫy): cello thấp; glockenspiel khi hai khung
note('cellos', K['beat9'] + .1, A2, 4.0, .4, 0, .9); note('cellos', K['b9_mot'], 41, 3.4, .35, 0, .9)
note('glockenspiel', K['b9_kh'] + .02, 'E6', 1.4, .45, .2, .8)
# H (gợi ý): hợp âm La trưởng lên
tH = K['b10_explain'] - .1
for j, m in enumerate([57, 61, 64, 69, 73]): note('harp', tH + j * .07, m, 2.2, .45, -.1 + .05 * j, .9)
note('cellos', tH, A2, 3.2, .45, 0, .9); note('violins', tH, 69, 3.2, .3, 0, .9); note('glockenspiel', tH + .2, 'A5', 1.6, .4, .1, .8)
note('vibraphone', K['beat11'] + .1, E5, 2.0, .3, .1, .9)

# ───────── âm console (một họ: sin + họa âm 2, cạnh mềm)
def tone(f, d, a=.5, h2=.18, att=.006, rel=.05):
    t = tt(d); x = (np.sin(2 * np.pi * f * t) + h2 * np.sin(4 * np.pi * f * t)) * a
    return x * np.minimum(1, t / att) * np.minimum(1, (d - t) / rel)
def seq(parts):
    L = max(o + len(x) / SR for o, x in parts); y = np.zeros(int(L * SR) + 1)
    for o, x in parts: i = int(o * SR); y[i:i + len(x)] += x
    return y
def t_clear(): return seq([(0, tone(880, .22, .5)), (.09, tone(1318, .32, .4, rel=.15))]) * .8
def t_refuse():
    t = tt(.42); f = 118 + 6 * np.sin(2 * np.pi * 14 * t); x = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * .22 + np.sin(2 * np.pi * np.cumsum(f) / SR) * .35
    return lp(x, 900) * np.minimum(1, t / .01) * np.minimum(1, (.42 - t) / .1) * .9
def t_miss(): return tone(1500, .06, .25, .1, .002, .03) * .8
def t_beep(i): return tone(660 * 2 ** (i * 2 / 12 * 1.5), .12, .4, .2, .004, .04)
def t_chip():
    x = bp(rng.standard_normal(int(.004 * SR)), 2500, 8000) * np.linspace(1, 0, int(.004 * SR))
    return np.pad(x * 1.2, (0, int(.2 * SR) - len(x))) + np.pad(tone(1760, .12, .2, .1, .003, .06), (0, int(.08 * SR)))
def t_stamp():
    n = int(.25 * SR); x = np.zeros(n); x[:int(.01 * SR)] += bp(rng.standard_normal(int(.01 * SR)), 300, 3000) * 1.0; x += np.sin(2 * np.pi * 150 * tt(.25)) * dec(.25, .05) * .8
    return x + np.pad(tone(1200, .09, .18), (0, n - int(.09 * SR)))
def t_flag(): return seq([(0, tone(660, .16, .4)), (.2, tone(494, .22, .4, rel=.1))]) * .7
def t_alarm(): return seq([(0, tone(740, .15, .5)), (.19, tone(554, .15, .5)), (.38, tone(740, .15, .5)), (.57, tone(554, .3, .5, rel=.15))]) * .8
def t_relay():
    x = np.zeros(int(.12 * SR))
    for o in (0, .04):
        i = int(o * SR); c = bp(rng.standard_normal(int(.005 * SR)), 1800, 7000) * np.linspace(1, 0, int(.005 * SR)); x[i:i + len(c)] += c * 1.3
        r = np.sin(2 * np.pi * 2300 * tt(.05)) * dec(.05, .012) * .4; x[i:i + len(r)] += r
    return x * .7
def t_lock():
    n = int(.5 * SR); x = np.zeros(n); b = bp(rng.standard_normal(int(.008 * SR)), 1500, 6000) * np.linspace(1, 0, int(.008 * SR)); x[:len(b)] += b * 1.5
    x += np.sin(2 * np.pi * 95 * tt(.5)) * dec(.5, .09) * .9 + np.sin(2 * np.pi * 1450 * tt(.5)) * dec(.5, .02) * .3
    return x * .8
def t_standby():
    d = 1.2; t = tt(d); f = 520 * np.exp(-t * 1.4); return np.sin(2 * np.pi * np.cumsum(f) / SR) * dec(d, .6) * .22 * np.minimum(1, t / .02)
def t_sweep(d):
    n = int(d * SR); t = tt(d); u = t / d; f = 3200 - 2400 * u
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * .12 + bp(rng.standard_normal(n), 800, 6000) * .25) * np.sin(np.pi * u) ** 1.5
def t_servo(d):
    n = int(d * SR); t = tt(d); u = t / d; f = 240 + 260 * np.sin(np.pi * u) ** .8
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * .12 + lp(rng.standard_normal(n), 1500) * .06) * np.minimum(1, t / .08) * np.minimum(1, (d - t) / .12)
def t_scan(d):
    n = int(d * SR); t = tt(d)
    return (np.sin(2 * np.pi * 120 * t) * .12 + np.sin(2 * np.pi * 240 * t) * .05 + bp(rng.standard_normal(n), 180, 1400) * .08) * np.minimum(1, t / .08) * np.minimum(1, (d - t) / .2)
for e in E:
    ty, t = e['type'], e['t']
    if ty == 'clear': put(fol, t_clear(), t, 1.0, 0)
    elif ty == 'refuse': put(fol, t_refuse(), t, .9, 0)
    elif ty == 'miss': put(fol, t_miss(), t, .8, -.1)
    elif ty == 'beep': put(fol, t_beep(e['i']), t, .8, 0)
    elif ty == 'chip': put(fol, t_chip(), t, .55, .15)
    elif ty == 'stamp': put(fol, t_stamp(), t, .7, 0)
    elif ty == 'flag': put(fol, t_flag(), t, .9, 0)
    elif ty == 'alarm': put(fol, t_alarm(), t, .9, 0)
    elif ty == 'relay': put(fol, t_relay(), t, .9, .1)
    elif ty == 'lock': put(fol, t_lock(), t, 1.0, 0)
    elif ty == 'standby': put(fol, t_standby(), t, .8, 0)
    elif ty == 'sweep': put(fol, t_sweep(e['d']), t, .9, 0)
    elif ty == 'servo': put(fol, t_servo(max(.4, e['d'])), t, .9, 0)
    elif ty == 'scanOn': put(fol, t_scan(max(.3, e['d'] + .3)), t - .05, .8, 0)
    elif ty == 'clack': put(fol, t_relay(), t, 1.0, 0); put(fol, t_lock() * .5, t + .02, .7, 0)
    elif ty == 'tick': put(fol, t_miss(), t, .9, .1)
# quạt máy ảnh nhiệt: tiếng ù nhỏ liên tục (tắt dần ở cuối); tiếng phòng
fan_d = DUR; ft = tt(fan_d)
fan = (lp(rng.standard_normal(len(ft)), 380) * .05 + np.sin(2 * np.pi * 118 * ft) * .012) * np.clip((DUR - 1.0 - ft) / 1.0, 0, 1)
put(fol, fan, 0, 1, 0)
# im lặng: nhạc + foley tắt, chỉ còn tiếng phòng và lời đọc
def silence(buf, a, b, fade=.04):
    i0, i1 = int(a * SR), int(b * SR); f = int(fade * SR); buf[i0:i0 + f] *= np.linspace(1, 0, f)[:, None]; buf[i0 + f:i1] = 0
for a, b in [S1, S2]: silence(fol, a, b - .02, .03)
rt = lp(rng.standard_normal(NS), 900) * .008 + lp(rng.standard_normal(NS), 150) * .014 + np.sin(2 * np.pi * 60 * np.arange(NS) / SR) * .0035
room[:, 0] += rt; room[:, 1] += np.roll(rt, 311)
room = S.room(room, size=.3, mix=.2)
# lời đọc
vo_m = np.zeros(NS, np.float32)
for b in VOJ['beats']:
    y, sr = sf.read(os.path.join(EP, 'assets', 'audio', 'vo.vi', f"beat_{b['beat']:02d}.wav")); y = y.astype(np.float32)
    if y.ndim > 1: y = y.mean(1)
    y = soxr.resample(y, sr, SR); i = int(b['start'] * SR); vo_m[i:i + len(y)] += y[:NS - i]
vo_m = hp(vo_m, 70); vo_m = compress(vo_m / (np.abs(vo_m).max() + 1e-9) * .8, thr=.2, ratio=3.0, att=.004, rel=.1)
vo[:, 0] = vo_m; vo[:, 1] = vo_m; vo = vo * .85 + S.room(vo, size=.2, mix=.1) * .15
# duck nhạc dưới lời; khoảng lặng thật cho nhạc
env = np.convolve(np.abs(vo_m), np.ones(int(.05 * SR)) / int(.05 * SR), 'same'); on = (env > .02).astype(np.float32)
att, rel = int(.06 * SR), int(.35 * SR); dk = np.zeros(NS, np.float32); g = 0.
for j in range(0, NS, 240):
    tg = on[j]; g += (tg - g) * (240 / att if tg > g else 240 / rel); dk[j:j + 240] = g
mus = mus * (1 - (1 - db(-14.5)) * dk)[:, None]
for a, b in [S1, S2]: silence(mus, a, b, .12)
rms = lambda x: float(np.sqrt(np.mean(x[np.abs(x).max(1) > 1e-4] ** 2))) if np.any(np.abs(x) > 1e-4) else 1.
vr, mr, fr = rms(vo), rms(mus), rms(fol)
mix = vo + mus * (vr / mr) * db(-9.2) + fol * (vr / fr) * db(-10) + room
mix = np.stack([limit(mix[:, c], .95) for c in range(2)], 1)
sf.write(os.path.join(OUT, 'mix.wav'), mix[:NS].astype(np.float32), SR)
st = os.path.join(OUT, 'stems'); os.makedirs(st, exist_ok=True)
for nme, x in [('vo', vo), ('music', mus * (vr / mr) * db(-9.2)), ('foley', fol * (vr / fr) * db(-10)), ('room', room)]: sf.write(os.path.join(st, nme + '.wav'), x[:NS].astype(np.float32), SR)
print('rms vo/music/foley dB', round(20 * np.log10(vr), 1), round(20 * np.log10(mr), 1), round(20 * np.log10(fr), 1), 'peak', float(np.abs(mix).max()))
