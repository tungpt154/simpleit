"""ds55 audio: the real VO (vo.vi.wav, timing untouched) + original đàn tranh score (VCSL CC0) + procedural market murmur / wood / paper foley + one mõ cue at the flip to the reverse (beat 7 only).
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
S.seed(55)
rng = np.random.default_rng(55)
CH = json.loads((HERE / 'chunks.json').read_text())
def at(beat, seg, off=0.0): return B[beat]['start'] + CH[str(beat)][seg] + off
# Score: D-minor pentatonic đàn tranh, slow; a flute line over the diagram section (beats 7-11)
notes = ['D4', 'F4', 'A4', 'C5', 'G4', 'A4', 'D5', 'C5']
for i, t in enumerate(np.arange(.6, data['total'] - 1, 1.95)):
    add(music, S.note('dan_tranh', notes[i % len(notes)], .9, vel=.36), float(t), gain=.05, pan=(-.18 if i % 2 else .18))
engineering_start = B[7]['start']
for i, t in enumerate(np.arange(engineering_start + .3, B[11]['end'] - 1, 3.9)):
    add(music, S.note('flute', ['D4', 'A4', 'F4', 'C5'][i % 4], 1.6, vel=.3), float(t), gain=.035, pan=.1)
add(music, S.hit('gong2', 'small', .5), B[7]['start'] - .02, gain=.06)
add(music, S.hit('frame_drum', vel=.45), B[7]['start'] + .02, gain=.05)
# True silence in the accompaniment just before the closing line (beat 12)
for idx in [12]:
    t = B[idx]['start']; a = max(0, int((t - .5) * SR)); z = min(n, int((t + .22) * SR)); music[a:z] = 0
env = np.ones(n, np.float32) * .58
for b in data['beats']:
    a = int(b['start'] * SR); z = min(n, int((b['start'] + b['duration']) * SR)); env[a:z] = .32
mix += music * env[:, None]
wind = np.convolve(rng.normal(0, 1, n), np.ones(160) / 160, 'same').astype(np.float32) * .0015
for idx in [12]:
    t = B[idx]['start']; wind[max(0, int((t - .5) * SR)):min(n, int((t + .22) * SR))] = 0
mix += wind[:, None]
# Market murmur (beats 1, 3, 4): band-limited noise with a slow swell, very low
def murmur(a, z, gain=.006):
    m = int((z - a) * SR)
    if m <= 0: return
    x = rng.normal(0, 1, m)
    x = np.convolve(x, np.ones(24) / 24, 'same') - np.convolve(x, np.ones(240) / 240, 'same')
    sw = .6 + .4 * np.sin(2 * np.pi * np.arange(m) / SR * .45 + rng.uniform(0, 6))
    add(mix, (x * sw * np.sin(np.pi * np.arange(m) / m) ** .5).astype(np.float32), a, gain=gain)
for beat in (1, 3, 12): murmur(B[beat]['start'], B[beat]['end'] - .1)
# mõ: two knocks as the sheet turns to its reverse, in the gap before beat 7's VO
add(mix, S.hit('log_drum', 'hi', .45), engineering_start - .30, gain=.14)
add(mix, S.hit('log_drum', 'hi', .55), engineering_start - .08, gain=.16)
# Foley: a faint paper rustle at each new sheet
for b in data['beats']:
    if b['beat'] in (7, 12, 14): continue
    t = np.arange(int(.14 * SR)) / SR
    noise = np.convolve(rng.normal(0, 1, len(t)), [.25, -.5, .25], 'same')
    add(mix, (noise * np.sin(np.pi * t / .14) ** 2).astype(np.float32), max(0, b['start'] - .06), gain=.008)
def click(t, f=860, gain=.025, dur=.13):
    x = np.arange(int(dur * SR)) / SR
    c = np.exp(-40 * x) * (np.sin(2 * np.pi * f * x) + .25 * rng.normal(0, 1, len(x)))
    add(mix, c.astype(np.float32), t, gain=gain)
# brush on paper: ruling the new cell (beat 4 stage b), copying line by line (beat 5 stage b)
def brush(t0, dur=.3, gain=.04):
    t = np.arange(int(dur * SR)) / SR
    sc = np.convolve(rng.normal(0, 1, len(t)), np.ones(30) / 30, 'same') * np.sin(np.pi * t / dur) ** 2
    add(mix, sc.astype(np.float32), t0, gain=gain)
brush(at(4, 1, .35)); brush(at(4, 1, .75), .25)
for j in range(3): brush(at(5, 1, .25 + .5 * j), .22, .03)
# wood knocks as the "read the new cell" signs are hung (beat 5 stage c)
for j in range(3): click(at(5, 2, .15 + .5 * j), 700 + 80 * j, .03)
brush(at(5, 3, .9), .3)   # the old cell is struck out
# beat 8: a soft "tinh" as each group of rows appears
for seg, off in [(1, .2), (2, .2), (3, .2), (4, .2)]: add(mix, S.note('dan_tranh', ['A5', 'C6', 'D6', 'A5'][seg - 1], .5, vel=.6), at(8, seg, off), gain=.05)
# beat 9: a small bell as the green lamps light (stage b)
add(mix, S.hit('gong2', 'small', .35), at(9, 1, .3), gain=.04); add(mix, S.note('flute', 'D5', .9, vel=.4), at(9, 1, .3), gain=.03)
# beat 11: the lock bar comes down (soft rustle)
t = np.arange(int(.35 * SR)) / SR
sw = np.convolve(rng.normal(0, 1, len(t)), np.ones(14) / 14, 'same') * np.sin(np.pi * t / .35) ** 2
add(mix, sw.astype(np.float32), at(11, 1, .6), gain=.03)
# beat 13: cloth settling over the signs (very soft breath of noise)
t = np.arange(int(.8 * SR)) / SR
cl = np.convolve(rng.normal(0, 1, len(t)), np.ones(60) / 60, 'same') * np.sin(np.pi * t / .8) ** 2
add(mix, cl.astype(np.float32), at(13, 0, .1), gain=.018)
# paper turning back to the front sheet at beat 12
t = np.arange(int(.4 * SR)) / SR
noise = np.convolve(rng.normal(0, 1, len(t)), [.25, -.5, .25], 'same')
add(mix, (noise * np.sin(np.pi * t / .4) ** 2).astype(np.float32), B[12]['start'] - .24, gain=.02)
add(mix, voice[:n], 0, gain=.8)
sf.write(OUT / 'mix.wav', mix, SR)
(OUT / 'audio-design.json').write_text(json.dumps({'sample_rate': SR, 'duration': data['total'], 'vo': 'assets/audio/vo.vi/vo.vi.wav (unchanged timing)', 'mo_at': [round(engineering_start - .30, 2), round(engineering_start - .08, 2)], 'bell_at': round(at(9, 1, .3), 2), 'near_silences': [B[12]['start']], 'speech_gain': .8}, indent=2))
print(OUT / 'mix.wav')
