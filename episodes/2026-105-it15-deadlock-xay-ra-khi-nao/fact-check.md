# Fact-check — 2026-105-it15-deadlock-xay-ra-khi-nao

- **Script đã kiểm:** script.vi.md
- **Người/agent kiểm:** fact-checker
- **Ngày:** 2026-12-08
- **Kết quả:** passed (0 blocker, 0 major, 4 minor; delta chữ trên hình: passed, 4 minor)

## Khẳng định

| # | Khẳng định | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | Hai luồng, hai khoá, "chờ nhau mãi", tình huống giả định | VO/on-screen nhịp 1 | ASSUMPTION | brief | verified (nhãn giả định có ở VO và hình) | minor | "chờ nhau mãi" đúng với deadlock không có timeout, nhưng demo lại thoát nhờ timeout. Nên đổi nhẹ thành "chờ nhau" hoặc "chờ nhau mãi nếu không có gì can thiệp". Không bắt buộc |
| 2 | A giữ khoá 1 chờ 2; B giữ 2 chờ 1; không ai nhả nên không ai đi tiếp = deadlock | nhịp 2 | FACT | S1 (tr. 32.2-32.3, đã mở lại) | verified | — | |
| 3 | Có khoá chưa chắc có deadlock | nhịp 3 | FACT | S1 "deadlock does not necessarily occur; rather, it may occur" (dòng 245 trong bản PDF đã mở) | verified | — | |
| 4 | Theo Coffman và cộng sự 1971, qua OSTEP, deadlock cần đủ 4 điều kiện | VO + on-screen nhịp 3 | FACT | S1 "Four conditions need to hold for a deadlock to occur [C+71]"; S2 chỉ metadata | verified (gián tiếp, đã nói "qua OSTEP" ở cả VO và hình) | — | Giữ nguyên cụm "qua OSTEP" |
| 5 | Bốn điều kiện: mutual exclusion (mỗi khoá chỉ một luồng giữ), hold and wait, no preemption (không giật khoá), circular wait (chờ vòng) | nhịp 4 | FACT | S1 tr. 32.3 | verified (diễn đạt lại khớp từng câu) | — | |
| 6 | Thiếu một điều kiện thì deadlock không thể xảy ra | nhịp 5, 10 | FACT | S1 "If any of these four conditions are not met, deadlock cannot occur" (đã mở lại) | verified | — | |
| 7 | `second.acquire(timeout=1.0)` chờ tối đa 1 giây | nhịp 6 | FACT | S3 (docs 3.15.2): "block for at most the number of seconds specified by timeout"; trả False nếu hết giờ | verified | — | |
| 8 | sleep 0.1s để ép xen kẽ; deadlock không xảy ra mỗi lần chạy | nhịp 6 | FACT/ASSUMPTION | S1 + code | verified | — | Hedge đúng chỗ |
| 9 | Bản lỗi: cả A và B hết giờ "do timeout của ví dụ" | VO + on-screen nhịp 7 | FACT (demo) | chạy lại code | verified; cụm có ở cả VO lẫn On-screen | — | |
| 10 | "Timeout không sửa deadlock, chỉ giúp thoát chờ vô hạn" | nhịp 7 | suy luận | S3 (ngữ nghĩa timeout, "unbounded wait") + demo | partially: hợp lý nhưng không có câu nguồn nguyên văn; script gắn nhãn FACT [S3] | minor | Đổi nhãn thành "suy luận từ S3 + demo" (cột Nhãn). Lời nói đúng nên giữ |
| 11 | Bản sửa: B lấy khoá 1 trước; vòng tròn chờ biến mất, cả hai lấy được đủ hai khoá | nhịp 8 | FACT | S1 "always acquiring L1 before L2 ... no cyclical wait arises" + demo | verified | — | |
| 12 | Cách này phá circular wait | nhịp 9 | FACT | S1 | verified; không nói loại bỏ mọi deadlock | — | |
| 13 | OSTEP nói đây "có lẽ là kỹ thuật thực dụng nhất" | nhịp 9 | FACT | S1 "Probably the most practical prevention technique" (đã mở lại) | verified, gán đúng cho OSTEP | — | |
| 14 | Thứ tự khoá chỉ là quy ước, ai lờ nó thì vẫn hỏng | nhịp 9 | FACT | S1 "ordering is just a convention, and a sloppy programmer can easily ignore the locking protocol" | verified. "vẫn hỏng" hơi mạnh hơn "dễ bị lờ đi" nhưng hợp lý | minor | Có thể đổi "ai lờ nó thì vẫn hỏng" thành "ai lờ nó thì vẫn có thể bị deadlock" cho sát nguồn và nhất quán với nhịp 1-2. Không bắt buộc |
| 15 | Phá một điều kiện là tránh được | nhịp 10 | FACT | S1 | verified | — | |
| 16 | Code trích trên hình giữ nguyên logic file chạy được | mục Code | code | `deadlock_demo.py` | partially | minor | Bản trích bỏ `time.sleep(0.5)` sau nhánh hết giờ và đuôi "(van giu khoa thu nhat)". Dòng sleep(0.5) giúp hai luồng cùng hết giờ ổn định, nên ghi "(rút gọn)" trên hình hoặc giữ dòng đó. Nhịp 7 nói output "thật, không gõ tay": log thật không dấu và có đuôi nói trên, khác chữ "HẾT GIỜ (do timeout của ví dụ)". Storyboard cần chọn: hiện log thật rồi thêm chú thích riêng, không bịa log |

