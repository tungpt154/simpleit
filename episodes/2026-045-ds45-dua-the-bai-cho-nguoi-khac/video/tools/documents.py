# coding: utf-8
"""Episode documents derived from current VO and export. Never advances gates."""
from pathlib import Path
import re,json,hashlib
EP=Path(__file__).resolve().parents[2];ID=EP.name
J=json.loads((EP/'assets/audio/vo.vi/vo.json').read_text());C=json.loads((EP/'video/cues.json').read_text())
M=EP/'exports'/f'{ID}.vi.all.mp4';H=hashlib.md5(M.read_bytes()).hexdigest() if M.exists() else 'chưa render'
rows=[[c.strip() for c in l.strip('|').split('|')] for l in (EP/'script.vi.md').read_text().splitlines() if re.match(r'^\| \d+ \|',l)]
footer='Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.\nGiọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).'
s='# Storyboard — Đưa thẻ bài cho người khác\n\nScript v1.3, fact-check passed 2026-11-08; Lemo Opuscar / Đông Hồ,1080×1920, 24 fps; Thanh Bình. Mốc lời thực từ vo.json. Treatment ghi góc máy, âm nhạc và hành động.\n\n|Beat|Lời thực(s)|VO|On-screen|Visual|Âm thanh|\n|---|---|---|---|---|---|\n'
for i,b in enumerate(J['beats']):
 r=rows[i] if i<len(rows) else None
 s+=f'|{b["beat"]}|{b["start"]:.2f}–{b["start"]+b["duration"]:.2f}|{b["text"]}|{r[3] if r else "Làng hư cấu · Giọng đọc TTS"}|{r[4] if r else "Ấn, disclaimer, CTA"}|'+('Mõ và wash giấy sang mặt sau' if b['beat']==7 else 'Đàn tranh nhẹ, foley giấy/gỗ')+'|\n'
