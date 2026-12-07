"""mix.py — ALG-16 (assembly-line-diagram): hành khúc nhỏ 120 BPM (bassoon/clarinet/flute staccato, woodblock, marimba, glockenspiel; sample CC0 của thư viện) + foley theo events.json + lời đọc Hải Đăng → out/mix.wav
Chạy: "$LIB/.venv/bin/python" video/mix.py   (sau tools/prepare.py và core/render/events.mjs)
Ba lặng thật (nhạc + foley = 0): K.sil1–3, đúng chỗ lời đọc nghỉ."""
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
rng = np.random.default_rng(83); tt = np.arange(N) / SR
rms = lambda x: float(np.sqrt(np.mean(np.square(x)) + 1e-12)); db = lambda x: 20 * np.log10(x + 1e-12)
smooth = lambda x, sec: np.convolve(x, np.ones(max(1, int(sec * SR))) / max(1, int(sec * SR)), 'same')
# ---------- lời đọc ----------
v, vsr = sf.read(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.vi.wav'), dtype='float32')
if v.ndim > 1: v = v.mean(1)
if vsr != SR: v = soxr.resample(v, vsr, SR)
vo = np.zeros(N); vo[:min(N, len(v))] = v[:N]; vo = hp(vo, 90); vo = compress(vo / (np.abs(vo).max() + 1e-9) * 0.9, thr=0.22, ratio=3.0, att=0.003, rel=0.12)
env = smooth(np.abs(vo), 0.08); vmask = (env > 0.02).astype(float); vmask = smooth(np.maximum(vmask, np.roll(vmask, int(0.12 * SR))), 0.15); vmask = np.clip(vmask * 1.3, 0, 1)
# ---------- foley + nốt theo sự kiện ----------
foley = np.zeros((N, 2)); ev = []
for e in EV:
    t, ty, p, vv, pan = e['t'], e['type'], e.get('p', 0), e.get('v', 1), e.get('pan', 0)
    if ty == 'tick': ev.append((t, 'marimba', int(p), 0.25, 0.32 * vv, pan, 0.55)); add(foley, hp(click(pitch=1.2, v=1.0), 2500) * 0.03, t, 1.0, pan)
    elif ty == 'glock': ev.append((t, 'glockenspiel', int(p), 1.4, 0.4, pan, 0.55))
    elif ty == 'plink': ev.append((t, 'glockenspiel', int(p), 0.8, 0.35, 0.0, 0.55)); add(foley, hp(click(pitch=1.6, v=1.0), 3000) * 0.05, t, 1.0, 0.0)
    elif ty == 'pop': ev.append((t, 'marimba', int(p) - 12, 0.5, 0.35, 0.1, 0.5)); add(foley, hp(click(pitch=1.0, v=1.0), 1800) * 0.05, t, 1.0, 0.0)
    elif ty == 'wood': add(foley, bp(click(pitch=0.7, v=1.0), 700, 3000) * 0.16 * vv, t, 1.0, 0.0); add(foley, lp(thump(v=1.0, f=110), 900) * 0.07 * vv, t, 1.0, 0.0)
    elif ty == 'land': add(foley, lp(thump(v=1.0, f=90), 900) * 0.16 * vv, t, 1.0, 0.0)
    elif ty == 'drop': add(foley, lp(thump(v=1.0, f=70), 700) * 0.22 * vv, t, 1.0, 0.0); add(foley, hp(click(pitch=0.6, v=1.0), 1500) * 0.06, t + 0.04, 1.0, 0.0)
    elif ty == 'chain':
        for q in range(4): add(foley, hp(click(pitch=1.8 + 0.2 * q, v=1.0), 3500) * 0.05 * vv, t + 0.05 * q, 1.0, rng.uniform(-.2, .2))
    elif ty == 'click': add(foley, hp(click(pitch=1.4, v=1.0), 2000) * 0.09, t, 1.0, 0.0)
    elif ty == 'clunk': add(foley, lp(thump(v=1.0, f=80), 800) * 0.2 * vv, t, 1.0, 0.0); add(foley, hp(click(pitch=0.8, v=1.0), 1800) * 0.06, t, 1.0, 0.0)
    elif ty == 'rattle':
        for q in range(14): add(foley, hp(click(pitch=0.9 + rng.random() * 0.5, v=1.0), 1500) * 0.05 * vv, t + 0.06 * q, 1.0, rng.uniform(-.4, .4))
    elif ty == 'lock': add(foley, hp(click(pitch=1.1, v=1.0), 1600) * 0.12, t, 1.0, 0.0); add(foley, hp(click(pitch=1.5, v=1.0), 2400) * 0.1, t + 0.09, 1.0, 0.0); add(foley, lp(thump(v=1.0, f=95), 700) * 0.1, t + 0.09, 1.0, 0.0)
    elif ty == 'type': add(foley, hp(click(pitch=0.9 + rng.random() * 0.3, v=1.0), 1500) * 0.035, t, 1.0, rng.uniform(-.3, .3))
    elif ty == 'whoosh': add(foley, lp(whoosh(0.7, 1.0), 2800) * 0.07 * vv, t, 1.0, 0.0)
foley *= (1 - 0.5 * vmask)[:, None]
room = lp(rng.standard_normal(N), 500, 2) * 0.003; foley += np.stack([room, np.roll(room, 997)], 1)
# belt hum: băng chuyền chạy không dừng (rất nhỏ)
hum = lp(rng.standard_normal(N), 260, 2) * 0.004 * (0.7 + 0.3 * np.sin(2 * np.pi * 4 * tt)); foley += np.stack([hum, np.roll(hum, 311)], 1)
# ---------- nhạc: hành khúc 120 BPM ----------
BT = 0.5
CH = {'C': (36, 43, [60, 64, 67, 72, 76]), 'Am': (33, 40, [57, 60, 64, 69, 72]), 'F': (41, 48, [60, 65, 69, 72, 77]), 'G': (43, 38, [62, 67, 71, 74, 79]), 'Dm': (38, 45, [62, 65, 69, 74, 77])}
def note(t, inst, p, d, vel, pan, gain): ev.append((t, inst, p, d, vel, pan, gain))
def march(a, b, chord, bass=True, wood=True, clar=False, flute=False, mar=False, vel=0.3):
    r, f5, arp = CH[chord]; t = a; k = 0
    while t < b - 0.08:
        if bass and k % 2 == 0: note(t, 'bassoon_stac', r if k % 4 == 0 else f5, 0.4, vel + 0.08, -0.1, 0.8)
        if wood and k % 2 == 1: note(t, 'woodblock', 0, 0.1, 0.35, 0.15, 0.5)
        if clar: note(t, 'clarinet_stac', arp[(0, 2, 1, 3, 2, 4, 3, 2)[k % 8]], 0.3, vel, 0.2, 0.55)
        if flute and k % 2 == 0: note(t + BT / 2, 'flute_stac', arp[(2, 4, 3, 4)[(k // 2) % 4]] + 12, 0.25, vel - 0.06, 0.3, 0.4)
        if mar: note(t, 'marimba', arp[(0, 1, 2, 3)[k % 4]] - 12, 0.4, vel - 0.05, -0.2, 0.5)
        t += BT; k += 1
note(0.1, 'glockenspiel', 91, 1.5, 0.35, 0.2, 0.5)
march(0.5, K['beat2'], 'C', clar=False, wood=False)
march(K['beat2'], K['sil1_a'] - 0.02, 'C', clar=True)
note(K['sil1_b'] + 0.02, 'glockenspiel', 84, 1.0, 0.45, 0.0, 0.6)
march(K['sil1_b'] + 0.1, K['beat4'], 'Am', clar=True, flute=True)
march(K['beat4'], K['sil2_a'] - 0.02, 'F', clar=False, mar=True, vel=0.26)
for j, p in enumerate([53, 60, 65, 69]): ev.append(dict(t=K['sil2_b'] + 0.02 + 0.08 * j, inst='vibraphone_bowed', pitch=p, dur=2.2, vel=0.4, pan=-0.3 + 0.2 * j, gain=0.5, attack=0.4))
march(K['sil2_b'] + 0.3, K['beat6'], 'G', wood=True, clar=False, vel=0.26)
march(K['beat6'], K['beat7'], 'Am', clar=True)
march(K['beat7'], K['sil3_a'] - 0.02, 'F', clar=True, bass=False, vel=0.24)
for j, p in enumerate([50, 57, 62, 65]): ev.append(dict(t=K['sil3_b'] + 0.02 + 0.08 * j, inst='vibraphone_bowed', pitch=p, dur=K['beat9'] - K['sil3_b'] - 0.4, vel=0.4, pan=-0.3 + 0.2 * j, gain=0.5, attack=0.5))
march(K['sil3_b'] + 0.3, K['beat9'], 'Dm', clar=False, wood=False, vel=0.22)
march(K['beat9'], K['beat10'], 'G', clar=True, flute=True, vel=0.3)
DONE = K['beat10'] + 0.05
for i, p in enumerate([50, 57, 62, 67, 71, 74]): ev.append((DONE + i * 0.035, 'harp', p, 2.5, 0.6, -0.3 + 0.12 * i, 0.9))
ev += [(DONE, 'glockenspiel', 86, 3.0, 0.5, 0.0, 0.6), (DONE, 'bassoon_stac', 36, 1.5, 0.6, 0.0, 0.85)]
S.seed(83); music = S.render(ev, dur=DUR + 3, master=False)[:N]; music = S.room(music, size=0.4, mix=0.2)
music = music - 0.37 * np.stack([bp(music[:, 0], 300, 4000), bp(music[:, 1], 300, 4000)], 1); music *= (1 - 0.45 * vmask)[:, None]
music *= np.clip((DUR - tt) / 1.0, 0, 1)[:, None]
# ---------- lặng thật ----------
for a, b in SIL:
    i0, i1 = int(a * SR), int(b * SR); r = int(0.03 * SR)
    for x in (music, foley): x[i0:i1] = 0; x[i0 - r:i0] *= np.linspace(1, 0, r)[:, None]
spk = vmask > 0.5; m_rms = rms(music[spk].mean(1)); v_rms = rms(vo[spk]); vg = (m_rms * 10 ** (10 / 20)) / v_rms
mix = foley + music + np.stack([vo * vg, vo * vg], 1)
print(f'lời hơn nhạc (RMS khi đọc): {db(rms(vo[spk]) * vg) - db(rms(music[spk].mean(1))):.1f} dB; hơn foley: {db(rms(vo[spk]) * vg) - db(rms(foley[spk].mean(1))):.1f} dB')
mix = np.stack([limit(compress(mix[:, c], thr=0.35, ratio=2.0)) for c in (0, 1)], 1); mix *= np.clip((DUR - tt) / 0.25, 0, 1)[:, None]
sf.write(os.path.join(OUT, 'mix.wav'), mix.astype(np.float32), SR)
for i, (a, b) in enumerate(SIL, 1): print(f'lặng {i}: {a:.2f}–{b:.2f}s, nhạc/foley max', f'{max(np.abs(music[int(a*SR):int(b*SR)]).max(), np.abs(foley[int(a*SR):int(b*SR)]).max()):.1e}')
used = ['bassoon_stac', 'clarinet_stac', 'flute_stac', 'woodblock', 'marimba', 'glockenspiel', 'harp', 'vibraphone_bowed']; cr = S.credits(used); open(os.path.join(OUT, 'instruments.txt'), 'w').write('\n'.join(cr) if isinstance(cr, list) else str(cr))
print('mix', mix.shape, 'peak', round(float(np.abs(mix).max()), 3))
