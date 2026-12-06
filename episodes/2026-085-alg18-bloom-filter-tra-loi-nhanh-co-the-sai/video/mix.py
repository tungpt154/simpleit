"""mix.py — ALG-18 (bauhaus-shapes): nhạc mallet/pluck (marimba, kalimba, glockenspiel, vibraphone, pizzicato, harp; sample CC0 của thư viện) + foley theo events.json + lời đọc Hải Đăng → out/mix.wav
Chạy: "$LIB/.venv/bin/python" video/mix.py   (sau tools/prepare.py và core/render/events.mjs)
Nhạc 96 BPM, Sol trưởng → Mi thứ → Đô → Rê; tick marimba mỗi khối sáng (gia tốc ở hook). Ba lặng thật (nhạc + foley = 0): K.sil1–3, đúng chỗ lời đọc nghỉ."""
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
rng = np.random.default_rng(85); tt = np.arange(N) / SR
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
mn = lambda p: int(p)
for e in EV:
    t, ty, p, vv, pan = e['t'], e['type'], e.get('p', 0), e.get('v', 1), e.get('pan', 0)
    if ty == 'tick': ev.append((t, 'marimba', mn(p), 0.25, 0.3 * vv, pan, 0.55)); add(foley, hp(click(pitch=1.2, v=1.0), 2500) * 0.03, t, 1.0, pan)
    elif ty == 'glock': ev.append((t, 'glockenspiel', mn(p), 1.4, 0.4, pan, 0.55))
    elif ty == 'plink': ev.append((t, 'kalimba', mn(p), 0.7, 0.4 * vv, pan, 0.6)); add(foley, lp(thump(v=1.0, f=140), 900) * 0.05, t, 1.0, pan)
    elif ty == 'pop': ev.append((t, 'kalimba', mn(p), 0.5, 0.4, 0.1, 0.5))
    elif ty == 'pizz': ev.append((t, 'cellos_pizz', mn(p), 0.7, 0.5, 0.0, 0.85))
    elif ty == 'clack': add(foley, hp(click(pitch=0.8, v=1.0), 900) * 0.07 * vv, t, 1.0, 0.0)
    elif ty == 'snap': add(foley, hp(click(pitch=1.6, v=1.0), 2000) * 0.08 * vv, t, 1.0, 0.0)
    elif ty in ('land', 'thud'): add(foley, lp(thump(v=1.0, f=90), 900) * 0.15 * vv, t, 1.0, 0.0)
    elif ty == 'type': add(foley, hp(click(pitch=0.9 + rng.random() * 0.3, v=1.0), 1500) * 0.035, t, 1.0, rng.uniform(-.3, .3))
    elif ty == 'whoosh': add(foley, lp(whoosh(0.5, 1.0), 2800) * 0.07 * vv, t, 1.0, 0.0)
foley *= (1 - 0.5 * vmask)[:, None]
room = lp(rng.standard_normal(N), 500, 2) * 0.003; foley += np.stack([room, np.roll(room, 997)], 1)
# ---------- nhạc: 104 BPM, Am - F - C - G ----------
BT = 60 / 104
CH = {'Am': (45, [69, 72, 76, 81, 84]), 'F': (41, [65, 69, 72, 77, 81]), 'C': (48, [67, 72, 76, 79, 84]), 'G': (43, [67, 71, 74, 79, 83])}
def note(t, inst, p, d, vel, pan, gain): ev.append((t, inst, p, d, vel, pan, gain))
def bars(a, b, chord, tex='kalimba', step=BT, vel=0.26, pat=(0, 2, 1, 3, 2, 4), bass=True):
    r, arp = CH[chord]; t = a; k = 0
    while t < b - 0.05:
        note(t, tex, arp[pat[k % len(pat)]] - 12 * (tex == 'marimba'), 0.5, vel + 0.04 * (k % 2 == 0), 0.2 * ((k % 3) - 1), 0.5)
        if bass and k % 4 == 0: note(t, 'cellos_pizz', r, 0.7, 0.4, -0.1, 0.8)
        t += step; k += 1
note(0.1, 'glockenspiel', 91, 1.5, 0.35, 0.2, 0.5)
bars(0.5, K['beat2'], 'Am', 'kalimba', BT * 2, 0.22, bass=False)
bars(K['beat2'], K['beat3'], 'F', 'kalimba', BT)
bars(K['beat3'], K['beat4'], 'C', 'marimba', BT)
bars(K['beat4'], K['beat5'], 'G', 'marimba', BT)
bars(K['beat5'], K['sil1_a'] - 0.02, 'Am', 'marimba', BT)
for j, p in enumerate([57, 64, 69, 72]): ev.append(dict(t=K['sil1_b'] + 0.02 + 0.08 * j, inst='vibraphone_bowed', pitch=p, dur=K['beat6'] - K['sil1_b'] - 0.5, vel=0.4, pan=-0.3 + 0.2 * j, gain=0.5, attack=0.4))
bars(K['beat6'], K['sil2_a'] - 0.02, 'F', 'marimba', BT / 2, 0.22, bass=False)
note(K['sil2_b'] + 0.02, 'kalimba', 81, 1.0, 0.5, 0.0, 0.7)
bars(K['sil2_b'] + 0.3, K['beat7'], 'F', 'marimba', BT)
bars(K['beat7'], K['beat8'], 'C', 'kalimba', BT)
for j, p in enumerate([52, 59, 64, 67]): ev.append(dict(t=K['beat8'] + 0.02 + 0.08 * j, inst='vibraphone_bowed', pitch=p, dur=K['beat9'] - K['beat8'] - 0.4, vel=0.4, pan=-0.3 + 0.2 * j, gain=0.5, attack=0.5))
bars(K['beat9'], K['sil3_a'] - 0.02, 'G', 'kalimba', BT)
note(K['sil3_b'] + 0.02, 'glockenspiel', 84, 1.4, 0.45, 0.0, 0.6); bars(K['sil3_b'] + 0.3, K['beat10'], 'Am', 'kalimba', BT)
DONE = K['beat10'] + 0.05
for i, p in enumerate([45, 57, 64, 69, 72, 76]): ev.append((DONE + i * 0.035, 'harp', p, 2.5, 0.6, -0.3 + 0.12 * i, 0.9))
ev += [(DONE, 'vibraphone', 57, 3.0, 0.5, 0.0, 0.6), (DONE, 'cellos_pizz', 45, 1.5, 0.6, 0.0, 0.85)]
S.seed(85); music = S.render(ev, dur=DUR + 3, master=False)[:N]; music = S.room(music, size=0.4, mix=0.2)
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
used = ['cellos_pizz', 'marimba', 'kalimba', 'glockenspiel', 'harp', 'vibraphone', 'vibraphone_bowed']; cr = S.credits(used); open(os.path.join(OUT, 'instruments.txt'), 'w').write('\n'.join(cr) if isinstance(cr, list) else str(cr))
print('mix', mix.shape, 'peak', round(float(np.abs(mix).max()), 3))
