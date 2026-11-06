"""Reassemble unchanged speech beats with a 3.2s pause before teaser for reading.
Equivalent to render.py --gap-before 15=3.2, without re-synthesizing identical speech.
"""
from pathlib import Path
import json,subprocess
import numpy as np
import soundfile as sf
p=Path(__file__).resolve().parents[2]/'assets/audio/vo.vi'
j=json.loads((p/'vo.json').read_text()); chunks=[];t=0
for i,b in enumerate(j['beats']):
 if i:
  gap=3.2 if b['beat']==15 else .6 if b.get('kind')=='outro' else .3
  chunks.append(np.zeros(round(gap*48000),dtype=np.float32));t+=gap
 a,sr=sf.read(p/f"beat_{b['beat']:02}.wav",dtype='float32');assert sr==48000
 b['start']=round(t,2);chunks.append(a);t+=len(a)/sr
j['total']=round(t,2);j['gap_before']={'15':3.2}
sf.write(p/'vo.vi.wav',np.concatenate(chunks),48000)
subprocess.run(['ffmpeg','-loglevel','error','-y','-i',str(p/'vo.vi.wav'),'-b:a','128k',str(p/'vo.vi.mp3')],check=True)
(p/'vo.json').write_text(json.dumps(j,ensure_ascii=False,indent=2)+'\n');print(j['total'])
