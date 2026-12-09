"""mix.py — EXP-06 (dataviz): sonification + foley giấy/bút chì + lời đọc Hải Đăng → out/mix.wav
Chạy: "$LIB/.venv/bin/python" video/mix.py   (sau tools/prepare.py và core/render/events.mjs)
Mọi âm thanh tổng hợp bằng code (không dùng sample ngoài). 90 BPM (1/32 = 2 khung ở 24 fps).
Sonification: mỗi dấu dữ liệu là một "plonk" (sin + FM, chỉ số FM tăng theo giá trị); cao độ theo giá trị, thấp thì khớp thang ngũ cung Rê trưởng.
Cấu trúc (TREATMENT §6): trang 1 (vấn đề) hợp âm Rê thứ, nhạc thưa; ENOSPC = lặng thật rồi cú va; từ nhịp 10 sang Rê trưởng, nốt dịu;
đường bị chặn = nốt lặp ở một cao độ; lặng thật thứ hai trước câu chốt."""
import json, os, sys
import numpy as np, soundfile as sf, soxr
LIB = os.environ.get('LIB', os.path.expanduser('~/lemo-opuscar')); sys.path.insert(0, LIB)
from core.audio import sfx
from core.audio.sfx import SR, bp, lp, hp, noise, add, compress, limit
from core.audio import sampler as S
D = os.path.dirname(os.path.abspath(__file__)); EP = os.path.dirname(D)
OUT = os.environ.get('OUT', os.path.join(D, 'out')); os.makedirs(OUT, exist_ok=True)
TLJ = json.load(open(os.path.join(D, 'timeline.json'))); K = TLJ['K']
EVJ = json.load(open(os.path.join(D, 'events.json'))); E = EVJ['ev']; DUR = TLJ['dur']
C = next(e for e in E if e['type'] == 'cues'); S1, S2 = C['S1'], C['S2']
VOJ = json.load(open(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.json')))
NS = int(round(DUR * SR)); rng = np.random.default_rng(116); S.seed(2026116)
mus = np.zeros((NS, 2), np.float32); fol = np.zeros((NS, 2), np.float32); room = np.zeros((NS, 2), np.float32); vo = np.zeros((NS, 2), np.float32)
tt = lambda d: np.arange(int(round(d * SR))) / SR
db = lambda x: 10 ** (x / 20)
def put(buf, x, t, g=1., pan=0.):
    if 0 <= t < DUR: add(buf, np.asarray(x, np.float32), t, g, pan)
def quiet(t): return S1[0] <= t < S1[1] or S2[0] <= t < S2[1]
mtof = lambda m: 440.0 * 2 ** ((m - 69) / 12)
PENT_D = [0, 2, 4, 7, 9]                      # Rê trưởng ngũ cung
def snap(m, root=62):                          # khớp nốt thấp vào thang ngũ cung
    o = (m - root) // 12 * 12; r = (m - root) % 12
    return root + o + min(PENT_D + [12], key=lambda p: abs(p - r))
def plonk(v, soft=0., dur=.45):                # v 0..1: gỗ → kim loại (chỉ số FM tăng theo v)
    m = 62 + v * 24; m = snap(m) if v < .55 else m; f = mtof(m); t = tt(dur)
    idx = .4 + 3.2 * v; env = np.exp(-t / (dur * .28)) * np.minimum(1, t / .004)
    x = np.sin(2 * np.pi * f * t + idx * np.sin(2 * np.pi * f * 2.01 * t) * np.exp(-t / .12)) * env
    return x * (.5 - .22 * soft)
def tone(f, d, a=.5, h2=.15, att=.004, rel=.05):
    t = tt(d); x = (np.sin(2 * np.pi * f * t) + h2 * np.sin(4 * np.pi * f * t)) * a
    return x * np.minimum(1, t / att) * np.minimum(1, np.maximum(0, (d - t)) / rel)
def scratch(d, lo=1800, hi=6500, a=.28):       # nét bút chì trên giấy
    x = bp(noise(d), lo, hi) * a; t = tt(d); return x * np.minimum(1, t / .02) * np.minimum(1, (d - t) / .05)
def paper(d, a=.35):
    x = bp(noise(d), 400, 4200) * a; u = tt(d) / d; return x * np.sin(np.pi * u) ** 1.2
def tick(f=2600, a=.45):
    n = int(.012 * SR); return bp(noise(.012), f * .6, f * 1.6) * np.linspace(1, 0, n) * a
def thud(f=70, d=.5, a=.9):
    t = tt(d); fr = f * (1 + 1.2 * np.exp(-t / .03)); return np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t / .12) * a + lp(noise(d), 400) * np.exp(-t / .05) * .25

# ───────── nhạc: hợp âm theo trang; mỗi trang một vòng, pad + nốt đệm thưa
B = lambda i: K[f'beat{i}']
BEAT = 60 / 90
PROG_MIN = [(50, 53, 57), (46, 50, 53), (53, 57, 60), (45, 49, 52)]            # Dm Bb F A
PROG_MAJ = [(50, 54, 57), (47, 50, 54), (55, 59, 62), (45, 49, 52)]            # D Bm G A
def pad(chord, d, a=.16):
    t = tt(d); x = np.zeros(len(t))
    for m in chord:
        for dt in (-.07, .07): x += np.sin(2 * np.pi * mtof(m) * (1 + dt / 100) * t) + .3 * np.sin(2 * np.pi * mtof(m) * 2 * t) * .5
    x = lp(x, 1400) * (a / 3); return x * np.minimum(1, t / .6) * np.minimum(1, (d - t) / .8)
def bar_starts(t0, t1, n=4): return np.arange(t0, t1, BEAT * n)
def play(t, x, g=1., pan=0.):
    if not quiet(t): put(mus, x, t, g, pan)
t_maj = B(10) - .2
for j, t0 in enumerate(bar_starts(0, DUR - 3.5)):
    ch = (PROG_MAJ if t0 >= t_maj else PROG_MIN)[j % 4]
    play(t0, pad(ch, BEAT * 4 + .6, .12 if t0 < B(3) else .16), 1., 0)
    if B(2) < t0 < B(15):
        for i, m in enumerate([ch[0] + 12, ch[2], ch[1] + 12, ch[2]]):
            if t0 >= t_maj: play(t0 + i * BEAT, plonk((m - 50) / 30, 1, .55), .35, -.2 + .13 * i)
            elif i % 2 == 0: play(t0 + i * BEAT, plonk((m - 50) / 40, 1, .5), .3, -.2 + .13 * i)
# nhịp đập mềm từ trang 3 (trang 7: 100 chấm) đến hết trang 4; sang trang 2 giữ thưa
def kick(): t = tt(.3); f = 55 + 70 * np.exp(-t / .03); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / .1) * .55
for t0 in np.arange(B(7), B(9) - .1, BEAT):
    play(t0, kick(), .5, 0); play(t0 + BEAT / 2, lp(hp(noise(.07), 5000), 9000) * np.exp(-tt(.07) / .02) * .12, .6, .2)

