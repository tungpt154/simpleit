"""List stage-by-stage still times: python3 tools/shots.py -> prints 'beat seg time' (start+offset+0.35, and beat end-0.2)"""
import json
from pathlib import Path
H=Path(__file__).resolve().parents[1]
c=json.load(open(H/'content.json'));ch=json.load(open(H/'chunks.json'))
for b in c['beats']:
    if b.get('kind')=='outro':print(b['beat'],0,round(b['start']+.8,2));continue
    off=ch.get(str(b['beat']),[0.0]);n=len(off)
    for i,o in enumerate(off):
        end=off[i+1] if i+1<n else b['end']-b['start']
        print(b['beat'],i,round(b['start']+o+min(.5,(end-o)*.8),2))
    print(b['beat'],'end',round(b['end']-.12,2))
