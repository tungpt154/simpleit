# Publish — 2026-061-alg01-0-1-cong-0-2

> Agent chỉ chuẩn bị. Con người kiểm tra và tự đăng; `published` trong `status.yaml` để trống. Chỉ có bản vi, bản en đang tạm dừng.

## Điều kiện đầu vào

- Fact-check: **passed** theo `status.yaml`. Vòng gốc kiểm script v1. Sau đó có Delta v1.2 và Delta v1.3 (bản Lemo: chữ số trong VO, `pronunciation.tsv`, toàn bộ chữ trên màn hình, phụ đề), cả hai đều passed. Bốn minor của Delta v1.3 (L2, L4, L6, L11) đã được áp dụng nguyên văn, xem mục "Theo dõi sau Delta v1.3".
- QA: `status.yaml` ghi **passed**, dựa trên **Lần 4** của `qa.md` (bản Lemo dark-keynote): passed kèm ghi chú, 0 blocker, 0 major, 6 minor, cộng 2 mục mở chờ chủ kênh. Lần 1–2 là bản Remotion cũ, không dùng.
- **QA Lần 5 (delta mở đầu) đã passed** (0 blocker, 0 major): hook ×1,4 thấy trọn cửa sổ, căn giữa x=540 ở mọi frame 0–5,4 s, các sửa minor sau Lần 4 không hồi quy, đạt cả ba quy tắc chuỗi (mở đầu đủ thông tin, không chip mã tập, phụ đề viết số). **Sau Lần 5** người dựng sửa thêm hai minor của Lần 5 (gõ `0.1 + 0.2` theo mốc từng từ; kết quả chỉ in sau Enter ở 1,72 s, máy kéo lùi 2,9–4,9 s). Hai sửa này chỉ đổi thời điểm hoạt hình, không đổi chữ/số/code, do người dựng tự xem frame, **chưa qua QA độc lập**.
- `stage` vẫn là `qa`. Chỉ chuyển sang `publish-ready` khi con người đã xem lại 0–5 s của bản cuối và nghe hết danh sách dưới đây. Tài liệu này chỉ chuẩn bị nội dung, không phải xác nhận được phép đăng.
- Mốc thời gian dưới đây lấy theo `assets/audio/vo.vi/vo.json` hiện hành (giọng Hải Đăng, gap thường 0,3 s, trước nhịp 3 là 0,8 s, trước nhịp 7 là 1,3 s vì có khoảnh khắc đóng băng) và cụm phụ đề của `exports/subtitles_vi.srt`. Theo Lần 4, mốc `.srt` trùng `video/timeline.json`. Cột thời gian trong script là ước lượng (≈71 s), không dùng.

## Điều kiện còn mở và checklist nghe tai

QA không nghe được. Các điểm dưới đây lấy từ ASR (Whisper medium) trên bản mix ở Lần 4 và `asr_diffs` trong `vo.json`. `pronunciation.tsv` của tập có 8 mục, đều ghi `ok`, nhưng chưa ai nghe xác nhận bằng tai. Nghe liền toàn bộ 0,00–83,04 s có tiếng, rồi xem lại một lượt tắt tiếng.

