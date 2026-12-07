"""Chuỗi số/chữ dữ liệu trên màn hình của phim (video/film.js) — LẤY TỪ research/code/output.txt (do rag_toy.py chạy ra), không gõ tay.
Chạy: python3 research/code/onscreen_whiteboard.py  → ghi video/onscreen.json (có assert). Chỉ đổi cách ngắt dòng (≤ 27 ký tự); từ ngữ giữ nguyên."""
import json, os, re
HERE = os.path.dirname(os.path.abspath(__file__)); EP = os.path.dirname(os.path.dirname(HERE))
raw = open(os.path.join(HERE, 'output.txt'), encoding='utf-8').read()
head, _, tail = raw.partition('---\n')
docs = []
for ln in head.strip().splitlines():
    m = re.match(r'^(\d+) \| ([^:]+): (.*)$', ln)
    docs.append({'score': int(m.group(1)), 'name': m.group(2), 'text': m.group(3)})
assert [d['score'] for d in docs] == [6, 0, 2, 0]
assert [d['name'] for d in docs] == ['Nghi phep', 'VPN', 'Mat khau', 'Ho tro']
prompt_src = [l for l in tail.splitlines() if l.strip() and not l.startswith('(')]
# ngắt dòng cho vừa khung (script.vi.md, mục "Code trên màn hình")
wrapped = ['Chi tra loi dua tren tai', 'lieu sau. Neu khong co,', 'noi khong biet.', 'Tai lieu:',
           '- Nghi phep: nhan vien', '  duoc nghi 12 ngay phep', '  moi nam.', 'Cau hoi: Moi nam duoc nghi', '  bao nhieu ngay phep?']
assert all(len(l) <= 27 for l in wrapped)
joined = re.sub(r'\s+', ' ', ' '.join(wrapped)).strip()
assert joined == re.sub(r'\s+', ' ', ' '.join(prompt_src)).strip(), (joined, prompt_src)
# nhóm màu: 4 dòng đầu = chỉ dẫn, 5-7 = đoạn truy xuất (cam), 8-9 = câu hỏi
json.dump({'docs': docs, 'prompt': wrapped}, open(os.path.join(EP, 'video', 'onscreen.json'), 'w'), ensure_ascii=False, indent=1)
print('onscreen.json OK:', [d['score'] for d in docs], len(wrapped), 'dòng prompt')