## Code
- File: `research/code/deadlock_demo.py` · Môi trường: Python 3.9.6, macOS, chạy lại 2026-12-08, 5 lần mỗi bản · Kết quả: `buggy` 5/5 cả A và B in "HET GIO ..." (~1.6s); `fixed` 5/5 cả hai "lay duoc ca hai khoa" (~0.2s). Khớp lời nói: có (README ghi 10/10 trước đó, khớp).
- Code chỉ dùng stdlib, có timeout, không treo.

## Nguồn đã tự mở lại
- S1 OSTEP ch.32 (PDF tải về): các câu trích trong sources.md có đúng chữ (4 điều kiện, "not met", "most practical", "just a convention", "does not necessarily occur").
- S3 Python docs threading (3.15.2): "block for at most", "unbounded wait", "False if not (for example if the timeout expired)" đều có.
- S2 Coffman: không mở được toàn văn; script đã nói "qua OSTEP", chấp nhận được.

## Hook & tiêu đề
- Được nội dung chứng minh: có. Hook H1 gắn nhãn giả định; lưu ý nhỏ về "chờ nhau mãi" ở dòng 1 bảng trên.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII
- [x] Không có EXPERIENCE, không cần ẩn danh hoá
- [x] Không phải nội dung SEC; không có exploit hay CVE

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 4 (mục 1, 10, 14, 16)
- Chưa có OPINION cần đánh dấu. Số từ/thời lượng (274 từ, 80-90s) chưa đo bằng TTS; việc này thuộc bước sau.

