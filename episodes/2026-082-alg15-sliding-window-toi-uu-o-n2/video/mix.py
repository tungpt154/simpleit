"""mix.py — ALG-15 (marker-paper): foley bút lông trên giấy theo events.json + nhạc (jazz bass đi, vibraphone, nylon guitar, bassoon staccato, woodblock/shaker; harp + glockenspiel chỉ ở nét đỏ; sample CC0 của thư viện) + lời đọc Hải Đăng → out/mix.wav
Chạy: "$LIB/.venv/bin/python" video/mix.py   (sau tools/prepare.py và core/render/events.mjs)
92 BPM, La Mixolydian → Mi thứ (phần giới hạn) → La giải. Hai lặng thật (nhạc + foley = 0): K.sil1–2 đúng chỗ lời đọc nghỉ."""
import json, os, sys
import numpy as np, soundfile as sf, soxr
LIB = os.environ.get('LIB', os.path.expanduser('~/lemo-opuscar')); sys.path.insert(0, LIB)
from core.audio import sampler as S
from core.audio.sfx import SR, bp, lp, hp, add, compress, limit, click, whoosh, thump
D = os.path.dirname(os.path.abspath(__file__)); EP = os.path.dirname(D)
OUT = os.environ.get('OUT', os.path.join(D, 'out')); os.makedirs(OUT, exist_ok=True)
TL = json.load(open(os.path.join(D, 'timeline.json'))); K = TL['K']; DUR = float(TL['dur']); N = int(DUR * SR)
EV = [e for e in json.load(open(os.path.join(D, 'events.json')))['ev'] if e['t'] >= 0]
SIL = [tuple(x) for x in TL['sil']]
rng = np.random.default_rng(82); tt = np.arange(N) / SR
rms = lambda x: float(np.sqrt(np.mean(np.square(x)) + 1e-12)); db = lambda x: 20 * np.log10(x + 1e-12)
smooth = lambda x, sec: np.convolve(x, np.ones(max(1, int(sec * SR))) / max(1, int(sec * SR)), 'same')
v, vsr = sf.read(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.vi.wav'), dtype='float32')
if v.ndim > 1: v = v.mean(1)
if vsr != SR: v = soxr.resample(v, vsr, SR)
vo = np.zeros(N); vo[:min(N, len(v))] = v[:N]; vo = hp(vo, 90); vo = compress(vo / (np.abs(vo).max() + 1e-9) * 0.9, thr=0.22, ratio=3.0, att=0.003, rel=0.12)
env = smooth(np.abs(vo), 0.08); vmask = (env > 0.02).astype(float); vmask = smooth(np.maximum(vmask, np.roll(vmask, int(0.12 * SR))), 0.15); vmask = np.clip(vmask * 1.3, 0, 1)
# ---------- foley ----------
foley = np.zeros((N, 2)); ev = []
def pen(t, d, p, v):   # nét bút lông: nhiễu băng 1,8–5 kHz, nhanh dần rồi chậm, rung nhẹ
    n = int(max(0.06, d) * SR); x = rng.standard_normal(n); x = bp(x, 1800, 5200); e = np.sin(np.linspace(0, np.pi, n)) ** 0.7 * (0.8 + 0.2 * np.sin(np.linspace(0, d * 38, n)))
    add(foley, (x * e * 0.05 * v)[:, None].repeat(2, 1)[:, 0], t, 1.0, p)
for e in EV:
    t, ty, vv, p = e['t'], e['type'], e.get('v', 1), e.get('pan', 0)
    if ty == 'pen': pen(t, e['d'], p, vv)
    elif ty == 'tok': add(foley, lp(thump(v=1.0, f=140), 900) * 0.07 * vv, t, 1.0, p)
    elif ty == 'pop': add(foley, lp(thump(v=1.0, f=120), 900) * 0.10, t, 1.0, p); ev.append((t, 'vibraphone', 81, 1.2, 0.5, 0.0, 0.5))
    elif ty == 'peel':
        n = int(0.55 * SR); x = bp(rng.standard_normal(n), 1200, 6000) * (np.sin(np.linspace(0, np.pi, n)) ** 1.5) * np.linspace(0.6, 1.2, n); add(foley, x * 0.07, t + .05, 1.0, 0.0)
        add(foley, lp(whoosh(0.5, 1.0), 2500) * 0.05, t + .1, 1.0, 0.0)
foley *= (1 - 0.5 * vmask)[:, None]
room = lp(rng.standard_normal(N), 500, 2) * 0.003; foley += np.stack([room, np.roll(room, 997)], 1)
# ---------- nhạc ----------
BT = 60 / 92
CH = {'A': (45, [57, 61, 64, 67, 69], [45, 52, 57, 61]), 'D': (50, [62, 66, 69, 74, 78], [50, 57, 62, 66]), 'Em': (40, [59, 64, 67, 71, 76], [40, 47, 52, 55])}
def note(t, inst, p, d, vel, pan, gain): ev.append((t, inst, p, d, vel, pan, gain))
def walk(a, b, chord, vel=0.5, guitar=False, shaker=False, wood=False, step=BT):
    r, arp, wk = CH[chord]; t = a; k = 0
    while t < b - 0.05:
        note(t, 'jazz_bass', wk[[0, 2, 1, 3][k % 4]] - (0 if wk[0] > 40 else 0), 0.55, vel + 0.05 * (k % 2 == 0), -0.1, 0.9)
        if guitar and k % 2 == 1: note(t + step / 2, 'guitar_nylon', arp[(k // 2) % 4], 0.5, 0.32, 0.25, 0.6)
        if shaker: note(t + step / 2, 'shaker', 'down', 0.1, 0.18, 0.3, 0.5)
        if wood and k % 4 == 3: note(t, 'woodblock', 'a', 0.1, 0.22, -0.3, 0.5)
        t += step; k += 1
def gap(a, b, chord, **kw):
    for (s0, s1) in SIL:
        if a < s1 and b > s0:
            walk(a, s0 - 0.02, chord, **kw); walk(s1 + 0.02, b, chord, **kw); return
    walk(a, b, chord, **kw)
note(0.15, 'vibraphone', 76, 1.6, 0.35, 0.1, 0.5)
gap(0.5, K['beat2'], 'A', vel=0.42)
gap(K['beat2'], K['beat4'], 'A', vel=0.5, shaker=True, guitar=True)
gap(K['beat4'], K['beat5'], 'D', vel=0.5, guitar=True, shaker=True, wood=True)
gap(K['beat5'], K['beat6'], 'D', vel=0.5, guitar=True, shaker=True)
gap(K['beat6'], K['beat7'], 'A', vel=0.45, shaker=True)
gap(K['beat7'], K['peel7b'] - 0.3, 'A', vel=0.42, guitar=True)
t = K['sil1_b'] + 0.02
for j, p in enumerate([52, 59, 64, 67]): note(t + 0.07 * j, 'bassoon_stac', p, 0.6, 0.45, -0.2 + 0.15 * j, 0.7)
gap(K['sil1_b'] + 0.3, K['sil2_a'], 'Em', vel=0.4, guitar=True)
for j, p in enumerate([57, 61, 64, 69]): note(K['sil2_b'] + 0.04 + 0.09 * j, 'vibraphone', p, 1.8, 0.4, -0.2 + 0.15 * j, 0.55)
gap(K['sil2_b'] + 0.3, K['beat9'], 'A', vel=0.45, guitar=True)
for e in EV:
    if e['type'] == 'red': note(e['t'], 'harp', 81 + (int(e['t']) % 3) * 2, 1.4, 0.55, 0.15, 0.8)
    if e['type'] == 'last':
        for i, p in enumerate([57, 64, 69, 73, 76]): note(e['t'] + i * 0.05, 'harp', p, 2.0, 0.6, -0.3 + 0.15 * i, 0.9)
        note(e['t'] + 0.05, 'glockenspiel', 93, 2.0, 0.4, 0.2, 0.5)
DONE = K['beat9'] + 0.1
for i, p in enumerate([45, 57, 64, 69, 73]): note(DONE + i * 0.035, 'harp', p, 2.5, 0.55, -0.3 + 0.12 * i, 0.9)
note(DONE, 'jazz_bass', 33, 2.0, 0.6, 0.0, 0.9); note(DONE + 0.1, 'vibraphone', 81, 3.0, 0.4, 0.0, 0.5)
S.seed(82); music = S.render(ev, dur=DUR + 3, master=False)[:N]; music = S.room(music, size=0.35, mix=0.15)
music = music - 0.37 * np.stack([bp(music[:, 0], 300, 4000), bp(music[:, 1], 300, 4000)], 1); music *= (1 - 0.45 * vmask)[:, None]
music *= np.clip((DUR - tt) / 1.0, 0, 1)[:, None]
for a, b in SIL:
    i0, i1 = int(a * SR), int(b * SR); r = int(0.03 * SR)
    for x in (music, foley): x[i0:i1] = 0; x[i0 - r:i0] *= np.linspace(1, 0, r)[:, None]
spk = vmask > 0.5; m_rms = rms(music[spk].mean(1)); v_rms = rms(vo[spk]); vg = (m_rms * 10 ** (10 / 20)) / v_rms
mix = foley + music + np.stack([vo * vg, vo * vg], 1)
print(f'lời hơn nhạc (RMS khi đọc): {db(rms(vo[spk]) * vg) - db(rms(music[spk].mean(1))):.1f} dB; hơn foley: {db(rms(vo[spk]) * vg) - db(rms(foley[spk].mean(1))):.1f} dB')
mix = np.stack([limit(compress(mix[:, c], thr=0.35, ratio=2.0)) for c in (0, 1)], 1); mix *= np.clip((DUR - tt) / 0.25, 0, 1)[:, None]
sf.write(os.path.join(OUT, 'mix.wav'), mix.astype(np.float32), SR)
for i, (a, b) in enumerate(SIL, 1): print(f'lặng {i}: {a:.2f}–{b:.2f}s, nhạc/foley max', f'{max(np.abs(music[int(a*SR):int(b*SR)]).max(), np.abs(foley[int(a*SR):int(b*SR)]).max()):.1e}')
used = ['jazz_bass', 'vibraphone', 'guitar_nylon', 'bassoon_stac', 'woodblock', 'shaker', 'harp', 'glockenspiel']; cr = S.credits(used); open(os.path.join(OUT, 'instruments.txt'), 'w').write('\n'.join(cr) if isinstance(cr, list) else str(cr))
print('mix', mix.shape, 'peak', round(float(np.abs(mix).max()), 3))
