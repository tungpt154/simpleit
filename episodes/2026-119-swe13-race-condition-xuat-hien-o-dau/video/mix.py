"""mix.py — SWE-13 (pip-simulation): nhạc 120 BPM Sol trưởng (mẫu CC0/CC-BY của thư viện: kalimba, marimba, vibraphone, glockenspiel, cellos_pizz, harp, woodblock, shaker)
+ foley của mô phỏng (events.json: thẻ hạ xuống, bước nhảy, bộ đếm đổi số, khoá) + tiếng phòng + lời đọc Hải Đăng → out/mix.wav.
Cấu trúc: kalimba thưa (mở) → + marimba (3 bước) → + cello pizz, shaker (xen kẽ) → NHẠC RÚT trước "race condition" (chỉ foley + nốt thấp) → vào lại ở nhịp khoá
→ chuông glockenspiel khi ra 2 → mỏng dần → hợp âm harp ở outro. Âm cao thấp theo giá trị bộ đếm (STYLE §7: dữ liệu là cao độ)."""
import json, os, sys
import numpy as np, soundfile as sf, soxr
LIB = os.environ.get('LIB', os.path.expanduser('~/lemo-opuscar')); sys.path.insert(0, LIB)
from core.audio.sfx import SR, bp, lp, hp, add, compress, limit
from core.audio import sampler as S
D = os.path.dirname(os.path.abspath(__file__)); EP = os.path.dirname(D)
OUT = os.environ.get('OUT', os.path.join(D, 'out')); os.makedirs(OUT, exist_ok=True)
TLJ = json.load(open(os.path.join(D, 'timeline.json'))); K = TLJ['K']; DUR = TLJ['dur']
E = json.load(open(os.path.join(D, 'events.json')))['ev']
VOJ = json.load(open(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.json')))
NS = int(round(DUR * SR)); rng = np.random.default_rng(119); S.seed(2026119)
mus = np.zeros((NS, 2), np.float32); fol = np.zeros((NS, 2), np.float32); room = np.zeros((NS, 2), np.float32); vo = np.zeros((NS, 2), np.float32)
tt = lambda d: np.arange(int(d * SR)) / SR
db = lambda x: 10 ** (x / 20)
dec = lambda d, tau: np.exp(-tt(d) / tau)
def put(buf, x, t, g=1., pan=0.):
    if 0 <= t < DUR: add(buf, np.asarray(x, np.float32), t, g, pan)
END_VO = K['beat8_end']
BEAT = .5; BAR = 2.0
PULL = (K['b4_race'] - .8, K['b4_race'] - .05)          # nhạc rút ngay trước "Đây là race condition" (lời vẫn nói; chỉ nhạc và foley rút)
def quiet(t): return PULL[0] <= t < PULL[1] or t >= END_VO + .05
CH = {'G': (43, 47, 50), 'Em': (40, 43, 47), 'C': (48, 52, 55), 'D': (50, 54, 57)}; PROG = ['G', 'Em', 'C', 'D']
def note(inst, t, m, d, v, pan=0., g=1.):
    if quiet(t): return
    put(mus, S.note(inst, m, d, v), t, g, pan)
def bars(t0, t1, fn):
    t, k = t0, 0
    while t < t1 - .2: fn(t, PROG[k % 4], k); t += BAR; k += 1
def kal(t0, ch, dens):                      # kalimba, thưa: mỗi nốt một nhịp tám
    r, t3, f5 = CH[ch]; pat = [r + 24, f5 + 12, t3 + 24, f5 + 24, r + 24, t3 + 12, f5 + 24, t3 + 24]
    for i, m in enumerate(pat):
        if dens == 0 and i % 2: continue
        note('kalimba', t0 + i * BEAT / 2, m, .4, .5 if i % 2 == 0 else .4, -.25 if i % 2 else .25, .9)
def mar(t0, ch):
    r, t3, f5 = CH[ch]
    for i, m in enumerate([r + 12, f5, t3 + 12, f5]):
        note('marimba', t0 + i * BEAT, m, .5, .45, -.1 if i % 2 else .1, .8)
def bass(t, m, d=.5, v=.6):
    if quiet(t): return
    put(mus, S.note('cellos_pizz', S.name(m), d, v), t, 1., 0.)
def shk(t, v=.3):
    if quiet(t): return
    put(mus, hp(rng.standard_normal(int(.07 * SR)), 6000) * dec(.07, .02) * .5, t, v, .2)
def layer(t0, t1, lv):
    def f(t, ch, k):
        kal(t, ch, 0 if lv == 0 else 1)
        if lv >= 1: mar(t, ch)
        if lv >= 2:
            bass(t, CH[ch][0] - 12, .55, .6); bass(t + BEAT * 2, CH[ch][0] - 12 + 7, .45, .5)
            for i in range(8): shk(t + i * BEAT / 2, .22 if i % 2 else .16)
    bars(t0, t1, f)
layer(0, K['beat2'], 0)
layer(K['beat2'], K['beat3'], 1)
layer(K['beat3'], K['b4_race'] - .75, 2)
# bước ngoặt: một nốt thấp + cello pizz trên "race condition"
note('vibraphone_bowed', K['b4_race'] - .05, 'G3', 2.0, .45, 0, .8); bass(K['b4_race'], 31, 1.2, .7)
layer(K['b4_race'] + 1.0, K['beat5'], 1)
layer(K['beat5'], K['b5_kq2'] - .1, 2)
for j, m in enumerate([67, 71, 74, 79]): note('glockenspiel', K['b5_kq2'] + j * .09, m, .9, .5 - j * .04, .15, .8)   # ra 2: arpeggio G
layer(K['b5_kq2'] + 1.1, K['beat7'], 1)
layer(K['beat7'], K['beat8'], 0)
note('glockenspiel', K['beat8'] - .02, 'G5', 1.5, .4, .1, .7)
for j, m in enumerate([55, 62, 71]): note('harp', K['beat8'] + .05 + j * .06, m, 2.5, .45, -.1 + j * .1, .8)
note('vibraphone', K['beat8'] + .05, 'G4', 3.0, .4, 0, .7); bass(K['beat8'], 31, 2.2, .6)

# ───────── foley từ events.json
_band = {}
def band(n, lo, hi):
    kk = (lo, hi)
    if kk not in _band: _band[kk] = bp(rng.standard_normal(SR * 6), lo, hi, 2).astype(np.float32)
    b = _band[kk]; i = int(rng.integers(0, len(b) - n - 1)); return b[i:i + n]
def ring(fs, taus, amps, d):
    x = np.zeros(int(d * SR)); t = tt(d)
    for f, ta, am in zip(fs, taus, amps): x += np.sin(2 * np.pi * f * t + rng.uniform(0, 6)) * np.exp(-t / ta) * am
    return x
def felt(): d = .09; return lp(rng.standard_normal(int(d * SR)), 1600) * dec(d, .02) * .6      # bước nhảy trên giấy (STYLE §5: một bước mềm)
def poof(): d = .12; return bp(rng.standard_normal(int(d * SR)), 500, 3500) * dec(d, .03) * .45
def clack(): x = np.zeros(int(.25 * SR)); c = bp(rng.standard_normal(int(.006 * SR)), 1200, 6000) * np.linspace(1, 0, int(.006 * SR)) * 1.4; x[:len(c)] += c; x += ring([420, 880], [.05, .03], [.5, .2], .25); return x * .5
PITCH = {0: 'G4', 1: 'A4', 2: 'B4'}
for e in E:
    ty, t = e['type'], e['t']
    if quiet(t) and ty not in ('verdict',): continue
    if ty == 'land':   put(fol, poof(), t, 1, -.2 if e['L'] == 'A' else .2); put(fol, S.note('kalimba', PITCH.get(e['v'], 'C5'), .3, .5), t, .8, -.2 if e['L'] == 'A' else .2)
    elif ty == 'pop':  put(fol, ring([1800 + 300 * e['v']], [.03], [.3], .1), t, .6, 0)
    elif ty == 'hop':  put(fol, felt(), t, 1, -.2 if e['L'] == 'A' else .2)
    elif ty == 'tile': put(fol, S.note('marimba', PITCH.get(e['v'], 'C5'), .5, .55), t, .9, 0)
    elif ty == 'lock': put(fol, clack(), t, 1, 0)
    elif ty == 'verdict': put(fol, S.hit('woodblock', None, .6), t, .8, 0)
    elif ty == 'bad':  d = .7; f = 330 * np.exp(-tt(d) * .9); put(fol, np.sin(2 * np.pi * np.cumsum(f) / SR) * dec(d, .25) * .25, t, 1, 0)
# phòng
rt = lp(rng.standard_normal(NS), 900) * .008 + lp(rng.standard_normal(NS), 180) * .010
room[:, 0] += rt; room[:, 1] += np.roll(rt, 311); room = S.room(room, size=.3, mix=.2)
def silence(buf, a, b, fade=.03):
    i0, i1 = int(a * SR), min(NS, int(b * SR)); f = int(fade * SR); buf[i0:i0 + f] *= np.linspace(1, 0, f)[:, None]; buf[i0 + f:i1] = 0
silence(fol, END_VO + .1, DUR)
# nhạc rút sạch: hạ cả nhạc đang ngân (không chỉ chặn nốt mới) xuống −40 dB trong PULL, vào lại sau 0,25 s
env = np.ones(NS, np.float32); lo = db(-40)
i0, i1 = int(PULL[0] * SR), int(PULL[1] * SR); f0, f1 = int(.08 * SR), int(.25 * SR)
env[i0 + f0:i1] = lo; env[i0:i0 + f0] = np.linspace(1, lo, f0); env[i1:i1 + f1] = np.linspace(lo, 1, f1)
mus = mus * env[:, None]; fol = fol * env[:, None]
# lời đọc
vo_m = np.zeros(NS, np.float32)
for b in VOJ['beats']:
    y, sr = sf.read(os.path.join(EP, 'assets', 'audio', 'vo.vi', f"beat_{b['beat']:02d}.wav")); y = y.astype(np.float32)
    if y.ndim > 1: y = y.mean(1)
    y = soxr.resample(y, sr, SR); i = int(b['start'] * SR); vo_m[i:i + len(y)] += y[:NS - i]
vo_m = hp(vo_m, 70); vo_m = compress(vo_m / (np.abs(vo_m).max() + 1e-9) * .8, thr=.2, ratio=3.0, att=.004, rel=.1)
vo[:, 0] = vo_m; vo[:, 1] = vo_m; vo = vo * .85 + S.room(vo, size=.2, mix=.1) * .15
env = np.convolve(np.abs(vo_m), np.ones(int(.05 * SR)) / int(.05 * SR), 'same'); on = (env > .02).astype(np.float32)
att, rel = int(.06 * SR), int(.35 * SR); dk = np.zeros(NS, np.float32); g = 0.
for j in range(0, NS, 240):
    tg = on[j]; g += (tg - g) * (240 / att if tg > g else 240 / rel); dk[j:j + 240] = g
speech = on > 0
rms = lambda x: float(np.sqrt(np.mean(x ** 2))) if x.size else 1.
vr = rms(vo[speech]); mr_raw = rms(mus[speech]); fr = rms(fol[speech]) if np.any(fol[speech]) else 1.
MUS_DB = float(os.environ.get('MUS_DB', -8.7))     # nhạc ≈ 14 dB dưới lời (RMS trong lúc có lời, đã duck)
mus_g = vr / (mr_raw + 1e-9) * db(MUS_DB)
mus = mus * (1 - (1 - db(-6)) * dk)[:, None] * mus_g
fol_g = vr / (fr + 1e-9) * db(-12)
mix = vo + mus + fol * fol_g + room
mix = np.stack([limit(mix[:, c], .95) for c in range(2)], 1)
sf.write(os.path.join(OUT, 'mix.wav'), mix[:NS].astype(np.float32), SR)
st = os.path.join(OUT, 'stems'); os.makedirs(st, exist_ok=True)
for nme, x in [('vo', vo), ('music', mus), ('foley', fol * fol_g), ('room', room)]: sf.write(os.path.join(st, nme + '.wav'), x[:NS].astype(np.float32), SR)
print('trong lúc có lời: vo %.1f dB, nhạc %.1f dB (%.1f dB dưới lời), foley %.1f dB' % (20 * np.log10(rms(vo[speech])), 20 * np.log10(rms(mus[speech]) + 1e-9), 20 * np.log10(rms(vo[speech]) / (rms(mus[speech]) + 1e-9)), 20 * np.log10(rms((fol * fol_g)[speech]) + 1e-9)), 'peak', float(np.abs(mix).max()))
print('dùng nhạc cụ:', ', '.join(['kalimba', 'marimba', 'vibraphone', 'vibraphone_bowed', 'glockenspiel', 'cellos_pizz', 'harp', 'woodblock']))