# ───────── sự kiện hình → âm
last_ratchet = None
for e in E:
    ty, t = e['type'], e['t']
    if ty == 'row': put(fol, scratch(.16, a=.2), t, .8, -.15)
    elif ty == 'tap': put(fol, tick(2200, .35), t, .8, .2); play(t, plonk(e['v']), .5, .15)
    elif ty == 'fill': put(fol, lp(noise(e['d']), 700) * np.sin(np.pi * tt(e['d']) / e['d']) ** 2 * .12, t, 1, 0)
    elif ty == 'plonk': play(t, plonk(e['v'], e.get('soft', 0)), 1., 0)
    elif ty == 'rule': put(fol, scratch(.45, 900, 3500, .22), t, .8, 0)
    elif ty == 'ratchet': put(fol, tick(1500 + 400 * e['i'], .6) + tick(3200, .25), t, .9, 0)
    elif ty == 'morph': put(fol, paper(1.0, .3), t, .9, 0)
    elif ty == 'hit': put(fol, tone(880, .25, .3), t, .6, 0)
    elif ty == 'tear':
        x = paper(.42, .5) + hp(noise(.42), 3000) * np.linspace(.5, 0, int(.42 * SR)) * .35; put(fol, x, t, 1.0, 0)
    elif ty == 'impact': put(fol, thud(55, .8, 1.0), t, 1.0, 0); put(mus, tone(mtof(38), 1.8, .35, .3, .01, .5), t, .8, 0)
    elif ty == 'tick': put(fol, tick(2500 + 40 * (e['i'] % 10), .22), t, .5, -.3 + .06 * (e['i'] % 10))
    elif ty == 'err': put(fol, scratch(.9, 800, 3000, .2), t, .9, .2)
    elif ty == 'bump': put(fol, thud(110, .3, .55), t, .9, 0)
    elif ty == 'cross': put(fol, scratch(.18, 1500, 5500, .32), t, .9, .1)
    elif ty == 'stamp': put(fol, sfx.clack(.9, .55), t, .8, 0)
    elif ty == 'merge': put(fol, paper(.7, .4), t, .9, 0)
    elif ty == 'flip': put(fol, sfx.clack(.6, .8), t, .9, 0)
    elif ty == 'ring': put(fol, scratch(.45, 1200, 5000, .25), t, .8, 0)
    elif ty == 'cap': put(fol, sfx.clack(1.1, .5), t, .9, .1); play(t, plonk(.25, 1), .7, .1); play(t + BEAT / 2, plonk(.25, 1), .5, .1); play(t + BEAT, plonk(.25, 1), .4, .1)   # đường bị chặn = nốt lặp
    elif ty == 'warn': put(fol, tone(740, .15, .3), t, .7, 0); put(fol, tone(554, .22, .3), t + .2, .7, 0)
    elif ty == 'strike': put(fol, scratch(.55, 1000, 4500, .3), t, .8, 0)
    elif ty == 'split': put(fol, sfx.clack(.8, .6), t, .8, 0)
    elif ty == 'write': put(fol, scratch(1.6, 1400, 5200, .18), t, .8, 0)
    elif ty == 'pan': put(fol, paper(e['d'], .3), t, .9, 0)
    elif ty == 'standby': put(mus, tone(mtof(74), 1.6, .3, .25, .01, .8), t, .8, 0)
