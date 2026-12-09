"""Builds the strings shown on screen from the checked demo and asserts them.
Writes onscreen.json. If video/timeline.json exists later, asserts it matches."""
import ast, json, subprocess, sys
from pathlib import Path
HERE = Path(__file__).resolve().parent
EP = HERE.parents[1]
res = json.loads(subprocess.check_output([sys.executable, '-B', str(HERE / 'verify.py'), '--json'], text=True))
d = {r['case']: r for r in res}
src = (HERE / 'demo.py').read_text()
fn = {n.name: n for n in ast.parse(src).body if isinstance(n, ast.FunctionDef)}
body = ast.get_source_segment(src, fn['worker'])
# the three shown statements must literally exist in worker()
code = ['tmp = shared["counter"]', 'tmp = tmp + 1', 'shared["counter"] = tmp']
for line in ['tmp = shared[\'counter\']', 'tmp = tmp + 1', "shared['counter'] = tmp"]:
    assert line in body, line
onscreen = {
    'code': code,
    'serial': {'steps': d['serial']['steps'], 'result': d['serial']['counter']},
    'interleaved': {'steps': d['interleaved']['steps'], 'result': d['interleaved']['counter']},
    'locked': {'steps': d['interleaved_lock']['steps'], 'result': d['interleaved_lock']['counter']},
    'expected': 2,
}
assert onscreen['interleaved']['result'] == 1 and onscreen['serial']['result'] == onscreen['locked']['result'] == 2
assert onscreen['interleaved']['steps'][:2] == ['A read 0', 'B read 0']
(HERE / 'onscreen.json').write_text(json.dumps(onscreen, ensure_ascii=False, indent=1))
T = EP / 'video/timeline.json'
if T.exists():
    t = json.loads(T.read_text())
    if 'results' in t:
        assert t['results'] == {k: onscreen[k]['result'] for k in ('serial', 'interleaved', 'locked')}
print('onscreen ok:', {k: onscreen[k]['result'] for k in ('serial', 'interleaved', 'locked')})
