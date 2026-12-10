"""Sinh chuỗi chữ/code/số hiện trên hình của SWE-05 (assembly-line) từ demo.py và verify.py, có assert.
Chạy: python3 research/code/onscreen_swe05.py > video/out/onscreen.log   (ghi video/onscreen.json)
Không gõ tay: code lấy bằng ast từ demo.py; kết quả lấy từ verify.py --json."""
import ast, json, os, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
EP = os.path.dirname(os.path.dirname(HERE))
src = open(os.path.join(HERE, 'demo.py'), encoding='utf-8').read()
fn = {n.name: n for n in ast.parse(src).body if isinstance(n, ast.FunctionDef)}
seg = lambda name: ast.get_source_segment(src, fn[name]).splitlines()
before, after = seg('before'), seg('after')
res = json.loads(subprocess.check_output([sys.executable, '-B', os.path.join(HERE, 'verify.py'), '--json'], text=True))

# vùng tô màu của `before` (chỉ số dòng 0-based) — kiểm bằng nội dung dòng, không bằng số may rủi
def find(lines, needle):
    hit = [i for i, l in enumerate(lines) if needle in l]
    assert len(hit) == 1, (needle, hit)
    return hit[0]
i_names, i_append, i_sum = find(before, 'names = []'), find(before, 'names.append'), find(before, 't = sum')
i_suffix, i_join, i_ret = find(before, 'suffix ='), find(before, 'joined ='), find(before, 'return joined')
assert (i_names, i_append, i_sum, i_suffix, i_join, i_ret) == (1, 3, 4, 5, 6, 7) and len(before) == 8
zones = {'names': [1, 2, 3], 'count': [4], 'format': [5, 6, 7]}     # tên / số món / trình bày
assert len(after) == 6 and after[0] == 'def after(orders):'
i_call = {k: find(after, f'{k}(') for k in ('clean_names', 'count_items')}
i_fmt = find(after, 'return format_report(')
assert max(len(l) for l in before + after) <= 31, 'dòng code rộng hơn 31 ký tự: không vừa khung 720 px ở 36 px mono'
assert res['before'] == res['after'] == 'An, Bình | Tổng: 5'
call, val = res['isolated'].split(' → ')
assert call == 'count_items(orders)' and val == '5'
out = {'before': before, 'after': after, 'zones': zones, 'afterCall': {'names': i_call['clean_names'], 'count': i_call['count_items'], 'format': i_fmt},
       'result': res['before'], 'call': call, 'value': val,
       'names': ['clean_names', 'count_items', 'format_report']}
for n in out['names']: assert f'def {n}(' in src
json.dump(out, open(os.path.join(EP, 'video', 'onscreen.json'), 'w'), ensure_ascii=False, indent=1)
print('onscreen.json ok:', len(before), 'dòng before,', len(after), 'dòng after,', out['result'], '|', call, '→', val)
