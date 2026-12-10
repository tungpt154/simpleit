"""Assert that on-screen code lines and result strings (video/timeline.json) equal the checked sources (AST of demo.py, verify.py)."""
import ast, json, subprocess, sys
from pathlib import Path
EP = Path(__file__).resolve().parents[2]
T = json.loads((EP / 'video/timeline.json').read_text())
src = (EP / 'research/code/demo.py').read_text()
fn = {n.name: n for n in ast.parse(src).body if isinstance(n, ast.FunctionDef)}
assert T['code']['bad'] == ast.get_source_segment(src, fn['nested']).splitlines()
assert T['code']['fixed'] == ast.get_source_segment(src, fn['guarded']).splitlines()
res = json.loads(subprocess.check_output([sys.executable, '-B', str(EP / 'research/code/verify.py'), '--json'], text=True))
assert T['results'] == res
for r in res: assert r['before'] == r['after']
assert len(T['code']['bad']) == 6 and len(T['code']['fixed']) == 6
print('onscreen ok:', [r['after'] for r in res])
