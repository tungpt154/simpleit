"""Reassemble unchanged TTS beat WAVs without extra reading holds (v1.5).
Run once after render.py; repeat runs restore the unpaced manifest first.
"""
from pathlib import Path
import json,subprocess
import numpy as np
import soundfile as sf
V=Path(__file__).resolve().parents[2]/'assets/audio/vo.vi'
base=V/'vo.unpaced.json'
if not base.exists():base.write_text((V/'vo.json').read_text())
j=json.loads(base.read_text());holds={} # v1.5: no extra reading pauses
chunks=[];t=0
for i,b in enumerate(j['beats']):
 original_start=b['start'];a,sr=sf.read(V/f'beat_{b["beat"]:02d}.wav');b['start']=round(t,2);chunks.append(a);t+=len(a)/sr
 if i+1<len(j['beats']):
  gap=j['beats'][i+1]['start']-(original_start+b['duration'])+holds.get(b['beat'],0)
  chunks.append(np.zeros(round(max(0,gap)*sr)));t+=len(chunks[-1])/sr
j['total']=round(t,2);j['reading_holds_after_beats']=holds
sf.write(V/'vo.vi.wav',np.concatenate(chunks),sr)
(V/'vo.json').write_text(json.dumps(j,ensure_ascii=False,indent=2)+'\n')
subprocess.run(['ffmpeg','-y','-loglevel','error','-i',str(V/'vo.vi.wav'),'-b:a','128k',str(V/'vo.vi.mp3')],check=True)
print('Paced voice duration:',j['total'])