## Thay đổi sau gate
Ngày 2026-12-08, bước giọng đọc. Chỉ xoá, rút ngắn, làm nhẹ; không thêm khẳng định.
- Nhịp 1 (VO): "cả hai chờ nhau mãi" thành "cả hai chờ nhau" (minor #1; bỏ "mãi", demo thoát nhờ timeout). Hook H1 trong bảng phương án vẫn ghi cụm cũ (chỉ là tài liệu, không phải lời đọc).
- Nhịp 9 (VO): "ai lờ nó thì vẫn hỏng" thành "ai lờ nó thì vẫn có thể bị deadlock" (minor #14; làm nhẹ theo nguồn, thêm hedge "có thể", không thêm khẳng định mới).
- Nhịp 7 (cột Nhãn): "FACT [S3] · demo" thành "Suy luận từ S3 + demo" (minor #10). Lời nói giữ nguyên.
- Không cắt cụm nào khác: lời đọc 78,7 s gồm outro, trong mục tiêu.
- Kỹ thuật: bảng "Khẳng định cần fact-check" trong script.vi.md đổi cột # từ 1..13 thành C1..C13 vì render.py đọc nhầm dòng bắt đầu bằng số thành nhịp VO. Nội dung không đổi.

## Delta fact-check chữ trên hình
Ngày 2026-12-08 · fact-checker độc lập · Phạm vi: chữ MỚI hoặc khác script trong bảng "Chữ trên màn hình" của `storyboard.md` (30 dòng), đối chiếu với `video/film.js`, `video/onscreen.json` và khung hình trích từ mp4 (t = 6, 30, 44, 52, 54, 56, 58, 66, 74 s).

**Kết quả delta: passed (0 blocker, 0 major, 4 minor).** `gates.fact_check` giữ `passed`.

**Chạy lại:** `python3 -I deadlock_demo.py buggy` và `fixed` (timeout 30 s): `buggy` in đúng 3 dòng log (A và B đều "HET GIO ... (van giu khoa thu nhat)", ~1,6 s), `fixed` in "lay duoc ca hai khoa" cho cả A và B (~0,2 s), khớp `run_output.txt` (10/10 mỗi bản). `python3 -I onscreen_iso.py` exit 0, mọi assert qua. `onscreen.json` khớp từng ký tự với log thật. Hai dòng log trên hình ngắt ở " (van" chỉ vì bề rộng; `film.js` có assert nối lại bằng chuỗi gốc. Đã xem khung hình: chữ trên mp4 khớp.

| Dòng | Chữ | Verdict | Bằng chứng |
|---|---|---|---|
| 4 | `giữ` / `chờ` (nhãn cạnh) | ok (minor m1) | Nghĩa trùng nhịp 2 (S1 tr. 32.2-32.3). Khung t=30: nét liền "giữ" K1→A và K2→B, nét đứt "chờ" A→K2 và B→K1, đúng với "A giữ khoá 1, chờ khoá 2". Không thêm khẳng định |
| 11 | `Python 3 (rút gọn)` | ok | Khớp mục Code của script ("Python 3"); thêm "(rút gọn)" đúng minor #16 |
| 12 | 6 dòng code | ok | Từng dòng là dòng gốc của `deadlock_demo.py` (assert `find()`); thụt lề 4→2 ô/bậc vẫn hợp lệ cú pháp; `...` đặt dưới `if`, đọc rõ là dấu rút gọn; đã bỏ `log.append`/`else`/`sleep(0.5)` và có nhãn "(rút gọn)". Highlight `time.sleep(0.1)` khớp VO nhịp 6. Không có logic mới |
| 13 | hai hàng Luồng A/B → Khoá | ok | A: Khoá 1 → Khoá 2; B: Khoá 2 → Khoá 1 đúng với `worker("A", lock_1, lock_2)` và `order_b=(lock_2, lock_1)` bản lỗi; khớp VO nhịp 6 |
| 14 | `Kết quả bản lỗi` | ok | Nhãn tiêu đề; script nhịp 7 đã có "Kết quả bản lỗi" |
| 15 | log thật không dấu | ok | Khớp từng ký tự `run_output.txt` + chạy lại; không sửa log; không hiện dòng `tong thoi gian`; "(van giu khoa thu nhat)" giữ nguyên (đúng đề xuất minor #16) |
| 16 | `HẾT GIỜ (do timeout của ví dụ)` | ok | Tấm chú thích riêng dưới log, đúng cụm của VO và script nhịp 7. Không lẫn vào log thật |
| 17 | `Timeout không sửa deadlock` | ok | Script nhịp 7 |
| 18 | `chỉ giúp thoát khỏi chờ vô hạn` | ok (minor m2) | Lấy từ VO nhịp 7; đúng nội dung C8 đã qua gate, hợp S3 ("unbounded wait", `acquire` trả False khi hết giờ). Cột nguồn storyboard ghi "script/VO" nhưng cụm này không nằm trong cột On-screen của script |
| 20 | `thứ tự khoá của B` | ok | Mô tả đúng dòng `order_b`; khớp "cho B cũng lấy khoá 1 trước" |
| 21 | `- (lock_2, lock_1)` / `+ (lock_1, lock_2)` | ok | Assert trong `onscreen_iso.py`: hai bộ ba là chuỗi con của `order_b = (lock_1, lock_2) if fixed else (lock_2, lock_1)`; bản lỗi = `(lock_2, lock_1)`, bản sửa = `(lock_1, lock_2)`. Diff ở mức bộ ba chứ không phải diff nguyên dòng, chấp nhận được vì nhãn đi kèm nói rõ chỉ là thứ tự khoá của B |
| 28 | `Nguồn: OSTEP, chương 32` | ok | S1 = OSTEP chương 32 "Common Concurrency Problems"; script nhịp 10 gợi ý "OSTEP ch. 32". Hiện cùng khung với "Đủ 4 điều kiện mới deadlock", không thêm khẳng định |
| 1 (gate) | Cờ `Ví dụ giả định` | ok | Có ở mọi khung đã xem (t = 6…74); `film.js`: giữ tới `beat11 - 0.1` (~76,9 s), phủ hết phần nội dung |
| 17-18 (gate) | Nhãn "suy luận từ S3 + demo" | ok có lưu ý (minor m2) | Nhãn nằm ở cột Nhãn của script (nội bộ), không phải chữ trên hình, đúng như đã ghi ở "Thay đổi sau gate". Hình không khẳng định thành "FACT [S3]" |
| 22/23 (kiểm thêm) | log bản sửa | ok | Khớp `fix` ở `onscreen.json` và chạy lại |

**Điều kiện từ gate:** cờ giả định suốt phần nội dung (giữ); log thật không sửa + chú thích riêng (giữ); "(rút gọn)" (giữ); không thêm khẳng định mới (giữ: không có số liệu, CVE, phiên bản mới).

**Minor (không chặn):**
- m1: storyboard dòng 4 ghi nhãn `giữ`/`chờ` hiện 0–35 và 55–72 s. Khung t=56, 58, 66 và 74 chỉ có mũi tên, không có chữ `giữ`/`chờ` (`film.js` chỉ gọi `lab()` ở cảnh đầu). Nội dung đúng; sửa lại cột giây trong storyboard thành "0–35".
- m2: storyboard dòng 18 đổi nguồn thành "VO nhịp 7 (C8, suy luận từ S3 + demo)" cho trung thực. Ghi thêm vào `publish.md` hoặc ghi chú rằng hình không hedge riêng cho C8; VO đã nói đúng, đã qua gate.
- m3: dấu tick xanh cạnh Luồng A/B (cảnh sửa) vẫn còn khi thẻ hiện "Phá circular wait" và "Đủ 4 điều kiện mới deadlock" (t=66, 74). Không phải chữ nên không sai fact, nhưng có thể bị đọc là "4 điều kiện đã được thoả". Đề nghị QA xem lại; nếu cần, tắt tick từ lúc sang nhịp 9.
- m4: tên file xuất `2026-105-it15-deadlock-xay-ra-khi-nao.vi.all.mp4` có đuôi `.vi.all` (khác quy ước các tập khác), ghi lại cho QA/publish; không ảnh hưởng nội dung. Thời lượng ffprobe 81,125 s khớp ghi chú 81,14 s.
