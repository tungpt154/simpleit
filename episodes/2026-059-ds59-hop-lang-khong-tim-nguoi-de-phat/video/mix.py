"""ds59 audio: the real VO (vo.vi.wav, timing untouched) + original đàn tranh score (VCSL CC0) + procedural yard murmur / wood / paper foley + one mõ cue at the flip to the reverse (beat 6 only), a wooden "cạch" when the bamboo stick is laid down (beat 3), paper rustle when the note is hidden (beat 4) and pinned to the post (beat 5), a soft "tinh" per box lit / tick ticked.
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
S.seed(59)
rng = np.random.default_rng(59)
CH = json.loads((HERE / 'chunks.json').read_text())
def at(beat, seg, off=0.0): return B[beat]['start'] + CH[str(beat)][seg] + off
notes = ['D4', 'F4', 'A4', 'C5', 'G4', 'A4', 'D5', 'C5']
for i, t in enumerate(np.arange(.6, data['total'] - 1, 1.95)):
    add(music, S.note('dan_tranh', notes[i % len(notes)], .9, vel=.36), float(t), gain=.05, pan=(-.18 if i % 2 else .18))
def click(t, f=860, gain=.025, dur=.13):
    x = np.arange(int(dur * SR)) / SR
    c = np.exp(-40 * x) * (np.sin(2 * np.pi * f * x) + .25 * rng.normal(0, 1, len(x)))
    add(mix, c.astype(np.float32), t, gain=gain)
def paper(t, dur=.4, gain=.02):
    x = np.arange(int(dur * SR)) / SR
    nz = np.convolve(rng.normal(0, 1, len(x)), [.25, -.5, .25], 'same') * np.sin(np.pi * x / dur) ** 2
    add(mix, nz.astype(np.float32), t, gain=gain)
def brush(t, dur=.3):
    x = np.arange(int(dur * SR)) / SR
    sc = np.convolve(rng.normal(0, 1, len(x)), np.ones(30) / 30, 'same') * np.sin(np.pi * x / dur) ** 2
    add(mix, sc.astype(np.float32), t, gain=.04)
FLIP = [6, 12]
notes = ['D4', 'F4', 'A4', 'C5', 'G4', 'A4', 'D5', 'C5']
for i, t in enumerate(np.arange(.6, data['total'] - 1, 1.95)):
    add(music, S.note('dan_tranh', notes[i % len(notes)], .9, vel=.36), float(t), gain=.05, pan=(-.18 if i % 2 else .18))
for i, t in enumerate(np.arange(B[1]['start'] + 1.0, data['total'] - 3, 4.3)):
    add(music, S.note('flute', ['D4', 'A4', 'F4', 'C5'][i % 4], 1.6, vel=.3), float(t), gain=.03, pan=.1)
for idx in FLIP:   # near-silence around each page turn
    t = B[idx]['start']; a_ = max(0, int((t - .5) * SR)); z = min(n, int((t + .22) * SR)); music[a_:z] = 0
env = np.ones(n, np.float32) * .58
for b in data['beats']:
    a_ = int(b['start'] * SR); z = min(n, int((b['start'] + b['duration']) * SR)); env[a_:z] = .32
mix += music * env[:, None]
wind = np.convolve(rng.normal(0, 1, n), np.ones(160) / 160, 'same').astype(np.float32) * .0015
for idx in FLIP:
    t = B[idx]['start']; wind[max(0, int((t - .5) * SR)):min(n, int((t + .22) * SR))] = 0
mix += wind[:, None]
def murmur(a, z, gain=.006):
    m = int((z - a) * SR)
    if m <= 0: return
    x = rng.normal(0, 1, m)
    x = np.convolve(x, np.ones(24) / 24, 'same') - np.convolve(x, np.ones(240) / 240, 'same')
    sw = .6 + .4 * np.sin(2 * np.pi * np.arange(m) / SR * .45 + rng.uniform(0, 6))
    add(mix, (x * sw * np.sin(np.pi * np.arange(m) / m) ** .5).astype(np.float32), a, gain=gain)
murmur(B[1]['start'] + .2, B[1]['end'] - .1, .008)              # the yard murmurs (beats 1-3)
murmur(B[2]['start'] + CH['2'][1], B[2]['end'] - .1, .007)
murmur(B[3]['start'] + .2, B[3]['end'] - .1, .006)
murmur(B[12]['start'] + .5, B[12]['end'] - .1, .005)
murmur(at(13, 0, .3), B[13]['end'], .004)
# page turns: paper only; the mõ (two soft knocks) only at beat 6
for idx in FLIP:
    paper(B[idx]['start'] - .24, .5, .03)
add(mix, S.hit('log_drum', 'hi', .45), B[6]['start'] - .24, gain=.14)
add(mix, S.hit('log_drum', 'hi', .55), B[6]['start'] - .02, gain=.16)
# soft pen-stroke at each new beat (not at the flips)
for b in data['beats']:
    if b['beat'] in (6, 12, 14): continue
    paper(max(0, b['start'] - .06), .14, .008)
# wooden "cach": the bamboo stick laid down (beat 3 stage 2); a rustle when the note is tucked away (beat 4 stage 1) and when the sheet is pinned to the post (beat 5 stage 1)
click(at(3, 2, .2), 430, .06)
paper(at(4, 1, .7), .5, .02); paper(at(4, 2, .1), .4, .015)
paper(at(5, 1, -.2), .5, .03); click(at(5, 1, .25), 520, .03)
# brush on paper: the stack grows (beat 10 stage 1)
brush(at(10, 1, .2))
# beat 7: one "tinh" per box lit (stages 0-2), a soft one for the two cells (stage 3)
for sg, nt in zip((0, 1, 2), ('A5', 'C6', 'D6')): add(mix, S.note('dan_tranh', nt, .5, vel=.7), at(7, sg, .08), gain=.07)
add(mix, S.note('dan_tranh', 'D4', .8, vel=.5), at(7, 3, .1), gain=.05)
# beat 6: the three boxes print in; beat 9: a "tinh" per column and for the tick; beat 11: the board ticks
for e in (.05, .55, 1.05): add(mix, S.note('dan_tranh', 'A5', .4, vel=.6), at(6, 1, e), gain=.05)
for sg, nt in zip((1, 2, 3), ('A5', 'C6', 'D6')): add(mix, S.note('dan_tranh', nt, .5, vel=.7), at(9, sg, .08), gain=.07)
for i in range(3): add(mix, S.note('dan_tranh', ['A5', 'C6', 'D6'][i], .4, vel=.6), at(11, 3, .25 + .45 * i), gain=.05)
# beat 2: a soft click when the yard shows
click(at(2, 1, .05), 700, .02)
# the closing line: one long đàn tranh note (beat 12); a single flute note for the teaser (beat 13)
add(mix, S.note('dan_tranh', 'D4', 1.8, vel=.55), B[12]['start'] + .5, gain=.07)
add(mix, S.note('flute', 'A4', 1.6, vel=.3), B[13]['start'] + .1, gain=.05)
add(mix, voice[:n], 0, gain=.8)
sf.write(OUT / 'mix.wav', mix, SR)
(OUT / 'audio-design.json').write_text(json.dumps({'sample_rate': SR, 'duration': data['total'], 'vo': 'assets/audio/vo.vi/vo.vi.wav (unchanged timing)', 'mo_at': [round(B[6]['start'] - .24, 2), round(B[6]['start'] - .02, 2)], 'near_silences': [B[6]['start'], B[12]['start']], 'speech_gain': .8}, indent=2))
print(OUT / 'mix.wav')
