"""mix.py — IT-16 (microgame): groove (bass pizz, marimba, kalimba, trumpet stab, kick/hat tổng hợp) tăng nhịp theo từng microgame + foley theo events.json + lời đọc Hải Đăng → out/mix.wav
Chạy: "$LIB/.venv/bin/python" video/mix.py (sau tools/prepare.py và core/render/events.mjs). BPM theo nhịp lời: 100 → 140. Ba lặng thật (nhạc + foley = 0): K.sil1–3."""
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
rng = np.random.default_rng(16); tt = np.arange(N) / SR
rms = lambda x: float(np.sqrt(np.mean(np.square(x)) + 1e-12)); db = lambda x: 20 * np.log10(x + 1e-12)
smooth = lambda x, sec: np.convolve(x, np.ones(max(1, int(sec * SR))) / max(1, int(sec * SR)), 'same')
v, vsr = sf.read(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.vi.wav'), dtype='float32')
if v.ndim > 1: v = v.mean(1)
if vsr != SR: v = soxr.resample(v, vsr, SR)
vo = np.zeros(N); vo[:min(N, len(v))] = v[:N]; vo = hp(vo, 90); vo = compress(vo / (np.abs(vo).max() + 1e-9) * 0.9, thr=0.22, ratio=3.0, att=0.003, rel=0.12)
env = smooth(np.abs(vo), 0.08); vmask = (env > 0.02).astype(float); vmask = smooth(np.maximum(vmask, np.roll(vmask, int(0.12 * SR))), 0.15); vmask = np.clip(vmask * 1.3, 0, 1)
foley = np.zeros((N, 2)); ev = []
for e in EV:
    t, ty, p, vv, pan = e['t'], e['type'], int(e.get('p', 0)), e.get('v', 1), e.get('pan', 0)
    if ty == 'tick': ev.append((t, 'marimba', p, 0.25, 0.3 * vv, pan, 0.5)); add(foley, hp(click(pitch=1.2, v=1.0), 2500) * 0.03, t, 1.0, pan)
    elif ty == 'glock': ev.append((t, 'glockenspiel', p, 1.4, 0.4, pan, 0.5))
    elif ty == 'plink': ev.append((t, 'kalimba', p, 0.8, 0.45, 0.0, 0.6)); add(foley, hp(click(pitch=1.6, v=1.0), 3000) * 0.05, t, 1.0, 0.0)
    elif ty == 'pop': ev.append((t, 'kalimba', p, 0.5, 0.4, 0.1, 0.5)); add(foley, hp(click(pitch=1.0, v=1.0), 1800) * 0.05, t, 1.0, 0.0)
    elif ty == 'land': add(foley, lp(thump(v=1.0, f=90), 900) * 0.16 * vv, t, 1.0, 0.0)
    elif ty == 'bonk': add(foley, lp(thump(v=1.0, f=140), 1400) * 0.2 * vv, t, 1.0, 0.0); ev.append((t, 'marimba', 48, 0.3, 0.4, 0.0, 0.5))
    elif ty == 'stab': ev.append((t, 'trumpet_stac', 67, 0.25, 0.45, 0.0, 0.5)); ev.append((t, 'trumpet_stac', 71, 0.25, 0.4, 0.0, 0.45)); add(foley, lp(thump(v=1.0, f=60), 400) * 0.2, t, 1.0, 0.0)
    elif ty == 'whoosh': add(foley, lp(whoosh(0.5, 1.0), 2800) * 0.07 * vv, t, 1.0, 0.0)
foley *= (1 - 0.5 * vmask)[:, None]
room = lp(rng.standard_normal(N), 500, 2) * 0.003; foley += np.stack([room, np.roll(room, 997)], 1)
CH = {'G': (43, [67, 71, 74, 79, 83]), 'Em': (40, [64, 67, 71, 76, 79]), 'C': (48, [67, 72, 76, 79, 84]), 'D': (38, [66, 69, 74, 78, 81])}
SEG = [(0, K['beat2'], 100, 'G'), (K['beat2'], K['beat3'], 104, 'Em'), (K['beat3'], K['beat4'], 108, 'C'), (K['beat4'], K['beat5'], 116, 'G'), (K['beat5'], K['beat6'], 122, 'Em'), (K['beat6'], K['beat7'], 128, 'C'), (K['beat7'], K['beat8'], 132, 'G'), (K['beat8'], K['beat9'], 136, 'Em'), (K['beat9'], K['beat10'], 140, 'D')]
kick = np.zeros((N, 2)); hat = np.zeros((N, 2))
for a, b, bpm, ch in SEG:
    bt = 60 / bpm; r, arp = CH[ch]; t = a; k = 0
    while t < b - 0.05:
        ev.append((t, 'marimba', arp[(0, 2, 1, 3, 2, 4)[k % 6]] - 12, 0.4, 0.26 + 0.05 * (k % 2 == 0), 0.2 * ((k % 3) - 1), 0.5))
        if k % 2 == 0: ev.append((t, 'contrabass_pizz', r, 0.6, 0.5, -0.1, 0.8)); add(kick, lp(thump(v=1.0, f=70), 300) * 0.22, t, 1.0, 0.0)
        if k % 4 == 3: ev.append((t + bt / 2, 'trumpet_stac', arp[2], 0.2, 0.3, 0.0, 0.4))
        add(hat, hp(click(pitch=2.2, v=1.0), 5000) * (0.035 if k % 2 else 0.02), t + bt / 2, 1.0, 0.2); t += bt; k += 1
DONE = K['beat10'] + 0.05
for i, p in enumerate([50, 57, 62, 67, 71, 74]): ev.append((DONE + i * 0.035, 'harp', p, 2.5, 0.6, -0.3 + 0.12 * i, 0.9))
ev += [(DONE, 'vibraphone', 62, 3.0, 0.5, 0.0, 0.6), (DONE, 'contrabass_pizz', 38, 1.5, 0.6, 0.0, 0.85)]
S.seed(16); music = S.render(ev, dur=DUR + 3, master=False)[:N]; music = S.room(music, size=0.3, mix=0.15)
music = music - 0.37 * np.stack([bp(music[:, 0], 300, 4000), bp(music[:, 1], 300, 4000)], 1); music = music + kick + hat
music *= (1 - 0.45 * vmask)[:, None]; music *= np.clip((DUR - tt) / 1.0, 0, 1)[:, None]
for a, b in SIL:
    i0, i1 = int(a * SR), int(b * SR); r = int(0.03 * SR)
    for x in (music, foley): x[i0:i1] = 0; x[i0 - r:i0] *= np.linspace(1, 0, r)[:, None]
spk = vmask > 0.5; m_rms = rms(music[spk].mean(1)); v_rms = rms(vo[spk]); vg = (m_rms * 10 ** (11 / 20)) / v_rms
mix = foley + music + np.stack([vo * vg, vo * vg], 1)
print(f'lời hơn nhạc (RMS khi đọc): {db(rms(vo[spk]) * vg) - db(rms(music[spk].mean(1))):.1f} dB; hơn foley: {db(rms(vo[spk]) * vg) - db(rms(foley[spk].mean(1))):.1f} dB')
mix = np.stack([limit(compress(mix[:, c], thr=0.35, ratio=2.0)) for c in (0, 1)], 1); mix *= np.clip((DUR - tt) / 0.25, 0, 1)[:, None]
mix[:int(0.6 * SR)] *= np.linspace(0.55, 1.0, int(0.6 * SR))[:, None]   # stab đầu phim nhỏ hơn: tránh vọt đỉnh sau chuẩn hoá
mix *= 0.85
sf.write(os.path.join(OUT, 'mix.wav'), mix.astype(np.float32), SR)
for i, (a, b) in enumerate(SIL, 1): print(f'lặng {i}: {a:.2f}–{b:.2f}s, nhạc/foley max', f'{max(np.abs(music[int(a*SR):int(b*SR)]).max(), np.abs(foley[int(a*SR):int(b*SR)]).max()):.1e}')
used = ['contrabass_pizz', 'marimba', 'kalimba', 'glockenspiel', 'harp', 'vibraphone', 'trumpet_stac']; cr = S.credits(used); open(os.path.join(OUT, 'instruments.txt'), 'w').write('\n'.join(cr) if isinstance(cr, list) else str(cr))
print('mix', mix.shape, 'peak', round(float(np.abs(mix).max()), 3))
