"""mix.py — SWE-05 (assembly-line-diagram): hành khúc 120 BPM + foley máy + lời đọc Hải Đăng → out/mix.wav
Chạy: "$LIB/.venv/bin/python" video/mix.py   (sau tools/prepare.py và core/render/events.mjs)
Nhạc theo TREATMENT: hành khúc C trưởng, mỗi trạm thêm một giọng (fagot, clarinet, sáo); khoảng lặng thật trước khi sàn rơi (nhạc + foley = 0);
sàn rơi là âm đầu tiên sau lặng; glockenspiel khi bảng tên / đèn sáng; kết bằng một nốt tutti khi biển tên đặt xuống.
Mẫu nhạc cụ: VSCO 2 CE + VCSL (CC0) qua core/audio/sampler.py; foley và nền xưởng tổng hợp bằng numpy.
"""
import json, os, sys
import numpy as np, soundfile as sf
from scipy.signal import resample_poly
from scipy.ndimage import uniform_filter1d
LIB = os.environ.get('LIB', os.path.expanduser('~/lemo-opuscar')); sys.path.insert(0, LIB)
from core.audio import sampler as S
from core.audio.sfx import SR, t_, env_exp, bp, lp, hp, noise, norm, brown, add, compress, limit

D = os.path.dirname(os.path.abspath(__file__)); EP = os.path.dirname(D)
OUT = os.environ.get('OUT', os.path.join(D, 'out')); os.makedirs(OUT, exist_ok=True)
TL = json.load(open(os.path.join(D, 'timeline.json'))); K = TL['K']; DUR = TL['dur']
EV = json.load(open(os.path.join(D, 'events.json')))['ev']
N = int(round(DUR * SR)); BEAT = 60 / TL['bpm']; BAR = 4 * BEAT
rng = np.random.default_rng(100); S.seed(2026100)
mus = np.zeros((N, 2)); fol = np.zeros((N, 2)); amb = np.zeros((N, 2)); vox = np.zeros((N, 2))
evt = lambda ty: [e for e in EV if e['type'] == ty]
SIL1 = (K['b3_tron'] + .45, K['b4_tach'] - .02)          # khoảng lặng thật: sàn sắp rơi (nhạc + foley = 0)
SIL2 = (K['beat6_end'] - .3, K['beat7'] + .15)           # nghỉ ngắn giữa hai nhịp cuối đối chiếu / chốt
SIL = [SIL1, SIL2]
OUTRO = K['beat8']
def insil(t): return any(a <= t < b for a, b in SIL)

def play(inst, t, m, d, v, pan=0.0, g=1.0):
    if t < 0 or t >= DUR or insil(t): return
    add(mus, S.note(inst, m, d, v), t, g, pan)
def hit(inst, var, t, v, pan=0.0, g=1.0):
    if t < 0 or t >= DUR or insil(t): return
    add(mus, S.hit(inst, var, v), t, g, pan)
def beats(t0, t1, step=BEAT):
    t = t0
    while t < t1 - 1e-6:
        yield t; t += step

