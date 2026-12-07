"""onscreen_authz.py — SEC-04: tính MỌI chuỗi code/kết quả hiện trên hình từ snippet.py (không gõ tay), có assert đối chiếu snippet-output.txt.
Chạy: python3 research/code/onscreen_authz.py   → ghi video/onscreen.json (video/tools/build.sh gọi lại mỗi lần dựng).
Chuẩn hoá trình bày (không đổi ký tự): bỏ khoảng trắng canh lề trước '->'; hai dòng output > 27 ký tự ngắt làm hai dòng tại '->'."""
import inspect, json, os, re, runpy, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__)); EP = os.path.dirname(os.path.dirname(HERE))
sys.dont_write_bytecode = True
ns = runpy.run_path(os.path.join(HERE, 'snippet.py'), run_name='snippet')   # chỉ nạp hàm; khối __main__ không chạy
login, get_doc_sai, get_doc, handle = (ns[k] for k in ('login', 'get_doc_sai', 'get_doc', 'handle'))
# 1) output thật: chạy snippet.py, so với snippet-output.txt đã lưu
real = subprocess.run([sys.executable, os.path.join(HERE, 'snippet.py')], capture_output=True, text=True, check=True).stdout.splitlines()
saved = open(os.path.join(HERE, 'snippet-output.txt'), encoding='utf-8').read().splitlines()
assert real == saved, ('snippet-output.txt không khớp lần chạy thật', real, saved)
assert real[-1] == 'ALL ASSERTS PASSED' and len(real) == 7
norm = lambda s: re.sub(r'\s*->', ' ->', s)
O = [norm(l) for l in real[:6]]
# 2) chuỗi tính bằng hàm, phải trùng output đã chuẩn hoá
an = login('an', 'pw-an')
computed = [f"login an -> {an!r}", f"login an, sai pw -> {login('an', 'sai')}", f"get_doc_sai(an,2) -> {get_doc_sai(an, 2)}",
            "get_doc(an,2) -> PermissionError", f"handle sai pw -> {handle('an', 'sai', 1)}", f"handle an, doc 2 -> {handle('an', 'pw-an', 2)}"]
try: get_doc(an, 2); raise AssertionError('phải bị từ chối')
except PermissionError: pass
assert computed == O, (computed, O)
assert login('an', 'sai') is None and get_doc_sai(an, 2) == 'ghi chu Binh' and handle('an', 'sai', 1) == 401 and handle('an', 'pw-an', 2) == 403
def split_arrow(s):   # ngắt tại '->' (nội dung ký tự không đổi): 'a -> b' → ['a', '  -> b']
    a, b = s.split(' -> ', 1); return [a, '  -> ' + b]
code = lambda f: [l.rstrip() for l in inspect.getsource(f).rstrip('\n').split('\n')]
ON = {
 'code_login': code(login), 'code_bad': code(get_doc_sai), 'code_good': code(get_doc),
 'slip_login_ok': [O[0]], 'slip_login_bad': [O[1]],
 'hook_slip': [O[0]] + split_arrow(O[2]),
 'slip_bad': split_arrow(O[2]), 'slip_good': split_arrow(O[3]),
 'slip_401': [O[4]], 'slip_403': [O[5]],
}
for k, L in ON.items():
    for l in L: assert len(l) <= 27, (k, l, len(l))
    assert all('\t' not in l for l in L)
# kiểm lại: ghép dòng ngắt = output chuẩn hoá (chỉ khác khoảng trắng quanh ->)
assert re.sub(r'\s+', ' ', ' '.join(ON['slip_bad'])) == O[2] and re.sub(r'\s+', ' ', ' '.join(ON['slip_good'])) == O[3]
assert ON['code_login'] == ['def login(name, pw):', '  u = USERS.get(name)', '  if u and u[0] == pw:', '    return (name, u[1])', '  return None']
assert len(ON['code_good']) == 7 and ON['code_bad'] == ['def get_doc_sai(user, i):', '  return DOCS[i][1]']
out = os.path.join(EP, 'video', 'onscreen.json'); os.makedirs(os.path.dirname(out), exist_ok=True)
json.dump(ON, open(out, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('OK onscreen.json', {k: len(v) for k, v in ON.items()}); [print('  ', l) for k in ('hook_slip', 'slip_bad', 'slip_good') for l in ON[k]]
