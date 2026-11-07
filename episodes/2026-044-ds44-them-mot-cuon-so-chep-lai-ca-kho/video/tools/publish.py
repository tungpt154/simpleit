# -*- coding: utf-8 -*-
"""Prepare episode metadata from the current VO; never advances a gate."""
from pathlib import Path
import json,hashlib,re
EP=Path(__file__).resolve().parents[2]; ID=EP.name
J=json.loads((EP/'assets/audio/vo.vi/vo.json').read_text())
mp4=EP/'exports'/f'{ID}.vi.all.mp4'
hash_=hashlib.md5(mp4.read_bytes()).hexdigest() if mp4.exists() else 'chưa render'
footer='Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.\nGiọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).'
S1='https://learn.microsoft.com/en-us/azure/architecture/patterns/sharding'
S2='https://www.cs.princeton.edu/courses/archive/fall09/cos518/papers/chash.pdf'
S3='https://pdos.csail.mit.edu/papers/chord:sigcomm01/chord_sigcomm.pdf'
S4='https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf'
tags='#chuyenlangdinhsinh #dinhsinh #consistenthashing #hethongphantan #laptrinh'
check='\n'.join(f'- [ ] {b["start"]:.2f}–{b["start"]+b["duration"]:.2f}s: {b["text"]}' for b in J['beats'])
caption='Thêm một cuốn sổ mà gần hết các hộ phải chép lại — vì quy tắc chia lấy dư đổi khi số sổ đổi. Consistent hashing đặt máy và khoá lên vòng: thêm một máy vào N máy thì trung bình khoảng 1/(N+1) số khoá dời. Nhiều điểm mỗi máy giúp chia đều hơn; phần bị dời vẫn phải chuyển dữ liệu.'
long='''Ông Lành thêm cuốn sổ thứ sáu. Chia lại theo phần dư khiến gần hết các hộ đổi sổ, kể cả giữa các sổ cũ. Vòng tròn chia hộ giúp sổ mới chỉ nhận phần ngay trước nó, các sổ khác giữ nguyên.

Trong hệ thống, consistent hashing đặt máy và khoá trên cùng vòng; khoá thuộc máy đầu tiên theo chiều kim đồng hồ. Thêm một máy vào N máy thì TRUNG BÌNH khoảng 1/(N+1) số khoá phải dời. Từ 5 lên 6 là trung bình khoảng 1/6, không phải mỗi lần đều đúng một phần sáu. Mỗi máy một điểm ngẫu nhiên có thể lệch nhiều; virtual nodes đặt nhiều điểm cho mỗi máy để chia đều hơn. Hệ thống phải giữ thông tin các điểm, và dữ liệu bị dời vẫn cần chuyển: rebalancing.

Theo mình, thêm một cuốn sổ không nên bắt cả làng dọn nhà.
'''
s=f'''# Publish — {ID}

> Agent chỉ chuẩn bị. Con người tự đăng; published để trống. Chỉ bản vi, en tạm dừng.

## Điều kiện đầu vào

- Fact-check v1.4: passed độc lập ngày 2026-11-08, xem fact-check.md.
- QA: pending cho lượt nghe tai toàn bộ bản cuối; xem qa.md và status.yaml để biết kết luận máy/hình. ASR không phải nghe xác nhận.
- Bản hiện hành: exports/{ID}.vi.all.mp4; MD5 `{hash_}`. Không dùng số đo hay timestamp của tập khác.
- Chưa chuyển publish-ready khi QA còn pending. Không publish bằng agent.

## Điều kiện còn mở và checklist nghe tai

Nghe liền từ 0 tới hết video. Đặc biệt B4 “Năm cuốn đầy”, B7 “Sổ khác để yên”, B11 “trung bình”, “N cộng một”, B12 virtual nodes (ASR nghe Virtual Notes), B16 tên chị Lái và câu teaser. Consistent hashing và rebalancing đã nhận dạng được nhưng chưa có người nghe duyệt. Ba thuật ngữ mới giữ ear? trong pronunciation.tsv.

{check}

Nếu có từ thiếu/sai thật: tạo lại beat, cập nhật timeline/caption/render/QA; không sửa caption để khớp lời sai.

## Thông tin chung

- Tập 44/60, mùa 2, cuối chương II. Khái niệm: consistent hashing, virtual nodes, rebalancing.
- Video dọc 1080×1920, 24 fps, H.264/AAC; thời lượng hình theo content.json {J['total']+.5:.2f}s. Số đo codec/loudness thực xem exports/render-log.json và qa.md.
- VO Thanh Bình / VieNeu-TTS v3 Turbo, {J['total']:.2f}s; thời gian từ vo.json. Quyền dùng đã được chủ series xác nhận 2026-10-26 trong publish-notes.md.
- SRT captions/ds44.vi.srt, 32 cue; phụ đề cháy, chữ gốc từ script; ASR chỉ hỗ trợ mốc. Bản en tạm dừng.
- Bìa exports/poster.jpg. Credits tại CREDITS.md và assets/LICENSES.md, font OFL, mẫu nhạc CC0, hình vẽ bằng mã.
- Nhãn AI theo hướng dẫn nội bộ: TikTok bật AI-generated, Facebook bật công cụ khai báo AI; YouTube trả lời trung thực về âm thanh tổng hợp và giữ dòng TTS. Chưa xác minh lại chính sách nền tảng trong lượt này; người đăng kiểm giao diện hiện hành.
- Lịch đăng do người chọn theo giờ Việt Nam. Không hứa ngày tập sau.
- Chân mô tả nguyên văn:

```text
{footer}
```

- Nếu bị giới hạn ký tự: cắt diễn giải/nguồn phụ trước, giữ ít nhất một link hạng A và cả hai dòng chân mô tả. Hashtag 5–6 thẻ, không dấu, chữ thường; #chuyenlangdinhsinh đầu tiên, riêng #Shorts viết hoa.
- 5→6 sổ là truyện minh hoạ. Không đưa phần trăm mô phỏng lên caption như phép đo hệ thống thật.

### Nguồn

URL nguyên văn từ research/sources.md. Fact-check đã mở lại S1,S3,S4; URL Princeton S2 bị403 ở công cụ web, đã đối chiếu cùng bài trên site tác giả https://people.csail.mit.edu/karger/Papers/web.pdf. Người đăng có thể dùng bản tác giả khi link Princeton không truy cập được; mở kiểm trước khi dán.

|ID|Hạng|Tên / URL|Phạm vi hỗ trợ|
|---|---|---|---|
|S1|A|Microsoft Azure — Sharding pattern: {S1}|mod N, dời khoá và chi phí chuyển dữ liệu|
|S2|A|Karger và cộng sự 1997: {S2}|ý tưởng gốc, tính đơn điệu, kỳ vọng 1/(N+1)|
|S3|A|Chord 2001: {S3}|vòng, successor theo chiều kim đồng hồ, virtual nodes|
|S4|A|Dynamo 2007: {S4}|lệch do một điểm ngẫu nhiên, nhiều điểm, chuyển dữ liệu|

### Bám fact-check

- 1/(N+1) là TRUNG BÌNH; 1/6 không phải bảo đảm từng lần. Mỗi máy một điểm có thể rất lệch.
- Một điểm/máy: máy mới nhận từ successor; nhiều điểm: có thể nhận từ các máy cũ khắp vòng. Không nói chỉ một hàng xóm bị ảnh hưởng cho mọi cấu hình.
- Virtual nodes không bắt đầu từ Dynamo. Mô tả vòng/chiều kim đồng hồ dẫn S3/S4; Karger1997 dùng cách dựng khác.
- Danh sách điểm là chi phí mức hệ thống, không khẳng định mọi nút Chord giữ toàn bộ danh sách. Consistent hashing không tự chuyển dữ liệu hay xoá chi phí rebalancing.
- Không đưa tên sản phẩm, số virtual node “nên dùng”, hay benchmark. Chuyện làng/nhân vật/sổ là ASSUMPTION; câu kết OPINION, khi dùng caption mở bằng “Theo mình”.

## TikTok

Caption vi:

```text
{caption}

Nguồn hạng A: {S1}

{footer}

{tags}
```

Bật AI-generated. Bản en tạm dừng.

## YouTube Shorts

Tiêu đề: **Thêm một cuốn sổ, chép lại cả kho — Consistent hashing (Đình Sinh #44)**

Biến thể: **Thêm một máy, vì sao khoá đổi chỗ? (Đình Sinh #44)**

Mô tả vi:

```text
{long}
Nguồn hạng A:
S1 — Microsoft Azure: {S1}
S2 — Karger và cộng sự 1997: {S2}
S3 — Chord 2001: {S3}
S4 — Dynamo 2007: {S4}

Chuyện làng Đình Sinh, tập 44/60, mùa 2. Chuyện làng và số sổ là minh hoạ hư cấu.

{footer}

{tags} #Shorts
```

SRT ds44.vi.srt; xem preview tránh hai lớp phụ đề. Khai báo giọng tổng hợp trung thực theo câu hỏi Studio. Bản en tạm dừng.

## Facebook Reels

Caption vi:

```text
{caption}

Theo mình, thêm một cuốn sổ không nên bắt cả làng dọn nhà.

Nguồn hạng A: {S1}
Đọc thêm — Chord: {S3}

{footer}

{tags}
```

Bật công cụ khai báo AI. Bản en tạm dừng.

## Câu hỏi ghim và nội dung ghim

Câu hỏi: **Thêm máy thứ sáu có chắc chỉ dời đúng một phần sáu số khoá?**

Nội dung ghim: Không. Một phần sáu là trung bình, không phải bảo đảm từng lần. Với mỗi máy một điểm ngẫu nhiên, có lần dời rất ít, có lần rất nhiều. Virtual nodes giúp chia đều hơn; phần bị dời vẫn phải chuyển dữ liệu. Nguồn A: S2 {S2}; S3 {S3}; S4 {S4}.

Giữ đúng điều kiện trung bình và số điểm khi trả lời. Không khẳng định mọi hệ thống có cùng chi phí hoặc tự rebalancing không gián đoạn. Chuyện làng là hư cấu; không dẫn incident có PII hay tên khách hàng.

## Gợi ý tập tiếp theo

Tập 45 — **Đưa thẻ bài cho người khác**, mở chương III “Tin nhau giữa các xóm”. Chị Lái nhờ người lấy hàng mà đưa luôn thẻ bài của mình; nối sang giấy uỷ quyền có hạn và phạm vi. Không hứa ngày phát hành, không nói OAuth tự cho ứng dụng biết người dùng là ai.

## Việc con người làm trước khi đăng

1. Nghe/xem hết bản MD5 ở trên, hoàn tất checklist và ghi xác nhận vào qa.md. Chỉ đăng khi cả hai gate passed.
2. Kiểm ba thuật ngữ ear? và các điểm ASR nghi ngờ kèm timestamp; không xem ASR là nghe duyệt.
3. Đọc lỗi/ghi chú hiện hành trong qa.md, đặc biệt thời gian đọc overlay và cảnh B14; nếu sửa âm thanh/hình, render và QA lại.
4. Xem preview cả ba app: hook tắt tiếng, phụ đề, safe zone, crop bìa và nét viền. Kiểm video24 fps sau nền tảng mã hoá lại.
5. Mở lại nguồn, giữ tối thiểu một link hạng A và hai dòng chân mô tả trong mỗi caption; dùng bản Karger tác giả nếu Princeton không vào được.
6. Bật nhãn AI theo từng giao diện hiện hành; kiểm không có phụ đề rời che lớp cháy.
7. Chọn bìa/lịch đăng. Con người tự đăng, sau đó mới ghi URL vào status.yaml.
'''
if hash_=='0e27c32fd8c67b78395bd44a99cef5b2':
    s=s.replace('- QA: pending cho lượt nghe tai toàn bộ bản cuối; xem qa.md và status.yaml để biết kết luận máy/hình. ASR không phải nghe xác nhận.', '- QA: passed. Người dùng đã xác nhận “Đã nghe hết, duyệt bản này” ngày 2026-11-08 cho đúng bản MD5 bên dưới; đối chiếu qa.md. Minor Q3–Q5 được giữ làm ghi chú, không chặn.')
    s=s.replace('- Chưa chuyển publish-ready khi QA còn pending. Không publish bằng agent.', '- Hai gate passed; stage publish-ready, bỏ qua localize vì bản en tạm dừng. Con người tự đăng.')
    s=s.replace('Nghe liền từ 0 tới hết video. Đặc biệt', 'Đã đóng lượt nghe toàn bộ: người dùng xác nhận “Đã nghe hết, duyệt bản này” ngày 2026-11-08. Các mốc từng được ASR gợi ý dưới đây được giữ để truy vết. Đặc biệt')
    s=s.replace('Consistent hashing và rebalancing đã nhận dạng được nhưng chưa có người nghe duyệt. Ba thuật ngữ mới giữ ear? trong pronunciation.tsv.', 'Consistent hashing, virtual nodes và rebalancing đã được người dùng duyệt trong bản thu cụ thể này; pronunciation.tsv ghi ear-ok kèm hash, không bảo đảm mọi lần tổng hợp sau.')
    s=s.replace('- [ ] ', '- [x] ')
    s=s.replace('1. Nghe/xem hết bản MD5 ở trên, hoàn tất checklist và ghi xác nhận vào qa.md. Chỉ đăng khi cả hai gate passed.', '1. Lượt nghe/xem toàn bộ bản MD5 ở trên đã được người dùng duyệt; hai gate passed. Nếu đổi bản render, cần xác nhận lại đúng bản mới.')
    s=s.replace('2. Kiểm ba thuật ngữ ear? và các điểm ASR nghi ngờ kèm timestamp; không xem ASR là nghe duyệt.', '2. Ba thuật ngữ và các điểm ASR nghi ngờ đã được chấp nhận theo lượt nghe của người dùng. Khi tạo lại VO, nghe lại và QA lại; không dùng xác nhận cũ cho bản thu mới.')
(EP/'publish.md').write_text(s)
assert s.count(footer)==4
print('publish.md: all sections, 4 identical disclaimer pairs; md5',hash_)
