"""onscreen_exp05.py — EXP-05: chuỗi hiện trên hình tính từ output.txt và cache_key_demo.py (có assert). Không chạy lại demo.
Chạy: python3 -I research/code/onscreen_exp05.py  -> video/onscreen.json"""
import json, os, re
HERE = os.path.dirname(os.path.abspath(__file__)); EP = os.path.dirname(os.path.dirname(HERE))
txt = open(os.path.join(HERE, 'output.txt'), encoding='utf-8').read()
src = open(os.path.join(HERE, 'cache_key_demo.py'), encoding='utf-8').read()
bad_sec, good_sec = txt.split('== key DUNG')[0], txt.split('== key DUNG')[1].split('== A.')[0]
P = re.compile(r'^  (alice|bob)\s+request /profile -> (Alice|Bob)\s*(OK|SAI)?', re.M)
bad = P.findall(bad_sec); good = P.findall(good_sec)
assert [(u, n, v) for u, n, v in bad] == [('alice', 'Alice', 'OK'), ('bob', 'Alice', 'SAI')] * 2, bad
assert [(u, n, v) for u, n, v in good] == [('alice', 'Alice', 'OK'), ('bob', 'Bob', 'OK')] * 2, good
cnt = lambda s: tuple(int(x) for x in re.search(r'so muc cache: (\d+) \| so lan doc DB: (\d+) \| so lan sai: (\d+)', s).groups())
assert cnt(bad_sec) == (1, 1, 2) and cnt(good_sec) == (2, 2, 0)
assert sum(v == 'SAI' for _, _, v in bad) == 2 and len(bad) == 4
assert 'lambda path, uid: path' in src and 'lambda path, uid: (path, uid)' in src
out = {
  'hook': [f'{u} request /profile -> {n}' for u, n, _ in bad[:2]],
  'badLog': [{'s': f'{u} -> {n} {v}', 'bad': v == 'SAI'} for u, n, v in bad],
  'goodLog': [{'s': f'{u} -> {n} {v}', 'bad': False} for u, n, v in good],
  'counts': f'{cnt(good_sec)[0]} mục · {cnt(good_sec)[1]} lần đọc DB · {cnt(good_sec)[2]} lần sai',
  'badHead': f'{len(bad)} lần gọi: {cnt(bad_sec)[2]} lần SAI',
  'badCache': f'{cnt(bad_sec)[0]} mục cache', 'badDb': f'{cnt(bad_sec)[1]} lần đọc DB',
  'code': ['# key SAI', 'lambda path, uid: path', '# key DUNG', 'lambda path, uid: (path, uid)'],
}
assert max(len(l) for l in out['code']) <= 29
json.dump(out, open(os.path.join(EP, 'video', 'onscreen.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('onscreen.json OK', json.dumps(out, ensure_ascii=False))
