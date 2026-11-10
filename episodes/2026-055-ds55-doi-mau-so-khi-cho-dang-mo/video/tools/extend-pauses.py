"""Plan plaque timing and insert post-beat silence for reading plaques; preserve every spoken sample.
Inputs : assets/audio/vo.vi/vo.original.{wav,json}, video/overlays.json, video/words.json (ASR word times, used only to anchor when a plaque chunk starts)
Outputs: assets/audio/vo.vi/vo.{wav,mp3,json} (original + silence after beats), video/chunks.json ({beat: [chunk start offsets in s]}).
Rule (docs/04): each plaque chunk is shown max(1.2 s, 0.3 s/word); a "small" line stays on screen from chunk `from` to `to`, also max(1.2, 0.3/word)."""
from pathlib import Path
import json,wave,shutil,subprocess,re,unicodedata,difflib
P=Path(__file__).resolve().parents[2]; A=P/'assets/audio/vo.vi'; V=P/'video'
original=A/'vo.original.wav'; original_json=A/'vo.original.json'
v=json.loads(original_json.read_text()); beats=v['beats']
OV=json.loads((V/'overlays.json').read_text())
WJ={b['beat']:b for b in json.loads((V/'words.json').read_text())} if (V/'words.json').exists() else {}
def norm(s):
    s=unicodedata.normalize('NFD',s.lower().replace('đ','d'))
    return ''.join(c for c in s if c.isalnum() and not unicodedata.combining(c))
def words(t): return sum(1 for w in t.split() if re.search(r'\w',w))
def need1(t,mn=1.2,rate=.3): return max(mn,words(t)*rate)
def token_offset(b,idx):
    """time (s from beat start) at which token idx of the VO text is spoken, from ASR anchors; linear between anchors."""
    toks=b['text'].split(); wj=WJ.get(b['beat'])
    anchors={0:0.0,len(toks):b['duration']}
    if wj:
        st=wj['start']; ws=wj['words']
        for m in difflib.SequenceMatcher(None,[norm(t) for t in toks],[norm(w['w']) for w in ws],autojunk=False).get_matching_blocks():
            for k in range(m.size): anchors[m.a+k]=min(b['duration'],max(0,ws[m.b+k]['t0']-st))
    keys=sorted(anchors)
    for j in range(1,len(keys)): anchors[keys[j]]=max(anchors[keys[j-1]],anchors[keys[j]])
    if idx in anchors: return anchors[idx]
    lo=max(k for k in keys if k<idx); hi=min(k for k in keys if k>idx)
    return anchors[lo]+(anchors[hi]-anchors[lo])*(idx-lo)/(hi-lo)
GAP=.3; SLACK=.15; LEAD=.12
chunks={}; extra={}
for i,b in enumerate(beats):
    o=OV.get(str(b['beat']))
    if not o: continue
    cs=o['c']; n=len(cs)
    need=[c['w'] if c.get('hold') else need1(c['t'],c.get('min',1.2),c.get('rate',.3)) for c in cs]
    for _ in range(12):
        off=[0.0]
        for j in range(1,n):
            a=token_offset(b,cs[j]['w0'])-cs[j].get('lead',LEAD) if 'w0' in cs[j] else 0
            off.append(round(max(off[-1]+need[j-1],a),2))
        end=off[-1]+need[-1]
        changed=False
        for s in o.get('small',[]):
            lo,hi=s['from'],s['to']; stop=off[hi] if hi<n else end
            vis=stop-off[lo]; nd=need1(s['t'])
            if vis<nd-1e-6: need[hi-1]+=nd-vis+.01; changed=True
        if not changed: break
    chunks[str(b['beat'])]=off
    if i+1<len(beats):
        avail=beats[i+1]['start']-b['start']; tot=off[-1]+need[-1]+SLACK
        if tot>avail: extra[b['beat']]=round(tot-avail,2)
        if o.get('pause'): extra[b['beat']]=round(extra.get(b['beat'],0)+o['pause'],2)   # ds52: fixed hold after the beat (beat 2: seven small pictures)
print('extra pauses',extra)
with wave.open(str(original),'rb') as f:
 params=f.getparams(); raw=f.readframes(f.getnframes())
assert params.framerate==48000 and params.nchannels==1 and params.sampwidth==2
rate=params.framerate; stride=params.nchannels*params.sampwidth
out=[];cursor=0;shift=0
for i,b in enumerate(beats):
 original_start=b['start']; b['start']=round(original_start+shift,3)
 if i+1<len(beats):
  cut=round(beats[i+1]['start']*rate); out.append(raw[cursor*stride:cut*stride]);cursor=cut
  pause=extra.get(b['beat'],0);out.append(bytes(round(pause*rate)*stride));shift+=pause
out.append(raw[cursor*stride:]);v['total']=round(v['total']+shift,3)
with wave.open(str(A/'vo.vi.wav'),'wb') as f:f.setparams(params);f.writeframes(b''.join(out))
(A/'vo.json').write_text(json.dumps(v,ensure_ascii=False,indent=2)+'\n')
# chunk offsets are relative to the beat start; the last chunk lasts to the end of the (extended) window.
(V/'chunks.json').write_text(json.dumps(chunks,indent=1)+'\n')
subprocess.run(['ffmpeg','-v','error','-y','-i',str(A/'vo.vi.wav'),'-codec:a','libmp3lame','-q:a','3',str(A/'vo.vi.mp3')],check=True)
print(f'Added {shift:.2f}s of silence, VO {v["total"]:.2f}s')
