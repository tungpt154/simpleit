"""onscreen_sec06.py — SEC-06: tính bằng CODE mọi chuỗi/số hiện trên hình (không gõ tay), có assert; chạy lại đoạn code hiển thị.
Chạy: python3 research/code/onscreen_sec06.py   (KHÔNG dùng -I: cryptography nằm ở user site-packages)
Ra : video/onscreen.json  (digest rút gọn, 64 ô, 63/64, ô khớp, token 20 ký tự đầu, đoạn code đã chia dòng, kết quả chạy lại)
Token Fernet khác nhau mỗi lần chạy (IV ngẫu nhiên): lần đầu tạo bằng encrypt thật rồi GIỮ trong onscreen.json (FORCE_TOKENS=1 để tạo lại)."""
import base64, hashlib, json, os, subprocess, sys, tempfile
HERE = os.path.dirname(os.path.abspath(__file__)); EP = os.path.dirname(os.path.dirname(HERE))
OUTJ = os.path.join(EP, 'video', 'onscreen.json')
old = json.load(open(OUTJ)) if os.path.exists(OUTJ) else {}
R = {}
# ---- 1. hash ----
h = lambda b: hashlib.sha256(b).hexdigest()
d_hello, d_hellp, d_long = h(b'hello'), h(b'hellp'), h(b'x' * 1_000_000)
assert d_hello == '2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824'      # khớp output.txt / storyboard
assert d_hellp == 'fdd7585e08c4e2afd71dcabdb4636c89d557a3f42db9e2040c8bbd1708aa4ce7'
assert len(d_hello) == len(d_hellp) == len(d_long) == 64 and len(b'hello') == 5
SHORT = 12
R['digest_short'] = d_hello[:SHORT] + '...'; R['digest_short_hellp'] = d_hellp[:SHORT] + '...'
assert R['digest_short'] == '2cf24dba5fb0...' and R['digest_short_hellp'] == 'fdd7585e08c4...'
R['hex_hello'], R['hex_hellp'], R['hex_long'] = d_hello, d_hellp, d_long      # chỉ dùng để tô 64 ô trừu tượng (không in thành chữ)
diff = [i for i in range(64) if d_hello[i] != d_hellp[i]]; same = [i for i in range(64) if d_hello[i] == d_hellp[i]]
assert len(diff) == 63 and len(same) == 1, (len(diff), same)
i0 = same[0]; R['diff_count'] = len(diff); R['same_index'] = i0; R['same_row'] = i0 // 8 + 1; R['same_col'] = i0 % 8 + 1   # hàng/cột tính từ 1
R['same_char'] = d_hello[i0]; assert d_hellp[i0] == d_hello[i0]
R['diff_label'] = f'{len(diff)}/64 ký tự khác'
R['size_rows'] = ['5 byte → 64 hex', '1.000.000 byte → 64 hex']
print('hash: digest_short', R['digest_short'], '| khác', len(diff), '| ô khớp: chỉ số', i0, '= hàng', R['same_row'], 'cột', R['same_col'], '(storyboard đếm tay: ô 45, hàng 6 cột 6)')
# ---- 2. đoạn code hiển thị (đã chia dòng ≤ 27 ký tự), chạy lại bằng python3 ----
CODE_HASH = ['import hashlib', 'h = hashlib.sha256', 'h(b"hello").hexdigest()', '# ' + R['digest_short'], 'h(b"hellp").hexdigest()', '# ' + R['digest_short_hellp']]
CODE_FERNET = ['from cryptography import (', '    fernet)', 'k = (fernet.Fernet', '     .generate_key())', 'f = fernet.Fernet(k)', 't = f.encrypt(b"hello")', "f.decrypt(t)  # b'hello'"]
CODE_PIP = 'pip install cryptography'
for L in CODE_HASH + CODE_FERNET + [CODE_PIP, '# 2cf24dba5fb0...']: assert len(L) <= 27, (L, len(L))
run = lambda src: subprocess.run([sys.executable, '-c', src], capture_output=True, text=True)
# hash: dòng `h(...)` dùng như hiển thị; in ra và so với chú thích trên hình
src = '\n'.join([CODE_HASH[0], CODE_HASH[1], 'print(' + CODE_HASH[2] + ')', 'print(' + CODE_HASH[4] + ')'])
p = run(src); assert p.returncode == 0, p.stderr
o = p.stdout.split(); assert o[0].startswith(R['digest_short'][:-3]) and o[1].startswith(R['digest_short_hellp'][:-3]), o
# fernet: ghép ĐÚNG văn bản trên hình (các dòng nối nguyên văn); thêm print / except ngoài phần hiển thị
fer = '\n'.join(CODE_FERNET[:6]).replace('\n    fernet)', '\n    fernet)')
src = fer + '\nprint(f.decrypt(t))\n' + 'from cryptography.fernet import InvalidToken\ng = fernet.Fernet(fernet.Fernet.generate_key())\ntry:\n    g.decrypt(t)\nexcept InvalidToken:\n    print("InvalidToken")\n'
p = run(src); assert p.returncode == 0, p.stderr
assert p.stdout.split('\n')[:2] == ["b'hello'", 'InvalidToken'], p.stdout
R['fernet_run'] = p.stdout.split('\n')[:2]
# xác nhận dòng 7 hiển thị cũng là biểu thức hợp lệ: `f.decrypt(t)  # b'hello'`
p = run(fer + '\nassert ' + CODE_FERNET[6].split('#')[0].strip() + " == b'hello'\n"); assert p.returncode == 0, p.stderr
import cryptography
R['versions'] = {'python': sys.version.split()[0], 'cryptography': cryptography.__version__}
R['code_hash'], R['code_fernet'], R['code_pip'] = CODE_HASH, CODE_FERNET, CODE_PIP
# ---- 3. token: 20 ký tự đầu của hai token THẬT (cùng key, cùng plaintext) ----
from cryptography.fernet import Fernet, InvalidToken
if old.get('tok_a') and not os.environ.get('FORCE_TOKENS'): R['tok_a'], R['tok_b'] = old['tok_a'], old['tok_b']
else:
    k = Fernet(Fernet.generate_key()); a, b = k.encrypt(b'hello'), k.encrypt(b'hello')
    assert a != b and k.decrypt(a) == k.decrypt(b) == b'hello'; R['tok_a'], R['tok_b'] = a[:20].decode() + '...', b[:20].decode() + '...'
assert R['tok_a'] != R['tok_b'] and R['tok_a'].startswith('gAAAAAB') and R['tok_b'].startswith('gAAAAAB') and len(R['tok_a']) == 23
assert R['tok_a'][:20] != R['tok_b'][:20], 'hai chuỗi 20 ký tự đầu phải khác nhau (m7)'
R['tok_diff_from'] = next(i for i in range(20) if R['tok_a'][i] != R['tok_b'][i]) + 1
R['token_short'] = 'gAAAA...'
print('token:', R['tok_a'], R['tok_b'], '| khác từ ký tự thứ', R['tok_diff_from'])
# ---- 4. base64 ----
R['b64'] = base64.b64encode(b'hello').decode(); assert R['b64'] == 'aGVsbG8=' and base64.b64decode(R['b64']) == b'hello'
# ---- 5. nhãn chữ đã duyệt (delta fact-check m5, m6) ----
R['hash_no_back'] = '✗ không có phép giải ngược'; R['res_bad'] = '✗ không khớp'
json.dump(R, open(OUTJ, 'w'), ensure_ascii=False, indent=1)
print('ok ->', OUTJ)
