"""Sinh chuoi code/output hien tren man hinh tu research/code/share_demo_screen.py (khong go tay).
Assert: output cua ban rut gon == output cua share_demo.py (goc, da fact-check) va == output.txt."""
import ast, json, subprocess, sys
from pathlib import Path
HERE = Path(__file__).resolve().parent
EP = HERE.parent.parent
def run(name):
    return subprocess.check_output([sys.executable, '-B', str(HERE / name)], text=True)
a, b = run('share_demo.py'), run('share_demo_screen.py')
assert a == b, (a, b)
ref = (HERE / 'output.txt').read_text(encoding='utf-8')
for line in a.splitlines():
    assert line.strip() in ref, (line, ref)
src = (HERE / 'share_demo_screen.py').read_text(encoding='utf-8')
ast.parse(src)
lines = [l for l in src.splitlines()[1:]]          # drop the docstring line
assert all(len(l) <= 36 for l in lines), [l for l in lines if len(l) > 36]
out = {'code': lines, 'output': a.splitlines()}
(EP / 'video' / 'onscreen.json').write_text(json.dumps(out, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
print(len(lines), 'lines', out['output'])
