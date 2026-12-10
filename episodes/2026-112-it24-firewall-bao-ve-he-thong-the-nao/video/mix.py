"""mix.py — IT-24 (security-xray): nhạc 104 BPM Rê thứ (sample CC0: cello/violin pizzicato + spiccato, vibraphone, marimba, glockenspiel, timpani, harp) + âm console (sin + họa âm 2)
+ foley máy (động cơ chuyền, tiếng ồn đường hầm X-quang, rơ-le, servo) + tiếng phòng + lời đọc Hải Đăng → out/mix.wav
Chạy: "$LIB/.venv/bin/python" video/mix.py   (sau tools/prepare.py và core/render/events.mjs)
Cấu trúc nhạc (TREATMENT §6): mở = ostinato pizzicato thấp, không giai điệu → B thêm vibraphone → C spiccato 16 khi quét hàng → khoảng lặng 1 (trước "default deny")
→ D timpani + hạ âm → E thưa (vibraphone + marimba) → F pad violin + harp (vòng bao quanh) → G cello thấp, khoảng lặng 2 (trước ổ khoá) → H giải quyết lên Rê trưởng ở "một lớp bảo vệ"."""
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
NS = int(round(DUR * SR)); rng = np.random.default_rng(112); S.seed(2026112)
mus = np.zeros((NS, 2), np.float32); fol = np.zeros((NS, 2), np.float32); room = np.zeros((NS, 2), np.float32); vo = np.zeros((NS, 2), np.float32)
tt = lambda d: np.arange(int(d * SR)) / SR
db = lambda x: 10 ** (x / 20)
dec = lambda d, tau: np.exp(-tt(d) / tau)
def put(buf, x, t, g=1., pan=0.):
    if 0 <= t < DUR: add(buf, np.asarray(x, np.float32), t, g, pan)

# ───────── nhạc (104 BPM, Rê thứ)
BEAT = 60 / 104; BAR = 4 * BEAT
def quiet(t): return S1[0] <= t < S1[1] or S2[0] <= t < S2[1]
def note(inst, t, m, d, v, pan=0., g=1.):
    if quiet(t): return
    put(mus, S.note(inst, m, d, v), t, g, pan)
def bar_grid(t0, t1): return np.arange(t0, t1 - .2, BAR)
D2, A2, F2, C3, D3, E3, F3, G3, A3, Bb2 = 38, 45, 41, 48, 50, 52, 53, 55, 57, 46
CH = {'Dm': (50, 53, 57), 'Bb': (46, 50, 53), 'F': (53, 57, 60), 'A': (45, 49, 52), 'Gm': (43, 46, 50), 'D': (50, 54, 57)}
PROG = ['Dm', 'Bb', 'F', 'A']
# A 0–7.6: ostinato pizzicato (cello D2–A2), không giai điệu; một nốt vibraphone ở "3306"
for t0 in bar_grid(0, K['beat2']):
    for i, m in enumerate([D2, A2, D2, A2, D2, A2, F2, A2]): note('cellos_pizz', t0 + i * BEAT / 2, m + 12 * (i % 4 == 3), .35, .55 if i % 2 == 0 else .4, -.15, .9)
note('vibraphone', K['b1_3306'], 69, 1.2, .5, .3, .9); note('vibraphone', K['b1_fw'], 62, 1.2, .45, .3, .9)
# B 7.6–18.7: thêm vibraphone arpeggio, nhịp tựa trên rule/chip
for t0, ch in zip(bar_grid(K['beat2'], K['beat4']), PROG * 4):
    r, t3, f5 = CH[ch]
    for i, m in enumerate([r, f5, t3 + 12, f5]): note('vibraphone', t0 + i * BEAT, m + 12, .5, .42, .25, .9)
    note('cellos_pizz', t0, r - 12, .6, .6, -.1, .9); note('cellos_pizz', t0 + 2 * BEAT, f5 - 12, .5, .5, -.1, .9)
# C 18.7–27.1: quét hàng — spiccato 16 nhẹ nhấn nốt đầu; sau đó tăng dần
for j, t0 in enumerate(bar_grid(K['beat4'], K['beat5'])):
    r, t3, f5 = CH[PROG[j % 4]]
    for i in range(8): note('violins_spic', t0 + i * BEAT / 2, [r, t3, f5, t3 + 12][i % 4] + 12, .15, .3 + .08 * (i % 2 == 0) + .02 * j, .3 if i % 2 else -.3, .8)
    note('cellos_pizz', t0, r - 12, .6, .65, -.1, .9); note('cellos_pizz', t0 + 2 * BEAT, f5 - 12, .5, .55, -.1, .9)
