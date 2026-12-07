"""onscreen_sec10.py — sinh chuỗi hiển thị cho video SEC-10 BẰNG CODE (không gõ tay phần code/kết quả).
Chạy: python3 research/code/onscreen_sec10.py  -> video/onscreen.json (+ video/text.vi.json)
- Chạy demo.py, so stdout với output.txt (bỏ dòng phiên bản Python), lấy ON_SCREEN_* và kết quả thật từ output.
- Mọi dòng code <= 27 ký tự; key giả demo-key-7f3a9c21 phải khớp.
- Mọi nhãn chữ phải là chuỗi con của storyboard.md (bảng chữ trên hình)."""
import json, os, re, runpy, subprocess, sys, io, contextlib, unicodedata
HERE = os.path.dirname(os.path.abspath(__file__)); EP = os.path.dirname(os.path.dirname(HERE)); V = os.path.join(EP, 'video')
out = subprocess.run([sys.executable, os.path.join(HERE, 'demo.py')], capture_output=True, text=True, check=True).stdout
want = open(os.path.join(HERE, 'output.txt'), encoding='utf-8').read()
strip = lambda s: '\n'.join(l for l in s.splitlines() if not l.startswith('Python '))
assert strip(out) == strip(want), 'stdout demo.py khác output.txt'
with contextlib.redirect_stdout(io.StringIO()): G = runpy.run_path(os.path.join(HERE, 'demo.py'))
KEY = 'demo-key-7f3a9c21'
bad, good, rx = G['ON_SCREEN_BAD'], G['ON_SCREEN_GOOD'], G['ON_SCREEN_REGEX']
for l in bad + good + rx: assert len(l) <= 27, l
assert KEY in ''.join(bad)
line = lambda pre: next(l for l in want.splitlines() if l.startswith(pre))
res_regex = line('[BAD] key trong bundle:').split(': ', 1)[1]; assert res_regex == "['%s']" % KEY, res_regex
res_good = line('[GOOD] key trong bundle:'); assert len(res_good) == 27
res_codes = line('[GOOD] ma trang thai').split(': ', 1)[1]; assert res_codes == '[200, 200, 200, 429]'
assert G['codes'] == [200, 200, 200, 429] and G['LIMIT'] == 3
ON = {'code_bad': bad, 'code_good': good, 'code_regex': rx, 'res_regex': res_regex, 'res_good': res_good, 'res_codes': res_codes, 'codes': G['codes'], 'key': KEY}
TX = {
 'stamp_fake': 'Ví dụ giả định · key giả', 'cap_user_read': 'Người dùng của trang có thể đọc file này', 'file_name': 'app.js', 'lbl_js_bad': 'JavaScript minh hoạ (rút gọn)',
 'lbl_srv': 'Server', 'lbl_pc': 'Máy người dùng', 'lbl_dl': 'Trình duyệt tải file JavaScript về máy', 'lbl_net': 'Network trong DevTools: xem request/response', 'src_mdn': 'Nguồn: MDN',
 'chip_fake_prefix': 'chỉ tìm tiền tố giả của bài này',
 'cite_title': 'OWASP ASVS 5.0.0, mục 13.3.1', 'cite_body': 'Secret (gồm API key) không nằm trong mã nguồn hoặc build artifact', 'inf_note': 'File JavaScript gửi đi = build artifact: suy luận', 'ref_cwe': 'Tham khảo: MITRE CWE-798',
 'lbl_key_server': 'Key chỉ ở server', 'cap_env': 'Ví dụ: biến môi trường, kho quản lý secret',
 'chain_pc': 'Trình duyệt', 'chain_srv': 'Server của mình', 'chain_svc': 'Dịch vụ ngoài', 'lbl_new_file': 'File mới: không còn key',
 'need_server': 'Server cũng cần: kiểm tra quyền + giới hạn số lần gọi', 'lbl_denied': 'bị từ chối', 'lbl_limit': 'Giới hạn 3 lần/client (ví dụ giả định)', 'src_owasp5': 'Nguồn: OWASP',
 'card_public': 'Một số dịch vụ: key công khai, quyền hẹp', 'card_secret': 'Key bí mật (secret): không được công khai', 'read_docs': 'Đọc tài liệu của dịch vụ', 'limit_neq': 'Giới hạn ≠ bảo vệ tuyệt đối',
 'rm_not_enough': 'Xoá khỏi mã chưa chắc đủ', 'old_copy': 'Bản cũ có thể đã bị tải (suy luận)', 'commit_note': 'Commit còn truy cập được: GitHub Docs', 'revoke': 'Thu hồi key cũ → tạo key mới', 'src_revoke': 'Thu hồi: OWASP',
 'sum_secret': 'Key bí mật → server', 'sum_not_file': 'Không nằm trong file gửi cho người dùng', 'stamp_fake8': 'Ví dụ giả định, key giả', 'opinion': 'Theo mình: key này có được phép công khai không?', 'tts_label': 'Giọng đọc tạo bằng TTS (AI)',
}
sb = unicodedata.normalize('NFC', open(os.path.join(EP, 'storyboard.md'), encoding='utf-8').read())
for k, v in TX.items(): assert unicodedata.normalize('NFC', v) in sb, ('chữ không có trong storyboard', k, v)
assert res_good in sb and res_regex in sb
json.dump(ON, open(os.path.join(V, 'onscreen.json'), 'w'), ensure_ascii=False, indent=1)
json.dump(TX, open(os.path.join(V, 'text.vi.json'), 'w'), ensure_ascii=False, indent=1)
print('onscreen.json OK:', len(bad + good + rx), 'dòng code; res_good', res_good, '; %d nhãn' % len(TX))
