"""onscreen_xss.py - tính MỌI chuỗi code/terminal hiện trên hình của SEC-02 (XSS) từ nguồn, có assert; không gõ tay.
Nguồn: demo.py (hàm render_bad/render_good thật), output.txt (Python 3.9.6), script.vi.md mục "Code trên màn hình".
Ra: video/onscreen.json  {code_sai, code_dung, t1_in, t1_sai, t1_dung, t2_in, t2_sai, ...} (mỗi mục là danh sách dòng đã ngắt).
Ngắt dòng chỉ để vừa khung: nối các dòng (bỏ dấu ↪ và khoảng thụt dòng nối) phải ra đúng chuỗi gốc.
Chạy: python3 -I research/code/onscreen_xss.py   (chỉ thư viện chuẩn; Python 3.9+)"""
import importlib.util, json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); EP = os.path.dirname(os.path.dirname(HERE))
spec = importlib.util.spec_from_file_location('demo', os.path.join(HERE, 'demo.py')); demo = importlib.util.module_from_spec(spec); spec.loader.exec_module(demo)
OUT = open(os.path.join(HERE, 'output.txt'), encoding='utf-8').read().splitlines()
SCRIPT = open(os.path.join(EP, 'script.vi.md'), encoding='utf-8').read()
MAXC = 29                                    # ô tối đa mỗi dòng (36 px mono, khung chữ 640 px)
CONT = '↪'                              # dấu ngắt dòng do phim thêm; không thuộc code

# ---- 1. terminal: dòng input/SAI/DUNG lấy từ output.txt và kiểm bằng demo.py
def out_line(prefix):   # dòng output thật, bỏ tiền tố "[n] "
    for l in OUT:
        l2 = re.sub(r'^\[\d\] ', '', l)
        if l2.startswith(prefix): return l2
    raise AssertionError(prefix)
C1, C2 = '<b>hi</b>', '<script>alert(1)</script>'
T = {}
for n, c in ((1, C1), (2, C2)):
    bad, good = demo.render_bad(c), demo.render_good(c)
    # output.txt có hai khối [1] và [2]; lấy dòng theo thứ tự xuất hiện
    idx = [i for i, l in enumerate(OUT) if l.startswith('[%d] input:' % n)][0]
    blk = OUT[idx:idx + 3]
    assert blk[0] == '[%d] input: %s' % (n, c) and blk[1] == 'SAI  : ' + bad and blk[2] == 'DUNG : ' + good, blk
    T['in%d' % n], T['sai%d' % n], T['dung%d' % n] = blk[0][4:], blk[1], blk[2]
assert T['sai1'] == 'SAI  : <p><b>hi</b></p>' and T['dung1'] == 'DUNG : <p>&lt;b&gt;hi&lt;/b&gt;</p>'
assert T['in2'] == 'input: <script>alert(1)</script>' and T['sai2'] == 'SAI  : <p><script>alert(1)</script></p>'

def brk(line, after, indent=7):
    """ngắt `line` ngay sau lần xuất hiện đầu tiên của `after` (sau tiền tố 7 ký tự); dòng nối thụt `indent` ô."""
    p = line.index(after, 7) + len(after)
    a, b = line[:p], ' ' * indent + line[p:]
    assert (a + b.lstrip(' ')) == line and max(len(a), len(b)) <= MAXC, (a, b)
    return [a, b]
ONS = {
  't1_in': [T['in1']], 't1_sai': [T['sai1']],
  't1_dung': brk(T['dung1'], '&gt;'),
  't2_in': brk(T['in2'], '<script>'), 't2_sai': brk(T['sai2'], '<script>'),
}
for k in ('t1_in', 't1_sai'): assert all(len(l) <= MAXC for l in ONS[k])

# ---- 2. code: lấy từ script.vi.md; chạy thật; so với demo.py
blocks = re.findall(r'```text\n(.*?)```', SCRIPT.split('## Code trên màn hình')[1], re.S)
assert len(blocks) == 2, len(blocks)
sai_src, dung_src = blocks[0].rstrip('\n'), blocks[1].rstrip('\n')
ns = {}; exec(sai_src, ns)
assert ns['render'](C1) == demo.render_bad(C1) and ns['render'](C2) == demo.render_bad(C2)
ns = {}; exec(dung_src, ns)
assert ns['render'](C1) == demo.render_good(C1) and ns['render'](C2) == demo.render_good(C2)
def split_code(src):
    lines = []
    for l in src.split('\n'):
        if len(l) <= MAXC: lines.append(l); continue
        p = l.index('{')                   # ngắt trước biểu thức f-string
        a, b = l[:p], '  ' + ' ' * (len(l) - len(l.lstrip(' '))) + CONT * 0 + l[p:]
        lines += [a, CONT + b]             # dòng nối: dấu ↪ rồi thụt = thụt gốc + 2
        assert len(a) <= MAXC and len(b) + 1 <= MAXC + 1, (a, b)
    return lines
def rejoin(lines):
    out = ''
    for l in lines:
        out += l[1:].lstrip(' ') if l.startswith(CONT) else (('\n' if out else '') + l)
    return out
ONS['code_sai'], ONS['code_dung'] = split_code(sai_src), split_code(dung_src)
assert rejoin(ONS['code_sai']) == sai_src and rejoin(ONS['code_dung']) == dung_src
assert ONS['code_sai'][2] == '    return f"<p>{c}</p>"'
assert len(ONS['code_dung']) == 5 and ONS['code_dung'][3] == '    return f"<p>' and ONS['code_dung'][4].startswith(CONT + '      {html.escape(c)}')
for k in ('code_sai', 'code_dung'): assert all(len(l.lstrip(CONT)) + (1 if l.startswith(CONT) else 0) <= MAXC for l in ONS[k]), ONS[k]
# nối các dòng ngắt của terminal phải ra đúng chuỗi gốc
for k, whole in (('t1_dung', T['dung1']), ('t2_in', T['in2']), ('t2_sai', T['sai2'])):
    assert ''.join([ONS[k][0], ONS[k][1].lstrip(' ')]) == whole, k
# html.escape thật cho khung kết (#42) và các cặp thay thế (#24)
import html
assert html.escape('<') == '&lt;' and html.escape('>') == '&gt;'
ONS['esc_call'] = 'html.escape(c)'; ONS['lt'] = [html.escape('<'), '<']; ONS['gt'] = [html.escape('>'), '>']
assert 'html.escape(c)' in dung_src
json.dump(ONS, open(os.path.join(EP, 'video', 'onscreen.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('onscreen.json OK:', {k: len(v) if isinstance(v, list) else v for k, v in ONS.items()})
for k in ('code_sai', 'code_dung', 't1_dung', 't2_in', 't2_sai'): print(k, ONS[k])
