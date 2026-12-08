# Script (vi) — Mutex và Semaphore khác nhau?

- **ID:** 2026-106-it16-mutex-va-semaphore-khac-nhau
- **Phiên bản:** v1.0 (2026-12-08)
- **Số từ (VO):** 252 từ viết (tách bằng dấu cách, chưa gồm outro cố định). Ước lượng 75–82 s lời đọc (ít số, nhiều thuật ngữ tiếng Anh); BẮT BUỘC đo lại bằng TTS thật sau fact-check (`scripts/tts/render.py --voice "Hải Đăng" --outro --verify 3`). Mục tiêu VO ≤ 82 s, tổng cả outro ≤ 88 s.
- **Ý chính:** Mutex cho 1 luồng vào vùng găng tại một thời điểm; semaphore là bộ đếm cho tối đa N luồng cùng dùng một tài nguyên. Việc có chủ sở hữu hay không tuỳ thư viện.
- **Style (Lemo, gợi ý theo brief):** microgame; hai tình huống giả định (phòng họp 1 chỗ, 3 máy in) làm "màn chơi".

## Phương án hook
1. "Một phòng họp, mỗi lần chỉ 1 người. 3 máy in dùng chung, mỗi lần tối đa 3 người. Hai tình huống giả định này cần hai công cụ khác nhau." (ẩn dụ cụ thể ngay 3 giây đầu; nội dung chứng minh bằng mutex = 1, semaphore N = 3 [S2][S3])
2. "Cùng là một cái khoá, nhưng một loại cho 1 người vào, một loại cho 3 người vào. Đó là mutex và semaphore." (nội dung chứng minh bằng ví dụ Lock và Semaphore(3) [S3])
3. "Hai luồng cùng sửa một biến thì cần mutex. 8 luồng giành 3 máy in thì cần semaphore. Khác ở đâu?" (đúng với 2 ví dụ code chạy được)

**Chọn:** #1 — lý do: mở bằng tình huống cụ thể, có chữ "giả định" ngay hook, không hứa điều gì ngoài hai ví dụ và phần khác biệt về ownership sẽ nói rõ. Không dùng "mutex nhanh hơn" hay "luôn có chủ sở hữu" (xem "Không được nói" trong notes).

