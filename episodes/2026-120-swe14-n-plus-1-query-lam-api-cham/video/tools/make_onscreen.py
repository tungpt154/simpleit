"""make_onscreen.py — SWE-14: mọi chuỗi số/SQL trên hình do code tính (research/code/onscreen_pen.py, có assert) → video/onscreen.json
Chạy: python3 video/tools/make_onscreen.py  (chỉ thư viện chuẩn). film.js không gõ tay số/SQL nào."""
import json, os, subprocess, sys
V = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); EP = os.path.dirname(V); CODE = os.path.join(EP, 'research', 'code')
sys.path.insert(0, CODE)
import onscreen_pen as o          # chạy các assert của nó khi import
run = subprocess.run([sys.executable, os.path.join(CODE, 'onscreen_pen.py')], capture_output=True, text=True, check=True).stdout
ref = open(os.path.join(CODE, 'onscreen_output.txt'), encoding='utf-8').read()
assert run.strip() == ref.strip(), 'onscreen_output.txt khác kết quả chạy lại'
sql = [l for l in run.splitlines()[run.splitlines().index('--- 6 câu SQL thật (N+1) ---') + 1:]]
assert len(sql) == 6 and sql[0].startswith('SELECT id, title') and all(len(s) <= 38 for s in sql)
rows = {k: v for k, v in o.rows}
assert rows == {'N+1': 6, 'JOIN': 1, 'IN': 2} and o.growth == [(5, 6), (20, 21)] and o.N == 5
data = {'n': o.N, 'formula': o.formula, 'sql': sql, 'rows': o.rows, 'growth': o.growth,
        'q': {'nplus1': len(o.l1), 'join': len(o.l2), 'in': len(o.l3)}}
assert o.formula == '1 + 5 = 6 truy vấn'
json.dump(data, open(os.path.join(V, 'onscreen.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('onscreen.json:', data['formula'], data['rows'], data['growth'])
