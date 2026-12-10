# Publish — 2026-107-it19-garbage-collection-hoat-dong-the-nao

> Agent chỉ chuẩn bị. Con người kiểm tra và tự đăng; `published` để trống. Chỉ bản vi, bản en tạm dừng.

## Điều kiện đầu vào

- `status.yaml` (cập nhật 2026-12-08): `gates.fact_check: passed`, `gates.qa: passed`, `stage: production`. **Chưa publish-ready**: không chuyển stage cho tới khi người nghe VO và duyệt các mục bên dưới.
- Fact-check: passed, gồm "Lần kiểm 2" (script v1.1, đã sửa major nhịp 8), delta chữ trên hình và "Delta lần 2 (sau QA)" (nhãn công tắc "gc tự động", hook hiện sẵn, nhịp 9 ba khối). Xem [fact-check](fact-check.md).
- QA: passed ở "QA lần 2" (0 major, 3 minor mới m6–m8; lần 1 failed 3 major M1–M3 đã sửa và kiểm lại trên mp4 mới). Xem [qa](qa.md). Reviewer **không nghe được âm thanh**; mọi phát biểu về giọng, nhạc và khoảng lặng bên dưới là việc của người nghe.
- Việc còn mở trước khi đăng: nghe toàn bộ VO, xem trên điện thoại, kiểm lại nhịp 3 (21–26 s, chú thích "gốc: cách hiểu chung"), cỡ chữ, 24 fps; ví dụ `gc.collect()` → 4 chỉ kiểm trên Python 3.9.6.
- Lệch giữa các tài liệu (không chặn): script bảng nhịp 9 còn ghi "hai khối" còn hình/storyboard là ba khối (một khối còn nối ở giữa, hai khối cô lập hai bên); cột thời gian của script là ước lượng (nhịp 8 ghi 66–72 s, thực tế 63,3 s theo vo.json).

## Điều kiện còn mở và checklist nghe tai

Mốc lấy từ `assets/audio/vo.vi/vo.json` của bản hiện hành (VO 75,64 s gồm outro; video 77,125 s). Mọi mục trong `pronunciation.tsv` đang là `ear?`. Nghe liền toàn bộ bản MP4 trên loa điện thoại:

- [ ] 0,00–6,24 s (nhịp 1): hook "Hai đối tượng trỏ vào nhau… Vì sao?"; "delete" đọc cho `del`; **hook không còn tiếng nam châm rơi ở đầu** (producer báo, chưa kiểm bằng tai); nghe lại phần mở đầu.
- [ ] 6,54–14,14 s (nhịp 2): "garbage, collection" (dấu phẩy chen vào cụm, nghe có tự nhiên không).
- [ ] 14,44–26,68 s (nhịp 3): "stack", "mark and sweep", "McCarthy" (en_check FAIL mọi biến thể; ASR nghe thành "amit kathi"), "một nghìn chín trăm sáu mươi". Liếc lại hình ở **21–26 s** để chắc còn chú thích "gốc: cách hiểu chung" (QA lần 2 không dựng lại frame này).
- [ ] 26,98–37,94 s (nhịp 4): "C Python", "không" (bộ đếm về không).
- [ ] 38,24–46,72 s (nhịp 5): "C Python", "không bộ đếm nào về không".
- [ ] 47,02–55,74 s (nhịp 6): "G C dot disable", "G C dot collect", "delete", "tắt G C tự động". Khoảng lặng 53,25–53,90 s. VO không đọc số 4 (hình hiện 4 kèm "Python 3.9.6").
- [ ] 56,04–63,00 s (nhịp 7): "list" (tránh nghe thành "Lisp"), "G C dot collect".
- [ ] 63,30–67,38 s (nhịp 8): "Python cho phép tắt bộ thu chu trình…"; không hiểu thành gỡ hẳn bộ thu.
- [ ] 67,68–72,24 s (nhịp 9): "Nhớ nhé: G C thu thứ không còn truy cập được…"; "G C" đọc là G C, không thành "gờ si".
- [ ] 72,25–72,83 s lặng; 72,84–75,64 s outro nguyên văn "Follow kênh và ấn thích để không bỏ lỡ video mới!", nhãn TTS hiện đủ.
- [ ] Nhạc/foley không lấn lời; ngắt câu tự nhiên.

Nếu nghe thấy sai hay khó hiểu, tạo lại beat tương ứng, chạy lại timing, render và QA. Không sửa phụ đề cho khớp một lời đọc sai.

## Thông tin chung

