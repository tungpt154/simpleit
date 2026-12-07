"""onscreen_csrf.py — tính CHUỖI TRÊN HÌNH của SEC-03 bằng code (không gõ tay) và kiểm bằng assert.

Chạy: python3 research/code/onscreen_csrf.py   (Python 3.9+, chỉ thư viện chuẩn)
Ra  : video/onscreen.json  { code: {s3, s4, s5}, res: {...}, maxlen }

Các khối code S3/S4/S5 trên hình là BẢN RÚT GỌN của demo.py (đổi tên biến cho ngắn, bỏ gán số dư theo từng người dùng,
S4 chia điều kiện thành hai `if`, S5 đổi TRUSTED_ORIGIN -> OK). Ở đây mỗi khối được chạy thật trong một hàm
bọc (có thêm dòng kiểm session / trừ tiền / return 200 quanh khối S5, vì hình chỉ hiện phần cốt lõi), rồi so với
demo.py (transfer_cookie_only / transfer_with_token / transfer_with_origin) trên cùng bộ đầu vào.
"""
import contextlib, hmac, io, json, os, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__)); EP = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, HERE)
with contextlib.redirect_stdout(io.StringIO()):
    import demo                                   # demo.py tự assert khi import (ALL ASSERTS PASSED)

# demo.py chạy độc lập phải cho đúng output.txt đã lưu
ran = subprocess.run([sys.executable, '-I', os.path.join(HERE, 'demo.py')], capture_output=True, text=True, check=True).stdout
assert ran == open(os.path.join(HERE, 'output.txt'), encoding='utf-8').read(), 'output.txt khác kết quả demo.py'

# ---------- các khối code trên hình (đúng từng dòng; dòng trống không có) ----------
S3 = ['# SAI: chi tin cookie',
      's = SESSIONS.get(cookie)',
      'if s is None: return 401',
      'balance -= amount',
      'return 200']
S4 = ['# DUNG: them CSRF token',
      's = SESSIONS.get(cookie)',
      'if s is None: return 401',
      'if not token:',
      '    return 403',
      'if not hmac.compare_digest(',
      '    token, s["csrf"]):',
      '    return 403',
      'balance -= amount',
      'return 200']
S5 = ['# Lop bo sung: Origin',
      'if req.get("origin") != OK:',
      '    return 403']
MAXLEN = 27
for name, blk in (('S3', S3), ('S4', S4), ('S5', S5)):
    for ln in blk:
        assert len(ln) <= MAXLEN, (name, len(ln), ln)
        assert ln.isascii(), (name, ln)
assert max(len(l) for l in S4) == MAXLEN == len('if not hmac.compare_digest(')

# ---------- chạy thật ----------
BAL = {'v': 100}
def compile_block(lines, pre=(), post=()):
    body = list(pre) + [l for l in lines if not l.lstrip().startswith('#') or True] + list(post)
    src = 'def f(cookie, token, amount, req=None):\n    global balance\n' + ''.join('    ' + l + '\n' for l in body)
    ns = {'SESSIONS': demo.SESSIONS, 'hmac': hmac, 'OK': demo.TRUSTED_ORIGIN, 'balance': 100}
    exec(compile(src, '<onscreen>', 'exec'), ns)
    return ns
F3 = compile_block(S3)
F4 = compile_block(S4)
F5 = compile_block(S5, pre=['s = SESSIONS.get(cookie)', 'if s is None: return 401'], post=['balance -= amount', 'return 200'])

sid, tok = demo.sid, demo.token
real = {'cookie': sid, 'token': tok, 'origin': demo.TRUSTED_ORIGIN, 'amount': 10}
forged = {'cookie': sid, 'token': None, 'origin': 'https://other.example', 'amount': 50}
def call(ns, r):
    return ns['f'](r.get('cookie'), r.get('token'), r.get('amount'), r)

