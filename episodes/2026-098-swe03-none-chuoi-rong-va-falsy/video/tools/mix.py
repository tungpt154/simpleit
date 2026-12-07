"""Synthesized game-show score, effects, and narration on the shared 120 BPM grid."""

import json
from pathlib import Path

import numpy as np
import soundfile as sf

VIDEO = Path(__file__).resolve().parents[1]
VO = VIDEO.parent / "assets/audio/vo.vi"
TIMELINE = json.loads((VIDEO / "timeline.json").read_text(encoding="utf-8"))
RATE = 48_000
DURATION = round(TIMELINE["duration"] * RATE)


def add(bus, start, signal, gain):
    index = round(start * RATE)
    length = min(len(signal), len(bus) - index)
    bus[index:index + length] += gain * signal[:length]


def seconds(duration):
    return np.arange(round(duration * RATE)) / RATE


def pluck(pitch, duration):
    t = seconds(duration)
    attack = np.minimum(1, t / .009)
    wave = np.sin(2 * np.pi * pitch * t)
    wave += .33 * np.sin(2 * np.pi * 2 * pitch * t)
    wave += .15 * np.sin(2 * np.pi * 3.97 * pitch * t)
    return attack * wave * np.exp(-5.7 * t / duration)


def kick():
    t = seconds(.13)
    return np.sin(2 * np.pi * (55 * t + 2 * (1 - np.exp(-30 * t)))) * np.exp(-36 * t)


def render_voice():
    voice = np.zeros(DURATION, dtype=np.float32)
    for beat in TIMELINE["beats"]:
        wave, rate = sf.read(VO / f"beat_{beat['beat']:02d}.wav", dtype="float32")
        assert rate == RATE and wave.ndim == 1
        add(voice, beat["start"], wave, .89)
    return voice


def render_score():
    music = np.zeros(DURATION, dtype=np.float32)
    progression = ((130.81, 261.63, 329.63, 392.0), (174.61, 349.23, 440.0, 523.25),
                   (196.0, 392.0, 493.88, 587.33), (130.81, 261.63, 329.63, 392.0))
    end = TIMELINE["cuts"][-1]
    for number in range(round(end * 2)):
        t = number * .5
        bar, beat = divmod(number, 4)
        chord = progression[bar % len(progression)]
        add(music, t, pluck(chord[beat], .32), .025)
        if beat in (0, 2):
            add(music, t, kick(), .024)
    return music


def render_effects():
    effects = np.zeros(DURATION, dtype=np.float32)
    for i, cut in enumerate(TIMELINE["cuts"]):
        add(effects, cut, pluck([523.25, 440, 392, 523.25, 587.33, 659.25, 523.25, 783.99][i], .35), .06)
    for name, hit in TIMELINE["hits"].items():
        if name == "truthReveal":
            for step, pitch in enumerate((523.25, 659.25, 783.99)):
                add(effects, hit + step * .5, pluck(pitch, .27), .075)
        else:
            pitch = 329.63 if name == "override" else 659.25
            add(effects, hit, pluck(pitch, .36), .065)
    return effects


def ducking(voice):
    window = 960
    padded = np.pad(voice, (0, -len(voice) % window))
    level = np.mean(np.abs(padded).reshape(-1, window), axis=1)
    gain = np.where(level > .012, .38, 1.0)
    return np.interp(np.arange(len(voice)), np.arange(len(gain)) * window, gain)


voice = render_voice()
bed = render_score() * ducking(voice) + render_effects()
mix = np.column_stack((voice + bed, voice + bed))
assert np.max(np.abs(mix)) < 1
sf.write(VIDEO / "out/mix.wav", mix, RATE, subtype="PCM_24")
sf.write(VIDEO / "out/voice-grid.wav", voice, RATE, subtype="PCM_24")
