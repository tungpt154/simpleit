"""mix.py — IT-20 (sketchnote): foley theo nét bút (events.json) + nhạc D trưởng 92 BPM (sample CC0 qua sampler) + lời đọc Hải Đăng → out/mix.wav
Chạy: "$LIB/.venv/bin/python" video/mix.py (sau tools/prepare.py và core/render/events.mjs). Nhạc ≈ 14 dB dưới lời (RMS khi có lời).
Hai khoảng lặng thật: S1 39,12–39,46 (trước khi lặn vào bytecode), S2 59,54–60,14 (trước outro)."""
import json, os, sys
import numpy as np, soundfile as sf, soxr
LIB = os.environ.get('LIB', os.path.expanduser('~/lemo-opuscar')); sys.path.insert(0, LIB)
from core.audio import sampler as S
from core.audio.sfx import SR, bp, lp, hp, add, compress, limit, click, whoosh
D = os.path.dirname(os.path.abspath(__file__)); EP = os.path.dirname(D)
OUT = os.environ.get('OUT', os.path.join(D, 'out')); os.makedirs(OUT, exist_ok=True)
TL = json.load(open(os.path.join(D, 'timeline.json'))); K = TL['K']; DUR = TL['dur']
EV = json.load(open(os.path.join(D, 'events.json')))['ev']
CUE = {e['name']: e for e in EV if e['type'] == 'cue'}
S1 = (CUE['S1']['t'], CUE['S1']['t1']); S2 = (CUE['S2']['t'], CUE['S2']['t1'])
VOJ = json.load(open(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.json')))
N = int(DUR * SR); tt = np.arange(N) / SR; rng = np.random.default_rng(108); S.seed(108)
smooth = lambda x, s: np.convolve(x, np.ones(max(1, int(s * SR))) / max(1, int(s * SR)), 'same')
rms = lambda x: float(np.sqrt(np.mean(np.square(x)) + 1e-12)); db = lambda x: 20 * np.log10(x + 1e-12)
# ── lời đọc
vo = np.zeros(N); vm = np.zeros(N)
for b in VOJ['beats']:
    y, sr = sf.read(os.path.join(EP, 'assets', 'audio', 'vo.vi', f"beat_{b['beat']:02d}.wav"), dtype='float32')
    if y.ndim > 1: y = y.mean(1)
    if sr != SR: y = soxr.resample(y, sr, SR)
    i = int(b['start'] * SR); n = min(len(y), N - i); vo[i:i + n] += y[:n]; vm[i:i + n] = 1
vo = hp(vo, 70); vo = compress(vo / (np.abs(vo).max() + 1e-9) * .85, thr=.2, ratio=3.0, att=.004, rel=.1)
duck = smooth(np.maximum(vm, np.roll(vm, int(.1 * SR))), .15)
# ── foley theo nét
def act(kind):
    a = np.zeros(N); pw = np.zeros(N)
    for e in EV:
        if e['type'] != kind: continue
        i0 = int(e['t'] * SR); i1 = min(N, int((e['t'] + max(e['d'], .03)) * SR))
        if i1 <= i0: continue
        n = i1 - i0; env = np.ones(n); r = min(n // 3, int(.012 * SR))
        if r > 0: env[:r] = np.linspace(0, 1, r); env[-r:] = np.linspace(1, 0, r)
        a[i0:i1] += env; pw[i0:i1] += env * e.get('pan', 0)
    return smooth(1 - np.exp(-a * .9), .02), smooth(np.where(a > 1e-6, pw / np.maximum(a, 1e-6), 0), .02)
def scratch(lo, hi, gh, dep, sd):
    r = np.random.default_rng(sd); x = bp(r.standard_normal(N), lo, hi, 2); g = lp(np.abs(r.standard_normal(N)), gh, 1); g = g / (np.percentile(g, 95) + 1e-9)
    return x * ((1 - dep) + dep * g)
def wob(rate, sd):
    r = np.random.default_rng(sd); ph = np.cumsum(rate * (1 + .35 * lp(r.standard_normal(N), 3, 1) * 8) / SR) * 2 * np.pi; return .55 + .45 * np.abs(np.sin(ph))
pan_st = lambda x, p: np.stack([x * np.cos((p + 1) * np.pi / 4), x * np.sin((p + 1) * np.pi / 4)], 1)
fol = np.zeros((N, 2))
for kind, (lo, hi, gh, dep, rate, pw, g, sd) in {'pen': (2400, 6500, 900, .85, 6, 1., .14, 1), 'write': (2000, 6000, 700, .9, 11, 1.5, .17, 3), 'marker': (700, 3200, 300, .6, 14, 2., .14, 5)}.items():
    lv, pn = act(kind); fol += pan_st(scratch(lo, hi, gh, dep, sd) * wob(rate, sd + 1) ** pw * lv, pn * .6) * g
for e in EV:
    if e['type'] in ('pen', 'write') and e['d'] >= .12 and e['t'] < DUR - 1:
        add(fol, hp(click(pitch=.55 + rng.random() * .2, v=1.), 1500) * .04, e['t'], 1., e.get('pan', 0) * .6)
fol *= (1 - .5 * duck)[:, None]
def sil(buf, a, b, f=.04):
    i0, i1, k = int(a * SR), int(b * SR), int(f * SR); buf[i0:i0 + k] *= np.linspace(1, 0, k)[:, None]; buf[i0 + k:i1] = 0
for nm, d, g, p in [('whip_AB', .8, .09, .2), ('pan_BC', .8, .06, 0), ('whip_CD', .8, .08, -.1), ('pan_DE', .8, .06, .1), ('whip_ED', .8, .09, 0), ('dive', 1.2, .07, 0), ('whip_DG', .9, .09, .1), ('whip_GH', .8, .09, -.1)]:
    add(fol, lp(whoosh(d, 1.), 3000) * g, CUE[nm]['t'] - .05, 1., p)          # giấy và gió cho các cú máy
room = lp(rng.standard_normal(N), 500, 2) * .004; fol += np.stack([room, np.roll(room, 997)], 1)
# ── nhạc: D trưởng, 92 BPM; hợp âm theo khối
B = 60 / 92
CH = {'D': [50, 57, 62, 66, 69], 'Bm': [47, 54, 59, 62, 66], 'G': [43, 55, 59, 62, 67], 'A': [45, 57, 61, 64, 69], 'Em': [52, 55, 59, 64, 67]}
ev = []
def pad(a, b, ch, vel=.3):
    ns = CH[ch]; ev.append((a, 'cellos_pizz', ns[0], .8, .45, -.1, .7)); t = a + B; k = 0
    while t < b - .05:
        ev.append((t, 'marimba', ns[1 + (k * 2) % 4], .4, vel + .05 * (k % 2 == 0), .15, .5))
        if k % 4 == 3: ev.append((t, 'kalimba', ns[4] + 12, 1.0, .4, -.25, .6))
        t += B; k += 1
for i, m in enumerate([62, 69, 66, 69]): ev.append((1.2 + i * 1.5, 'marimba', m + 12, .6, .3, -.2, .5))      # hook: thưa
ev.append((K['b1_ba'], 'kalimba', 78, 1.0, .4, .2, .6))
for a, b, c in [(7.95, 12.6, 'D'), (12.6, 17.0, 'A'), (17.2, 20.3, 'Bm'), (21.0, 24.0, 'G'), (24.0, 27.0, 'A'), (27.7, 33.0, 'Bm'), (33.0, 38.9, 'Em')]: pad(a, b, c)
for j, m in enumerate([66, 62, 59]): ev.append((K['b4_comp'] + j * .6, 'glockenspiel', m + 24, .6, .3, .3, .45))   # ba nốt đi xuống: compiler → bytecode → máy ảo
vib = [dict(t=39.9 + .1 * i, inst='vibraphone_bowed', pitch=n, dur=5.6, vel=.4, pan=-.3 + .3 * i, gain=.5, attack=.6) for i, n in enumerate(CH['G'][2:])]   # lặn: giữ nốt, thoáng
for a, b, c in [(46.4, 51.0, 'D'), (51.0, 55.9, 'A')]: pad(a, b, c)
for a, b, c in [(56.4, 58.3, 'G'), (58.3, 59.4, 'D')]: pad(a, b, c, vel=.28)
for j, n in enumerate([74, 78, 81, 86]): ev.append((56.5 + j * .5, 'glockenspiel', n, .8, .3 + .04 * j, .3, .4))
DONE = S2[1] + .02                                                                                             # hợp âm kết sau khoảng lặng, vang qua outro
for i, p in enumerate([50, 57, 62, 66, 69, 74]): ev.append((DONE + i * .035, 'harp', p, 3.0, .6, -.3 + .12 * i, .9))
ev += [(DONE, 'vibraphone', 62, 3.0, .45, 0., .6), (DONE + .02, 'glockenspiel', 86, 2.5, .5, .2, .5), (DONE, 'cellos_pizz', 38, 1.5, .6, 0., .8)]
ev = [e for e in ev if not (S1[0] - .05 < e[0] < S1[1]) and not (S2[0] - .05 < e[0] < S2[1])] + vib
S.seed(5)
music = S.render(ev, dur=DUR + 3, master=False)[:N]; music = S.room(music, size=.4, mix=.2)
music = music - .37 * np.stack([bp(music[:, 0], 300, 4000), bp(music[:, 1], 300, 4000)], 1)
music *= (1 - .45 * duck)[:, None]; music *= np.clip((DUR - tt) / .8, 0, 1)[:, None]
for a, b in (S1, S2): sil(fol, a, b); sil(music, a, b, .25)                                                   # khoảng lặng thật
spk = vm > 0
vg = rms(music[spk].mean(1)) * 10 ** (14 / 20) / rms(vo[spk])
fg = rms(vo[spk]) * vg * 10 ** (-9 / 20) / (rms(fol[spk].mean(1)) + 1e-9)
mix = np.stack([vo * vg, vo * vg], 1) + music + fol * fg
print(f"lời vs nhạc {db(rms(vo[spk]) * vg) - db(rms(music[spk].mean(1))):.1f} dB; lời vs bút {db(rms(vo[spk]) * vg) - db(rms((fol * fg)[spk].mean(1))):.1f} dB")
mix = np.stack([limit(compress(mix[:, c], thr=.35, ratio=2.0)) for c in (0, 1)], 1)
mix *= np.clip((DUR - tt) / .25, 0, 1)[:, None]
sf.write(os.path.join(OUT, 'mix.wav'), mix.astype(np.float32), SR)
cr = S.credits(['cellos_pizz', 'marimba', 'kalimba', 'glockenspiel', 'harp', 'vibraphone', 'vibraphone_bowed']); open(os.path.join(OUT, 'instruments.txt'), 'w').write('\n'.join(cr) if isinstance(cr, list) else str(cr))
print('mix', mix.shape, 'peak', round(float(np.abs(mix).max()), 3))
