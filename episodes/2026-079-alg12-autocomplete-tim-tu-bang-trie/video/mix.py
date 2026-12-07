"""mix.py — ALG-12 (blueprint): nhạc baroque hai bè (harpsichord + bassoon staccato; violins spiccato vào từ Fig. 3; sample CC0 của thư viện)
+ foley giấy/bút/cao su theo events.json + lời đọc Hải Đăng → out/mix.wav
Chạy: "$LIB/.venv/bin/python" video/mix.py   (sau tools/prepare.py và core/render/events.mjs)
88 BPM, Rê thứ; chủ đề hai nốt ("một bước") được bassoon bắt chước thấp hơn hai quãng tám; Fig. 3 thêm violins spiccato;
ba lặng thật (nhạc + foley = 0) đúng chỗ lời đọc nghỉ (K.sil1–3); cadence đầy đủ rơi đúng lúc dấu đóng (K.stamp)."""
import json, os, sys
import numpy as np, soundfile as sf, soxr
LIB = os.environ.get('LIB', os.path.expanduser('~/lemo-opuscar')); sys.path.insert(0, LIB)
from core.audio import sampler as S
from core.audio.sfx import SR, bp, lp, hp, add, compress, limit, click, whoosh, thump, noise
D = os.path.dirname(os.path.abspath(__file__)); EP = os.path.dirname(D)
OUT = os.environ.get('OUT', os.path.join(D, 'out')); os.makedirs(OUT, exist_ok=True)
TL = json.load(open(os.path.join(D, 'timeline.json'))); K = TL['K']; DUR = float(TL['dur']); N = int(DUR * SR)
EV = [e for e in json.load(open(os.path.join(D, 'events.json')))['ev'] if e['t'] >= 0 and e.get('type') != 'cue']
SIL = [tuple(x) for x in TL['sil']]
rng = np.random.default_rng(12); tt = np.arange(N) / SR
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
def scratch(d, v=1.0, lo=2200, hi=6500):      # bút kỹ thuật: nhiễu băng 2–6 kHz, độ dài = độ dài nét
    n = noise(d); x = bp(n, lo, hi) * np.minimum(1, np.arange(len(n)) / (0.01 * SR)) * np.minimum(1, (len(n) - np.arange(len(n))) / (0.02 * SR))
    gr = 0.55 + 0.45 * np.sign(np.sin(2 * np.pi * (28 + rng.random() * 12) * np.arange(len(n)) / SR)); return x * gr * v * 0.08
def rubber(d, v=1.0):
    n = noise(d); x = bp(n, 700, 2600) * (0.6 + 0.4 * np.sin(2 * np.pi * 9 * np.arange(len(n)) / SR)); return x * np.minimum(1, np.arange(len(n)) / (0.02 * SR)) * np.minimum(1, (len(n) - np.arange(len(n))) / (0.05 * SR)) * v * 0.06
for e in EV:
    t, ty, p, vv, pan, d = e['t'], e['type'], e.get('p', 0), e.get('v', 1), e.get('pan', 0), e.get('d', 0.1)
    if ty == 'tick': ev.append((t, 'harpsichord', int(p), 0.3, 0.30 * vv, pan, 0.5)); add(foley, hp(click(pitch=1.2, v=1.0), 2500) * 0.03 * vv, t, 1.0, pan)
    elif ty == 'step': ev.append((t, 'harpsichord', int(p), 0.5, 0.45, pan, 0.6)); ev.append((t, 'glockenspiel', int(p) + 12, 1.0, 0.3, pan, 0.4)); add(foley, hp(click(pitch=1.0, v=1.0), 1800) * 0.05, t, 1.0, pan)
    elif ty == 'node': add(foley, hp(click(pitch=1.4, v=1.0), 2300) * 0.04, t, 1.0, rng.uniform(-.2, .2)); ev.append((t, 'harpsichord', int(p) + 12, 0.25, 0.22, 0.2, 0.4))
    elif ty == 'pen': add(foley, scratch(max(0.1, d), vv), t, 1.0, rng.uniform(-.2, .2))
    elif ty == 'letters':
        k = max(2, int(d / 0.09)); [add(foley, scratch(0.045 + rng.random() * 0.04, vv * 0.8, 2800, 7000), t + i * d / k, 1.0, rng.uniform(-.2, .2)) for i in range(k)]
    elif ty == 'hatch':
        k = max(3, int(d * 13)); [add(foley, scratch(0.05, 0.5, 3500, 7500), t + i / 13, 1.0, rng.uniform(-.3, .3)) for i in range(k)]
    elif ty == 'type': add(foley, hp(click(pitch=0.9 + rng.random() * 0.3, v=1.0), 1500) * 0.03, t, 1.0, rng.uniform(-.3, .3))
    elif ty == 'rub': add(foley, rubber(max(0.2, d)), t, 1.0, 0.0)
    elif ty == 'pan': add(foley, lp(whoosh(max(0.4, d), 1.0), 2500) * 0.07 * vv, t, 1.0, 0.0)
    elif ty == 'land': add(foley, lp(thump(v=1.0, f=90), 900) * 0.10 * vv, t, 1.0, 0.0)
    elif ty == 'miss': ev.append((t, 'bassoon_stac', 50, 0.4, 0.4, 0.0, 0.7)); add(foley, lp(thump(v=1.0, f=110), 700) * 0.05, t, 1.0, 0.0)
    elif ty == 'flag': ev.append((t, 'glockenspiel', int(p), 0.8, 0.28, 0.0, 0.45))
    elif ty == 'stamp': add(foley, lp(thump(v=1.0, f=60), 800) * 0.55, t, 1.0, 0.0); add(foley, hp(noise(0.12), 1200) * np.exp(-np.arange(int(0.12 * SR)) / (0.02 * SR)) * 0.08, t, 1.0, 0.0); add(foley, hp(click(pitch=0.7, v=1.0), 1000) * 0.2, t, 1.0, 0.0)
