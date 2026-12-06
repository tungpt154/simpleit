"""mix.py — ALG-08 (hologram-hud): nhạc synth (saw/square arp + ping-pong delay, bass 8th, hat, pad lệch tần), foley HUD theo events.json, hum bệ chiếu, lời đọc Hải Đăng → out/mix.wav
Chạy: "$LIB/.venv/bin/python" video/mix.py   (sau tools/prepare.py và core/render/events.mjs)
120 BPM, 4/4, D thứ (Dm → Bb → F → C, mỗi hợp âm một ô nhịp 2 s). Hai lặng thật (nhạc + foley + hum = 0): K.sil1_a–b (17,92–18,22, trước "Nhưng") và K.sil2_a–b (57,56–57,84, trước ý kiến).
Cú thả (drop) ở K.slam: glide 808 + hợp âm saw rộng. Nhịp 9 (ý kiến): chỉ một nốt D giữ dài dưới giọng. Tất cả tổng hợp bằng code (không sample ngoài)."""
import json, os, sys
import numpy as np, soundfile as sf
from scipy.signal import resample_poly, butter, sosfilt
from scipy.ndimage import uniform_filter1d
LIB = os.environ.get('LIB', os.path.expanduser('~/lemo-opuscar')); sys.path.insert(0, LIB)
from core.audio.sfx import SR, t_, env_exp, bp, lp, hp, noise, norm, brown, add, compress, limit, whoosh, ding, pop, clack, thump, click, ignite
D = os.path.dirname(os.path.abspath(__file__)); EP = os.path.dirname(D)
OUT = os.environ.get('OUT', os.path.join(D, 'out')); os.makedirs(OUT, exist_ok=True)
TL = json.load(open(os.path.join(D, 'timeline.json'))); K = TL['K']; DUR = TL['dur']
EV = json.load(open(os.path.join(D, 'events.json')))['ev']
N = int(round(DUR * SR)); BEAT = .5; BAR = 2.0; S16 = .125
mus = np.zeros((N, 2)); fol = np.zeros((N, 2)); amb = np.zeros((N, 2)); vox = np.zeros((N, 2))
SIL = [(K['sil1_a'], K['sil1_b']), (K['sil2_a'], K['sil2_b'])]
mf = lambda m: 440 * 2 ** ((m - 69) / 12)
def saw(f, d, det=0.0):
    t = t_(d); out = np.zeros_like(t)
    for dt in ([0] if not det else [-det, 0, det]): ph = (t * f * (1 + dt)) % 1; out += 2 * ph - 1
    return out / (1 if not det else 3)
def sq(f, d, pw=.5): return np.where(((t_(d) * f) % 1) < pw, 1., -1.)
def lpf(x, f, o=2): return lp(x, f, o)
def note(kind, m, d, v=.5, cut=2400):
    f = mf(m); dd = d + .05; e = np.minimum(1, t_(dd) / .004) * np.exp(-t_(dd) / max(.06, d * .55)) if kind != 'pad' else np.minimum(1, t_(dd) / .35) * np.minimum(1, (dd - t_(dd)) / .6)
    x = {'arp': saw(f, dd), 'pulse': sq(f, dd, .3), 'bass': lpf(saw(f, dd) * .7 + np.sin(2 * np.pi * f * t_(dd)) * .8, 520), 'pad': saw(f, dd, .004)}[kind]
    return lpf(x, cut) * e * v
def play(kind, t, m, d, v=.5, pan=0., cut=2400, delay=False):
    if not (0 <= t < DUR): return
    s = note(kind, m, d, v, cut); add(mus, s, t, 1, pan)
    if delay:   # ping-pong delay, 3/16 + 3/16; dip 1–4 kHz for the voice (lowpass on the repeats)
        for k, g_ in ((1, .38), (2, .22), (3, .12)): add(mus, lpf(s, 1300) * g_, t + k * 3 * S16, 1, pan + (.7 if k % 2 else -.7))
def zero(a, b, bufs=(mus, fol, amb)):
    for x in bufs: x[int(a * SR):int(b * SR)] = 0