- [ ] **0,00–2,33 s (nhịp 1, cụm 1) — ưu tiên.** "Gõ 0.1 cộng 0.2 vào Python": "Gõ" có bị đọc thành "Gọi", "Và" hay "rõ" không (`vo.json` ghi gõ→rõ); "phẩy" có thành "phải" không; "vào Python" có bị foley hook che không. ASR trên mix nghe ra "vào với thần". Mở đầu mới (×1,4) chưa được QA xem, nên xem luôn: cửa sổ `python3` hiện trọn, dòng `>>> 0.1 + 0.2` gõ đúng lúc lời đọc, chữ `4` đỏ nằm giữa.
- [ ] **2,33–5,34 s (cụm 2).** "Kết quả không phải 0.3": nghe ra "không phẩy ba", không lặp "không phải không phải".
- [ ] **5,34–12,46 s (nhịp 2).** "Python trả lời False", "không phải bug", "JavaScript cũng cho đúng kết quả này". Cửa sổ `node` hiện `false` hơn 1 s.
- [ ] **12,46–13,26 s.** Khoảng lặng 0,8 s trước nhịp 3 nghe có tự nhiên không.
- [ ] **15,06–17,36 s (cụm 7).** "hiện nay" (ASR nghe "hiện này").
- [ ] **17,36–20,43 s (cụm 8).** "số dấu phẩy động 64 bit": nghe ra "phẩy", không phải "phải" hay "phê", và "sáu mươi tư bit".
- [ ] **26,38–29,36 s (cụm 11).** "lặp mãi" (ASR nghe "lập").
- [ ] **48,02–50,72 s (cụm 20).** "trả về False" (ASR nghe "force").
- [ ] **50,22–51,70 s.** Đóng băng im lặng hoàn toàn (theo qa.md Lần 4, 1,474 s): nghe có tự nhiên không, có giống lỗi mất tiếng không.
- [ ] **51,70–54,68 s (nhịp 7, cụm 21).** Cú hit sau đóng băng có che "Vậy so sánh…" không; thanh "thực" (ASR nghe "thức").
- [ ] **54,68–56,62 s (cụm 22).** Cách đọc "isclose" (ASR nghe "xclose"/"exclose").
- [ ] **56,62–60,16 s.** Hợp âm lúc `True` hiện (≈58,75–59,25 s) có lấn lời không.
- [ ] **60,16–62,92 s (nhịp 8, cụm 24).** "thập phân" (ASR nghe "thập phần").
- [ ] **65,30–67,00 s (cụm 26).** "Truyền thẳng float vào" (ASR nghe "chuyên").
- [ ] **68,70–71,34 s (nhịp 9, cụm 28) — ưu tiên.** "máy lưu 0.1 ở dạng gần đúng". ASR nghe "máy lưu không **phải** một", cả trên VO sạch. Nếu tai cũng nghe như vậy thì nghĩa bị đổi, phải tạo lại nhịp 9.
- [ ] **71,34–78,66 s.** "thay vì hai dấu bằng", "Còn tính tiền thì sao? Mình để dành cho một tập riêng."
- [ ] **78,74–81,54 s (outro).** Đúng nguyên văn "Follow kênh và ấn thích để không bỏ lỡ video mới!", không có tiếng thừa. Từ 81,54 s tới 83,04 s là đuôi hình, có nhãn "Giọng đọc tạo bằng TTS (AI)".

Nếu nghe thấy thiếu hoặc sai chữ, hay thuật ngữ không rõ: tạo lại nhịp đó, chạy lại timing, render rồi QA. Không sửa phụ đề cho khớp một lời đọc sai.

## Thông tin chung

