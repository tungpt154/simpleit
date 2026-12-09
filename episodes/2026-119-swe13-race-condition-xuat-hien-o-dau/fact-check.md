# Fact-check — 2026-119-swe13-race-condition-xuat-hien-o-dau

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker
- **Ngày:** 2026-12-10
- **Kết quả:** passed (0 blocker, 0 major, 7 minor)

Đã tự mở lại S1–S4 ngày 2026-12-10 và tự chạy lại code (không dùng output.txt có sẵn).

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "Hai luồng cùng cộng 1 vào một bộ đếm đang là 0. Kết quả có thể là 1, không phải 2." | VO + hình #1 (hook) | ASSUMPTION (mô phỏng) | D1 | verified | — | "có thể" đúng phạm vi: lịch ABAABB cho 1. Không nói tần suất. |
| 2 | "Đây là ví dụ giả định, mô phỏng theo thứ tự các bước." | VO #1 | ASSUMPTION | D1 | verified | — | Đúng bản chất demo.py. |
| 3 | "Phép cộng này gồm ba bước: đọc giá trị, cộng 1, rồi ghi lại." | VO #2 | FACT/mô hình | S2, D1 | partially | minor | S2 chỉ nói `i = i+1` không nguyên tử, không đếm "ba bước". Đề xuất: "có thể tách thành ba bước" hoặc gắn nhãn mô hình. |
| 4 | "Tài liệu Python liệt kê i = i + 1 là không nguyên tử, dù đã có GIL." | VO #2 | FACT | S2 | verified | — | Mục "These aren't" của FAQ có `i = i+1`. |
| 5 | "Python chỉ chuyển luồng giữa các lệnh bytecode." | VO #2 | FACT | S2 | verified (bỏ hedge) | minor | S2: "In general, Python offers to switch among threads only between bytecode instructions". Lời bỏ "In general/thường". Đề xuất: "Nói chung, Python chỉ chuyển luồng giữa các lệnh bytecode." Nghĩa còn lại (mỗi lệnh bytecode nguyên tử, cả dòng không) khớp S2; không đơn giản hoá thành sai. |
| 6 | A đọc 0 / B đọc 0 / A ghi 1 / B cộng 1 vào 0 đã đọc, ghi 1 / "kết quả chỉ là 1" | VO + hình #3 | ASSUMPTION (mô phỏng) | D1 | verified | minor | Khớp trace: A read 0, B read 0, A add 1, A write 1, B add 1, B write 1 → 1. Nhãn script "FACT" nên là ASSUMPTION/mô phỏng cho nhất quán. |
| 7 | "Đây là race condition: kết quả phụ thuộc thứ tự các luồng xen kẽ." | VO #4 | FACT (định nghĩa) | S1 (gián tiếp) | partially | minor | S1 không dùng câu này, chỉ mô tả "timing window". Ý đúng, cùng tinh thần. Đề xuất: đặt "Theo CWE-362" trước cả hai vế, hoặc bỏ nguồn gán cho vế đầu. |
| 8 | "Theo CWE-362, đoạn mã cần truy cập độc quyền vào dữ liệu dùng chung, nhưng có khoảng thời gian đoạn mã khác chạy cùng lúc và sửa được nó." | VO #4 | FACT | S1 | verified | minor | Nghĩa khớp S1 ("concurrent code sequence requires temporary, exclusive access to a shared resource, but a timing window exists in which the shared resource can be modified by another code sequence operating concurrently"). Lệch nhỏ: bỏ "tạm thời"; "tài nguyên dùng chung" thu hẹp thành "dữ liệu dùng chung". Chấp nhận được cho video. Có thể nói "tài nguyên dùng chung". |
| 9 | "Khi một luồng đã giữ threading.Lock, luồng khác muốn lấy phải chờ đến khi khoá được nhả." | VO #5 | FACT | S3 | verified | — | acquire() chặn đến khi release() ở luồng khác. |
| 10 | "Chạy lại lịch cũ: B chờ A xong, kết quả là 2." | VO #5 | ASSUMPTION (mô phỏng) | D1, S3 | verified | minor | Trace interleaved_lock cho 2 (A unlock rồi B lock, B read 1). Nhãn "FACT" nên đổi thành mô phỏng. |
| 11 | "Cách thứ hai là bớt dùng chung dữ liệu, như CWE khuyên." | VO #6 | FACT | S1 | verified | — | S1 Mitigation (Architecture and Design): "Minimize the usage of shared resources". |
| 12 | "PostgreSQL ở mức Read Committed bắt UPDATE thứ hai chờ UPDATE đầu xong." | VO #6 | FACT | S4 | partially (thiếu phạm vi) | minor | S4: chỉ khi UPDATE thứ hai tìm thấy hàng đã bị transaction đồng thời khác cập nhật (cùng một hàng), chờ đến khi transaction đó commit/rollback, rồi (nếu commit) áp dụng lên phiên bản mới sau khi đánh giá lại WHERE. Câu hiện tại thiếu "cùng một hàng" và "đến khi transaction kia kết thúc". Có thể bị hiểu là mọi UPDATE đều xếp hàng. Đề xuất: "bắt UPDATE thứ hai trên cùng một hàng chờ transaction đầu kết thúc". Phạm vi còn lại (PostgreSQL, Read Committed, lệnh đơn) được giữ đúng, không nới sang mức khác hay DB khác. |
| 13 | "Theo mình, nếu làm được, hãy gộp đọc và ghi thành một lệnh UPDATE." | VO #6 + hình #6 | OPINION | S4 (chỉ gián tiếp) | verified là opinion, đã đánh dấu | minor | VO có "Theo mình" + "nếu làm được" (đủ hedge). Nhưng cột on-screen chỉ ghi "Một lệnh UPDATE (PostgreSQL, Read Committed)", phần ý kiến chỉ nằm ở cột visual. Storyboard phải hiện rõ "Theo mình" trên thẻ. Cũng nên tránh hiểu nhầm S4 đã khẳng định "tránh mất cập nhật": S4 chỉ mô tả cơ chế chờ + áp dụng lên bản mới; kết luận là suy luận của tác giả, nên giữ ở dạng ý kiến. Ví dụ UPDATE phải tính từ giá trị hiện tại (vd. `SET n = n + 1`), không phải gán giá trị đã đọc từ trước; nếu thêm ví dụ thì đánh dấu giả định. |
| 14 | "Race có thể khó bắt khi khoảng thời gian hẹp." | VO + hình #7 | FACT | S1 | verified (diễn đạt mềm hơn nguồn) | — | S1: black box testing không phát hiện được race có timing window rất hẹp. "Có thể khó bắt" an toàn. |
| 15 | "Video này chỉ mô phỏng." / "Chỉ là mô phỏng" | VO + hình #7 | ASSUMPTION | D1 | verified | — | Trung thực. |
| 16 | Code trên hình: `tmp = shared["counter"]` / `tmp = tmp + 1` / `shared["counter"] = tmp` | Code | code | D1 | verified | — | Khớp worker() trong demo.py (onscreen_pip.py assert chuỗi tồn tại; khác dấu nháy đơn/kép, không ảnh hưởng). |
| 17 | Đổi `counter += 1` thành `counter = counter + 1` / `i = i + 1` | VO, code | — | S2 | verified, không gây hiểu sai | — | Script không nói gì về `+=`, đúng ghi chú researcher (S2 không liệt kê `+=`). Hình dùng `tmp`, VO nói "bộ đếm" nên không ngụ ý `+=` an toàn hay không an toàn. Điều kiện giữ: không thêm câu "counter += 1 không nguyên tử" nếu không có nguồn; D2 (dis 3.9.6) chỉ là bằng chứng cục bộ, không đưa lên hình. |
| 18 | "Giảm dùng chung dữ liệu / Một lệnh UPDATE" thẻ | Hình #6 | FACT/OPINION | S1, S4 | verified | — | Xem #11, #13. |

