"""mix.py — SYS-21: nhạc (sample VCSL, CC0) + foley theo events.json + nền + lời đọc Hải Đăng → out/mix.wav
Chạy: "$LIB/.venv/bin/python" video/mix.py   (sau tools/prepare.py và core/render/events.mjs)
Nhạc: 100 BPM, La trưởng (ngũ cung + hợp âm). QUY TRÌNH ÂM NHẠC = "mỗi ô mã khoá là một nốt": motif 7 nốt La B Đô# Mi Fa# La' Si'
vang mỗi khi bảy ô `aB3dE9x` khoá (sự kiện 'note'). Mở: cộng dần nốt theo ô nhịp (additive). B4 marimba đều (ID tuần tự = trật tự);
B5 vibraphone, các nốt LỆCH cao độ (va chạm = lệch tông, họ âm "tản mát"); B6 glockenspiel nốt ngẫu nhiên (chuỗi ngẫu nhiên);
B7 bước ngoặt "Cần đếm → 302": một hợp âm La maj9 cùng họ; B9a: IM LẶNG THẬT (nhạc + foley + nền = 0) tới tiếng "click" của ổ khoá;
B10 → outro: motif đủ 7 nốt, rồi bớt từng nốt tới còn một nốt. Khoảng lặng thứ hai: 77,72–78,30 (trước outro).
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
rng = np.random.default_rng(69); S.seed(2026069)
mus = np.zeros((N, 2)); fol = np.zeros((N, 2)); amb = np.zeros((N, 2)); vox = np.zeros((N, 2))
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
MOTIF = [57, 59, 61, 64, 66, 69, 71]                       # A3 B3 C#4 E4 F#4 A4 B4 — một nốt cho mỗi ô của mã
SCALE = [57, 59, 61, 64, 66, 69, 71, 73, 76]               # ngũ cung La trưởng mở rộng (cho B6)

def play(inst, t, m, d, v, pan=0.0, g=1.0, cents=0):
    x = S.note(inst, m, d, v)
    if cents:                                              # lệch tông (cents) bằng đổi tốc độ lấy mẫu
        r = 2 ** (cents / 1200); n = int(len(x) / r); x = np.interp(np.arange(n) * r, np.arange(len(x)), x).astype('float32')
    add(mus, x, t, g, pan)
def sine(f, d, tau): return np.sin(2 * np.pi * f * t_(d)) * env_exp(d, tau)
def bars(t0, t1): t = t0; i = 0; yield from iter(())    # (không dùng)

# ───────── quãng im lặng (cặp quiet0/quiet1) ─────────
Q = []; q0 = None
for e in EV:
    if e['type'] == 'quiet0': q0 = e['t']
    elif e['type'] == 'quiet1' and q0 is not None: Q.append((q0, e['t'])); q0 = None
silent = lambda t: any(a <= t < b for a, b in Q)

# ───────── Nhạc ─────────
# A (0 → hết B2): sine trầm mỗi ô nhịp + marimba cộng dần nốt (bar n có n+1 nốt của motif, tối đa 7)
t = .3; bar = 0
while t < K['beat3'] - .05:
    add(mus, sine(hz(33), 1.6, .5) * .5, t, .45)
    for k in range(min(bar + 1, 7)):
        tn = t + k * BEAT / 2
        if tn < K['beat3']: play('marimba', tn, MOTIF[k], .25, .32 + .02 * k, -.25 + .08 * k, .5)
    t += BAR; bar += 1
# B3: vibraphone, mỗi ô nhịp một hợp âm (Amaj7 F#m7 Dmaj7 E); glockenspiel lấp lánh khi nhóm ký tự được quét
CH = [[45, 52, 56, 61], [42, 49, 52, 57], [38, 45, 49, 54], [40, 47, 52, 56]]
t = K['beat3']; i = 0
while t < K['beat4'] - .2:
    for j, m in enumerate(CH[i % 4]): play('vibraphone', t + j * .02, m + 12, 2.2, .3, -.3 + .2 * j, .42)
    t += BAR; i += 1
for tg, m in zip([K['b3_thuong'], K['b3_hoa'], K['b3_so']], [73, 76, 81]): play('glockenspiel', tg, m, .8, .35, 0, .4)
# B4: marimba đều, arpeggio lên rồi xuống (trật tự)
t = K['beat4']; n = 0
while t < K['beat5'] - .1:
    k = [0, 2, 4, 6, 4, 2][n % 6]; play('marimba', t, MOTIF[k] + 12 * (n % 12 >= 6), .22, .27, -.2 + .07 * (n % 6), .5)
    t += BEAT / 2; n += 1
# B5: vibraphone, lệch cao độ dần (số lượng "va chạm" tăng): detune tăng tới lúc chốt 15
t = K['beat5']; n = 0
while t < K['beat6'] - .1:
    prog = min(1, (t - K['beat5']) / (K['b5_15'] - K['beat5']))
    k = [0, 3, 5, 3, 1, 4][n % 6]
    play('vibraphone', t, MOTIF[k] + 12, .6, .24, .25 * ((n % 3) - 1), .42, cents=rng.uniform(-1, 1) * 45 * prog * (1 if n % 2 else .3))
    t += BEAT; n += 1
# B6: glockenspiel, nốt ngẫu nhiên từ thang (chuỗi ngẫu nhiên); khi chuỗi qua kiểm tra: một nốt tròn
t = K['beat6']; n = 0
while t < K['beat7'] - .1:
    play('glockenspiel', t, SCALE[rng.integers(0, len(SCALE))] + 12, .25, .3, rng.uniform(-.4, .4), .4)
    t += BEAT / 2; n += 1
# B7: drone bowed + marimba chậm; bước ngoặt (b7_can): hợp âm La maj9 cùng một họ
play('vibraphone_bowed', K['beat7'], 45, K['b7_can'] - K['beat7'], .26, 0, .35)
t = K['beat7'] + .3; n = 0
while t < K['b7_can'] - .1:
    play('marimba', t, [57, 61, 64, 61][n % 4] + 12, .22, .22, .2 * ((n % 3) - 1), .4); t += BEAT; n += 1
for j, m in enumerate([45, 57, 61, 64, 68, 71]): play('vibraphone', K['b7_can'] + j * .015, m + (12 if j > 1 else 0), 3.0, .5, -.3 + .12 * j, .6)
play('vibraphone_bowed', K['b7_can'], 45, K['beat8'] - K['b7_can'] + .3, .3, 0, .35)
# B8: marimba móc đơn nhanh (cache = nhanh)
t = K['beat8']; n = 0
while t < K['beat9'] - .1: play('marimba', t, MOTIF[[0, 2, 4, 2][n % 4]] + 12, .15, .24, .2 * ((n % 3) - 1), .45); t += BEAT / 2; n += 1
# B9b: vibraphone thưa, trầm, sau khoảng lặng
t = K['b9_linh']; n = 0
while t < K['beat10'] - .1: play('vibraphone', t, [45, 52, 57, 52][n % 4], 1.4, .3, 0, .4); t += BEAT * 2; n += 1
# B10 → hết: hợp âm mở; motif đủ 7 nốt (sự kiện 'note' ở outro); bớt dần tới còn một nốt
for j, m in enumerate([45, 57, 61, 64, 68]): play('vibraphone', K['b10_sinh'], m, 1.6, .35, -.2 + .1 * j, .4)
TP = T = DUR - 1.9                                          # outro: bớt dần
t = K['beat11'] + 1.5; n = 0
while t < DUR - 1.0:
    keep = 7 - int((t - (K['beat11'] + 1.5)) / (BAR * .5)); keep = max(1, keep)
    if n % 7 < keep: play('marimba', t, MOTIF[n % 7] + 12, .22, .22, .2 * ((n % 7) - 3) / 3, .4)
    t += BEAT / 2; n += 1
play('vibraphone_bowed', K['beat11'] + .1, 57, DUR - K['beat11'] - 1.2, .24, 0, .35)
# 'note' = một ô khoá = một nốt của motif (sự kiện từ film.js); phiên bản B6 dùng nốt ngẫu nhiên đã ở trên
for e in EV:
    if e['type'] == 'note':
        t = e['t']
        if K['beat6'] <= t < K['beat7']: continue
        play('marimba', t, MOTIF[e['i']] + (12 if t > K['beat11'] else 0), .35, .5, -.35 + .12 * e['i'], .6)
# B6 chuỗi qua kiểm tra: một nốt tròn
for e in EV:
    if e['type'] == 'ding' and K['beat6'] <= e['t'] < K['beat7']: play('vibraphone', e['t'], 81, 1.0, .35, 0, .4)

# ───────── Foley ─────────
def key(v=1.):
    d = .06; p = 1 + rng.uniform(-.08, .08)
    return norm(bp(noise(d), 1400 * p, 5200 * p) * env_exp(d, .004) + sine(180 * p, d, .012) * .45) * v
def felt(v=1., f=330): d = .09; return norm(sine(f, d, .018) + lp(noise(d), 1400) * env_exp(d, .006) * .7) * v
def glass(f, v=1., d=.5): return norm(sine(f, d, d * .35) + sine(2 * f, d, d * .18) * .35 + sine(2.76 * f, d, d * .1) * .2) * v
def whoosh(d=.3, lo=500, hi=4000, v=1.):
    x = bp(noise(d), lo, hi) * np.sin(np.pi * t_(d) / d) ** 1.5; return norm(x) * v
def thump(f=70): d = .3; return norm(sine(f, d, .08) + lp(noise(d), 260) * env_exp(d, .02) * .6)
def buzz(v=1.):                                              # "✗": vo ve trầm, lệch tông nhẹ
    d = .28; tt = t_(d); x = np.sign(np.sin(2 * np.pi * 96 * tt)) * .5 + np.sign(np.sin(2 * np.pi * 101 * tt)) * .5
    return norm(lp(x, 900) * env_exp(d, .12)) * v
def click(v=1.):                                              # ổ khoá đóng: nhấn kim loại ngắn + nốt thấp
    d = .25; return norm(bp(noise(d), 1800, 7000) * env_exp(d, .006) + sine(1500, d, .02) * .4 + sine(120, d, .06) * .7) * v
def crt(): d = .5; tt = t_(d); f = 900 * np.exp(-tt / .12) + 120; return norm(np.sin(2 * np.pi * np.cumsum(f) / SR) * env_exp(d, .15) * .5 + whoosh(d, 300, 3000) * .5)

for e in EV:
    t, ty, v = e['t'], e['type'], e.get('v', 1.)
    if silent(t) and ty != 'click': continue
    if ty == 'tick': add(fol, felt(f=hz(rng.choice([69, 73, 76, 81])) / 2), t, .14 * v, rng.uniform(-.2, .2))
    elif ty == 'key': add(fol, key(), t, .12 * v, rng.uniform(-.3, .3))
    elif ty == 'digit': add(fol, bp(noise(.01), 2500, 9000) * env_exp(.01, .002), t, .07 * v, rng.uniform(-.5, .5))
    elif ty in ('expand', 'whoosh'): add(fol, whoosh(.28, 600, 4500), t - .08, .16 * v, 0)
    elif ty == 'thunk': add(fol, thump(70) * .9, t, .16 * v, 0); add(fol, glass(hz(81), d=.3), t, .05 * v, 0)
    elif ty == 'buzz': add(fol, buzz(), t, .2 * v, rng.uniform(-.3, .3))
    elif ty == 'ding': add(fol, glass(hz(86), d=.6), t, .12 * v, 0)
    elif ty == 'click': add(fol, click(), t, .5 * v, 0)                                  # âm đầu tiên sau im lặng
    elif ty == 'crt': add(fol, crt(), t, .2, 0)

# ───────── Nền: phòng yên ─────────
room = lp(brown(DUR), 220)[:N] * .010 + lp(noise(DUR), 700)[:N] * .002
amb[:, 0] = room; amb[:, 1] = np.roll(room, 37)
for a, b in Q:
    for x in (mus, fol, amb): x[int(a * SR):int(b * SR)] = 0
    # (click của ổ khoá nằm sau b nên không bị xoá)

# ───────── Lời đọc ─────────
v, vsr = sf.read(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.vi.wav'), dtype='float32')
if v.ndim > 1: v = v.mean(1)
if vsr != SR: v = resample_poly(v, SR, vsr).astype('float32')
v = compress(v, .2, 3.0); v = norm(v, .9)
vox[:len(v), 0] = v[:N]; vox[:len(v), 1] = v[:N]
envv = uniform_filter1d(np.abs(vox[:, 0]), int(.12 * SR)); envv = np.clip(envv / (envv.max() * .15 + 1e-9), 0, 1)
envv = uniform_filter1d(envv, int(.25 * SR))
dm = 10 ** (-10 * envv / 20); df = 10 ** (-6 * envv / 20)
rms = lambda x: np.sqrt(np.mean(x[np.abs(x) > 1e-4] ** 2)) if np.any(np.abs(x) > 1e-4) else 1
mus *= .20 / rms(mus[:, 0]) * (rms(vox[:, 0]) * 10 ** (-14 / 20)) / .20      # nhạc ≈ 14 dB dưới lời
mix = vox + mus * dm[:, None] + fol * df[:, None] * .9 + amb
mix[:, 0] = limit(mix[:, 0], .95); mix[:, 1] = limit(mix[:, 1], .95)
sf.write(os.path.join(OUT, 'mix.wav'), mix.astype('float32'), SR)
for nm, b in [('music', mus), ('foley', fol), ('voice', vox)]: sf.write(os.path.join(OUT, f'stem_{nm}.wav'), b.astype('float32'), SR)
for a, b in Q:
    # tối đa của nhạc + foley + nền trong khoảng im lặng (lời vẫn nói ở B9a; ở 77,72–78,30 phải = 0 hoàn toàn)
    z = (mus + fol + amb)[int((a + .05) * SR):int((b - .1) * SR)]
    zm = mix[int((a + .05) * SR):int((b - .1) * SR)]
    print(f'im lặng {a:.2f}–{b:.2f}s: nhạc+foley+nền max {np.abs(z).max() if len(z) else 0:.2e}; mix max {np.abs(zm).max() if len(zm) else 0:.2e}')
print(f'mix.wav {DUR}s')
