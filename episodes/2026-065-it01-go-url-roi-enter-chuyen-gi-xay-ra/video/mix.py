"""mix.py — IT-01: nhạc (sample VCSL, CC0) + foley theo events.json + nền + lời đọc Hải Đăng → out/mix.wav
Chạy: "$LIB/.venv/bin/python" video/mix.py   (sau tools/prepare.py và core/render/events.mjs)
Nhạc theo TREATMENT §5–6: 108 BPM, Fa trưởng. Cộng dần theo tuyến: đỏ = marimba móc đơn, xanh lá = sáo, navy = hạc, cache = xylophone.
Khoảng im thật (mọi thứ ngoài lời = 0): trước nhát ga 4 rơi (0,5 s), giữa nhịp 7 và 8 (0,6 s lặng của lời), giữa nhịp 8 và 9 (0,8 s).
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
rng = np.random.default_rng(65); S.seed(2026065)
mus = np.zeros((N, 2)); fol = np.zeros((N, 2)); amb = np.zeros((N, 2)); vox = np.zeros((N, 2))
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
DROP = next(e['t'] for e in EV if e['type'] == 'drop')
# im thật: [bắt đầu, kết thúc] — nhạc, foley, nền đều = 0 (lời đọc vẫn chạy ở khoảng đầu tiên)
SIL = [(DROP - .95, DROP - .43), (K['beat7_end'] + .04, K['beat8'] - .02), (K['beat8_end'] + .04, K['beat9'] - .02)]


def play(inst, t, m, d, v, pan=0.0, g=1.0): add(mus, S.note(inst, m, d, v), t, g, pan)
def sine(f, d, tau): return np.sin(2 * np.pi * f * t_(d)) * env_exp(d, tau)
def in_sil(t): return any(a <= t < b for a, b in SIL)


# ─────────── Nhạc ───────────
F_MAJ = [53, 57, 60, 65]                      # F3 A3 C4 F4
OST = [65, 69, 72, 69, 77, 72, 69, 72]        # marimba móc đơn (8 nốt): F4 A4 C5 A4 F5 C5 A4 C5
STEP = BEAT / 2
t = K['beat1'] + .3; n = 0
while t < K['beat10']:
    if not in_sil(t) and not (t < K['beat2'] and n % 2):                 # hook: thưa (mỗi nốt thứ hai)
        vel = .18 if t < K['beat2'] else .26
        if K['beat2'] <= t < K['beat9_end']: play('marimba', t, OST[n % 8] - (12 if n % 8 == 4 else 0), .2, vel, .2 * np.sin(n), .5)
    t += STEP; n += 1
# pad rất mỏng theo hợp âm mỗi 2 ô nhịp
CH = [[53, 60, 65, 69], [50, 57, 62, 65], [46, 53, 58, 62], [48, 55, 60, 64]]
t = K['beat1'] + .1; i = 0
while t < K['beat10'] + 2.2:
    if not in_sil(t): [play('vibraphone_bowed', t + j * .02, m, 4 * BEAT - .3, .16, -.3 + .2 * j, .3) for j, m in enumerate(CH[i % 4])]
    t += 4 * BEAT; i += 1
# sáo (tuyến xanh lá): ngắt nhịp từ lúc xanh lá rời ga 1 tới khi tới ga 4
t = K['b2_rieng'] + .3; n = 0
while t < K['b5_them'] + .2:
    if not in_sil(t) and n % 3 != 2: play('flute_stac', t, [72, 77, 81, 77][n % 4], .25, .24, -.4, .5)
    t += BEAT; n += 1
# hạc (tuyến phản hồi): rải khi navy rời ga 5 → hết nhịp 7
t = K['b6_ok']; n = 0
while t < K['beat7_end']:
    if not in_sil(t): play('harp', t, [60, 65, 69, 72, 77, 72, 69, 65][n % 8], .6, .3, .3 * np.sin(n), .6)
    t += STEP; n += 1
# xylophone staccato (tuyến cache): nhịp 8, bước dài hơn
t = K['b8_nhanh'] + .3; n = 0
while t < K['beat8_end']:
    if not in_sil(t): play('xylophone', t, [77, 81, 84, 81][n % 4], .15, .26, -.2 + .13 * (n % 4), .5)
    t += BEAT; n += 1
# mô-típ chuông ga Do5→Fa5: bút rời ga 1, ga 4 rơi, 6/6, nốt cuối
for tt, g_ in [(next(e['t'] for e in EV if e['type'] == 'depart' and e['t'] > 2), .55), (DROP, .7), (K['b7_chu'] + .5, .6), (K['beat10'] + .1, .7)]:
    play('glockenspiel', tt, 84, 1.0, .45, 0, g_); play('glockenspiel', tt + BEAT / 2, 89, 1.4, .45, 0, g_)
# bốn lần vòng nháy ở hook (DNS TCP TLS HTTP) + sáu ga: chuông cao, tăng dần
for e in EV:
    if e['type'] == 'sixth': play('glockenspiel', e['t'], [84, 86, 88, 89, 91, 93][e['i']], .5, .28, -.4 + .16 * e['i'], .4)
    if e['type'] == 'recap': play('glockenspiel', e['t'], [84, 86, 88, 89, 91, 93][e['i']], .5, .3, -.4 + .16 * e['i'], .45)
    if e['type'] == 'flash': play('vibraphone', e['t'], [62, 64, 65, 67][[e2['t'] for e2 in EV if e2['type'] == 'flash'].index(e['t'])] + 12, .5, .25, 0, .4)


# ─────────── Foley ───────────
def key(v=1.): d = .06; p = 1 + rng.uniform(-.08, .08); return norm(bp(noise(d), 1400 * p, 5200 * p) * env_exp(d, .004) + sine(180 * p, d, .012) * .45) * v
def felt(f=330, d=.09): return norm(sine(f, d, .018) + lp(noise(d), 1400) * env_exp(d, .006) * .7)
def glass(f, d=.5): return norm(sine(f, d, d * .35) + sine(2 * f, d, d * .18) * .35 + sine(2.76 * f, d, d * .1) * .2)
def whoosh(d=.3, lo=500, hi=4000): return norm(bp(noise(d), lo, hi) * np.sin(np.pi * t_(d) / d) ** 1.5)
def thump(f=70, d=.35): return norm(sine(f, d, .09) + lp(noise(d), 260) * env_exp(d, .02) * .6)
def whistle(d=.42):                                   # huýt giảm dần trước nhát rơi
    tt = t_(d); f = 1800 * np.exp(-2.2 * tt / d) + 300
    return norm(np.sin(2 * np.pi * np.cumsum(f) / SR) * (tt / d) ** .5 * (1 - tt / d * .3)) * .6

def F(sig, t, g=.1, pan=0.0):
    if not in_sil(t): add(fol, sig, t, g, pan)


for e in EV:
    t, ty = e['t'], e['type']; pan = .5 * e.get('pan', 0)
    if ty == 'stop': F(felt(f=hz([84, 79, 74][min(e.get('tier', 2), 3) - 1]) / 3), t, .16, pan)
    elif ty == 'x': F(thump(110, .2), t, .14, pan)
    elif ty == 'depart': F(whoosh(.28, 500, 3500), t, .06, pan)
    elif ty == 'minor': F(key(), t, .05, pan)
    elif ty == 'row': F(felt(f=hz(62 + (round(t * 3) % 5)), d=.08), t, .1, 0)
    elif ty == 'flash': F(glass(hz(86), .3), t, .06, 0)
    elif ty == 'stamp': F(thump(95, .25), t, .22, 0); F(key(), t, .12, 0)
    elif ty == 'tick': F(key(), t, .14, -.2 + .2 * e.get('i', 0))
    elif ty == 'lock': F(norm(bp(noise(.05), 2200, 6500) * env_exp(.05, .006) + sine(520, .05, .02) * .5), t, .18, 0)
    elif ty == 'card': F(whoosh(.35, 700, 5000), t, .12, .3 * e.get('dir', 1))
    elif ty == 'type': [F(key(), t + k * .06, .09, 0) for k in range(7)]
    elif ty == 'veil': F(whoosh(.7, 300, 2500), t, .15, 0)
    elif ty == 'print': F(key(), t, .18, 0)
    elif ty == 'ratchet': [F(key(), t + k * .05, .07, 0) for k in range(8)]
    elif ty == 'land': F(norm(key() + sine(900, .06, .03) * .4), t, .17, 0); F(glass(hz(86), .35), t, .05, 0)
    elif ty == 'drop': F(thump(52, .7), t, .5, pan); F(whistle(), t - .42, .22, pan); F(glass(hz(81), .5), t, .08, 0)
# im thật: xoá mọi thứ ngoài lời trong khoảng SIL
def kill(x):
    for a, b in SIL: x[int(max(a, 0) * SR):int(b * SR)] = 0
for x in (mus, fol): kill(x)

# ─────────── Nền: phòng yên, hơi giấy ───────────
room = lp(brown(DUR), 220)[:N] * .010 + lp(noise(DUR), 700)[:N] * .002
amb[:, 0] = room; amb[:, 1] = np.roll(room, 37)
kill(amb)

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
mus *= .20 / rms(mus[:, 0]) * (rms(vox[:, 0]) * 10 ** (-14 / 20)) / .20
mix = vox + mus * dm[:, None] + fol * df[:, None] * .9 + amb
mix[:, 0] = limit(mix[:, 0], .95); mix[:, 1] = limit(mix[:, 1], .95)
sf.write(os.path.join(OUT, 'mix.wav'), mix.astype('float32'), SR)
for nm, b in [('music', mus), ('foley', fol), ('voice', vox)]: sf.write(os.path.join(OUT, f'stem_{nm}.wav'), b.astype('float32'), SR)
for a, b in SIL:
    z = (mus + fol + amb)[int(a * SR):int(b * SR)]; print(f'im thật {a:.2f}–{b:.2f}s (nhạc+foley+nền) max {np.abs(z).max() if len(z) else 0:.1e}')
print(f'mix.wav {DUR}s; nhạc dưới lời {20 * np.log10(rms(vox[:, 0]) / rms((mus * dm[:, None])[:, 0])):.1f} dB (RMS)')