- Chuỗi 210 tập công nghệ, IT-19 (mã chỉ để nội bộ, không đưa vào tiêu đề hay caption). Khái niệm: garbage collection thu hồi bộ nhớ của đối tượng không còn truy cập được; hai cách tìm "rác" (truy vết từ gốc, đếm tham chiếu); CPython có thêm bộ phát hiện chu trình; ví dụ minh hoạ hai đối tượng trỏ nhau với `gc.disable()`.
- File: `exports/it19-garbage-collection-hoat-dong-the-nao.vi.mp4`. Theo qa.md (QA lần 2, đo trên mp4 hiện hành): H.264 1080×1920, **24 fps**, AAC 48 kHz; video 77,125 s, audio 77,10 s; −14,0 LUFS, LRA 1,9 LU, true peak −1,9 dBTP. Dung lượng chưa đo; chưa so với giới hạn tải từng nền tảng. Số đo của lần QA 1 (−14,1 LUFS, −2,5 dBTP) là bản cũ, không dùng.
- SRT: `captions/subtitles_vi.srt` (30 cue; giống hệt `exports/subtitles_vi.srt` theo qa.md). Phụ đề đã cháy trong MP4. Không có bản tiếng Anh.
- Giọng Hải Đăng (TTS). Phong cách whiteboard, Lemo Opuscar. Asset và giấy phép: `assets/LICENSES.md` (chưa đối chiếu lại trong lượt này).
- Ảnh bìa: `exports/poster.jpg` (frame 5,9 s, trạng thái cuối hook: nhãn "Ví dụ minh hoạ, Python 3.9.6 / đã gc.disable()", 2 dòng code, "còn sống: True True", hai khối trỏ nhau). Xem crop từng nền tảng.
- Nhãn AI: Facebook Reels **bật** khai báo AI; TikTok **bật** AI-generated; YouTube Shorts không bắt buộc (hoạt hình đồ hoạ) nhưng giữ dòng TTS và trả lời trung thực nếu Studio hỏi. Kiểm lại giao diện trước đăng; đây không phải đợt xác minh chính sách mới.
- Lịch đăng do người chọn; agent không lên lịch hay đăng.
- Chân mô tả bắt buộc, nguyên văn trên cả ba nền tảng (tập này không phải EXP nên không có dòng tình huống giả định; không dùng dòng "làng hư cấu"):

```text
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- Nếu bị giới hạn ký tự, cắt đoạn diễn giải và bớt nguồn phụ trước; giữ ít nhất một link hạng A (S1) và dòng chân mô tả.
- Hashtag: không dấu, chữ thường, 5–7 thẻ; `#Shorts` viết hoa (YouTube). Không tự đặt hashtag kênh (tên kênh chưa chốt).
- Không nêu chi phí hay tạm dừng của GC, ngưỡng generation, so sánh với JVM/Go/.NET, tên sản phẩm hay số liệu hiệu năng.
- Số trong caption viết bằng chữ số (0, 1960, 3.9.6), khớp phụ đề.

### Nguồn

ID/URL theo `research/sources.md` của tập này. Chưa kiểm link trong lượt này (không có công cụ web); fact-check đã mở lại S1, S4, S6, S7 ngày 2026-12-08. Người đăng mở lại trước khi dán.

| ID | Hạng | Nguồn / URL | Hỗ trợ |
|---|---|---|---|
| S1 | A | Python docs, gc — https://docs.python.org/3/library/gc.html | `gc.disable()` tắt thu gom tự động; có thể tắt bộ thu nếu chắc không tạo chu trình; `gc.collect()` |
| S4 | A | Python Language Reference, Data model 3.1 — https://docs.python.org/3/reference/datamodel.html | Không còn truy cập được thì "có thể" bị thu hồi; CPython dùng đếm tham chiếu kèm phát hiện chu trình |
| S7 | A | McCarthy 1960, mục 4 — https://www-formal.stanford.edu/jmc/recursive/node4.html | Nguồn gốc ý tưởng đánh dấu rồi thu phần không được đánh dấu |

Nguồn khác trong sources.md (S2, S3, S5, S6 hạng A; S8 hạng B, chỉ tham khảo thư mục) không đưa vào caption.

### Bám fact-check

