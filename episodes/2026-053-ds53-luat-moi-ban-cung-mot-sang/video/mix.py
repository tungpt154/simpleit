"""ds53 audio: the real VO (vo.vi.wav, timing untouched) + original đàn tranh score (VCSL CC0) + procedural paper/wood foley + one mõ cue at the flip to the reverse.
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
S.seed(53)
rng = np.random.default_rng(53)
CH = json.loads((HERE / 'chunks.json').read_text())
def at(beat, seg, off=0.0): return B[beat]['start'] + CH[str(beat)][seg] + off
# Score: D-minor pentatonic đàn tranh, slow; a flute line from the reverse on (beat 6); rests before beat 4's rule and before the closing line.
notes = ['D4', 'F4', 'A4', 'C5', 'G4', 'A4', 'D5', 'C5']
for i, t in enumerate(np.arange(.6, data['total'] - 1, 1.95)):
    add(music, S.note('dan_tranh', notes[i % len(notes)], .9, vel=.36), float(t), gain=.05, pan=(-.18 if i % 2 else .18))
engineering_start = B[6]['start']
for i, t in enumerate(np.arange(engineering_start + .3, B[10]['end'] - 1, 3.9)):
    add(music, S.note('flute', ['D4', 'A4', 'F4', 'C5'][i % 4], 1.6, vel=.3), float(t), gain=.035, pan=.1)
# Engineering section enters with a frame-drum / small gong at the head of beat 6 (the reverse is already showing)
add(music, S.hit('gong2', 'small', .5), B[6]['start'] - .02, gain=.06)
add(music, S.hit('frame_drum', vel=.45), B[6]['start'] + .02, gain=.05)
# True silence in the accompaniment: just before the test-stall rule (beat 4) and before the closing line (beat 11)
for idx in [4, 11]:
    t = B[idx]['start']; a = max(0, int((t - .5) * SR)); z = min(n, int((t + .22) * SR)); music[a:z] = 0
env = np.ones(n, np.float32) * .58
for b in data['beats']:
    a = int(b['start'] * SR); z = min(n, int((b['start'] + b['duration']) * SR)); env[a:z] = .32
mix += music * env[:, None]
wind = np.convolve(rng.normal(0, 1, n), np.ones(160) / 160, 'same').astype(np.float32) * .0015
for idx in [4, 11]:
    t = B[idx]['start']; wind[max(0, int((t - .5) * SR)):min(n, int((t + .22) * SR))] = 0
mix += wind[:, None]
# Mõ: two knocks as the sheet turns to its reverse, in the 0.3 s gap before beat 6's VO (the picture starts to turn 0.5 s before)
add(mix, S.hit('log_drum', 'hi', .45), engineering_start - .30, gain=.14)
add(mix, S.hit('log_drum', 'hi', .55), engineering_start - .08, gain=.16)
# Foley: a faint paper rustle at each new sheet; wood clicks where the weights are set down (beat 1) and the flags go up (beat 2)
for b in data['beats']:
    if b['beat'] in (6, 11, 13): continue
    t = np.arange(int(.14 * SR)) / SR
    noise = np.convolve(rng.normal(0, 1, len(t)), [.25, -.5, .25], 'same')
    add(mix, (noise * np.sin(np.pi * t / .14) ** 2).astype(np.float32), max(0, b['start'] - .06), gain=.008)
def click(t, f=860, gain=.025, dur=.13):
    x = np.arange(int(dur * SR)) / SR
    c = np.exp(-40 * x) * (np.sin(2 * np.pi * f * x) + .25 * rng.normal(0, 1, len(x)))
    add(mix, c.astype(np.float32), t, gain=gain)
def hush(t0, dur, gain, lo=200):   # a soft band of noise: sand, a rustle, a creak bed
    x = np.arange(int(dur * SR)) / SR
    nz = np.convolve(rng.normal(0, 1, len(x)), np.ones(lo) / lo, 'same')
    add(mix, (nz * np.sin(np.pi * x / dur) ** 2).astype(np.float32), t0, gain=gain)
# beat 1: five soft wood knocks as the five weights are lowered onto the pans (together, slightly staggered)
for j in range(5): click(at(1, 0, .42 + .045 * j), 760 + 40 * (j % 3), .024)
# beat 2b: a light knock as each of the five flags goes up
for j in range(5): click(at(2, 1, .35 + .62 * j), 900 - 30 * j, .02)
# beat 5b: one drum (frame drum) for the order and a paper rustle as Cam sets off
add(mix, S.hit('frame_drum', vel=.7), at(5, 1, .35), gain=.11); hush(at(5, 1, .5), .5, .02, 60)
# beat 8: a soft "tinh" as the ring settles onto the test cell
t8 = at(8, 3, -.55)
add(mix, S.note('dan_tranh', 'A5', .5, vel=.7), t8, gain=.07)
# beat 9a: sand falling in the hourglass
hush(at(9, 0, .3), 1.7, .012, 30)
# beat 11: paper turning back to the front sheet
t = np.arange(int(.4 * SR)) / SR
noise = np.convolve(rng.normal(0, 1, len(t)), [.25, -.5, .25], 'same')
add(mix, (noise * np.sin(np.pi * t / .4) ** 2).astype(np.float32), B[11]['start'] - .24, gain=.02)
# beat 12: the store door creaks open (a slow gliding tone with a little grit)
d = 1.0; x = np.arange(int(d * SR)) / SR
f = 150 + 70 * np.sin(np.pi * x / d) + 20 * np.sin(2 * np.pi * 7 * x)
creak = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * x / d) ** 2 * (1 + .4 * rng.normal(0, 1, len(x)))
add(mix, (creak * .5).astype(np.float32), B[12]['start'] + .3, gain=.03)
add(mix, voice[:n], 0, gain=.8)
sf.write(OUT / 'mix.wav', mix, SR)
(OUT / 'audio-design.json').write_text(json.dumps({'sample_rate': SR, 'duration': data['total'], 'vo': 'assets/audio/vo.vi/vo.vi.wav (unchanged timing)', 'mo_at': [round(engineering_start - .30, 2), round(engineering_start - .08, 2)], 'drum_at': round(at(5, 1, .35), 2), 'tinh_at': round(t8, 2), 'near_silences': [B[4]['start'], B[11]['start']], 'speech_gain': .8}, indent=2))
print(OUT / 'mix.wav')
