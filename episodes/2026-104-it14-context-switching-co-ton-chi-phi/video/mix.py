"""mix.py — IT-14 (hologram-hud): nhạc lạnh (vibraphone, glockenspiel, harp, bass xung tổng hợp; sample CC0 của thư viện) + foley HUD theo events.json + lời đọc Hải Đăng → out/mix.wav
Chạy: "$LIB/.venv/bin/python" video/mix.py   (sau tools/prepare.py và core/render/events.mjs)
Nhạc 92 BPM, Am – F – C – G; mỗi phần thêm một lớp; ba lặng thật (nhạc + foley = 0): K.sil1–3, đúng chỗ lời đọc nghỉ; âm đầu tiên sau lặng là tiếng khoá mục tiêu."""
import json, os, sys
import numpy as np, soundfile as sf, soxr
LIB = os.environ.get('LIB', os.path.expanduser('~/lemo-opuscar')); sys.path.insert(0, LIB)
from core.audio import sampler as S
from core.audio.sfx import SR, bp, lp, hp, add, compress, limit, click, whoosh, thump, noise, t_
D = os.path.dirname(os.path.abspath(__file__)); EP = os.path.dirname(D)
OUT = os.environ.get('OUT', os.path.join(D, 'out')); os.makedirs(OUT, exist_ok=True)
TL = json.load(open(os.path.join(D, 'timeline.json'))); K = TL['K']; DUR = float(TL['dur']); N = int(DUR * SR)
EV = [e for e in json.load(open(os.path.join(D, 'events.json')))['ev'] if e['t'] >= 0]
SIL = [tuple(x) for x in TL['sil']]
rng = np.random.default_rng(104); tt = np.arange(N) / SR
rms = lambda x: float(np.sqrt(np.mean(np.square(x)) + 1e-12)); db = lambda x: 20 * np.log10(x + 1e-12)
smooth = lambda x, sec: np.convolve(x, np.ones(max(1, int(sec * SR))) / max(1, int(sec * SR)), 'same')
midi = lambda p: 440 * 2 ** ((p - 69) / 12)
# ---------- lời đọc ----------
v, vsr = sf.read(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.vi.wav'), dtype='float32')
if v.ndim > 1: v = v.mean(1)
if vsr != SR: v = soxr.resample(v, vsr, SR)
vo = np.zeros(N); vo[:min(N, len(v))] = v[:N]; vo = hp(vo, 90); vo = compress(vo / (np.abs(vo).max() + 1e-9) * 0.9, thr=0.22, ratio=3.0, att=0.003, rel=0.12)
env = smooth(np.abs(vo), 0.08); vmask = (env > 0.02).astype(float); vmask = smooth(np.maximum(vmask, np.roll(vmask, int(0.12 * SR))), 0.15); vmask = np.clip(vmask * 1.3, 0, 1)
# ---------- foley HUD ----------
def sine(f, d, a=1.0, glide=None):
    t = t_(d)
    if glide: f = np.linspace(f, glide, len(t))
    ph = 2 * np.pi * np.cumsum(f if np.ndim(f) else np.full(len(t), f)) / SR
    return a * np.sin(ph)
def beep2(v=1.0):   # hai âm: khoá mục tiêu
    x = np.zeros(int(0.22 * SR)); a = sine(1320, .06) * np.hanning(int(.06 * SR)); b = sine(1980, .08) * np.hanning(int(.08 * SR)); x[:len(a)] += a * .6; x[int(.07 * SR):int(.07 * SR) + len(b)] += b * .5; return x * v
def servo(v=1.0, d=.5):
    n = noise(d); f = np.linspace(500, 1500, len(n)); y = bp(n, 400, 1800) * .25 + sine(f, d) * .2; return y * np.hanning(len(y)) * v
def drone(d=1.6, f=55):
    x = sine(f, d) + .5 * sine(f * 2, d) + .25 * sine(f * 3, d); return x * np.hanning(len(x)) * .6
foley = np.zeros((N, 2)); ev = []
for e in EV:
    t, ty, p, vv, pan = e['t'], e['type'], e.get('p', 0), e.get('v', 1), e.get('pan', 0)
    if ty == 'lock': add(foley, lp(thump(v=1.0, f=62), 600) * .30 * vv, t, 1.0, 0.0); add(foley, hp(click(pitch=.8, v=1.0), 900) * .07 * vv, t + .01, 1.0, 0.0); add(foley, beep2(.16 * vv), t + .03, 1.0, 0.0)
    elif ty == 'rtick': add(foley, hp(click(pitch=1.6 + (p % 3) * .2, v=1.0), 2500) * .03 * vv, t, 1.0, rng.uniform(-.2, .2))
    elif ty == 'tick': add(foley, hp(click(pitch=1.2, v=1.0), 2200) * .04 * vv, t, 1.0, 0.0); ev.append((t, 'glockenspiel', int(p), .5, .22 * vv, pan, .35))
    elif ty == 'servo': add(foley, servo(.22 * vv), t, 1.0, rng.uniform(-.3, .3))
    elif ty == 'blip': ev.append((t, 'glockenspiel', int(p), 1.2, .42 * vv, 0.1, .55)); add(foley, sine(midi(p), .12) * np.hanning(int(.12 * SR)) * .05 * vv, t, 1.0, 0.0)
    elif ty == 'clack': add(foley, hp(click(pitch=.8, v=1.0), 900) * .08 * vv, t, 1.0, 0.0)
    elif ty == 'snap': add(foley, hp(click(pitch=1.7, v=1.0), 2000) * .09 * vv, t, 1.0, 0.0)
    elif ty == 'thud': add(foley, lp(thump(v=1.0, f=80), 900) * .22 * vv, t, 1.0, 0.0)
    elif ty == 'scan': add(foley, hp(lp(whoosh(.55, 1.0), 6000), 900) * .08 * vv, t, 1.0, 0.0)
    elif ty == 'glitch': n = noise(.1); n = np.round(n * 6) / 6; add(foley, bp(n, 700, 6000) * .12 * vv * np.hanning(len(n)), t, 1.0, 0.0)
    elif ty == 'low': add(foley, drone(1.8, 55) * .13 * vv, t, 1.0, 0.0)
    elif ty == 'powerdown': add(foley, sine(0, 2.2, glide=0) * 0 + sine(520, 2.2, glide=45) * np.hanning(int(2.2 * SR)) * .08, t, 1.0, 0.0)
foley *= (1 - 0.5 * vmask)[:, None]
hum = (np.sin(2 * np.pi * 40 * tt) * .5 + np.sin(2 * np.pi * 80 * tt) * .25 + np.sin(2 * np.pi * 120 * tt) * .12) * (0.004 + 0.002 * np.sin(2 * np.pi * .13 * tt)); room = lp(rng.standard_normal(N), 500, 2) * 0.003
foley += np.stack([hum + room, hum + np.roll(room, 997)], 1)
# ---------- nhạc: 92 BPM, Am - F - C - G ----------
BT = 60 / 92
CH = {'Am': (45, [69, 72, 76, 81, 84]), 'F': (41, [65, 69, 72, 77, 81]), 'C': (48, [67, 72, 76, 79, 84]), 'G': (43, [67, 71, 74, 79, 83])}
def note(t, inst, p, d, vel, pan, gain): ev.append((t, inst, p, d, vel, pan, gain))
pulse = np.zeros(N)
def bass(t0, t1, root, vel=.18, step=None):
    step = step or BT / 2; t = t0
    while t < t1 - .05:
        n = int(.22 * SR); i = int(t * SR); e = np.exp(-t_(.22) / .09)
        w = (np.sin(2 * np.pi * midi(root) * t_(.22)) + .35 * np.sin(2 * np.pi * midi(root + 12) * t_(.22))) * e
        if i + n < N: pulse[i:i + n] += w * vel * .22
        t += step
def arp(a, b, chord, inst='harp', step=BT, vel=.26, pat=(0, 2, 1, 3, 2, 4)):
    r, ar = CH[chord]; t = a; k = 0
    while t < b - .05: note(t, inst, ar[pat[k % len(pat)]], .6, vel + .04 * (k % 2 == 0), .25 * ((k % 3) - 1), .5); t += step; k += 1
def pad(a, b, chord, vel=.38):
    r, ar = CH[chord]
    for j, p in enumerate([r + 12, ar[0] - 12, ar[1] - 12, ar[2] - 12]): ev.append(dict(t=a + .02 + .07 * j, inst='vibraphone_bowed', pitch=p, dur=max(.6, b - a - .3), vel=vel, pan=-.3 + .2 * j, gain=.5, attack=.5))
note(.1, 'glockenspiel', 88, 1.6, .35, .2, .5)
bass(.4, K['beat2'], 45, .1, BT)
arp(.6, K['beat2'], 'Am', 'glockenspiel', BT * 2, .2)
bass(K['beat2'], K['beat3'], 41, .16); arp(K['beat2'], K['beat3'], 'F', 'harp', BT)
bass(K['beat3'], K['beat4'], 48, .16); pad(K['beat3'], K['beat4'], 'C'); arp(K['beat3'], K['beat4'], 'C', 'glockenspiel', BT * 2, .22)
bass(K['beat4'], K['beat5'] - .4, 43, .12, BT); pad(K['beat4'], K['sil1_a'], 'G', .3)
bass(K['sil1_b'] + .1, K['beat6'], 45, .17); arp(K['sil1_b'], K['sil2_a'], 'Am', 'harp', BT * 1.5, .22)
bass(K['beat6'], K['sil3_a'], 41, .15); pad(K['beat6'], K['sil3_a'], 'F', .3); arp(K['beat6'], K['sil3_a'] - .02, 'F', 'glockenspiel', BT, .2)
# sau lặng bước ngoặt: hợp âm mở
DONE = K['sil3_b'] + .05
for i, p in enumerate([45, 57, 64, 69, 72, 76]): ev.append((DONE + i * .04, 'harp', p, 3.0, .62, -.3 + .12 * i, .9))
pad(DONE, K['beat8'], 'C', .42); bass(DONE + .3, K['beat8'], 48, .15)
for i, p in enumerate([45, 57, 64, 69]): ev.append((K['beat8'] + i * .06, 'harp', p, 3.0, .5, -.3 + .2 * i, .8))
ev += [(K['beat8'], 'vibraphone', 57, 3.5, .45, 0.0, .6)]
S.seed(104); music = S.render(ev, dur=DUR + 3, master=False)[:N]; music = S.room(music, size=0.45, mix=0.22)
music = music + np.stack([pulse, pulse], 1)
music = music - 0.37 * np.stack([bp(music[:, 0], 300, 4000), bp(music[:, 1], 300, 4000)], 1); music *= (1 - 0.45 * vmask)[:, None]
music *= np.clip((DUR - tt) / 1.4, 0, 1)[:, None]
# ---------- lặng thật ----------
for a, b in SIL:
    i0, i1 = int(a * SR), int(b * SR); r = int(0.03 * SR)
    for x in (music, foley): x[i0:i1] = 0; x[i0 - r:i0] *= np.linspace(1, 0, r)[:, None]
spk = vmask > 0.5; m_rms = rms(music[spk].mean(1)); v_rms = rms(vo[spk]); vg = (m_rms * 10 ** (14 / 20)) / v_rms
mix = foley + music + np.stack([vo * vg, vo * vg], 1)
print(f'lời hơn nhạc (RMS khi đọc): {db(rms(vo[spk]) * vg) - db(rms(music[spk].mean(1))):.1f} dB; hơn foley: {db(rms(vo[spk]) * vg) - db(rms(foley[spk].mean(1))):.1f} dB')
mix = np.stack([limit(compress(mix[:, c], thr=0.35, ratio=2.0)) for c in (0, 1)], 1); mix *= np.clip((DUR - tt) / 0.25, 0, 1)[:, None]
sf.write(os.path.join(OUT, 'mix.wav'), mix.astype(np.float32), SR)
for i, (a, b) in enumerate(SIL, 1): print(f'lặng {i}: {a:.2f}–{b:.2f}s, nhạc/foley max', f'{max(np.abs(music[int(a*SR):int(b*SR)]).max(), np.abs(foley[int(a*SR):int(b*SR)]).max()):.1e}')
used = ['glockenspiel', 'harp', 'vibraphone', 'vibraphone_bowed']; cr = S.credits(used); open(os.path.join(OUT, 'instruments.txt'), 'w').write('\n'.join(cr) if isinstance(cr, list) else str(cr))
print('mix', mix.shape, 'peak', round(float(np.abs(mix).max()), 3))