## Code
- File: `research/code/verify.py`, `onscreen_pip.py`, `demo.py` · Môi trường: Python 3.9.6 (macOS) · Kết quả chạy lại: `python3 -B verify.py` → serial 2, interleaved 1, interleaved_lock 2, real threads with Lock 2000, ALL ASSERTS OK; `python3 -B onscreen_pip.py` → onscreen ok {serial: 2, interleaved: 1, locked: 2}; onscreen.json khớp. · Khớp lời nói: có.
- Ghi chú: `python3 -I verify.py` lỗi import `demo` (chế độ isolated bỏ thư mục script khỏi path); chạy theo README (`-B`) thì đạt. Không phải lỗi nội dung.
- "Bản có khoá" dùng acquire(blocking=False) để bộ lập lịch đơn luồng mô phỏng chờ; kết quả tương đương hành vi chặn của S3. Không có bản race thật không khoá, đúng cam kết "không hứa tái hiện".
- Phiên bản: không dùng khẳng định nào phụ thuộc phiên bản Python. S2/S3 là docs bản hiện hành, ghi đúng.

## Hook & tiêu đề
- Được nội dung chứng minh: có. Hook nói "có thể là 1" và mô phỏng chứng minh đúng một lịch hợp lệ; không clickbait, không nói tần suất. Tiêu đề "Race condition xuất hiện ở đâu?" được trả lời bằng ví dụ đọc-cộng-ghi trên dữ liệu dùng chung. Hơi hẹp so với "ở đâu" (không nhắc TOCTOU/kiểm-tra-rồi-làm) nhưng không sai; chấp nhận.

