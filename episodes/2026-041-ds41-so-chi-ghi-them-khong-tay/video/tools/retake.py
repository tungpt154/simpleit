"""Select clearer performances without changing the canonical script."""
from pathlib import Path
import sys,json,subprocess
import numpy as np
import soundfile as sf
ROOT=Path(__file__).resolve().parents[4]
sys.path.insert(0,str(ROOT/'scripts/tts'))
import lib
EP=Path(__file__).resolve().parents[2];VO=EP/'assets/audio/vo.vi';j=json.loads((VO/'vo.json').read_text())
def score(d): return sum(max(len(a.split()),len(b.split())) for a,b in d)
records=[]
for bid in [4,7]:
 b=next(b for b in j['beats'] if b['beat']==bid);best=None
 for seed in range(3,6):
  w,sr=lib.synth(b['tts_text'],seed=seed);heard=lib.transcribe(w,sr);diff=lib.word_diffs(b['tts_text'],heard)
  records.append({'beat':bid,'seed':seed,'heard':heard,'diffs':diff});print(records[-1],flush=True)
  if best is None or score(diff)<score(best[3]):best=(w,sr,seed,diff)
  if not diff:break
 if score(best[3])<score(b.get('asr_diffs',[])):
  w,sr,seed,diff=best;sf.write(VO/f'beat_{bid:02d}.wav',w,sr);b.update(seed=seed,asr_diffs=diff,duration=round(len(w)/sr,2));print('KEPT',bid,seed,flush=True)
chunks=[];t=0
for b in j['beats']:
 w,sr=sf.read(VO/f'beat_{b["beat"]:02d}.wav');gap=.6 if b.get('kind')=='outro' else j['gap']
 if chunks:chunks.append(np.zeros(int(gap*sr)));t+=gap
 b['start']=round(t,2);b['duration']=round(len(w)/sr,2);chunks.append(w);t+=len(w)/sr
full=np.concatenate(chunks);sf.write(VO/'vo.vi.wav',full,sr);j['total']=round(t,2)
(VO/'vo.json').write_text(json.dumps(j,ensure_ascii=False,indent=2)+'\n');(EP/'exports/retake-check.json').write_text(json.dumps(records,ensure_ascii=False,indent=2)+'\n')
subprocess.run(['ffmpeg','-loglevel','error','-y','-i',str(VO/'vo.vi.wav'),'-b:a','128k',str(VO/'vo.vi.mp3')],check=True)
