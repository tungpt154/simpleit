"""ds52 audio: the real VO (vo.vi.wav, timing untouched) + original đàn tranh score (VCSL CC0) + procedural paper/wood foley + one mõ cue at the flip to the reverse.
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
S.seed(52)
rng = np.random.default_rng(52)
CH = json.loads((HERE / 'chunks.json').read_text())
def at(beat, seg, off=0.0): return B[beat]['start'] + CH[str(beat)][seg] + off
# Score: D-minor pentatonic đàn tranh, slow; a flute line from the reverse on (beat 7); rests before beat 5's rule and before the closing line.
notes = ['D4', 'F4', 'A4', 'C5', 'G4', 'A4', 'D5', 'C5']
for i, t in enumerate(np.arange(.6, data['total'] - 1, 1.95)):
    add(music, S.note('dan_tranh', notes[i % len(notes)], .9, vel=.36), float(t), gain=.05, pan=(-.18 if i % 2 else .18))
engineering_start = B[7]['start']
for i, t in enumerate(np.arange(engineering_start + .3, B[12]['end'] - 1, 3.9)):
    add(music, S.note('flute', ['D4', 'A4', 'F4', 'C5'][i % 4], 1.6, vel=.3), float(t), gain=.035, pan=.1)
# Engineering section enters with a frame-drum / small gong at the head of beat 7 (the reverse is already showing)
add(music, S.hit('gong2', 'small', .5), B[7]['start'] - .02, gain=.06)
add(music, S.hit('frame_drum', vel=.45), B[7]['start'] + .02, gain=.05)
# True silence in the accompaniment: just before the rule is announced (beat 4) and before the closing line (beat 12)
for idx in [4, 13]:
    t = B[idx]['start']; a = max(0, int((t - .5) * SR)); z = min(n, int((t + .22) * SR)); music[a:z] = 0
env = np.ones(n, np.float32) * .58
for b in data['beats']:
    a = int(b['start'] * SR); z = min(n, int((b['start'] + b['duration']) * SR)); env[a:z] = .32
mix += music * env[:, None]
wind = np.convolve(rng.normal(0, 1, n), np.ones(160) / 160, 'same').astype(np.float32) * .0015
for idx in [4, 13]:
    t = B[idx]['start']; wind[max(0, int((t - .5) * SR)):min(n, int((t + .22) * SR))] = 0
mix += wind[:, None]
# Mõ: two knocks as the sheet turns to its reverse, in the 0.3 s gap before beat 7's VO (the picture starts to turn 0.5 s before)
add(mix, S.hit('log_drum', 'hi', .45), engineering_start - .30, gain=.14)
add(mix, S.hit('log_drum', 'hi', .55), engineering_start - .08, gain=.16)
# Foley: a faint paper rustle at each new sheet; wood click for the chisel (beat 3), the plane (beat 6) and the keys (beat 7)
for b in data['beats']:
    if b['beat'] in (7, 13, 15): continue
    t = np.arange(int(.14 * SR)) / SR
    noise = np.convolve(rng.normal(0, 1, len(t)), [.25, -.5, .25], 'same')
    add(mix, (noise * np.sin(np.pi * t / .14) ** 2).astype(np.float32), max(0, b['start'] - .06), gain=.008)
def click(t, f=860, gain=.025, dur=.13):
    x = np.arange(int(dur * SR)) / SR
    c = np.exp(-40 * x) * (np.sin(2 * np.pi * f * x) + .25 * rng.normal(0, 1, len(x)))
    add(mix, c.astype(np.float32), t, gain=gain)
# beat 4: two soft knocks as the stranger touches the lock
click(at(4, 1, .45), 700, .03); click(at(4, 1, .95), 640, .022)
# beat 5: three beats of the village drum (frame drum), the last one just before "Làng đóng cửa nhỏ"
for d in (-1.55, -1.1, -.65): add(mix, S.hit('frame_drum', vel=.75), at(5, 1, d), gain=.13)
# beat 8: a soft "tinh" when the arrow is stopped by the second panel
add(mix, S.note('dan_tranh', 'A5', .5, vel=.7), at(8, 1, .5), gain=.07)
# beat 10: a small bell when the holes line up (f = .55 of the last chunk)
t10 = at(10, 3, .55 * (B[10]['end'] - at(10, 3)))
add(mix, S.hit('gong2', 'small', .35), t10, gain=.04); add(mix, S.note('flute', 'D5', .9, vel=.4), t10, gain=.03)
# beat 11: the jammed gear clicks twice
click(at(11, 1, .35), 520, .03); click(at(11, 1, .75), 470, .025)
# paper turning back to the front sheet at beat 13
t = np.arange(int(.4 * SR)) / SR
noise = np.convolve(rng.normal(0, 1, len(t)), [.25, -.5, .25], 'same')
add(mix, (noise * np.sin(np.pi * t / .4) ** 2).astype(np.float32), B[13]['start'] - .24, gain=.02)
add(mix, voice[:n], 0, gain=.8)
sf.write(OUT / 'mix.wav', mix, SR)
(OUT / 'audio-design.json').write_text(json.dumps({'sample_rate': SR, 'duration': data['total'], 'vo': 'assets/audio/vo.vi/vo.vi.wav (unchanged timing)', 'mo_at': [round(engineering_start - .30, 2), round(engineering_start - .08, 2)], 'drum_at': [round(at(5, 1, d), 2) for d in (-1.55, -1.1, -.65)], 'bell_at': round(t10, 2), 'near_silences': [B[4]['start'], B[13]['start']], 'speech_gain': .8}, indent=2))
print(OUT / 'mix.wav')
