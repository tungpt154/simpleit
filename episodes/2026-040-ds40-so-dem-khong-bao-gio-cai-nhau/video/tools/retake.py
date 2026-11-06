"""Retake beat10 from script with the episode pronunciation dictionary, then reassemble.
Never modify speech samples by hand; only resynthesize original text through the lexicon.
"""
from pathlib import Path
import json,sys
p=Path(__file__).resolve().parents[2]
sys.path.insert(0,str(p.parents[1]/'scripts/tts'))
import lib
import soundfile as sf
j=json.loads((p/'assets/audio/vo.vi/vo.json').read_text());beat=int(sys.argv[1]) if len(sys.argv)>1 else 10
b=next(b for b in j['beats'] if b['beat']==beat)
text=lib.apply_lexicon(b['text'],lib.load_lexicon(p/'pronunciation.tsv')+lib.load_lexicon())
best=None
first=int(sys.argv[2]) if len(sys.argv)>2 else 0
for seed in range(first,first+3):
 a,sr=lib.synth(text,lib.VOICE,seed=seed);heard=lib.transcribe(a,sr);diff=lib.word_diffs(text,heard)
 print(seed,heard,diff,flush=True)
 if best is None or len(diff)<len(best[3]):best=(a,sr,seed,diff)
 if not diff:break
a,sr,seed,diff=best
sf.write(p/f'assets/audio/vo.vi/beat_{beat:02}.wav',a,sr)
b.update(tts_text=text,duration=round(len(a)/sr,2),seed=seed,asr_diffs=diff)
(p/'assets/audio/vo.vi/vo.json').write_text(json.dumps(j,ensure_ascii=False,indent=2)+'\n')