# D 27.1–37.9: gói 3 → mặc định. Timpani + hạ âm ở "default deny"; vibraphone ở thẻ NIST
for j, t0 in enumerate(bar_grid(K['beat5'], K['beat6'])):
    r, t3, f5 = CH[PROG[j % 4]]
    note('cellos_pizz', t0, r - 12, .7, .65, -.1, .9); note('cellos_pizz', t0 + 2 * BEAT, f5 - 12, .6, .55, -.1, .9)
    if t0 > K['b5_dd'] - .1:
        for i, m in enumerate([r + 12, f5, t3 + 12, f5]): note('vibraphone', t0 + i * BEAT, m + 12, .6, .4, .25, .9)
note('timpani', K['b5_dd'] + .02, 38, 1.5, .8, 0, 1.0); note('cellos_pizz', K['b5_dd'] + .02, 26, 1.2, .8, 0, 1.0)
# E 37.9–47.3: thưa — marimba + vibraphone hai thẻ
for j, t0 in enumerate(bar_grid(K['beat6'], K['beat7'] - .2)):
    r, t3, f5 = CH[['Dm', 'Gm', 'Bb', 'A'][j % 4]]
    note('marimba', t0, r + 12, .6, .5, -.3, .9); note('marimba', t0 + 2 * BEAT, f5 + 12, .5, .42, .3, .9)
    note('vibraphone', t0 + BEAT, t3 + 24, .8, .3, .4, .8)
note('glockenspiel', K['b6_mohinh'] + .05, 'A5', 1.4, .5, .2, .8)
# F 47.3–53.1: pad violin + harp (vòng bao quanh); harp rải ở lúc vòng ngoài hiện
note('violins', K['beat7'] + .05, 62, 5.2, .35, 0, .9); note('violins', K['beat7'] + .05, 57, 5.2, .3, 0, .9); note('cellos', K['beat7'] + .05, 38, 5.4, .4, 0, .9)
for j, m in enumerate([62, 65, 69, 74, 77]): note('harp', K['b7_goi'] - .55 + j * .2, m, 1.2, .5, -.2 + j * .1, .8)
note('glockenspiel', K['b7_them'] + .02, 'D6', 1.2, .5, .1, .8)
# G 53.1–58.6: giới hạn — cello thấp kéo dài, timpani ở ổ khoá; khoảng lặng 2 ngay trước đó
note('cellos', K['beat8'] + .1, 38, 3.4, .45, 0, .9); note('cellos', K['beat8'] + .1, 45, 3.4, .35, 0, .9)
note('cellos', S2[1] + .02, 38, 1.4, .5, 0, .9); note('timpani', K['b8_dl'] + .85, 38, 1.8, .85, 0, 1.0)
for j, m in enumerate([62, 61, 59]): note('vibraphone', K['b8_kt'] + j * .45, m + 12, .9, .38, .2, .8)
# H 58.6–64.8: ghi nhớ — giải quyết lên Rê trưởng khi "một lớp bảo vệ"
note('cellos_pizz', K['beat9'] + .05, 38, .8, .6, -.1, .9)
for t, m in zip([K['b9_nho'] + .35, K['b9_khong'] - .15], [57, 62]): note('vibraphone', t, m + 12, .9, .45, .2, .9)
for j, m in enumerate([50, 54, 57, 62, 66]): note('harp', K['b9_lop'] - .15 + j * .07, m + 12, 1.8, .45, -.1 + .05 * j, .9)
note('cellos', K['b9_lop'] - .15, 38, 3.0, .5, 0, .9); note('violins', K['b9_lop'] - .15, 66, 3.0, .35, 0, .9)
note('glockenspiel', K['b9_lop'] + .2, 'D6', 1.8, .5, .1, .8)
# kết 64.76–69: bớt lớp
note('vibraphone', K['beat10'] + .1, 74, 2.0, .35, .1, .9); note('harp', K['beat10'] + .1, 57, 2.4, .4, -.1, .9)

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
# động cơ chuyền ở hook (giảm tốc rồi dừng với tiếng "thịch"), tiếng phòng + quạt máy
d = 6.2; t = tt(d); f = 70 * (1 - .45 * np.clip((t - 4) / 2, 0, 1)); belt_m = (np.sin(2 * np.pi * np.cumsum(f) / SR) * .12 + lp(rng.standard_normal(len(t)), 700) * .07) * np.minimum(1, t / .3) * np.clip(1 - (t - 5.0) / 1.2, 0, 1)
put(fol, belt_m, 0, 1, 0)
th = np.sin(2 * np.pi * 60 * tt(.4)) * dec(.4, .08) * .9; put(fol, th, 6.1, .9, 0)
# im lặng: nhạc + foley tắt, chỉ còn tiếng phòng và lời đọc
def silence(buf, a, b, fade=.04):
    i0, i1 = int(a * SR), int(b * SR); f = int(fade * SR); buf[i0:i0 + f] *= np.linspace(1, 0, f)[:, None]; buf[i0 + f:i1] = 0
for a, b in [S1, S2]: silence(fol, a, b - .02, .03)
rt = lp(rng.standard_normal(NS), 900) * .008 + lp(rng.standard_normal(NS), 150) * .014 + np.sin(2 * np.pi * 60 * tt(DUR))[:NS] * .0035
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
