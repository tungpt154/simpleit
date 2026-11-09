"""Insert post-beat silence for reading plaques; preserve every spoken sample."""
from pathlib import Path
import json,wave,shutil,subprocess
P=Path(__file__).resolve().parents[2]; A=P/'assets/audio/vo.vi'
original=A/'vo.original.wav'; original_json=A/'vo.original.json'
if not original.exists(): shutil.copyfile(A/'vo.vi.wav',original)
if not original_json.exists(): shutil.copyfile(A/'vo.json',original_json)
v=json.loads(original_json.read_text()); beats=v['beats']
# Overhead beyond the minimum 0.3 s/word and 1.2 s/plaque, in seconds.
# Extra silence so dense plaques stay readable (~0.3s/word, ≥1.2s). Spoken samples unchanged.
extra={4:.80,7:.90,8:1.20,10:.80,11:.40,12:.70,13:.80,15:.90}
with wave.open(str(original),'rb') as f:
 params=f.getparams(); raw=f.readframes(f.getnframes())
assert params.framerate==48000 and params.nchannels==1 and params.sampwidth==2
rate=params.framerate; stride=params.nchannels*params.sampwidth
chunks=[];cursor=0;shift=0
for i,b in enumerate(beats):
 original_start=b['start']; b['start']=round(original_start+shift,3)
 if i+1<len(beats):
  cut=round(beats[i+1]['start']*rate); chunks.append(raw[cursor*stride:cut*stride]);cursor=cut
  pause=extra.get(b['beat'],0);chunks.append(bytes(round(pause*rate)*stride));shift+=pause
chunks.append(raw[cursor*stride:]);v['total']=round(v['total']+shift,3)
with wave.open(str(A/'vo.vi.wav'),'wb') as f:f.setparams(params);f.writeframes(b''.join(chunks))
(A/'vo.json').write_text(json.dumps(v,ensure_ascii=False,indent=2)+'\n')
subprocess.run(['ffmpeg','-v','error','-y','-i',str(A/'vo.vi.wav'),'-codec:a','libmp3lame','-q:a','3',str(A/'vo.vi.mp3')],check=True)
print(f'Added {shift:.2f}s of silence, VO {v["total"]:.2f}s')