## Cờ "giả định"
- VO #1 và hình #1 có cờ; #7 có "Chỉ là mô phỏng". Brief yêu cầu cờ trên hình suốt thời gian hiển thị ví dụ; cột on-screen của #2–#5 không có. Đề xuất (minor): storyboard giữ badge "Ví dụ giả định" thường trực trong #1–#5. Và đổi nhãn #3, #5 từ FACT sang ASSUMPTION/mô phỏng.

## Độ dài VO
- Header ghi ~265 từ; đếm token thực tế 244 (265 nếu tính cả phần phiên âm "i bằng i cộng 1", "C W E ba sáu hai"). Ước lượng 75–85 s, biên trên vượt giới hạn brief (VO ≤ 82 s; tổng ≤ 88 s; tuyệt đối 100 s). Cột thời điểm kết thúc ở 88 s. Cần đo TTS thật. Nếu >82 s, cắt bớt ở #5/#6 (vd. bỏ câu "Với cơ sở dữ liệu…" lặp phạm vi). Minor, chờ đo.
- Phát âm (chỉ ghi nhận): pronunciation.tsv còn toàn `ear?` (GIL, bytecode, CWE, threading Lock, PostgreSQL, Read Committed, UPDATE, A/B); chưa chạy en_check, người nghe duyệt sau khi có TTS.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII
- [x] Không có EXPERIENCE, không cần checklist ẩn danh
- [x] Không phải nội dung SEC nghiêng tấn công. CWE-362 chỉ trích dẫn khái niệm; không exploit, không payload; code chỉ là mô phỏng bộ đếm.
- Không có số liệu benchmark, tần suất, tên công ty/sự cố.

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 7 (#3, #5, #6/#10 nhãn, #7, #12, #13 on-screen, độ dài VO/badge)
- Đề xuất ưu tiên cho scriptwriter (không bắt buộc để qua gate): sửa #12 thêm "cùng một hàng"; thêm "Theo mình" vào chữ trên hình #6; thêm "Nói chung" ở #5; đổi nhãn #3/#5 sang mô phỏng; đo TTS.

## Áp dụng sau gate (2026-12-10, chỉ thu hẹp/làm rõ)
"gồm ba bước"→"có thể tách thành ba bước"; thêm "Nói chung," trước câu bytecode; "Theo CWE-362" đứng trước vế "kết quả phụ thuộc thứ tự…"; "UPDATE thứ hai trên cùng một hàng"; thẻ hình "Theo mình: một lệnh UPDATE…". Storyboard: badge "Ví dụ giả định/mô phỏng" cố định suốt nhịp 2–5 (nhãn #3, #5 là ASSUMPTION); không đưa `+=` hay `dis` 3.9.6 lên hình.

## Ghi chú production (2026-12-10)
VO đo thật: kết thúc 69,2 s (outro 66,4–69,2), nằm trong ngưỡng ≤ 82 s; **không cắt chữ nào** sau gate. Phụ đề và chữ trên hình giữ nguyên script; chữ mới của phim (nhãn "Bộ đếm", A/B, "3 bước: đọc · cộng · ghi", "Kết quả: 1 (cần 2)", badge "Ví dụ giả định · mô phỏng"/"Chỉ là mô phỏng", dòng outro + nhãn TTS) liệt kê ở cột N của `storyboard.md`, cần delta fact-check.

## Delta fact-check chữ trên hình (2026-12-10)

Phạm vi: chữ thật trong `video/src/film.js` (lớp 2D + decal), `video/TREATMENT.md`, `captions/subtitles_vi.srt`. Chạy lại `python3 -B onscreen_pip.py` trong `research/code`: `onscreen ok {serial: 2, interleaved: 1, locked: 2}`; `onscreen.json` khớp (interleaved: A read 0, B read 0, A add 1, A write 1, B add 1, B write 1 → 1; locked: A lock … A unlock, B lock, B read 1, B add 2, B write 2 → 2). Số trên hình (A read/B read/write, "Kết quả: 1 (cần 2)", "kết quả 2", thẻ bay) đều lấy từ timeline sinh từ json, không gõ tay.

| # | Chữ trên hình | Nguồn | Verdict | Mức | Ghi chú |
|---|---|---|---|---|---|
| D1 | Badge "Ví dụ giả định · mô phỏng" (nhịp 1–6) và "Chỉ là mô phỏng" (nhịp 7) | D1 | verified | — | Trung thực, đúng bản chất demo; hiện suốt nhịp 1–6 như brief yêu cầu. |
| D2 | "Bộ đếm" + số 0/1/2 trên thẻ | D1 | verified | — | Giá trị lấy từ tileKeys theo steps json. Nhịp 6: bộ đếm 0→1→2 qua hai lệnh UPDATE là minh hoạ (D1 không mô phỏng DB), nằm dưới badge "mô phỏng", nhất quán với S4 (UPDATE thứ hai chờ rồi áp dụng lên bản mới). Không thành sai. |
| D3 | Tên luồng A, B (bảng chữ cái, dòng log) | D1 | verified | — | Khớp tên luồng trong demo. |
| D4 | "3 bước: đọc · cộng · ghi" | S2, D1 | verified, nhưng nói mạnh hơn VO | minor | VO nói "có thể tách thành ba bước"; hình không hedge. Hình ngay bên dưới là 3 dòng code của mô hình trong D1 và badge "mô phỏng" đang hiện, nên đọc là mô hình, không phải tuyên bố "đúng 3 bước" về CPython; S2 không nói về số bước. Gợi ý (không bắt buộc): "Mô hình 3 bước: đọc · cộng · ghi". |
| D5 | "Kết quả: 1 (cần 2)" | D1 | verified | — | finalBad=1, expected=2 từ json. |
| D6 | "with lock:" ; "B chờ → kết quả 2 (cùng lịch)" | S3, D1 | verified | — | `with lock:` là cú pháp Lock hỗ trợ (S3). Kết quả 2 từ json; "cùng lịch" đúng với interleaved_lock (cùng lịch ABAABB, B bị chặn). |
| D7 | "Theo mình: một lệnh UPDATE" / "(PostgreSQL, Read Committed)" | S4, OPINION | verified | minor | "Theo mình" đã đánh dấu ý kiến trên thẻ. Dòng phạm vi giữ đúng DB và mức cô lập; "cùng một hàng" chỉ có trong VO/phụ đề, không có trên thẻ. Chấp nhận vì VO đọc cùng lúc; gợi ý thêm "cùng một hàng" nếu còn chỗ. |
| D8 | "Giảm dùng chung dữ liệu" | S1 | verified | — | Mitigation "Minimize the usage of shared resources". |
| D9 | "Khó bắt khi khung thời gian hẹp" | S1 | verified | minor | S1: kiểm thử hộp đen khó phát hiện race có timing window rất hẹp. Hình bỏ chữ "có thể" của VO, nhưng đã là nhận định chung hợp lý của nguồn. |
| D10 | "Race condition" / "CWE-362: khoảng thời gian bị chen vào"; ngoặc/vòng mint | S1 | verified | — | Khớp "timing window". |
| D11 | Outro "Follow kênh và ấn thích / để không bỏ lỡ video mới!" + "Giọng đọc tạo bằng TTS (AI)" | quy ước series | verified | — | Câu outro cố định của series; nhãn TTS trung thực. Không có số liệu hay tên riêng. |
| D12 | Không có `+=`, `dis`, bytecode, tần suất, tên công ty trên hình | — | verified | — | Đã grep nội dung film.js: không có. Code hiện `tmp = shared["counter"]` v.v. khớp `onscreen.json`. |

Ghi nhận ngoài phạm vi chữ: `words.json` (ASR "heard") nghe "CV cap e", "PosterSquiller" cho CWE/PostgreSQL; chuyện phát âm do người nghe duyệt (đã ghi từ trước), không ảnh hưởng chữ trên hình.

**Kết luận delta: passed.** 0 blocker, 0 major, 3 minor (D4, D7, D9). Không có chữ sai; `gates.fact_check` giữ `passed`. Đề xuất tuỳ chọn cho lần dựng sau: "Mô hình 3 bước…", thêm "cùng một hàng" trên thẻ UPDATE.
