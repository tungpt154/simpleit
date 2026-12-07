"""mix.py — ALG-02: nhạc (sample VCSL, CC0) + foley theo events.json + nền + lời đọc Hải Đăng → out/mix.wav
Chạy: "$LIB/.venv/bin/python" video/mix.py   (sau tools/prepare.py và core/render/events.mjs)
Nhạc theo TREATMENT §7–8: 72 BPM, Sol Mixolydian → Sol maj add9. Sonification: mỗi chấm = một nốt, cao độ ∝ log10(số bước) (a = marimba, b = vibraphone);
tại n = 100 cả hai cùng số bước → unison. Hai khoảng lặng thật (digital zero ở mọi lớp trừ lời đọc): K.sil1_a–b, K.sil2_a–b; cận im lặng (chỉ cắt nhạc) K.tipsil_a–b.
"""
import json, os, sys
import numpy as np, soundfile as sf
from scipy.signal import resample_poly
from scipy.ndimage import uniform_filter1d
LIB = os.environ.get('LIB', os.path.expanduser('~/lemo-opuscar')); sys.path.insert(0, LIB)
from core.audio import sampler as S
from core.audio.sfx import SR, t_, env_exp, bp, lp, hp, noise, norm, brown, add, compress, limit, whoosh

D = os.path.dirname(os.path.abspath(__file__)); EP = os.path.dirname(D)
OUT = os.environ.get('OUT', os.path.join(D, 'out')); os.makedirs(OUT, exist_ok=True)
TL = json.load(open(os.path.join(D, 'timeline.json'))); K = TL['K']; DUR = TL['dur']
EV = json.load(open(os.path.join(D, 'events.json')))['ev']
N = int(round(DUR * SR)); BEAT = 60 / TL['bpm']; BAR = 4 * BEAT
rng = np.random.default_rng(68); S.seed(2026068)
mus = np.zeros((N, 2)); fol = np.zeros((N, 2)); amb = np.zeros((N, 2)); vox = np.zeros((N, 2))
SIL = [(K['sil1_a'], K['sil1_b']), (K['sil2_a'], K['sil2_b'])]; TIP = (K['tipsil_a'], K['tipsil_b'])
GMIX = [7, 9, 11, 0, 2, 4, 5]                                   # Sol Mixolydian: pitch class

def snap_g(m):                                                   # gần nhất trong Sol Mixolydian
    best = min(range(int(m) - 2, int(m) + 3), key=lambda x: (abs(x - m), x) if x % 12 in GMIX else (99, x)); return best
def play(inst, t, m, d, v, pan=0.0, g=1.0):
    if 0 <= t < DUR: add(mus, S.note(inst, m, d, v), t, g, pan)
def zero(a, b, bufs=(mus, fol, amb)):
    for x in bufs: x[int(a * SR):int(b * SR)] = 0
def sine(f, d, tau): return np.sin(2 * np.pi * f * t_(d)) * env_exp(d, tau)
def pitch_of(steps): return snap_g(48 + 6 * np.log10(max(steps, 1)))      # log10: 100→60 … 1e6→84

# ───────── Nhạc ─────────
G1 = 43
# pad: vibraphone_bowed G + D, thưa, đổi theo đoạn
def pad(t, ms, d, v=.3): 
    for j, m in enumerate(ms): play('vibraphone_bowed', t + j * .03, m, d, v, -.25 + .25 * j, .5)
play('glockenspiel', .05, 91, 1.8, .45, 0, .6)                    # một nốt chuông ở frame 0 (trục trống: câu hỏi treo)
pad(0.2, [43, 50], 8.0, .22)                                      # S1
pad(K['beat3'] - .1, [43, 50, 57], 5.5, .22)
# sonification: mỗi chấm một nốt
last_dot_t = {}
for e in EV:
    if e['type'] != 'dot': continue
    m = pitch_of(e['steps']); inst = 'marimba' if e['series'] == 'a' else 'vibraphone'
    play(inst, e['t'], m, .9 if e['n'] == 10 else 1.2, .75 if e['series'] == 'a' else .6, -.2 if e['series'] == 'a' else .2, .55)
    if e['n'] == 100 and e['series'] == 'b': play('glockenspiel', e['t'] + .02, m + 12, 1.6, .22, 0, .5)    # unison: nốt chuông trùng ngay trên
# nhịp chia nhỏ khi n tăng: ostinato ba nốt Sol–Rê–Fa (mixolydian) tứ → móc đơn → móc kép (không đổi tempo)
S16 = BEAT / 4
def ost(t0, t1, step, notes, inst, v):
    t = t0; i = 0
    while t < t1 - .01:
        play(inst, t, notes[i % len(notes)], .5, v, .1 * ((i % 3) - 1), .45); t += step; i += 1
