"""mix.py — SEC-10 (instruction-manual): nhạc mẫu CC0 (marimba, glockenspiel, cellos_pizz, upright, hand_chimes — VCSL/VSCO 2 CE qua thư viện Lemo) + foley tổng hợp bằng code + lời đọc Hải Đăng → out/mix.wav
Chạy: "$LIB/.venv/bin/python" video/mix.py (sau tools/prepare.py). Mốc từ timeline.json (K, H) — cùng nguồn với film.js.
Nhạc dừng cứng trước ✗ B3 (H.b3_stop) và trước 429 B5b (H.b5_stop); kết gần như im lặng + một nốt chuông (H.b9_bell)."""
import json, os, sys
import numpy as np, soundfile as sf, soxr
LIB = os.environ.get('LIB', os.path.expanduser('~/lemo-opuscar')); sys.path.insert(0, LIB)
from core.audio import sampler as S
from core.audio.sfx import SR, bp, lp, hp, add, compress, limit, noise, thump, t_, env_exp, norm, click
D = os.path.dirname(os.path.abspath(__file__)); EP = os.path.dirname(D)
OUT = os.environ.get('OUT', os.path.join(D, 'out')); os.makedirs(OUT, exist_ok=True)
TL = json.load(open(os.path.join(D, 'timeline.json'))); K = TL['K']; H = TL['H']; DUR = float(TL['dur']); N = int(DUR * SR); tt = np.arange(N) / SR
rng = np.random.default_rng(96); S.seed(96)
v, vsr = sf.read(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.vi.wav'), dtype='float32')
if v.ndim > 1: v = v.mean(1)
if vsr != SR: v = soxr.resample(v, vsr, SR)
vo = np.zeros(N); vo[:min(N, len(v))] = v[:N]; vo = hp(vo, 90); vo = compress(vo / (np.abs(vo).max() + 1e-9) * 0.9, thr=0.22, ratio=3.0, att=0.003, rel=0.12)
smooth = lambda x, sec: np.convolve(x, np.ones(max(1, int(sec * SR))) / max(1, int(sec * SR)), 'same')
vmask = (smooth(np.abs(vo), .08) > .02).astype(float); vmask = np.clip(smooth(np.maximum(vmask, np.roll(vmask, int(.12 * SR))), .15) * 1.3, 0, 1)
# ---------- nhạc (sự kiện) ----------
BPM = 100; BT = 60 / BPM
CH = [['C3', 'E4', 'G4', 'C5'], ['A2', 'C4', 'E4', 'A4'], ['F2', 'A3', 'C4', 'F4'], ['G2', 'B3', 'D4', 'G4']]
ROWT = [0.0, K['h1'], K['h2'], K['h3'], K['h4'], K['h5'], K['h6'], K['h7'], K['h8'], K['h9']]
ev = []
for ri, a in enumerate(ROWT[:-1]):          # nền đếm bước, neo lại ở mỗi hàng
    b = ROWT[ri + 1]; t0 = a + .05; n = 0
    while t0 < b - .2:
        ch = CH[(ri + n // 4) % 4]
        if n % 2 == 0: ev.append((t0, 'cellos_pizz', ch[0], .5, .55 if ri else .45, -.2))
        else: ev.append((t0, 'marimba', ch[1 + (n // 2) % 3], .4, .38, .25))
        t0 += BT; n += 1
HITS = [(1, 'glockenspiel', 'G6'), (2, 'marimba', 'E5'), (3, 'glockenspiel', 'C6')]
for tm, inst, p in [(.35, 'marimba', 'A5'), (K['key_say'], 'glockenspiel', 'E6'), (H['b2_slide1'] + .1, 'marimba', 'G5'), (H['b2_res'], 'glockenspiel', 'C6'), (H['b3_title'], 'marimba', 'E5'),
    (H['b3_inf'], 'glockenspiel', 'A5'), (H['b4_fly1'], 'glockenspiel', 'G5'), (H['b4_white'], 'glockenspiel', 'C6'), (H['b4b_a1'], 'marimba', 'E5'), (H['b4b_a2'], 'marimba', 'G5'), (H['b4b_new'] + .2, 'glockenspiel', 'C6'),
    (H['b5_needle'], 'glockenspiel', 'G5'), (H['b5_res'][0], 'marimba', 'G5'), (H['b5_res'][1], 'marimba', 'E5'), (H['b5_res'][2], 'marimba', 'C5'),
    (H['b6_l'] + .2, 'glockenspiel', 'E6'), (H['b6_book'], 'marimba', 'D5'), (H['b7_up'], 'glockenspiel', 'G5'), (H['b7_k1'], 'glockenspiel', 'C6'), (H['b8_sec'], 'glockenspiel', 'E6'), (H['b8_op'], 'upright', 'G4'), (H['b9_land1'], 'glockenspiel', 'C6')]:
    ev.append((tm, inst, p, .8, .5, 0, .9))
mus = np.zeros((N, 2))
mus[:] = S.render([e for e in ev], dur=DUR, master=False)[:N] if True else 0
# im lặng thật: nhạc dừng cứng
for a, b in [(H['b3_stop'], H['b3_stop'] + .9), (H['b5_stop'], H['b5_stop'] + .75)]:
    i0, i1 = int(a * SR), int(b * SR); r = int(.10 * SR); mus[i0 - r:i0] *= np.linspace(1, 0, r)[:, None]; mus[i0:i1] = 0; q = int(.4 * SR); mus[i1:i1 + q] *= np.linspace(0, 1, q)[:, None] ** 2
mus *= np.interp(tt, [0, K['h9'] - .6, K['h9'] + .6, DUR], [1, 1, .0, .0])[:, None]            # kết gần im lặng
chime = S.note('hand_chimes', 'C6', 2.2, vel=.6); mus_chime = np.zeros((N, 2)); add(mus_chime, chime, H['b9_bell'], .22, 0)
# ---------- foley ----------
fx = np.zeros((N, 2)); G = lambda x, at, g=1, p=0: add(fx, x, at, g, p)
def paper(d, f0=1800, f1=500):
    n = noise(d); out = np.zeros_like(n); hop = 480
    for i in range(0, len(n), hop):
        f = f0 + (f1 - f0) * i / len(n); s_ = bp(n[max(0, i - 3000):i + hop], f * .6, f * 1.6)[-hop:]; out[i:i + len(s_)] = s_
    return norm(out * np.sin(np.pi * t_(d) / d) ** 1.5)
def stamp():
    a = thump(v=1.0, f=70); d = len(a) / SR; b = hp(noise(d), 1500) * env_exp(d, .02) * .5; n = min(len(a), len(b)); return norm(a[:n] * .9 + b[:n])
def tick(): d = .02; t = t_(d); return np.sin(2 * np.pi * rng.uniform(5000, 9000) * t) * np.exp(-t / .004)
def clk(): return click()
for r in range(1, 10): G(paper(.3), ROWT[r] - .3, .5, 0)                      # tilt = giấy lướt
G(paper(.5), H['b2_arrow'], .25, -.2); G(paper(.9, 2200, 700), H['b2_slide0'], .3, 0); G(clk(), H['b2_slide1'] + .1, .5, .2)
for t0 in (H['b2_lens'] + .3, H['b2_lens'] + .5, H['b2_lens'] + .7, H['b2_lens'] + .9): G(tick(), t0, .4, .1)
G(paper(.5), H['b3_title'], .2, 0); G(paper(.6, 1600, 400), H['b3_fly0'], .3, .2); G(stamp(), H['b3_x'], .8, 0)
G(paper(.5), H['b4_arrow'], .25, .2); G(paper(.8, 2000, 600), H['b4_fly0'], .3, .2); G(clk(), H['b4_fly1'] + .05, .6, 0); G(tick(), H['b4_lens'], .4, 0)
for t0 in (H['b4b_a1'], H['b4b_a2']): G(paper(.4), t0, .25, 0)
G(paper(.5), H['b5_gate'], .25, 0)
for p in H['b5_p']: G(clk(), p, .4, -.3)
for p in H['b5_p'][:3]: G(paper(.5, 1500, 700), p + .1, .22, 0)
G(paper(.35), H['b5_bar'], .3, .2); G(stamp(), H['b5_x'], .8, 0)
G(paper(.5), H['b6_l'], .25, -.3); G(paper(.5), H['b6_r'], .25, .3); G(stamp(), H['b6_r'] + .3, .35, .2); G(paper(.6, 2400, 900), H['b6_book'], .3, 0); G(tick(), H['b6_neq'], .3, 0)
G(paper(.6, 1800, 600), H['b7_up'], .25, 0); G(stamp(), H['b7_x'], .7, 0); G(paper(.6, 2000, 600), H['b7_k0'], .3, 0); G(clk(), H['b7_k1'] + .05, .6, 0)
G(paper(.9, 2000, 600), H['b8_run0'], .25, 0); G(paper(.5), H['b8_op'] - .1, .2, 0); G(paper(.6), H['b9_land0'], .2, 0); G(clk(), H['b9_land1'] - .1, .35, 0)
fx *= (1 - .5 * vmask)[:, None]
for a, b in [(H['b3_stop'], H['b3_stop'] + .17), (H['b5_stop'], H['b5_stop'] + .17)]:   # foley cũng lặng ngay trước ✗/429 (fade 0,1 s)
    i0, i1 = int(a * SR), int(b * SR); r = int(.10 * SR); fx[i0 - r:i0] *= np.linspace(1, 0, r)[:, None]; fx[i0:i1] = 0
mus *= (1 - .5 * vmask)[:, None]
rms = lambda x: float(np.sqrt(np.mean(np.square(x)) + 1e-12)); db = lambda x: 20 * np.log10(x + 1e-12); sp = vmask > .5
gm = 10 ** ((db(rms(vo[sp])) - 14 - db(rms(mus[sp]))) / 20); mus *= gm; mus_chime *= gm
fx *= 10 ** ((db(rms(vo[sp])) - 12 - db(rms(fx[sp]))) / 20)
mix = np.stack([vo, vo], 1) * .95 + mus + mus_chime + fx
pk = np.abs(mix).max(); mix = mix / pk * .89; mix = np.stack([limit(mix[:, 0], .63), limit(mix[:, 1], .63)], 1) / .63 * .85
# bộ giới hạn đỉnh mềm: hạ các đỉnh ngắn (≥ 0,6) để true peak ≤ −2,2 dBTP sau chuẩn hoá
_e = np.abs(mix).max(1); _k = int(.01 * SR); _e = np.maximum.reduce([np.roll(_e, s) for s in range(-_k, _k, max(1, _k // 8))])
_g = np.minimum(1, .56 / np.maximum(_e, 1e-6)); _g = np.convolve(_g, np.ones(_k) / _k, 'same'); mix = mix * _g[:, None]
sf.write(os.path.join(OUT, 'mix.wav'), mix.astype(np.float32), SR, subtype='FLOAT')
print('mix.wav', DUR, 's | lời hơn nhạc', round(db(rms(vo[sp])) - db(rms(mus[sp])), 1), 'dB | hơn foley', round(db(rms(vo[sp])) - db(rms(fx[sp])), 1), 'dB')
