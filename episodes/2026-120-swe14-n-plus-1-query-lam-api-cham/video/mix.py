"""mix.py — SWE-14 (pen-plotter): máy vẽ là nhịp + nhạc marimba/vibraphone/chuông (CC0) + nền phòng + lời đọc → out/mix.wav
Chạy: "$LIB/.venv/bin/python" video/mix.py   (sau tools/prepare.py và core/render/events.mjs)
Nhạc: 88 BPM, A dorian, thưa; bút chàm: marimba; bút đỏ: glockenspiel; bút đen: vibraphone. Lặng thật (digital zero) trước nhịp 7.
"""
import json, os, sys
import numpy as np, soundfile as sf
from scipy.signal import resample_poly
from scipy.ndimage import uniform_filter1d
LIB = os.environ.get('LIB', os.path.expanduser('~/lemo-opuscar')); sys.path.insert(0, LIB)
from core.audio import sampler as S
from core.audio.sfx import SR, t_, env_exp, bp, lp, hp, noise, norm, brown, add, compress, limit, whoosh, pop, clack, thump, click
D = os.path.dirname(os.path.abspath(__file__)); EP = os.path.dirname(D)
OUT = os.environ.get('OUT', os.path.join(D, 'out')); os.makedirs(OUT, exist_ok=True)
TL = json.load(open(os.path.join(D, 'timeline.json'))); K = TL['K']; DUR = TL['dur']
EV = json.load(open(os.path.join(D, 'events.json')))['ev']
N = int(round(DUR * SR)); BEAT = 60 / 88; BAR = 4 * BEAT
rng = np.random.default_rng(120); S.seed(2026120)
mus = np.zeros((N, 2)); mac = np.zeros((N, 2)); amb = np.zeros((N, 2)); vox = np.zeros((N, 2))
def play(inst, t, m, d, v, pan=0.0, g=1.0):
    if 0 <= t < DUR: add(mus, S.note(inst, m, d, v), t, g, pan)
# ───────── nhạc ─────────
CH = [(45, [69, 72, 76, 81]), (38, [69, 74, 78, 81]), (43, [67, 71, 74, 79]), (40, [67, 71, 76, 79])]   # Am | D | G | Em (A dorian)
def section(a, b, step, vel, inst='marimba', pat=(0, 1, 2, 3)):
    t = a; i = 0
    while t < b - .01:
        bar = int(t / BAR) % 4; play(inst, t, CH[bar][1][pat[i % len(pat)]], .5, vel, .1 * ((i % 3) - 1), .5); t += step; i += 1
def bass(a, b, vel=.45):
    t = a
    while t < b - .01: play('contrabass_pizz', t, CH[int(t / BAR) % 4][0], .9, vel, 0, .8); t += 2 * BEAT