ost(K['beat2'] + .2, K['beat3'] - .3, BEAT, [55, 62], 'vibraphone', .22)               # n = 10: nốt tứ
ost(K['beat3'], K['rs2_0'], BEAT / 2, [55, 62, 65], 'marimba', .22)                    # n = 100: móc đơn
ost(K['rs2_0'], K['beat4'] - .1, S16, [67, 62, 74, 65], 'marimba', .18)                # n = 1000: móc kép
# nhịp 4–8 thưa: pad + một nốt mỗi ô nhịp
pad(K['beat4'] + .3, [43, 50, 53], 8.8, .2)
pad(K['beat5'] + .2, [43, 50], 2.0, .18)                                               # hết trước lặng
for t in np.arange(K['beat4'] + 1, K['sil1_a'] - .5, BAR): play('marimba', t, [55, 59, 57, 60, 62][int((t - K['beat4']) / BAR) % 5], .8, .22, 0, .45)
play('marimba', K['sil1_b'] + .02, 43, 2.0, .6, 0, .7)                                 # âm đầu tiên sau lặng 1: marimba trầm, cùng nét chì viết "3"
pad(K['sil1_b'] + .5, [43, 50, 57], K['beat6'] - K['sil1_b'] - .2, .18)
for t in np.arange(K['beat6'] + .4, K['beat7'] - .5, BAR): play('vibraphone', t, [55, 62, 57][int((t - K['beat6']) / BAR) % 3], 1.2, .2, 0, .4)
# nhịp 7: 5 thanh, 5 nốt tăng dần theo thứ tự đọc
for i, m in enumerate([55, 59, 62, 67, 74]): play('marimba', K['b7_o%d' % (i + 1)] + .02, m, 2.4 if i == 4 else 1.0, .6, -.3 + .15 * i, .6)
pad(K['beat7'] + .2, [43, 50], K['beat8'] - K['beat7'], .16)
for t in np.arange(K['beat8'] + .4, K['jcut'] - .5, BAR): play('vibraphone', t, [55, 62][int((t - K['beat8']) / BAR) % 2], 1.0, .18, 0, .4)
# J-cut + vụt ngược: glissando các nốt cũ, thu về một nốt Sol
for j, m in enumerate([86, 83, 79, 74, 71, 67, 62, 55]): play('glockenspiel' if m > 70 else 'vibraphone', K['jcut'] + .15 + j * .14, m, 1.2, .26, 0, .4)
play('vibraphone', K['whip1'] - .05, 55, 3.5, .35, 0, .5)
# nhịp 9: pad Sol, nhịp chia đôi
pad(K['whip1'], [43, 50, 53], K['sil2_a'] - K['whip1'] + .2, .22)
ost(K['ans0'] + .4, K['sil2_a'] - .3, BEAT / 2, [55, 62, 65], 'vibraphone', .16)
# sau lặng 2: Sol maj add9 mở (G2 D3 A3 B3 D4) + ratchet; unison n = 100 nhắc lại
t2 = K['sil2_b'] + .02
for j, m in enumerate([43, 50, 57, 59, 62]): play('vibraphone', t2 + j * .02, m, 5.0, .52, -.3 + .15 * j, .65)
play('glockenspiel', t2 + .02, 79, 2.0, .35, 0, .5)
play('marimba', K['vline2'] + .02, 60 + 0, 1.0, .5, -.2, .55); play('vibraphone', K['vline2'] + .02, 60, 1.6, .45, .2, .5)
ost(K['rs4_0'] + 1.3, K['beat10'] - .2, BEAT, [67, 74, 62, 71], 'marimba', .14)
# outro: bớt dần còn một nốt Sol
play('vibraphone_bowed', K['beat10'], 43, 4.5, .25, 0, .4); play('glockenspiel', K['beat10'] + .1, 91, 2.5, .4, 0, .55); play('vibraphone', K['dur'] - 3.2, 55, 3.0, .3, 0, .5)
mus[int((K['beat10'] + 2.4) * SR):] *= .35
zero(*TIP, bufs=(mus,))                                                                # cận im lặng: chỉ cắt nhạc
for a, b in SIL: zero(a, b)

# ───────── Foley (graphite, paper, wood) ─────────
def nz(d): return rng.standard_normal(int(round(d * SR)))
def tap(v=1., b=1.): d = .07; t = t_(d); return (bp(nz(d), 1800 * b, 6500) * np.exp(-t / .0022) + bp(nz(d), 180, 900) * np.exp(-t / .009) * .7 + np.sin(2 * np.pi * 150 * t) * np.exp(-t / .01) * .35) * v
def scratch(d, rate=10, v=1., lo=1800, hi=6500):
    t = t_(d); n = bp(nz(d), lo, hi) + .35 * bp(nz(d), 500, 1500); ph = np.cumsum(rate * (1 + .35 * np.sin(2 * np.pi * .9 * t + rng.random() * 6)) / SR)
    st = np.abs(np.sin(np.pi * ph)) ** 1.6 * (.6 + .4 * np.sin(2 * np.pi * 2.3 * t) ** 2); return n * st * np.minimum(1, t / .03) * np.minimum(1, (d - t) / .05) * v
def ruler(d, v=1.):
    t = t_(d); n = nz(d); out = np.zeros_like(n)
    for i in range(0, len(n), 2400):
        f = 1200 + 2200 * i / len(n); seg_ = bp(n[max(0, i - 4800):i + 2400], f * .6, f * 1.6); out[i:i + 2400] = seg_[-len(n[i:i + 2400]):]
    return out * np.minimum(1, t / .04) * np.minimum(1, (d - t) / .08) * v
