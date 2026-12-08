# Fact-check — 2026-102-it11-process-va-thread-khac-nhau-the-nao

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker (độc lập)
- **Ngày:** 2026-12-08
- **Kết quả:** passed (0 blocker, 0 major, 4 minor)

Đã tự mở lại: man7.org fork(2), signal(7), pthreads(7); OSTEP ch.26 (PDF tải về, pdftotext). S3/S4/S6/S8 đối chiếu qua trích dẫn trong sources.md (không phải điểm rủi ro; các câu VO tương ứng khớp trích dẫn).

## Khẳng định

| # | Khẳng định | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | Hai thread cùng +1 vào counter 50, kỳ vọng 52, có thể ra 51 | N1, N6 VO + hình | FACT (ví dụ) | S7 | verified: PDF có "eax=50...eax=51...final 51", "correct version should have resulted in 52", Fig 26.7 | — | Giữ nhãn "Ví dụ minh hoạ theo OSTEP" |
| 2 | Process = chương trình đang chạy, có address space | N2 | FACT | S6 | verified | — | — |
| 3 | Linux, sau fork, cha/con ở hai vùng nhớ riêng, ghi bên này không ảnh hưởng bên kia | N3 | FACT | S2 | verified: "run in separate memory spaces"; "Memory writes... do not affect the other" | — | — |
| 4 | Muốn chia sẻ, process phải chủ động dùng shared memory | N3 | FACT | S4 | verified (POSIX shm cho phép process chia sẻ vùng nhớ). "Phải" hơi mạnh vì còn mmap file, pipe/IPC khác | minor | Đề xuất "có thể chủ động dùng shared memory" |
| 5 | Thread cùng process chung bộ nhớ toàn cục (data, heap), mỗi thread stack riêng | N4 | FACT | S1, S7 | verified (nguyên văn S1) | — | — |
| 6 | Mỗi thread có thanh ghi riêng | N4 | FACT | S7 | verified ("own private set of registers", dòng 20 PDF) | — | — |
| 7 | Chia sẻ dữ liệu giữa thread dễ | N6 | FACT | S7 | verified ("make it easy to share data") | — | — |
| 8 | Hai thread cùng ghi biến chung: kết quả phụ thuộc thời điểm chạy, có thể khác mỗi lần; "Đó là race condition" | N6 | FACT | S7 | verified: "called a race condition... results depend on the timing"; "we may get a different result each time". "Đó" áp cho đúng kịch bản ghi đồng thời, khớp | — | — |
| 9 | Hình "50 → 51 (không phải 52)" | N6 on-screen | FACT | S7 | partially: có thể đọc thành "luôn 51"; VO đã hedge "có thể khác mỗi lần" | minor | Đổi thành "50 → 51 (có thể)" hoặc "ví dụ: 51, không phải 52" |
| 10 | Linux: truy cập bộ nhớ sai sinh tín hiệu (SIGSEGV), hành động mặc định kết thúc cả process | N7 | FACT (ghép S5+S1) | S5, S1 | verified: signal(7) "SIGSEGV for an invalid memory access" là thread-directed; "Core: Default action is to terminate the process and dump core"; "disposition is a per-process attribute". Ghép hợp lý, "mặc định" + "trên Linux" đủ hedge (handler tuỳ chỉnh có thể đổi) | — | Có thể bỏ "ghép suy luận" khỏi lo ngại; chữ SIGSEGV trên hình khớp bảng signal(7) |
| 11 | Process cách ly nên lỗi một bên "thường" không kéo bên kia | N7 | FACT hedge | S8, S2 | verified (S8 "one can fail without affecting the other"; "thường" đúng vì còn IPC/shared memory) | — | — |
| 12 | "Tín hiệu lỗi" / "tia lỗi... cả khối process tối đi" | N7 visual | Đơn giản hoá | S5 | verified, không thành sai | — | — |
| 13 | Process hợp hơn cho tác vụ tách biệt, ít chia sẻ dữ liệu; thread không phải lúc nào cũng tốt hơn | N8 | FACT | S7 | verified ("more sound choice for logically separate tasks", dòng 135) | — | — |
| 14 | Demo: thread sửa biến toàn cục thì process chính thấy; process con sửa thì cha vẫn cũ | N5 | FACT | S9, S2, S7 | verified bằng chạy lại | — | — |
| 15 | On-screen "Process con có vùng nhớ riêng" | N5 | FACT | S2 | verified | — | — |
| 16 | Tóm tắt N8 / takeaway | N8 | FACT | tổng hợp | verified, không thêm khẳng định mới | — | — |

