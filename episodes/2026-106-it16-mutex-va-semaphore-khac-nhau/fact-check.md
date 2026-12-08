# Fact-check — 2026-106-it16-mutex-va-semaphore-khac-nhau

- **Script đã kiểm:** script.vi.md (v1.0)
- **Người/agent kiểm:** fact-checker (độc lập)
- **Ngày:** 2026-12-08
- **Kết quả:** passed (0 blocker, 0 major, 5 minor)

Đã tự mở lại: POSIX pthread_mutex_unlock (S4), Python threading docs (S3, bản hiện hành). Các nguồn S1, S2, S5, S6 đối chiếu theo trích dẫn trong sources.md, định nghĩa chuẩn, không mâu thuẫn. Đã chạy lại 3 file code bằng `python3 -I` (Python 3.9.6).

## Khẳng định

| # | Khẳng định | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | Mutex là khoá loại trừ tương hỗ; luồng trong vùng găng thì luồng khác bị chặn ngoài | Beat 2 VO/hình | FACT | S2, S4 | verified | — | |
| 2 | Mutex POSIX: luồng khoá là chủ sở hữu | Beat 3 | FACT | S4 ("calling thread as its owner") | verified | — | |
| 3 | Luồng khác mở khoá: "không xác định, hoặc báo lỗi, tuỳ loại" | Beat 3 | FACT | S4 | verified | minor | Bảng S4 đã mở lại: NORMAL/DEFAULT non-robust = undefined behavior; ERRORCHECK, RECURSIVE = error returned; NORMAL/DEFAULT robust = error returned. VO "tuỳ loại" đúng, không sai. Chỉ cần đừng ghi trên hình gán cứng "NORMAL = lỗi". Hình hiện tại ổn |
| 4 | Python threading.Lock không có chủ sở hữu, luồng bất kỳ release được | Beat 8 | FACT | S3; ownership_demo.py | verified | — | Docs: "not owned by a particular thread when locked"; chạy lại: luồng khác release, locked() = False |
| 5 | Semaphore là bộ đếm: acquire giảm, release tăng, về 0 thì chờ | Beat 5 | FACT | S1, S3, S5, S6 | verified | — | Khớp nguyên văn docs Python |
| 6 | "Semaphore 3 nghĩa là có 3 chỗ" | Beat 5 | FACT (đơn giản hoá) | S3 | verified | — | Đơn giản hoá không thành sai |
| 7 | 4 luồng cộng bộ đếm dưới `with lock` ra đúng 400000 | Beat 4 hình | FACT/ASSUMPTION | code | verified | — | Chạy lại: `counter = 400000 (ky vong 400000)`. 4 x 100000 = 400000. Không hứa "không lock thì sai" |
| 8 | 8 luồng, Semaphore(3), đỉnh đồng thời = 3 | Beat 6 | FACT/ASSUMPTION | code | verified | — | Chạy lại: `peak concurrent = 3 (toi da 3)`. Lưu ý: kết quả = 3 do cận trên; chạy thật có thể ra <3 nếu lịch trình bất lợi (sleep 0.1s làm điều này rất khó). Chấp nhận |
| 9 | "Biến đếm đỉnh vẫn cần thêm 1 lock riêng" | Beat 6 VO | FACT (suy từ code) | code `guard` | partially | minor | Đúng về logic (peak = max(...) là read-modify-write chung giữa tối đa 3 luồng, nên cần bảo vệ), nhưng không có câu nguồn. Đề xuất: giới hạn phạm vi, ví dụ "Ở ví dụ này, biến đếm đỉnh vẫn cần thêm 1 lock riêng" và đổi nhãn thành "suy luận từ code", hoặc xoá câu (không ảnh hưởng ý chính). Hình phải hiển thị dòng `guard` nếu giữ câu này |
| 10 | Docs Python lấy ví dụ giới hạn kết nối tới database server; maxconnections = 5 | Beat 7 | FACT | S3 | verified | minor | Mở lại docs: "Semaphores are often used to guard resources with limited capacity, for example, a database server", `maxconnections = 5`, dùng BoundedSemaphore. VO nói "semaphore" chung, chấp nhận. Nếu hình ghi `Semaphore(5)` thì sai chi tiết, phải ghi `BoundedSemaphore` hoặc chỉ ghi "5 ô" như storyboard hiện tại |
| 11 | Semaphore nhị phân khởi tạo 1, dùng như khoá | Beat 8 | FACT | S1 §31.2 | verified | — | |
| 12 | "Thường nó (semaphore nhị phân) không có chủ sở hữu" | Beat 8 | suy luận | S1, S3, S5, S6 | partially | minor | Không có câu nguyên văn tổng quát. Dữ kiện nền đúng: sem_post/release không ràng buộc luồng đã wait/acquire; docs Python không đòi cùng luồng. Hedge "thường" + "tuỳ thư viện" đủ để không thành sai. Đề xuất đổi nhãn beat 8 từ FACT sang "FACT [S3][S4] + suy luận (hedge)" cho trung thực. Không cần sửa VO |
| 13 | Lock của Python cũng không có chủ sở hữu → "có hay không là tuỳ thư viện" | Beat 8, 9 | FACT | S3, S4 | verified | — | Kết luận hợp lý: POSIX mutex có, Python Lock không |
| 14 | Không nói "Semaphore(1) tương đương Lock của Python" | toàn script | — | notes | verified | — | Đã tìm: script không có câu này. Câu "Lock của Python cũng không có" chỉ nói về ownership, không đồng nhất hai thứ. Lưu ý lúc dựng: hình beat 8 đặt "Python Lock / semaphore" chung một thẻ, tránh dấu "=" hoặc cách vẽ ngụ ý tương đương |
| 15 | Ví dụ phòng họp / 3 máy in là giả định | Beat 1, 4, 6 | ASSUMPTION | — | verified | — | VO beat 1 nói "tình huống giả định", beat 6 "máy in giả định"; hình có nhãn "Ví dụ giả định" ở beat 1, 4, 6. Đạt |