CH = [(38, [62, 65, 69, 74]), (34, [58, 62, 65, 70]), (41, [57, 60, 65, 69]), (36, [60, 64, 67, 72])]   # (bass, arp) Dm | Bb | F | C
def arp(a, b, step, v, pat=(0, 1, 2, 3, 2, 1), kind='arp', cut=2400, off=0):
    t = a; i = 0
    while t < b - .01:
        bar = int(t / BAR) % 4; play(kind, t, CH[bar][1][pat[i % len(pat)]] + off, step * .9, v, .1 * ((i % 3) - 1), cut, delay=True); t += step; i += 1
def bass(a, b, step, v=.5):
    t = a
    while t < b - .01: play('bass', t, CH[int(t / BAR) % 4][0], step * .9, v, 0); t += step
def hat(a, b, step, v=.05):
    t = a
    while t < b - .01: h = hp(noise(.05), 6500) * env_exp(.05, .008) * v; add(mus, h, t, 1, .0); t += step
def pad(a, b, v=.18):
    t = a
    while t < b - .05:
        bar = int(t / BAR) % 4; d = min(BAR, b - t)
        for m in CH[bar][1][:3]: play('pad', t, m - 12, d, v, 0, 1800)
        t += BAR
# ───────── Nhạc ─────────
S = lambda k: K[k]
play('pad', 0.0, 38, 6.6, .22, 0, 1100)                                           # S1: nốt dài D2 lọc thấp
arp(.5, S('beat2') - .1, BAR / 2, .26, (0, 2, 1, 3), cut=1800)                    # S1: arp thưa (nốt tư)
arp(S('beat2'), 17.85, BEAT, .24, cut=2000); bass(S('beat2'), 17.85, BAR / 2, .42)   # S2–S3: nửa nhịp (reading time)
play('bass', 18.24, 26, 1.2, .35, 0)                                              # sau lặng: một nốt thấp
# DROP ở K.slam: glide 808 + hợp âm saw rộng
d = 1.6; tt = t_(d); fr = 160 * np.exp(-tt / .35) + 38; ph = 2 * np.pi * np.cumsum(fr) / SR; g808 = np.sin(ph) * np.exp(-tt / .9) * 1.0; add(mus, g808 * .85, S('slam'), 1, 0)
for m, p_ in zip([50, 57, 62, 65, 69, 74], [-.6, -.35, -.1, .1, .35, .6]): play('pad', S('slam'), m, 2.2, .22, p_, 3200)
arp(S('slam') + .25, S('beat5') - .05, S16 * 2, .26, (0, 2, 1, 3, 2, 1), cut=2600); bass(S('slam') + .25, S('beat5') - .05, S16 * 2, .45); hat(S('lim_in'), S('beat5') - .05, S16 * 2, .05)   # S4: 1/8 + hat
arp(S('beat5'), S('beat7') - .1, S16 * 2, .2, (0, 1, 2, 1), cut=2200); bass(S('beat5'), S('beat7') - .1, BEAT, .38); hat(S('beat5'), S('beat7') - .1, BEAT, .04)   # S5–S6 mỏng
pad(S('beat7') - .1, S('beat8') - .1, .16); arp(S('beat7'), S('beat8') - .1, S16 * 2, .22, (0, 2, 3, 2), cut=2600); bass(S('beat7'), S('beat8') - .1, S16 * 2, .42); hat(S('beat7'), S('beat8') - .1, S16 * 2, .05)
play('pad', S('lock7') - .02, 74, 1.8, .2, 0, 3200)                                  # ra kết quả: ánh sáng
arp(S('beat8'), S('sil2_a') - .02, BEAT, .18, (0, 3, 2, 1), cut=1800); bass(S('beat8'), S('sil2_a') - .02, BAR / 2, .34)   # S8 thưa
play('pad', S('sil2_b') + .02, 38, 6.4, .3, 0, 700)                               # S9: MỘT nốt D giữ dài
play('pad', S('sil2_b') + .02, 50, 6.4, .12, 0, 700)
arp(S('ten_in') + .1, S('down0'), S16 * 2, .24, (0, 1, 2, 3, 2, 1), cut=2400); bass(S('ten_in') + .1, S('down0'), S16 * 2, .42); hat(S('ten_in') + .1, S('down0'), S16 * 2, .045)
play('pad', S('down0'), 50, 2.5, .22, 0, 1200); play('pad', S('out0'), 38, 3.8, .24, 0, 900)   # tan còn một nốt D
mus[int((S('down0') + .1) * SR):int(S('out0') * SR)] *= np.linspace(1, .35, int(S('out0') * SR) - int((S('down0') + .1) * SR))[:, None]
for a, b in SIL: zero(a, b, (mus,))
# ───────── Foley HUD ─────────
rng = np.random.default_rng(75)
def nz(d): return rng.standard_normal(int(round(d * SR)))
def beep(m, d=.06, v=.5): tt = t_(d); return np.sin(2 * np.pi * mf(m) * tt) * np.exp(-tt / .03) * np.minimum(1, tt / .002) * v
def servo(f0, f1, d, v=.4): tt = t_(d); f = np.linspace(f0, f1, len(tt)); x = lpf(2 * ((np.cumsum(f) / SR) % 1) - 1, 1800); return x * np.sin(np.pi * tt / d) * v
def rtick(v=.4, f=3200): d = .02; tt = t_(d); return hp(nz(d), 2500) * np.exp(-tt / .004) * v
PENT = [62, 65, 69, 72, 74, 77, 81]
for e in EV:
    ty, t0 = e['type'], e['t']
    if ty == 'lock':
        big = e.get('big', 0); add(fol, thump(.7 + .3 * big, 62) * .9, t0, .3, 0); add(fol, clack(1.2, .5), t0, .22, 0); add(fol, beep(74, .06, .55), t0 + .02, .24, -.1); add(fol, beep(81 if big else 77, .07, .55), t0 + .09, .24, .1)
    elif ty == 'spawn': add(fol, servo(180, 520, .09, .5), t0, .22 if not e.get('soft') else .1, 0); add(fol, beep(PENT[e['i'] % 7], .07, .5), t0 + .05, .22 if not e.get('soft') else .08, .2 * (e['i'] % 3 - 1))
    elif ty == 'wait': add(fol, beep(57 + 2 * e['i'], .09, .4), t0, .2, 0); add(fol, rtick(.4), t0, .2, 0)
    elif ty == 'ret': add(fol, beep(62 + 3 * e['i'] + (2 if e['i'] > 1 else 0), .08, .55), t0, .26, 0); add(fol, rtick(.6), t0, .24, 0)
    elif ty in ('tick', 'tick2'): add(fol, rtick(.5, 3800 + (200 * e.get('i', 0))), t0, .16 if ty == 'tick2' else .22, 0)
    elif ty == 'slam':
        s = .45 if e.get('soft') else 1.0; add(fol, thump(s, 48) * 1.0, t0, .5, 0); add(fol, lp(nz(.6), 400) * env_exp(.6, .18) * s * .6, t0, .35, 0); add(fol, hp(nz(.12), 3000) * env_exp(.12, .02) * .4 * s, t0, .3, 0)
    elif ty == 'blipk': add(fol, beep(PENT[e['i'] % 7] + 12, .07, .4), t0, .16, 0)
    elif ty == 'roll':
        n = int(e['d'] * 24)
        for j in range(n): add(fol, rtick(.45, 3000), t0 + j / 24, .12, ((j % 2) - .5) * .3)
    elif ty == 'rise': d = max(.4, e['d']); tt = t_(d); add(fol, bp(nz(d), 500, 5000) * (tt / d) ** 2 * .6, t0, .22, 0); add(fol, servo(120, 900, d, .3), t0, .12, 0)
    elif ty == 'glitch': x = hp(nz(.13), 800) * np.where((t_(.13) * 40 % 1) < .6, 1, 0); add(fol, x * .9, t0, .3, 0); add(fol, sq(55, .13) * .5, t0, .25, 0)
    elif ty == 'err': add(fol, servo(300, 120, .25, .6), t0, .25, 0); add(fol, beep(63, .12, .5), t0 + .02, .2, 0); add(fol, thump(.6, 90), t0, .22, 0)
    elif ty == 'whoosh': add(fol, whoosh(.5, .5), t0, .3, 0)
    elif ty == 'sweep': add(fol, whoosh(.45, .35), t0, .2, 0)
    elif ty == 'scan': tt = t_(.6); f = np.linspace(300, 1500, len(tt)); add(fol, np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * tt / .6) * .25, t0, .2, 0)
    elif ty == 'ok': add(fol, beep(69, .12, .5), t0, .22, -.1); add(fol, beep(74, .16, .5), t0 + .1, .22, .1)
    elif ty == 'ignite': add(fol, ignite(.8), t0, .35, 0); add(fol, beep(86, .3, .4), t0 + .05, .22, 0)
    elif ty == 'tink': tt = t_(.4); add(fol, (np.sin(2 * np.pi * 2300 * tt) + .5 * np.sin(2 * np.pi * 3450 * tt)) * np.exp(-tt / .08) * .4, t0, .25, 0)
    elif ty == 'down': add(fol, servo(700, 90, .9, .5), t0, .22, 0)