- Ví dụ là **minh hoạ**: đã `gc.disable()`, chỉ tắt thu gom **tự động**; `gc.collect()` vẫn gọi tay được (nhịp 6 chứng minh). Không viết "tắt hẳn GC".
- Kết quả "còn sống True True, sau `gc.collect()` False False" và số 4 chỉ kiểm trên **Python 3.9.6**; chưa chạy 3.12+. Nếu nêu thì ghi "theo Python 3.9.6"; không khái quát cho mọi bản; không nêu số 4 trong caption.
- Chỉ nói "có thể bị thu hồi" (S4), không "chắc chắn bị thu ngay". CPython thu "phần lớn" đối tượng ngay khi không còn ai với tới, không phải mọi trường hợp.
- Không nói Python dùng mark-and-sweep. Mark-and-sweep chỉ được giới thiệu như một cách; "có từ ý tưởng của McCarthy năm 1960" (bài chưa dùng tên mark-and-sweep, tên là thuật ngữ về sau).
- "Gốc" (biến toàn cục, stack) chỉ là **cách hiểu chung**, không có nguồn trực tiếp; không nêu như định nghĩa trong caption.
- Không nói GC không bao giờ rò rỉ: còn giữ tham chiếu (ví dụ `keep`) thì đối tượng còn sống, `gc.collect()` không thu.
- Không nêu chi phí/tạm dừng GC (câu này đã bị xoá khỏi VO sau fact-check lần 1), không ngưỡng generation, không `__dict__`, không `__del__`.
- Cục tẩy ở nhịp 4 và 7 (đếm về 0, `keep.clear()`) không phải bộ thu; không viết caption khiến hiểu vậy.
- Không có `[OPINION]`/`[EXPERIENCE]` trong tập. Caption không thêm ý kiến cá nhân.

## TikTok

Caption vi:

```text
Xoá hết tên biến bằng del nhưng hai đối tượng trỏ vào nhau vẫn còn sống? Trong ví dụ minh hoạ này (Python 3.9.6, đã gc.disable() để tắt thu gom tự động), đúng vậy. Video giải thích 2 cách tìm đối tượng không còn truy cập được: truy vết từ gốc và đếm tham chiếu, cùng điểm yếu chu trình và vì sao còn giữ tham chiếu thì đối tượng vẫn sống.

Nguồn hạng A: https://docs.python.org/3/library/gc.html

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#python #laptrinh #garbagecollection #cpython #quanlybonho
```

Bật nhãn AI-generated.

## YouTube Shorts

Tiêu đề: **Garbage Collection hoạt động thế nào?** (37 ký tự)

