"""mix.py — ALG-20 (risograph): nhạc mộc (bass ngón, vibraphone, guitar nylon, kalimba, glockenspiel; sample CC0 của thư viện) + shaker/clave tổng hợp + foley máy in (shhk, ka-chunk) + lời đọc Hải Đăng → out/mix.wav
Chạy: "$LIB/.venv/bin/python" video/mix.py   (sau tools/prepare.py và core/render/events.mjs)
104 BPM, Rê thứ → Fa → Sol thứ → Rê → Si giáng → La → Rê → Fa/Sol → Rê. Nhạc vào như các bản in: bass+shaker → +vibraphone/clave → +guitar → rút dần ở cảnh 8. Ba lặng thật (nhạc + foley = 0) = K.sil1–3."""
import json, os, sys
import numpy as np, soundfile as sf, soxr
LIB = os.environ.get('LIB', os.path.expanduser('~/lemo-opuscar')); sys.path.insert(0, LIB)
from core.audio import sampler as S
from core.audio.sfx import SR, bp, lp, hp, add, compress, limit, click, noise, thump, t_, env_exp, norm
D = os.path.dirname(os.path.abspath(__file__)); EP = os.path.dirname(D)
OUT = os.environ.get('OUT', os.path.join(D, 'out')); os.makedirs(OUT, exist_ok=True)
TL = json.load(open(os.path.join(D, 'timeline.json'))); K = TL['K']; DUR = float(TL['dur']); N = int(DUR * SR)
EV = [e for e in json.load(open(os.path.join(D, 'events.json')))['ev'] if e['t'] >= 0]
SIL = [tuple(x) for x in TL['sil']]
rng = np.random.default_rng(87); tt = np.arange(N) / SR
rms = lambda x: float(np.sqrt(np.mean(np.square(x)) + 1e-12)); db = lambda x: 20 * np.log10(x + 1e-12)
smooth = lambda x, sec: np.convolve(x, np.ones(max(1, int(sec * SR))) / max(1, int(sec * SR)), 'same')
v, vsr = sf.read(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.vi.wav'), dtype='float32')
if v.ndim > 1: v = v.mean(1)
if vsr != SR: v = soxr.resample(v, vsr, SR)
vo = np.zeros(N); vo[:min(N, len(v))] = v[:N]; vo = hp(vo, 90); vo = compress(vo / (np.abs(vo).max() + 1e-9) * 0.9, thr=0.22, ratio=3.0, att=0.003, rel=0.12)
env = smooth(np.abs(vo), 0.08); vmask = (env > 0.02).astype(float); vmask = smooth(np.maximum(vmask, np.roll(vmask, int(0.12 * SR))), 0.15); vmask = np.clip(vmask * 1.3, 0, 1)
# ---------- foley ----------
foley = np.zeros((N, 2)); ev = []
def feed(): d = .16; x = hp(noise(d), 1800) * np.sin(np.pi * t_(d) / d) ** 1.5; return norm(x) * 0.5
def chunk(vv):
    a = lp(thump(v=1.0, f=62), 700) * 0.9; c = hp(click(pitch=.7, v=1.0), 900) * 0.25; a[:len(c)] += c[:len(a)]; return a * vv
def rub(): d = .28; return norm(bp(noise(d), 600, 2600) * np.sin(np.pi * t_(d) / d)) * 0.35
for e in EV:
    t, ty, p, vv = e['t'], e['type'], e.get('p', 72), e.get('v', 1)
    if ty == 'feed': add(foley, feed() * 0.11, t, 1.0, -.1)
    elif ty == 'chunk': add(foley, chunk(vv) * 0.22, t + .12, 1.0, 0.0)
    elif ty == 'rub': add(foley, rub() * 0.06, t, 1.0, rng.uniform(-.3, .3))
    elif ty == 'tick': ev.append((t, 'kalimba', int(np.clip(p, 53, 73)), 0.3, 0.30, 0.1, 0.5)); add(foley, hp(click(pitch=1.3, v=1.0), 2500) * 0.02, t, 1.0, 0.0)
    elif ty == 'pop': ev.append((t, 'kalimba', int(np.clip(p, 53, 73)), 0.6, 0.4, -0.1, 0.6)); add(foley, hp(click(pitch=1.0, v=1.0), 1800) * 0.04, t, 1.0, 0.0)
    elif ty == 'glock': ev.append((t, 'glockenspiel', int(max(79, p)), 1.4, 0.4, 0.2, 0.5))
foley *= (1 - 0.5 * vmask)[:, None]
hum = lp(rng.standard_normal(N), 300, 2) * 0.004 + 0.0015 * np.sin(2 * np.pi * 98 * tt); foley += np.stack([hum, np.roll(hum, 701)], 1)
# ---------- nhạc ----------
BT = 60 / 104
CH = {'Dm': (38, [62, 65, 69, 74, 77]), 'F': (41, [60, 65, 69, 72, 77]), 'Gm': (43, [62, 67, 70, 74, 79]), 'Bb': (34, [58, 62, 65, 70, 74]), 'A': (33, [61, 64, 69, 73, 76])}
shaker = np.zeros((N, 2)); sh_ev = []
def note(t, inst, p, d, vel, pan, gain): ev.append((t, inst, p, d, vel, pan, gain))
def bars(a, b, chord, bass=True, vib=False, guit=False, shk=True, clave=False):
    r, arp = CH[chord]; t = a; k = 0
    while t < b - 0.05:
        if bass and k % 4 == 0: note(t, 'jazz_bass', r + 12 * (r < 36), 0.9, 0.55, -0.1, 0.9)
        if bass and k % 4 == 2: note(t, 'jazz_bass', r + 7 + 12 * (r < 36), 0.6, 0.45, -0.1, 0.8)
        if vib and k % 2 == 0: note(t, 'vibraphone', arp[(k // 2 + (1 if k % 8 > 3 else 0)) % 5] + (0 if k % 8 < 4 else 0), 1.4, 0.35, 0.3, 0.5)
        if guit and k % 1 == 0: note(t, 'guitar_nylon', arp[[0, 2, 1, 3, 2, 4][k % 6]] - 12, 0.4, 0.3, -0.3, 0.55)
        if shk: sh_ev.append((t, 0.9 if k % 2 == 0 else 0.5)); sh_ev.append((t + BT / 2, 0.35))
        if clave and k % 2 == 1: sh_ev.append((t, -1))
        t += BT; k += 1
sc = [0] + [K['beat%d' % i] for i in range(2, 10)] + [DUR]
ch = ['Dm', 'F', 'Gm', 'Dm', 'Bb', 'A', 'Dm', 'F', 'Dm']
note(0.25, 'glockenspiel', 86, 1.5, 0.35, 0.2, 0.5)
bars(0.4, sc[1], ch[0], True, False, False, True)
bars(sc[1], K['beat3'], ch[1], True, True, False, True, True)
bars(K['beat3'], K['beat4'], ch[2], True, True, False, True, True)
bars(K['beat4'], K['sil1_a'] - 0.02, ch[3], True, True, True, True, True)
bars(K['sil1_b'] + 0.06, K['beat6'] - 0.0, ch[3], True, True, True, True, True)
bars(K['sil2_b'] + 0.06, K['sil3_a'] - 0.02, ch[4] if False else 'Bb', True, True, False, True, False)
bars(K['sil3_b'] + 0.06, K['beat8'], 'Dm', False, True, False, True, False)      # nhịp 7: bass dừng lúc tải lệch; trở lại khi khớp (b7_100)
bars(K['b7_100'] - 0.02, K['beat8'], 'Dm', True, False, True, True, False)
bars(K['beat8'], K['beat8'] + 3.5, 'F', True, True, False, False, False)
bars(K['beat8'] + 3.5, K['beat9'], 'Gm', True, False, False, False, False)
DONE = K['beat9'] + 0.05
for i, p in enumerate([50, 57, 62, 65, 69]): ev.append((DONE + i * 0.04, 'guitar_nylon', p, 2.5, 0.55, -0.3 + 0.15 * i, 0.9))
ev += [(DONE, 'vibraphone', 62, 3.0, 0.5, 0.0, 0.6), (DONE, 'jazz_bass', 38, 1.5, 0.6, 0.0, 0.85)]
S.seed(87); music = S.render(ev, dur=DUR + 3, master=False)[:N]; music = S.room(music, size=0.3, mix=0.15)
sk = np.zeros(N)
for t, a in sh_ev:
    i = int(t * SR)
    if a < 0: c = hp(click(pitch=1.6, v=1.0), 1800) * 0.18; sk[i:i + len(c)] += c[:N - i]
    else: c = hp(noise(.07), 5000) * env_exp(.07, .02) * 0.05 * a; sk[i:i + len(c)] += c[:N - i]
music = music + np.stack([sk, sk], 1)
music = music - 0.3 * np.stack([bp(music[:, 0], 300, 4000), bp(music[:, 1], 300, 4000)], 1); music *= (1 - 0.45 * vmask)[:, None]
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
used = ['jazz_bass', 'vibraphone', 'guitar_nylon', 'kalimba', 'glockenspiel']; cr = S.credits(used); open(os.path.join(OUT, 'instruments.txt'), 'w').write('\n'.join(cr) if isinstance(cr, list) else str(cr))
print('mix', mix.shape, 'peak', round(float(np.abs(mix).max()), 3))