# ─────────── hành khúc: bass pizz trên phách, marimba nửa móc, woodblock lệch phách ───────────
ROOTS = [36, 36, 41, 43]            # C2 C2 F2 G2 theo ô nhịp
PROG = [(0, 4, 7), (0, 4, 7), (5, 9, 12), (7, 11, 14)]
def march(t0, t1, density=2, bass=True, mar=True, wood=True, hat=True, v=1.0):
    for k, t in enumerate(beats(t0, t1, BEAT / 2)):
        bar = int(t // BAR) % 4; step = int(round((t % BAR) / (BEAT / 2)))   # 0..7
        r = ROOTS[bar]
        if bass and step % 2 == 0: play('contrabass_pizz', t, r + (12 if step in (4, 6) else 0) + (7 if step == 6 else 0) * 0, .45, .55 * v, 0, .9)
        if mar and (density == 2 or step % 2 == 0):
            ch = PROG[bar]; play('marimba', t, r + 24 + ch[(step // 1) % 3], .22, (.34 if step % 2 == 0 else .26) * v, -.25, .8)
        if wood and step in (3, 7): hit('woodblock', None, t, .38 * v, -.3, .6)
        if hat and step % 2 == 1: hit('hihat', None, t, .14 * v, .3, .5)
B2, B3, B4, B5, B6, B7 = (K[f'beat{i}'] for i in range(2, 8))
# nhịp 1: chỉ bass + woodblock thưa (xưởng đang chạy nền), băng tải nhịp đều
march(0.5, B2, 2, True, False, True, False, .8)
# nhịp 2: mỗi trạm thêm một giọng khi máy khởi động
march(B2, K['b2_sach'], 2, True, True, True, False, .9)
march(K['b2_sach'], B3, 2, True, True, True, True, 1.0)
def tune(inst, t0, t1, base, motif, vel):
    for t in beats(t0, t1, BAR):
        for dt, m in motif: play(inst, t + dt, base + m, .3, vel, .2, .8)
tune('bassoon_stac', K['b2_sach'], B3, 36, [(0, 12), (.5, 14), (1.0, 16), (1.5, 14)], .42)
tune('clarinet_stac', K['b2_tinh'], B3, 60, [(.5, 7), (1.0, 4), (1.75, 7)], .36)
tune('flute_stac', K['b2_ghep'], B3, 72, [(0, 4), (.75, 7), (1.25, 12)], .32)
# nhịp 3: đi qua sảnh; tiếng gõ mạnh dần, rồi các giọng chồng nhau (trộn) trước khi im lặng
march(B3, SIL1[0], 2, True, True, True, True, .95)
tune('bassoon_stac', B3, SIL1[0], 36, [(0, 12), (.5, 14), (1.0, 16), (1.5, 14)], .40)
tune('clarinet_stac', K['b3_hay'], SIL1[0], 60, [(.5, 8), (1.0, 4), (1.75, 6)], .38)
tune('flute_stac', K['b3_hay'], SIL1[0], 72, [(0, 5), (.75, 7), (1.25, 11)], .34)
# nhịp 4: sàn rơi = âm đầu tiên sau lặng; hành khúc đầy đủ trở lại
T = K['b4_tach']
hit('bass_drum', None, T, .75, 0, .9); hit('bass_drum', None, T + .12, .55, 0, .8)
play('timpani', T, 36, 1.2, .6, 0, .8)
for j, m in enumerate([60, 64, 67]): play('glockenspiel', T + .35 + j * .08, m + 12, 1.6, .38, -.2 + .2 * j, .6)
march(T + BEAT, B5, 2, True, True, True, True, 1.0)
tune('clarinet_stac', T + BAR, B5, 60, [(0, 7), (.5, 9), (1.0, 11), (1.5, 12)], .34)
for i, t in enumerate([K['b4_ten'] - .5, K['b4_ten'] - .25, K['b4_ten']]): play('glockenspiel', t, [84, 88, 91][i], 1.4, .42, [-.2, 0, .2][i], .6)
play('trumpet_stac', K['b4_ham'], 72, .35, .5, 0, .8); play('trumpet_stac', K['b4_ham'] + .12, 79, .5, .5, 0, .8)
for i, t in enumerate([K['b4_goi'], K['b4_goi'] + .3, K['b4_goi'] + .6]):
    play('xylophone', t, [72, 76, 79][i], .4, .55, [-.25, 0, .25][i], .8)
# nhịp 5: bớt lại, bè đơn (bass + marimba), đèn kết quả
march(B5, B6, 2, True, True, False, False, .75)
for t in beats(B5, B6 - .2, BAR): play('vibraphone', t + .0, ROOTS[int(t // BAR) % 4] + 36, 1.6, .24, .1, .6)
for j, m in enumerate([79, 84]): play('glockenspiel', K['b5_goi'] + 1.2 + .1 * j, m, 1.4, .5, .1, .6)
# nhịp 6: hai bè đồng âm (marimba + vibraphone), hai phiếu
march(B6, SIL2[0], 2, True, False, False, True, .65)
for k, t in enumerate(beats(B6, SIL2[0], BEAT)):
    m = [72, 76, 79, 76][k % 4]; play('marimba', t, m, .3, .34, -.1, .8); play('vibraphone', t, m, .4, .24, .1, .6)
for j, m in enumerate([84, 88, 91]): play('glockenspiel', K['b6_dau'] + .12 * j, m, 1.6, .5, -.1 + .1 * j, .6)
# nhịp 7: toàn đội dâng dần; mỗi phòng sáng là một nốt; "chạy lại" nhắc lại bè kiểm tra
march(SIL2[1], K['b7_tach'], 2, True, True, True, True, .9)
march(K['b7_tach'], OUTRO - .05, 2, True, True, True, True, 1.05)
for i, t in enumerate([K['b7_phan'], K['b7_phan'] + .5, K['b7_phan'] + 1.0]): play('glockenspiel', t, [84, 88, 91][i], 1.6, .5, [-.25, 0, .25][i], .6)
for t in beats(K['b7_tach'], OUTRO - .2, BAR): play('horn', t, ROOTS[int(t // BAR) % 4] + 24, 1.8, .34, 0, .6)
for i, m in enumerate([72, 76, 79]): play('xylophone', K['b7_chay'] + i * .125, m, .3, .5, -.2 + .2 * i, .8)
# outro: biển tên đặt xuống = tutti C trưởng
for m in (48, 55, 60, 64, 67, 72): play('horn', OUTRO, m, 2.4, .42, 0, .7)
for m in (60, 64, 67): play('trumpet', OUTRO, m + 12, 1.6, .36, 0, .7)
hit('bass_drum', None, OUTRO, .8, 0, .9); play('timpani', OUTRO, 36, 2.2, .7, 0, .8)
for j, m in enumerate([84, 88, 91, 96]): play('glockenspiel', OUTRO + .3 + .18 * j, m, 2.4, .42, -.2 + .13 * j, .6)
for s in SIL: mus[int(s[0] * SR):int(s[1] * SR)] = 0

# ─────────── Foley (tổng hợp) ───────────
def sine(f, d, tau): return np.sin(2 * np.pi * f * t_(d)) * env_exp(d, tau)
def thump(f=70, d=.25): return norm(sine(f, d, .08) + lp(noise(d), 260) * env_exp(d, .02) * .6)
def clang(f=520, d=.5): return norm(sine(f, d, d * .3) + sine(f * 2.76, d, d * .12) * .5 + sine(f * 5.4, d, d * .06) * .25)
def chain(d=.5):
    n = int(d * SR); x = np.zeros(n)
    for s in np.linspace(0, .85 * d, 9): i = int(s * SR); k = bp(noise(.03), 1500, 6500) * env_exp(.03, .006); x[i:i + len(k)] += k[:n - i] * rng.uniform(.5, 1)
    return norm(x)
def whoosh(d=.3, lo=500, hi=4000): return norm(bp(noise(d), lo, hi) * np.sin(np.pi * t_(d) / d) ** 1.5)
def glass(f, d=.6): return norm(sine(f, d, d * .35) + sine(2 * f, d, d * .18) * .35 + sine(2.76 * f, d, d * .1) * .2)
def tickc(): d = .05; return norm(bp(noise(d), 2500, 6500) * env_exp(d, .005) + sine(1100, d, .008) * .4)
def slap(): d = .08; return norm(bp(noise(d), 800, 5000) * env_exp(d, .012) + sine(190, d, .02) * .5)
def step(): d = .07; return norm(lp(noise(d), 900) * env_exp(d, .015) + sine(110, d, .02) * .5)
def rattle(d=.6):
    n = int(d * SR); x = np.zeros(n)
    for s in np.linspace(0, d - .05, 24): i = int(s * SR); k = bp(noise(.025), 1200, 5000) * env_exp(.025, .005); x[i:i + len(k)] += k[:n - i] * rng.uniform(.4, 1)
    return norm(x)
def bell(d=.35): return norm(sine(1760, d, d * .3) + sine(2349, d, d * .2) * .5)
def gain_of(t):
    if t < K['b4_tach']: return 1.0
    if t < K['beat6']: return .75
    if t < K['beat7']: return .28           # hai nhà nhỏ: máy nhỏ, nhẹ tay
    return .55
for e in EV:
    t, ty = e['t'], e['type']
    if insil(t): continue
    g = gain_of(t)
    if ty == 'cut': add(fol, thump(120, .12), t, .16 * g, 0); add(fol, clang(1400, .15), t, .06 * g, .1)
    elif ty == 'stamp': add(fol, thump(75, .2), t, .20 * g, .15)
    elif ty == 'ball': add(fol, tickc(), t, .07 * g, -.1)
    elif ty == 'sign': add(fol, chain(.5), t - .3, .20, 0); add(fol, clang(480, .7), t, .13, 0); add(fol, clang(610, .5), t + .06, .06, .1)
    elif ty == 'booth': add(fol, slap(), t, .2, .2); add(fol, bell(.3), t + .02, .08, .2)
    elif ty == 'floors': add(fol, thump(55, .5), t, .55, -.1); add(fol, clang(300, .8), t, .12, -.1); add(fol, chain(.5), t - .25, .12, -.2)
    elif ty == 'floors2': add(fol, thump(60, .45), t, .5, .1); add(fol, clang(340, .7), t, .10, .1)
    elif ty == 'shutter': add(fol, rattle(.55), t, .17, -.3)
    elif ty == 'plaque': add(fol, slap(), t, .18, -.1 + .1 * e.get('i', 0)); add(fol, tickc(), t + .04, .08, 0)
    elif ty == 'lamp': add(fol, glass(1500 + 220 * e.get('i', 0), .35), t, .07, -.2 + .2 * e.get('i', 0))
    elif ty == 'run':
        for k in range(10): add(fol, step(), t + k * .21, .13 if k % 2 else .10, -.1 + .02 * k)
    elif ty == 'arrive': add(fol, slap(), t, .22, 0)
    elif ty == 'whoosh': add(fol, whoosh(.45, 300, 6500), t, .22, 0)
    elif ty == 'walk':
        for k in range(4): add(fol, step(), t + k * .17, .11, -.2)
    elif ty == 'result': add(fol, bell(.5), t, .13, 0); add(fol, glass(2093, .6), t + .02, .07, 0)
    elif ty == 'pull': add(fol, whoosh(.7, 250, 5000), t - .25, .22, 0)
    elif ty == 'card': add(fol, slap(), t, .20, 0)
    elif ty == 'match': add(fol, thump(95, .18), t, .22, 0); add(fol, glass(1760, .5), t + .02, .08, 0)
    elif ty == 'chip': add(fol, slap(), t, .12, .2)
    elif ty == 'plate': add(fol, thump(65, .5), t, .6, 0); add(fol, clang(420, 1.0), t, .12, 0)
for s in SIL: fol[int(s[0] * SR):int(s[1] * SR)] = 0

# ─────────── Nền xưởng: ù máy thấp + băng tải; gần 0 trong lặng ───────────
tt = np.arange(N) / SR
hum = (np.sin(2 * np.pi * 52 * tt) * .5 + np.sin(2 * np.pi * 104 * tt) * .25) * (.7 + .3 * np.sin(2 * np.pi * .3 * tt))
room = lp(brown(DUR), 240)[:N] * .010 + lp(noise(DUR), 900)[:N] * .0025 + hum * .0035
amb[:, 0] = room; amb[:, 1] = np.roll(room, 41)
for a, b in SIL: amb[int(a * SR):int(b * SR)] = 0
fade_in = np.minimum(1, tt / .4)[:, None]; amb *= fade_in
# ─────────── Lời đọc ───────────
v, vsr = sf.read(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.vi.wav'), dtype='float32')
if v.ndim > 1: v = v.mean(1)
if vsr != SR: v = resample_poly(v, SR, vsr).astype('float32')
VL = float(os.environ.get('VL', .32)); v = compress(v, float(os.environ.get('CT', .12)), float(os.environ.get('CR', 4.0)), .003, .12); v = limit(v, VL, .008); v = norm(v, .9)   # giảm đỉnh giọng ngay ở khâu mix để bộ giới hạn cuối chỉ cắt nhẹ
vox[:min(len(v), N), 0] = v[:N]; vox[:min(len(v), N), 1] = v[:N]
envv = uniform_filter1d(np.abs(vox[:, 0]), int(.12 * SR)); envv = np.clip(envv / (envv.max() * .15 + 1e-9), 0, 1)
envv = uniform_filter1d(envv, int(.25 * SR))
dm = 10 ** (-10 * envv / 20); df = 10 ** (-6 * envv / 20)
rms = lambda x: np.sqrt(np.mean(x[np.abs(x) > 1e-4] ** 2)) if np.any(np.abs(x) > 1e-4) else 1
mus *= (rms(vox[:, 0]) * 10 ** (-14 / 20)) / rms(mus[:, 0])
FLM = float(os.environ.get('FLM', .5)); fol = np.stack([limit(fol[:, 0], FLM, .004), limit(fol[:, 1], FLM, .004)], 1)   # foley: bỏ đỉnh nhọn (sàn rơi, biển tên)
mix = vox + mus * dm[:, None] + fol * df[:, None] * .9 + amb
mix[:, 0] = limit(mix[:, 0], .95); mix[:, 1] = limit(mix[:, 1], .95)
sf.write(os.path.join(OUT, 'mix.wav'), mix.astype('float32'), SR)
for nm, b in [('music', mus), ('foley', fol), ('voice', vox)]: sf.write(os.path.join(OUT, f'stem_{nm}.wav'), b.astype('float32'), SR)
a, b = int((SIL1[0] + .03) * SR), int((SIL1[1] - .02) * SR)
print(f'mix.wav {DUR}s · lặng #1 {SIL1[0]:.2f}–{SIL1[1]:.2f}s (không kể lời) max {np.abs(mix[a:b] - vox[a:b]).max():.2e} · nhạc/lời {20*np.log10(rms(mus[:,0])/rms(vox[:,0])):.1f} dB')