## Code
- File: `research/code/share_demo.py` · Môi trường: macOS arm64, python3 chạy lại ngày 2026-12-08 (xem output dưới), env.txt ghi 3.9.6 · Kết quả chạy lại: `sau thread : 1` / `sau process: 1`, khớp output.txt · Khớp lời nói: có.
- Phân tích start method: code chọn "fork" nếu có, nên macOS (mặc định spawn) và Linux dùng fork; đổi mặc định ở Python 3.14 không ảnh hưởng vì code chỉ định tường minh. Nếu chạy trên Windows (chỉ spawn): con import lại module, counter=0 -> 1, cha vẫn 1; kết luận "cha vẫn thấy giá trị cũ" vẫn đúng trong cả hai. VO không nói "bản sao/kế thừa", nên không sai cơ chế. Demo không in giá trị trong con nên chỉ chứng minh gián tiếp (cha còn 1, không phải 2): đủ.
- Minor: README trong code/ ghi "start method fork" trong khi mặc định macOS là spawn; thực tế do code ép fork, nên đúng, nhưng nên nói rõ nếu có chú thích trên hình.
- Không minh hoạ race (GIL); script không trình bày như vậy: ok.

## Hook & tiêu đề
- Được nội dung chứng minh: có. Hook "có thể ra 51" được N6 giải thích; không nói "luôn 51"; có nhãn "ví dụ minh hoạ theo OSTEP". Lưu ý: bản gốc OSTEP mô tả hai thread mỗi thread cộng nhiều lần; ví dụ 50 là minh hoạ hai thread cộng 1 (Fig 26.7), VO dùng đúng như vậy.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII
- [x] Không có EXPERIENCE, không cần checklist ẩn danh
- [x] Nội dung SEC: không có exploit; SIGSEGV chỉ ở mức khái niệm; không có CVE

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 3 (N3 "phải" -> "có thể"; hình N6 "50 → 51 (không phải 52)" dễ đọc thành luôn 51; README code ghi fork cần làm rõ cơ chế ép fork) 
- Gate: passed. Số từ/thời lượng cần đo lại bằng TTS (ngoài phạm vi fact-check).

## Thay đổi sau gate
- Nhịp 3 VO: "Muốn chia sẻ, process phải chủ động dùng shared memory" -> "Muốn chia sẻ, process có thể dùng shared memory" (làm nhẹ hedge, theo minor của gate).
- Nhịp 6 chữ hình: "50 → 51 (không phải 52)" -> "ví dụ: 51, không phải 52" (theo minor của gate).
- Bảng "Khẳng định cần fact-check" trong script.vi.md: cột # đổi thành C1..C12 (chỉ định dạng, để render.py không đọc nhầm thành nhịp VO).
- Không thêm khẳng định mới. Phần cắt độ dài (nếu có) ghi bên dưới.
- Đo TTS (Hải Đăng): lời đọc kết thúc 73,74 s, tổng gồm outro 76,5 s (đạt mục tiêu ≤ 82 / ≤ 88). Không cắt cụm nào.

## Delta fact-check chữ trên hình
- **Ngày:** 2026-12-08 · **Phạm vi:** dòng "N" trong bảng "Chữ trên màn hình" của storyboard.md, đối chiếu `video/film.js`, `video/timeline.json`, `video/onscreen.json`.
- **Kết quả:** passed (0 blocker, 0 major, 1 minor)

| Dòng | Verdict | Bằng chứng |
|---|---|---|
| Nhịp 3: "Process cha" / "Process con" | verified | film.js (txt 'Process cha'/'Process con') chỉ là nhãn, trùng lời đọc "process cha và con" (S2: parent/child chạy trong memory space riêng). Không thêm khẳng định. |
| Nhịp 3: "Muốn chia sẻ: shared memory" (bridge mờ, sáng ở câu cuối) | verified | VO giữ hedge "process có thể dùng shared memory" (script.vi.md nhịp 3; timeline.json dòng 132). Chữ hình là nhãn ngắn, không nói "phải"; cầu nối ghost đến câu cuối (film.js ~257). Khớp S4. |
| Nhịp 5: code `share_demo_screen.py` (18 dòng) | verified | Chạy lại `python3 -I` có timeout 30s: share_demo.py và share_demo_screen.py đều exit 0, output giống từng byte (cmp SAME): `sau thread : 1` / `sau process: 1`, khớp output.txt và `video/onscreen.json` (18 dòng code, 2 dòng output). Bản rút gọn chỉ đổi `from threading import Thread`, tách dòng, biến `ms`/`ctx`; logic chọn fork/spawn giữ nguyên. Hình không có chú thích spawn/fork nên không thêm khẳng định. |
| Nhịp 5: tiêu đề "share_demo.py" trong khi code hiển thị là bản rút gọn | minor | Tên file trên hình là share_demo.py nhưng nội dung là share_demo_screen.py (khác dòng chữ). Hành vi đã kiểm bằng nhau nên không sai kỹ thuật. Đề xuất: đổi nhãn thành "share_demo.py (rút gọn)" hoặc để nguyên và giữ ghi chú trong storyboard. |
| Nhịp 6: thẻ "50" rồi "51" trên mỗi thread | verified | Đúng ví dụ OSTEP Fig 26.7 (cả hai đọc 50, cùng ghi 51; S7, đã mở ở gate). film.js: tag đổi 50→51 tại r_time. Nằm trong khuôn "ví dụ", không khẳng định sự cố thật. |
| Nhịp 6: số 52/51 nhấp nháy | verified | film.js: nhấp 52↔51 trong 1,1 s rồi chốt 51; 52 là kết quả đúng khi không đụng nhau, 51 khi đụng. Khớp VO "có thể khác mỗi lần" (S7: "may get a different result each time"). Không ngụ ý luôn 51. |
| Nhịp 6: "ví dụ: 51, không phải 52" | verified | Giữ nguyên chữ theo điều kiện gate; xuất hiện tại r_51 (timeline 50,46 s). |
| Gate: nhịp 3 VO "có thể dùng shared memory" | giữ | script.vi.md và timeline.json có "có thể". |
| Gate: cờ "Ví dụ minh hoạ theo OSTEP" từ frame 0 | giữ | film.js scene 1 vẽ plate+txt cờ không có alpha/hiệu ứng vào, nên hiện từ frame 0. |

