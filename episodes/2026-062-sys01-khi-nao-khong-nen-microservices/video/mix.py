"""mix.py — SYS-01: nhạc (sample VCSL CC0 + tổng hợp) + foley theo events.json + lời đọc Hải Đăng → out/mix.wav
Chạy: "$LIB/.venv/bin/python" video/mix.py   (sau tools/prepare.py và core/render/events.mjs)
Lưới 120 BPM, một hợp âm mỗi ô nhịp (C – Am – F – G), ô nhịp bắt đầu lại ở mỗi cảnh (cảnh dài/ngắn khác 4 phách ⇒ ô nhịp cuối cắt gọn).
Hương vị từng cảnh: hook (trống nhẹ + bass), dẫn (marimba, triangle), vòng 1 funk (bass slap tổng hợp), vòng 2 quiz (marimba/xylophone/woodblock),
vòng 3 mơ (chuông, vibraphone, pad), vòng 4 chuyển lên +2 cung (kèn tổng hợp, đủ trống), vòng thưởng half-time, kết (vibraphone), màn hạ.
HAI KHOẢNG LẶNG THẬT (digital zero, cả nhạc và foley): trước câu chốt B9 và trước câu outro. Âm đầu tiên sau lặng: hợp âm vibraphone C maj9 / nhát thump màn.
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
TL = json.load(open(os.path.join(D, 'timeline.json'))); K = TL['K']; SC = TL['scenes']; DUR = TL['dur']
EV = json.load(open(os.path.join(D, 'events.json')))['ev']
N = int(round(DUR * SR)); BEAT = TL['beat']
rng = np.random.default_rng(62); S.seed(2026062)
mus = np.zeros((N, 2)); fol = np.zeros((N, 2)); amb = np.zeros((N, 2)); vox = np.zeros((N, 2))
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
SIL = [(K['beat8_end'] + .05, K['beat9'] - .02), (K['beat9_end'] + .05, K['beat10'] - .02)]
inSil = lambda t: any(a <= t < b for a, b in SIL)
ids = ['s1', 's2', 's3', 's4', 's5', 's6', 's7', 's8', 's9', 's10']
END = {i: (SC[ids[k + 1]] if k + 1 < len(ids) else DUR) for k, i in enumerate(ids)}


def play(inst, t, m, d, v, pan=0.0, g=1.0):
    if inSil(t): return
    add(mus, S.note(inst, m, d, v), t, g, pan)


def sine(f, d, tau): return np.sin(2 * np.pi * f * t_(d)) * env_exp(d, tau)
def kick(v=1.): d = .3; tt = t_(d); f = 48 + 90 * np.exp(-tt / .03); return np.tanh(1.6 * np.sin(2 * np.pi * np.cumsum(f) / SR) * env_exp(d, .11)) * v
def snare(v=1.): d = .22; return norm(bp(noise(d), 1500, 7000) * env_exp(d, .05) + sine(190, d, .04) * .6) * v
def hat(v=1., o=False): d = .25 if o else .05; return hp(noise(d), 7000) * env_exp(d, .09 if o else .012) * v * .6
def clap(v=1.): d = .16; return norm(bp(noise(d), 1000, 3500) * (env_exp(d, .025) + .6 * np.roll(env_exp(d, .025), int(.012 * SR)))) * v
def bass(m, d, v=1.):
    f = hz(m); x = np.sin(2 * np.pi * f * t_(d)) + .35 * np.sin(4 * np.pi * f * t_(d)) + .18 * np.sin(6 * np.pi * f * t_(d))
    return norm(x * np.minimum(1, t_(d) / .004) * env_exp(d, max(.12, d * .55))) * v
def slap(m, v=1.): d = .18; f = hz(m); return norm(np.sin(2 * np.pi * f * t_(d)) * env_exp(d, .09) + bp(noise(d), 1200, 3000) * env_exp(d, .01) * .5 + np.sin(4 * np.pi * f * t_(d)) * env_exp(d, .05) * .4) * v
def brass(ms, d, v=1.):
    out = np.zeros(int(round(d * SR))); tt = t_(d)
    for m in ms:
        for det in (-.004, 0, .004):
            ph = (hz(m) * (1 + det) * tt) % 1; out += (2 * ph - 1)
    cut = lp(out, 1800, 2) * (np.exp(-tt / .12) * .7 + .3) * np.minimum(1, tt / .012) * env_exp(d, d * .8)
    return norm(cut) * v
def rollsnare(d=.5, v=1.): tt = t_(d); return norm(bp(noise(d), 1500, 7000) * (np.abs(np.sin(np.pi * tt * (14 + 18 * tt / d)))) * tt / d) * v

ROOTS = [48, 45, 41, 43]; TRI = [[0, 4, 7], [0, 3, 7], [0, 4, 7], [0, 4, 7]]
def chord(bar, shift=0): r = ROOTS[bar % 4] + shift; return r, [r + x for x in TRI[bar % 4]]

def sections():
    for k, sid in enumerate(ids):
        t0, t1 = SC[sid], END[sid]; yield k, sid, t0, t1

for k, sid, t0, t1 in sections():
    shift = 2 if sid == 's7' else 0
    nb = int(np.ceil((t1 - t0) / (4 * BEAT)))
    for bar in range(nb):
        tb = t0 + bar * 4 * BEAT; root, tri = chord(bar, shift)
        for j in range(8):                                    # móc đơn
            t = tb + j * BEAT / 2
            if t >= t1 - .03 or inSil(t): continue
            on = j % 2 == 0; beat = j // 2
            if sid in ('s1', 's2', 's3', 's5', 's7', 's9'):
                if on and beat in (0, 2): add(mus, kick(.9 if sid != 's1' else .6), t, .55, 0)
                if on and beat in (1, 3) and (sid != 's1' or t > t0 + 2): add(mus, snare(.7), t, .38, 0); add(mus, clap(.5), t, .25, .1)
                add(mus, hat(.5 + .3 * (not on)), t, .2, .25 if on else -.25)
                if on or sid == 's7': add(mus, bass(root - 12 + (12 if (j == 5 and sid == 's7') else 0), .4, 1), t, .5 if sid != 's9' else .35, 0)
            if sid == 's4':                                    # funk: bass slap lệch, hat móc kép
                if j in (0, 3, 4, 6): add(mus, slap(root - 12 + (7 if j == 6 else 0)), t, .5, 0)
                if j in (0, 4): add(mus, kick(.9), t, .5, 0)
                if j in (2, 6): add(mus, snare(.7), t, .35, 0)
                add(mus, hat(.5), t, .18, .3); add(mus, hat(.35), t + BEAT / 4, .15, -.3)
                if j in (1, 5, 7): play('marimba', t, tri[j % 3] + 24, .15, .4, .3, .35)
            if sid == 's8':                                    # half-time
                if j == 0: add(mus, kick(.9), t, .5, 0); add(mus, bass(root - 12, 1.8), t, .5, 0)
                if j == 4: add(mus, snare(.8), t, .4, 0); add(mus, clap(.5), t, .2, 0)
                if j in (2, 6): add(mus, hat(.4), t, .14, .2)
        # lớp giai điệu theo cảnh
        if sid in ('s1', 's2', 's3'):
            for j in range(8):
                t = tb + j * BEAT / 2
                if (sid != 's1' or t > t0 + 3) and j % 2 == 0 and t < t1 - .05: play('marimba', t, tri[j // 2 % 3] + 12 + (12 if j >= 4 else 0), .3, .45, -.3 + .2 * (j // 2), .5)
        if sid == 's5':
            mot = [72, 74, 76, 79, 76, 74, 72, 67]
            for j in range(8):
                t = tb + j * BEAT / 2
                if t < t1 - .05: play('xylophone' if j % 2 else 'marimba', t, mot[j] + (0 if bar % 2 == 0 else -2), .22, .45, -.3 + .08 * j, .55)
        if sid == 's6':
            for j, m in enumerate(tri): play('vibraphone', tb + j * .02, m + 12, 2.2, .35, -.3 + .3 * j, .45)
            for j in range(4): play('glockenspiel', tb + j * BEAT, [84, 88, 91, 88][j] if bar % 2 == 0 else [86, 89, 93, 89][j], 1.0, .35, .3 - .2 * j, .4)
        if sid == 's7':
            for j in range(4):
                t = tb + j * BEAT
                if t < t1 - .05 and j in (0, 2, 3): add(mus, brass([x + 12 for x in tri], .28), t, .38, 0)
            for j in range(8):
                t = tb + j * BEAT / 2
                if t < t1 - .05: play('xylophone', t, [76, 79, 83, 79, 84, 83, 79, 76][j] + 2, .18, .5, .0 + .1 * (j % 2), .5)
        if sid == 's8':
            for j, m in enumerate(tri): play('vibraphone', tb + j * .03, m + 12, 3.8, .35, -.3 + .3 * j, .45)
            for j in range(4): play('marimba', tb + j * BEAT * 2, tri[j % 3] + 24, .3, .3, .2, .35)
        if sid == 's9':
            for j, m in enumerate(tri): play('vibraphone', tb + j * .02, m + 12, 2.0, .3, -.3 + .3 * j, .4)
# jingle vào thẻ vòng: tiếng trống roll + kèn đi lên, vào sớm 0,5 s (J-cut)
for sid in ['s4', 's5', 's6', 's7', 's8']:
    t0 = SC[sid]
    if inSil(t0): continue
    add(mus, rollsnare(.5, .7), t0 - .5, .45, 0); add(mus, hp(noise(.8), 3500) * env_exp(.8, .25) * .5, t0, .3, 0)
    for j, m in enumerate([60, 64, 67, 72] if sid != 's7' else [62, 66, 69, 74]): add(mus, brass([m + 12], .14, 1), t0 - .5 + j * .125, .35, 0)
    add(mus, brass([60 + 12, 64 + 12, 67 + 12] if sid != 's7' else [62 + 12, 66 + 12, 69 + 12], .5, 1), t0, .38, 0)
# kết: nốt cuối trên màn hạ (C maj, vibraphone) sau khoảng lặng
play('vibraphone', K['beat10'], 60, 3.0, .5, -.2, .6); play('vibraphone', K['beat10'] + .02, 67, 3.0, .45, .2, .5); play('glockenspiel', K['beat10'] + .1, 88, 2.0, .4, 0, .4)
# hợp âm đầu tiên sau lặng B9
for j, m in enumerate([60, 64, 67, 71, 74]): play('vibraphone', K['beat9'] + j * .015, m, 2.6, .55, -.3 + .15 * j, .6)
play('marimba', K['beat9'], 48, .6, .5, 0, .5)

# ─────────── Foley ───────────
def pip(f, v=1.): d = .12; tt = t_(d); return norm(np.sin(2 * np.pi * f * (1 + .25 * np.exp(-tt / .02)) * tt) * env_exp(d, .05)) * v
def buzz(v=1.): d = .3; tt = t_(d); return norm(np.sign(np.sin(2 * np.pi * 110 * tt)) * .6 * env_exp(d, .12) + np.sign(np.sin(2 * np.pi * 117 * tt)) * .4 * env_exp(d, .12)) * v
def land(): d = .3; tt = t_(d); f = 320 * np.exp(-tt / .06) + 90; return norm(np.sin(2 * np.pi * np.cumsum(f) / SR) * env_exp(d, .09)) 
def thump(f=70): d = .3; return norm(sine(f, d, .08) + lp(noise(d), 260) * env_exp(d, .02) * .6)
def ding(f=1047, d=.8): return norm(sine(f, d, d * .3) + sine(2.76 * f, d, d * .08) * .3 + sine(2 * f, d, d * .15) * .3)
def whoosh(d=.35): return norm(bp(noise(d), 500, 5000) * np.sin(np.pi * t_(d) / d) ** 1.5)
def typek(): d = .04; return norm(bp(noise(d), 1500, 5500) * env_exp(d, .008))
def stampf(): d = .35; return norm(sine(95, d, .1) + lp(noise(d), 900) * env_exp(d, .015) * .9)
def slamf(): d = .5; return norm(sine(60, d, .15) + hp(noise(d), 2500) * env_exp(d, .05) * .5 + sine(180, d, .05) * .4)
def wobblef(): d = .6; tt = t_(d); return norm(np.sin(2 * np.pi * np.cumsum(520 + 90 * np.sin(2 * np.pi * 6 * tt)) / SR) * env_exp(d, .25))
def swipe(): d = .25; return whoosh(d) * .8
def clickf(f): d = .08; return norm(sine(f, d, .02) + bp(noise(d), 1500, 4500) * env_exp(d, .006))
for e in EV:
    t, ty, v = e['t'], e['type'], e.get('v', 1.)
    if inSil(t) or inSil(t + .1): continue
    pan = rng.uniform(-.3, .3)
    if ty == 'pip': add(fol, pip(e.get('f', 700)), t, .22 * v, pan)
    elif ty == 'buzz': add(fol, buzz(), t, .22 * v, 0)
    elif ty == 'land': add(fol, land(), t, .5 * v, pan); add(fol, pip(900), t + .05, .1, pan)
    elif ty == 'pop': add(fol, pip(e.get('f', 800)), t, .25, 0)
    elif ty == 'ding': add(fol, ding(e.get('f', 1047)), t, .22 * v, 0)
    elif ty == 'type': add(fol, typek(), t, .3, 0)
    elif ty == 'stamp': add(fol, stampf(), t, .5 * v, 0)
    elif ty == 'slam': add(fol, slamf(), t, .55 * v, 0)
    elif ty == 'wobble': add(fol, wobblef(), t, .22, 0)
    elif ty == 'thump': add(fol, thump(), t, .55 * v, 0)
    elif ty == 'stomp': add(fol, thump(110), t, .3 * v, pan)
    elif ty == 'click': add(fol, clickf(e.get('f', 800)), t, .3, pan)
    elif ty == 'swipe': add(fol, swipe(), t, .3, 0)
    elif ty == 'whoosh': add(fol, whoosh(), t, .3, 0)
    elif ty == 'curtain': add(fol, whoosh(.6) * 1.0, t - .6, .3, 0)
    elif ty == 'cut': add(fol, hp(noise(.15), 5000) * env_exp(.15, .03), t, .35, 0)
# tiếng khán giả rất nhỏ ở vòng đầu và dẫn: vỗ tay nền
# nền: quạt nhẹ; = 0 ở hai khoảng lặng
room = lp(brown(DUR), 220)[:N] * .008 + lp(noise(DUR), 900)[:N] * .0015
amb[:, 0] = room; amb[:, 1] = np.roll(room, 37)
for a, b in SIL:
    for buf in (mus, fol, amb): buf[int(a * SR):int(b * SR)] = 0

# ─────────── Lời đọc ───────────
v, vsr = sf.read(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.vi.wav'), dtype='float32')
if v.ndim > 1: v = v.mean(1)
if vsr != SR: v = resample_poly(v, SR, vsr).astype('float32')
v = compress(v, .2, 3.0); v = norm(v, .9)
vox[:len(v), 0] = v[:N]; vox[:len(v), 1] = v[:N]
envv = uniform_filter1d(np.abs(vox[:, 0]), int(.12 * SR)); envv = np.clip(envv / (envv.max() * .15 + 1e-9), 0, 1); envv = uniform_filter1d(envv, int(.25 * SR))
dep = np.full(N, 10.0); i7a, i7b = int(SC['s7'] * SR), int(SC['s8'] * SR); dep[i7a:i7b] = 16.0; dep = uniform_filter1d(dep, int(.3 * SR))   # S7: nhạc ≥ 12 dB dưới lời
dm = 10 ** (-dep * envv / 20); df = 10 ** (-10 * envv / 20)
rms = lambda x: np.sqrt(np.mean(x[np.abs(x) > 1e-4] ** 2)) if np.any(np.abs(x) > 1e-4) else 1
mus *= (rms(vox[:, 0]) * 10 ** (-13 / 20)) / rms(mus[:, 0])
mus[int(SC['s7'] * SR):int(SC['s8'] * SR)] *= 10 ** (-3 / 20)
mix = vox + mus * dm[:, None] + fol * df[:, None] * .9 + amb
mix[:, 0] = limit(mix[:, 0], .95); mix[:, 1] = limit(mix[:, 1], .95)
sf.write(os.path.join(OUT, 'mix.wav'), mix.astype('float32'), SR)
for nm, b in [('music', mus), ('foley', fol), ('voice', vox)]: sf.write(os.path.join(OUT, f'stem_{nm}.wav'), b.astype('float32'), SR)
for a, b in SIL:
    z = mix[int((a + .02) * SR):int((b - .02) * SR)]; print(f'im lặng {a:.2f}–{b:.2f}s max {np.abs(z).max() if len(z) else 0:.2e}')
print(f'mix.wav {DUR}s')
