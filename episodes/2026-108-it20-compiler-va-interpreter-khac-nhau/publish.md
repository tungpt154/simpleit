# Publish — 2026-108-it20-compiler-va-interpreter-khac-nhau

> Agent chỉ chuẩn bị. Con người kiểm tra và tự đăng; `published` để trống. Chỉ bản vi, bản en tạm dừng.

## Điều kiện đầu vào

- `status.yaml` (cập nhật 2026-12-08): `gates.fact_check: passed`, `gates.qa: passed`, `stage: production`. **Chưa publish-ready**: không chuyển stage cho tới khi người nghe VO và duyệt các mục bên dưới.
- Fact-check: passed (0 blocker, 0 major, 4 minor), kèm "Thay đổi sau gate" (C9 nhịp 7, M1–M4 đã áp dụng vào script) và "Delta fact-check chữ trên hình" (0 lỗi cần đổi hình). Xem [fact-check](fact-check.md).
- QA: passed (vòng 2026-12-08, bản render 18:52 sau khi dựng lại: 0 blocker, 0 major, 10 minor m1–m10; m5 cũ đã xử lý). Xem [qa](qa.md). Reviewer **không nghe được âm thanh**; mọi phát biểu về giọng, nhạc, khoảng lặng là việc của người nghe.
- Việc còn mở trước khi đăng: nghe toàn bộ VO (đã đổi cách đọc PyPy → "pie pie", machine code → đọc liền), xem trên điện thoại, kiểm dung lượng và 24 fps trên từng nền tảng (chưa thử đăng bản nháp; dung lượng bản mới chưa đo trong qa.md vòng này), mở lại link nguồn.
- Lệch giữa các tài liệu (không chặn):
  - Script v1.0 ghi cột thời gian ước lượng 0–76 s; thực tế VO 61,74 s theo `vo.json`, video 63,21 s theo qa.md. Mốc lấy từ `vo.json`, không từ script.
  - Script nhịp 1 ghi dòng 3 "tô đỏ"; hình dùng vàng (qa.md m9, treatment §0 không dùng đỏ).
  - Script nhịp 6 có tuỳ chọn chú thích "1 + 2 đã thành 3" và dòng nguồn `x = 1 + 2`; hình đã bỏ cả hai (fact-check delta: không sai, chỉ bớt giải thích). Caption không được nhắc "1 + 2 đã thành 3" như điều video nói.
  - `dis_demo.py` dùng chuỗi `'DONG 1 DA CHAY'`, hình và script dùng `'dong 1'` theo `research/code/onscreen_demo.py` (fact-check đã ghi).
  - Hook hỏi "Vì sao?" nhưng nguyên nhân chỉ được nối ngầm ở nhịp 5 ("Khớp với việc CPython dịch ra bytecode trước khi máy ảo chạy"), theo fact-check M2. Caption không viết "vì compiler dịch cả file trước".
  - Tôi chưa đối chiếu lại toàn bộ `storyboard.md`; phần đối chiếu chữ trên hình dựa vào qa.md và fact-check delta.

## Điều kiện còn mở và checklist nghe tai

Mốc nhịp lấy từ `assets/audio/vo.vi/vo.json` của bản hiện hành (VO 61,74 s gồm outro; video 63,21 s); mốc từng từ lấy từ mục "Danh sách cần người NGHE" và bảng đồng bộ của qa.md vòng 2026-12-08. Mọi mục trong `pronunciation.tsv` đang là `ear?`. Nghe liền toàn bộ MP4 trên loa điện thoại:

