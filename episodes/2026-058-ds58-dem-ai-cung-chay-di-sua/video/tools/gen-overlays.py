"""Write video/overlays.json from the approved script: plaque text per art stage, anchored on the first token (w0) of the spoken phrase that starts the stage.
Token index = position in the VO text split on whitespace (the same tokens extend-pauses.py / prepare.py use). Stage phrases are searched in order, never before the previous one.
Run: python3 tools/gen-overlays.py"""
import json,re,unicodedata
from pathlib import Path
EP=Path(__file__).resolve().parents[2]
rows={}
for line in (EP/'script.vi.md').read_text().splitlines():
    if re.match(r'^\| \d+ \|',line):
        c=[x.strip() for x in line.strip('|').split('|')]
        vo=c[2].replace('*(tiếng mõ)*','').replace('**','').replace('*','')
        rows[int(c[0])]=re.sub(r'\s+',' ',vo).strip().split()
def n(s):
    s=unicodedata.normalize('NFD',s.lower().replace('đ','d'));return ''.join(ch for ch in s if ch.isalnum() and not unicodedata.combining(ch))
def find(beat,phrase,start=0):
    toks=[n(t) for t in rows[beat]];p=[n(x) for x in phrase.split()]
    for i in range(start,len(toks)-len(p)+1):
        if toks[i:i+len(p)]==p:return i
    raise SystemExit(f'phrase not found in beat {beat}: {phrase}')
OV={}
def beat(b,title,stages,small=None,hold_w=.5,**extra):
    """stages: list of phrases; the first stage starts at token 0 and carries the plaque text."""
    c=[{'t':title,'w0':0}]
    pos=0
    for ph in stages[1:]:
        pos=find(b,ph,pos+1) if pos or True else 0
        c.append({'hold':True,'w':hold_w,'w0':pos})
    o={'c':c}
    if small:o['small']=small
    o.update(extra);OV[str(b)]=o
beat(1,'Ai cũng chạy đi sửa ·\nchẳng ai nghe ai',['Đêm','Mà chẳng'],hold_w=.8)
beat(2,'Đình Sinh · năm xóm',['Làng','Một đêm,','Anh Tuần'],small=[{'t':'đêm giao trễ','from':1,'to':3}],hold_w=.8)
beat(3,'Mười người ·\nmười lệnh\nngược nhau',['Cả','Người bảo','Mười người,','Bác Thiết','Các xóm'],small=[{'t':'các xóm bên: không ai báo','from':4,'to':5}],hold_w=.8)
beat(4,'Cụ Bá đã cử từ trước',['Cụ','Chỉ huy','anh Tuần','Ai cũng','Một người ghi','thợ chỉ','Việc đầu:','Tìm vì'],
     small=[{'t':'một chỉ huy · một người báo tin','from':1,'to':3},{'t':'ai cũng chỉ nghe một người','from':3,'to':4},
            {'t':'ghi sổ diễn biến · thợ làm việc được giao','from':4,'to':6},{'t':'chặn lan trước, tìm vì sao sau','from':6,'to':8}],hold_w=.6)
beat(5,'Giá:\nđịnh vai từ trước ·\ntập đều',['Cái','Kẻo'],hold_w=1.0)
beat(6,'INCIDENT RESPONSE',['Trong','Người chỉ huy'],
     small=[{'t':'ví dụ chia vai, tên theo cách kể của tập','from':1,'to':2},{'t':'vai này có gốc từ NIMS/ICS (FEMA, Mỹ) · không phải từ NIST','from':1,'to':2}],hold_w=1.2)
beat(7,'UNITY OF COMMAND',['Nguyên','mỗi người','Ví dụ,','chỉ huy,','báo tin,','ghi chép,','xử lý.'],
     small=[{'t':'mỗi người chỉ báo cáo cho một người','from':0,'to':2},{'t':'ví dụ chia vai, không phải danh sách chuẩn','from':2,'to':7}],hold_w=.5)
beat(8,'CONTAINMENT',['Ưu','Tìm nguyên','nhưng vẫn'],small=[{'t':'vẫn nên giữ bằng chứng','from':2,'to':3}],hold_w=1.0)
beat(9,'Giá',['Cái','Đến lúc'],small=[{'t':'định vai, quyền từ trước · tập đều','from':0,'to':2}],hold_w=1.0)
beat(10,'Khác với làng:',['Khác','sự cố nhỏ','Sự cố lớn'],
     small=[{'t':'sự cố nhỏ → một người giữ nhiều vai','from':1,'to':3},{'t':'sự cố lớn → chỉ huy điều phối, không tự tay sửa','from':2,'to':3}],hold_w=1.0)
beat(11,'"Lúc cháy nhà\nkhông cần mười người\nchỉ huy. Cần một."',['Lúc'])
OV['11']['c'][0]['rate']=.2
beat(12,'Tập sau:\nHọp làng không tìm người để phạt',['Nhưng'])
OV['4']['c'][3]['lead']=.45   # 4d needs its label (1.8 s) before 4e starts: let it begin in the pause before 'Ai cũng'
# stage 0 phrases are only documentation (token 0); drop the dummy hold entries created for them
for k,o in OV.items():
    o['c']=[o['c'][0]]+[c for c in o['c'][1:] if c['w0']>0]
(EP/'video/overlays.json').write_text(json.dumps(OV,ensure_ascii=False,indent=1)+'\n')
for k,o in OV.items():print(k,[c['w0'] for c in o['c']])
