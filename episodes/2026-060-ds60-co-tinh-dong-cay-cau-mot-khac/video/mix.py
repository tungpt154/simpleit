"""ds60 audio: the real VO (vo.vi.wav, timing untouched) + original đàn tranh score (VCSL CC0) + procedural market murmur / wood / paper foley + one mõ cue at the flip to the reverse (beat 8 only), wood knocks when the board is set (beat 1) and lifted (beat 6), a soft tick per tick-mark / step.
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
S.seed(60)
rng = np.random.default_rng(60)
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
FLIP = [8, 12]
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
murmur(B[1]['start'] + CH['1'][1], B[1]['end'] - .1, .008)      # the crowd murmurs once the board is down
murmur(B[3]['start'] + CH['3'][1], B[3]['end'], .005)
murmur(B[7]['start'] + CH['7'][1], B[7]['end'], .005)           # customers waiting
murmur(B[12]['start'] + .5, B[12]['end'] - .1, .005)
murmur(at(13, 1, -.2), B[13]['end'], .010)                      # the market meets again
# page turns: paper only; the mõ (two soft knocks) only at beat 8
for idx in FLIP:
    paper(B[idx]['start'] - .24, .5, .03)
add(mix, S.hit('log_drum', 'hi', .45), B[8]['start'] - .24, gain=.14)
add(mix, S.hit('log_drum', 'hi', .55), B[8]['start'] - .02, gain=.16)
# soft pen-stroke at each new beat (not at the flips)
for b in data['beats']:
    if b['beat'] in (8, 12, 14): continue
    paper(max(0, b['start'] - .06), .14, .008)
# wooden "cach": board set on the bridge (beat 1 stage 1), board lifted (beat 6 stage 2), board set (beat 5 stage 2, hand on it)
click(at(1, 1, .35), 430, .06); click(at(6, 2, .55), 470, .06)
# ticks on the four old rules (beat 6 stage 0), a soft low note for the red cross (stage 1)
for i, e in enumerate((.95, 1.73, 2.31)): add(mix, S.note('dan_tranh', ['A5', 'C6', 'D6'][i], .5, vel=.7), at(6, 0, e), gain=.07)
add(mix, S.note('dan_tranh', 'D4', .8, vel=.5), at(6, 1, .1), gain=.05)
# gates lighting up at beat 4 stage 0
for i in range(4): click(at(4, 0, .5 * i + .2), 520 + 40 * i, .03)
click(at(4, 1, .5), 420, .05)
# brush on paper: ông Lành writes (beat 7 stage 0), the bridge line (beat 4)
for tt in (at(7, 0, .3), at(7, 0, .9)): brush(tt)
# beat 9: one "tinh" per step that lights up
for sg in (1, 2, 3, 4): add(mix, S.note('dan_tranh', ['A5', 'C6', 'D6', 'E6'][sg - 1], .5, vel=.7), at(9, sg, .08), gain=.07)
# beat 2: a soft click for each picture that turns
for sg in (1, 2, 3, 4): click(at(2, sg, .05), 700 + 40 * sg, .02)
# the closing line: one long đàn tranh note (beat 12); a single flute note as the market opens out (beat 13)
add(mix, S.note('dan_tranh', 'D4', 1.8, vel=.55), B[12]['start'] + .5, gain=.07)
add(mix, S.note('flute', 'A4', 1.6, vel=.3), at(13, 1, 0), gain=.05)
add(mix, voice[:n], 0, gain=.8)
sf.write(OUT / 'mix.wav', mix, SR)
(OUT / 'audio-design.json').write_text(json.dumps({'sample_rate': SR, 'duration': data['total'], 'vo': 'assets/audio/vo.vi/vo.vi.wav (unchanged timing)', 'mo_at': [round(B[8]['start'] - .24, 2), round(B[8]['start'] - .02, 2)], 'near_silences': [B[8]['start'], B[12]['start']], 'speech_gain': .8}, indent=2))
print(OUT / 'mix.wav')