# hum bệ chiếu 40/80/120 Hz + nền phòng; nhỏ dần khi power-down, còn lại ở outro
tt = np.arange(N) / SR; hum = (np.sin(2 * np.pi * 40 * tt) * .5 + np.sin(2 * np.pi * 80 * tt) * .3 + np.sin(2 * np.pi * 120 * tt) * .15) * .012
hum *= np.where(tt > S('down0'), np.clip(1 - (tt - S('down0')) / 3.5, .25, 1), 1); room = lp(brown(DUR), 260)[:N]; room = room / (np.abs(room).max() + 1e-9) * .006
amb[:, 0] = hum + room; amb[:, 1] = hum + np.roll(room, 41)
for a, b in SIL: zero(a, b)
# ───────── Lời đọc + mix ─────────
v, vsr = sf.read(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.vi.wav'), dtype='float32')
if v.ndim > 1: v = v.mean(1)
if vsr != SR: v = resample_poly(v, SR, vsr).astype('float32')
v = compress(v, .2, 3.0); v = norm(v, .9); vox[:len(v), 0] = v[:N]; vox[:len(v), 1] = v[:N]
for a, b in SIL: vox[int(a * SR):int(b * SR)] = 0   # lặng thật: cả đệm của TTS
envv = uniform_filter1d(np.abs(vox[:, 0]), int(.12 * SR)); envv = np.clip(envv / (envv.max() * .15 + 1e-9), 0, 1); envv = uniform_filter1d(envv, int(.30 * SR))   # giữ mức duck qua khoảng hở giữa từ
dm = 10 ** (-10 * envv / 20); df = 10 ** (-6 * envv / 20)
rms = lambda x: np.sqrt(np.mean(x[np.abs(x) > 1e-4] ** 2)) if np.any(np.abs(x) > 1e-4) else 1
mus *= (rms(vox[:, 0]) * 10 ** (-14 / 20)) / rms(mus[:, 0])
mix = vox + mus * dm[:, None] + fol * df[:, None] * .9 + amb
mix[:, 0] = limit(mix[:, 0], .95); mix[:, 1] = limit(mix[:, 1], .95)
for a, b in SIL: mix[int(a * SR):int(b * SR)] = vox[int(a * SR):int(b * SR)]
sf.write(os.path.join(OUT, 'mix.wav'), mix.astype('float32'), SR)
for nm, b in [('music', mus), ('foley', fol), ('voice', vox)]: sf.write(os.path.join(OUT, f'stem_{nm}.wav'), b.astype('float32'), SR)
for i, (a, b) in enumerate(SIL, 1):
    z = np.concatenate([mus[int(a * SR):int(b * SR)], fol[int(a * SR):int(b * SR)], amb[int(a * SR):int(b * SR)]])
    print(f'lặng {i}: {a:.2f}–{b:.2f}s, nhạc/foley/nền max {np.abs(z).max():.2e}; lời đọc trong khoảng này max {np.abs(vox[int(a*SR):int(b*SR)]).max():.2e}')
print(f'mix.wav {DUR}s')
