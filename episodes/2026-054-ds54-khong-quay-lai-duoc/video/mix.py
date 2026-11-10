"""ds54 audio: the real VO (vo.vi.wav, timing untouched) + original đàn tranh score (VCSL CC0) + procedural market murmur / wood / paper foley + one mõ cue at the flip to the reverse (beat 7 only).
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
S.seed(54)
rng = np.random.default_rng(54)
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
for beat in (1, 3, 4): murmur(B[beat]['start'], B[beat]['end'] - .1)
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
# wooden knocks: taking the row down (beat 2 stage a), putting it up (beat 2 stage b, beat 3 stage b), taking the old row down (beat 5 stage b)
def knocks(t0, t1, step=.34, f=620, gain=.028):
    for i, t in enumerate(np.arange(t0, t1, step)): click(float(t), f + (i % 3) * 60, gain)
knocks(at(2, 0, .15), at(2, 1) - .1); knocks(at(2, 1, .1), at(2, 2) - .1, f=860)
knocks(at(3, 1, .2), at(3, 2) - .1, step=.5, f=780)
knocks(at(5, 1, .2), B[5]['end'] - .1, step=.4, f=560)
# brush on paper while the old man strikes a cell (beat 6 stage b)
t = np.arange(int(.3 * SR)) / SR
sc = np.convolve(rng.normal(0, 1, len(t)), np.ones(30) / 30, 'same') * np.sin(np.pi * t / .3) ** 2
add(mix, sc.astype(np.float32), at(6, 1, .45), gain=.04)
# beat 7: a soft "tinh" when the arrow starts across
add(mix, S.note('dan_tranh', 'A5', .5, vel=.7), at(7, 2, .3), gain=.07)
# beat 8: the arrow turns round, a soft "vút" (filtered noise sweep)
t = np.arange(int(.35 * SR)) / SR
sw = np.convolve(rng.normal(0, 1, len(t)), np.ones(14) / 14, 'same') * np.sin(np.pi * t / .35) ** 2
add(mix, sw.astype(np.float32), at(8, 0, .1), gain=.03)
# beat 10: a small bell when the thin green lamp lights (stage c)
t10 = at(10, 2, .3)
add(mix, S.hit('gong2', 'small', .35), t10, gain=.04); add(mix, S.note('flute', 'D5', .9, vel=.4), t10, gain=.03)
# paper turning back to the front sheet at beat 12
t = np.arange(int(.4 * SR)) / SR
noise = np.convolve(rng.normal(0, 1, len(t)), [.25, -.5, .25], 'same')
add(mix, (noise * np.sin(np.pi * t / .4) ** 2).astype(np.float32), B[12]['start'] - .24, gain=.02)
add(mix, voice[:n], 0, gain=.8)
sf.write(OUT / 'mix.wav', mix, SR)
(OUT / 'audio-design.json').write_text(json.dumps({'sample_rate': SR, 'duration': data['total'], 'vo': 'assets/audio/vo.vi/vo.vi.wav (unchanged timing)', 'mo_at': [round(engineering_start - .30, 2), round(engineering_start - .08, 2)], 'bell_at': round(t10, 2), 'near_silences': [B[12]['start']], 'speech_gain': .8}, indent=2))
print(OUT / 'mix.wav')
