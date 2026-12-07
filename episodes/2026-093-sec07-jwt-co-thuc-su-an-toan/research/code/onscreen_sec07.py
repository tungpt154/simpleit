"""onscreen_sec07.py - SEC-07: sinh chuoi hien thi tren hinh BANG CODE (khong go tay), co assert.
Chay: python3 -I research/code/onscreen_sec07.py   -> ghi video/onscreen.json (film.js doc)
 - token 7 dong (header 2, payload 3, signature 2), dong <= 27 ky tu; "".join(rows) == token cua demo
 - the JSON 3 dong, khop output.txt [2]
 - payload sua 1 ky tu: chi so 5, W->A, dung nhu demo.py; verify(...) is False
 - code B5: tach tu snippet.py (ham verify), dong <= 27
 - khoa demo (fake-lab-key-) KHONG di vao onscreen.json
"""
import ast, json, os, re, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__)); EP = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, HERE)
import snippet as S
MAXC = 27

# 1. chay lai demo that, doi chieu output.txt (bo dong "Python x.y.z")
out_now = subprocess.run([sys.executable, '-I', os.path.join(HERE, 'demo.py')], capture_output=True, text=True, check=True).stdout
out_ref = open(os.path.join(HERE, 'output.txt'), encoding='utf-8').read()
strip = lambda s: [l for l in s.splitlines() if not l.startswith('Python ')]
assert strip(out_now) == strip(out_ref), 'demo.py khong con khop output.txt'
tok_line = next(l for l in out_ref.splitlines() if l.startswith('[1] token: '))
TOKEN = tok_line[len('[1] token: '):]

payload = {"sub": "42", "role": "user", "exp": 2000000000}
assert S.make(payload) == TOKEN
H, P, SIG = TOKEN.split('.')
NOW = 1900000000
assert S.verify(TOKEN, NOW) is True

# 2. token 7 dong: header 2 / payload 3 / signature 2; dau '.' cuoi dong cuoi cua header va payload
def split_even(s, rows):
    base, extra = divmod(len(s), rows); out = []; i = 0
    for r in range(rows):
        n = base + (1 if r < extra else 0); out.append(s[i:i + n]); i += n
    return out
hdr = split_even(H + '.', 2); pay = split_even(P + '.', 3); sig = split_even(SIG, 2)
rows = hdr + pay + sig
assert len(rows) == 7 and [len(hdr), len(pay), len(sig)] == [2, 3, 2]
assert ''.join(rows) == TOKEN, 'token ngat dong sai'
assert all(len(r) <= 22 for r in rows), [len(r) for r in rows]
ROW_KIND = ['header'] * 2 + ['payload'] * 3 + ['signature'] * 2

# 3. the JSON 3 dong (ngat tai ", " cua json.dumps) - gop lai phai == json.dumps(payload)
js = json.dumps(payload); parts = js.split(', ')
assert len(parts) == 3
json_rows = [parts[0] + ',', ' ' + parts[1] + ',', ' ' + parts[2]]
assert json_rows[0].rstrip(',') + ', ' + json_rows[1].strip().rstrip(',') + ', ' + json_rows[2].strip() == js
assert all(len(r) <= MAXC for r in json_rows)
out2 = next(l for l in out_ref.splitlines() if l.startswith('[2] payload:'))
assert "'exp': 2000000000" in out2 and "'sub': '42'" in out2 and "'role': 'user'" in out2
head_json = json.loads(S.dec(H)); assert head_json == {"alg": "HS256", "typ": "JWT"}
alg_line = '"alg": "' + head_json['alg'] + '"'

# 4. payload sua 1 ky tu: chi so 5 (W->A) nhu demo.py
IDX = 5
c = "A" if P[IDX] != "A" else "B"
assert P[IDX] == 'W' and c == 'A', (P[IDX], c)
P2 = P[:IDX] + c + P[IDX + 1:]
one = '.'.join([H, P2, SIG])
assert S.verify(one, NOW) is False
assert sum(1 for a, b in zip(P, P2) if a != b) == 1 and len(P) == len(P2) == 64
pay2 = split_even(P2, 3); payA = split_even(P, 3)       # the A/B: payload (khong dau '.')
assert ''.join(pay2) == P2 and ''.join(payA) == P and all(len(r) <= 22 for r in payA)
# vi tri ky tu bi sua: (dong, cot)
row_i = 0; k = IDX
for r in payA:
    if k < len(r): break
    k -= len(r); row_i += 1
mod_pos = [row_i, k]; assert payA[row_i][k] == 'W' and pay2[row_i][k] == 'A'

# 5. code B5: ham verify tu snippet.py
src = open(os.path.join(HERE, 'snippet.py'), encoding='utf-8').read()
tree = ast.parse(src); fn = next(n for n in tree.body if isinstance(n, ast.FunctionDef) and n.name == 'verify')
lines = src.splitlines()[fn.lineno - 1:fn.end_lineno]
assert len(lines) == 9 and all(len(l) <= MAXC for l in lines), [len(l) for l in lines]
assert max(len(l) for l in lines) == 27
code_hl = {  # chi so dong highlight theo nhip VO
    'recompute': next(i for i, l in enumerate(lines) if l.strip().startswith('want =')),
    'compare': [i for i, l in enumerate(lines) if 'compare_digest' in l or l.strip() == 'want, s)'],
    'read': next(i for i, l in enumerate(lines) if 'json.loads' in l)}
assert code_hl['recompute'] == 2 and code_hl['compare'] == [3, 4] and code_hl['read'] == 7

res = {'token': TOKEN, 'rows': rows, 'row_kind': ROW_KIND, 'json_rows': json_rows, 'alg_line': alg_line,
       'payA': payA, 'payB': pay2, 'mod_pos': mod_pos, 'mod_from': 'W', 'mod_to': 'A', 'code': lines, 'code_hl': code_hl,
       'verify_orig': S.verify(TOKEN, NOW), 'verify_mod': S.verify(one, NOW), 'row_lens': [len(r) for r in rows]}
blob = json.dumps(res, ensure_ascii=False)
assert 'fake-lab-key' not in blob and S.KEY.decode() not in blob
json.dump(res, open(os.path.join(EP, 'video', 'onscreen.json'), 'w'), ensure_ascii=False, indent=1)
print('OK: rows', res['row_lens'], '| json', [len(r) for r in json_rows], '| mod', mod_pos, '| code', [len(l) for l in lines])
