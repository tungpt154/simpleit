"""mix.py — ALG-10 (sketchnote): nhạc gỗ-gảy (kalimba, marimba, pizzicato, glockenspiel, vibraphone; sample CC0 của thư viện) + foley nét bút theo events.json + lời đọc Hải Đăng → out/mix.wav
Chạy: "$LIB/.venv/bin/python" video/mix.py   (sau tools/prepare.py và core/render/events.mjs)
Nhạc: 112 BPM, Rê trưởng; hợp âm đổi theo khối (D · Bm · G · D · Bm→G · Em–A · D–G · D–G–A–D); bước ngoặt "nhưng truyền thẳng float 0.1" sau một khoảng LẶNG THẬT, rồi vibraphone kéo dây.
Ba lặng thật (nhạc + foley = 0): K.sil1–3 — là các chỗ lời đọc nghỉ (silencedetect −40 dB)."""
import json, os, sys
import numpy as np, soundfile as sf, soxr
LIB = os.environ.get('LIB', os.path.expanduser('~/lemo-opuscar')); sys.path.insert(0, LIB)
from core.audio import sampler as S
from core.audio.sfx import SR, bp, lp, hp, add, compress, limit, click, whoosh
D = os.path.dirname(os.path.abspath(__file__)); EP = os.path.dirname(D)
OUT = os.environ.get('OUT', os.path.join(D, 'out')); os.makedirs(OUT, exist_ok=True)
TL = json.load(open(os.path.join(D, 'timeline.json'))); K = TL['K']; DUR = float(TL['dur']); N = int(DUR * SR)
EV = [e for e in json.load(open(os.path.join(D, 'events.json')))['ev'] if e['t'] >= 0];   # hook viết sẵn trước t=0: bỏ nét âm thời gian
EVALL = EV; CUE = {e['name']: e['t'] for e in EV if e['type'] == 'cue'}
SIL = [tuple(x) for x in TL['sil']]
rng = np.random.default_rng(77); tt = np.arange(N) / SR
rms = lambda x: float(np.sqrt(np.mean(np.square(x)) + 1e-12)); db = lambda x: 20 * np.log10(x + 1e-12)
smooth = lambda x, sec: np.convolve(x, np.ones(max(1, int(sec * SR))) / max(1, int(sec * SR)), 'same')