def silence(buf, a, b, fade=.03):
    i0, i1 = int(a * SR), int(b * SR); f = int(fade * SR); buf[i0:i0 + f] *= np.linspace(1, 0, f)[:, None]; buf[i0 + f:i1] = 0
for a, b in [S1, S2]: silence(fol, a, b - .02, .03)

# ───────── tiếng phòng + lời đọc
rt = lp(rng.standard_normal(NS), 800) * .006 + lp(rng.standard_normal(NS), 120) * .01
room[:, 0] += rt; room[:, 1] += np.roll(rt, 311)
room = S.room(room, size=.3, mix=.2)
vo_m = np.zeros(NS, np.float32)
for b in VOJ['beats']:
    y, sr = sf.read(os.path.join(EP, 'assets', 'audio', 'vo.vi', f"beat_{b['beat']:02d}.wav")); y = y.astype(np.float32)
    if y.ndim > 1: y = y.mean(1)
    y = soxr.resample(y, sr, SR); i = int(b['start'] * SR); vo_m[i:i + len(y)] += y[:NS - i]
vo_m = hp(vo_m, 70); vo_m = compress(vo_m / (np.abs(vo_m).max() + 1e-9) * .8, thr=.2, ratio=3.0, att=.004, rel=.1)
vo[:, 0] = vo_m; vo[:, 1] = vo_m; vo = vo * .85 + S.room(vo, size=.2, mix=.1) * .15
env = np.convolve(np.abs(vo_m), np.ones(int(.05 * SR)) / int(.05 * SR), 'same'); on = (env > .02).astype(np.float32)
att, rel = int(.06 * SR), int(.35 * SR); dk = np.zeros(NS, np.float32); g = 0.
for j in range(0, NS, 240):
    tg = on[j]; g += (tg - g) * (240 / att if tg > g else 240 / rel); dk[j:j + 240] = g
mus = mus * (1 - (1 - db(-12)) * dk)[:, None]
for a, b in [S1, S2]: silence(mus, a, b, .12)
rms = lambda x: float(np.sqrt(np.mean(x[np.abs(x).max(1) > 1e-4] ** 2))) if np.any(np.abs(x) > 1e-4) else 1.
vr, mr, fr = rms(vo), rms(mus), rms(fol)
mix = vo + mus * (vr / mr) * db(-9.5) + fol * (vr / fr) * db(-12) + room
mix = np.stack([limit(mix[:, c], .95) for c in range(2)], 1)
sf.write(os.path.join(OUT, 'mix.wav'), mix[:NS].astype(np.float32), SR)
st = os.path.join(OUT, 'stems'); os.makedirs(st, exist_ok=True)
for nme, x in [('vo', vo), ('music', mus * (vr / mr) * db(-9.5)), ('foley', fol * (vr / fr) * db(-12)), ('room', room)]: sf.write(os.path.join(st, nme + '.wav'), x[:NS].astype(np.float32), SR)
print('rms vo/music/foley dB', round(20 * np.log10(vr), 1), round(20 * np.log10(mr), 1), round(20 * np.log10(fr), 1), 'peak', float(np.abs(mix).max()))
