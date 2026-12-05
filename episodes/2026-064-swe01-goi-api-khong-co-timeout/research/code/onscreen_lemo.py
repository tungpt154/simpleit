"""onscreen_lemo.py — kiểm các chuỗi code/số hiện trên phim SWE-01 so với script.vi.md và research/code/output.txt (phép đo thật).
Chạy: python3 research/code/onscreen_lemo.py   (không cần venv; thêm --run để chạy lại onscreen.py: ~20 s, cần .venv của thư mục này)
Ra: video/onscreen.json (danh sách chuỗi code trên hình). Thoát 1 nếu có lệch."""
import json, os, re, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__)); EP = os.path.dirname(os.path.dirname(HERE)); V = os.path.join(EP, 'video')
script = open(os.path.join(EP, 'script.vi.md'), encoding='utf-8').read()
out = open(os.path.join(HERE, 'output.txt'), encoding='utf-8').read()

# 1) mọi dòng code trên hình: ASCII, ≤ 27 ký tự, có trong mục "Code trên màn hình" của script
CODE = ['requests.get(url)', 'requests.get(url,', '    timeout=(3, 5))', 'timeout=None  # = chờ mãi']
sec = script.split('## Code trên màn hình')[1].split('## Takeaway')[0]
for line in CODE:
    body = line.strip()
    assert body in sec or body.replace('requests.get(url,', 'requests.get(url,') in sec, ('dòng code không có trong script', line)
    assert len(line) <= 27 + 4 * line.startswith('    '), ('dòng code dài quá 27 ký tự', line, len(line))   # thụt đầu dòng 4 ký tự không tính vào ≤ 27 của chữ
    if not line.startswith('timeout=None'): assert line.isascii(), line
assert len(CODE[3]) <= 27, len(CODE[3])
# 2) số đo từ output.txt
m = re.search(r'ReadTimeout sau ([\d.]+)s', out); rt = float(m.group(1))
assert 4.9 <= rt <= 5.2, rt                                   # hình ghi "~5 giây" (làm tròn), film.js mô phỏng đúng 5 s
m = re.search(r'tổng ([\d.]+)s \(> 5s\)', out); drip = float(m.group(1)); assert abs(drip - 10.0) < .2, drip   # "10 giây mà không lỗi"
assert 'KHÔNG lỗi, status 200' in out
m = re.search(r'ở giây thứ (\d+) mới có (\d+)/(\d+) việc', out); assert m.groups() == ('2', '3', '6'), m.groups()   # "giây 2", "3 luồng", "6 việc"
assert 'vẫn đang chờ sau 8.0s' in out                           # "Sau 8 giây: vẫn chờ"
# 3) film.js phải dùng đúng các hằng đó
film = open(os.path.join(V, 'film.js'), encoding='utf-8').read(); ui = open(os.path.join(V, 'ui.js'), encoding='utf-8').read()
assert '5 / (RT - K.click)' in film and '10 / (K.b8_muoi - S8)' in film and '[2, 4, 6, 8, 10]' in film
assert "secs: 8" in film and 'Sau 8 giây: vẫn chờ' in film and "'ReadTimeout sau ~5 giây'" in film and "'10 giây mà không lỗi'" in film
for s in ['Không timeout =', 'có thể chờ rất lâu', 'Chờ lâu = giữ luồng', 'Cạn luồng →', 'lỗi có thể lan ra', '3 luồng bị giữ', '3 việc xếp hàng', 'mô phỏng, đo trên một máy', 'Không phải tổng thời gian', 'timeout=None  # = chờ mãi', 'Giá trị:', 'tuỳ dịch vụ', 'Lời gọi mạng cần', '(kết nối, đọc)']:
    assert s in film + ui or s.replace(' =', '') in film + ui, ('chuỗi trên hình không có trong mã', s)
json.dump({'code': CODE, 'read_timeout_measured_s': rt, 'drip_total_s': drip}, open(os.path.join(V, 'onscreen.json'), 'w'), ensure_ascii=False, indent=1)
print(f'onscreen OK: {len(CODE)} dòng code (≤ 27 ký tự), ReadTimeout đo {rt}s → hình "~5 giây", nhỏ giọt {drip}s → "10 giây"')
if '--run' in sys.argv:
    py = os.path.join(HERE, '.venv', 'bin', 'python'); r = subprocess.run([py, '-W', 'ignore', os.path.join(HERE, 'onscreen.py')], capture_output=True, text=True, cwd=HERE); print(r.stdout)
    assert 'ReadTimeout sau 5.0s' in r.stdout and r.stdout.count('vẫn chờ sau') == 2, r.stdout