play('vibraphone', .05, 81, 2.0, .4, 0, .6)
section(.7, K['H1_0'], BEAT, .34); bass(0, K['H1_0'])                                  # hook: thưa
section(K['H1_1'], K['d3_1'], BEAT, .28); bass(K['H1_1'], K['d3_1'], .45)             # nhịp 2 + viết định nghĩa
# bước ngoặt: đổi sang bút đỏ, không nhạc; chuông glockenspiel khi bút đỏ chạm giấy
play('glockenspiel', K['d1_0'] + .05, 88, 2.0, .5, 0, .7); play('glockenspiel', K['d1_1'] + .02, 83, 1.8, .4, 0, .6)
section(K['d1_1'] + .4, K['H3_0'], BEAT, .26, 'vibraphone', (0, 2, 1, 3)); bass(K['d1_1'] + .4, K['H3_0'], .4)
section(K['H3_1'], K['H5_0'], BEAT / 2, .28); bass(K['H3_1'], K['H5_0'], .5)           # nhịp 4: hai cột nét, móc đơn
section(K['H5_1'], K['H6_0'], BEAT, .27, 'marimba', (1, 3, 2, 0)); bass(K['H5_1'], K['H6_0'], .42)   # nhịp 5: một nét, hai nét
section(K['H6_1'], K['beat6_end'], BEAT / 2, .28); bass(K['H6_1'], K['beat6_end'], .5)   # nhịp 6
section(K['beat7'] + .3, K['H7_0'], BEAT, .24, 'vibraphone', (0, 1, 2, 3))             # nhịp 7: thưa
for j, m in enumerate([69, 72, 76, 81]): play('vibraphone', K['H7_1'] + .02 + j * .03, m, 3.2, .35, -.2 + .13 * j, .6)
play('glockenspiel', K['H7_1'] + .1, 93, 2.4, .35, 0, .5); play('marimba', K['dur'] - 2.4, 45, 2.4, .35, 0, .6)
mus[int((K['lamp0']) * SR):] *= 0.5
# lặng thật: trước nhịp 7 ("Theo mình"), nhạc + tiếng máy tắt hẳn (digital zero) trong khoảng nghỉ lời
SIL = (K['beat6_end'] + .02, K['beat7'] + .02)
# ───────── máy vẽ ─────────
spd = [e for e in EV if e['type'] == 'spd']
ts = np.array([e['t'] for e in spd]); vs = np.array([e['v'] for e in spd]); dn = np.array([e['dn'] for e in spd], float)
tt = np.arange(N) / SR; v = np.interp(tt, ts, vs); d = uniform_filter1d(np.interp(tt, ts, dn), int(.02 * SR)); v = uniform_filter1d(v, int(.03 * SR))
f = 90 + 520 * np.clip(v, 0, 1.2); ph = 2 * np.pi * np.cumsum(f) / SR
step = (np.sin(ph) + .5 * np.sin(2 * ph + 1) + .25 * np.sign(np.sin(3 * ph))) * np.clip(v * 4, 0, 1) * .05      # tiếng bước: cao độ theo tốc độ
scr = bp(noise(DUR + 1)[:N] if len(noise(DUR + 1)) >= N else np.pad(noise(DUR), (0, N)), 2200, 7500) * d * (v > .01) * .028   # bút cào giấy khi xuống
mac[:, 0] += step + scr; mac[:, 1] += np.roll(step, 7) + np.roll(scr, 31)
def nz(dd): return rng.standard_normal(int(round(dd * SR)))
def tick(vv=1., f0=2300): dd = .03; t = t_(dd); return (np.sin(2 * np.pi * f0 * t) * np.exp(-t / .005) + hp(nz(dd), 3000) * np.exp(-t / .003) * .4) * vv
def wood(vv=1., f0=1.): dd = .08; t = t_(dd); return (sum(a * np.sin(2 * np.pi * fr * f0 * t) * np.exp(-t / tau) for fr, a, tau in [(820, .6, .018), (1650, .4, .01), (2900, .25, .006)]) + hp(nz(dd), 2000) * np.exp(-t / .002) * .5) * vv
def buzz(vv=1.): dd = .07; t = t_(dd); return np.sin(2 * np.pi * 240 * t) * np.exp(-t / .03) * vv * .5
for e in EV:
    ty, t0 = e['type'], e['t']
    if ty == 'drop': add(mac, tick(.8, 2100), t0, .30, 0)
    elif ty == 'lift': add(mac, buzz(.6), t0, .22, 0)
    elif ty == 'dot': add(mac, tick(.45, 2800), t0, .12, rng.uniform(-.2, .2))
    elif ty == 'jump': add(mac, wood(.7, 1.1), t0, .30, 0)
    elif ty == 'feed': add(mac, whoosh(e['d'] if e['d'] > .2 else .4, .4), t0, .30, 0); add(mac, thump(.4, 90), t0, .2, 0)
    elif ty == 'clack': add(mac, clack(1.0, .6), t0, .30, 0.1 if e['drop'] else -.1)
    elif ty == 'lamp': add(mac, click(.7, .7), t0, .3, 0); add(mac, thump(.5, 60), t0, .25, 0)
room = lp(brown(DUR), 260)[:N]; room = room / (np.abs(room).max() + 1e-9) * .012; amb[:, 0] = room; amb[:, 1] = np.roll(room, 41)
hum = np.sin(2 * np.pi * 50 * tt) * .003 + np.sin(2 * np.pi * 100 * tt) * .0015; amb[:, 0] += hum; amb[:, 1] += hum
# ───────── lời đọc + mix ─────────
vv, vsr = sf.read(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.vi.wav'), dtype='float32')
if vv.ndim > 1: vv = vv.mean(1)
if vsr != SR: vv = resample_poly(vv, SR, vsr).astype('float32')
vv = compress(vv, .2, 3.0); vv = norm(vv, .9); vox[:len(vv), 0] = vv[:N]; vox[:len(vv), 1] = vv[:N]
env = uniform_filter1d(np.abs(vox[:, 0]), int(.12 * SR)); env = np.clip(env / (env.max() * .15 + 1e-9), 0, 1); env = uniform_filter1d(env, int(.25 * SR))
dm = 10 ** (-10 * env / 20); df = 10 ** (-6 * env / 20)
rms = lambda x: np.sqrt(np.mean(x[np.abs(x) > 1e-4] ** 2)) if np.any(np.abs(x) > 1e-4) else 1
mus *= (rms(vox[:, 0]) * 10 ** (-14 / 20)) / rms(mus[:, 0]); mac *= (rms(vox[:, 0]) * 10 ** (-22 / 20)) / rms(mac[:, 0])
i0, i1 = int(SIL[0] * SR), int(SIL[1] * SR); mus[i0:i1] = 0; mac[i0:i1] = 0; amb[i0:i1] = 0
mix = vox + mus * dm[:, None] + mac * df[:, None] + amb
mix[:, 0] = limit(mix[:, 0], .95); mix[:, 1] = limit(mix[:, 1], .95)
sf.write(os.path.join(OUT, 'mix.wav'), mix.astype('float32'), SR)
for nm, b in [('music', mus), ('machine', mac), ('voice', vox)]: sf.write(os.path.join(OUT, f'stem_{nm}.wav'), b.astype('float32'), SR)
print(f'mix.wav {DUR}s')
