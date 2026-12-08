"""Chữ/mã trên màn hình của phim whiteboard: lấy từ tệp đã fact-check, KHÔNG gõ tay. Chạy: python3 onscreen_whiteboard.py -> ../../video/onscreen.json
Nguồn: onscreen_demo.py (+ .out) cho nhịp 1, 6; cycle_demo.py (+ .out) cho nhịp 7; env.txt cho phiên bản Python."""
import json, os, re, subprocess, sys
H = os.path.dirname(os.path.abspath(__file__))
rd = lambda f: open(os.path.join(H, f), encoding='utf-8').read()
src, out = rd('onscreen_demo.py').splitlines(), rd('onscreen_demo.out').splitlines()
cyc, cout = rd('cycle_demo.py').splitlines(), rd('cycle_demo.out').splitlines()
ver = re.match(r'(\d+\.\d+\.\d+)', rd('env.txt')).group(1)
# bảo đảm .out khớp với một lần chạy thật (cùng phiên bản Python 3.9.6 ghi ở env.txt)
if sys.version_info[:3] == tuple(map(int, ver.split('.'))):
    real = subprocess.run([sys.executable, '-I', os.path.join(H, 'onscreen_demo.py')], capture_output=True, text=True, timeout=30).stdout.splitlines()
    assert real == out, (real, out)
def line(lines, s):
    r = [l for l in lines if l.strip() == s]; assert len(r) == 1, (s, r); return r[0].strip()
def frag(lines, s):
    assert any(s in l for l in lines), s; return s
assert out == ['True True', '4', 'False False'], out
O = {
  'py': ver,
  'hook': [line(src, 'x.other, y.other = y, x'), line(src, 'del x, y')],
  'hook_result': out[0],                       # kết quả sau del (còn sống)
  'disable': frag(src, 'gc.disable()'), 'collect': frag(src, 'gc.collect()'),
  'after_del': out[0], 'collect_ret': out[1], 'after_collect': out[2],
  'keep': [line(cyc, 'keep.append(z); del z'), line(cyc, 'gc.collect()'), line(cyc, 'keep.clear()')],
  'keep_alive': 'True' if cout[5].endswith('True') else None, 'keep_gone': 'False' if cout[6].endswith('False') else None,
}
assert O['keep_alive'] == 'True' and O['keep_gone'] == 'False'
json.dump(O, open(os.path.join(H, '..', '..', 'video', 'onscreen.json'), 'w'), ensure_ascii=False, indent=1)
print(json.dumps(O, ensure_ascii=False))
