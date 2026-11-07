# -*- coding: utf-8 -*-
from pathlib import Path
import json,re
EP=Path(__file__).resolve().parents[2]
v=json.loads((EP/'assets/audio/vo.vi/vo.json').read_text())
rows=[[c.strip() for c in l.strip('|').split('|')] for l in (EP/'script.vi.md').read_text().splitlines() if re.match(r'^\| \d+ \|',l)]
s='# Storyboard — Thêm một cuốn sổ, chép lại cả kho\n\nScript v1.4; fact-check passed 2026-11-08. Lemo Opuscar / Đông Hồ, 1080×1920, 24fps. Giọng Thanh Bình. Mốc thực từ vo.json; VO '+str(v['total'])+'s + đuôi hình 0.5s.\n\nTREATMENT.md ghi camera, nhịp, âm thanh và bố cục. Chữ x80–880, plaque y275, art dưới plaque tới1288; phụ đề y1300–1450. Các phần rời cách nhau12px. Vòng, điểm và mũi tên thuộc cùng sơ đồ chồng có chủ ý. Không hiện số dư cạnh sổ1–5.\n\n|Beat|Thời gian lời (s)|VO|On-screen|Visual|Âm thanh|\n|---|---|---|---|---|---|\n'
for i,b in enumerate(v['beats']):
    r=rows[i] if i<len(rows) else None
    s+=f'|{b["beat"]}|{b["start"]:.2f}–{b["start"]+b["duration"]:.2f}|{b["text"]}|{r[3] if r else "Làng hư cấu · Giọng đọc TTS"}|{r[4] if r else "Con ấn, disclaimer và CTA"}|'+('Mõ duy nhất, in mặt sau, sáo' if b['beat']==9 else 'Đàn tranh nhẹ, giấy/gỗ/bút theo hành động')+'|\n'
s+='''
## Sơ đồ dựng chính xác
```text
mod: tên hộ -> số -> mod 5/mod 6 -> sổ; đổi cả giữa hai sổ cũ.
vòng: predecessor -> đoạn hộ chuyển -> máy mới -> successor cũ.
Hộ đi theo chiều kim đồng hồ đến máy đầu tiên.
Nhiều điểm cùng số là cùng máy; máy mới nhận các đoạn nhỏ từ mọi máy cũ.
```
S2 cho 1997, kỳ vọng 1/(N+1). S3/S4 cho vòng và virtual nodes. B14 ba vòng dọc có phần dời ít/vừa/nhiều, không hiện phần trăm.

## Metadata đăng bài (nháp)
Tiêu đề: Thêm một cuốn sổ, chép lại cả kho — Consistent hashing (Đình Sinh #44)

Thêm một máy có thể khiến phần lớn khoá đổi chỗ nếu chia lấy dư theo số máy. Consistent hashing giảm phần phải dời; 1/6 chỉ là trung bình khi thêm máy thứ sáu. Phần bị dời vẫn phải chuyển dữ liệu.
Nguồn A: https://learn.microsoft.com/en-us/azure/architecture/patterns/sharding

Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#chuyenlangdinhsinh #dinhsinh #consistenthashing #hethongphantan #laptrinh
'''
(EP/'storyboard.md').write_text(s)
p=EP/'status.yaml';p.write_text(p.read_text().replace('stage: fact-check','stage: storyboard'))
