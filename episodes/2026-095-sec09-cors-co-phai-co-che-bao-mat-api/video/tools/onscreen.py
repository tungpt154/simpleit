"""onscreen.py — SEC-09: chuỗi code/lệnh/kết quả hiện trên hình, TÍNH bằng code từ research/code/ (không gõ tay) + assert + chạy lại thật.
Chạy: python3 -I video/tools/onscreen.py   (chỉ thư viện chuẩn; cần curl)
Vào : research/code/onscreen_sec09.py (đoạn code lên hình) · research/code/demo.py (Handler server demo, dữ liệu giả) · `curl -V`
Ra  : video/onscreen.json { curl_label, cmd_curl[3], code_a[4], code_b[7], out_body, status_401, res_body, ... }
Chạy lại: (1) onscreen_sec09.py bằng `python3 -I` → in b'{}' (assert nội bộ); (2) lệnh curl ĐÃ CHIA 3 DÒNG bằng `\\` (chính văn bản hiện trên hình, PORT thay cổng thật) vào /public với Origin other.example."""
import json, os, re, subprocess, sys, threading
HERE = os.path.dirname(os.path.abspath(__file__)); V = os.path.dirname(HERE); EP = os.path.dirname(V)
RC = os.path.join(EP, 'research', 'code')
src = open(os.path.join(RC, 'onscreen_sec09.py'), encoding='utf-8').read().split('\n')
# 1) chạy lại đoạn code lên hình, đúng như storyboard
r = subprocess.run([sys.executable, '-I', os.path.join(RC, 'onscreen_sec09.py')], capture_output=True, text=True, check=True)
out_body = r.stdout.strip(); assert out_body == "b'{}'", out_body
# 2) trích đoạn: không gõ lại
def find(prefix, start=0):
    for i in range(start, len(src)):
        if src[i].startswith(prefix): return i
    raise AssertionError(prefix)
iA = find('A = '); iB = find('B = '); iS = find('    x.send_header('); iQ = find('q = u.Request('); iR = find('d = u.urlopen'); iP = find('print(d)')
A_line, B_line = src[iA], src[iB]
code_a = [A_line] + [l[4:] for l in src[iS:iS + 3]]                     # 4 dòng; bỏ 4 khoảng trắng của thân do_GET
code_b = [B_line] + src[iQ:iR + 1] + [src[iP] + '   # ' + out_body]      # 7 dòng
assert code_a == ['A = "http://app.example"', 'x.send_header(', '  "Access-Control-"', '  "Allow-Origin", A)'], code_a
assert code_b == ['B = "http://other.example"', 'q = u.Request(', '  "http://127.0.0.1:%d"', '  % S.server_port,',
                  '  headers={"Origin": B})', 'd = u.urlopen(q).read()', "print(d)   # b'{}'"], code_b
assert all(len(l) <= 27 for l in code_a + code_b), [l for l in code_a + code_b if len(l) > 27]
ORIGIN_A = re.match(r'A = "(.*)"$', A_line).group(1); ORIGIN_B = re.match(r'B = "(.*)"$', B_line).group(1)
assert (ORIGIN_A, ORIGIN_B) == ('http://app.example', 'http://other.example')
# 3) lệnh curl: 3 dòng, shell hợp lệ nhờ '\'
cmd = ['curl -H \\', f' "Origin: {ORIGIN_B}" \\', ' http://127.0.0.1:PORT/public']
assert max(len(l) for l in cmd) == 33, [len(l) for l in cmd]
# 4) chạy thật lệnh đã chia dòng vào server demo (Handler của demo.py; dữ liệu giả)
code = open(os.path.join(RC, 'demo.py'), encoding='utf-8').read(); ns = {'__name__': 'demo_head'}; exec(code.split('def browser_exposes')[0], ns)
from http.server import HTTPServer
S = HTTPServer(('127.0.0.1', 0), ns['Handler']); threading.Thread(target=S.serve_forever, daemon=True).start()
port = S.server_address[1]
def sh(text): return subprocess.run(['sh', '-c', text], capture_output=True, text=True, check=True).stdout.replace('\r', '')
real = '\n'.join(cmd).replace('PORT', str(port)).replace('curl -H', 'curl -s -i -H', 1)
res = sh(real); head, _, body1 = res.partition('\n\n')
assert head.startswith('HTTP/1.0 200'), head; assert f'Access-Control-Allow-Origin: {ORIGIN_A}' in head; res_body = body1.strip()
assert res_body == '{"data": "du lieu gia"}', res_body
r2 = sh(f'curl -s -i -H "Origin: {ORIGIN_A}" http://127.0.0.1:{port}/private').replace('\r', ''); assert r2.startswith('HTTP/1.0 401'), r2[:40]
status_401 = r2.split()[1]; assert status_401 == '401'
r3 = sh(f'curl -s -i -H "Authorization: Bearer {ns["TOKEN"]}" http://127.0.0.1:{port}/private'); assert r3.startswith('HTTP/1.0 200') and '(gia)' in r3
S.shutdown()
ver = subprocess.run(['curl', '-V'], capture_output=True, text=True).stdout.split('\n')[0]; m = re.match(r'curl (\d+\.\d+\.\d+) ', ver); assert m and m.group(1) == '8.7.1', ver
assert sys.version_info[0] == 3
J = {'curl_label': f'curl {m.group(1)}, chạy thật trên máy local', 'cmd_curl': cmd, 'code_a': code_a, 'code_b': code_b, 'out_body': out_body,
     'res_body': res_body, 'status_401': status_401, 'origin_a': ORIGIN_A, 'origin_b': ORIGIN_B, 'python_major': sys.version_info[0]}
json.dump(J, open(os.path.join(V, 'onscreen.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('onscreen.json OK | curl', m.group(1), '| chạy lại lệnh 3 dòng: 200 + ACAO app.example + body', res_body, '| /private không token:', status_401, '| code_a', len(code_a), 'dòng, code_b', len(code_b), 'dòng, dòng dài nhất', max(map(len, code_a + code_b)))