- [ ] 0,00–7,28 s (nhịp 1): hook "Ví dụ minh hoạ: một file Python ba dòng… không dòng nào được in ra. Vì sao?"; "Python" (ASR nghe "phai pin thần" ở "file Python"); "ba dòng"/"dòng ba".
- [ ] 7,58–16,46 s (nhịp 2): "compiler", "source code", "go build", "Go"; **machine code đọc liền** ≈15,24–15,7 s (không còn ngắt giữa machine và code, trọng âm tự nhiên).
- [ ] 16,76–19,48 s (nhịp 3): "interpreter", "source code".
- [ ] 19,78–26,50 s (nhịp 4): **CPython = "C Python"** (≈21,4 s; ASR nghe "xếp Python"); **bytecode = "byte code"** (≈25,8 s: kiểm cụm "chạy byte code đó"; ASR từng nghe "micro đó"); "virtual machine".
- [ ] 26,80–38,96 s (nhịp 5): "SyntaxError" (nếu có đọc), "chia cho không" (số 0), "dòng hai", "dòng một", "C Python" (≈36,2 s), "byte code"; câu "Trong thử nghiệm của mình" (≈27,9–28,6 s) không bị nuốt (ASR nghe "cú" thành "của").
- [ ] Khoảng lặng ≈39,0–39,3 s (giữa nhịp 5 và 6): nghe có tự nhiên không.
- [ ] 39,26–45,58 s (nhịp 6): **dis = "diss" ngắn** (≈40,6–40,9 s; ASR nghe "MotionDisk"/"disk"; phải không thành "disk" hay "đít"); **"ba phẩy mười ba"** (≈42,5 s); "byte code".
- [ ] 45,88–53,80 s (nhịp 7, nói nhanh 45,9–53,6 s): **"Cùng một"** ở ≈46,0 s (kiểm có ngắt lạ); **PyPy = "pie pie"** ở "như C Python hay pie pie" ≈49,3–49,7 s và "pie pie còn có J I T" ≈50,2–51,4 s (không bị nuốt âm, không thành đọc từng chữ cái, hai lần cùng cách đọc); **"J I T"** ≈51,0–51,4 s (đọc từng chữ cái); "compiler dịch ngay trong lúc chương trình chạy".
- [ ] 54,10–58,34 s (nhịp 8): "Nhớ nhé: compiler dịch, interpreter chạy, C Python có cả hai." ("C Python" ≈57,2 s).
- [ ] Khoảng lặng ≈58,34–58,94 s (nếu còn; qa.md ghi ≈59,5–60,2 s là mốc ước tính, nghe lại theo bản mới); 58,94–61,74 s outro nguyên văn "Follow kênh và ấn thích để không bỏ lỡ video mới!" (nay có phụ đề cháy 58,94–62,34 s); nhãn TTS hiện ở cảnh cuối.
- [ ] Nhạc/foley không lấn lời; ngắt câu tự nhiên; nghe cả file một lượt.

Nếu nghe thấy sai hay khó hiểu, tạo lại beat tương ứng, chạy lại timing, render và QA. Không sửa phụ đề cho khớp một lời đọc sai.

## Thông tin chung