s+='''
## Quy ước dựng
Sửa theo người dùng: tâm bố cục x=540, plaque x140–940, art dịch+60px; giấy/viền/hoa văn giữ nguyên. Access token đọc “ác xét token”, không còn “ác xét tô ken”; chỉ tạo lại B7, chữ VO không đổi.
Sơ đồ B7: bạn → nơi cấp (xác thực, đồng ý); nơi cấp → ứng dụng (token); ứng dụng → nơi giữ dữ liệu (dùng token). Nhãn “app1–3” ở B9 là các ứng dụng riêng biệt, giữ cùng ý “từng ứng dụng”; “OAuth: quyền làm việc” là nhãn lớp từ script. Token là biểu tượng minh hoạ, không ngụ ý JWT hay client đọc được nội dung. Dòng phụ DPoP/mTLS bỏ theo cho phép của script. Chữ phụ trong sơ đồ dùng Noto44–52px. B10 giữ nguồn[S2]cạnh≤1 giờ, không mang3 ngày từ truyện sang kỹ thuật. Không thêm lời đọc. Câu chốt giữ thêm khoảng hình để đọc.

## Metadata đăng bài (nháp)
Đưa thẻ bài cho người khác — OAuth 2.0 (Đình Sinh #45)

Uỷ quyền một việc bằng token có phạm vi, thời hạn; giữ mật khẩu cho mình. Bearer cần giữ kín; thu hồi có thể trễ. OAuth tự nó không định danh bạn cho ứng dụng; OpenID Connect thêm lớp định danh.
Nguồn A: https://www.rfc-editor.org/rfc/rfc6749.txt

'''+footer+'\n\n#chuyenlangdinhsinh #dinhsinh #oauth #baomat #laptrinh\n'
(EP/'storyboard.md').write_text(s)
S={1:'https://www.rfc-editor.org/rfc/rfc6749.txt',2:'https://www.rfc-editor.org/rfc/rfc6750.txt',3:'https://www.rfc-editor.org/rfc/rfc7009.txt',5:'https://www.rfc-editor.org/rfc/rfc9700.txt',6:'https://openid.net/specs/openid-connect-core-1_0.html',7:'https://www.rfc-editor.org/rfc/rfc6819.txt'}
check='\n'.join(f'- [ ] {b["start"]:.2f}–{b["start"]+b["duration"]:.2f}s: {b["text"]}' for b in J['beats'])
tags='#chuyenlangdinhsinh #dinhsinh #oauth #baomat #laptrinh'
caption='Nhờ lấy một gánh hàng mà đưa luôn cả thẻ bài: người được nhờ làm được mọi việc của chị Lái. OAuth 2.0 giúp ứng dụng nhận access token với phạm vi và thời hạn thay vì mật khẩu. Bearer token ai cầm cũng dùng được, nên phải giữ kín và hạn nên ngắn. Thu hồi quyền có thể bị trễ; OAuth tự nó không cho ứng dụng biết bạn là ai.'
long='''Chị Lái nhờ người xóm Lụa lấy hàng, nhưng đưa luôn thẻ bài. Lần sau chị tự đến kho đồng ý, rồi kho trao giấy uỷ quyền thẳng cho người được nhờ: chỉ lấy hàng, chỉ đơn này, hết hạn sau ba ngày.

Trong hệ thống, OAuth 2.0 cho phép ứng dụng nhận access token thay cho mật khẩu. Scope là phạm vi được làm, expiry là thời hạn. Nơi cấp xác thực bạn và nhận sự đồng ý trước khi cấp token. Quyền của từng ứng dụng có thể rút riêng, nhưng việc vô hiệu hoá có thể chưa được mọi nơi biết ngay.

Bearer token ai cầm cũng dùng được, nên phải bảo vệ. RFC6750 khuyến nghị token hạn ngắn, một giờ hoặc ít hơn; đây không phải thời hạn bắt buộc cho mọi token. Hạn ngắn có thể khiến ứng dụng phải xin token mới thường hơn. Ba ngày trong truyện chỉ là minh hoạ.

OAuth tự nó không cung cấp xác thực danh tính người dùng cho ứng dụng; OpenID Connect thêm lớp định danh trên OAuth. Không có nghĩa nơi cấp token không xác thực người dùng.

Theo mình, nhờ người làm một việc thì đưa giấy cho việc đó, đừng đưa cả cái thẻ.'''
source_table='\n'.join(f'|S{i}|A|{name}|{S[i]}|{claim}|' for i,name,claim in [(1,'RFC6749','uỷ quyền, token, scope, bốn vai; xác thực tại nơi cấp'),(2,'RFC6750','bearer, giữ kín; khuyến nghị≤1 giờ'),(3,'RFC7009','thu hồi và propagation delay'),(5,'RFC9700','quyền tối thiểu, sender-constrained token'),(6,'OpenID Connect Core','lớp định danh trên OAuth'),(7,'RFC6819','hạn ngắn cần xin mới thường hơn')])
all_sources='\n'.join(f'S{i}: {S[i]}' for i in [1,2,3,5,6,7])
s=f'''# Publish — {ID}

> Agent chỉ chuẩn bị; con người tự đăng. published để trống. Chỉ bản vi; en tạm dừng.

## Điều kiện đầu vào

- Fact-check v1.3: passed độc lập 2026-11-08, xem fact-check.md.
- QA: pending; cần kết luận qa.md cho bản cuối và nghe toàn bộ. Không coi ASR là nghe xác nhận.
- Bản exports/{ID}.vi.all.mp4; MD5 `{H}`. Timestamp theo VO hiện hành. Bản sửa căn giữa theo trục x=540 và đọc token trong access token bằng nguyên từ token như khi đứng độc lập, thay bản lệch trái MD5 dea4a6325b8cbb3ae8ce56f39e07f702.
- Chưa chuyển publish-ready khi QA còn pending. Không tự đăng.

## Điều kiện còn mở và checklist nghe tai

Cần xem/nghe từ 0 tới hết đúng bản hash ở trên. Các thuật ngữ ear? trong pronunciation.tsv riêng tập: OAuth 2.0, OAuth, access token, scope, bearer. ASR có thể ghi khác âm tiếng Anh; nghe kiểm chị Lái, chú Tào, “uỷ quyền”, “kho nói đồng ý”, đặc biệt B6 (22.54–29.10s): “kho phải kiểm từng tờ” (ASR có thể nghe thành “không phải kiểm từng tờ”), “ai cầm cũng dùng được” và câu outro. Nếu lời thật sai thì tạo lại take, không đổi phụ đề theo lời sai.

{check}

## Thông tin chung

- Tập 45/60, mùa 2, mở chương III. Khái niệm OAuth 2.0, access token, scope, expiry, revocation, bearer, OpenID Connect.
- Video dọc 1080×1920, 24 fps, H.264/AAC. Độ dài hình dự kiến từ content.json: {J['total']+.5:.2f}s; VO {J['total']:.2f}s. Thông số đo cuối tại exports/render-log.json/qa.md.
- VO VieNeu-TTS v3 Turbo / Thanh Bình, đã được chủ series xác nhận quyền dùng2026-10-26 trong publish-notes.md.
- SRT captions/ds45.vi.srt, {len(C)} cue, kèm phụ đề cháy; chữ gốc script, ASR chỉ hỗ trợ timing. EN tạm dừng.
- Bìa exports/poster.jpg; CREDITS.md và assets/LICENSES.md ghi hình vẽ bằng mã, engineMIT, fontOFL, mẫu nhạcCC0.
- Nhãn AI theo hướng dẫn nội bộ: TikTok bật AI-generated; Facebook bật khai báo AI; YouTube trả lời trung thực nếu Studio hỏi và giữ dòngTTS. Người đăng kiểm giao diện hiện hành; chưa kiểm lại chính sách nền tảng ở lượt này.
- Lịch do người chọn theo giờ Việt Nam; không hứa ngày tập sau.
- Chân mô tả nguyên văn:

```text
{footer}
```

- Khi rút caption: cắt diễn giải/nguồn phụ trước; giữ ít nhất một linkA và đủ hai dòng chân mô tả. Hashtag5–6 thẻ không dấu, chữ thường, #chuyenlangdinhsinh đầu; riêng#Shorts viết hoa.
- Năm xóm, ba người và ba ngày là ASSUMPTION, không phải số liệu hệ thống thật.

### Nguồn

URL nguyên văn từ research/sources.md. Fact-checker đã tự mở đối chiếu nguồn gốc trong lượt2026-11-08; xem fact-check.md. Không đưa vụ việc công ty trong S12 lên video/caption.

|ID|Hạng|Tên|URL|Hỗ trợ|
|---|---|---|---|---|
{source_table}

### Bám fact-check

- Nơi cấp xác thực người dùng; OAuth tự nó không cung cấp danh tính đó cho ứng dụng. Không viết “OAuth không xác thực ai cả”.
- Thu hồi có thể bị trễ; không nói mất quyền tức thì ở mọi nơi. Không phải mọi triển khai bắt buộc hỗ trợ revocation access token.
- Bearer ai cầm cũng dùng được; hạn ngắn giảm tác hại khi lộ, không thay bảo vệ token. ≤1 giờ là khuyến nghị[S2], không bắt buộc, không mang3 ngày trong truyện sang Engineering.
- Token là minh hoạ, không khẳng định tất cả làJWT hay client đọc được các trường. Nên xin quyền tối thiểu[S5]; chi tiếtgrant/PKCE ngoài phạm vi.
- Chuyện làng ASSUMPTION; câu chốt OPINION trong caption mở “Theo mình”. Không hứa OAuth giải quyết mọi vấn đề bảo mật.

## TikTok

Caption vi:

```text
{caption}

Nguồn hạng A: {S[1]}

{footer}

{tags}
```

Bật AI-generated. EN tạm dừng.

## YouTube Shorts

Tiêu đề: **Đưa thẻ bài cho người khác — OAuth 2.0 (Đình Sinh #45)**

Biến thể: **Nhờ một việc, trao hết quyền? (Đình Sinh #45)**

Mô tả vi:

```text
{long}

Nguồn hạng A:
{all_sources}

Chuyện làng Đình Sinh, tập 45/60, mùa 2. Các con số trong câu chuyện là hư cấu.

{footer}

{tags} #Shorts
```

SRT ds45.vi.srt; xem preview tránh hai lớp phụ đề. Trả lời trung thực về giọng tổng hợp theo câu hỏi Studio. EN tạm dừng.

## Facebook Reels

Caption vi:

```text
{caption}

Theo mình, nhờ người làm một việc thì đưa giấy cho việc đó, đừng đưa cả cái thẻ.

Nguồn hạng A: {S[1]}
Bearer và thời hạn: {S[2]}

{footer}

{tags}
```

Bật công cụ khai báo AI. EN tạm dừng.

## Câu hỏi ghim và nội dung ghim

Câu hỏi: **Có access token là biết người dùng là ai chưa?**

Nội dung ghim: OAuth 2.0 tự nó cấp quyền truy cập tài nguyên, không định nghĩa cách xác thực người dùng cho ứng dụng. Nơi cấp vẫn xác thực người dùng. OpenID Connect thêm lớp định danh trên OAuth. NguồnA:S1§10.16 {S[1]}; S6 {S[6]}. Token bearer phải được giữ kín; thu hồi có thể trễ[S2,S3].

Giới hạn trả lời: không tư vấngranttype cụ thể ngoài phạm vi tập, không hứa thu hồi tức thì hoặc hạn chuẩn cố định, không yêu cầu người xem đưa token/mật khẩu, không đưa cách tấn công.

## Gợi ý tập tiếp theo

Tập 46 — **Năm xóm, năm cái thẻ**. Chị Lái phải mang năm kiểu thẻ; nối sang SSO/federated identity. Theo outline-s2 hiện hành; không hứa ngày phát hành.

## Việc con người làm trước khi đăng

1. Xem/nghe hết bản MD5 ở trên, ghi duyệt đúng bản vào qa.md; chỉ đăng khi cả hai gate passed.
2. Kiểm các thuật ngữ ear? và từ ASR nghi ngờ theo timestamp trong checklist; ASR không thay nghe.
3. Đọc qa.md gồm lỗi còn mở kèm timestamp. Sửa VO/hình thì render và QA lại, không dùng duyệt bản cũ.
4. Xem preview ba app: hook tắt tiếng, safezone, cropbìa, phụ đề, video24 fps sau mã hoá.
5. Mở nguồn; giữ ≥1 link A và đủ hai dòng chân mô tả mỗi caption. Không rút làm mất điều kiện “khuyến nghị”/“có thể trễ”.
6. Bật khai báo AI theo giao diện, chọn bìa và SRT không chồng lớp cháy, chọn lịch đăng.
7. Con người tự đăng rồi ghi URL vào status.yaml. Agent không đăng.
'''
assert s.count(footer)==4
(EP/'publish.md').write_text(s)
print('Storyboard and publish metadata generated from',H)
