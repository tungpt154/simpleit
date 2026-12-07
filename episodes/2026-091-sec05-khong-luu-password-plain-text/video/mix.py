"""mix.py — SEC-05 (visual-investigation): bed D thấp (contrabass + cello, sample CC0 của thư viện) + ostinato pizzicato dưới nhịp 7a–7b + vibraphone cho ✓ + foley giấy/bút chì/thump/click/gõ phím + lời đọc Hải Đăng → out/mix.wav
Chạy: "$LIB/.venv/bin/python" video/mix.py (sau tools/prepare.py và core/render/events.mjs). Không đồng hồ, không tích tắc. Hai lặng thật (nhạc + foley = 0) = TL.sil."""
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
rng = np.random.default_rng(91); tt = np.arange(N) / SR
rms = lambda x: float(np.sqrt(np.mean(np.square(x)) + 1e-12)); db = lambda x: 20 * np.log10(x + 1e-12)
smooth = lambda x, sec: np.convolve(x, np.ones(max(1, int(sec * SR))) / max(1, int(sec * SR)), 'same')
v, vsr = sf.read(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.vi.wav'), dtype='float32')
if v.ndim > 1: v = v.mean(1)
if vsr != SR: v = soxr.resample(v, vsr, SR)
vo = np.zeros(N); vo[:min(N, len(v))] = v[:N]; vo = hp(vo, 90); vo = compress(vo / (np.abs(vo).max() + 1e-9) * 0.9, thr=0.22, ratio=3.0, att=0.003, rel=0.12)
env = smooth(np.abs(vo), 0.08); vmask = (env > 0.02).astype(float); vmask = smooth(np.maximum(vmask, np.roll(vmask, int(0.12 * SR))), 0.15); vmask = np.clip(vmask * 1.3, 0, 1)
# ---------- foley ----------
foley = np.zeros((N, 2)); ev = []
def paper(): d = .22; return norm(bp(noise(d), 700, 3200) * np.sin(np.pi * t_(d) / d) ** 1.4) * 0.5
def pencil(): d = .30; x = hp(noise(d), 2200) * (0.6 + 0.4 * np.sin(2 * np.pi * 23 * t_(d))) * np.sin(np.pi * t_(d) / d); return norm(x) * 0.4
def key(): return hp(click(pitch=1.1, v=1.0), 1500) * 0.5
for e in EV:
    t, ty, vv = e['t'], e['type'], e.get('v', 1)
    if ty == 'paper': add(foley, paper() * 0.10, t, 1.0, rng.uniform(-.15, .15))
    elif ty == 'pencil': add(foley, pencil() * 0.09, t, 1.0, rng.uniform(-.3, .3))
    elif ty == 'thump': add(foley, lp(thump(v=1.0, f=60), 600) * 0.26 * vv, t, 1.0, 0.0)
    elif ty == 'click': add(foley, hp(click(pitch=.9, v=1.0), 1200) * 0.10, t, 1.0, 0.0)
    elif ty == 'key': add(foley, key() * 0.09, t, 1.0, rng.uniform(-.2, .2))
    elif ty == 'vib': ev.append((t, 'vibraphone', int(e.get('p', 72)), 1.6, 0.45, 0.2, 0.55))
foley *= (1 - 0.5 * vmask)[:, None]
hum = lp(rng.standard_normal(N), 300, 2) * 0.004 + 0.0015 * np.sin(2 * np.pi * 98 * tt); foley += np.stack([hum, np.roll(hum, 701)], 1)
# ---------- nhạc: chỉ bed; ostinato pizz ở nhịp 7a–7b; kết Dm add9 ----------
BT = 60 / 84
def note(t, inst, p, d, vel, pan, gain): ev.append((t, inst, p, d, vel, pan, gain))
t = 0.3
while t < K['cut10'] - 0.5:                       # D thấp giữ, thay mỗi ô nhịp (4 phách ≈ 2,86 s)
    note(t, 'contrabass', 38, 3.2, 0.45, -0.1, 0.9); note(t + 0.02, 'cellos', 50, 3.2, 0.35, 0.1, 0.55); t += 4 * BT
CH = [(38, 62), (34, 58), (43, 62), (33, 61)]       # Dm – B♭ – Gm – A
t = K['cut7'] + 0.1; k = 0
while t < K['cut7c'] - 0.05:
    root, third = CH[(k // 8) % 4]
    note(t, 'cellos_pizz', root + 12, .5, 0.4, -0.2, 0.7); note(t + BT / 2, 'violas_pizz', third + 12, .4, 0.3, 0.2, 0.5); t += BT; k += 1
DONE = K['cut10'] + 0.02
for i, p in enumerate([50, 57, 62, 65, 69]): ev.append((DONE + i * 0.04, 'vibraphone', p, 2.5, 0.4, -0.3 + 0.15 * i, 0.6))
S.seed(91); music = S.render(ev, dur=DUR + 3, master=False)[:N]; music = S.room(music, size=0.3, mix=0.15)
music *= (1 - 0.45 * vmask)[:, None]
music *= (1 - 0.25 * ((tt > K['cut8']) & (tt < K['cut9']))) [:, None]          # nhịp 8 hạ 3 dB
music *= np.clip((84.0 - tt) / 1.2, 0, 1)[:, None]                              # nhạc về 0 ≈ 84 s
for a, b in SIL:
    i0, i1 = int(a * SR), int(b * SR); r = int(0.03 * SR)
    for x in (music, foley): x[i0:i1] = 0; x[i0 - r:i0] *= np.linspace(1, 0, r)[:, None]
spk = vmask > 0.5; m_rms = rms(music[spk].mean(1)); v_rms = rms(vo[spk]); vg = (m_rms * 10 ** (14 / 20)) / v_rms
mix = foley + music + np.stack([vo * vg, vo * vg], 1)
print(f'lời hơn nhạc (RMS khi đọc): {db(rms(vo[spk]) * vg) - db(rms(music[spk].mean(1))):.1f} dB; hơn foley: {db(rms(vo[spk]) * vg) - db(rms(foley[spk].mean(1))):.1f} dB')
mix = np.stack([limit(compress(mix[:, c], thr=0.35, ratio=2.0)) for c in (0, 1)], 1); mix *= np.clip((DUR - tt) / 0.25, 0, 1)[:, None]
sf.write(os.path.join(OUT, 'mix.wav'), mix.astype(np.float32), SR)
for i, (a, b) in enumerate(SIL, 1): print(f'lặng {i}: {a:.2f}–{b:.2f}s, nhạc/foley max', f'{max(np.abs(music[int(a*SR):int(b*SR)]).max(), np.abs(foley[int(a*SR):int(b*SR)]).max()):.1e}')
used = ['contrabass', 'cellos', 'cellos_pizz', 'violas_pizz', 'vibraphone']; cr = S.credits(used); open(os.path.join(OUT, 'instruments.txt'), 'w').write('\n'.join(cr) if isinstance(cr, list) else str(cr))
print('mix', mix.shape, 'peak', round(float(np.abs(mix).max()), 3))
