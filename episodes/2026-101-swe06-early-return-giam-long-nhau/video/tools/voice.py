"""Restore the selected voice take for each beat, or assemble selected retakes."""

import argparse
import json
from pathlib import Path
import subprocess
import sys

import numpy as np
import soundfile as sf

EPISODE = Path(__file__).resolve().parents[2]
FOLDER = EPISODE / "assets/audio/vo.vi"
MANIFEST = FOLDER / "vo.json"


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--retakes", type=Path)
    args = parser.parse_args()
    settings = json.loads(MANIFEST.read_text(encoding="utf-8"))
    beats = settings["beats"]
    metadata_path = args.retakes / "manifest.json" if args.retakes else None
    retake_metadata = json.loads(metadata_path.read_text(encoding="utf-8")) if metadata_path and metadata_path.exists() else {}
    outro_gap = beats[-1]["start"] - beats[-2]["start"] - beats[-2]["duration"]
    sys.path.insert(0, str(EPISODE.parents[1] / "scripts/tts"))
    import lib

    pieces = []
    samples = 0
    for index, beat in enumerate(beats):
        name = f"beat_{beat['beat']:02d}"
        wav = FOLDER / f"{name}.wav"
        retake = args.retakes / wav.name if args.retakes else None
        if retake and retake.exists():
            audio, rate = sf.read(retake, dtype="float32")
            beat["seed"] = int((args.retakes / f"seed_{beat['beat']:02d}.txt").read_text())
            beat["asr_diffs"] = []
            beat.update(retake_metadata.get(str(beat["beat"]), {}))
            sf.write(wav, audio, rate)
        elif wav.exists():
            audio, rate = sf.read(wav, dtype="float32")
        else:
            audio, rate = lib.synth(beat["tts_text"], settings["voice"], seed=beat.get("seed"))
            sf.write(wav, audio, rate)
        if index:
            gap = outro_gap if beat.get("kind") == "outro" else settings["gap"]
            silence = np.zeros(round(gap * rate), dtype=np.float32)
            pieces.append(silence)
            samples += len(silence)
        beat["start"] = round(samples / rate, 2)
        beat["duration"] = round(len(audio) / rate, 2)
        pieces.append(audio)
        samples += len(audio)
    settings["total"] = round(samples / rate, 2)
    sf.write(FOLDER / "vo.vi.wav", np.concatenate(pieces), rate)
    subprocess.run([
        "ffmpeg", "-v", "error", "-y", "-i", str(FOLDER / "vo.vi.wav"),
        "-b:a", "128k", str(FOLDER / "vo.vi.mp3"),
    ], check=True)
    MANIFEST.write_text(json.dumps(settings, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"VO: {settings['total']:.2f} s")


if __name__ == "__main__":
    main()
