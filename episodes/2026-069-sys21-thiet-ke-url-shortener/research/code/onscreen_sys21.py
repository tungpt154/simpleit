# Chuỗi số/mã trên màn hình của phim Lemo SYS-21 (video/film.js chép lại bằng ONSCREEN trong video/onscreen.json).
# Chạy: python3 research/code/onscreen_sys21.py  -> ghi video/onscreen.json, assert khớp output.txt ([S11]).
import json, os, re
HERE = os.path.dirname(os.path.abspath(__file__)); EP = os.path.dirname(os.path.dirname(HERE))
ALPHA = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'
def dec(s):
    n = 0
    for c in s: n = n * 62 + ALPHA.index(c)
    return n
def enc(n):
    s = ''
    while n: n, r = divmod(n, 62); s = ALPHA[r] + s
    return s or '0'
dots = lambda n: f'{n:,}'.replace(',', '.')   # 3.521.614.606.208 (kiểu Việt)
CODE = 'aB3dE9x'
ID = dec(CODE)
P7 = 62 ** 7
out = open(os.path.join(EP, 'research', 'code', 'output.txt'), encoding='utf-8').read()
assert enc(ID) == CODE and ID < P7
assert f'decode(\'{CODE}\') = {ID}' in out
assert f'62^7 = {dots(P7)}' in out and P7 == 3521614606208
assert '10.000.000 URL khac nhau: 15 URL bi trung ma' in out
# "≈ 3,5 nghìn tỉ": 3,5 × 10^12 làm tròn từ 62^7
assert round(P7 / 1e12, 1) == 3.5
# ba nhóm ký tự của bảng chữ: 10 + 26 + 26 = 62
GROUPS = {'0–9': ALPHA[:10], 'a–z': ALPHA[10:36], 'A–Z': ALPHA[36:]}
assert [len(v) for v in GROUPS.values()] == [10, 26, 26] and sum(len(v) for v in GROUPS.values()) == 62
data = {'code': CODE, 'id': str(ID), 'p7': dots(P7), 'p7_raw': str(P7), 'approx': '3,5 nghìn tỉ', 'sim_n': '10.000.000', 'sim_hit': 15,
        'alpha': ALPHA, 'groups': GROUPS}
json.dump(data, open(os.path.join(EP, 'video', 'onscreen.json'), 'w'), ensure_ascii=False, indent=1)
print('OK', CODE, ID, dots(P7), data['sim_hit'])
