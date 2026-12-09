"""make_onscreen.py — SWE-15: mọi số/code trên hình do code tính (research/code/onscreen_leak.py, có assert) → video/onscreen.json
Chạy: python3 video/tools/make_onscreen.py   (thư viện chuẩn; chạy lại onscreen_leak.py, so với onscreen_output.txt đã kiểm)"""
import json, os, subprocess, sys
V = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); EP = os.path.dirname(V)
CODE = os.path.join(EP, 'research', 'code')
run = subprocess.run([sys.executable, '-B', os.path.join(CODE, 'onscreen_leak.py')], capture_output=True, text=True, check=True, cwd=CODE).stdout
ref = open(os.path.join(CODE, 'onscreen_output.txt'), encoding='utf-8').read()
assert json.loads(run) == json.loads(ref), 'onscreen_output.txt khác kết quả chạy lại onscreen_leak.py'
d = json.loads(run)
assert len(d['bad']) == 4 and len(d['fixed']) == 3 and max(map(len, d['bad'] + d['fixed'])) <= 47
assert (d['leaky_after_1000'], d['after_gc_collect'], d['leaky_after_2000'], d['bounded_after_2000']) == (1000, 1000, 2000, 128)
ROOT = os.path.dirname(os.path.dirname(EP))
outro = open(os.path.join(ROOT, 'series', 'dinh-sinh', 'outro.vi.txt'), encoding='utf-8').read().strip()
vo = json.load(open(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.json'), encoding='utf-8'))
assert [b['text'] for b in vo['beats'] if b.get('kind') == 'outro'] == [outro]
S = dict(bad=d['bad'], fixed=d['fixed'], n1=str(d['leaky_after_1000']), n2=str(d['leaky_after_2000']), n128=str(d['bounded_after_2000']), n_gc=str(d['after_gc_collect']),
         outro=outro, outro_words=outro.split(' '))
json.dump(S, open(os.path.join(V, 'onscreen.json'), 'w'), ensure_ascii=False, indent=1)
print('onscreen.json OK')