- Chuỗi 210 tập công nghệ, IT-20 (mã chỉ để nội bộ, không đưa vào tiêu đề hay caption). Khái niệm: compiler dịch source code sang dạng khác (thường cấp thấp hơn) mà không chạy nó (ví dụ `go build`); interpreter nhận source code và thực thi ngay; CPython có compiler dịch ra bytecode rồi virtual machine chạy; ví dụ minh hoạ file 3 dòng lỗi cú pháp (trong thử nghiệm của mình, file chạy trực tiếp) so với lỗi lúc chạy; `dis` minh hoạ Python 3.13; một ngôn ngữ nhiều cách cài đặt (CPython, PyPy), JIT ở mức khái niệm.
- File: `exports/it20-compiler-va-interpreter-khac-nhau.vi.mp4`. Theo qa.md (vòng 2026-12-08, đo trên mp4 hiện hành): H.264 1080×1920, **24 fps** (1517 frame), AAC 48 kHz stereo; video 63,208 s (≈63,21 s), audio 63,30 s; −14,1 LUFS, LRA 2,1 LU, true peak −2,2 dBTP. Dung lượng bản mới qa.md không ghi (31,0 MB là số của bản cũ, không còn dùng); cần kiểm lại dung lượng file thật. docs/04 không nêu giới hạn dung lượng; chưa so với giới hạn tải từng nền tảng. Tôi không tự đo lại trong lượt này.
- SRT: `captions/subtitles_vi.srt` (26 cue; giống hệt `exports/subtitles_vi.srt` theo qa.md). Cả 26 cue đã cháy trong MP4, kể cả cue 26 (outro, 58,94–62,34 s). Không có bản tiếng Anh.
- Giọng Hải Đăng (TTS, chủ kênh cho phép 2026-11-27 theo qa.md). Phong cách Lemo Opuscar. Asset và giấy phép: `assets/LICENSES.md` (qa.md ghi đủ; chưa đối chiếu lại trong lượt này).
- Ảnh bìa: `exports/poster.jpg` (1080×1920, frame 4,2 s). Đã xem ảnh: tiêu đề 2 dòng "Compiler và Interpreter / khác nhau?", cờ "Ví dụ minh hoạ", 3 dòng code (dòng 3 `while True print('x')` tô vàng và khoanh), ô "không in gì" kèm `SyntaxError: invalid syntax`. Hook đủ thông tin, căn giữa; phần dưới khung (y > 1260) để trống nên khi nền tảng crop 4:5 hoặc 1:1, kiểm tiêu đề không bị cắt. Xem crop từng nền tảng.
- Nhãn AI: Facebook Reels **bật** khai báo AI; TikTok **bật** AI-generated; YouTube Shorts không bắt buộc (hoạt hình đồ hoạ) nhưng giữ dòng TTS và trả lời trung thực nếu Studio hỏi. Kiểm lại giao diện trước đăng.
- Lịch đăng do người chọn; agent không lên lịch hay đăng.
- Chân mô tả bắt buộc, nguyên văn trên cả ba nền tảng (tập này không phải EXP nên không có dòng tình huống giả định; không dùng dòng "làng hư cấu"):

```text
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- Nếu bị giới hạn ký tự, cắt đoạn diễn giải và bớt nguồn phụ trước; giữ ít nhất một link hạng A (S1) và dòng chân mô tả.
- Hashtag: không dấu, chữ thường, 5–7 thẻ; `#Shorts` viết hoa (YouTube). Không tự đặt hashtag kênh (tên kênh chưa chốt).
- Không so sánh tốc độ, không số liệu hiệu năng, không tên sản phẩm ngoài những gì có trong video (Go, CPython, PyPy). Số trong caption viết bằng chữ số (3, 3.13), khớp phụ đề.

### Nguồn

ID/URL theo `research/sources.md` của tập này. Chưa kiểm link trong lượt này (không có công cụ web); fact-check đã mở lại S1 (mục bytecode, CPython, virtual machine), S2, S3, S7, S10 ngày 2026-12-08. Người đăng mở lại trước khi dán.

| ID | Hạng | Nguồn / URL | Hỗ trợ |
|---|---|---|---|
| S1 | A | Python docs, Glossary — https://docs.python.org/3/glossary.html | Mục bytecode: source code được compile ra bytecode, chạy trên virtual machine; mục CPython |
| S2 | A | Python docs, dis — https://docs.python.org/3/library/dis.html | Bytecode là chi tiết cài đặt của CPython, có thể đổi giữa các bản |
| S3 | A | Python Language Reference, Alternate Implementations — https://docs.python.org/3/reference/introduction.html | Nhiều cách cài đặt (CPython, PyPy…); PyPy có JIT |
| S10 | B | Nystrom, Crafting Interpreters, A Map of the Territory — https://craftinginterpreters.com/a-map-of-the-territory.html | Định nghĩa compiler/interpreter, `go build`, "CPython is an interpreter, and it has a compiler" |

Nguồn khác trong sources.md (S4–S9 hạng A, S11 hạng C, S12 code local) không đưa vào caption. S11 (Wikipedia) chỉ để đối chiếu, không dẫn.

### Bám fact-check

