"""Compare repeatable VO takes. Preserve original text, select by ASR edit distance.
ASR is a diagnostic; human listening remains a separate QA requirement.
"""
from pathlib import Path
import sys,json,re,unicodedata,subprocess,difflib
import numpy as np,soundfile as sf
EP=Path(__file__).resolve().parents[2]
sys.path.insert(0,str(EP.parents[1]/'scripts/tts'))
import lib
D=EP/'assets/audio/vo.vi'; J=json.loads((D/'vo.json').read_text())
W=json.loads((EP/'video/words.json').read_text())
alt=D/'takes';alt.mkdir(exist_ok=True)
def norm(s):
    for n,t in [('5','nam'),('6','sau'),('1','mot')]:s=s.replace(n,t)
    return re.sub(r'[^a-z ]','',unicodedata.normalize('NFD',s.lower().replace('đ','d'))).split()
def score(a,b):return difflib.SequenceMatcher(None,norm(a),norm(b),autojunk=False).ratio()
report=json.loads((alt/'report.json').read_text()) if (alt/'report.json').exists() else []
for idx in [2,3,5,8,10,13]:
    b=J['beats'][idx-1];base,sr=sf.read(D/f'beat_{idx:02d}.wav');heard=lib.transcribe(base,sr);best=score(b['tts_text'],heard)
    chosen=None;take=None
    for seed in [3,4,5]:
        wav,sr=lib.synth(b['tts_text'],seed=seed)
        h=lib.transcribe(wav,sr);sc=score(b['tts_text'],h)
        sf.write(alt/f'beat_{idx:02d}_seed{seed}.wav',wav,sr)
        report.append(dict(beat=idx,seed=seed,heard=h,score=sc))
        print(idx,seed,round(sc,3),h,flush=True)
        if sc>best:best=sc;chosen=(wav,sr);take=seed
    if chosen:
        wav,sr=chosen;sf.write(D/f'beat_{idx:02d}.wav',wav,sr);b['duration']=round(len(wav)/sr,2);b['seed']=take
        print('selected',idx,take,flush=True)
chunks=[];t=0
for i,b in enumerate(J['beats']):
    if i:
        gap=.6 if b.get('kind')=='outro' else J['gap'];chunks.append(np.zeros(round(gap*sr),dtype='float32'));t+=gap
    wav,sr=sf.read(D/f'beat_{b["beat"]:02d}.wav');b['start']=round(t,2);b['duration']=round(len(wav)/sr,2);chunks.append(wav);t+=len(wav)/sr
full=np.concatenate(chunks);J['total']=round(len(full)/sr,2)
sf.write(D/'vo.vi.wav',full,sr);(D/'vo.json').write_text(json.dumps(J,ensure_ascii=False,indent=2)+'\n')
(alt/'report.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n')
subprocess.run(['ffmpeg','-v','error','-y','-i',str(D/'vo.vi.wav'),'-b:a','128k',str(D/'vo.vi.mp3')],check=True)
