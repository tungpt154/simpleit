"""Derive all timings, caption text and SRT from the approved script and real VO.
ASR anchors provide timing only, never the spelling of burned-in captions.
"""
from pathlib import Path
import json,re,unicodedata,difflib,math
HERE=Path(__file__).resolve().parents[1]
EP=HERE.parent
vo=json.loads((EP/'assets/audio/vo.vi/vo.json').read_text())
words=json.loads((HERE/'words.json').read_text()) if (HERE/'words.json').exists() else []
rows=[]
for line in (EP/'script.vi.md').read_text().splitlines():
    if re.match(r'^\| \d+ \|',line):rows.append([c.strip() for c in line.strip('|').split('|')])
data={'total':vo['total']+.5,'beats':[]}
cues=[]
MANUAL={
 1:["Cửa kho khoá chắc, chìa giữ kỹ…","mà nợ từng nhà vẫn lọt vào tay người lạ."],
 3:["Một đêm, bản sao sổ nợ biến khỏi kho làng bên.","Ai cầm được cũng đọc được nợ từng nhà."],
 4:["Khoá cửa kho lúc này chẳng giúp gì:","sổ đã ra khỏi kho."],
 5:["Cụ Bá lập lệ: mọi sổ, kể cả bản sao,","viết bằng mật mã.","Chìa giải sổ cất ở hòm giữ chìa, không đi cùng sổ.","Chìa cũng có bản sao, cất nơi thứ ba."],
 6:["Cái giá: thêm thứ phải canh.","Mất mọi bản chìa thì sổ thành giấy lộn."],
 7:["Trong hệ thống, đây là encryption at rest:","mã hoá dữ liệu lúc nằm yên, không phải lúc đang truyền."],
 8:["Mã hoá đúng cách, mất ổ đĩa hay bản sao,","kẻ không có khoá cũng không đọc được.","Bản sao lưu phải mã hoá không kém bản chính."],
 9:["Lộ khoá thì mã hoá chắc mấy cũng vô ích.","Khoá dữ liệu thường được mã hoá lần nữa, cất cạnh dữ liệu.","Thứ phải cất riêng là khoá mở được nó."],
 10:["Cái giá: mất mọi bản khoá là không mở lại được dữ liệu,","nên khoá phải có bản sao, giữ lâu bằng bản sao lưu."],
 12:["Khác với làng ở chỗ: máy tự giải mã","mỗi khi chương trình được phép đọc.","Ai chiếm được chương trình ấy cũng có thể đọc."],
 13:["Khoá cửa kho chưa đủ.","Cuốn sổ cũng phải tự giữ được bí mật."],
}
def norm(s):
    s=unicodedata.normalize('NFD',s.lower().replace('đ','d'))
    return ''.join(c for c in s if c.isalnum() and not unicodedata.combining(c))