- **Không so tốc độ** compiled / interpreted / JIT. Lưu ý: mục "interpreted" trong glossary S1 có câu so tốc độ và câu "Python is an interpreted language"; **không trích hai câu này** dù dẫn S1.
- Không viết "Python là interpreted" hay "Python là compiled". Chỉ nói **CPython** có compiler dịch ra bytecode rồi virtual machine chạy bytecode.
- Không viết "compiler dịch toàn bộ chương trình trước khi chạy" (VO và hình không có chữ "toàn bộ"; S10 không nói vậy).
- Lỗi cú pháp: chỉ "trong thử nghiệm của mình, file chạy trực tiếp, không dòng nào in và báo SyntaxError". Docs không nói thẳng; không khái quát sang REPL, import, `exec`, `.pyc`. Kết quả kiểm trên Python 3.9.6 và 3.13.12.
- Lỗi lúc chạy: `print(1/0)` ở dòng 2 thì dòng 1 vẫn in rồi mới lỗi (cũng chỉ trong thử nghiệm).
- Listing `dis`: **Python 3.13, minh hoạ**; bytecode đổi giữa các bản (S2), không khái quát cho mọi bản. Hai dòng trên hình (`LOAD_CONST 0 (3)`, `STORE_NAME 0 (x)`) nằm sau `RESUME 0`.
- JIT chỉ ở mức khái niệm ("compiler dịch ngay trong lúc chương trình chạy", PyPy có JIT). Không nói JIT của CPython (3.13 thử nghiệm, mặc định tắt: ngoài nội dung video), không nêu JIT nhanh hơn bao nhiêu.
- Không viết "cách chạy là chuyện của cách cài đặt" (đã bỏ sau fact-check C9). Chỉ "một ngôn ngữ có thể có nhiều cách cài đặt".
- Không nêu chi tiết Java/JVM (S9 không dùng trong VO).
- Không có `[OPINION]`. Duy nhất `[EXPERIENCE]` là "Trong thử nghiệm của mình" (kết quả chạy máy, không cần ẩn danh). Caption không thêm ý kiến cá nhân.

## TikTok

Caption vi:

```text
Một file Python 3 dòng, dòng 3 sai cú pháp: trong thử nghiệm của mình (file chạy trực tiếp), không dòng nào được in ra, chỉ có SyntaxError. Video giải thích compiler dịch source code sang dạng khác, interpreter thực thi ngay, và CPython có cả compiler (ra bytecode) lẫn virtual machine. Ví dụ minh hoạ, listing dis trên Python 3.13 và đổi giữa các bản.

Nguồn: https://docs.python.org/3/glossary.html (hạng A) · https://craftinginterpreters.com/a-map-of-the-territory.html (hạng B)

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#compiler #interpreter #python #cpython #bytecode #laptrinh
```

Bật nhãn AI-generated.

## YouTube Shorts

Tiêu đề: **Compiler và Interpreter khác nhau?** (38 ký tự)

