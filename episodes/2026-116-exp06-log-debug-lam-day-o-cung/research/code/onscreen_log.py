"""onscreen_log.py — chuỗi số trên màn hình do máy tính ra từ output.txt (kết quả log_growth_sim.py, Python 3.9.6), có assert.
Chạy: python3 research/code/onscreen_log.py  -> video/onscreen.json   (không gõ tay số trên hình)"""
import json, os, re
HERE = os.path.dirname(os.path.abspath(__file__)); EP = os.path.dirname(os.path.dirname(HERE))
txt = open(os.path.join(HERE, 'output.txt'), encoding='utf-8').read()
def grab(p): return re.search(p, txt).group(1)
dbg = int(grab(r'DEBUG, khong xoay vong: (\d+) bytes')); inf = int(grab(r'INFO, khong xoay vong: (\d+) bytes'))
rot = int(grab(r'Rotating maxBytes=200000 backupCount=3: (\d+) bytes')); cap = 200000 * (3 + 1)
bpr = float(grab(r'bytes/request DEBUG = ([\d.]+)')); n_log_err = int(grab(r"'Logging error' = (\d+)"))
assert (dbg, inf, rot, cap) == (4005046, 758890, 605728, 800000) and rot <= cap and bpr == 400.5
days = 10e9 / (1_000_000 * bpr); assert round(days) == 25 and abs(days - 24.97) < 0.01
vi = lambda n: f'{n:,}'.replace(',', '.')                  # 4.005.046
mb = lambda n, d: f'{n/1e6:.{d}f}'.replace('.', ',')       # 0,76
O = {
 'dbg_b': vi(dbg) + ' B', 'inf_b': vi(inf) + ' B', 'rot_b': vi(rot) + ' B', 'cap_b': vi(cap) + ' B',
 'dbg_mb': mb(dbg, 0) + ' MB', 'inf_mb': mb(inf, 2) + ' MB', 'rot_mb': mb(rot, 1) + ' MB',
 'days_exact': days, 'days': '~25 ngày', 'bpr': bpr, 'ratio': dbg / inf,
 'req': '10000', 'req_day': '1.000.000', 'disk': '10 GB',
 'dbg_frac': dbg / dbg, 'inf_frac': inf / dbg, 'rot_frac': rot / dbg, 'cap_frac': cap / dbg,
}
assert O['dbg_mb'] == '4 MB' and O['inf_mb'] == '0,76 MB' and O['rot_mb'] == '0,6 MB'
json.dump(O, open(os.path.join(EP, 'video', 'onscreen.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('onscreen.json', {k: O[k] for k in ('dbg_b', 'inf_b', 'rot_b', 'cap_b', 'dbg_mb', 'inf_mb', 'rot_mb', 'days')})
