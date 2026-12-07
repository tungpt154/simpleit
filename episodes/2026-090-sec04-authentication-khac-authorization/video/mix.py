"""mix.py — SEC-04 (briefing-board): ban nhạc nhỏ (bass đi bộ, gỗ, hi-hat nhẹ, marimba, kèn trầm cho phán quyết; sample CC0 của thư viện) + foley bảng trắng + tiếng phòng + lời đọc Hải Đăng → out/mix.wav
Chạy: "$LIB/.venv/bin/python" video/mix.py   (sau tools/prepare.py và core/render/events.mjs)
112 BPM, Mi thứ → Đô → Rê → Si thứ → La thứ → Sol → Rê → Mi thứ. Nhạc dẫn vào ở 0,0 (bass + gỗ), thêm marimba ở nhịp 2, hi-hat ở nhịp 3, nốt đồng trầm ở con dấu (nhịp 4), rộng ra ở cảnh lùi (nhịp 9), xuống dần ở outro."""
import json, os, sys
import numpy as np, soundfile as sf, soxr
LIB = os.environ.get('LIB', os.path.expanduser('~/lemo-opuscar')); sys.path.insert(0, LIB)
from core.audio import sampler as S
from core.audio.sfx import SR, bp, lp, hp, add, compress, limit, click, noise, thump, t_, env_exp, norm
D = os.path.dirname(os.path.abspath(__file__)); EP = os.path.dirname(D)
OUT = os.environ.get('OUT', os.path.join(D, 'out')); os.makedirs(OUT, exist_ok=True)
TL = json.load(open(os.path.join(D, 'timeline.json'))); K = TL['K']; DUR = float(TL['dur']); N = int(DUR * SR)
EV = [e for e in json.load(open(os.path.join(D, 'events.json')))['ev'] if e['t'] >= 0]
rng = np.random.default_rng(90); tt = np.arange(N) / SR
rms = lambda x: float(np.sqrt(np.mean(np.square(x)) + 1e-12)); db = lambda x: 20 * np.log10(x + 1e-12)
smooth = lambda x, sec: np.convolve(x, np.ones(max(1, int(sec * SR))) / max(1, int(sec * SR)), 'same')
v, vsr = sf.read(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.vi.wav'), dtype='float32')
if v.ndim > 1: v = v.mean(1)
if vsr != SR: v = soxr.resample(v, vsr, SR)
vo = np.zeros(N); vo[:min(N, len(v))] = v[:N]; vo = hp(vo, 90); vo = compress(vo / (np.abs(vo).max() + 1e-9) * 0.9, thr=0.22, ratio=3.0, att=0.003, rel=0.12)
env = smooth(np.abs(vo), 0.08); vmask = (env > 0.02).astype(float); vmask = smooth(np.maximum(vmask, np.roll(vmask, int(0.12 * SR))), 0.15); vmask = np.clip(vmask * 1.3, 0, 1)
# ---------- foley (bảng men, nam châm, bút dạ, giấy, tẩy, con dấu) ----------
foley = np.zeros((N, 2))
def squeak(d):   # bút dạ trên men: tiếng rít ngắn, dài theo nét
    d = float(np.clip(d, .12, .9)); x = bp(noise(d), 2200, 5200) * (np.sin(np.pi * t_(d) / d) ** .8) * (1 + .5 * np.sin(2 * np.pi * 38 * t_(d))); return norm(x) * .5
def land(vv):    # giấy hạ xuống: thịch của bảng + vỗ giấy
    a = lp(thump(v=1.0, f=95), 600) * .9; b = hp(noise(.09), 1500) * env_exp(.09, .03) * .5; a[:len(b)] += b[:len(a)]; return a * vv
def clack(p): c = hp(click(pitch=1.0 + .12 * p, v=1.0), 1200); return c * .9
def stampth(): a = lp(thump(v=1.0, f=55), 400) * 1.0; c = hp(click(pitch=.6, v=1.0), 800) * .3; a[:len(c)] += c[:len(a)]; return a
def pop():
    d = .12; n = int(d * SR); c = click(pitch=1.4, v=1.0)[:n]; x = np.zeros(n); x[:len(c)] = c; tx = t_(d)[:n]
    return (x + .4 * np.sin(2 * np.pi * (500 + 1500 * tx) * tx) * env_exp(d, .04)[:n]) * .6
def erase(): d = .5; return norm(bp(noise(d), 500, 2400) * np.sin(np.pi * t_(d) / d)) * .35
music_ev = []
for e in EV:
    t, ty = e['t'], e['type']
    if ty == 'ink': add(foley, squeak(e.get('d', .4)) * .07 * e.get('v', 1), t, 1.0, rng.uniform(-.2, .2))
    elif ty == 'land': add(foley, land(e.get('v', 1)) * .20, t, 1.0, 0.0)
    elif ty == 'clack': add(foley, clack(e.get('p', 0)) * .09, t, 1.0, rng.uniform(-.2, .2))
    elif ty == 'stamp': add(foley, stampth() * .38, t, 1.0, 0.0)
    elif ty == 'pop': add(foley, pop() * .16, t, 1.0, 0.1)
    elif ty == 'erase': add(foley, erase() * .12, t, 1.0, 0.0)
foley *= (1 - 0.45 * vmask)[:, None]
air = lp(rng.standard_normal(N), 380, 2) * .004 + .0012 * np.sin(2 * np.pi * 100 * tt); street = bp(rng.standard_normal(N), 150, 900) * .0016 * (1 + .4 * np.sin(2 * np.pi * .07 * tt))
foley += np.stack([air + street, np.roll(air + street, 701)], 1)   # tiếng phòng: điều hoà + xe ngoài cửa sổ, ≈ −20 dB dưới lời
# ---------- nhạc ----------
BT = 60 / 112
CH = {'Em': (40, [64, 67, 71, 76]), 'C': (36, [64, 67, 72, 76]), 'D': (38, [62, 66, 69, 74]), 'Bm': (35, [62, 66, 71, 74]), 'Am': (33, [60, 64, 69, 72]), 'G': (31, [62, 67, 71, 74])}
ev = []; hat_ev = []
def note(t, inst, p, d, vel, pan, gain): ev.append((t, inst, p, d, vel, pan, gain))
def bars(a, b, chord, bass=True, mar=False, wood=True, hat=False):
    r, arp = CH[chord]; r = r + 12 if r < 36 else r; t = a; k = 0
    walk = [0, 7, 12, 7]
    while t < b - 0.05:
        if bass: note(t, 'jazz_bass', r + walk[k % 4] - (12 if walk[k % 4] == 12 and r > 44 else 0), .45, .55 if k % 4 == 0 else .42, -.1, .9)
        if mar and k % 2 == 0: note(t, 'marimba', arp[(k // 2) % 4], .6, .38, .3, .55)
        if wood and k % 2 == 1: ev.append((t, 'woodblock', None, None, .35, .2, .55))
        if hat: hat_ev.append(t); hat_ev.append(t + BT / 2)
        t += BT; k += 1
seq = [(0.35, K['beat2'], 'Em', 1, 0, 1, 0), (K['beat2'], K['beat3'], 'C', 1, 1, 1, 0), (K['beat3'], K['beat4'], 'D', 1, 1, 1, 1), (K['beat4'], K['beat5'], 'Bm', 1, 1, 1, 1),
       (K['beat5'], K['beat6'], 'Am', 1, 1, 1, 1), (K['beat6'], K['beat6'] + 6.6, 'G', 1, 1, 1, 1), (K['beat6'] + 6.6, K['beat7'], 'D', 1, 1, 1, 1),
       (K['beat7'], K['beat7'] + 4.3, 'C', 1, 1, 1, 1), (K['beat7'] + 4.3, K['beat8'], 'D', 1, 1, 1, 1), (K['beat8'], K['beat9'], 'Em', 1, 1, 1, 0),
       (K['beat9'], K['beat9'] + 4.4, 'G', 1, 1, 0, 0), (K['beat9'] + 4.4, K['beat10'], 'D', 1, 1, 0, 0), (K['beat10'], K['beat10'] + 2.2, 'Em', 1, 0, 0, 0)]
for a, b, ch, bs, mr, wd, ht in seq: bars(a, b, ch, bool(bs), bool(mr), bool(wd), bool(ht))
note(K['b4_nen'], 'tuba_stac', 40, .6, .8, 0, 1.0); note(K['b4_nen'], 'trombone_stac', 52, .5, .6, 0, .7)     # nốt đồng trầm trên cú đóng dấu
note(K['b8_one'] - .4, 'trombone_stac', 55, .5, .55, 0, .6)                                                     # nhấn nhẹ ở "hạng 1"
note(K['b1_ghi'] + .15, 'tuba_stac', 40, .35, .6, 0, .6)                                                         # vòng đỏ
DONE = K['beat10'] + .1
for i, p in enumerate([40, 47, 52, 55, 59]): ev.append((DONE + i * .05, 'guitar_nylon', p, 2.2, .5, -.3 + .15 * i, .8))
S.seed(90); music = S.render(ev, dur=DUR + 3, master=False)[:N]; music = S.room(music, size=.25, mix=.12)
hat = np.zeros(N)
for i, t in enumerate(hat_ev):
    j = int(t * SR); c = hp(noise(.05), 6000) * env_exp(.05, .015) * (.06 if i % 2 == 0 else .035); hat[j:j + len(c)] += c[:N - j]
music = music + np.stack([hat, hat], 1)
music = music - .3 * np.stack([bp(music[:, 0], 300, 4000), bp(music[:, 1], 300, 4000)], 1); music *= (1 - .45 * vmask)[:, None]
music *= np.clip((DUR - tt) / 1.0, 0, 1)[:, None]
spk = vmask > .5; m_rms = rms(music[spk].mean(1)); v_rms = rms(vo[spk]); vg = (m_rms * 10 ** (12 / 20)) / v_rms
mix = foley + music + np.stack([vo * vg, vo * vg], 1)
print(f'lời hơn nhạc (RMS khi đọc): {db(rms(vo[spk]) * vg) - db(rms(music[spk].mean(1))):.1f} dB; hơn foley: {db(rms(vo[spk]) * vg) - db(rms(foley[spk].mean(1))):.1f} dB')
mix = np.stack([limit(compress(mix[:, c], thr=.35, ratio=2.0)) for c in (0, 1)], 1); mix *= np.clip((DUR - tt) / .25, 0, 1)[:, None]
sf.write(os.path.join(OUT, 'mix.wav'), mix.astype(np.float32), SR)
used = ['jazz_bass', 'marimba', 'woodblock', 'tuba_stac', 'trombone_stac', 'guitar_nylon']; cr = S.credits(used); open(os.path.join(OUT, 'instruments.txt'), 'w').write('\n'.join(cr) if isinstance(cr, list) else str(cr))
print('mix', mix.shape, 'peak', round(float(np.abs(mix).max()), 3))
