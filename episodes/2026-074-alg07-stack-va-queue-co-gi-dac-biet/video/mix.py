"""mix.py — ALG-07 (paper-popup): nhạc hộp nhạc/pizzicato/clarinet/kalimba (mẫu CC0 + hộp nhạc tổng hợp) + foley giấy theo events.json + nền phòng + lời đọc Hải Đăng → out/mix.wav
Chạy: "$LIB/.venv/bin/python" video/mix.py   (sau tools/prepare.py và core/render/events.mjs)
Nhạc theo TREATMENT §5–6: 120 BPM, 4/4, C add9 → F → G → Am (mỗi vòng 4 ô nhịp), thêm một lớp mỗi ý mới.
Hai lặng thật (nhạc + foley + nền = 0): K.sil1 (39,14–39,44) và K.sil2 (63,40–63,70) — là khoảng nghỉ tự nhiên giữa hai nhịp lời đọc."""
import json, os, sys
import numpy as np, soundfile as sf
from scipy.signal import resample_poly
from scipy.ndimage import uniform_filter1d
LIB = os.environ.get('LIB', os.path.expanduser('~/lemo-opuscar')); sys.path.insert(0, LIB)
from core.audio import sampler as S, pluck as P
from core.audio.sfx import SR, t_, env_exp, bp, lp, hp, noise, norm, brown, add, compress, limit, whoosh, ding, pop, clack, thump, click, creak

D = os.path.dirname(os.path.abspath(__file__)); EP = os.path.dirname(D)
OUT = os.environ.get('OUT', os.path.join(D, 'out')); os.makedirs(OUT, exist_ok=True)
TL = json.load(open(os.path.join(D, 'timeline.json'))); K = TL['K']; DUR = TL['dur']
EV = json.load(open(os.path.join(D, 'events.json')))['ev']
N = int(round(DUR * SR)); BEAT = .5; BAR = 4 * BEAT
rng = np.random.default_rng(74); S.seed(2026074)
mus = np.zeros((N, 2)); fol = np.zeros((N, 2)); amb = np.zeros((N, 2)); vox = np.zeros((N, 2))
SIL = [(K['sil1_a'], K['sil1_b']), (K['sil2_a'], K['sil2_b'])]
def play(inst, t, m, d, v, pan=0.0, g=1.0):
    if 0 <= t < DUR: add(mus, S.note(inst, m, d, v), t, g, pan)
def box(t, m, d=1.2, v=.6, pan=0.0, g=.6):
    if 0 <= t < DUR: add(mus, P.pluck('music_box', m, d, v), t, g, pan)
def zero(a, b, bufs=(mus, fol, amb)):
    for x in bufs: x[int(a * SR):int(b * SR)] = 0
CH = [(36, [60, 64, 67, 71]), (41, [60, 65, 69, 72]), (43, [62, 67, 71, 74]), (45, [60, 64, 69, 72])]   # (bass, arpeggio) C add9 | F | G | Am
def arp(a, b, step, fn, pat=(0, 1, 2, 3), off=0):
    t = a; i = 0
    while t < b - .01:
        r, ar = CH[int(t / BAR) % 4]; fn(t, ar[pat[i % len(pat)]] + off, i); t += step; i += 1
def bass(a, b, v=.5):
    t = a
    while t < b - .01: play('contrabass_pizz', t, CH[int(t / BAR) % 4][0], .8, v, 0, .8); t += 2 * BEAT
