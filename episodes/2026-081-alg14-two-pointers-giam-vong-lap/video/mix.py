"""mix.py — ALG-14 (ascii-crt): nhạc analog-synth tổng hợp bằng numpy (sóng răng cưa lọc, drone sub, pad) + foley bàn phím/relay/tick theo events.json + lời đọc Hải Đăng → out/mix.wav
Chạy: "$LIB/.venv/bin/python" video/mix.py   (sau tools/prepare.py và core/render/events.mjs). Không dùng sample/ file ngoài: mọi âm là tổng hợp trong mã.
Nhạc 100 BPM (0,6 s/nhịp), La thứ → Fa → Đô → Sol theo nhịp lời. Hai lặng thật (nhạc + foley = 0): K.sil1, K.sil2, đúng chỗ lời đọc nghỉ."""
import json, os, sys
import numpy as np, soundfile as sf, soxr
from scipy.signal import sosfilt, butter
LIB = os.environ.get('LIB', os.path.expanduser('~/lemo-opuscar')); sys.path.insert(0, LIB)
from core.audio.sfx import SR, bp, lp, hp, add, compress, limit, click, whoosh, thump
D = os.path.dirname(os.path.abspath(__file__)); EP = os.path.dirname(D)
OUT = os.environ.get('OUT', os.path.join(D, 'out')); os.makedirs(OUT, exist_ok=True)
TL = json.load(open(os.path.join(D, 'timeline.json'))); K = TL['K']; DUR = float(TL['dur']); N = int(DUR * SR); SIL = [tuple(x) for x in TL['sil']]
EV = [e for e in json.load(open(os.path.join(D, 'events.json')))['ev'] if e['t'] >= 0]
rng = np.random.default_rng(14); tt = np.arange(N) / SR
rms = lambda x: float(np.sqrt(np.mean(np.square(x)) + 1e-12)); db = lambda x: 20 * np.log10(x + 1e-12)
smooth = lambda x, sec: np.convolve(x, np.ones(max(1, int(sec * SR))) / max(1, int(sec * SR)), 'same')
mtof = lambda m: 440.0 * 2 ** ((m - 69) / 12)
# ---------- lời đọc ----------
v, vsr = sf.read(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.vi.wav'), dtype='float32')
if v.ndim > 1: v = v.mean(1)
if vsr != SR: v = soxr.resample(v, vsr, SR)
vo = np.zeros(N); vo[:min(N, len(v))] = v[:N]; vo = hp(vo, 90); vo = compress(vo / (np.abs(vo).max() + 1e-9) * 0.9, thr=0.22, ratio=3.0, att=0.003, rel=0.12)
env = smooth(np.abs(vo), 0.08); vmask = (env > 0.02).astype(float); vmask = smooth(np.maximum(vmask, np.roll(vmask, int(0.12 * SR))), 0.15); vmask = np.clip(vmask * 1.3, 0, 1)
# ---------- synth ----------
def saw(f, d, detune=(0.0, 0.006)):
    n = int(d * SR); t = np.arange(n) / SR; x = np.zeros(n)
    for dt in detune: x += 2 * ((t * f * (1 + dt)) % 1.0) - 1
    return x / len(detune)
def voice(m, d, vel=0.3, cut=1800, att=0.01, rel=0.25):
    f = mtof(m); n = int((d + rel) * SR); x = np.zeros(n); s = saw(f, d + rel)
    e = np.minimum(np.arange(n) / (att * SR), 1.0) * np.exp(-np.arange(n) / SR / (d * 0.6 + 0.05)); e[int(d * SR):] *= np.exp(-np.arange(n - int(d * SR)) / SR / (rel * 0.35))
    s = s * e; fc = np.minimum(cut * (0.35 + 0.65 * np.exp(-np.arange(n) / SR / 0.18)), SR * 0.45)
    out = np.zeros(n); y = 0.0; a = 1 - np.exp(-2 * np.pi * fc / SR)       # lọc 1 cực, cutoff đi xuống (lọc ladder rút gọn)
    for i in range(n): y += a[i] * (s[i] - y); out[i] = y
    return out * vel
music = np.zeros((N, 2)); foley = np.zeros((N, 2))
def put(buf, x, at, pan=0.0, g=1.0):
    i = int(at * SR); 
    if i < 0 or i >= N: return
    x = x[:N - i]; buf[i:i + len(x), 0] += x * g * (1 - max(pan, 0) * .5); buf[i:i + len(x), 1] += x * g * (1 + min(pan, 0) * .5)
BT = 0.6
CH = {'Am': (45, [57, 60, 64, 69, 72]), 'F': (41, [57, 60, 65, 69, 72]), 'C': (48, [55, 60, 64, 67, 72]), 'G': (43, [55, 59, 62, 67, 71])}
def arp(a, b, chord, step=BT / 2, vel=0.16, pat=(0, 1, 2, 3, 2, 1), cut=1600, bass=True, pad=True):
    r, notes = CH[chord]; t = a; k = 0
    while t < b - 0.08:
        put(music, voice(notes[pat[k % len(pat)]], step * 0.8, vel * (1.25 if k % 4 == 0 else 1), cut), t, pan=0.25 * ((k % 3) - 1)); t += step; k += 1
    if bass: put(music, voice(r - 12, b - a, 0.20, 500, 0.08, 0.5), a, g=1.0)
    if pad:
        for m in (notes[0], notes[2], notes[3]): put(music, voice(m - 12, b - a, 0.05, 900, 0.5, 0.8), a, pan=0.1)
b = lambda k: K[f'beat{k}']
arp(0.3, b(2), 'Am', BT, 0.12, bass=False); arp(b(2), b(3), 'Am'); arp(b(3), b(4), 'F', BT / 2, 0.15); arp(b(4), b(5), 'C', BT / 2, 0.17)
arp(b(5), b(6), 'F', BT, 0.14, bass=False); arp(b(6), SIL[0][0] - .03, 'Am', BT, 0.14)
arp(SIL[0][1] + .02, b(7), 'G', BT / 2, 0.17, cut=2400)       # sau lặng: hợp âm đổi, nốt đầu quan trọng
arp(b(7), b(8), 'C', BT / 2, 0.15); arp(b(8), SIL[1][0] - .03, 'F', BT, 0.14); arp(SIL[1][1] + .02, b(9), 'Am', BT, 0.14, bass=True)
for i, m in enumerate([45, 52, 57, 60, 64]): put(music, voice(m, 2.6, 0.12, 1400, 0.04, 1.2), b(9) + 0.05 + 0.04 * i, pan=-.3 + .15 * i)
music *= np.clip((DUR - tt) / 1.4, 0, 1)[:, None]
# ---------- foley theo sự kiện ----------
for e in EV:
    t, ty, p, vv = e['t'], e['type'], e.get('p', 60), e.get('v', 1)
    if ty == 'key': put(foley, hp(click(pitch=0.85 + rng.random() * 0.35, v=1.0), 1800) * 0.05, t, rng.uniform(-.3, .3), vv)
    elif ty == 'tick': put(foley, voice(p + 12, 0.07, 0.13, 3500, 0.002, 0.12), t, 0, vv); put(foley, hp(click(pitch=1.4, v=1.0), 3000) * 0.04, t, 0, vv)
    elif ty == 'ping': put(foley, voice(p, 0.4, 0.2, 5000, 0.004, 0.9), t, 0, vv)
    elif ty == 'relay': put(foley, hp(click(pitch=0.7, v=1.0), 600) * 0.12, t, 0, vv); put(foley, lp(thump(v=1.0, f=140), 900) * 0.04, t, 0, vv)
    elif ty == 'buzz': x = np.sign(np.sin(2 * np.pi * 110 * np.arange(int(.14 * SR)) / SR)) * np.hanning(int(.14 * SR)); put(foley, lp(x, 1800) * 0.12, t, 0, vv)
    elif ty == 'sweep': put(foley, lp(whoosh(0.2, 1.0), 3500) * 0.05, t, 0, vv)
    elif ty == 'chord': [put(music, voice(p + o, e['d'], 0.1, 2200, 0.02, 1.0), t, pan=pn) for o, pn in ((0, -.2), (7, 0.0), (12, .2), (16, .1))]
room = lp(rng.standard_normal(N), 420, 2) * 0.0035 + 0.0012 * np.sin(2 * np.pi * 50 * tt) * np.clip(tt / 2, 0, 1)
foley += np.stack([room, np.roll(room, 811)], 1); foley *= (1 - 0.35 * vmask)[:, None]
music = lp(music.T, 9000, 2).T if False else music
music *= (1 - 0.45 * vmask)[:, None]
for a, c in SIL:
    i0, i1 = int(a * SR), int(c * SR); r = int(0.03 * SR)
    for x in (music, foley): x[i0:i1] = 0; x[i0 - r:i0] *= np.linspace(1, 0, r)[:, None]
spk = vmask > 0.5; m_rms = rms(music[spk].mean(1)); v_rms = rms(vo[spk]); vg = (m_rms * 10 ** (10 / 20)) / v_rms
mix = foley + music + np.stack([vo * vg, vo * vg], 1)
print(f'lời hơn nhạc (RMS khi đọc): {db(rms(vo[spk]) * vg) - db(rms(music[spk].mean(1))):.1f} dB; hơn foley: {db(rms(vo[spk]) * vg) - db(rms(foley[spk].mean(1))):.1f} dB')
mix = np.stack([limit(compress(mix[:, c], thr=0.35, ratio=2.0)) for c in (0, 1)], 1); mix *= np.clip((DUR - tt) / 0.25, 0, 1)[:, None]
sf.write(os.path.join(OUT, 'mix.wav'), mix.astype(np.float32), SR)
for i, (a, c) in enumerate(SIL, 1): print(f'lặng {i}: {a:.2f}–{c:.2f}s, nhạc/foley max {max(np.abs(music[int(a*SR):int(c*SR)]).max(), np.abs(foley[int(a*SR):int(c*SR)]).max()):.1e}')
print('mix', mix.shape, 'peak', round(float(np.abs(mix).max()), 3))