foley *= (1 - 0.5 * vmask)[:, None]
room = lp(rng.standard_normal(N), 500, 2) * 0.003; foley += np.stack([room, np.roll(room, 997)], 1)
# ---------- nhạc ----------
BT = 60 / 88
CH = {'Dm': (38, [62, 65, 69, 74, 77]), 'Gm': (43, [67, 70, 74, 79, 82]), 'F': (41, [65, 69, 72, 77, 81]), 'A': (45, [69, 73, 76, 81, 85]), 'Bb': (46, [70, 74, 77, 82, 86])}
def note(t, inst, p, d, vel, pan, gain): ev.append((t, inst, p, d, vel, pan, gain))
def bars(a, b, chord, step=BT, vel=0.28, pat=(0, 1, 2, 1, 3, 2), bass=True, spic=False):
    r, arp = CH[chord]; t = a; k = 0
    while t < b - 0.05:
        note(t, 'harpsichord', arp[pat[k % len(pat)]], 0.5, vel + 0.05 * (k % 2 == 0), 0.2 * ((k % 3) - 1), 0.5)
        if bass and k % 2 == 1: note(t, 'bassoon_stac', r, 0.35, 0.38, -0.1, 0.8)          # bè bắt chước, thấp hai quãng tám, lệch nửa phách
        if spic and k % 2 == 0: note(t + step / 2, 'violins_spic', arp[(pat[k % len(pat)] + 2) % 5] - 12, 0.2, 0.26, 0.3, 0.55)
        t += step; k += 1
note(0.1, 'glockenspiel', 86, 1.2, 0.3, 0.2, 0.45)
bars(0.4, K['beat2'], 'Dm', BT, 0.24)
bars(K['beat2'], K['beat3'], 'Gm', BT, 0.26)
bars(K['beat3'], K['beat4'], 'F', BT / 2, 0.24, spic=True)                       # Fig. 3: cây mọc, nhịp đôi
bars(K['beat4'], K['sil1_a'] - 0.02, 'Gm', BT, 0.28, spic=True)
note(K['sil1_b'] + 0.02, 'harpsichord', 77, 0.8, 0.5, 0.0, 0.7)                  # nốt đầu tiên sau lặng
bars(K['sil1_b'] + 0.3, K['beat5'], 'Gm', BT, 0.28, spic=True)
bars(K['beat5'], K['beat6'], 'Dm', BT / 2, 0.26, spic=True)
for j, p_ in enumerate([57, 64, 69]): ev.append((K['beat6'] + 0.05 + 0.1 * j, 'bassoon', p_ - 12, K['beat7'] - K['beat6'] - 0.6, 0.35, -0.2 + 0.2 * j, 0.55))   # hợp âm treo (Asus), không giải quyết
note(K['beat6'] + 0.3, 'harpsichord', 79, 0.9, 0.34, 0.3, 0.5); note(K['b6_car'], 'harpsichord', 76, 0.9, 0.34, -0.2, 0.5); note(K['b6_co'], 'glockenspiel', 88, 1.6, 0.4, 0.2, 0.5)
bars(K['beat7'], K['beat8'], 'F', BT, 0.26, spic=True)
bars(K['beat8'], K['sil2_a'] - 0.02, 'Gm', BT, 0.26)
note(K['sil2_b'] + 0.02, 'harpsichord', 74, 0.8, 0.5, 0.0, 0.7)
bars(K['sil2_b'] + 0.3, K['beat9'], 'Gm', BT, 0.26)
bars(K['beat9'], K['sil3_a'] - 0.02, 'Dm', BT, 0.26, spic=True)
bars(K['sil3_b'] + 0.0, K['stamp'] - 0.05, 'A', BT, 0.22, bass=False)             # chờ dấu đóng: A (át âm), chưa giải quyết
STP = K['stamp']                                                                  # cadence đầy đủ rơi đúng lúc dấu
for i, p_ in enumerate([50, 57, 62, 66, 69, 74]): ev.append((STP + i * 0.03, 'harp', p_, 2.8, 0.6, -0.3 + 0.12 * i, 0.9))
ev += [(STP, 'cellos_pizz', 38, 1.5, 0.7, 0.0, 0.9), (STP, 'bassoon', 38, 2.4, 0.45, 0.0, 0.6), (STP, 'harpsichord', 62, 1.4, 0.5, 0.0, 0.6), (STP + 0.01, 'harpsichord', 69, 1.4, 0.45, 0.1, 0.55)]
for j, p_ in enumerate([62, 65, 69]): ev.append((K['beat10'], 'bassoon', p_ - 12, 2.8, 0.3, -0.2 + 0.2 * j, 0.5))   # outro: hợp âm giữ, tắt dần
S.seed(12); music = S.render(ev, dur=DUR + 3, master=False)[:N]; music = S.room(music, size=0.4, mix=0.2)
music = music - 0.37 * np.stack([bp(music[:, 0], 300, 4000), bp(music[:, 1], 300, 4000)], 1); music *= (1 - 0.45 * vmask)[:, None]
music *= np.clip((DUR - tt) / 1.2, 0, 1)[:, None]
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
used = ['harpsichord', 'bassoon', 'bassoon_stac', 'violins_spic', 'harp', 'glockenspiel', 'cellos_pizz']; cr = S.credits(used); open(os.path.join(OUT, 'instruments.txt'), 'w').write('\n'.join(cr) if isinstance(cr, list) else str(cr))
print('mix', mix.shape, 'peak', round(float(np.abs(mix).max()), 3))