## Code
- Files: `research/code/lock_counter.py`, `semaphore_limit.py`, `ownership_demo.py` · Môi trường: Python 3.9.6, Darwin arm64, `python3 -I`, timeout 60 · Kết quả: 400000 / peak = 3 / ownership (False, RuntimeError, False, True), khớp output.txt · Khớp lời nói: có.
- Minor: docs tham chiếu 3.15.2 nhưng chạy thử trên 3.9.6; API dùng ổn định, chấp nhận (đã ghi trong README). Hình nên ghi "Python 3".
- Dòng kết quả trên hình phải lấy từ output chạy; chuỗi in có "ky vong"/"toi da" không dấu, hình chỉ cần lấy phần số hoặc dịch có dấu mà giữ số.

## Hook & tiêu đề
- Được nội dung chứng minh: có. Hook #1 (1 chỗ vs 3 chỗ, ghi giả định) khớp beat 2-6; không clickbait, không hứa quá.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII
- [x] Không có EXPERIENCE nên không cần checklist ẩn danh
- [x] Không phải nội dung SEC

## Ghi chú khác (không phải lỗi sự thật)
- Độ dài: beat 9 kết thúc 85s, mục tiêu VO <= 82s; phải đo lại bằng TTS thật như script đã ghi.
- Thuật ngữ: "owner" chỉ ở hình, đã có nghĩa "chủ sở hữu".

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 5 (#3, #9, #10, #12, phiên bản Python) -> gate: passed

## Thay đổi sau gate
- 2026-12-08, bước giọng đọc: chỉ xoá, không thêm khẳng định.
  - Beat 6 (VO + hình): XOÁ câu "Biến đếm đỉnh vẫn cần thêm 1 lock riêng." theo đề xuất khoản #9 (minor, khẳng định chỉ suy từ code, không có nguồn). Hệ quả: hình beat 6 không cần chú thích `guard` / "lock phụ để đếm".
  - Không còn hedge hay cờ giả định nào bị cắt (VO vẫn giữ "giả định" ở beat 1 và 6, "thường", "tuỳ loại", "tuỳ thư viện").
  - Khoản #3, #10, #12, #14: không đổi VO (đã đúng hedge); lưu ý cho hình giữ nguyên như đã ghi trong bảng.
  - Định dạng (không đổi nội dung): bảng "Khẳng định cần fact-check" trong script.vi.md đổi cột # từ `1..12` sang `C1..C12` vì `lib.read_vo_beats` nhận nhầm các dòng `| N |` thành nhịp VO.

## Delta fact-check chữ trên hình (2026-12-08, storyboard microgame)

Phương pháp: đối chiếu bảng "Chữ trên màn hình" của storyboard.md với script.vi.md, `video/onscreen.json`, chuỗi chữ trong `video/film.js`, và frame trích từ mp4 (20,5 s; 56 s). Chạy lại code bằng `python3 -I` (timeout 60, Python 3.9.6). Không sửa script/storyboard/video.

| Dòng chữ/code/số | Verdict | Bằng chứng |
|---|---|---|
| Tiêu đề "Mutex và Semaphore khác nhau?" | verified | Trùng title tập; hook đã pass; tiêu đề hiện suốt phim, không thêm khẳng định |
| CHỌN CÔNG CỤ! / VÀO VÙNG GĂNG! / KHOÁ LẠI! / ĐẾM CHỖ! / GIÀNH MÁY IN! / GIỚI HẠN! / TÓM LẠI! | verified | Chỉ là nhãn hành động theo nhịp, khớp ý beat tương ứng (script #1, 2, 4, 5, 6, 7, 9); không chứa số liệu hay phát biểu mới |
| AI MỞ KHOÁ? (beat 3) | verified | Câu hỏi, không khẳng định; đúng chủ đề non-owner unlock (S4); chữ phụ "không xác định hoặc lỗi (tuỳ loại)" còn nguyên (đã pass #3) |
| CÓ CHỦ KHÔNG? (beat 8) | verified | Câu hỏi; đáp án trên hình vẫn là "Mutex POSIX: có chủ sở hữu" / "Python Lock / semaphore: thường không" / "Tuỳ thư viện" (frame 56 s). Hedge "thường" và "Tuỳ thư viện" còn |
| "?" và "✗" cạnh luồng B (beat 3) | verified | Chỉ minh hoạ "không xác định hoặc lỗi"; "?" = không xác định, "✗" = bị từ chối/lỗi; chuỗi "NORMAL" không có trong film.js/onscreen.json |
| Chìa vàng cạnh thẻ Mutex POSIX = có chủ; vòng nét đứt cạnh thẻ Python Lock/semaphore = không (beat 8) | verified, minor | Nhất quán với #4 (S3 "not owned by a particular thread"; ownership_demo.py: luồng khác release được) và S4. Minor: vòng nét đứt là hình "không" dứt khoát, còn chữ có hedge "thường" cho semaphore; chữ đi kèm vẫn đọc được, không sai. Có thể giữ |
| Thẻ "Python Lock / semaphore: thường không" (không "=") | verified | film.js dùng 3 dòng 'Python Lock /' 'semaphore:' 'thường không', không có dấu "="; đúng điều kiện gate #14 (không ngụ ý tương đương) |
| Nhãn "8 luồng", "3 máy in" | verified | Khớp VO beat 6 ("8 luồng giành 3 máy in giả định") và code (8 luồng, Semaphore(3)); cờ "Ví dụ giả định" bật ở beat 1 và 4–6 (HEAD() trong film.js) |
| "5 ô" (beat 7) + "Nguồn: Python docs" | verified | Chỉ "5 ô"; không có `Semaphore(5)` hay `BoundedSemaphore` (grep film.js). Khớp S3 `maxconnections = 5`, đúng gate #10 |
| "Python 3" | verified | onscreen.json `"py": "Python 3"`, không ghi 3.9.6 hay 3.15 |
| `counter = 400000` | verified | Chạy lại: `counter = 400000 (ky vong 400000)`; hình lấy phần số, đúng 4 x 100000 |
| `peak concurrent = 3` | verified | Chạy lại: `peak concurrent = 3 (toi da 3)`; khớp từng ký tự phần giữ lại |
| Code beat 4 (10 dòng) / beat 6 (3 dòng: `sem = threading.Semaphore(3)`, `def use_printer(i):`, `with sem:`) | verified | Là trích rút gọn đúng cú pháp từ lock_counter.py / semaphore_limit.py; không còn `guard` (đã xoá câu #9) |
| Nhãn "Giọng đọc tạo bằng TTS (AI)", outro | verified | Dòng cố định theo quy ước kênh |

Kiểm điều kiện gate ở storyboard/film.js: chỉ "5 ô" (đạt); thẻ nhịp 8 không dấu "=" (đạt); không "NORMAL = lỗi" (đạt, grep rỗng); chỉ "Python 3" (đạt); kết quả thật `counter = 400000`, `peak concurrent = 3` (đạt). Không chuỗi "ky vong"/"toi da" trong onscreen.json (đạt).

Kết quả delta: 0 blocker, 0 major, 1 minor mới (vòng nét đứt). Không thêm khẳng định mới; hedge và cờ giả định còn nguyên. Gate giữ `passed`.
Đề xuất cho minor (không bắt buộc): để vòng nét đứt xuất hiện cùng lúc hoặc sau chữ "thường không" thay vì trước, hoặc giữ nguyên.