- **Nội bộ (không đưa lên caption):** mã tập ALG-01, tập 1/30 của series ALG, đồng thời là tập 1/210 của chuỗi công nghệ. Pillar Thuật toán & Lập trình, format explainer. Khái niệm: float là số dấu phẩy động 64 bit ở hệ nhị phân (IEEE 754 binary64, trên hầu hết máy); 1/10 lặp mãi ở hệ 2 nên chỉ lưu được giá trị gần đúng; so số thực bằng `math.isclose`; dùng `Decimal("0.1")` khi cần số thập phân chính xác.
- **File:** `exports/alg01-0-1-cong-0-2.vi.mp4` (md5 `0715d63e73d37d53e2b439dcfe2841d7`). Người dựng đo trên bản cuối (2026-11-28, ffprobe/ebur128): 1080×1920, 24 fps CFR (1993 frame), H.264 High, yuv420p, color_range tv, bt709, AAC 48 kHz stereo, 83,04 s; −14,1 LUFS, true peak −1,3 dBTP, LRA 2,1 LU. QA Lần 5 đo bản trước đó (chỉ khác thời điểm hoạt hình 0–5 s).
- Tên file không theo quy ước `<id>.<lang>.<platform|all>.mp4` của docs/04. Không ảnh hưởng việc đăng.
- **SRT:** `exports/subtitles_vi.srt`, 32 cụm, có câu outro. Phụ đề đã burn vào hình, trừ 0–5,34 s (nhịp 1) theo thiết kế. Chữ phụ đề viết số bằng chữ số (0.1, 0.2, 0.3, 64 bit, 1/3, 1/10).
- **Giọng:** VieNeu v3 Turbo, giọng Hải Đăng. Giấy phép TTS hiện chỉ dựa trên xác nhận của người dùng ngày 2026-11-27 (vẫn là mục mở của dự án). Font và nhạc: `video/CREDITS`, `assets/LICENSES.md`.
- **Ảnh bìa:** `exports/poster.jpg`, 1080×1920, lấy ở 59,6 s (cửa sổ REPL có `True`, nhãn "đủ gần nhau → coi là bằng"). Khung tĩnh, không có phụ đề. Ảnh này không chứa con số hook. Nếu muốn bìa gợi câu hỏi hơn, có thể chọn frame 11–12 s (có cả `False` và `false`), nhưng phải xem crop của từng nền tảng trước.
- **Nhãn AI** (theo `series/tech-shorts/publish-notes.md` và docs/04): Facebook Reels **bật** khai báo AI, vì giọng TTS thuộc diện "realistic-sounding audio". TikTok **bật** nhãn AI-generated cho tới khi xác minh được quy định. YouTube Shorts không bắt buộc với hoạt hình đồ hoạ, nhưng vẫn giữ dòng TTS trong mô tả và trả lời trung thực nếu Studio hỏi. Kiểm lại giao diện và chính sách lúc đăng; publisher-prep không xác minh lại chính sách nền tảng.
- **Lịch đăng:** con người chọn, giờ Việt Nam. Theo lịch xoay vòng (§9 của backlog), ALG đăng vào **thứ 2**. Agent không lên lịch, không đăng.
- **Chân mô tả bắt buộc**, nguyên văn trên cả ba nền tảng. Đây không phải tập EXP nên không thêm dòng "tình huống giả định". Không dùng dòng "làng hư cấu".

```text
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- **Khi phải cắt vì giới hạn ký tự** (giới hạn của từng nền tảng chưa xác minh, theo docs/04): cắt đoạn diễn giải và nguồn phụ trước. Luôn giữ **ít nhất một link hạng A (S1)** và dòng chân mô tả. Nguồn đầy đủ để ở mô tả YouTube và comment ghim.
- **Hashtag:** 5–7 thẻ, không dấu, chữ thường; riêng `#Shorts` viết hoa. Chưa có hashtag kênh, không tự đặt. Không có thẻ mã tập (nháp trong storyboard có `#alg01`, đã bỏ). Bộ thẻ dùng: `#python #laptrinh #hoclaptrinh #floatingpoint #ieee754`, YouTube thêm `#Shorts`.
- **Số và tên:** viết số bằng chữ số, khớp phụ đề (0.1, 0.2, 0.3, 0.30000000000000004, 64 bit). Không thêm benchmark, phiên bản hay số liệu mà video không có. Tên thư viện chỉ dùng `math.isclose` và `Decimal` như trong video.

### Nguồn

ID và URL lấy từ `research/sources.md` của tập này. Publisher-prep không có công cụ web nên **chưa kiểm link**. Theo fact-check.md, S1, S2, S3, S8, S10 đã được mở lại ngày 2026-11-28. Người đăng mở lại link trước khi dán.

| ID | Hạng | Nguồn / URL | Hỗ trợ |
|---|---|---|---|
| S1 | A | Python Tutorial — Floating-Point Arithmetic: Issues and Limitations — https://docs.python.org/3/tutorial/floatingpoint.html | binary64 trên hầu hết nền tảng; 1/10 lặp mãi ở hệ 2; giá trị thật đang lưu của 0.1; không phải bug; `math.isclose`, `decimal` |
| S2 | A | Python Library — `math.isclose` — https://docs.python.org/3/library/math.html#math.isclose | so sánh trong một dung sai |
| S3 | A | Python Library — `decimal` — https://docs.python.org/3/library/decimal.html | `Decimal('0.1')` khác `Decimal(0.1)`; float được chép nguyên giá trị thật |
| S8 | A | MDN — Number (JavaScript) — https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number | Number của JS là binary64. Trang này **không** có ví dụ 0.1 + 0.2 |
| S10 | A | Python FAQ — Why are floating-point calculations so inaccurate? — https://docs.python.org/3/faq/design.html#why-are-floating-point-calculations-so-inaccurate | "It's not [a bug]"; float lưu bằng C double |
| E1 | A (tự chạy) | `research/code/` (Python 3.9.6, Node.js v25.6.0) | `0.30000000000000004`, `False`, kết quả JS; không có URL |
| E2 | A (tự chạy) | `research/code/onscreen_lemo.py` | lưới 64 bit, dải `0011`, giá trị thật của 0.1; không có URL |

