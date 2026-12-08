# Storyboard — IT-15 "Deadlock xảy ra khi nào?"

Công cụ: Lemo-Opuscar, style `iso-infographic` (đổi từ `precise-mechanism`, lý do trong `video/TREATMENT.md`). 1080×1920, 24 fps, 80,82 s (lời đọc 79,62 s + giữ 1,2 s; đổi cách đọc "mutual exclusion" 2026-12-08). Mốc thời gian: `video/timeline.json`. Treatment, cảnh, cue map: `video/TREATMENT.md`.

## Chữ trên màn hình (bảng cho delta fact-check)

Cột "Nguồn": **script** = chữ nằm sẵn trong cột On-screen của `script.vi.md` (đã qua gate); **MỚI** = chữ của phim, cần delta fact-check.

| # | Giây | Chữ trên hình | Nguồn | Ghi chú |
|---|---|---|---|---|
| 1 | 0–76,9 | `Ví dụ giả định` (thẻ viền đứt, suốt phần nội dung) | script (nhịp 1, 6) | cờ ASSUMPTION |
| 2 | 0–3,8 | `Deadlock` / `xảy ra khi nào?` | tiêu đề tập (script) | |
| 3 | 0–54 | `Luồng A`, `Luồng B`, `Khoá 1`, `Khoá 2` | script (nhịp 1) | nhãn nút |
| 4 | 0–35 | `giữ`, `chờ` (nhãn cạnh) | **MỚI** (rút từ "A giữ khoá 1, chờ khoá 2" của nhịp 2) | nghĩa không đổi |
| 5 | 3,7–11,2 | `A giữ khoá 1, chờ khoá 2` / `B giữ khoá 2, chờ khoá 1` | script (nhịp 2) | |
| 6 | 10,5–11,6 | `Deadlock` | script (nhịp 2) | vòng đổi san hô |
| 7 | 11,8–34,7 | `Cần đủ 4 điều kiện` | script (nhịp 3) | |
| 8 | 13,6–34,7 | `Coffman và cộng sự (1971), qua OSTEP` | script (nhịp 3) | giữ "qua OSTEP" |
| 9 | 14,9–34,7 | `1 Mutual exclusion` `2 Hold and wait` `3 No preemption` `4 Circular wait` | script (nhịp 4) | ô 1–4 |
| 10 | 32,4–34,7 | `Thiếu 1 điều kiện, không deadlock` | script (nhịp 5) | |
| 11 | 35–48 | `Python 3 (rút gọn)` | **MỚI** ("(rút gọn)" theo minor #16 của fact-check; "Python 3" khớp mục Code) | |
| 12 | 35–48 | 6 dòng code: `TIMEOUT = 1.0` · `def worker(name, first, second, log):` · `with first:` · `time.sleep(0.1)` · `if second.acquire(timeout=TIMEOUT):` · `...` | script (mục Code) trích **rút gọn** | dòng gốc từ `deadlock_demo.py`; thụt lề 4 → 2 ô/bậc để vừa 720 px (cú pháp vẫn hợp lệ); `...` là dấu rút gọn; bỏ `log.append`, `else`, `sleep(0.5)` (ghi "(rút gọn)") |
| 13 | 39,4–48 | `Luồng A` → `Khoá 1` → `Khoá 2`; `Luồng B` → `Khoá 2` → `Khoá 1` | **MỚI** (diễn đạt lại VO nhịp 6) | |
| 14 | 48–54,8 | `Kết quả bản lỗi` | **MỚI** (nhãn tiêu đề thẻ log) | |
| 15 | 48,5–54,8 | log thật của `deadlock_demo.py buggy`: `LOI: A lay 1->2, B lay 2->1` · `A: HET GIO khi cho khoa thu hai (van giu khoa thu nhat)` · `B: …` | script nhịp 7 ("output thật") | **không sửa log**. Mỗi dòng A/B ngắt làm hai hàng ở chỗ ` (van` chỉ vì bề rộng; chuỗi nối lại khớp từng ký tự (assert trong `research/code/onscreen_iso.py`). Không hiện dòng `tong thoi gian` |
| 16 | 49,2–54,8 | `HẾT GIỜ (do timeout của ví dụ)` (tấm chú thích riêng, bên dưới log) | script (nhịp 7) | đúng cụm VO; minor #16 |
| 17 | 51,1–54,8 | `Timeout không sửa deadlock` | script (nhịp 7) | |
| 18 | 53–54,8 | `chỉ giúp thoát khỏi chờ vô hạn` | VO nhịp 7 (C8, suy luận từ S3 + demo); không có trong cột On-screen của script | |
| 19 | 54,8–61,3 | `Sửa: A và B đều lấy` / `khoá 1 rồi khoá 2` | script (nhịp 8) | |
| 20 | 55,3–61,3 | `thứ tự khoá của B` | **MỚI** (nhãn cho diff) | |
| 21 | 55,5–61,3 | `- (lock_2, lock_1)` / `+ (lock_1, lock_2)` | **MỚI** (diff một dòng) | hai bộ ba là chuỗi con của dòng gốc `order_b = (lock_1, lock_2) if fixed else (lock_2, lock_1)` (bản lỗi dùng `(lock_2, lock_1)`, bản sửa `(lock_1, lock_2)`); dấu `-`/`+` theo ký pháp diff |
| 22 | 61,3–63,3 | `Kết quả bản sửa: cả hai lấy` / `được cả hai khoá` | script (nhịp 8) | |
| 23 | 61,8–63,3 | log thật `SUA: A va B deu 1->2` · `A: lay duoc ca hai khoa` · `B: lay duoc ca hai khoa` | script nhịp 8 (output thật) | không sửa log |
| 24 | 64–68,6 | `Phá circular wait` | script (nhịp 9) | |
| 25 | 68,7–72,4 | `Thứ tự khoá chỉ là quy ước` | script (nhịp 9) | |
| 26 | 72,9–75 | `Đủ 4 điều kiện mới deadlock` | script (nhịp 10) | |
| 27 | 75,1–77 | `Phá 1 điều kiện: tránh được` | script (nhịp 10) | |
| 28 | 72,9–77 | `Nguồn: OSTEP, chương 32` | **MỚI** (ghi nguồn theo "Gợi ý visual" nhịp 10) | S1, chương 32 |
| 29 | 77,1–81 | `Follow kênh và ấn thích` / `để không bỏ lỡ video mới!` | outro cố định | |
| 30 | 78,1–81 | `Giọng đọc tạo bằng TTS (AI)` | nhãn bắt buộc của series | |

Phụ đề burned-in (≤ 2 dòng × 30 ký tự) ghép lại đúng bằng lời đọc (kiểm trong `prepare.py`); số viết bằng chữ số ("1971", "4 điều kiện", "khoá 1", "0.1 giây"), trừ "phá một điều kiện" theo đúng `vo.json`. Không chip mã tập. Không có chữ nào khác ngoài bảng trên (dấu tick, mũi tên, vòng là hình, không phải chữ).

## Nhịp hình

Xem bảng cảnh và nhịp theo giây trong `video/TREATMENT.md`. Tóm tắt: (1–2) bảng hình thoi, vòng chờ khép → san hô ở "deadlock"; (3–5) bốn điều kiện sáng từng ô, thiếu một → vòng đứt; (6–7) bảng trượt đi, thẻ code + log thật + chú thích; (8–10) bảng trở lại, B lấy khoá 1 trước, vòng hở, "chỉ là quy ước", câu chốt; (11) outro.

## Lệch có chủ ý
- Camera truck ở chuyển cảnh làm cụm bảng tạm lệch tâm khoảng +30 px (4,0–4,5 s) và −31 px (6,0–7,5 s); đây là chuyển động có chủ ý, cụm trở về x=540 khi nghỉ (QA lần 1, M2). Sau cảnh sửa (64–76 s) cụm bảng cùng nhãn và tick lệch 2,5–4,5 px.
- Cỡ chữ code 30 px (dòng dài nhất 39 ký tự = 702 px, trong khung đối xứng 720 px); phụ đề 40 px. Dưới mức `docs/04` (code 36 px, phụ đề lớn hơn), cùng ngoại lệ đã ghi ở các tập dựng Lemo khác (khung đối xứng 720 px), chờ chủ kênh xác nhận.
- Thẻ code/diff ngoài x 180–900 chỉ ở viền thẻ (x 160–920); chữ nằm trong 180–900. Bảng nổi (hình, không phải chữ) rộng 215–865.
