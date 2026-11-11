"""Print, per plaque chunk, how late the stage starts versus the spoken word that starts it (extend-pauses may push a stage later to give a label its reading time)."""
import json,sys,importlib.util
from pathlib import Path
H=Path(__file__).resolve().parents[1]
W={b['beat']:b for b in json.load(open(H/'words.json'))};CH=json.load(open(H/'chunks.json'));OV=json.load(open(H/'overlays.json'))
sys.path.insert(0,str(H/'tools'))
import difflib,unicodedata
def norm(s):
    s=unicodedata.normalize('NFD',s.lower().replace('đ','d'));return ''.join(c for c in s if c.isalnum() and not unicodedata.combining(c))
for bk,o in OV.items():
    b=int(bk);wj=W[b];toks=wj['text'].split();ws=wj['words']
    mp={}
    for m in difflib.SequenceMatcher(None,[norm(t) for t in toks],[norm(w['w']) for w in ws],autojunk=False).get_matching_blocks():
        for k in range(m.size):mp[m.a+k]=ws[m.b+k]['t0']-wj['start']
    for i,c in enumerate(o['c']):
        w0=c['w0'];t=mp.get(w0);off=CH[bk][i]
        print(f"beat {b:2d} stage {i}  start {off:5.2f}  word@{w0:2d} {toks[w0] if w0<len(toks) else '':8s} {'' if t is None else f'{t:5.2f}'}  lag {'' if t is None else f'{off-max(0,t):+.2f}'}")