Caption dùng S1 (bắt buộc), thêm S2 và S3 nếu còn chỗ. S7 (ECMAScript) và S9 (IEEE 754, chỉ trang mô tả) không dùng trong caption.

### Bám fact-check

- Kết quả 0.30000000000000004 và `False` chỉ khẳng định cho **Python và JavaScript**, vì đã chạy thật (E1). **Không viết "mọi ngôn ngữ"** hay "ngôn ngữ nào cũng ra số này". S1 chỉ nói "the same kind of thing" và lưu ý một số ngôn ngữ không hiển thị phần lệch.
- Luôn giữ rào "**trên hầu hết máy**" khi nói float là 64 bit nhị phân. **Không viết "mọi máy"**.
- Không viết "máy lưu số thực ở dạng gần đúng" một cách tuyệt đối (0.5, 0.25 vẫn lưu chính xác). Viết "0.1 chỉ lưu được giá trị gần đúng" hoặc "thường chỉ lưu được giá trị gần đúng".
- "Không phải bug" có nguồn S1, S10. Nếu dùng câu "Python tính sai à?", phải trả lời "Không" ngay trong cùng dòng.
- `math.isclose`: viết "thường ta dùng", không viết "luôn dùng". **Không ghi giá trị `rel_tol`** hay dung sai mặc định. Video không nói tới, và so với 0 còn cần `abs_tol` (S2).
- `Decimal`: viết "số thập phân chính xác như 0.1", không viết "đúng tuyệt đối". Phải tạo từ chuỗi `Decimal("0.1")`; truyền float vào thì chép luôn phần lệch.
- "Phép cộng không sai, đầu vào vốn đã lệch" là cách đơn giản hoá đã được chấp nhận. Nếu bị hỏi kỹ: tổng còn được làm tròn thêm một lần, nhưng nguyên nhân gốc là đầu vào đã lệch.
- **Không nhắc `round()`**, càng không gọi `round()` là "sai". Không nhắc `Fraction`. Không nói "mọi hệ đếm". Không chú thích bố cục dấu/mũ/định trị (1/11/52 bit), vì sources.md chưa có nguồn A cho bố cục này.
- Tính tiền: chỉ nói "để dành cho một tập riêng". Không hứa ngày, không khuyên cách tính tiền.
- Script v1.3 không có OPINION hay EXPERIENCE. Caption cũng không thêm ý kiến. Nếu buộc phải thêm, câu đó phải mở bằng "Theo mình". Trong tập không có phần hư cấu hay giả định.

## TikTok

Caption vi:

```text
Gõ 0.1 + 0.2 vào Python, kết quả là 0.30000000000000004, và 0.1 + 0.2 == 0.3 trả về False. Đây không phải bug. JavaScript cũng cho đúng kết quả này.

Lý do: trên hầu hết máy, float là số 64 bit ở hệ nhị phân. Ở hệ 2, 1/10 lặp mãi như 1/3 ở hệ 10, nên 0.1 chỉ lưu được giá trị gần đúng. So số thực thì xem có đủ gần không bằng math.isclose, thay vì ==. Cần số thập phân chính xác thì dùng Decimal("0.1").

Nguồn hạng A: Python docs https://docs.python.org/3/tutorial/floatingpoint.html

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#python #laptrinh #hoclaptrinh #floatingpoint #ieee754
```

Bật nhãn AI-generated. Bản en tạm dừng.

## YouTube Shorts

