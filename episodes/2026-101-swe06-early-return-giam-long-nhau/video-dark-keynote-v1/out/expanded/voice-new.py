import json
from pathlib import Path
import shutil
import sys

import soundfile as sf

sys.path.insert(0, "scripts/tts")
import lib

ep = Path(sys.argv[1])
work = ep / "video/out/expanded"
folder = ep / "assets/audio/vo.vi"
manifest = json.loads((work / "vo.json").read_text())
original = manifest["beats"]
new = []
lib.get_tts()
for row in lib.read_vo_beats(ep / "script.vi.md")[6:]:
    number = row["beat"]
    text = row["vo"]
    best = None
    for seed in range(3):
        wav, rate = lib.synth(text, manifest["voice"], seed=seed)
        heard = lib.transcribe(wav, rate)
        diffs = lib.word_diffs(text, heard)
        if best is None or len(diffs) < len(best[3]):
            best = (seed, wav, rate, diffs)
        if not diffs:
            break
    seed, wav, rate, diffs = best
    print(number, seed, round(len(wav)/rate,2), diffs, flush=True)
    sf.write(folder / f"beat_{number:02d}.wav", wav, rate)
    new.append({"beat": number, "text": text, "tts_text": text, "seed": seed,
                "asr_diffs": diffs, "duration": round(len(wav)/rate,2)})
gap = original[-1]["start"] - original[-2]["start"] - original[-2]["duration"]
start = original[6]["start"]
for beat in new:
    beat["start"] = round(start,2)
    start += beat["duration"] + manifest["gap"]
end = dict(original[-1], beat=new[-1]["beat"]+1, start=round(start-manifest["gap"]+gap,2))
shutil.copyfile(work / "outro.wav", folder / f"beat_{end['beat']:02d}.wav")
manifest["beats"] = original[:6]+new+[end]
(folder / "vo.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2)+"\n")
words = json.loads((work/"words.json").read_text())
words[-1]["beat"] = end["beat"]
(ep / "video/words.json").write_text(json.dumps(words, ensure_ascii=False, indent=2)+"\n")
