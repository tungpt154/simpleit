"""make_data.py — video/data.json từ CHÍNH research/code (backoff.py + onscreen_backoff.py, có assert). Phim chỉ đọc file này.
Chạy: python3 -B tools/make_data.py"""
import json, os, sys, io, contextlib
HERE = os.path.dirname(os.path.abspath(__file__)); V = os.path.dirname(HERE); EP = os.path.dirname(V)
CODE = os.path.join(EP, 'research', 'code'); sys.path.insert(0, CODE); sys.dont_write_bytecode = True
with contextlib.redirect_stdout(io.StringIO()):
    import onscreen_backoff as O          # chạy assert của onscreen_backoff.py khi import
from backoff import backoff_ceiling
# khớp output.txt (nguồn đã qua fact-check)
txt = open(os.path.join(CODE, 'output.txt'), encoding='utf-8').read()
assert str(O.out['onscreen']) in txt and str(O.out['jitter']) in txt and str(O.out['no_jitter']) in txt, 'data khác output.txt'
D = {
  'ceil': O.CEIL[:6],                                   # 1,2,4,8,16,30
  'plain': O.PLAIN[0],                                  # giây thử lại không jitter: 1,3,7,15 (cộng dồn)
  'jit': O.RAW,                                         # 3 client × 4 lần, 2 chữ số (0.04 hiển thị "<0.1")
  'jit_show': O.ONSCREEN,                               # chuỗi hiển thị
  # beat 9: ba bộ tham số KHÁC NHAU chỉ để vẽ hình dạng (không hiện số): (base, cap)
  'fan': [[backoff_ceiling(n, b, c) for n in range(7)] for b, c in ((.5, 8), (1, 30), (2, 120))],
}
assert D['plain'] == [1, 3, 7, 15] and D['ceil'] == [1, 2, 4, 8, 16, 30]
assert D['fan'][1][:6] == D['ceil']
json.dump(D, open(os.path.join(V, 'data.json'), 'w'), indent=1)
print('data.json ok', D['ceil'], D['plain'], D['jit_show'])
