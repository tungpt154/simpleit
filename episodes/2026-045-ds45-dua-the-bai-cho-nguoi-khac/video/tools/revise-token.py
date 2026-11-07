# coding:utf-8
"""User correction: token in access token uses the unchanged native word token."""
from pathlib import Path
import sys,json
import soundfile as sf
EP=Path(__file__).resolve().parents[2]
sys.path.insert(0,str(EP.parents[1]/'scripts/tts'))
import lib
D=EP/'assets/audio/vo.vi';J=json.loads((D/'vo.json').read_text());b=next(b for b in J['beats'] if b['beat']==7)
pairs=lib.load_lexicon();local=lib.load_lexicon(EP/'pronunciation.tsv');terms={t.lower() for t,_ in local};pairs=sorted(local+[x for x in pairs if x[0].lower() not in terms],key=lambda x:-len(x[0]))
text=lib.apply_lexicon(b['text'],pairs)
assert 'ác xét token' in text and 'tô ken' not in text,text
w,sr=lib.synth(text,seed=0)
sf.write(D/'beat_07.wav',w,sr)
b.update(tts_text=text,duration=round(len(w)/sr,2),seed=0)
(D/'vo.json').write_text(json.dumps(J,ensure_ascii=False,indent=2)+'\n')
print(text,flush=True)
print('duration',b['duration'],flush=True)
print('ASR',lib.transcribe(w,sr),flush=True)