# S3: cookie-only
F3['balance'] = 100
res = {}
res['s3_real'] = call(F3, real); res['s3_forged'] = call(F3, forged)
assert (res['s3_real'], res['s3_forged']) == (200, 200)
assert F3['balance'] == 40, F3['balance']
res['s3_balance'] = '100 → %d' % F3['balance']
assert res['s3_balance'] == '100 → 40'

# S4: token. Các ca: forged (token=None), wrong, real, và token='' ; token=None KHÔNG được ném TypeError
F4['balance'] = 100
res['s4_forged'] = call(F4, forged)                                     # token=None
res['s4_wrong'] = call(F4, {**forged, 'token': 'doan-bua'})
res['s4_real'] = call(F4, real)
assert (res['s4_forged'], res['s4_wrong'], res['s4_real']) == (403, 403, 200)
assert F4['balance'] == 90
try:
    r_none = F4['f'](sid, None, 5, {})
except TypeError as e:                                                    # pragma: no cover
    raise AssertionError('token=None ném TypeError: ' + str(e))
assert r_none == 403
assert F4['f'](sid, '', 5, {}) == 403
assert F4['f'](None, tok, 5, {}) == 401
assert F4['balance'] == 90

# S5: origin
F5['balance'] = 100
res['s5_forged'] = call(F5, forged)
res['s5_nohdr'] = call(F5, {'cookie': sid, 'amount': 50})              # thiếu Origin
res['s5_real'] = call(F5, real)
assert (res['s5_forged'], res['s5_nohdr'], res['s5_real']) == (403, 403, 200)
assert F5['balance'] == 90

# ---------- khớp với demo.py trên cùng đầu vào ----------
cases = [real, forged, {**forged, 'token': 'doan-bua'}, {**forged, 'token': ''}, {'cookie': sid, 'amount': 50},
         {'cookie': None, 'token': tok, 'amount': 1}, {**real, 'origin': 'https://other.example'}]
for c in cases:
    for ns, fn in ((F3, demo.transfer_cookie_only), (F4, demo.transfer_with_token), (F5, demo.transfer_with_origin)):
        demo.BALANCES['alice'] = 100; ns['balance'] = 100
        a = call(ns, c); b = fn(c)
        assert a == b, (fn.__name__, c, a, b)
        assert ns['balance'] == demo.BALANCES['alice'], (fn.__name__, c)

# nhãn hiện trên hình (đúng nguyên văn nhãn của output.txt: "cookie_only real", "token forged", ... đã rút gọn)
want = open(os.path.join(HERE, 'output.txt'), encoding='utf-8').read()
for key, line in (('s3_real', 'cookie_only  real  : 200'), ('s3_forged', 'cookie_only  forged: 200'), ('s4_forged', 'token        forged: 403'),
                  ('s4_wrong', 'token        wrong : 403'), ('s4_real', 'token        real  : 200'), ('s5_forged', 'origin       forged: 403'),
                  ('s5_nohdr', 'origin       no hdr: 403')):
    assert line.split(': ')[1] == str(res[key]) and line in want, (key, line)
assert 'balance after cookie_only (100-10-50): 40' in want

onscreen = {
    'code': {'s3': S3, 's4': S4, 's5': S5},
    'res': {
        's3': ['real: %d' % res['s3_real'], 'forged: %d' % res['s3_forged'], 'balance: ' + res['s3_balance']],
        's4': ['forged: %d' % res['s4_forged'], 'wrong: %d' % res['s4_wrong'], 'real: %d' % res['s4_real']],
        's5': ['forged: %d' % res['s5_forged'], 'no hdr: %d' % res['s5_nohdr']],
    },
    'maxlen': max(len(l) for b in (S3, S4, S5) for l in b),
}
out = os.path.join(EP, 'video', 'onscreen.json')
os.makedirs(os.path.dirname(out), exist_ok=True)
json.dump(onscreen, open(out, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('onscreen_csrf.py: OK ->', out)
print(json.dumps(onscreen['res'], ensure_ascii=False))