Tiêu đề: **Vì sao 0.1 + 0.2 != 0.3 trong Python?**

Biến thể: **0.1 + 0.2 ra 0.30000000000000004: Python tính sai à? Không.**

Mô tả vi:

```text
Gõ 0.1 + 0.2 vào Python, kết quả không phải 0.3 mà là 0.30000000000000004. Hỏi 0.1 + 0.2 == 0.3, Python trả lời False. Đây không phải bug của Python. JavaScript (chạy thử Node.js) cũng cho đúng kết quả này.

Lý do nằm ở cách máy lưu số. Trên hầu hết máy tính hiện nay, float của Python là số dấu phẩy động 64 bit (IEEE 754 binary64), lưu ở hệ nhị phân. Ở hệ thập phân, 1/3 là 0.333… viết mãi không hết. Ở hệ nhị phân, 1/10 cũng lặp mãi như vậy. Máy phải dừng ở một số bit nhất định, nên chỉ lưu được giá trị gần đúng: thứ thật sự được lưu cho 0.1 hơi lớn hơn 0.1. 0.2 cũng được lưu hơi lớn hơn, còn 0.3 được lưu hơi nhỏ hơn, nên hai bên chênh nhau một chút và == trả về False.

So sánh số thực: thường ta dùng math.isclose, hàm coi hai số là bằng nhau khi chúng đủ gần nhau. Cần số thập phân chính xác, như 0.1, thì dùng Decimal và tạo nó từ chuỗi: Decimal("0.1"). Truyền thẳng float vào, Decimal(0.1) sẽ chép luôn cả phần lệch.

Còn tính tiền thì sao? Sẽ có một tập riêng.

Nguồn:
S1 — Python docs, Floating-Point Arithmetic: Issues and Limitations: https://docs.python.org/3/tutorial/floatingpoint.html
S2 — Python docs, math.isclose: https://docs.python.org/3/library/math.html#math.isclose
S3 — Python docs, decimal: https://docs.python.org/3/library/decimal.html
Kết quả code chạy thật trên Python 3.9.6 và Node.js v25.6.0.

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#python #laptrinh #hoclaptrinh #floatingpoint #ieee754 #Shorts
```

Phụ đề đã burn vào hình. Chỉ upload `subtitles_vi.srt` làm phụ đề rời nếu cần, và xem preview để tránh hai lớp phụ đề chồng nhau. Khai báo giọng tổng hợp trung thực nếu Studio hỏi. Bản en tạm dừng.

## Facebook Reels

Caption vi:

```text
0.1 + 0.2 trong Python ra 0.30000000000000004, không phải 0.3. Python không tính sai. Trên hầu hết máy, float lưu ở hệ nhị phân, mà ở hệ 2 thì 1/10 lặp mãi, nên 0.1 chỉ lưu được giá trị gần đúng. JavaScript cũng cho đúng kết quả này.

So số thực: xem có đủ gần không bằng math.isclose, thay vì ==. Cần số thập phân chính xác: Decimal("0.1"), tạo từ chuỗi, không truyền float vào.

Nguồn hạng A: Python docs https://docs.python.org/3/tutorial/floatingpoint.html
Đọc thêm: https://docs.python.org/3/library/decimal.html

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#python #laptrinh #hoclaptrinh #floatingpoint #ieee754
```

Bật công cụ khai báo AI khi đăng. Bản en tạm dừng.

## Câu hỏi ghim và nội dung ghim

Câu hỏi: **Bạn từng so hai số thực bằng == rồi nhận kết quả bất ngờ chưa? Lúc đó bạn sửa bằng cách nào?**

Nội dung ghim:

> Tóm tắt: trên hầu hết máy, float là số 64 bit ở hệ nhị phân. 0.1 không viết hết được ở hệ 2 nên chỉ lưu được giá trị gần đúng, hơi lớn hơn 0.1. Vì vậy 0.1 + 0.2 == 0.3 ra False, cả trong Python lẫn JavaScript. So số thực thì xem có đủ gần không (math.isclose). Cần số thập phân chính xác thì dùng Decimal("0.1") tạo từ chuỗi. Tính tiền sẽ có tập riêng. Nguồn A: S1 https://docs.python.org/3/tutorial/floatingpoint.html ; S2 https://docs.python.org/3/library/math.html#math.isclose ; S3 https://docs.python.org/3/library/decimal.html