Biến thể: **Compiler và Interpreter khác nhau thế nào? CPython làm gì?** (khoảng 62 ký tự) · hoặc bản có số tập nếu chủ kênh chốt quy ước: **Compiler và Interpreter khác nhau? (Công nghệ #20)** (chuỗi chưa có quy ước số tập).

Mô tả vi:

```text
Ví dụ minh hoạ: một file Python 3 dòng, dòng 3 sai cú pháp. Trong thử nghiệm của mình (file chạy trực tiếp), không dòng nào được in ra, chỉ có SyntaxError: invalid syntax. Vì sao?

Hai khái niệm: compiler dịch source code sang một dạng khác, thường cấp thấp hơn, và không chạy nó (ví dụ go build dịch code Go ra machine code rồi dừng). Interpreter nhận source code và thực thi ngay. Thực tế hay kết hợp cả hai: CPython có một compiler dịch source code ra bytecode, rồi một virtual machine chạy bytecode đó.

Với lỗi lúc chạy, ví dụ print(1/0) ở dòng 2, dòng 1 vẫn in rồi mới lỗi (cũng trong thử nghiệm của mình). Muốn xem bytecode, dùng module dis; listing trong video là minh hoạ trên Python 3.13, vì bytecode đổi giữa các bản Python. Cùng một ngôn ngữ có thể có nhiều cách cài đặt, như CPython hay PyPy; PyPy có JIT, tức compiler dịch ngay trong lúc chương trình chạy.

Nguồn:
S1 — Python docs, Glossary (bytecode, virtual machine): https://docs.python.org/3/glossary.html
S2 — Python docs, dis: https://docs.python.org/3/library/dis.html
S10 — Nystrom, Crafting Interpreters, A Map of the Territory (hạng B): https://craftinginterpreters.com/a-map-of-the-territory.html

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#compiler #interpreter #python #cpython #bytecode #laptrinh #Shorts
```

Upload SRT `captions/subtitles_vi.srt` chỉ nếu cần phụ đề rời; xem preview để tránh hai lớp phụ đề (phụ đề đã cháy trong MP4). Khai báo giọng tổng hợp trung thực theo câu hỏi của Studio.

## Facebook Reels

Tiêu đề: **Compiler dịch hay interpreter chạy? CPython làm cả hai**

Caption vi:

```text
Ví dụ minh hoạ: file Python 3 dòng, dòng 3 sai cú pháp, trong thử nghiệm của mình (file chạy trực tiếp) không dòng nào được in. Compiler dịch source code sang dạng khác mà không chạy nó, interpreter thực thi ngay, và CPython có compiler dịch ra bytecode rồi virtual machine chạy. Listing dis trong video là minh hoạ trên Python 3.13, bytecode đổi giữa các bản.

Nguồn hạng A: https://docs.python.org/3/glossary.html
Đọc thêm (hạng B): https://craftinginterpreters.com/a-map-of-the-territory.html

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#compiler #interpreter #python #cpython #bytecode #laptrinh
```

Bật công cụ khai báo AI khi đăng.

## Câu hỏi ghim và nội dung ghim

Câu hỏi: **Trong ví dụ, file có lỗi cú pháp ở dòng 3 thì không dòng nào in. Còn lỗi lúc chạy ở dòng 2 thì dòng 1 vẫn in. Bạn đoán điều gì khác nhau giữa hai trường hợp?**

Nội dung ghim:

> Lỗi cú pháp được báo trước khi dòng nào chạy; lỗi lúc chạy chỉ xảy ra khi tới đúng dòng đó, nên các dòng trước vẫn in. Đây là kết quả trong thử nghiệm của mình với file chạy trực tiếp (Python 3.9.6 và 3.13.12), khớp với việc CPython dịch ra bytecode trước khi virtual machine chạy; không phải quy tắc cho mọi cách chạy. Nguồn A: S1 https://docs.python.org/3/glossary.html ; S2 https://docs.python.org/3/library/dis.html

Trả lời comment: giữ đúng "trong thử nghiệm của mình, file chạy trực tiếp", "Python 3.13, minh hoạ" và "CPython". Không nói "Python là interpreted/compiled", không so tốc độ compiled / interpreted / JIT, không nói JIT của CPython. Không khẳng định hành vi của REPL, import, `exec` hay các bản Python khác nếu chưa kiểm. Nếu có người kể trải nghiệm công việc thật, không trích tên công ty hay dữ liệu nội bộ.

## Gợi ý tập tiếp theo

Theo `backlog/ke_hoach_210_video_cong_nghe.md`, IT-21 "Docker khác Virtual Machine thế nào?" là tập kế tiếp của series IT (thư mục `episodes/2026-109-it21-docker-khac-virtual-machine-the-nao/` đã có nhưng chưa qua QA). Liên hệ chủ đề: tập này nói về "virtual machine" của bytecode, còn Docker và VM là một nghĩa khác của chữ máy ảo, nên nếu đăng tiếp thì nên nói rõ khác biệt khi trả lời comment. Chỉ là gợi ý, không hứa ngày phát hành. Lịch xoay vòng chi tiết xem §9 của backlog.

## Việc con người làm trước khi đăng

1. Nghe toàn bộ VO theo checklist ở trên, ưu tiên: PyPy "pie pie" (≈49,3–49,7 và 50,2–51,4 s), machine code đọc liền (≈15,24–15,7 s), dis "diss" (≈40,6–40,9 s), J I T (≈51,0–51,4 s), C Python (≈21,4 / 36,2 / 48,2 / 57,2 s), byte code (≈25,8 s), "ba phẩy mười ba" (≈42,5 s), "cùng một" (≈46,0 s), "chia cho không", khoảng lặng ngắt nhịp (≈16,1–16,8 s, ≈39,0–39,3 s, quanh outro), nhạc có lấn lời không.
2. Xem MP4 trên điện thoại ở từng ứng dụng: hook khi tắt tiếng, cỡ chữ (chữ nhỏ nhất ở trạng thái nghỉ ≈34–38 px), phụ đề, safe zone.
3. Outro "Follow kênh…" (58,94–62,34 s) nay có phụ đề cháy; m5 cũ đã xử lý, không còn cần chủ kênh xác nhận. Nhãn TTS đủ chữ chỉ ≈1,5 s ở cuối (m10, xem dưới).
4. Minor còn mở của QA vòng 2026-12-08, chấp nhận nhưng nên nhìn lại:
   - m1 (6–7 s): viền khung hook sát biên phải 900, bóng đổ tới 904.
   - m2 (23,5–25,5 s): banner "CPython" và "source code" trôi lên/cắt ở mép trên khi camera đi theo bút; thông tin đã đọc được ở 21,8–23,4 s (chưa sửa từ vòng trước).
   - m3 (40,0–40,3 s và 45,2–45,7 s): ô "virtual machine" mờ chạm/nằm dưới thẻ phụ đề.
   - m4 (≈39,0 s và 45,4–45,9 s): whip có ghost khối trước đè thẻ phụ đề, ≈0,2–0,3 s.
   - m6: nhãn đứng yên ngắn: "dừng" ≈1,1 s (16,2–17,3 s), "đổi giữa các bản" ≈0,9 s (44,5–45,4 s); "= dịch trong / lúc chạy" ≈2,5 s đã đạt.
   - m7 (~17,3–18,1 s): banner INTERPRETER trễ ≈0,5–0,7 s so với lời (VO onset 16,83 s); phụ đề cue 8 trễ 0,2–0,3 s.
   - m8 (28,4–29,0 s): ghi chú "Trong thử nghiệm của mình" viết trễ ≈0,4–0,5 s so với lời; nhãn đã có trong phụ đề từ 26,8 s. Ngoài ra cue 21 +0,2 s, "không chạy" +0,2–0,3 s, banner CPython +0,3 s: sát/vượt ngưỡng ±0,2 s, không sai nghĩa.
   - m9: 24 fps (không phải 30 fps mặc định; chưa xác nhận nền tảng); khối B 8,35–9,7 s là băng ruy-băng trống trong lúc VO nói "Câu trả lời nằm ở hai khái niệm" (thiết kế); dòng 3 tô vàng thay vì đỏ.
   - m10: nhãn TTS cuối chỉ đủ chữ ≈1,5 s (61,7–63,21 s), sát ngưỡng; cue ngắn nhất (cue 20, 1,5 s) sáng chữ ≈1,2 s.
5. 24 fps theo chuẩn Lemo chưa xác nhận thực nghiệm trên từng nền tảng; xem sau khi tải lên bản nháp.
6. Kiểm dung lượng file MP4 thật (qa.md vòng này không ghi) và giới hạn dung lượng/thời lượng của TikTok, YouTube Shorts, Facebook Reels trước khi đăng.
7. Bật nhãn AI: Facebook Reels và TikTok bật; YouTube giữ dòng TTS. Giữ nguyên dòng chân mô tả và tối thiểu một link hạng A (S1) trên mỗi caption.
8. Mở lại S1, S2, S10 (chưa kiểm link ở đây); đối chiếu caption không thêm so sánh tốc độ, không "Python là interpreted/compiled", không câu so tốc độ của glossary.
9. Chọn ảnh bìa (`exports/poster.jpg`), kiểm SRT hiển thị đúng, không thêm lớp phụ đề che nội dung.
10. Chọn lịch, tự đăng. Sau khi đăng mới ghi URL vào `status.yaml`. Agent không publish.
