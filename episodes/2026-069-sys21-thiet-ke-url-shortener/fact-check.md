# Fact-check — 2026-069-sys21-thiet-ke-url-shortener

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker
- **Ngày:** 2026-12-06
- **Kết quả:** passed (0 blocker, 0 major, 4 minor)

## Khẳng định

| # | Khẳng định | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | Hai việc: tạo mã, tra mã → chuyển hướng | B1 VO | FACT | S4 | verified (mở lại S4) | minor | "chỉ có hai việc" hơi tuyệt đối vì B8 thêm cache; đổi "hai việc chính" |
| 2 | example.com là tên miền dành riêng | B1 | FACT | S10 | verified (nguồn đã ghi, RFC 2606) | — | |
| 3 | Link được mở nhiều hơn được tạo; không nêu 10:1 | B2 | ASSUMPTION | S4 | verified: S4 ghi "ratio of read to write is 10:1" là giả định; VO chỉ nói "giả định" | — | |
| 4 | Lưu cặp mã → URL, mã làm khoá | B2 | FACT/OPINION | S4 | verified | — | |
| 5 | 62 ký tự a–z, A–Z, 0–9 dùng thẳng trong URL | B3 | FACT | S3 | verified (unreserved) | — | |
| 6 | 62^7 = 3.521.614.606.208 ≈ 3,5 nghìn tỉ | B3 | FACT | S4, S11 | verified: chạy lại code khớp; S4 ghi cùng số | — | |
| 7 | ID tăng dần → base62, không trùng vì ID duy nhất; nhiều server phát ID khó | B4 | FACT | S4 | verified (S4: "Collision is not possible because ID is unique"; "distributed ... challenging") | — | |
| 8 | decode('aB3dE9x') = 601946852247 | B4 hình | FACT | S11 | verified (chạy lại) | — | |
| 9 | Mã kế tiếp có thể đoán được | B4 | OPINION | S4 | verified, mạnh hơn script tưởng: bảng so sánh S4 ghi base62 "easy to figure out" mã kế, hash thì không | minor | Có thể nâng nhãn thành FACT [S4]; hiện để OPINION vẫn đúng, không lỗi |
| 10 | Băm URL cắt 7 ký tự dễ làm nhưng có thể trùng | B5 | FACT | S4 | verified ("can lead to hash collisions") | — | |
| 11 | Mô phỏng 10 triệu URL giả → 15 trùng | B5 | FACT (tự đo) | S11 | verified: chạy lại, 15 (kỳ vọng 14,20), seed 2026, Py 3.9.6. Hình ghi rõ "mô phỏng, không phải số liệu thật" | — | Giữ dòng nhãn "mô phỏng" |
| 12 | Cách ba: chuỗi ngẫu nhiên + kiểm tra trùng, "theo mình" | B6 | OPINION | không (S6 một phần) | partially: ghi đúng là ý mình, không có nguồn S4. S6 chỉ hỗ trợ "ID ngẫu nhiên khó đoán hơn" | minor | Bỏ cụm "cũng phổ biến" (khẳng định mức phổ biến không có nguồn); dùng "một cách nữa là..." |
| 13 | 301 vĩnh viễn, 302 tạm thời | B7 | FACT | S1 | verified (RFC 9110 15.4.2, 15.4.3, mở lại) | — | |
| 14 | Với 301 cache có thể dùng lại không hỏi server | B7 | FACT | S1, S2 | verified: 301 "heuristically cacheable"; 302 không có trong danh sách 15.1; VO dùng "có thể", không nêu trình duyệt | — | |
| 15 | Lượt bấm có thể bị đếm thiếu; cần đếm thì 302 | B7 | FACT/OPINION | S4 | verified: S4 nói 301 giảm tải, cần analytics thì 302. Có nhãn "Ý MÌNH" | — | |
| 16 | Mã hay mở thì để cache; sửa/xoá phải xoá cache | B8 | FACT | S8 | verified (cache-aside, không đảm bảo nhất quán) | — | |
| 17 | Nghiên cứu 2016: token 5–6 ký tự quét được bằng brute-force | B9 | FACT | S5 | verified: abstract arXiv:1604.02734, "Submitted 10 Apr 2016". Venue không xác minh được (dblp chỉ liệt kê CoRR) | minor | Giữ "arXiv 2016", không gắn venue/hội nghị |
| 18 | Link riêng tư cần kiểm soát truy cập | B9 | FACT | S6 | verified | — | |
| 19 | Nên kiểm tra đích (redirect không kiểm tra → phishing) | B9 | FACT/OPINION | S7 | verified về cơ chế; áp vào shortener là suy luận, đã gắn OPINION | — | |
| 20 | Tóm tắt B10 | B10 | OPINION | — | ok | — | |

