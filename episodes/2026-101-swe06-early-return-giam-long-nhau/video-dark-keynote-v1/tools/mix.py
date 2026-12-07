"""Synthesize original desk tones locked to the on-screen actions."""

import json
from pathlib import Path

import numpy as np
import soundfile as sf

VIDEO = Path(__file__).resolve().parents[1]
VO = VIDEO.parent / "assets/audio/vo.vi/vo.vi.wav"
TIMELINE = json.loads((VIDEO / "timeline.json").read_text())

voice, rate = sf.read(VO, dtype="float32")
assert voice.ndim == 1
length = round(TIMELINE["duration"] * rate)
mix = np.zeros(length, dtype=np.float32)


def tone(start, pitch, gain, length=0.42, detune=0):
    offset = round(start * rate)
    samples = min(round(length * rate), len(mix) - offset)
    t = np.arange(samples) / rate
    tau = length / 5
    envelope = np.minimum(1, t / 0.009) * np.exp(-t / tau)
    wave = np.sin(2 * np.pi * pitch * t)
    wave += 0.24 * np.sin(2 * np.pi * (pitch * 2 + detune) * t)
    wave += 0.12 * np.sin(2 * np.pi * pitch * 3.02 * t)
    mix[offset:offset + samples] += gain * wave * envelope


for index, cut in enumerate(TIMELINE["cuts"]):
    tone(cut, [196, 196, 246.94, 196, 293.66, 293.66, 349.23, 392, 440, 392, 329.63, 293.66, 440][index], 0.047)

hits = TIMELINE["hits"]
tone(hits["nestedCheck"], 246.94, 0.044, 0.22)
tone(hits["nestedOK"], 293.66, 0.051, 0.31)
tone(hits["closedExit"], 220, 0.067, 0.55)
tone(hits["fullExit"], 246.94, 0.060, 0.52)
tone(hits["normalExit"], 392, 0.046, 0.48)
tone(hits["both"], 329.63, 0.048, 0.45)
tone(hits["benefitOutcome"], 440, 0.043, 0.36)
tone(hits["benefitMain"], 523.25, 0.042, 0.44)
tone(TIMELINE["cuts"][7], 329.63, 0.022, 1.1)
tone(TIMELINE["cuts"][7], 493.88, 0.013, 1.3)

# Keep the tuned hits below the voice. Square-root smoothing prevents hard ducking.
duck = np.ones(length, dtype=np.float32)
window = 720
activity = np.pad(np.abs(voice), (0, (-len(voice)) % window))
level = activity.reshape(-1, window).mean(axis=1)
gain = np.where(level > 0.018, 0.64, 1.0)
duck[:len(voice)] = np.interp(np.arange(len(voice)), np.arange(len(gain)) * window, gain)
mix *= duck
mix[:len(voice)] += voice * 0.89

assert np.max(np.abs(mix)) < 1
sf.write(VIDEO / "out/mix.wav", np.column_stack((mix, mix)), rate, subtype="PCM_24")