Khi trả lời comment:
- Giữ đúng rào "hầu hết máy" và chỉ nói cho Python và JavaScript. Ai hỏi ngôn ngữ khác thì không khẳng định chung cho mọi ngôn ngữ; S1 có nói một số ngôn ngữ không hiển thị phần lệch.
- Nếu có người nhắc `isclose` gần 0: S2 nói so với 0 cần thêm `abs_tol` dương. Không tự đưa ra giá trị dung sai cụ thể.
- Nếu có người hỏi về `round()` hay `Fraction`: video không nói tới, nên trả lời "để dành cho tập sau" hoặc dẫn S1. Không gọi `round()` là sai.
- Nếu có người hỏi về tính tiền: nói có tập riêng, không hứa ngày.
- Nếu người xem kể incident thật: không trích tên khách hàng, tên công ty hay dữ liệu nội bộ.

## Gợi ý tập tiếp theo

- **Lên lịch xoay vòng (§9 của backlog):** ALG đăng thứ 2, nên video kế tiếp sau tập này là SYS ngày thứ 3: **"Khi nào KHÔNG nên dùng Microservices?"** (nội bộ: SYS-01).
- **Tập kế tiếp cùng series ALG:** **"Big O thực sự đo cái gì?"** (nội bộ: ALG-02), dự kiến thứ 2 tuần sau.
- Video đã hứa phần tính tiền ở một tập riêng. Trong backlog, đó là **"Vì sao không nên dùng số thực để tính tiền?"** (nội bộ: ALG-10). Không hứa ngày phát hành.

## Việc con người làm trước khi đăng

1. Xem lại 0–5 s của bản cuối: thứ tự gõ → Enter → kết quả như REPL thật (đã sửa sau QA Lần 5, chưa qua QA độc lập). Nếu thấy cần, cho QA chạy một delta ngắn.
2. Nghe hết checklist ở trên, ưu tiên 0,00–2,33 s ("Gõ 0.1 cộng 0.2 vào Python") và 68,70–71,34 s ("máy lưu 0.1", có nghe thành "không phải một" không). Nếu có lỗi thì tạo lại nhịp đó, render lại và QA lại.
3. Chủ kênh quyết hai mục mở của Lần 4: (a) cỡ chữ dưới docs/04, gồm toast 40 px, nhãn mono 32 px, nhãn S4 nay 30 px, code ≈34 px; (b) hook khi tắt tiếng. Hook mới có thể đã giải quyết (b), nhưng cần QA xác nhận.
4. Xem preview trên ba app: 24 fps sau khi nền tảng mã hoá lại (docs/04 ghi là chưa xác nhận); nút UI bên phải so với chữ "0.3" lúc đóng băng (50,22–51,70 s, chữ tới x≈884); vệt mờ của S5 lúc tilt (≈29,98–30,78 s); safe zone; phụ đề không bị che.
5. Bật nhãn AI: Facebook Reels bật, TikTok bật AI-generated, YouTube trả lời trung thực nếu Studio hỏi. Giữ nguyên dòng chân mô tả và ít nhất link S1 trên mỗi caption.
6. Mở lại S1, S2, S3 trước khi dán (publisher-prep chưa kiểm link). Đối chiếu caption với mục "Bám fact-check": không có "mọi ngôn ngữ", "mọi máy", giá trị `rel_tol`, `round()`, hay hứa ngày cho tập tính tiền.
7. Chọn bìa: dùng `poster.jpg` (59,6 s, `True`) hoặc frame 11–12 s. Xem crop từng nền tảng.
8. Xác nhận giấy phép VieNeu-TTS (mục mở dự án; hiện chỉ dựa trên xác nhận ngày 2026-11-27).
9. Chọn lịch đăng (ALG vào thứ 2). Con người tự đăng. Đăng xong mới ghi URL vào `status.yaml` và chuyển stage. Agent không publish.
