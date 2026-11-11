"""ds57 audio: the real VO (vo.vi.wav, timing untouched) + original đàn tranh score (VCSL CC0) + procedural market murmur / wood / paper foley + one mõ cue at the flip to the reverse (beat 8 only), rain, wooden clicks, cloth, drum roll (beat 14).
No external recordings besides the CC0 sample libraries named in CREDITS / assets/LICENSES.md."""
from pathlib import Path
import json, sys, os
import numpy as np
import soundfile as sf
LIB = Path(os.environ.get('LIB', '/Users/tungpt/lemo-opuscar'))
sys.path.insert(0, str(LIB))
from core.audio import sampler as S
from core.audio.sfx import add, SR
HERE = Path(__file__).resolve().parent
EP = HERE.parent
OUT = Path(os.environ.get('OUT', HERE / 'out')); OUT.mkdir(parents=True, exist_ok=True)
data = json.loads((HERE / 'content.json').read_text())
B = {b['beat']: b for b in data['beats']}
voice, sr = sf.read(EP / 'assets/audio/vo.vi/vo.vi.wav')
assert sr == SR, (sr, SR)
if voice.ndim > 1: voice = voice.mean(1)
n = int(np.ceil(data['total'] * SR))
mix = np.zeros((n, 2), np.float32)
music = np.zeros_like(mix)
S.seed(57)
rng = np.random.default_rng(57)
CH = json.loads((HERE / 'chunks.json').read_text())
def at(beat, seg, off=0.0): return B[beat]['start'] + CH[str(beat)][seg] + off
notes = ['D4', 'F4', 'A4', 'C5', 'G4', 'A4', 'D5', 'C5']
for i, t in enumerate(np.arange(.6, B[14]['start'] - .3, 1.95)):
    add(music, S.note('dan_tranh', notes[i % len(notes)], .9, vel=.36), float(t), gain=.05, pan=(-.18 if i % 2 else .18))
engineering_start = B[8]['start']
for i, t in enumerate(np.arange(engineering_start + .3, B[12]['end'] - 1, 3.9)):
    add(music, S.note('flute', ['D4', 'A4', 'F4', 'C5'][i % 4], 1.6, vel=.3), float(t), gain=.035, pan=.1)
add(music, S.hit('gong2', 'small', .5), engineering_start - .02, gain=.06)
add(music, S.hit('frame_drum', vel=.45), engineering_start + .02, gain=.05)
for idx in [13]:
    t = B[idx]['start']; a_ = max(0, int((t - .5) * SR)); z = min(n, int((t + .22) * SR)); music[a_:z] = 0
env = np.ones(n, np.float32) * .58
for b in data['beats']:
    a_ = int(b['start'] * SR); z = min(n, int((b['start'] + b['duration']) * SR)); env[a_:z] = .32
mix += music * env[:, None]
wind = np.convolve(rng.normal(0, 1, n), np.ones(160) / 160, 'same').astype(np.float32) * .0015
for idx in [13]:
    t = B[idx]['start']; wind[max(0, int((t - .5) * SR)):min(n, int((t + .22) * SR))] = 0
wind[int(B[14]['start'] * SR):] = 0
mix += wind[:, None]
def murmur(a, z, gain=.006):
    m = int((z - a) * SR)
    if m <= 0: return
    x = rng.normal(0, 1, m)
    x = np.convolve(x, np.ones(24) / 24, 'same') - np.convolve(x, np.ones(240) / 240, 'same')
    sw = .6 + .4 * np.sin(2 * np.pi * np.arange(m) / SR * .45 + rng.uniform(0, 6))
    add(mix, (x * sw * np.sin(np.pi * np.arange(m) / m) ** .5).astype(np.float32), a, gain=gain)
