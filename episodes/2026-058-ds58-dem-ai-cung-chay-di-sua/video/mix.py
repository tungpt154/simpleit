"""ds58 audio: the real VO (vo.vi.wav, timing untouched) + original đàn tranh score (VCSL CC0) + procedural market murmur / wood / paper foley + one mõ cue at the flip to the reverse (beat 6 only), a drum roll over beats 1-3 that stops dead at beat 4.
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
S.seed(58)
rng = np.random.default_rng(58)
CH = json.loads((HERE / 'chunks.json').read_text())
def at(beat, seg, off=0.0): return B[beat]['start'] + CH[str(beat)][seg] + off
notes = ['D4', 'F4', 'A4', 'C5', 'G4', 'A4', 'D5', 'C5']
for i, t in enumerate(np.arange(.6, data['total'] - 1, 1.95)):
    add(music, S.note('dan_tranh', notes[i % len(notes)], .9, vel=.36), float(t), gain=.05, pan=(-.18 if i % 2 else .18))
engineering_start = B[6]['start']
for i, t in enumerate(np.arange(engineering_start + .3, B[10]['end'] - 1, 3.9)):
    add(music, S.note('flute', ['D4', 'A4', 'F4', 'C5'][i % 4], 1.6, vel=.3), float(t), gain=.035, pan=.1)
add(music, S.hit('gong2', 'small', .5), engineering_start - .02, gain=.06)
add(music, S.hit('frame_drum', vel=.45), engineering_start + .02, gain=.05)
for idx in [11]:
    t = B[idx]['start']; a_ = max(0, int((t - .5) * SR)); z = min(n, int((t + .22) * SR)); music[a_:z] = 0
env = np.ones(n, np.float32) * .58
for b in data['beats']:
    a_ = int(b['start'] * SR); z = min(n, int((b['start'] + b['duration']) * SR)); env[a_:z] = .32
mix += music * env[:, None]
wind = np.convolve(rng.normal(0, 1, n), np.ones(160) / 160, 'same').astype(np.float32) * .0015
for idx in [11]:
    t = B[idx]['start']; wind[max(0, int((t - .5) * SR)):min(n, int((t + .22) * SR))] = 0
mix += wind[:, None]
def murmur(a, z, gain=.006):
    m = int((z - a) * SR)
    if m <= 0: return
    x = rng.normal(0, 1, m)
    x = np.convolve(x, np.ones(24) / 24, 'same') - np.convolve(x, np.ones(240) / 240, 'same')
    sw = .6 + .4 * np.sin(2 * np.pi * np.arange(m) / SR * .45 + rng.uniform(0, 6))
    add(mix, (x * sw * np.sin(np.pi * np.arange(m) / m) ** .5).astype(np.float32), a, gain=gain)
for beat in (1, 2, 3, 5, 11): murmur(B[beat]['start'], B[beat]['end'] - .1)
# mo: two knocks in the silence before beat 6 (the sheet turns to its reverse)
add(mix, S.hit('log_drum', 'hi', .45), engineering_start - .46, gain=.14)
add(mix, S.hit('log_drum', 'hi', .55), engineering_start - .24, gain=.16)
for b in data['beats']:
    if b['beat'] in (6, 11, 13): continue
    t = np.arange(int(.14 * SR)) / SR
    noise = np.convolve(rng.normal(0, 1, len(t)), [.25, -.5, .25], 'same')
    add(mix, (noise * np.sin(np.pi * t / .14) ** 2).astype(np.float32), max(0, b['start'] - .06), gain=.008)
def click(t, f=860, gain=.025, dur=.13):
    x = np.arange(int(dur * SR)) / SR
    c = np.exp(-40 * x) * (np.sin(2 * np.pi * f * x) + .25 * rng.normal(0, 1, len(x)))
    add(mix, c.astype(np.float32), t, gain=gain)
def knocks(t0, t1, step=.34, f=620, gain=.028):
    for i, t in enumerate(np.arange(t0, t1, step)): click(float(t), f + (i % 3) * 60, gain)
def cloth(t, dur=.3):
    x = np.arange(int(dur * SR)) / SR
    nz = np.convolve(rng.normal(0, 1, len(x)), np.ones(40) / 40, 'same') * np.sin(np.pi * x / dur) ** 2
    add(mix, nz.astype(np.float32), t, gain=.05)
# drum roll (frame drum, "trống dồn"): beats 1-3, then it STOPS at beat 4a; one sparse beat when Tuần steps to the middle (4c)
t = 0.15
step = .26
while t < B[4]['start'] - .05:
    add(mix, S.hit('frame_drum', vel=.42 + .12 * ((int(t / step)) % 2)), float(t), gain=.05)
    t += step
add(mix, S.hit('frame_drum', vel=.5), at(4, 2, .4), gain=.05)
# wooden "cach": the warehouse door (beat 1 stage b, beat 3 stage b); levers of ds56 are gone
for i, tt in enumerate(np.arange(B[1]['start'] + CH['1'][1] + .1, B[1]['end'], .34)): click(float(tt), 560 + (i % 3) * 60, .03)
for i, tt in enumerate(np.arange(at(3, 1, .2), at(3, 2) - .1, .34)): click(float(tt), 540 + (i % 3) * 60, .03)
# paper orders flying (beat 3 stage c) and the order scroll (beat 4 stage c)
for i in range(10): cloth(at(3, 2, .12 * i), .22)
cloth(at(4, 2, .3), .3)
# the board lights up with a wooden "cach" (4b)
click(at(4, 1, .5), 420, .05)
# brush on paper: the record sheet (4e) and the tiles (9)
for tt in (at(4, 4, .3), at(4, 4, .9)):
    t_ = np.arange(int(.3 * SR)) / SR
    sc = np.convolve(rng.normal(0, 1, len(t_)), np.ones(30) / 30, 'same') * np.sin(np.pi * t_ / .3) ** 2
    add(mix, sc.astype(np.float32), tt, gain=.04)
# river and wind under beat 3 stage e
wv = np.convolve(rng.normal(0, 1, int(3.0 * SR)), np.ones(400) / 400, 'same').astype(np.float32) * .012
add(mix, wv * np.sin(np.pi * np.arange(len(wv)) / len(wv)), at(3, 4, 0), gain=1.0)
# beat 7: a soft "tinh" for each box that lights up (stages 3..6)
for sg in (3, 4, 5, 6): add(mix, S.note('dan_tranh', ['A5', 'C6', 'D6', 'E6'][sg - 3], .5, vel=.7), at(7, sg, .08), gain=.07)
click(at(7, 0, .1), 560, .03)
# one long đàn tranh note to ring over the closing line (beat 11), a single flute note for the teaser (beat 12)
add(mix, S.note('dan_tranh', 'D4', 1.8, vel=.55), B[11]['start'] + .9, gain=.07)
add(mix, S.note('flute', 'A4', 1.4, vel=.3), B[12]['start'] + .3, gain=.05)
# paper turning back to the front sheet at beat 11
t = np.arange(int(.4 * SR)) / SR
noise = np.convolve(rng.normal(0, 1, len(t)), [.25, -.5, .25], 'same')
add(mix, (noise * np.sin(np.pi * t / .4) ** 2).astype(np.float32), B[11]['start'] - .24, gain=.02)
add(mix, voice[:n], 0, gain=.8)
sf.write(OUT / 'mix.wav', mix, SR)
(OUT / 'audio-design.json').write_text(json.dumps({'sample_rate': SR, 'duration': data['total'], 'vo': 'assets/audio/vo.vi/vo.vi.wav (unchanged timing)', 'mo_at': [round(engineering_start - .46, 2), round(engineering_start - .24, 2)], 'near_silences': [B[11]['start']], 'speech_gain': .8}, indent=2))
print(OUT / 'mix.wav')