Ghi chú không phải lỗi: nhấp nháy 52 xảy ra khoảng 47,75-50,46 s trước khi chữ "ví dụ:" hiện, trong lúc VO đang nói "có thể khác mỗi lần"; cờ OSTEP chỉ ở nhịp 1. Hơi thiếu nhãn "ví dụ" tại thời điểm đó nhưng chữ "race condition" và VO đã bao ngữ cảnh; không nâng thành lỗi.

Không có khẳng định mới, PII hay nội dung an ninh mới. Gate giữ nguyên `passed`.

## Delta fact-check lần 2 (sau QA)
- **Ngày:** 2026-12-08 · **Phạm vi:** thay đổi của producer sau QA lần 1 (qa.md "Sửa sau QA lần 1"): nhãn code, cờ OSTEP nhịp 6, retime phụ đề nhịp 6, đổi hình vòng/khung hook (không đổi chữ).
- **Kết quả:** passed (0 blocker, 0 major, 1 minor ghi chú đồng bộ tài liệu)

| Mục | Verdict | Bằng chứng |
|---|---|---|
| Nhãn "share_demo.py (rút gọn)" | verified | film.js dòng 354-356 vẽ đúng chuỗi này. Chạy lại `python3 -I` có timeout 20 s: share_demo.py và share_demo_screen.py đều exit 0, output giống nhau từng byte (cmp SAME): `sau thread : 1` / `sau process: 1`. Nhãn "rút gọn" đúng sự thật (đổi import, tách dòng, biến `ms`; cùng hành vi). Đóng minor của delta lần 1. |
| Cờ "Ví dụ minh hoạ theo OSTEP" hiện thêm suốt nhịp 6 | verified | Cùng chuỗi đã pass (film.js `exampleFlag`, dòng 161-165, dùng chung cho hook và nhịp 6). Khớp S7/OSTEP Fig 26.7: ví dụ minh hoạ, không nhận là sự cố thật. Giải quyết ghi chú lần 1 (nhấp 52 từng thiếu nhãn "ví dụ"). |
| Gate: "ví dụ: 51, không phải 52" + "có thể khác mỗi lần" không ngụ ý "luôn 51" | giữ | Chữ thẻ không đổi (film.js dòng 433-434); VO nhịp 6 giữ "có thể khác mỗi lần"; nhấp 52/51 vẫn có; cờ "ví dụ" nay bao cả đoạn nhấp. |
| Retime phụ đề nhịp 6 (cue 21-24: 44,30 / 45,78 / 47,76 / 49,18 s) | verified (theo qa.md) | Chỉ đổi mốc thời gian, không đổi chữ lời đọc; producer báo lệch words.json ≤ 0,12 s. Không có khẳng định mới. |
| Đổi hình vòng/khung hook | verified | Chỉ hình dạng, không đổi chữ. |

Minor (đồng bộ tài liệu, không ảnh hưởng nội dung): bảng "Chữ trên màn hình" dòng nhịp 6 trong storyboard.md chưa liệt kê cờ "Ví dụ minh hoạ theo OSTEP" (chỉ ghi ở nhịp 1), dù video đã hiện. Đề xuất storyboarder/producer cập nhật cho khớp.

Không có khẳng định mới, PII hay nội dung an ninh mới. Gate giữ `passed` (status.yaml không đổi).
