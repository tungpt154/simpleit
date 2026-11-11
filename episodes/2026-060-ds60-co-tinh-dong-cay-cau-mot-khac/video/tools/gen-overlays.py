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
beat(1,'Cụ Bá tự cho\nđóng cây cầu',['Không','Cụ'],hold_w=.8)
beat(2,'Đình Sinh · năm xóm',['Làng','giờ hẹn','gửi lại','cầu dao','cách bán'],hold_w=.7)
beat(3,'Chưa lệ nào chạy thật',['Nhưng','Đợi'],small=[{'t':'đợi cầu tự gãy mới biết → đắt','from':1,'to':2}],hold_w=.8)
beat(4,'Báo trước\ncả năm xóm',['Cụ','Số đo','Cụ đoán'],small=[{'t':'số đo: đơn chốt mỗi khắc','from':1,'to':2},{'t':'giả thuyết: cầu đóng → số đơn gần như thường','from':2,'to':3}],hold_w=.8)
beat(5,'Chỉ một cầu ·\nchỉ một khắc',['Chỉ','Số đơn','Có người'],small=[{'t':'tụt quá mức đã định → mở lại ngay','from':1,'to':3}],hold_w=.8)
beat(6,'Giờ hẹn ✓ · cầu dao ✓\nmột quầy gửi lại\ndồn dập ✗',['Cầu','Nhưng','Anh Tuần'],small=[{'t':'số đơn tụt → mở cầu','from':1,'to':3}],hold_w=.8)
beat(7,'Ghi chỗ hỏng → sửa',['Cả','Giá'],small=[{'t':'Giá: tốn công · rủi ro thật','from':1,'to':2}],hold_w=.8)
beat(8,'CHAOS ENGINEERING',['Trong','Không phải'],small=[{'t':'thí nghiệm để xây niềm tin','from':0,'to':2},{'t':'không phải phá bừa','from':1,'to':2}],hold_w=1.0)
beat(9,'',['Bốn','Một','Hai','Ba','Bốn'],hold_w=.8)
beat(10,'blast radius =\nphạm vi ảnh hưởng ·\ngiữ nhỏ',['Giữ','Nên','Thấy','Không thấy'],
     small=[{'t':'điều kiện dừng và đường lui là khuyến nghị thực hành, không phải một phần của định nghĩa.','from':1,'to':4},
            {'t':'nên có: điều kiện dừng · đường lui','from':1,'to':4},{'t':'sửa → thử lại','from':2,'to':4},{'t':'không thấy chỗ yếu → thêm niềm tin','from':3,'to':4}],hold_w=.8)
beat(11,'Khác với làng:',['Khác','hệ thống','Phải'],small=[{'t':'hệ thống thường đổi liên tục → thử một lần chưa đủ','from':1,'to':2},{'t':'thử lại · về sau nên tự động','from':2,'to':3}],hold_w=.8)
beat(12,'"Đừng đợi cây cầu tự gãy\nmới biết làng có chịu\nđược không."',['Đừng'])
beat(13,'Năm xóm ·\nmột chợ chung',['Năm','Chợ'],small=[{'t':'Hết mùa 2','from':0,'to':2}],hold_w=1.6)
for k,o in OV.items():
    o['c']=[o['c'][0]]+[c for c in o['c'][1:] if c['w0']>0]
(EP/'video/overlays.json').write_text(json.dumps(OV,ensure_ascii=False,indent=1)+'\n')
for k,o in OV.items():print(k,[c['w0'] for c in o['c']])
