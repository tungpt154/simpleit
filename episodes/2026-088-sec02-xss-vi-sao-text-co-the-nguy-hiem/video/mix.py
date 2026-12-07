"""mix.py - SEC-02 XSS (halftone-dossier): nhạc (marimba, vibraphone, bass ngón, kalimba, glockenspiel, chuông; sample CC0 của thư viện) + shaker/foley in ấn + lời đọc Hải Đăng -> out/mix.wav
Chạy: "$LIB/.venv/bin/python" video/mix.py   (sau tools/prepare.py và core/render/events.mjs)
96 BPM (1 phách 0,625 s). Hai LẶNG THẬT (nhạc + foley = 0, digital zero) ngay trước hai con dấu (K.sil1, K.sil2); chính con dấu nằm ngoài vùng lặng. Giọng đọc không bị cắt."""
import json, os, sys
import numpy as np, soundfile as sf, soxr
LIB = os.environ.get('LIB', os.path.expanduser('~/lemo-opuscar')); sys.path.insert(0, LIB)
from core.audio import sampler as S
from core.audio.sfx import SR, bp, lp, hp, add, compress, limit, click, noise, thump, t_, env_exp, norm, whoosh
D = os.path.dirname(os.path.abspath(__file__)); EP = os.path.dirname(D)
OUT = os.environ.get('OUT', os.path.join(D, 'out')); os.makedirs(OUT, exist_ok=True)
TL = json.load(open(os.path.join(D, 'timeline.json'))); K = TL['K']; DUR = float(TL['dur']); N = int(DUR * SR); CUTS = TL['cuts']
EV = [e for e in json.load(open(os.path.join(D, 'events.json')))['ev'] if e['t'] >= 0]
SIL = [tuple(x) for x in TL['sil']]
rng = np.random.default_rng(88); tt = np.arange(N) / SR
rms = lambda x: float(np.sqrt(np.mean(np.square(x)) + 1e-12)); db = lambda x: 20 * np.log10(x + 1e-12)
smooth = lambda x, sec: np.convolve(x, np.ones(max(1, int(sec * SR))) / max(1, int(sec * SR)), 'same')
v, vsr = sf.read(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.vi.wav'), dtype='float32')
if v.ndim > 1: v = v.mean(1)
if vsr != SR: v = soxr.resample(v, vsr, SR)
vo = np.zeros(N); vo[:min(N, len(v))] = v[:N]; vo = hp(vo, 90); vo = compress(vo / (np.abs(vo).max() + 1e-9) * 0.9, thr=0.22, ratio=3.0, att=0.003, rel=0.12)
env = smooth(np.abs(vo), 0.08); vmask = (env > 0.02).astype(float); vmask = smooth(np.maximum(vmask, np.roll(vmask, int(0.12 * SR))), 0.15); vmask = np.clip(vmask * 1.3, 0, 1)
# ---------- foley (in ấn, giấy, phím, con dấu) ----------
foley = np.zeros((N, 2)); hits = np.zeros((N, 2)); ev = []
def key(): d = .05; return hp(click(pitch=1.2, v=1.0), 1500) * 0.5
def paper(d=.3): x = bp(noise(d), 700, 5000) * np.sin(np.pi * t_(d) / d) ** 1.2; return norm(x) * 0.5
def boom(big):
    d = 0.55 if big else 0.3; f0 = 78 if big else 100; x = np.sin(2 * np.pi * np.cumsum(f0 * np.exp(-t_(d) / 0.12)) / SR) * env_exp(d, 0.13)
    c = hp(click(pitch=0.7, v=1.0), 800); x[:len(c)] += c[:len(x)] * 0.5
    if big: x += hp(noise(d), 2500) * env_exp(d, 0.05) * 0.25
    return norm(x) * (0.9 if big else 0.6)
for e in EV:
    t, ty, p = e['t'], e['type'], e.get('p', 72)
    if ty == 'key': add(foley, key() * 0.16, t, 1.0, rng.uniform(-.2, .2))
    elif ty == 'pop': ev.append((t, 'kalimba', int(np.clip(p, 53, 86)), 0.6, 0.45, -0.1, 0.6)); add(foley, hp(click(pitch=1.0, v=1.0), 1800) * 0.05, t, 1.0, 0.0)
    elif ty == 'ting': ev.append((t, 'glockenspiel', int(max(76, p)), 1.2, 0.4, 0.2, 0.5))
    elif ty == 'pluck': ev.append((t, 'marimba', int(np.clip(p, 55, 88)), 0.8, 0.55, 0.0, 0.8))
    elif ty == 'whoosh': add(foley, whoosh(0.35, 1.0) * 0.10, t, 1.0, rng.uniform(-.4, .4))
    elif ty == 'thud': add(foley, lp(thump(v=1.0, f=70), 600) * 0.22, t, 1.0, 0.0)
    elif ty == 'page': add(foley, paper(.25) * 0.12, t, 1.0, rng.uniform(-.3, .3))
    elif ty == 'flip': add(foley, paper(.38) * 0.30, t, 1.0, 0.0); add(foley, hp(click(pitch=1.4, v=1.0), 2000) * 0.08, t + .17, 1.0, 0.0)
    elif ty == 'crack': add(foley, hp(click(pitch=0.9, v=1.0), 1500) * 0.15, t, 1.0, 0.2); add(foley, bp(noise(.12), 1500, 6000) * env_exp(.12, .03) * 0.08, t + .02, 1.0, 0.2)
    elif ty == 'drawer': add(foley, bp(noise(.5), 200, 1200) * np.sin(np.pi * t_(.5) / .5) * 0.14, t, 1.0, 0.0); add(foley, lp(thump(v=1.0, f=60), 400) * 0.22, t + .45, 1.0, 0.0)
    elif ty == 'bell': ev.append((t, 'tubular_bells', 74, 3.0, 0.5, 0.0, 0.5))
    elif ty == 'stamp':
        s = boom(bool(e.get('big', 0))); add(hits, s * (0.55 if e.get('big', 0) else 0.22), t - 0.02, 1.0, 0.0)
        if e.get('big', 0): add(hits, hp(click(pitch=0.5, v=1.0), 600) * 0.12, t - 0.01, 1.0, 0.0)   # màn trập/click
foley *= (1 - 0.5 * vmask)[:, None]
hum = lp(rng.standard_normal(N), 300, 2) * 0.003 + 0.001 * np.sin(2 * np.pi * 110 * tt); foley += np.stack([hum, np.roll(hum, 601)], 1)
# ---------- nhạc ----------
BT = 60 / 96
CH = {'Dm': (38, [62, 65, 69, 74]), 'F': (41, [60, 65, 69, 72]), 'Gm': (43, [62, 67, 70, 74]), 'Bb': (34, [58, 62, 65, 70]), 'A': (33, [61, 64, 69, 73])}
shaker = []; 
def note(t, inst, p, d, vel, pan, gain): ev.append((t, inst, p, d, vel, pan, gain))
def bars(a, b, chord, bass=True, mar=False, vib=False, shk=True, gain=1.0):
    if b - a < 0.2: return
    r, arp = CH[chord]; t = a; k = 0
    while t < b - 0.05:
        if bass and k % 4 == 0: note(t, 'jazz_bass', r + 12 * (r < 36), 0.9, 0.55, -0.1, 0.9 * gain)
        if bass and k % 4 == 2: note(t, 'jazz_bass', r + 7 + 12 * (r < 36), 0.6, 0.45, -0.1, 0.8 * gain)
        if mar:
            for j in (0, 1):
                n = arp[[0, 2, 1, 3, 2, 1, 3, 2][(2 * k + j) % 8]] + (12 if j else 0) * 0
                note(t + j * BT / 2, 'marimba', n, 0.35, 0.40 if j == 0 else 0.30, 0.25 * (1 if j else -1), 0.55 * gain)
        if vib and k % 4 == 0: note(t, 'vibraphone', arp[(k // 4) % 4], 2.0, 0.30, 0.3, 0.45 * gain)
        if shk: shaker.append((t, 0.9 if k % 2 == 0 else 0.5)); shaker.append((t + BT / 2, 0.35))
        t += BT; k += 1
sc = [0.0] + [c for c in CUTS] + [DUR]
plan = [('Dm', 1, 0, 0, 1, 1.0), ('Dm', 1, 1, 0, 1, 1.0), ('Gm', 1, 1, 0, 1, 1.0), ('F', 1, 1, 1, 1, 1.0), ('Bb', 1, 1, 1, 1, 1.0), ('Gm', 1, 0, 0, 0, 0.8), ('A', 1, 1, 1, 1, 1.0), ('Bb', 1, 0, 1, 0, 0.9), ('Dm', 1, 1, 1, 1, 1.0), ('Dm', 0, 0, 1, 0, 0.8)]
for i, (ch, ba, ma, vi, sk, g) in enumerate(plan):
    a, b = sc[i] + (0.4 if i == 0 else 0.05), sc[i + 1]
    segs = [(a, b)]
    for s0, s1 in SIL:                       # chừa lặng thật: cắt nhạc quanh SIL
        nxt = []
        for x0, x1 in segs:
            if x1 <= s0 or x0 >= s1: nxt.append((x0, x1)); continue
            if x0 < s0 - 0.02: nxt.append((x0, s0 - 0.02))
            if x1 > s1 + 0.55: nxt.append((s1 + 0.55, x1))      # nhạc vào lại sau con dấu
        segs = nxt
    for x0, x1 in segs: bars(x0, x1, ch, bool(ba), bool(ma), bool(vi), bool(sk), g)
note(K['beat11'] + 0.05, 'vibraphone', 62, 3.0, 0.5, 0.0, 0.6); note(K['beat11'] + 0.05, 'jazz_bass', 38, 1.5, 0.6, 0.0, 0.85)
S.seed(88); music = S.render(ev, dur=DUR + 3, master=False)[:N]; music = S.room(music, size=0.3, mix=0.15)
sk = np.zeros(N)
for t, a in shaker:
    i = int(t * SR); c = hp(noise(.07), 5000) * env_exp(.07, .02) * 0.05 * a; sk[i:i + len(c)] += c[:max(0, min(len(c), N - i))]
music = music + np.stack([sk, sk], 1); music *= (1 - 0.45 * vmask)[:, None]
music *= np.clip((DUR - tt) / 1.2, 0, 1)[:, None]
# lặng thật: nhạc + foley = 0 (hits, tức con dấu, nằm sau vùng lặng)
for a, b in SIL:
    i0, i1 = int(a * SR), int(b * SR); r = int(0.03 * SR)
    for x in (music, foley): x[i0:i1] = 0; x[i0 - r:i0] *= np.linspace(1, 0, r)[:, None]
spk = vmask > 0.5; m_rms = rms(music[spk].mean(1)); v_rms = rms(vo[spk]); vg = (m_rms * 10 ** (14 / 20)) / v_rms
mix = foley + music + np.stack([vo * vg, vo * vg], 1)
hit_gain = (v_rms * vg) * 1.4 / (np.abs(hits).max() + 1e-9) if np.abs(hits).max() > 0 else 1.0
mix += hits * min(hit_gain, 8.0)
print(f'lời hơn nhạc (RMS khi đọc): {db(rms(vo[spk]) * vg) - db(rms(music[spk].mean(1))):.1f} dB; hơn foley: {db(rms(vo[spk]) * vg) - db(rms(foley[spk].mean(1))):.1f} dB')
mix = np.stack([limit(compress(mix[:, c], thr=0.35, ratio=2.0)) for c in (0, 1)], 1); mix *= np.clip((DUR - tt) / 0.25, 0, 1)[:, None]
sf.write(os.path.join(OUT, 'mix.wav'), mix.astype(np.float32), SR)
for i, (a, b) in enumerate(SIL, 1):
    sl = slice(int(a * SR), int(b * SR)); print(f'lặng {i}: {a:.2f}-{b:.2f}s, nhạc/foley max', f'{max(np.abs(music[sl]).max(), np.abs(foley[sl]).max()):.1e}', '| mix max', f'{np.abs(mix[sl]).max():.3e}')
used = ['jazz_bass', 'vibraphone', 'marimba', 'kalimba', 'glockenspiel', 'tubular_bells']; cr = S.credits(used); open(os.path.join(OUT, 'instruments.txt'), 'w').write('\n'.join(cr) if isinstance(cr, list) else str(cr))
print('mix', mix.shape, 'peak', round(float(np.abs(mix).max()), 3))
