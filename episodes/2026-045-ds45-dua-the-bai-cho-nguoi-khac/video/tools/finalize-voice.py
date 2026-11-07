"""Reassemble selected complete takes with a reading hold after the closing quote."""
from pathlib import Path
import json,subprocess
import numpy as np,soundfile as sf
EP=Path(__file__).resolve().parents[2];D=EP/'assets/audio/vo.vi'
J=json.loads((D/'vo.json').read_text());chunks=[];t=0
for i,b in enumerate(J['beats']):
 w,sr=sf.read(D/f'beat_{b["beat"]:02d}.wav')
 if i:
  gap=2.2 if b['beat']==13 else .6 if b.get('kind')=='outro' else J['gap']
  chunks.append(np.zeros(round(gap*sr),dtype='float32'));t+=gap
 b['start']=round(t,2);b['duration']=round(len(w)/sr,2);chunks.append(w);t+=len(w)/sr
full=np.concatenate(chunks);J['total']=round(len(full)/sr,2);J['holds']={'before_13':2.2}
sf.write(D/'vo.vi.wav',full,sr);(D/'vo.json').write_text(json.dumps(J,ensure_ascii=False,indent=2)+'\n')
subprocess.run(['ffmpeg','-v','error','-y','-i',str(D/'vo.vi.wav'),'-b:a','128k',str(D/'vo.vi.mp3')],check=True)
print(J['total'])