# B1: hộp nhạc thưa
play('glockenspiel', .05, 84, 1.5, .4, 0, .6)
arp(.5, K['beat2'] - .1, BEAT, lambda t, m, i: box(t, m + 12, 1.4, .55, -.1 + .1 * (i % 3)))
bass(0, K['beat2'] - .1, .4)
# B2: + violin pizz
arp(K['beat2'], K['stackFold0'], BEAT, lambda t, m, i: box(t, m + 12, 1.2, .5, .0))
arp(K['beat2'] + BEAT / 2, K['stackFold0'], BEAT, lambda t, m, i: play('violins_pizz', t, m, .4, .42, .15, .5), (2, 0, 3, 1))
bass(K['beat2'], K['stackFold0'], .5)
# B3: + clarinet staccato
arp(K['stackFold0'], K['turn1_0'], BEAT, lambda t, m, i: box(t, m + 12, 1.2, .45))
arp(K['stackFold0'] + BEAT / 2, K['turn1_0'], BEAT, lambda t, m, i: play('violins_pizz', t, m, .4, .4, .15, .5), (2, 0, 3, 1))
arp(K['tunRise'], K['turn1_0'], 2 * BEAT, lambda t, m, i: play('clarinet_stac', t, m, .5, .5, -.2, .6), (3, 1, 2, 0))
bass(K['stackFold0'], K['turn1_0'], .5)
# B4: + kalimba
arp(K['turn1_0'], K['sil1_a'], BEAT / 2, lambda t, m, i: play('kalimba', t, m + 12, .5, .45, .2, .6), (0, 2, 1, 3))
arp(K['turn1_0'], K['sil1_a'], BEAT, lambda t, m, i: play('violins_pizz', t, m, .4, .36, -.15, .5), (1, 3, 2, 0))
bass(K['turn1_0'], K['sil1_a'], .5)
# lặng 1 → B5: hộp nhạc đếm tăng cao độ theo số lần dịch
play('marimba', K['sil1_b'] + .02, 48, 2.0, .55, 0, .7)
t = K['beat5'] + .2; q = 0
while t < K['turn2_0'] - .1:
    box(t, 72 + min(q // 2, 14), .5, .5, 0, .6); t += .22 if t < 43 else .17; q += 1
play('glockenspiel', K['big'], 91, 1.8, .45, 0, .6)
bass(K['beat5'], K['turn2_0'], .45)
# B6: xylophone theo thứ tự duyệt (BFS tăng cao độ, DFS lặp lại)
for j, base in enumerate([K['bfs_n0'], K['dfs_n0']]):
    for i in range(5): play('xylophone', base + i * K['badgeStep'], 72 + i * 2, .4, .5, -.1 + .1 * j, .55)
arp(K['turn2_0'], K['turn3_0'], BEAT, lambda t, m, i: box(t, m + 12, 1.0, .4), (1, 3, 2, 0))
arp(K['turn2_0'] + BEAT / 2, K['turn3_0'], BEAT, lambda t, m, i: play('violins_pizz', t, m, .4, .34, .15, .5), (0, 2, 1, 3))
bass(K['turn2_0'], K['turn3_0'], .45)
# B7: thưa
arp(K['turn3_0'], K['sil2_a'], 2 * BEAT, lambda t, m, i: play('marimba', t, m, .8, .35, 0, .6), (0, 2, 1, 3))
# lặng 2 → B8: dựng lại, cuối tan còn một nốt Do
arp(K['sil2_b'], K['piecesFold'], BEAT, lambda t, m, i: box(t, m + 12, 1.2, .5))
arp(K['sil2_b'] + BEAT / 2, K['piecesFold'], BEAT, lambda t, m, i: play('violins_pizz', t, m, .4, .4, .15, .5), (2, 0, 3, 1))
arp(K['sil2_b'], K['piecesFold'], 2 * BEAT, lambda t, m, i: play('clarinet_stac', t, m, .5, .5, -.2, .6), (3, 1, 2, 0))
bass(K['sil2_b'], K['piecesFold'], .55)
for j, m in enumerate([60, 64, 67, 71]): play('vibraphone', K['bookClose0'] + .1 + j * .03, m, 3.5, .35, -.2 + .13 * j, .6)
play('glockenspiel', K['bookClose1'], 96, 2.5, .35, 0, .5); play('marimba', K['dur'] - 2.8, 48, 2.6, .35, 0, .6)
mus[int((K['bookClose1'] + .6) * SR):] *= .5
for a, b in SIL: zero(a, b, (mus,))

# ───────── Foley giấy ─────────
def nz(d): return rng.standard_normal(int(round(d * SR)))
def paper_rustle(d=.12, v=1.): t = t_(d); return bp(nz(d), 1800, 7000) * np.exp(-t / (d * .4)) * np.minimum(1, t / .004) * v
def snap(v=1., f=1.): d = .09; t = t_(d); sw = np.sin(2 * np.pi * (500 + 1800 * np.exp(-t / .02)) * f * t) * np.exp(-t / .03); return (sw * .6 + hp(nz(d), 2500) * np.exp(-t / .012) * .7) * v
def tap(v=1., f=1.): d = .05; t = t_(d); return (np.sin(2 * np.pi * 900 * f * t) * np.exp(-t / .008) + hp(nz(d), 3000) * np.exp(-t / .004) * .4) * v
def swish(d=.5, v=1.): t = t_(d); e = np.sin(np.pi * np.clip(t / d, 0, 1)) ** 1.5; return lp(nz(d), 5200) * e * v
def both(*xs):
    n = max(len(x) for x in xs); return sum(np.pad(x, (0, n - len(x))) for x in xs)
def tick(v=1., f=2400): d = .035; t = t_(d); return (np.sin(2 * np.pi * f * t) * np.exp(-t / .006) + hp(nz(d), 3000) * np.exp(-t / .003) * .4) * v
for e in EV:
    ty, t0 = e['type'], e['t']
    if ty == 'pop': add(fol, both(snap(1.0 if e.get('big') else .6), paper_rustle(.18, .5)), t0, .30 if e.get('big') else .2, 0)
    elif ty == 'tokin': add(fol, both(tap(.8, .9), paper_rustle(.08, .4)), t0, .26, rng.uniform(-.2, .2))
    elif ty == 'tokland': add(fol, both(tap(1.0, 1.1), paper_rustle(.08, .4)), t0, .28, rng.uniform(-.2, .2))
    elif ty == 'slide': add(fol, swish(max(.15, e['d']), .7), t0, .18, rng.uniform(-.3, .3))
    elif ty == 'page': add(fol, both(swish(e['d'] + .2, .9), paper_rustle(.3, .4)), t0, .30, 0)
    elif ty == 'fold': add(fol, both(swish(.4, .8), paper_rustle(.25, .5)), t0, .25, 0)
    elif ty == 'close': add(fol, creak(.8), t0, .26, 0); add(fol, swish(e['d'], .6), t0, .2, 0)
    elif ty == 'thump': add(fol, both(thump(1.0, 65), paper_rustle(.2, .5)), t0, .42, 0)
    elif ty == 'clack': add(fol, clack(1.0, .6), t0, .24, 0)
    elif ty == 'sign': add(fol, both(ding(.6) * .5, thump(.5, 90)), t0, .26, 0)
    elif ty == 'card': add(fol, both(tick(.7, 1900), paper_rustle(.06, .3)), t0, .20, 0)
    elif ty == 'badge': add(fol, tick(.5, 1500 + 120 * e['i']), t0, .16, 0)
add(fol, both(thump(1.0, 65), paper_rustle(.2, .5)), K['beat8'] + .02, .42, 0)       # âm đầu sau lặng 2: cú thump bìa sách (sau lặng 1 là tiếng thẻ rơi)
room = lp(brown(DUR), 260)[:N]; room = room / (np.abs(room).max() + 1e-9) * .010
amb[:, 0] = room; amb[:, 1] = np.roll(room, 41)
for a, b in SIL: zero(a, b)
# tiếng thẻ rơi vào hộp ngay sau lặng 1: đảm bảo có một âm quan trọng
add(fol, both(tap(1.0, 1.0), paper_rustle(.1, .6)), K['sil1_b'] + .05, .35, 0)

# ───────── Lời đọc + mix ─────────
v, vsr = sf.read(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.vi.wav'), dtype='float32')
if v.ndim > 1: v = v.mean(1)
if vsr != SR: v = resample_poly(v, SR, vsr).astype('float32')
v = compress(v, .2, 3.0); v = norm(v, .9)
vox[:len(v), 0] = v[:N]; vox[:len(v), 1] = v[:N]
envv = uniform_filter1d(np.abs(vox[:, 0]), int(.12 * SR)); envv = np.clip(envv / (envv.max() * .15 + 1e-9), 0, 1); envv = uniform_filter1d(envv, int(.25 * SR))
dm = 10 ** (-10 * envv / 20); df = 10 ** (-6 * envv / 20)
rms = lambda x: np.sqrt(np.mean(x[np.abs(x) > 1e-4] ** 2)) if np.any(np.abs(x) > 1e-4) else 1
mus *= (rms(vox[:, 0]) * 10 ** (-14 / 20)) / rms(mus[:, 0])
mix = vox + mus * dm[:, None] + fol * df[:, None] * .9 + amb
mix[:, 0] = limit(mix[:, 0], .95); mix[:, 1] = limit(mix[:, 1], .95)
sf.write(os.path.join(OUT, 'mix.wav'), mix.astype('float32'), SR)
for nm, b in [('music', mus), ('foley', fol), ('voice', vox)]: sf.write(os.path.join(OUT, f'stem_{nm}.wav'), b.astype('float32'), SR)
for i, (a, b) in enumerate(SIL, 1):
    z = np.concatenate([mus[int(a * SR):int(b * SR)], fol[int(a * SR):int(b * SR)], amb[int(a * SR):int(b * SR)]])
    print(f'lặng {i}: {a:.2f}–{b:.2f}s, nhạc/foley/nền max {np.abs(z).max():.2e}')
print(f'mix.wav {DUR}s')