# ---------- lời đọc ----------
v, vsr = sf.read(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.vi.wav'), dtype='float32')
if v.ndim > 1: v = v.mean(1)
if vsr != SR: v = soxr.resample(v, vsr, SR)
vo = np.zeros(N); vo[:min(N, len(v))] = v[:N]; vo = hp(vo, 90); vo = compress(vo / (np.abs(vo).max() + 1e-9) * 0.9, thr=0.22, ratio=3.0, att=0.003, rel=0.12)
env = smooth(np.abs(vo), 0.08); vmask = (env > 0.02).astype(float); vmask = smooth(np.maximum(vmask, np.roll(vmask, int(0.12 * SR))), 0.15); vmask = np.clip(vmask * 1.3, 0, 1)

# ---------- foley nét bút ----------
def activity(kind):
    a = np.zeros(N); pw = np.zeros(N)
    for e in EV:
        if e['type'] != kind: continue
        i0 = int(e['t'] * SR); i1 = min(N, int((e['t'] + max(e['d'], 0.03)) * SR))
        if i1 <= i0: continue
        n = i1 - i0; env_ = np.ones(n); r = min(n // 3, int(0.012 * SR))
        if r > 0: env_[:r] = np.linspace(0, 1, r); env_[-r:] = np.linspace(1, 0, r)
        a[i0:i1] += env_; pw[i0:i1] += env_ * e.get('pan', 0)
    pan = np.where(a > 1e-6, pw / np.maximum(a, 1e-6), 0); return smooth(1 - np.exp(-a * 0.9), 0.02), smooth(pan, 0.02)
def scratch_noise(lo, hi, grain_hz, depth, seed):
    r = np.random.default_rng(seed); x = bp(r.standard_normal(N), lo, hi, 2); g = lp(np.abs(r.standard_normal(N)), grain_hz, 1); g = g / (np.percentile(g, 95) + 1e-9); return x * ((1 - depth) + depth * g)
def wobble(rate, seed):
    r = np.random.default_rng(seed); ph = np.cumsum(rate * (1 + 0.35 * lp(r.standard_normal(N), 3, 1) * 8) / SR) * 2 * np.pi; return 0.55 + 0.45 * np.abs(np.sin(ph))
def pan_st(x, pan): th = (pan + 1) * np.pi / 4; return np.stack([x * np.cos(th), x * np.sin(th)], 1)
foley = np.zeros((N, 2))
for kind, (lo, hi, gh, dep, rate, pw, g, sd) in {'pen': (2400, 6500, 900, 0.85, 6, 1.0, 0.14, 1), 'write': (2000, 6000, 700, 0.9, 11, 1.5, 0.17, 3), 'marker': (700, 3200, 300, 0.6, 14, 2.0, 0.14, 5)}.items():
    lv, pn = activity(kind); foley += pan_st(scratch_noise(lo, hi, gh, dep, sd) * wobble(rate, sd + 1) ** pw * lv, pn * 0.6) * g
for e in EV:
    if e['type'] in ('pen', 'write') and e['d'] >= 0.12: add(foley, hp(click(pitch=0.55 + rng.random() * 0.2, v=1.0), 1500) * 0.04, e['t'], 1.0, e.get('pan', 0) * 0.6)
foley *= (1 - 0.5 * vmask)[:, None]
room = lp(rng.standard_normal(N), 500, 2) * 0.004; foley += np.stack([room, np.roll(room, 997)], 1)
for t, d, g_, lpf in [(CUE['whip1'], 0.85, 0.08, 3000), (CUE['whip2'], 0.8, 0.08, 3000), (CUE['whip3'], 0.8, 0.08, 3000), (K['beat3'] - 0.4, 0.7, 0.05, 2500), (K['beat4'] - 0.35, 0.7, 0.05, 2500), (K['beat6'] - 0.4, 0.7, 0.05, 2500), (K['beat8'] - 0.5, 0.7, 0.05, 2500),
                      (K['beat9'] - 0.45, 0.7, 0.05, 2500), (CUE['b10'] - 0.4, 0.9, 0.06, 2500), (CUE['ride'] - 0.1, 0.9, 0.04, 2200), (CUE['dive'], 1.1, 0.05, 2000)]:
    add(foley, lp(whoosh(d, 1.0), lpf) * g_, t, 1.0, 0.0)
# ✓ và ✗ (nét bút ngắn) — tiếng "chạm bút" nhẹ
for t in (38.4, 39.2): add(foley, hp(click(pitch=0.8, v=1.0), 1200) * 0.06, t, 1.0, 0.0)

# ---------- nhạc ----------
BT = 60 / 112; ev = []
def note(t, inst, p, d, vel, pan, gain): ev.append((t, inst, p, d, vel, pan, gain))
CH = {'D': (38, [62, 66, 69, 74, 76]), 'Bm': (35, [59, 62, 66, 71, 74]), 'G': (43, [59, 62, 67, 71, 74]), 'Em': (40, [59, 64, 67, 71, 76]), 'A': (45, [61, 64, 69, 73, 76]), 'Asus': (45, [62, 64, 69, 74, 76])}
def bars(a, b, chord, tex='kalimba', step=BT, vel=0.3, pat=(0, 2, 1, 3, 2, 4), bass=True):
    r, arp = CH[chord]; t = a; k = 0
    while t < b - 0.05:
        note(t, tex, arp[pat[k % len(pat)]], 0.5, vel + 0.04 * (k % 2 == 0), 0.2 * ((k % 3) - 1), 0.5)
        if bass and k % 4 == 0: note(t, 'cellos_pizz', r if r < 52 else r - 12, 0.7, 0.4, -0.1, 0.8)
        t += step; k += 1
note(0.1, 'glockenspiel', 88, 1.2, 0.4, 0.2, 0.5)
bars(0.7, K['beat2'], 'D', 'kalimba', BT * 2, 0.28)                                    # B1: thưa
bars(K['beat2'], K['beat3'] - 0.2, 'Bm', 'kalimba', BT, 0.3)                           # B2
bars(K['beat3'] - 0.2, K['beat4'] - 0.1, 'Asus', 'marimba', BT / 2, 0.3, bass=True)    # B3: căng, nhanh dần
bars(K['beat4'] - 0.1, K['b4_cong'] - 0.1, 'D', 'marimba', BT, 0.32); bars(K['b4_cong'] - 0.1, K['beat5'] - 0.1, 'G', 'marimba', BT, 0.32)   # B4: ấm
for q, tq in enumerate([K['b4_19'] + 0.05, K['b4_1999'] + 0.1]): note(tq, 'glockenspiel', 86 + 3 * q, 0.9, 0.34, 0.2, 0.45)
bars(K['beat5'] - 0.1, K['sil1_a'] - 0.05, 'Bm', 'marimba', BT, 0.3)                    # B5 trước lặng
# lặng 1 (37,10–37,38) → vibraphone kéo dây: "nhưng truyền thẳng float 0.1"
for j, p in enumerate([54, 62, 66, 69]): ev.append(dict(t=K['sil1_b'] + 0.02 + 0.08 * j, inst='vibraphone_bowed', pitch=p, dur=K['beat6'] - K['sil1_b'] - 0.6, vel=0.4, pan=-0.3 + 0.2 * j, gain=0.5, attack=0.5))
bars(K['beat6'], K['sil2_a'] - 0.05, 'G', 'kalimba', BT, 0.28, bass=False)             # B6
note(K['sil2_b'] + 0.02, 'marimba', 52, 1.0, 0.45, 0.0, 0.7)                             # sau lặng 2: nốt trầm
bars(K['beat7'], K['sil3_a'] - 0.05, 'Em', 'marimba', BT, 0.3)                          # B7
note(K['sil3_b'] + 0.02, 'marimba', 52, 1.0, 0.4, 0.0, 0.6)
bars(K['sil3_b'] + 0.1, K['b7_lech'] + 1.5, 'A', 'marimba', BT, 0.3)
bars(K['beat8'], K['b8_vnd'], 'D', 'kalimba', BT, 0.3); bars(K['b8_vnd'], K['beat9'], 'G', 'kalimba', BT, 0.3)                              # B8
for tq in (K['b8_usd'], K['b8_vnd'], K['b8_kwd']): note(tq, 'glockenspiel', 91, 0.8, 0.3, 0.3, 0.4)
bars(K['beat9'], K['b9_hoac'], 'G', 'marimba', BT, 0.3); bars(K['b9_hoac'], K['b9_coi'], 'A', 'marimba', BT, 0.32); bars(K['b9_coi'], K['beat10'], 'D', 'marimba', BT / 2, 0.34)   # B9: tới chốt
DONE = K['beat10'] + 0.05
for i, p in enumerate([50, 57, 62, 66, 69, 74]): ev.append((DONE + i * 0.035, 'harp', p, 2.5, 0.6, -0.3 + 0.12 * i, 0.9))
ev += [(DONE, 'vibraphone', 62, 3.0, 0.5, 0.0, 0.6), (DONE, 'vibraphone', 66, 3.0, 0.45, 0.1, 0.5), (DONE + 0.02, 'glockenspiel', 93, 2.5, 0.5, 0.2, 0.55), (DONE, 'cellos_pizz', 38, 1.5, 0.6, 0.0, 0.85)]
S.seed(77); music = S.render(ev, dur=DUR + 3, master=False)[:N]; music = S.room(music, size=0.4, mix=0.2)
music = music - 0.37 * np.stack([bp(music[:, 0], 300, 4000), bp(music[:, 1], 300, 4000)], 1); music *= (1 - 0.45 * vmask)[:, None]
fade = np.clip((DUR - tt) / 1.0, 0, 1); music *= fade[:, None]
# ---------- lặng thật ----------
def zero(a, b):
    i0, i1 = int(a * SR), int(b * SR)
    for x in (music, foley): x[i0:i1] = 0
for a, b in SIL:
    zero(a, b); r = int(0.03 * SR); i0, i1 = int(a * SR), int(b * SR)
    for x in (music, foley): x[i0 - r:i0] *= np.linspace(1, 0, r)[:, None]
# ---------- cân bằng: lời hơn nhạc ≈ 10 dB (RMS) ----------
spk = vmask > 0.5; m_rms = rms(music[spk].mean(1)); v_rms = rms(vo[spk]); vg = (m_rms * 10 ** (10 / 20)) / v_rms
mix = foley + music + np.stack([vo * vg, vo * vg], 1)
print(f'lời hơn nhạc (RMS khi đọc): {db(rms(vo[spk]) * vg) - db(rms(music[spk].mean(1))):.1f} dB; hơn bút: {db(rms(vo[spk]) * vg) - db(rms(foley[spk].mean(1))):.1f} dB')
mix = np.stack([limit(compress(mix[:, c], thr=0.35, ratio=2.0)) for c in (0, 1)], 1); mix *= np.clip((DUR - tt) / 0.25, 0, 1)[:, None]
sf.write(os.path.join(OUT, 'mix.wav'), mix.astype(np.float32), SR)
for i, (a, b) in enumerate(SIL, 1): print(f'lặng {i}: {a:.2f}–{b:.2f}s, nhạc/foley max', f'{max(np.abs(music[int(a*SR):int(b*SR)]).max(), np.abs(foley[int(a*SR):int(b*SR)]).max()):.1e}')
used = ['cellos_pizz', 'marimba', 'kalimba', 'glockenspiel', 'harp', 'vibraphone', 'vibraphone_bowed']; cr = S.credits(used); open(os.path.join(OUT, 'instruments.txt'), 'w').write('\n'.join(cr) if isinstance(cr, list) else str(cr))
print('mix', mix.shape, 'peak', round(float(np.abs(mix).max()), 3))
