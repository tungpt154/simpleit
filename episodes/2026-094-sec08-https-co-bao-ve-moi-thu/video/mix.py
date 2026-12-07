"""mix.py - SEC-08 HTTPS (circuit-board): âm thanh TỰ TỔNG HỢP (sine/saw, FM chuông, relay click hai-click, tick, noise lọc) + lời đọc Hải Đăng -> out/mix.wav
Chạy: "$LIB/.venv/bin/python" video/mix.py (sau tools/prepare.py). Sự kiện lấy từ timeline.json (ev, tones). Drone G1 ~49 Hz rất nhẹ; tông đều = dòng đang được bảo vệ; nhạc nền ~16 dB dưới lời;
B8c: chỉ còn drone + một nốt dài (bỏ nhịp trước phán quyết, không phải digital zero)."""
import json, os, sys
import numpy as np, soundfile as sf, soxr
LIB = os.environ.get('LIB', os.path.expanduser('~/lemo-opuscar')); sys.path.insert(0, LIB)
from core.audio.sfx import SR, bp, lp, hp, add, compress, limit, click, noise, t_, env_exp, norm, whoosh
D = os.path.dirname(os.path.abspath(__file__)); EP = os.path.dirname(D)
OUT = os.environ.get('OUT', os.path.join(D, 'out')); os.makedirs(OUT, exist_ok=True)
TL = json.load(open(os.path.join(D, 'timeline.json'))); DUR = float(TL['dur']); N = int(DUR * SR); tt = np.arange(N) / SR; K = TL['K']
rng = np.random.default_rng(8)
rms = lambda x: float(np.sqrt(np.mean(np.square(x)) + 1e-12)); db = lambda x: 20 * np.log10(x + 1e-12)
smooth = lambda x, sec: np.convolve(x, np.ones(max(1, int(sec * SR))) / max(1, int(sec * SR)), 'same')
v, vsr = sf.read(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.vi.wav'), dtype='float32')
if v.ndim > 1: v = v.mean(1)
if vsr != SR: v = soxr.resample(v, vsr, SR)
vo = np.zeros(N); vo[:min(N, len(v))] = v[:N]; vo = hp(vo, 90); vo = compress(vo / (np.abs(vo).max() + 1e-9) * 0.9, thr=0.22, ratio=3.0, att=0.003, rel=0.12)
env = smooth(np.abs(vo), 0.08); vmask = (env > 0.02).astype(float); vmask = smooth(np.maximum(vmask, np.roll(vmask, int(0.12 * SR))), 0.15); vmask = np.clip(vmask * 1.3, 0, 1)
fx = np.zeros((N, 2)); bed = np.zeros((N, 2))
def bell(p, d=2.2):
    f = 440 * 2 ** ((p - 69) / 12); x = t_(d); m = np.exp(-x * 3.0) * 2.2
    return norm(np.sin(2 * np.pi * f * x + m * np.sin(2 * np.pi * f * 3.5 * x)) * np.exp(-x * 2.0) * np.minimum(1, x * 400))
def tick(): return hp(noise(.035), 3500) * env_exp(.035, .008) * 0.8
def relay(low=0): p = 0.7 if low else 1.0; a = hp(click(pitch=p, v=1.0), 900); b = hp(click(pitch=p * 1.1, v=1.0), 900) * .7; o = np.zeros(int(.06 * SR)); o[:len(a)] += a[:len(o)]; k = int(.028 * SR); o[k:k + len(b)] += b[:len(o) - k]; return o
for e in TL['ev']:
    t, ty = e['t'], e['type']
    if ty == 'tick': add(fx, tick() * 0.12, t, 1.0, rng.uniform(-.2, .2))
    elif ty == 'relay': add(fx, relay(e.get('low', 0)) * 0.30, t, 1.0, rng.uniform(-.2, .2))
    elif ty == 'miss': a = hp(click(pitch=.8, v=1.0), 900); add(fx, a * .30, t, 1.0, 0); add(fx, a * .12, t + .11, 1.0, 0)   # click "hụt": hai tiếng lệch, tiếng sau yếu
    elif ty == 'whip': add(fx, whoosh(0.3, 1.0) * 0.22, t, 1.0, 0)
    elif ty == 'bell': add(bed, bell(e.get('p', 72)) * 0.5, t, 1.0, rng.uniform(-.2, .2))
drone = (np.sin(2 * np.pi * 49 * tt) + .4 * np.sin(2 * np.pi * 98 * tt) + .15 * np.sin(2 * np.pi * 147 * tt)) * 0.02
drone = hp(drone, 55) * np.clip(tt / 1.5, 0, 1) * np.clip((DUR - 0.3 - tt) / 1.5, 0, 1)
for a, b in TL['tones']:   # tông hổ phách đều
    g = np.clip((tt - a) / .4, 0, 1) * np.clip((b - tt) / .5, 0, 1); x = (np.sin(2 * np.pi * 196 * tt) + .35 * np.sin(2 * np.pi * 392 * tt)) * 0.02 * g; bed[:, 0] += x; bed[:, 1] += x
bed[:, 0] += drone; bed[:, 1] += drone
tail = np.clip((K['light_off1'] + 0.5 - tt) / 2.0, 0, 1) * 0 + 1; bed *= np.clip((DUR - tt) / 1.0, 0, 1)[:, None]
spk = vmask > 0.5; v_rms = rms(vo[spk]); b_rms = rms(bed[spk].mean(1)); bg = v_rms * 10 ** (-13 / 20) / (b_rms + 1e-12)
bed *= bg * (1 - 0.35 * vmask)[:, None]
fg = v_rms * 10 ** (-9 / 20) / (rms(fx[:, 0][np.abs(fx[:, 0]) > 1e-4]) + 1e-12); fx *= min(fg, 60.0) * (1 - 0.3 * vmask)[:, None]
mix = bed + fx + np.stack([vo, vo], 1)
print(f'lời hơn nền (RMS khi đọc): {db(v_rms) - db(rms(bed[spk].mean(1))):.1f} dB; hơn fx: {db(v_rms) - db(rms(fx[spk].mean(1))):.1f} dB')
mix = np.stack([limit(compress(mix[:, c], thr=0.35, ratio=2.0)) for c in (0, 1)], 1); mix *= np.clip((DUR - tt) / 0.25, 0, 1)[:, None]
sf.write(os.path.join(OUT, 'mix.wav'), mix.astype(np.float32), SR); print('mix', mix.shape, 'peak', round(float(np.abs(mix).max()), 3))
