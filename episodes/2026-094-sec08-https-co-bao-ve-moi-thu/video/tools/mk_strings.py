"""mk_strings.py - chữ trên hình (mọi chuỗi in) -> ../strings.vi.json. Chuỗi code/lỗi lấy từ LINES của research/code/onscreen_sec08.py (assert), TLSv1.2 từ output.txt.
Mảng = các dòng (xuống dòng cố định). Mọi chuỗi khác khớp BẢNG CHỮ TRÊN HÌNH của storyboard.md."""
import json, os, re, runpy
H = os.path.dirname(os.path.abspath(__file__)); V = os.path.dirname(H); EP = os.path.dirname(V)
ns = runpy.run_path(os.path.join(EP, 'research', 'code', 'onscreen_sec08.py')); L = ns['LINES']
out = open(os.path.join(EP, 'research', 'code', 'output.txt'), encoding='utf8').read()
ver = re.search(r'version = (TLSv1\.2)', out).group(1); assert ver == 'TLSv1.2' and 'TLSv1.3' not in out and 'TLS 1.3' not in out
def code(*xs):
    for x in xs: assert x in L, x
    return list(xs)
S = {
 'title': ['HTTPS có bảo vệ', 'mọi thứ?'], 'tag_example': ['Ví dụ minh hoạ ·', 'máy local · Python 3'],
 'conn_card': ver + ' · kết nối OK', 'lbl_response': 'response', 'resp_card': code('<p>Hello <b>hi</b></p>')[0], 'code_A': code('tls.version()', "# 'TLSv1.2'"),
 'h2': 'HTTPS = HTTP + TLS', 'lbl_browser': 'Trình duyệt', 'lbl_server': 'Máy chủ', 'lbl_http': 'HTTP', 'lbl_tls': 'TLS',
 'threats': ['Chống nghe lén ·', 'sửa đổi · giả mạo'], 'hedge2': ['thiết kế để ngăn,', 'không phải đảm bảo tuyệt đối'], 'src2': ['Nguồn: RFC 9112 §9.7;', 'RFC 9846 (thay RFC 8446)'],
 'lbl_cert': 'chứng chỉ', 'cert_bind': ['chứng chỉ ràng buộc', 'khoá công khai với tên'], 'code_B': code('peer = tls.getpeercert()', 'peer["subject"]', '# commonName: localhost'), 'rutgon': 'rút gọn',
 'err_box': code('Hostname mismatch,', 'certificate is not valid', "for 'example.invalid'."), 'err_cap': ['Sai tên miền thì thường', 'bị báo lỗi chứng chỉ'], 'src3': ['Nguồn: RFC 9110 §4.3.3–4.3.4;', 'RFC 5280'],
 'h4': ['Chứng chỉ xác thực', 'tên miền (DV)'], 'bind4': 'khoá công khai ↔ tên miền', 'rows4': ['tên miền ✓', 'nội dung ?', 'người điều hành ?'], 'not4': ['Không nói về:', 'nội dung · người điều hành'], 'src4': "Nguồn: Let's Encrypt (2015)",
 'lbl_pipe': 'đường truyền: được bảo vệ', 'end_str': '<b>hi</b>', 'code_C': code('# server nhận được:', '# GET /?name=<b>hi</b>', '# (đã giải mã, dạng rõ)'), 'src5': 'Nguồn: RFC 9846 §1; OWASP',
 'h6': 'Lỗi ứng dụng', 'infer_note': ['Suy ra từ định nghĩa + demo,', 'không phải câu trong RFC'], 'tag_https': 'HTTPS', 'card_xss': 'XSS', 'card_authz': ['thiếu kiểm', 'quyền'],
 'out_scope': ['✗ không thuộc phạm vi', 'bảo vệ của HTTPS'], 'demo_toy': 'Demo: chỉ ứng dụng toy',
 'h7': ['sửa ở ứng dụng,', 'không phải ở TLS'], 'in7': '<b>hi</b>', 'code_D': code('html.escape(payload)', '# &lt;b&gt;hi&lt;/b&gt;'), 'ctx7': ['đúng ngữ cảnh:', 'trong thân trang HTML'],
 's1': ['HTTPS = bảo vệ', 'đường truyền'], 's2': 'Không sửa lỗi ứng dụng', 's3': ['Không tự cho biết', 'trang đáng tin'], 'src8': ['Nguồn: RFC 9110 §4.2.2;', 'Let\'s Encrypt (DV)'],
 'op8': ['Theo mình:', 'ổ khoá = kết nối', 'được bảo vệ'], 'tts_label': 'Giọng đọc tạo bằng TTS (AI)',
}
assert 'TLS 1.3' not in json.dumps(S, ensure_ascii=False)
json.dump(S, open(os.path.join(V, 'strings.vi.json'), 'w', encoding='utf8'), ensure_ascii=False, indent=1); print(len(S), 'chuỗi')
