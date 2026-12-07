"""onscreen_sec05.py — SEC-05: mọi chuỗi/số hiện trên hình tính bằng code từ output.txt (mục Python 3.9.6) và demo.py. Có assert.
Chạy: python3 -I research/code/onscreen_sec05.py   → video/onscreen.json
KHÔNG chạy lại demo.py (salt ngẫu nhiên → hex đổi); hex lấy từ output.txt đã ghi."""
import json, os, re
HERE = os.path.dirname(os.path.abspath(__file__)); EP = os.path.dirname(os.path.dirname(HERE))
txt = open(os.path.join(HERE, 'output.txt'), encoding='utf-8').read()
src = open(os.path.join(HERE, 'demo.py'), encoding='utf-8').read()
# --- mục "### 3.9.6" của output.txt (tới mục kế tiếp)
m = re.search(r'^### 3\.9\.6 [^\n]*\((\d{4}-\d\d-\d\d)\)\n(.*?)(?=^### |\Z)', txt, re.S | re.M)
assert m, 'không thấy mục 3.9.6 trong output.txt'
DATE, sec = m.group(1), m.group(2)
assert DATE == '2026-12-07'
plain = re.findall(r'^  (\w+)\s+\| (Summer2026!)$', sec.split('DB salt + hash')[0], re.M)
assert plain == [('alice', 'Summer2026!'), ('bob', 'Summer2026!')], plain
hd = re.search(r'DB salt \+ hash \(pbkdf2-sha256, (\d+) lan lap\):', sec); assert hd and int(hd.group(1)) == 600000
rows = re.findall(r'^  (\w+)\s+\| salt=([0-9a-f]{8})\.\.\. \| hash=([0-9a-f]{16})\.\.\.$', sec, re.M)
assert rows == [('alice', '98fa271c', '0a41e789cb3fc389'), ('bob', '33fedfdf', '7907787ca0561653')], rows
assert rows[0][1] != rows[1][1] and rows[0][2] != rows[1][2]          # salt khác, hash khác
# --- demo.py: ITER và dòng pbkdf2_hmac (nguồn của đoạn code trên hình)
assert re.search(r'^ITER = 600_000\b', src, re.M)
assert 'dk = hashlib.pbkdf2_hmac("sha256", password.encode("utf-8"), salt, ITER)' in src
assert 'plain_db = {"alice": "Summer2026!", "bob": "Summer2026!"}' in src
code = ['dk = hashlib.pbkdf2_hmac(', '    "sha256", pw_bytes,', '    salt, 600_000)']   # pw_bytes thay password.encode("utf-8"), 600_000 thay ITER (trích đoạn, đã ghi ở fact-check mục 17)
assert max(len(l) for l in code) <= 27
iters = f'{int(hd.group(1)):,}'; assert iters == '600,000'
width = max(len(u) for u, _ in plain)
out = {
  'date': DATE,
  'plain': [f'{u.ljust(width)} | {p}' for u, p in plain],            # 'alice | Summer2026!' · 'bob   | Summer2026!'
  'salthash': [{'user': u, 'salt': f'salt={s}...', 'hash': f'hash={h}...'} for u, s, h in rows],
  'code': code,
  'iterLine': f'{iters} lần lặp · OWASP, đọc {DATE}',
  'dateLine': f'Theo OWASP, đọc {DATE}',
}
assert out['plain'] == ['alice | Summer2026!', 'bob   | Summer2026!']
json.dump(out, open(os.path.join(EP, 'video', 'onscreen.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('onscreen.json OK', json.dumps(out, ensure_ascii=False))