Biến thể: **Garbage Collection trong Python thu hồi bộ nhớ ra sao? (CPython)** · hoặc bản có số tập nếu người đăng muốn đồng bộ chuỗi: **Garbage Collection hoạt động thế nào? (Công nghệ #19)** (chuỗi chưa có quy ước số tập; chỉ dùng nếu chủ kênh chốt).

Mô tả vi:

```text
Hai đối tượng trỏ vào nhau, xoá cả hai tên bằng del, vậy mà vẫn còn sống? Đây là ví dụ minh hoạ trên Python 3.9.6, đã gọi gc.disable() (chỉ tắt thu gom tự động; gc.collect() vẫn gọi tay được).

Quy tắc chung: đối tượng không còn truy cập được từ chương trình thì có thể bị thu hồi. Có hai cách tìm chúng. Cách 1 là truy vết: đi từ các gốc (thường hiểu là biến toàn cục và biến trên stack), đánh dấu thứ với tới được, thu phần không được đánh dấu, ý tưởng có từ McCarthy năm 1960. Cách 2 là đếm tham chiếu: bộ đếm về 0 thì giải phóng; CPython dùng cách này nên phần lớn đối tượng được thu ngay khi không còn ai với tới.

Điểm yếu là chu trình: A trỏ B, B trỏ A thì không bộ đếm nào về 0, nên CPython có thêm bộ phát hiện chu trình. GC không chống được rò rỉ: nếu một list vẫn giữ tham chiếu thì đối tượng còn truy cập được và gc.collect() cũng không thu. Python cho phép tắt bộ thu chu trình nếu bạn chắc chương trình không tạo chu trình.

Kết quả trong ví dụ (True True rồi False False) chỉ kiểm trên Python 3.9.6, chưa kiểm trên các bản mới hơn.

Nguồn:
S1 — Python docs, gc: https://docs.python.org/3/library/gc.html
S4 — Python Language Reference, Data model: https://docs.python.org/3/reference/datamodel.html
S7 — McCarthy (1960), mục 4: https://www-formal.stanford.edu/jmc/recursive/node4.html

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#python #laptrinh #garbagecollection #cpython #quanlybonho #Shorts
```

Upload SRT `captions/subtitles_vi.srt` chỉ nếu cần phụ đề rời; xem preview để tránh hai lớp phụ đề. Khai báo giọng tổng hợp trung thực theo câu hỏi của Studio.

## Facebook Reels

Tiêu đề: **Vì sao xoá biến rồi đối tượng vẫn còn sống?**

Caption vi:

```text
Ví dụ minh hoạ trên Python 3.9.6 (đã gc.disable(), chỉ tắt thu gom tự động): hai đối tượng trỏ vào nhau, xoá cả hai tên bằng del mà vẫn còn sống. Garbage collection thu hồi thứ không còn truy cập được, bằng truy vết từ gốc hoặc đếm tham chiếu. CPython đếm tham chiếu nên phần lớn đối tượng được thu ngay; chu trình là điểm yếu nên có thêm bộ phát hiện chu trình. Còn giữ tham chiếu (ví dụ trong một list) thì đối tượng vẫn sống.

Nguồn hạng A: https://docs.python.org/3/library/gc.html
Đọc thêm: McCarthy (1960) https://www-formal.stanford.edu/jmc/recursive/node4.html

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#python #laptrinh #garbagecollection #cpython #quanlybonho
```

Bật công cụ khai báo AI khi đăng.

## Câu hỏi ghim và nội dung ghim

Câu hỏi: **Trong ví dụ, sau del cả hai tên mà hai đối tượng vẫn sống. Bạn đoán điều gì khiến bộ đếm tham chiếu không về 0?**

Nội dung ghim:

> Mỗi đối tượng trong chu trình còn được đối tượng kia trỏ tới, nên bộ đếm mỗi bên vẫn là 1 dù chương trình không còn truy cập được. Vì thế CPython có thêm bộ phát hiện chu trình; trong ví dụ này nó đã bị tắt tự động bằng gc.disable(), nên phải gọi gc.collect() tay. Kết quả trong video chỉ kiểm trên Python 3.9.6. Nguồn A: S1 https://docs.python.org/3/library/gc.html ; S4 https://docs.python.org/3/reference/datamodel.html

Trả lời comment: giữ đúng "ví dụ minh hoạ" và "Python 3.9.6". Không nói Python dùng mark-and-sweep, không so với JVM/Go/.NET, không nêu số hay thời gian tạm dừng nếu không có nguồn. Nếu có người kể sự cố thật, không trích tên công ty hay dữ liệu nội bộ.

## Gợi ý tập tiếp theo

Theo `backlog/ke_hoach_210_video_cong_nghe.md`, IT-20 "Compiler và Interpreter khác nhau?" là tập kế tiếp của series IT. Chưa sản xuất; đây chỉ là gợi ý, không hứa ngày phát hành. Lịch xoay vòng chi tiết xem §9 của backlog.

## Việc con người làm trước khi đăng

1. Nghe toàn bộ VO theo checklist ở trên (McCarthy, mark and sweep, C Python, G C dot disable/collect, list, delete, "garbage, collection", năm 1960, "không"); nghe lại phần mở đầu để chắc không còn tiếng nam châm rơi.
2. Xem MP4 trên điện thoại ở từng ứng dụng: hook khi tắt tiếng, cỡ chữ (nhãn nhỏ "gốc: cách hiểu chung", "mark-and-sweep (McCarthy, 1960)" khoảng 30–34 px), phụ đề, safe zone.
3. Liếc lại nhịp 3 (21–26 s) có đủ chú thích "gốc: cách hiểu chung".
4. Minor còn mở của QA lần 2, chấp nhận nhưng nên nhìn lại: m6 (70,4–71,2 s) hai khối cô lập chỉ thấy thoáng; m7 (0 s) hộp phụ đề fade-in nên frame 0 chưa có hộp; m8 (hook) code căn trái, và hình nhịp 6 lưu khoảng 0,5 s sau lời. Ngoài ra khoảng lặng 53,25–53,90 s và 72,25–72,83 s cần nghe.
5. Nếu muốn bỏ nhãn "Python 3.9.6": chạy `research/code/onscreen_demo.py` trên Python 3.12+ và dựng lại hình nếu kết quả khác; nếu không, giữ nhãn trong video và caption.
6. 24 fps theo chuẩn Lemo chưa xác nhận thực nghiệm trên từng nền tảng; xem sau khi tải lên bản nháp.
7. Bật nhãn AI: Facebook Reels và TikTok bật; YouTube giữ dòng TTS. Giữ nguyên dòng chân mô tả và tối thiểu một link hạng A trên mỗi caption.
8. Mở lại S1, S4, S7 (chưa kiểm link ở đây); đối chiếu caption không thêm số liệu, tên sản phẩm hay khẳng định tuyệt đối.
9. Chọn ảnh bìa (`exports/poster.jpg`), kiểm SRT hiển thị đúng và không thêm lớp phụ đề che nội dung.
10. Chọn lịch, tự đăng. Sau khi đăng mới ghi URL vào `status.yaml`. Agent không publish.