for beat in (1, 2, 13): murmur(B[beat]['start'], B[beat]['end'] - .1)
# rain on beat 3 chunk a (hiss, high-passed)
m = int((CH['3'][1]) * SR)
hiss = rng.normal(0, 1, m); hiss = hiss - np.convolve(hiss, np.ones(12) / 12, 'same')
add(mix, (hiss * np.sin(np.pi * np.arange(m) / m) ** .5).astype(np.float32), B[3]['start'], gain=.012)
# mo: two knocks in the silence before beat 8 (the sheet turns to its reverse)
add(mix, S.hit('log_drum', 'hi', .45), engineering_start - .46, gain=.14)
add(mix, S.hit('log_drum', 'hi', .55), engineering_start - .24, gain=.16)
for b in data['beats']:
    if b['beat'] in (8, 13, 14, 15): continue
    t = np.arange(int(.14 * SR)) / SR
    noise = np.convolve(rng.normal(0, 1, len(t)), [.25, -.5, .25], 'same')
    add(mix, (noise * np.sin(np.pi * t / .14) ** 2).astype(np.float32), max(0, b['start'] - .06), gain=.008)
def click(t, f=860, gain=.025, dur=.13):
    x = np.arange(int(dur * SR)) / SR
    c = np.exp(-40 * x) * (np.sin(2 * np.pi * f * x) + .25 * rng.normal(0, 1, len(x)))
    add(mix, c.astype(np.float32), t, gain=gain)
def cloth(t, dur=.3):
    x = np.arange(int(dur * SR)) / SR
    nz = np.convolve(rng.normal(0, 1, len(x)), np.ones(40) / 40, 'same') * np.sin(np.pi * x / dur) ** 2
    add(mix, nz.astype(np.float32), t, gain=.05)
# small hammer when a tally stroke appears (beat 4 b: 7 strokes + 1 late)
for i in range(8): click(at(4, 1, .3 * i + .05), 700 + (i % 3) * 60, .03)
# seal "thinh" (beat 5 b) and lift
add(mix, S.hit('frame_drum', vel=.6), at(5, 1, .2), gain=.09); click(at(5, 1, .5), 420, .03)
# notch falls "cach" (beat 6 c, three times) ; cloth falls over the shelf (beat 6 d2)
for d in range(3): click(at(6, 2, .7 * d + .3), 520, .05)
cloth(at(6, 4, .0)); cloth(at(6, 4, .2))
# brush when the first stroke of a promise line appears: none. soft "tinh" at every red accent
for (bt, sg, off) in ((8, 0, .1), (9, 2, .25), (10, 1, .05), (11, 0, .2), (12, 0, .3)):
    add(mix, S.note('dan_tranh', 'A5', .5, vel=.7), at(bt, sg, off), gain=.07)
# heavy wooden "cach" when the release gate closes (beat 10 c)
click(at(10, 2, 2.9), 300, .07, .2)
# paper turning back to the front sheet at beat 13
t = np.arange(int(.4 * SR)) / SR
noise = np.convolve(rng.normal(0, 1, len(t)), [.25, -.5, .25], 'same')
add(mix, (noise * np.sin(np.pi * t / .4) ** 2).astype(np.float32), B[13]['start'] - .24, gain=.02)
# beat 14: drum roll that speeds up, hurried footsteps from chunk b (music is off)
t0 = B[14]['start'] + .2; t1 = B[14]['end'] - .1; tt = t0; step = .34
while tt < t1:
    add(mix, S.hit('frame_drum', vel=.5), float(tt), gain=.07); tt += step; step = max(.11, step * .93)
for i, tt in enumerate(np.arange(at(14, 1, .1), t1, .16)): click(float(tt), 180 + (i % 2) * 40, .02, .07)
add(mix, voice[:n], 0, gain=.8)
sf.write(OUT / 'mix.wav', mix, SR)
(OUT / 'audio-design.json').write_text(json.dumps({'sample_rate': SR, 'duration': data['total'], 'vo': 'assets/audio/vo.vi/vo.vi.wav (unchanged timing)', 'mo_at': [round(engineering_start - .46, 2), round(engineering_start - .24, 2)], 'near_silences': [B[13]['start']], 'music_off_from': B[14]['start'], 'speech_gain': .8}, indent=2))
print(OUT / 'mix.wav')