def wood(v=1., f=1.): d = .08; t = t_(d); return (sum(a * np.sin(2 * np.pi * fr * f * t) * np.exp(-t / tau) for fr, a, tau in [(820, .6, .018), (1650, .4, .01), (2900, .25, .006)]) + hp(nz(d), 2000) * np.exp(-t / .002) * .5) * v
def key(v=1.): d = .03; t = t_(d); return (bp(nz(d), 2500, 9000) * np.exp(-t / .004) + np.sin(2 * np.pi * 1700 * t) * np.exp(-t / .006) * .3) * v
def paper(d, v=1.): t = t_(d); x = bp(nz(d), 300, 3500) * np.sin(np.pi * t / d) ** 1.4; x += hp(nz(d), 3000) * (rng.random(len(t)) > .992) * np.sin(np.pi * t / d); return x * v
for e in EV:
    ty, t0 = e['type'], e['t']
    if ty == 'dot': add(fol, tap(.5 if e['series'] == 'a' else .4, 1. + .3 * rng.random()), t0 - .004, .30, -.2 if e['series'] == 'a' else .2)
    elif ty == 'write': add(fol, scratch(e['d'], 11, .1), t0, 1., 0)
    elif ty == 'stroke': add(fol, scratch(e['d'], 7, .1), t0, 1., .1)
    elif ty == 'ruler': add(fol, ruler(e['d'], .06), t0, 1., .1)
    elif ty == 'type':
        for j in range(e['n']): add(fol, key(.55), t0 + e['d'] * j / max(1, e['n']), .12, rng.uniform(-.2, .2))
    elif ty == 'ratchet': add(fol, wood(.5, (1.2 + .12 * e['i']) * (1 if e['up'] else .85)), t0, .3, -.3)
    elif ty == 'ped': add(fol, paper(e['d'], .35), t0, .22, 0)
    elif ty == 'jcut': add(fol, paper(e['d'], .6), t0, .22, .1)
    elif ty == 'whip': add(fol, whoosh(e['d'], .5), t0, .3, 0)
    elif ty == 'sweep': add(fol, paper(e['d'], .5), t0, .25, .2)
    elif ty == 'bar': add(fol, tap(.5, 1.1), t0, .2, -.2 + .1 * e['i'])
# L-cut: răng ratchet của lần đổi thang thứ hai chạy tiếp qua cắt S3→S4 (18,4 → 20,6), tắt dần
for i in range(10): add(fol, wood(.35 * np.exp(-i / 4), 1.5 + .06 * i), 18.5 + i * .21, .22, -.3)
zero(*TIP, bufs=(mus,))
for a, b in SIL: zero(a, b)

# ───────── Nền: phòng yên ─────────
tt_ = np.arange(N) / SR
room = lp(brown(DUR), 260)[:N]; room = room / (np.abs(room).max() + 1e-9) * .012
amb[:, 0] = room; amb[:, 1] = np.roll(room, 41)
for a, b in SIL: zero(a, b)
fol[int(TIP[0] * SR):int(TIP[1] * SR)] *= .15

# ───────── Lời đọc + mix ─────────
v, vsr = sf.read(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.vi.wav'), dtype='float32')
if v.ndim > 1: v = v.mean(1)
if vsr != SR: v = resample_poly(v, SR, vsr).astype('float32')
v = compress(v, .2, 3.0); v = norm(v, .9)
vox[:len(v), 0] = v[:N]; vox[:len(v), 1] = v[:N]
envv = uniform_filter1d(np.abs(vox[:, 0]), int(.12 * SR)); envv = np.clip(envv / (envv.max() * .15 + 1e-9), 0, 1); envv = uniform_filter1d(envv, int(.25 * SR))
dm = 10 ** (-10 * envv / 20); df = 10 ** (-6 * envv / 20)
rms = lambda x: np.sqrt(np.mean(x[np.abs(x) > 1e-4] ** 2)) if np.any(np.abs(x) > 1e-4) else 1
mus *= (rms(vox[:, 0]) * 10 ** (-14 / 20)) / rms(mus[:, 0])                         # nhạc ≈ 14 dB dưới lời
mix = vox + mus * dm[:, None] + fol * df[:, None] * .9 + amb
mix[:, 0] = limit(mix[:, 0], .95); mix[:, 1] = limit(mix[:, 1], .95)
sf.write(os.path.join(OUT, 'mix.wav'), mix.astype('float32'), SR)
for nm, b in [('music', mus), ('foley', fol), ('voice', vox)]: sf.write(os.path.join(OUT, f'stem_{nm}.wav'), b.astype('float32'), SR)
for i, (a, b) in enumerate(SIL, 1):
    z = np.concatenate([mus[int(a * SR):int(b * SR)], fol[int(a * SR):int(b * SR)], amb[int(a * SR):int(b * SR)]])
    print(f'lặng {i}: {a:.2f}–{b:.2f}s, nhạc/foley/nền max {np.abs(z).max():.2e}')
print(f'mix.wav {DUR}s')
