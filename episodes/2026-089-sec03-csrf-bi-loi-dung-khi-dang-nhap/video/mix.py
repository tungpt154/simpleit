"""mix.py — SEC-03 (spy-titles): big band thập niên 60 gốc (sample CC0 của thư viện) + foley giấy/kim loại/băng + lời đọc Hải Đăng → out/mix.wav
Chạy: "$LIB/.venv/bin/python" video/mix.py   (sau tools/prepare.py và core/render/events.mjs)
Mỗi cảnh có lưới riêng (120 BPM) bắt đầu bằng stab đặt sớm 8 ms tại đúng giây đầu nhịp lời đọc. Hai lặng thật (nhạc + foley = 0) = TL.sil.
Lời đọc dùng NGUYÊN vo.vi.wav (không tổng hợp lại)."""
import json, os, sys
import numpy as np, soundfile as sf, soxr
LIB = os.environ.get('LIB', os.path.expanduser('~/lemo-opuscar')); sys.path.insert(0, LIB)
from core.audio import sampler as S
from core.audio.sfx import SR, bp, lp, hp, add, compress, limit, click, noise, thump, t_, env_exp, norm
D = os.path.dirname(os.path.abspath(__file__)); EP = os.path.dirname(D)
OUT = os.environ.get('OUT', os.path.join(D, 'out')); os.makedirs(OUT, exist_ok=True)
TL = json.load(open(os.path.join(D, 'timeline.json'))); K = TL['K']; DUR = float(TL['dur']); N = int(DUR * SR)
EV = json.load(open(os.path.join(D, 'events.json')))['ev']
SIL = [tuple(x) for x in TL['sil']]
rng = np.random.default_rng(89); tt = np.arange(N) / SR
rms = lambda x: float(np.sqrt(np.mean(np.square(x)) + 1e-12)); db = lambda x: 20 * np.log10(x + 1e-12)
smooth = lambda x, sec: np.convolve(x, np.ones(max(1, int(sec * SR))) / max(1, int(sec * SR)), 'same')
v, vsr = sf.read(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.vi.wav'), dtype='float32')
if v.ndim > 1: v = v.mean(1)
if vsr != SR: v = soxr.resample(v, vsr, SR)
vo = np.zeros(N); vo[:min(N, len(v))] = v[:N]; vo = hp(vo, 90); vo = compress(vo / (np.abs(vo).max() + 1e-9) * 0.9, thr=0.22, ratio=3.0, att=0.003, rel=0.12)
env = smooth(np.abs(vo), 0.08); vmask = (env > 0.02).astype(float); vmask = smooth(np.maximum(vmask, np.roll(vmask, int(0.12 * SR))), 0.15); vmask = np.clip(vmask * 1.3, 0, 1)
# ---------- foley (giấy, kim loại, băng) ----------
foley = np.zeros((N, 2))
def slap(vv=1.0):   # giấy đập: nhiễu băng hẹp + thump ngắn
    d = .09; a = bp(noise(d), 700, 4200) * env_exp(d, .02); b = lp(thump(v=1.0, f=150), 600) * .5
    x = a / (np.abs(a).max() + 1e-9) * .55; x[:len(b)] += b[:len(x)] * .5; return x * vv
def shh(): d = .3; return norm(bp(noise(d), 1500, 6500) * np.sin(np.pi * t_(d) / d) ** 1.4) * .35
def mclick(): c = hp(click(pitch=1.2, v=1.0), 1800) * .5; return c
def tape(): return hp(click(pitch=.8, v=1.0), 900) * .25
def typec(): c = hp(click(pitch=1.5 + rng.uniform(-.2, .2), v=1.0), 1500) * .3; return c
def stamp(): a = lp(thump(v=1.0, f=95), 500) * .9; b = hp(click(pitch=.6, v=1.0), 800) * .35; a[:len(b)] += b[:len(a)]; return a
def shatter(): x = np.zeros(int(.5 * SR))
for e in EV:
    t, ty, vv = e['t'], e['type'], e.get('v', 1.0)
    if ty == 'slap': add(foley, slap(vv) * .5, t, 1.0, rng.uniform(-.15, .15))
    elif ty == 'shh': add(foley, shh() * .25, t, 1.0, -.2)
    elif ty == 'click': add(foley, mclick() * .25, t, 1.0, 0.1)
    elif ty == 'flip': add(foley, shh() * .2, t, 1.0, .2)
    elif ty == 'type':
        for j in range(int(e.get('n', 10))): add(foley, typec() * .13, t + j * .028 + rng.uniform(0, .008), 1.0, rng.uniform(-.2, .2))
    elif ty == 'stamp': add(foley, stamp() * .45, t, 1.0, 0.0)
    elif ty == 'shatter':
        for j in range(14): add(foley, slap(.5) * .2, t + j * .03 + rng.uniform(0, .02), 1.0, rng.uniform(-.5, .5))
    elif ty == 'pull': add(foley, norm(bp(noise(.9), 300, 3000) * np.hanning(int(.9 * SR))) * .22, t, 1.0, 0.0)
    elif ty == 'button': add(foley, mclick() * .3, t, 1.0, 0.0)
hum = lp(rng.standard_normal(N), 300, 2) * .0035 + hp(rng.standard_normal(N), 4000) * .0008   # băng hiss rất nhỏ
foley += np.stack([hum, np.roll(hum, 701)], 1)
foley *= (1 - 0.45 * vmask)[:, None]
# ---------- nhạc ----------
BT = 0.5   # 120 BPM trong mỗi cảnh
ev = []; def_ = None
def note(t, inst, p, d, vel, pan=0.0, gain=1.0): ev.append((t, inst, p, d, vel, pan, gain))
SC = [0.0, K['beat2'], K['beat3'], K['beat4'], K['beat5'], K['beat6'], K['beat7'], K['beat8'], K['beat9']]
ENDS = SC[1:] + [DUR]
ROOT = [38, 43, 45, 38, 41, 38, 40, 38, 38]      # Rê, Sol, La (căng), Rê, Fa, Rê, Mi (cảnh báo), Rê, Rê
MINOR = [0, 3, 5, 7]                                # b3, 4, 5 cho bass đi bộ (thang âm thứ)
def stab(t, root, big=False):
    t0 = max(0.0, t - 0.008)
    note(t0, 'trumpet_stac', root + 36, .22, .85, -.1, .9); note(t0, 'trumpet_stac', root + 43, .22, .7, .1, .7)
    note(t0, 'trombone_stac', root + 12, .22, .9, 0, .9); note(t0, 'trombone_stac', root + 24, .22, .8, 0, .8)
    if big: ev.append((t0, 'crash', None, None, .55, 0, .8))
def silent(a, b): return any(a < s1 and b > s0 for s0, s1 in SIL)
for i in range(9):
    a, b = SC[i], ENDS[i]; r = ROOT[i]
    if i > 0: stab(a, r, big=True)
    # bass đi bộ + bộ gõ theo lưới riêng của cảnh
    start = a + (0.3 if i == 0 else BT); k = 0; t = start
    quiet = i in (5,)                           # S6: nhạc thưa (vibraphone), không bongo
    while t < b - 0.3:
        if not silent(t, t + .1):
            deg = [0, 3, 5, 7, 5, 3][k % 6]
            note(t, 'jazz_bass', r + 12 * (r < 36) + deg, .42, .6, -.1, .85 if not quiet else .5)
            if not quiet:
                ev.append((t, 'shaker', 'down' if k % 2 == 0 else 'up', None, .45 if k % 2 else .6, .2, .5)); ev.append((t + BT / 2, 'shaker', 'up', None, .3, .2, .4))
                if i in (1, 2, 3, 6, 7) and k % 2 == 1: ev.append((t + .01, 'conga', 'tumba', None, .5, -.25, .6))
        t += BT; k += 1
    if i == 5:      # vibraphone thưa
        for j, p in enumerate([62, 65, 69, 72, 69, 65]): note(a + .6 + j * 1.9, 'vibraphone', p, 1.6, .5, .2, .8)
    if i == 4:      # harpsichord hai nốt
        for j in range(int((b - a) / 1.0)): note(a + .5 + j * 1.0, 'harpsichord', [65, 69, 72, 69][j % 4], .35, .45, -.1, .6)
    if i == 6:      # organ ngắn khi cảnh báo
        note(a + .2, 'organ_soft', 52, 1.0, .5, 0, .6); note(a + .2, 'organ_soft', 59, 1.0, .45, 0, .5)
    if i == 8:      # stab cuối + hợp âm
        for p in (50, 57, 62, 65, 69): note(a + .02, 'organ_soft', p, 2.6, .45, 0, .6)
note(K['b8_csrf'] + .5, 'glockenspiel', 86, 1.0, .5, .2, .6)
S.seed(89); music = S.render(ev, dur=DUR + 3, master=False)[:N]; music = S.room(music, size=0.25, mix=0.12)
music = music - 0.3 * np.stack([bp(music[:, 0], 300, 4000), bp(music[:, 1], 300, 4000)], 1)
music *= (1 - 0.5 * vmask)[:, None]; music *= np.clip((DUR - tt) / 1.0, 0, 1)[:, None]
# 0,3 s đầu im (chỉ băng hiss), hai lặng thật: nhạc + foley = 0
silences = [(0.0, 0.3)] + SIL
for a, b in silences:
    i0, i1 = int(a * SR), int(b * SR); r = int(0.02 * SR)
    for x in (music, foley):
        x[i0:i1] = 0
        if i0 - r > 0: x[i0 - r:i0] *= np.linspace(1, 0, r)[:, None]
spk = vmask > 0.5; m_rms = rms(music[spk].mean(1)); v_rms = rms(vo[spk]); vg = (m_rms * 10 ** (14 / 20)) / v_rms
mix = foley + music + np.stack([vo * vg, vo * vg], 1)
print(f'lời hơn nhạc (RMS khi đọc): {db(rms(vo[spk]) * vg) - db(rms(music[spk].mean(1))):.1f} dB; hơn foley: {db(rms(vo[spk]) * vg) - db(rms(foley[spk].mean(1))):.1f} dB')
mix = np.stack([limit(compress(mix[:, c], thr=0.35, ratio=2.0)) for c in (0, 1)], 1); mix *= np.clip((DUR - tt) / 0.25, 0, 1)[:, None]
# lặng thật sau limiter: giữ nguyên lời đọc (khe 0,3 s giữa nhịp vốn im)
sf.write(os.path.join(OUT, 'mix.wav'), mix.astype(np.float32), SR)
for a, b in SIL: print(f'lặng {a:.2f}–{b:.2f}s: nhạc/foley max {max(np.abs(music[int(a*SR):int(b*SR)]).max(), np.abs(foley[int(a*SR):int(b*SR)]).max()):.1e}')
used = ['trumpet_stac', 'trombone_stac', 'crash', 'jazz_bass', 'shaker', 'conga', 'vibraphone', 'harpsichord', 'organ_soft', 'glockenspiel']
cr = S.credits(used); open(os.path.join(OUT, 'instruments.txt'), 'w').write('\n'.join(cr) if isinstance(cr, list) else str(cr))
print('mix', mix.shape, 'peak', round(float(np.abs(mix).max()), 3))
