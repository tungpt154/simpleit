"""Realign changed beats 4/7 and shift unchanged word anchors to the new VO timeline."""
from pathlib import Path
import os,json,subprocess
import numpy as np
HERE=Path(__file__).resolve().parents[1];VO=HERE.parent/'assets/audio/vo.vi';j=json.loads((VO/'vo.json').read_text());old={b['beat']:b for b in json.loads((HERE/'words.json').read_text())}
os.environ['HF_HUB_OFFLINE']='1'
from faster_whisper import WhisperModel
m=WhisperModel('medium',device='cpu',compute_type='int8');out=[]
for b in j['beats']:
 if b['beat'] in [4,7]:
  p=subprocess.run(['ffmpeg','-loglevel','error','-i',str(VO/f'beat_{b["beat"]:02d}.wav'),'-f','f32le','-ar','16000','-ac','1','-'],capture_output=True,check=True)
  a=np.frombuffer(p.stdout,dtype='float32');a=np.concatenate([np.zeros(8000,'float32'),a,np.zeros(8000,'float32')]);segs,_=m.transcribe(a,language='vi',beam_size=5,word_timestamps=True,condition_on_previous_text=False)
  ws=[{'w':w.word.strip(),'t0':round(b['start']+w.start-.5,3),'t1':round(b['start']+w.end-.5,3)} for s in segs for w in s.words]
  r={'beat':b['beat'],'start':b['start'],'end':round(b['start']+b['duration'],3),'text':b['text'],'heard':' '.join(w['w'] for w in ws),'words':ws};print(r['beat'],r['heard'],flush=True)
 else:
  r=old[b['beat']];delta=b['start']-r['start'];r.update(start=b['start'],end=round(b['start']+b['duration'],3))
  for w in r['words']:
   w['t0']=round(w['t0']+delta,3);w['t1']=round(w['t1']+delta,3)
 out.append(r)
(HERE/'words.json').write_text(json.dumps(out,ensure_ascii=False,indent=2)+'\n')
