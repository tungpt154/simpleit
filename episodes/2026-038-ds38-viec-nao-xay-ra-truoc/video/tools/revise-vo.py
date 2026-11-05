"""Regenerate only changed approved narration; retain unchanged beat WAVs.
Reassemble with 0.3s gaps (0.6s before outro), without engineering reading holds.
Run with scripts/tts/tts.sh from the repo root.
"""
from pathlib import Path
import json,sys,subprocess
import numpy as np
import soundfile as sf
EP=Path(__file__).resolve().parents[2]
ROOT=EP.parents[1]
sys.path.insert(0,str(ROOT/'scripts/tts'))
import lib
VO=EP/'assets/audio/vo.vi'
old=json.loads((VO/'vo.json').read_text())
(VO/'vo.v1.4.json').write_text(json.dumps(old,ensure_ascii=False,indent=2)+'\n')
existing={b['beat']:b for b in old['beats']}
pairs=lib.load_lexicon();local=lib.load_lexicon(EP/'pronunciation.tsv')
terms={t.lower() for t,_ in local}
pairs=sorted(local+[p for p in pairs if p[0].lower() not in terms],key=lambda p:-len(p[0]))
rows=lib.read_vo_beats(EP/'script.vi.md')
rows.append({'beat':15,'time':'outro','vo':(lib.SERIES/'outro.vi.txt').read_text().strip(),'kind':'outro'})
items=[];chunks=[];t=0;changed=[]
for row in rows:
 n=row['beat'];text=row['vo'];tts=lib.apply_lexicon(text,pairs);meta=existing.get(n)
 if meta and meta['text']==text and meta['tts_text']==tts:
  wav,sr=sf.read(VO/f'beat_{n:02d}.wav');meta=dict(meta)
 else:
  best=None
  for seed in range(2):
   w,sr=lib.synth(tts,lib.VOICE,seed=seed)
   diffs=lib.word_diffs(tts,lib.transcribe(w,sr))
   if best is None or len(diffs)<len(best[2]):best=(w,seed,diffs)
   if not diffs:break
  wav,seed,diffs=best
  sf.write(VO/f'beat_{n:02d}.wav',wav,sr)
  meta={'beat':n,'seed':seed,'asr_diffs':diffs};changed.append(n)
  print(f'Changed beat {n}: seed={seed}, ASR diffs={diffs}',flush=True)
 if chunks:
  gap=.6 if row.get('kind')=='outro' else .3
  silence=np.zeros(round(gap*sr));chunks.append(silence);t+=len(silence)/sr
 meta.update(text=text,tts_text=tts,planned=row['time'],start=round(t,2),duration=round(len(wav)/sr,2))
 if row.get('kind'):meta['kind']=row['kind']
 items.append(meta);chunks.append(wav);t+=len(wav)/sr
j={'voice':lib.VOICE,'gap':.3,'total':round(t,2),'beats':items,'reading_holds_after_beats':{},'revision':'v1.5','regenerated_beats':changed}
sf.write(VO/'vo.vi.wav',np.concatenate(chunks),sr)
(VO/'vo.json').write_text(json.dumps(j,ensure_ascii=False,indent=2)+'\n')
# Pace tool baseline is refreshed so reruns can never restore the old words/timings.
(VO/'vo.unpaced.json').write_text(json.dumps(j,ensure_ascii=False,indent=2)+'\n')
subprocess.run(['ffmpeg','-y','-loglevel','error','-i',str(VO/'vo.vi.wav'),'-b:a','128k',str(VO/'vo.vi.mp3')],check=True)
print('Voice total:',j['total'],'regenerated:',changed,flush=True)
