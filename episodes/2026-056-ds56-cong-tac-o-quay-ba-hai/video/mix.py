"""ds56 audio: the real VO (vo.vi.wav, timing untouched) + original đàn tranh score (VCSL CC0) + procedural market murmur / wood / paper foley + one mõ cue at the flip to the reverse (beat 6 only).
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
S.seed(56)
rng = np.random.default_rng(56)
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
for beat in (1, 3, 4, 5, 11): murmur(B[beat]['start'], B[beat]['end'] - .1)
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
# wooden "cach": levers appear (beat 1 stage b), hammer (beat 3 stage b, beat 4 stage a), lever moves (beat 4 c, d), beat 5 levers pile up
for i in range(5): click(at(1, 1, .12 * i), 520, .035)
knocks(at(3, 1, .2), at(3, 2 - 1, 0) + 2.0, step=.5, f=780) if False else knocks(at(3, 1, .2), B[3]['end'] - .2, step=.5, f=780)
knocks(at(4, 0, .1), at(4, 1) - .2, step=.45, f=700)
click(at(4, 2, .3), 480, .045); cloth(at(4, 2, .3)); click(at(4, 3, 1.5), 480, .045); cloth(at(4, 3, 1.5))
for i in range(9): click(at(5, 0, .28 * i), 540 + (i % 3) * 50, .03)
# brush on paper when the new ledger line appears (beat 4 d, beat 8 b)
for tt in (at(4, 3, .5), at(8, 1, .3)):
    t = np.arange(int(.3 * SR)) / SR
    sc = np.convolve(rng.normal(0, 1, len(t)), np.ones(30) / 30, 'same') * np.sin(np.pi * t / .3) ** 2
    add(mix, sc.astype(np.float32), tt, gain=.04)
# beat 7: a soft "tinh" when the switch lights red; beat 6/8: lever click
add(mix, S.note('dan_tranh', 'A5', .5, vel=.7), at(7, 2, .1), gain=.07)
click(at(6, 2, 1.0), 560, .04); click(at(6, 2, 2.0), 560, .04); click(at(8, 0, .9), 560, .045); click(at(7, 3, .1), 560, .04)
# paper turning back to the front sheet at beat 11
t = np.arange(int(.4 * SR)) / SR
noise = np.convolve(rng.normal(0, 1, len(t)), [.25, -.5, .25], 'same')
add(mix, (noise * np.sin(np.pi * t / .4) ** 2).astype(np.float32), B[11]['start'] - .24, gain=.02)
add(mix, voice[:n], 0, gain=.8)
sf.write(OUT / 'mix.wav', mix, SR)
(OUT / 'audio-design.json').write_text(json.dumps({'sample_rate': SR, 'duration': data['total'], 'vo': 'assets/audio/vo.vi/vo.vi.wav (unchanged timing)', 'mo_at': [round(engineering_start - .46, 2), round(engineering_start - .24, 2)], 'near_silences': [B[11]['start']], 'speech_gain': .8}, indent=2))
print(OUT / 'mix.wav')
