"""make_onscreen.py — ALG-12: mọi con số/code trên hình lấy từ research/code (chạy lại + assert) → video/onscreen.json
Chạy: python3 video/tools/make_onscreen.py (chỉ thư viện chuẩn). film.js không gõ tay số nào của bài toán.
Khối code A–E trích nguyên văn theo số dòng của trie_demo.py (như script "Code trên màn hình"); dòng dài hơn WRAP cột được
XUỐNG DÒNG khi hiển thị (dòng tiếp thụt thêm 4 ô so với dòng gốc), nội dung từng ký tự không đổi."""
import json, os, subprocess, sys, importlib.util
V = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); EP = os.path.dirname(V); CODE = os.path.join(EP, 'research', 'code')
src = open(os.path.join(CODE, 'trie_demo.py'), encoding='utf-8').read(); ref = open(os.path.join(CODE, 'output.txt'), encoding='utf-8').read()
run = subprocess.run([sys.executable, '-I', os.path.join(CODE, 'trie_demo.py')], capture_output=True, text=True, check=True, cwd=CODE).stdout
assert run == ref, 'output.txt khác kết quả chạy lại trie_demo.py'
L = src.split('\n'); WRAP = 48
def block(a, b): return L[a - 1:b]            # số dòng 1-based, gồm hai đầu
RAW = {'A': block(56, 57), 'B': block(20, 27), 'C': block(29, 38), 'D': block(40, 53), 'E': block(60, 66)}
assert RAW['A'][0] == 'def autocomplete_scan(words, prefix):' and RAW['A'][1] == '    return [w for w in words if w.startswith(prefix)]'
assert RAW['B'][0] == '    def insert(self, word):' and RAW['B'][-1] == '        node.is_word = True'
assert RAW['C'][0] == '    def find_prefix_node(self, prefix):' and RAW['C'][-1] == '        return node, steps'
assert RAW['D'][0] == '    def autocomplete(self, prefix):' and RAW['D'][-1] == '        return out'
assert RAW['E'][0] == 'def autocomplete_bisect(sorted_words, prefix):' and RAW['E'][-1] == '    return out'
assert all(l.isascii() for b in RAW.values() for l in b)

def wrap_line(s):
    if len(s) <= WRAP: return [s]
    ind = len(s) - len(s.lstrip(' ')); hang = ' ' * (ind + 4)
    out = []; cur = s
    while len(cur) > WRAP:
        cands = [i for i in range(1, WRAP + 1) if cur[i] == ' ' and cur[:i].strip()]
        pref = [i for i in cands if cur[i - 1] in ',=.' or cur[i + 1:].split(' ')[0] in ('if', 'and', 'or', 'for', 'else')]
        cut = max(pref) if pref else max(cands)
        out.append(cur[:cut]); cur = hang + cur[cut + 1:]
    out.append(cur); return out
# kiểm: ghép lại dòng tiếp (bỏ phần thụt thêm) phải ra đúng dòng gốc
def unwrap(parts, ind):
    return parts[0] + ''.join(' ' + p.lstrip(' ') for p in parts[1:])
CODE_W = {}
for k, bl in RAW.items():
    rows = []
    for s in bl:
        parts = wrap_line(s); assert unwrap(parts, 0) == s, (s, parts); rows.append(parts)
    CODE_W[k] = {'raw': bl, 'rows': rows, 'flat': [p for r in rows for p in r]}
assert max(len(p) for k in CODE_W for p in CODE_W[k]['flat']) <= WRAP

# ---- số liệu (tính bằng code) ----
spec = importlib.util.spec_from_file_location('trie_demo', os.path.join(CODE, 'trie_demo.py')); td = importlib.util.module_from_spec(spec); spec.loader.exec_module(td)
words = list(td.WORDS); assert words == ["car", "card", "care", "cart", "cat", "do", "dog", "done"]
t = td.Trie(); [t.insert(w) for w in words]
chars = sum(map(len, words)); assert (len(words), chars, t.node_count) == (8, 27, 13)
nodes = []
def walk(n, name, par, ch):
    nodes.append({'name': name, 'parent': par, 'ch': ch, 'is_word': n.is_word, 'kids': sorted(n.children), 'level': len(name)})
    for c in sorted(n.children): walk(n.children[c], name + c, name, c)
