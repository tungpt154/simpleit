"""mix.py — SWE-11: nhạc (sample VCSL, CC0) + foley theo events.json + hum + lời đọc Hải Đăng → out/mix.wav
Chạy: "$LIB/.venv/bin/python" video/mix.py   (sau tools/prepare.py và core/render/events.mjs)
Nhạc theo TREATMENT §5: 84 BPM, D Mixolydian. Mỗi xung trên hình = một nốt (kênh 1 = D5, 2 = F#5, 3 = A5): trùng nhau thành hợp âm D,
tản ra thành mưa nốt. Khoảng lặng: nhạc + foley + hum = 0 (digital zero) từ dấu chéo nhịp 8 tới đầu nhịp 9 (chỉ còn lời).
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
rng = np.random.default_rng(117); S.seed(2026117)
mus = np.zeros((N, 2)); fol = np.zeros((N, 2)); amb = np.zeros((N, 2)); vox = np.zeros((N, 2))
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
B = lambda n: K[f'beat{n}']
E8 = K.get('b8_err', K['beat8_end'] - 1.5)
SIL = (E8 + .35, B(9) + .12)                       # khoảng lặng thật: chỉ còn lời

def sine(f, d, tau): return np.sin(2 * np.pi * f * t_(d)) * env_exp(d, tau)
def play(inst, t, m, d, v, pan=0.0, g=1.0):
    if 0 <= t < DUR: add(mus, S.note(inst, m, d, v), t, g, pan)
def zero(a, b):
    for x in (mus, fol, amb): x[int(a * SR):int(b * SR)] = 0

# ───────── Nhạc ─────────
D_MIX = [50, 52, 54, 55, 57, 59, 60]                       # D E F# G A B C (D Mixolydian, quãng 3)
play('glockenspiel', 0.05, 86, 1.6, .45, 0, .55)
tt = np.arange(N) / SR; dr = lp(brown(DUR), 90)[:N]; dr = dr / (np.abs(dr).max() + 1e-9) * .12
drone = (np.sin(2 * np.pi * 73.4 * tt) + .35 * np.sin(2 * np.pi * 146.8 * tt) + .12 * np.sin(2 * np.pi * 220.2 * tt))   # D2
env = np.clip(tt / 3, 0, 1) * np.clip((DUR - tt) / 3, 0, 1)
for c in (0, 1): mus[:, c] += (drone * .5 + dr) * env * .5
# ostinato thưa theo phách 84 BPM ở nhịp 1, 2, 3 (marimba D–A)
def ost(t0, t1, pat, inst='marimba', v=.22, oct=0):
    t = t0; n = 0
    while t < t1 - .05:
        m = pat[n % len(pat)]
        if m: play(inst, t, m + oct, .35, v, .2 * ((n % 3) - 1), .45)
        t += BEAT / 2; n += 1
ost(B(1), K['beat3_end'], [62, 0, 69, 0, 66, 0, 69, 0], 'marimba', .2)
# nhịp 4: mỗi cột một nốt đi lên (D E G A B D')
steps = [62, 64, 67, 69, 71, 74]
for i, ta in enumerate([e['t'] for e in EV if e['type'] == 'bar']): play('vibraphone', ta, steps[min(i, 5)], 1.4, .38, -.3 + .12 * i, .5)
# nhịp 5: hợp âm D khi ba xung trùng (do 'pulse' đảm nhiệm); nền: vibraphone giữ
play('vibraphone_bowed', B(5) + .1, 50, K['beat5_end'] - B(5), .26, 0, .4); play('vibraphone_bowed', B(5) + .1, 57, K['beat5_end'] - B(5), .2, -.2, .35)
# nhịp 6: mưa nốt (từ 'pulse'); marimba rải mềm sau khi tản
ost(K.get('b6_jit', B(6)) + 2.2, K['beat6_end'], [74, 0, 69, 0, 66, 0, 62, 0], 'marimba', .18)
# nhịp 7–8: nốt giữ + ostinato thưa
play('vibraphone_bowed', B(7) + .1, 54, K['beat7_end'] - B(7), .28, 0, .4)
ost(B(8), E8, [62, 0, 66, 0, 69, 0, 0, 0], 'marimba', .2)
# nhịp 9: hợp âm mở Dmaj9 (D A E F#) + motif nhẹ; outro: bớt còn một nốt
for j, m in enumerate([38, 45, 52, 57, 62, 66]): play('vibraphone', B(9) + .15 + j * .02, m, 4.6, .46, -.3 + .12 * j, .5)
play('glockenspiel', B(9) + .15, 86, 1.4, .4, 0, .5)
ost(B(9) + 2.6, B(10) - .3, [74, 0, 69, 0, 66, 0, 71, 0], 'marimba', .17)
play('glockenspiel', B(10) + .1, 86, 1.8, .45, 0, .55)
mus[int(B(10) * SR + 2.4 * SR):] *= 0.35
zero(*SIL)

# ───────── Foley ─────────
def blip(f=1400, v=1.): d = .05; return norm(sine(f, d, .012) + bp(noise(d), 2000, 6000) * env_exp(d, .006) * .3) * v
def tick(): d = .02; return norm(bp(noise(d), 2500, 9000) * env_exp(d, .003))
def relay(): d = .16; return norm(bp(noise(d), 700, 4000) * env_exp(d, .012) + sine(190, d, .03) * .5)
def sweep(d=.8, lo=300, hi=6000, rev=False):
    x = bp(noise(d), lo, hi) * np.sin(np.pi * t_(d) / d) ** 1.5
    return norm(x[::-1] if rev else x)
def knob(): d = .05; return norm(bp(noise(d), 1200, 5000) * env_exp(d, .005) + sine(240, d, .01) * .6)
def glass(f, d=.5): return norm(sine(f, d, d * .35) + sine(2 * f, d, d * .18) * .35 + sine(2.76 * f, d, d * .1) * .2)
def pluck(f, d=.55): return norm(sine(f, d, d * .3) + sine(2 * f, d, d * .12) * .4 + sine(3 * f, d, d * .08) * .15)
CHF = [hz(74), hz(78), hz(81)]                              # D5, F#5, A5
for e in EV:
    t, ty, v = e['t'], e['type'], e.get('v', 1.)
    if SIL[0] <= t < SIL[1] and ty not in ('lock',): continue
    if ty == 'pulse': add(fol, pluck(CHF[e['ch']]), t, .20 * v, [-.3, 0, .3][e['ch']])
    elif ty == 'cluster': add(fol, sine(73.4, .3, .1), t, .12, 0)
    elif ty == 'bar': add(fol, blip(900 + 90 * e.get('i', 0), 1), t, .1, 0)
    elif ty == 'stop': add(fol, relay(), t, .2, 0)
    elif ty in ('knob', 'sweep'): add(fol, sweep(e.get('d', .8), 300, 7000), t, .16, 0)
    elif ty == 'knobclick': add(fol, knob(), t, .13, rng.uniform(-.2, .2))
    elif ty == 'lock': add(fol, glass(hz(93), .8), t, .12, 0)
    elif ty == 'ding': add(fol, glass(hz(86), .6), t, .14, 0)
zero(*SIL)

# ───────── Nền hum ─────────
hum = np.sin(2 * np.pi * 100 * tt) * .004 + lp(brown(DUR), 220)[:N] * .008
amb[:, 0] = hum; amb[:, 1] = np.roll(hum, 31)
zero(*SIL)

# ───────── Lời đọc ─────────
v, vsr = sf.read(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.vi.wav'), dtype='float32')
if v.ndim > 1: v = v.mean(1)
if vsr != SR: v = resample_poly(v, SR, vsr).astype('float32')
v = compress(v, .2, 3.0); v = norm(v, .9)
vox[:len(v), 0] = v[:N]; vox[:len(v), 1] = v[:N]
envv = uniform_filter1d(np.abs(vox[:, 0]), int(.12 * SR)); envv = np.clip(envv / (envv.max() * .15 + 1e-9), 0, 1)
envv = uniform_filter1d(envv, int(.25 * SR))
dm = 10 ** (-10 * envv / 20); df = 10 ** (-6 * envv / 20)
rms = lambda x: np.sqrt(np.mean(x[np.abs(x) > 1e-4] ** 2)) if np.any(np.abs(x) > 1e-4) else 1
mus *= .20 / rms(mus[:, 0]) * (rms(vox[:, 0]) * 10 ** (-14 / 20)) / .20          # nhạc ≈ 14 dB dưới lời
mix = vox + mus * dm[:, None] + fol * df[:, None] * .9 + amb
mix[:, 0] = limit(mix[:, 0], .95); mix[:, 1] = limit(mix[:, 1], .95)
sf.write(os.path.join(OUT, 'mix.wav'), mix.astype('float32'), SR)
for nm, b in [('music', mus), ('foley', fol), ('voice', vox)]: sf.write(os.path.join(OUT, f'stem_{nm}.wav'), b.astype('float32'), SR)
z = (mus + fol + amb)[int((SIL[0] + .05) * SR):int((SIL[1] - .05) * SR)]
print(f'mix.wav {DUR}s · lặng nhạc/foley {SIL[0]:.2f}–{SIL[1]:.2f}s max {np.abs(z).max() if len(z) else 0:.2e}')
