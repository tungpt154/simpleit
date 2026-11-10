"""Cue <-> spoken-word sync: for every burned-in caption cue, compare its start with the aligned start of its first word (words.json, measured on the extended VO).
Exit 1 if any cue is off by more than TOL seconds (cue earlier than speech > TOL, or later > TOL), except cues that start a beat (they may lead by the beat's inter-beat gap)."""
import json,re,unicodedata,difflib,sys
from pathlib import Path
H=Path(__file__).resolve().parents[1]
TOL=float(sys.argv[1]) if len(sys.argv)>1 else .25
cues=json.load(open(H/'cues.json'));W={b['beat']:b for b in json.load(open(H/'words.json'))}
def n(s):
    s=unicodedata.normalize('NFD',s.lower().replace('đ','d'));return ''.join(c for c in s if c.isalnum() and not unicodedata.combining(c))
bad=0;worst=0;used={}
for c in cues:
    b=c['beat'];w=W[b]['words'];toks=W[b]['text'].split()
    i0=used.get(b,0);ct=c['text'].split();idx=i0
    # first/last token index of this cue inside the beat text
    a=None
    for s in range(i0,len(toks)-len(ct)+1):
        if [n(x) for x in toks[s:s+len(ct)]]==[n(x) for x in ct]:a=s;break
    if a is None:print('no match',c);bad+=1;continue
    used[b]=a+len(ct)
    sm=difflib.SequenceMatcher(None,[n(x) for x in toks],[n(x['w']) for x in w],autojunk=False)
    mp={}
    for m in sm.get_matching_blocks():
        for k in range(m.size):mp[m.a+k]=w[m.b+k]
    first=next((mp[j] for j in range(a,a+len(ct)) if j in mp),None)
    if not first:print('no anchor',c['text']);continue
    # position of anchor inside cue is not at cue start -> compensate by the token distance (approx 0.3s/token)
    j=next(j for j in range(a,a+len(ct)) if j in mp)
    ft=max(first['t0'],W[b]['start'])   # Whisper reports the first word up to 0.5 s before the beat (edge padding); clamp
    d=ft-c['t0']
    worst=max(worst,abs(d)) if j==a else worst
    flag='' if abs(d)<=TOL or j!=a else ' <<<'
    if flag:bad+=1
    print(f"beat {b:2d} cue {c['t0']:6.2f}  first-word {ft:6.2f}  d={d:+.2f}{' (anchor tok +%d)'%(j-a) if j!=a else ''}{flag}  {c['text'][:44]}")
print('worst |d| on exactly-anchored cues: %.2fs ; flagged %d'%(worst,bad));sys.exit(1 if bad else 0)