## Code
- File: `research/code/url_shortener_math.py` · Môi trường: `python3 -I`, Python 3.9.6, ~33s · Kết quả: assert qua; 62^7, decode('aB3dE9x'), 15 trùng/10M, kỳ vọng 14,20 đều khớp output.txt và số trên hình/VO · Khớp lời nói: có.
- Lưu ý: mô phỏng dùng SHA-256 mod 62^7 (cắt đều), không phải "lấy 7 ký tự đầu của chuỗi hex/base62"; hình đã ghi rõ.

## Hook & tiêu đề
- Được nội dung chứng minh: có. Hook ví dụ cụ thể; B1–B7 đi đúng hai việc đó. Chỉ ghi chú minor ở #1.

## Bảo mật, PII, ẩn danh
- [x] Không có PII, tên công ty/dịch vụ thật (nghiên cứu S5 không nêu tên dịch vụ); chỉ example.com
- [x] Không có EXPERIENCE nên không cần checklist ẩn danh
- [x] B9 chỉ ở mức phòng thủ/khái niệm, không có quy trình quét, payload, mã khai thác
- [x] Không khẳng định hành vi cache của trình duyệt cụ thể; tỉ lệ đọc:ghi chỉ là giả định

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 4 (#1, #9, #12, #17)

## Áp dụng sau gate (2026-12-06) — chỉ làm nhẹ câu, không thêm khẳng định
- Lỗi nhẹ 1: B1 VO "chỉ có hai việc" → "có hai việc chính".
- Lỗi nhẹ 3: B6 VO bỏ cụm "cũng phổ biến" ("Cách ba, theo mình: sinh chuỗi ngẫu nhiên…").
- Lỗi nhẹ 2 (nâng nhãn B4 lên FACT) và 4 (giữ "arXiv 2016"): không đổi VO.

## Delta fact-check (chữ trên hình) — 2026-12-06
Phương pháp: đọc `video/text.vi.json`, `onscreen.json`, `film.js`; chạy lại `python3 -I url_shortener_math.py` (output giống `output.txt`); trích khung 6/21/30/43/69 s từ mp4 và xem.

| Chữ mới | Verdict | Ghi chú |
|---|---|---|
| Nhãn Trình duyệt / Server / Trang gốc (B7) | verified | trung tính, không tên trình duyệt |
| `băm`, `đã có chưa?`, `Yêu cầu`, `Cache`, `Kho dữ liệu`, `ID kế tiếp → mã kế tiếp` | verified | nhãn mô tả khớp S4/S8; không số |
| Số trên hình: 62^7 = 3.521.614.606.208, ≈3,5 nghìn tỉ, 601946852247 ↔ aB3dE9x, 15 trùng/10.000.000, seed 2026 | verified | khớp output.txt và onscreen.json; không hiện "kỳ vọng 14,2" |
| `q7Zk0Pe`, `M4tH8wC` (B6) | verified | `q7Zk0Pe` thấy trên khung 43 s; chuỗi giả, không có trong output.txt, không phải mã/dịch vụ thật có thể nhận ra |
| Lưới 62 ô (B3) thứ tự a–z, A–Z, 0–9 | verified | đủ 62 ký tự theo `ORDER` trong film.js; khác thứ tự `output.txt` nhưng chỉ là cách trình bày, không ảnh hưởng số |
| `aB3dE` 5 ô (B9), `aB3dE9x` (B10/outro) | verified | chỉ lặp mã đã dùng, không có quy trình quét |
| Nhãn Ý MÌNH (B4, B6, B7), ASSUMPTION (`Giả định...`, `Mô phỏng...`) | verified | đúng loại; chỉ example.com, không tên dịch vụ/PII |

Lỗi: blocker 0 · major 0 · minor 1.
- Minor: ở ~21 s số `62^7` còn đang nhiễu ký tự (hiện "2 3C1.614...") trong khi phụ đề đã nói "3,5 nghìn tỉ"; đề xuất khoá số sớm hơn để khung dừng không thấy số sai. Đây là hiệu ứng, không đổi nội dung.

Kết luận delta: passed. `status.yaml: gates.fact_check` giữ `passed`.
