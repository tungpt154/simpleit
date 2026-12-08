"""mix.py — IT-13 (blueprint): nhạc canon hai bè (kalimba = bè A, clarinet staccato = bè B lặp NGUYÊN cao độ trễ một ô nhịp: "cùng địa chỉ, khác nơi")
+ foley giấy/bút/cao su theo events.json + lời đọc Hải Đăng → out/mix.wav
Chạy: "$LIB/.venv/bin/python" video/mix.py (sau tools/prepare.py và core/render/events.mjs). 96 BPM, Rê dorian.
Ba lặng thật (nhạc = 0; chỉ còn tiếng giấy trượt khi máy lướt) theo K.sil1–3; dấu đóng rơi ngay sau lặng 1; nhịp page fault bắt đầu bằng clarinet một mình."""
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
rng = np.random.default_rng(13); tt = np.arange(N) / SR
rms = lambda x: float(np.sqrt(np.mean(np.square(x)) + 1e-12)); db = lambda x: 20 * np.log10(x + 1e-12)
smooth = lambda x, sec: np.convolve(x, np.ones(max(1, int(sec * SR))) / max(1, int(sec * SR)), 'same')
v, vsr = sf.read(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.vi.wav'), dtype='float32')
if v.ndim > 1: v = v.mean(1)
if vsr != SR: v = soxr.resample(v, vsr, SR)
vo = np.zeros(N); vo[:min(N, len(v))] = v[:N]; vo = hp(vo, 90); vo = compress(vo / (np.abs(vo).max() + 1e-9) * 0.9, thr=0.22, ratio=3.0, att=0.003, rel=0.12)
env = smooth(np.abs(vo), 0.08); vmask = (env > 0.02).astype(float); vmask = smooth(np.maximum(vmask, np.roll(vmask, int(0.12 * SR))), 0.15); vmask = np.clip(vmask * 1.3, 0, 1)
foley = np.zeros((N, 2)); ev = []
def scratch(d, v=1.0, lo=2200, hi=6500):
    n = noise(d); x = bp(n, lo, hi) * np.minimum(1, np.arange(len(n)) / (0.01 * SR)) * np.minimum(1, (len(n) - np.arange(len(n))) / (0.02 * SR))
    gr = 0.55 + 0.45 * np.sign(np.sin(2 * np.pi * (28 + rng.random() * 12) * np.arange(len(n)) / SR)); return x * gr * v * 0.08
for e in EV:
    t, ty, p, vv, pan, d = e['t'], e['type'], e.get('p', 0), e.get('v', 1), e.get('pan', 0), e.get('d', 0.1)
    if ty == 'pen': add(foley, scratch(max(0.1, d), vv), t, 1.0, rng.uniform(-.2, .2))
    elif ty == 'letters':
        k = max(2, int(d / 0.09)); [add(foley, scratch(0.045 + rng.random() * 0.04, vv * 0.8, 2800, 7000), t + i * d / k, 1.0, rng.uniform(-.2, .2)) for i in range(k)]
    elif ty == 'hatch':
        k = max(3, int(d * 13)); [add(foley, scratch(0.05, 0.5 * vv, 3500, 7500), t + i / 13, 1.0, rng.uniform(-.3, .3)) for i in range(k)]
    elif ty in ('tick', 'click'): add(foley, hp(click(pitch=1.0 + (p % 12) / 40, v=1.0), 2200) * 0.05 * vv, t, 1.0, rng.uniform(-.2, .2)); ev.append((t, 'marimba', int(p) if p else 66, 0.2, 0.2 * vv, rng.uniform(-.3, .3), 0.35))
    elif ty == 'pan': add(foley, lp(whoosh(max(0.4, d), 1.0), 2500) * 0.09 * vv, t, 1.0, 0.0)
    elif ty == 'land': add(foley, lp(thump(v=1.0, f=90), 900) * 0.10 * vv, t, 1.0, 0.0)
    elif ty == 'thud': add(foley, lp(thump(v=1.0, f=70), 800) * 0.45, t, 1.0, 0.0); add(foley, hp(click(pitch=0.7, v=1.0), 1000) * 0.15, t, 1.0, 0.0)
    elif ty == 'flip': add(foley, scratch(0.25, 1.0), t, 1.0, 0.0); ev.append((t + .25, 'hand_chimes', 81, 1.2, 0.4, 0.0, 0.5))
    elif ty == 'loop': add(foley, hp(click(pitch=0.8, v=1.0), 1500) * 0.12, t, 1.0, 0.0); ev.append((t, 'kalimba', 74, 0.8, 0.4, 0.1, 0.6))
    elif ty == 'page': add(foley, lp(whoosh(max(0.4, d), 1.0), 1800) * 0.05, t, 1.0, 0.2)
    elif ty == 'stamp': add(foley, lp(thump(v=1.0, f=60), 800) * 0.55, t, 1.0, 0.0); add(foley, hp(noise(0.12), 1200) * np.exp(-np.arange(int(0.12 * SR)) / (0.02 * SR)) * 0.08, t, 1.0, 0.0); add(foley, hp(click(pitch=0.7, v=1.0), 1000) * 0.2, t, 1.0, 0.0); ev.append((t, 'hand_chimes', 74, 2.0, 0.55, 0.0, 0.7)); ev.append((t, 'cellos_pizz', 38, 1.2, 0.6, 0.0, 0.8))
foley *= (1 - 0.5 * vmask)[:, None]
room = lp(rng.standard_normal(N), 500, 2) * 0.003; foley += np.stack([room, np.roll(room, 997)], 1)
# ---------- nhạc ----------
BT = 60 / 96; BAR = 4 * BT
THEME = [62, 65, 69, 67, 65, 62, 64, 62]           # Rê dorian, tám nốt = một ô nhịp (bè A, bè B lặp y nguyên sau một ô)
CH = {'Dm': (38, [62, 65, 69, 74]), 'Gm': (43, [67, 70, 74, 79]), 'C': (36, [60, 64, 67, 72]), 'Am': (45, [57, 60, 64, 69]), 'Bb': (46, [58, 62, 65, 70])}
def note(t, inst, p, d, vel, pan, gain): ev.append((t, inst, p, d, vel, pan, gain))
def canon(a, b, delay=BAR, step=BT / 2, vel=0.28, only_b=False, shift=0.0):
    t = a; k = 0
    while t < b - 0.05:
        p_ = THEME[k % len(THEME)]
        if not only_b: note(t, 'kalimba', p_ + 12, 0.5, vel, -0.35, 0.7)
        if t + delay + shift < b: note(t + delay + shift, 'clarinet_stac', p_, 0.35, vel + 0.05, 0.35, 0.7)
        t += step; k += 1
def pad(a, b, ch, step=BT, vel=0.24, harp=True):
    r, arp = CH[ch]; t = a; k = 0
    while t < b - 0.05:
        if k % 4 == 0: note(t, 'cellos_pizz', r, 0.5, 0.45, 0.0, 0.7)
        if harp: note(t + BT / 2 * (k % 2), 'harp', arp[[0, 1, 2, 3, 2, 1][k % 6]], 0.8, vel, 0.1 * ((k % 3) - 1), 0.6)
        t += step; k += 1
note(0.2, 'kalimba', 86, 1.2, 0.3, -0.2, 0.5)
canon(0.4, K['sil1_a'] - 0.02, step=BT, vel=0.26)
note(K['sil1_b'] + 0.02, 'cellos_pizz', 38, 1.0, 0.5, 0.0, 0.7)                            # nốt đầu sau lặng 1 = dấu đóng (foley 'stamp')
pad(K['stamp'] + 0.3, K['beat2'] + 0.3, 'Dm', BT, 0.22, harp=False); canon(K['stamp'] + 0.6, K['beat2'] + 0.3, step=BT, vel=0.22)
canon(K['beat2'] + 0.3, K['beat3'], step=BT / 2, vel=0.24); pad(K['beat2'], K['beat3'], 'Gm', BT, 0.2, harp=False)
pad(K['beat3'], K['beat4'], 'Dm', BT, 0.26); canon(K['beat3'] + BAR, K['beat4'], step=BT, vel=0.22)
pad(K['beat4'], K['sil2_a'] - 0.02, 'Am', BT, 0.26); canon(K['beat4'], K['sil2_a'] - 0.02, step=BT, vel=0.22, shift=0.0)
# nhịp page fault: lặng, rồi clarinet một mình, sau đó vào đủ
for i, p_ in enumerate(THEME[:4]): note(K['sil2_b'] + 0.05 + i * BT, 'clarinet_stac', p_ - 12, 0.5, 0.4, 0.0, 0.8)
pad(K['sil2_b'] + 4 * BT, K['beat6'], 'Gm', BT, 0.26); canon(K['sil2_b'] + 4 * BT, K['beat6'], step=BT, vel=0.22)
pad(K['beat6'], K['sil3_a'] - 0.02, 'Dm', BT, 0.24)
note(K['sil3_b'] + 0.02, 'clarinet_stac', 57, 0.8, 0.5, 0.0, 0.7)
# thrashing: hai bè va nhau (trễ nửa phách, nhịp đôi), rồi tắt dần
t0 = K['b6_nhung']; tq = t0
while tq < K['beat7'] - 0.5:
    r_ = (tq - t0) / (K['beat7'] - 0.5 - t0); st = BT / 2 * (1 - 0.35 * r_); p_ = THEME[int((tq - t0) / st) % 8]
    note(tq, 'kalimba', p_ + 12, 0.25, 0.32 * (1 - 0.5 * r_), -0.3, 0.7); note(tq + st * 0.5, 'clarinet_stac', p_ + 1, 0.2, 0.32 * (1 - 0.5 * r_), 0.3, 0.7); tq += st
pad(K['beat7'], K['beat8'], 'Dm', BT, 0.26); canon(K['beat7'], K['beat8'], step=BT, vel=0.24, delay=BAR)
for j, p_ in enumerate([50, 57, 62, 65]): ev.append((K['beat8'], 'cellos', p_, 3.2, 0.3, -0.2 + 0.13 * j, 0.5))
note(K['beat8'] + 0.1, 'kalimba', 81, 2.0, 0.34, 0.0, 0.6)
S.seed(13); music = S.render(ev, dur=DUR + 3, master=False)[:N]; music = S.room(music, size=0.4, mix=0.2)
music = music - 0.3 * np.stack([bp(music[:, 0], 300, 4000), bp(music[:, 1], 300, 4000)], 1); music *= (1 - 0.45 * vmask)[:, None]
music *= np.clip((DUR - tt) / 1.2, 0, 1)[:, None]
# ---------- lặng thật ----------
pan_ev = [e for e in EV if e['type'] == 'pan']
for a, b in SIL:
    i0, i1 = int(a * SR), int(b * SR); r = int(0.03 * SR)
    music[i0:i1] = 0; music[i0 - r:i0] *= np.linspace(1, 0, r)[:, None]
    if not any(a - .6 <= e['t'] <= b for e in pan_ev):            # lặng 1, 3: không có tiếng nào; lặng 2: chỉ còn tiếng giấy trượt của cú lướt
        foley[i0:i1] = 0; foley[i0 - r:i0] *= np.linspace(1, 0, r)[:, None]
    else:
        foley[i0:i1] *= 0.5
spk = vmask > 0.5; m_rms = rms(music[spk].mean(1)); v_rms = rms(vo[spk]); vg = (m_rms * 10 ** (10 / 20)) / v_rms
mix = foley + music + np.stack([vo * vg, vo * vg], 1)
print(f'lời hơn nhạc (RMS khi đọc): {db(rms(vo[spk]) * vg) - db(rms(music[spk].mean(1))):.1f} dB; hơn foley: {db(rms(vo[spk]) * vg) - db(rms(foley[spk].mean(1))):.1f} dB')
mix = np.stack([limit(compress(mix[:, c], thr=0.35, ratio=2.0)) for c in (0, 1)], 1); mix *= np.clip((DUR - tt) / 0.25, 0, 1)[:, None]
sf.write(os.path.join(OUT, 'mix.wav'), mix.astype(np.float32), SR)
for i, (a, b) in enumerate(SIL, 1): print(f'lặng {i}: {a:.2f}–{b:.2f}s, nhạc max {np.abs(music[int(a*SR):int(b*SR)]).max():.1e}, foley max {np.abs(foley[int(a*SR):int(b*SR)]).max():.1e}')
used = ['kalimba', 'clarinet_stac', 'harp', 'cellos_pizz', 'cellos', 'marimba', 'hand_chimes']; cr = S.credits(used); open(os.path.join(OUT, 'instruments.txt'), 'w').write('\n'.join(cr) if isinstance(cr, list) else str(cr))
print('mix', mix.shape, 'peak', round(float(np.abs(mix).max()), 3))