for i,b in enumerate(vo['beats']):
    end=vo['beats'][i+1]['start'] if i+1<len(vo['beats']) else data['total']
    data['beats'].append({**b,'end':end,'overlay':re.sub(r'[*`]', '',rows[i][3]) if i<len(rows) else 'Làng hư cấu · Giọng đọc TTS'})
    tokens=b['text'].split()
    heard=next((a for a in words if a['beat']==b['beat']),{})
    anchors={0:b['start'],len(tokens):b['start']+b['duration']}
    ws=heard.get('words',[])
    for match in difflib.SequenceMatcher(None,[norm(t) for t in tokens],[norm(w['w']) for w in ws],autojunk=False).get_matching_blocks():
        for k in range(match.size):
            anchors[match.a+k]=min(b['start']+b['duration'],max(b['start'],ws[match.b+k]['t0']))
    # Constrain order; ASR hallucinations may have repeated or regressive timestamps.
    keys=sorted(anchors)
    for j in range(1,len(keys)):anchors[keys[j]]=max(anchors[keys[j-1]],anchors[keys[j]])
    def time_at(n):
        if n in anchors:return anchors[n]
        lo=max(k for k in keys if k<n);hi=min(k for k in keys if k>n)
        return anchors[lo]+(anchors[hi]-anchors[lo])*(n-lo)/(hi-lo)
    # Balance clauses: never leave the last word of a sentence flashing alone.
    # Prefer punctuation and avoid leaving prepositions or verbs dangling at a cut.
    # Dynamic search balances readable lengths while retaining original wording.
    from functools import lru_cache
    bad_end={'có','hệ','secrets','ghi','encryption','at','key','media','gửi','bỏ','hàng','thêm','của','một','nhận','theo','vào','ở','là','đã','còn','chỉ','trong','các','với','và','mà','bằng','chẳng','không','được','lúc','cũng','phải','thì','nên','kể','cả','hay','đi','từng','nợ','cất','tự','bản','sao','mọi','lần'}
    @lru_cache(None)
    def split(a):
        if a==len(tokens): return (0, [])
        best=(float('inf'),[])
        for z in range(a+1,len(tokens)+1):
            txt=' '.join(tokens[a:z]); length=len(txt)
            if length>52: break
            # Keep meaningful terms together on one cue.
            if z < len(tokens) and ((tokens[z-1].lower().strip('.,:;!?'), tokens[z].lower().strip('.,:;!?')) in {('identity','provider'),('từng','ứng'),('ứng','dụng'),('chưa','chắc'),('hệ','thống'),('secrets','management'),('secret','zero'),('least','privilege'),('at','rest'),('encryption','at'),('key','management'),('media','loss'),('mã','hoá')}): continue
            tail=tokens[z-1].lower().strip('.,:;!?')
            cost=8+((length-42)/14)**2
            if z<len(tokens):
                cost += -3 if tokens[z-1].endswith(('.',':',';','?','!','…')) else (-1.5 if tokens[z-1].endswith(',') else 2)
                if tail in bad_end: cost+=7
                if tokens[z-1].endswith(':'): cost+=6
                if length<22: cost+=5
            remain,groups=split(z); cand=(cost+remain,[(a,z)]+groups)
            if cand[0]<best[0]: best=cand
        return best
    groups=split(0)[1]
    if b['beat'] in MANUAL:
        groups=[];a=0
        for part in MANUAL[b['beat']]:
            n=len(part.split());assert tokens[a:a+n]==part.split(),(b['beat'],part);groups.append((a,a+n));a+=n
        assert a==len(tokens),b['beat']
    cuts=[b['start']]+[time_at(z) for _,z in groups[:-1]]+[min(end,b['start']+b['duration']+.24)]
    for g in range(1,len(cuts)-1):
        cuts[g]=max(cuts[g-1]+1.2,min(cuts[g],cuts[-1]-1.2*(len(groups)-g)))
    for g,(a,z) in enumerate(groups):
        # Include trailing inter-beat silence, so the caption doesn't vanish early.
        t0=cuts[g];t1=cuts[g+1]
        cues.append({'beat':b['beat'],'t0':round(t0,3),'t1':round(max(t0+.04,t1),3),'text':' '.join(tokens[a:z])})
(HERE/'content.json').write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n')
(HERE/'cues.json').write_text(json.dumps(cues,ensure_ascii=False,indent=2)+'\n')
def fmt(t):
    ms=round(t*1000);return f'{ms//3600000:02}:{ms//60000%60:02}:{ms//1000%60:02},{ms%1000:03}'
out=EP/'captions/ds48.vi.srt';out.parent.mkdir(exist_ok=True)
out.write_text('\n\n'.join(f'{i+1}\n{fmt(s["t0"])} --> {fmt(s["t1"])}\n{s["text"]}' for i,s in enumerate(cues))+'\n')
print(f'{len(data["beats"])} beats / {len(cues)} cues / {data["total"]:.2f}s')
