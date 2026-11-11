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
    if len(stages)>1:c[0]['rate']=0   # ds59: the plaque stays up through the following hold stages, so the first stage need not carry 0.3 s/word on its own
    pos=0
    for ph in stages[1:]:
        pos=find(b,ph,pos+1) if pos or True else 0
        c.append({'hold':True,'w':hold_w,'w0':pos})
    o={'c':c}
    if small:o['small']=small
    o.update(extra);OV[str(b)]=o
beat(1,'Cả làng chỉ một người · chưa ai hỏi "vì sao"',['Cả','Chưa'],hold_w=1.0)
beat(2,'Đình Sinh · năm xóm',['Làng','Sáng'],small=[{'t':'sáng sau đêm rối','from':1,'to':2}],hold_w=.9)
beat(3,'Họp để tìm\nngười có lỗi',['Họp','Bác Thiết','Bác nhận'],small=[{'t':'bác Thiết: nhận lỗi, chịu phạt','from':2,'to':3}],hold_w=.9)
beat(4,'Tháng sau: thấy sai ·\nlặng lẽ sửa ·\nkhông nói',['Tháng','Anh','Rồi'],small=[{'t':'lần sau: ai cũng giấu','from':2,'to':3}],hold_w=.9)
beat(5,'Đổi cách họp',['Cụ','Hỏi','vì sao cách','Mỗi','Cụ nhớ','Không ghi','Giá'],
     small=[{'t':'chuyện gì xảy ra','from':1,'to':2},{'t':'vì sao cách làm để nó xảy ra','from':2,'to':3},{'t':'mỗi việc sửa: một người nhận + hạn','from':3,'to':5},{'t':'không ghi để phạt','from':5,'to':6},{'t':'Giá: tốn một buổi, họp cả khi đã yên','from':6,'to':7}],hold_w=.9)
beat(6,'BLAMELESS POSTMORTEM',['Trong','biên bản','không buộc'],small=[{'t':'biên bản sau sự cố','from':1,'to':3}],hold_w=1.0)
beat(7,'BLAMELESS POSTMORTEM',['Biên bản','các yếu tố','và việc','Hỏi vì sao','không hỏi'],
     small=[{'t':'giả định mọi người có thiện chí, làm đúng với thông tin họ có','from':0,'to':4},{'t':'vẫn ghi rõ việc đã làm, không gắn tên lỗi','from':4,'to':5}],hold_w=1.0)
beat(8,'Đổ lỗi → dễ giấu\nvấn đề',['Vì','Mà'],small=[{'t':'đổi một người → cách làm vẫn y nguyên → lỗi dễ lặp lại','from':1,'to':2}],hold_w=.9)
beat(9,'Không đổ lỗi ≠\nkhông ai chịu\ntrách nhiệm sửa',['Nhưng','Mỗi','có ưu tiên','và được'],small=[{'t':'mỗi việc sửa: owner + priority + theo dõi đến khi xong','from':1,'to':4}],hold_w=.9)
beat(10,'Giá: tốn thời gian',['Cái','và phải'],small=[{'t':'viết cả khi đã yên','from':1,'to':2}],hold_w=.9)
beat(11,'Khác với làng:',['Khác','không nhờ','Ở nơi','và việc'],small=[{'t':'không nhờ trí nhớ','from':1,'to':2},{'t':'biên bản ghi lại, chia sẻ rộng','from':2,'to':3},{'t':'việc sửa theo dõi đến khi xong','from':3,'to':4}],hold_w=.9)
beat(12,'"Phạt một người thì lần sau cả làng giấu. Sửa cách làm thì lần sau cả làng kể."',['Phạt'])
beat(13,'Tập sau:\nCố tình đóng cây cầu một khắc',['Nhưng'])
for k,o in OV.items():
    o['c']=[o['c'][0]]+[c for c in o['c'][1:] if c['w0']>0]
(EP/'video/overlays.json').write_text(json.dumps(OV,ensure_ascii=False,indent=1)+'\n')
for k,o in OV.items():print(k,[c['w0'] for c in o['c']])