walk(t.root, '', None, None)
assert len(nodes) == 13
def sub(prefix): return [x['name'] for x in nodes if x['name'].startswith(prefix)]
assert len(sub('c')) == 7 and len(sub('car')) == 4 and len(sub('ca')) == 6
steps = {}
for p in ['c', 'ca', 'car', 'care']:
    nd, s = t.find_prefix_node(p); assert nd is not None and s == len(p); steps[p] = s
nd, miss = t.find_prefix_node('cx'); assert nd is None and miss == 1
assert t.autocomplete('car') == ['car', 'card', 'care', 'cart'] and t.autocomplete('ca') == ['car', 'card', 'care', 'cart', 'cat']
node_ca, _ = t.find_prefix_node('ca'); node_car, _ = t.find_prefix_node('car')
assert (not node_ca.is_word) and node_car.is_word and len(node_car.children) > 0
# hai tập bộ nhớ: lấy từ chính output.txt (đã assert trùng chạy lại)
import string
shared = ['pre' + c for c in string.ascii_lowercase]; st = td.Trie(); [st.insert(w) for w in shared]
assert (len(shared), sum(map(len, shared)), st.node_count) == (26, 104, 30)
import random
r2 = random.Random(7); uniq = sorted({''.join(r2.choice(string.ascii_lowercase) for _ in range(10)) for _ in range(1000)})
ut = td.Trie(); [ut.insert(w) for w in uniq]
assert (len(uniq), sum(map(len, uniq)), ut.node_count) == (1000, 10000, 8509)
rnd = random.Random(12); big = sorted({''.join(rnd.choice('abc') for _ in range(rnd.randint(1, 8))) for _ in range(2000)})
assert len(big) == 973 and set(''.join(big)) == set('abc') and min(map(len, big)) == 1 and max(map(len, big)) == 8
PREF9 = ["a", "ab", "abc", "ca", "cab", "bbb", "cccc", "zzz", ""]; assert len(PREF9) == 9
bt = td.Trie(); [bt.insert(w) for w in big]
for p in PREF9: assert bt.autocomplete(p) == td.autocomplete_scan(big, p) == td.autocomplete_bisect(big, p)
assert 'words: 973 nodes: 1548 chars: 6133' in ref and 'shared-prefix set: words 26 chars 104 nodes 30' in ref and 'random 10-letter words: words 1000 chars 10000 nodes 8509' in ref
J = {
 'py': 'Python 3.9.6', 'words': words, 'matches': t.autocomplete('car'), 'ca_result': t.autocomplete('ca'),
 'nodes': nodes, 'n_words': len(words), 'n_chars': chars, 'n_nodes': t.node_count, 'sub_c': len(sub('c')), 'sub_car': len(sub('car')), 'sub_ca': len(sub('ca')),
 'steps': steps, 'miss_steps': miss, 'code': CODE_W,
 'shared': {'words': 26, 'chars': 104, 'nodes': 30}, 'rand': {'words': 1000, 'chars': 10000, 'nodes': 8509},
 'ratio_shared': 30 / 104, 'ratio_rand': 8509 / 10000, 'bis': {'words': len(big), 'prefixes': len(PREF9)},
}
json.dump(J, open(os.path.join(V, 'onscreen.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('onscreen.json OK (chạy lại trie_demo.py, assert khớp output.txt): 13 node, sub c/ca/car =', J['sub_c'], J['sub_ca'], J['sub_car'], '| tỉ lệ', round(J['ratio_shared'], 3), round(J['ratio_rand'], 3))
print({k: len(v['flat']) for k, v in CODE_W.items()}, 'dòng sau xuống dòng')