## Kịch bản

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–10s | Một phòng họp, mỗi lần chỉ 1 người. 3 máy in dùng chung, mỗi lần tối đa 3 người. Hai tình huống giả định này cần hai công cụ khác nhau: mutex và semaphore. | Phòng họp: 1 chỗ → mutex / 3 máy in: 3 chỗ → semaphore / Ví dụ giả định | Frame đầu hiện trọn hai khối cạnh nhau, đối xứng quanh x=540: trái phòng họp có 1 ô, phải 3 ô máy in, cả hai ô thấy hai mép. Nhãn "Ví dụ giả định" cố định | ASSUMPTION · S2 · S3 |
| 2 | 10–20s | Mutex là khoá loại trừ tương hỗ. Khi một luồng ở trong vùng găng, tức đoạn code chỉ 1 luồng được chạy, các luồng khác bị chặn ở ngoài. | Mutex = loại trừ tương hỗ / Vùng găng (critical section): 1 luồng / Các luồng khác: chờ | 1 luồng vào ô vùng găng; 2 luồng khác dừng ở cửa, hiện đồng hồ cát | FACT [S2] |
| 3 | 20–30s | Với mutex của POSIX, luồng nào khoá thì là chủ sở hữu. Luồng khác mở khoá thì hành vi không xác định, hoặc báo lỗi, tuỳ loại. | Mutex POSIX: có chủ sở hữu (owner) / Luồng khác mở khoá → không xác định hoặc lỗi (tuỳ loại) | Chìa khoá gắn nhãn tên luồng A; luồng B giơ tay mở, hiện dấu "?" / "lỗi" | FACT [S4] |
| 4 | 30–40s | Trong Python, 4 luồng cùng cộng một bộ đếm bên trong with lock. Mỗi lúc chỉ 1 luồng vào, kết quả đúng 400000. | Code `lock_counter.py` (rút gọn ≤ 12 dòng) / `with lock: counter += 1` / counter = 400000 / Ví dụ giả định, Python 3 | CodeCard: highlight dòng `with lock:`; dòng kết quả `counter = 400000` do máy in ra từ `research/code/` | FACT [S3] · ASSUMPTION (ví dụ) |
| 5 | 40–50s | Semaphore là một bộ đếm. Gọi acquire thì đếm giảm, gọi release thì đếm tăng. Về 0 thì acquire phải chờ. Semaphore 3 nghĩa là có 3 chỗ. | Semaphore = bộ đếm / acquire: đếm −1 / release: đếm +1 / Đếm = 0 → chờ / Semaphore(3) | Bộ đếm 3 → 2 → 1 → 0 bằng 3 luồng vào; luồng thứ 4 chờ; một luồng ra thì đếm tăng | FACT [S1][S3][S5][S6] |
| 6 | 50–60s | Giờ 8 luồng giành 3 máy in giả định. Đo lại thì số luồng dùng cùng lúc đỉnh là 3, không vượt. | Code `semaphore_limit.py` (rút gọn ≤ 12 dòng) / `with sem:` / peak concurrent = 3 / Ví dụ giả định, Python 3 | CodeCard: highlight `sem = threading.Semaphore(3)` và `with sem:`; dòng `peak concurrent = 3` do máy in ra. Chú thích nhỏ cạnh `guard`: "lock phụ để đếm" | FACT [S3] · ASSUMPTION (ví dụ) |
| 7 | 60–67s | Nên semaphore hợp để giới hạn đồng thời. Tài liệu của Python nêu ví dụ giới hạn số kết nối tới database server. | Giới hạn đồng thời / Ví dụ trong tài liệu Python: giới hạn số kết nối tới database server / Nguồn: Python docs | Thẻ "kết nối" với 5 ô (ví dụ trong docs đặt maxconnections = 5, chỉ hiện trên hình), kèm nguồn nhỏ | FACT [S3] |
| 8 | 67–78s | Semaphore nhị phân, khởi tạo bằng 1, dùng được như khoá. Nhưng thường nó không có chủ sở hữu. Lock của Python cũng không có. Nên có chủ sở hữu hay không là tuỳ thư viện. | Semaphore nhị phân: khởi tạo 1, dùng như khoá / Thường: không có chủ sở hữu / Python Lock: không có chủ sở hữu / Tuỳ thư viện | Hai thẻ so sánh: "Mutex POSIX: có chủ sở hữu" và "Python Lock / semaphore: thường không". Đối xứng quanh x=540 | FACT [S1][S3][S4] · hedge "thường", "tuỳ thư viện" |
| 9 | 78–85s | Tóm lại, mutex cho 1 luồng vào. Semaphore cho tối đa N luồng vào. Chủ sở hữu có hay không thì đọc tài liệu thư viện bạn dùng. | Mutex: 1 luồng / Semaphore: tối đa N luồng / Chủ sở hữu: xem tài liệu thư viện | Hai ô 1 chỗ và N chỗ xếp hàng ngang trong x=180–900. Sau đó outro cố định tự nối (không viết trong script) | FACT [S2][S3][S4] |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` · `[UNVERIFIED]`. Tập này không có nhãn OPINION, EXPERIENCE, và không có [UNVERIFIED].

Cột thời điểm là ước lượng; cần đo lại sau khi dựng giọng.

## Code trên màn hình
Python 3, chạy được, lưu ở `research/code/` (chạy thử trên Python 3.9.6, xem `research/code/output.txt`):
- `lock_counter.py` (beat 4): in `counter = 400000 (ky vong 400000)`.
- `semaphore_limit.py` (beat 6): in `peak concurrent = 3 (toi da 3)`.
- `ownership_demo.py` chỉ để fact-checker đối chiếu việc Lock không có ownership; không đưa lên hình.
Dòng kết quả hiện trên hình phải lấy từ output chạy thật, không gõ tay.

## Takeaway (1 câu)
Mutex cho 1 luồng vào, semaphore cho tối đa N luồng vào; chủ sở hữu có hay không tuỳ thư viện.

## Khẳng định cần fact-check

| # | Khẳng định (trong VO/hình) | Nguồn | Mức chắc chắn |
|---|---|---|---|
| C1 | Mutex là khoá loại trừ tương hỗ; một luồng trong vùng găng thì các luồng khác bị chặn ngoài | S2 §28.2, S4 | Cao |
| C2 | Mutex POSIX có chủ sở hữu (luồng khoá thành công là owner) | S4 | Cao |
| C3 | Non-owner unlock: undefined behavior (NORMAL/DEFAULT) hoặc trả lỗi (ERRORCHECK/RECURSIVE); VO nói "không xác định, hoặc báo lỗi, tuỳ loại" | S4 | Cao |
| C4 | Python `threading.Lock` không có chủ sở hữu; bất kỳ luồng nào cũng release được | S3; `ownership_demo.py` | Cao |
| C5 | Semaphore là bộ đếm: acquire giảm, release tăng, về 0 thì acquire chờ | S1, S3, S5, S6 | Cao |
| C6 | "Semaphore 3 nghĩa là có 3 chỗ" (diễn đạt đời thường của giá trị đếm khởi tạo 3) | S3 | Cao (đơn giản hoá) |
| C7 | Ví dụ 4 luồng × 100000 lần dưới `with lock` ra 400000; 8 luồng với Semaphore(3) đo đỉnh = 3 | `research/code/output.txt` (Python 3.9.6) | Cao (chạy thật, 1 phiên bản) |
| C8 | "Biến đếm đỉnh cần thêm 1 lock riêng": semaphore giới hạn số luồng, không tự bảo vệ dữ liệu khi N>1 | notes (mục Sắc thái); code dùng `guard` | Trung bình (suy từ code + notes, không có câu nguyên văn trong nguồn) |
| C9 | Semaphore dùng để bảo vệ tài nguyên có hạn; docs Python lấy ví dụ giới hạn kết nối tới database server | S3 | Cao |
| C10 | Semaphore nhị phân (khởi tạo 1) dùng như khoá | S1 §31.2 | Cao |
| C11 | "Thường" semaphore (nhị phân) không có chủ sở hữu | S1, S3, S5, S6 (không nêu owner); không có câu nguyên văn tổng quát | Trung bình, đã hedge "thường" |
| C12 | "Có chủ sở hữu hay không là tuỳ thư viện" (mutex POSIX có, Python Lock không) | S3, S4 | Cao |

## Thuật ngữ tiếng Anh cho `pronunciation.tsv`
Giữ nguyên chữ Latin trong VO và phụ đề; thử biến thể bằng `en_check.py` nếu chưa chắc:
- `mutex` (thử thêm `mew tex`/`myoo tex` nếu FAIL)
- `semaphore`
- `POSIX` (khả năng không ổn định; thử `pah zicks`, `P O S I X`)
- `Python`
- `with lock` (với `lock`)
- `acquire`
- `release`
- `database`
- `server`
- `N` (chữ cái; thử `en`)
- `Lock`
- `owner` không dùng trong VO (đã thay bằng "chủ sở hữu"); chỉ xuất hiện trên hình
- Số: `1`, `3`, `4`, `8`, `0`, `400000` → đọc thành chữ trong `pronunciation.tsv` ("bốn trăm nghìn")

## Ghi chú cho fact-checker
- Rủi ro chính: beat 8 ("thường nó không có chủ sở hữu"): chỉ suy từ định nghĩa, không có câu nguyên văn. Đã hedge bằng "thường" và "tuỳ thư viện". Với Python `Semaphore`, docs không ràng buộc luồng release (S3), nhưng không nêu rõ "không có owner".
- Beat 3: S4 phân biệt kiểu mutex; VO nói "tuỳ loại" để không khẳng định một hành vi duy nhất.
- Beat 4 và 6: ví dụ giả định; không khẳng định "không có lock thì ra số sai". Không khẳng định Semaphore(1) tương đương Lock của Python.
- Beat 6 câu về lock riêng chỉ có trong code (`guard`) và notes; nếu thấy ngoài phạm vi nguồn, xoá câu này (không ảnh hưởng ý chính).
- Beat 7: số 5 (maxconnections) chỉ hiện trên hình nếu bám đúng ví dụ docs; nếu không chắc, bỏ số.
- Không nói: condition variable, monitor, lock-free, priority inversion, benchmark, "mutex nhanh hơn", thứ tự đánh thức, cách cài đặt theo hệ điều hành.
