import json
from pathlib import Path
import shutil
import sys

import soundfile as sf

sys.path.insert(0, "scripts/tts")
import lib

ep = Path(sys.argv[1])
vo = ep / "assets/audio/vo.vi"
work = ep / "video/out/revision"
manifest = json.loads((work / "vo.json").read_text())
source = lib.read_vo_beats(ep / "script.vi.md")[6]["vo"]
text = lib.apply_lexicon(source, lib.load_lexicon(ep / "pronunciation.tsv"))
lib.get_tts()
best = None
def score(diffs):
    return sum(any(word in old for word in ("ký", "đăng", "kết quả")) for old, _ in diffs), len(diffs)
for seed in range(3, 8):
    wav, rate = lib.synth(text, manifest["voice"], seed=seed)
    heard = lib.transcribe(wav, rate)
    diff = lib.word_diffs(text, heard)
    print(seed, heard, diff, flush=True)
    if best is None or score(diff) < score(best[3]):
        best = (seed, wav, rate, diff)
    if not diff:
        break
seed, wav, rate, diff = best
original = manifest["beats"]
new = {"beat": 7, "kind": "body", "start": original[6]["start"],
       "duration": round(len(wav) / rate, 2), "text": source, "tts_text": text,
       "seed": seed, "asr_diffs": diff}
manifest["beats"] = original[:6] + [new] + [
    dict(beat, beat=beat["beat"] + 1) for beat in original[6:]
]
shutil.copyfile(work / "beat_08.wav", vo / "beat_09.wav")
shutil.copyfile(work / "beat_07.wav", vo / "beat_08.wav")
sf.write(vo / "beat_07.wav", wav, rate)
(vo / "vo.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n")
old_words = json.loads((work / "words.json").read_text())
for beat in old_words[6:]:
    beat["beat"] += 1
(ep / "video/words.json").write_text(json.dumps(old_words, ensure_ascii=False, indent=2) + "\n")
