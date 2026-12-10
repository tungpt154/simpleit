"""Assert chuoi so tren man hinh (thoi diem chay) khop ket qua mo phong; ghi onscreen.json."""
import json, subprocess, sys
from pathlib import Path
H = Path(__file__).resolve().parent
sys.path.insert(0, str(H))
from sim import EVENTS, WAIT, debounce_runs, throttle_runs
d, t = debounce_runs(EVENTS, WAIT), throttle_runs(EVENTS, WAIT)
assert len(EVENTS) == 15 and WAIT == 500
assert d == [1700, 3600], d
assert t == [0, 500, 1000, 3000], t
# debounce: chi chay sau khi im lang du WAIT ke tu event cuoi cua dot
assert all(r - WAIT in EVENTS for r in d)
for r in d: assert not any(r - WAIT < e < r for e in EVENTS)   # khong co event trong khoang yen lang
# throttle: hai lan chay lien tiep cach nhau >= WAIT, moi lan chay trung dung mot event
assert all(b - a >= WAIT for a, b in zip(t, t[1:])) and all(x in EVENTS for x in t)
out = subprocess.check_output([sys.executable, '-B', str(H / 'sim.py')], text=True)
(H / 'output.txt').write_text(out)
(H / 'onscreen.json').write_text(json.dumps({'events': EVENTS, 'wait': WAIT, 'debounce': d, 'throttle': t}, indent=1))
print('onscreen ok: debounce', d, 'throttle', t)
