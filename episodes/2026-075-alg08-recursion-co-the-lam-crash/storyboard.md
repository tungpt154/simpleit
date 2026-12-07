# Storyboard — 2026-075-alg08-recursion-co-the-lam-crash

- **Công cụ:** lemo-opuscar, style **`hologram-hud`** (lý do và treatment: `video/TREATMENT.md`). 1080×1920, 24 fps, trục x=540. Phim ≈ 77,1 s (lời đọc 75,94 s gồm outro 73,14–75,94 + giữ khung cuối 1,14 s; đã tạo lại sau QA: CPython → "xi Python", except → "ếch xép").
- Script: `script.vi.md` v1 + delta fact-check đã áp (m2 "Với giới hạn mặc định", m3 "CPython", n2; m1, m4 áp trên hình, bảng dưới). Nội dung kỹ thuật không đổi.

## Chữ trên màn hình (cần delta fact-check)

**A. Chữ của script / fact-check, giữ nguyên chữ (chỉ đổi cách trình bày):**

| Nhịp | Chữ trên hình |
|---|---|
| 1 | Tiêu đề `Recursion có thể làm chương trình crash?` (2 dòng); code `total` (4 dòng, từ `onscreen.json`); `total(100) = 5050`; `total(100000) → RecursionError`; "Python 3.9.6 (CPython)" / "kết quả do code chạy ra" (dấu "·" của script thay bằng xuống dòng); nhãn `FACT [E1 B, D]` |
| 2 | `n + total(n - 1)`; "phép cộng chờ kết quả gọi bên dưới"; "ví dụ minh hoạ n = 3"; nhãn tấm `total(3)`…`total(0)` + "chờ"; nhãn **`FACT [S1 gián tiếp, E1 B, C]`** (m1) |
| 3 | code `total` (dòng `if n == 0:` / `return 0` sáng); `0 → 1 → 3 → 6` (tính bằng code; minh hoạ n = 3); nhãn tấm "= 0/1/3/6"; code thiếu điều kiện dừng (2 dòng) + "thiếu điều kiện dừng"; `FACT [E1 B, C]` |
| 4 | `sys.getrecursionlimit()` → `1000`; **"giới hạn mặc định của CPython"** (m2/brief); "giới hạn này ngăn đệ quy vô hạn" / "làm tràn C stack"; `RecursionError:` + `maximum recursion depth exceeded` (output C đúng nguyên văn); `FACT [S1, S3, S2, E1 A, C]` |
| 5 | `try:` / `total_bad(10)` / `except RecursionError:` (thụt lề như cú pháp thật); "RecursionError kế thừa RuntimeError"; **"giới hạn mặc định: máy không sập"**; "không bắt → chương trình dừng với lỗi" / "bắt được → chạy tiếp"; `FACT [S2, E1 C]` |
| 6 | `total(100000)`; "có điều kiện dừng" (dấu ✓ vẽ bằng nét); "vẫn" `RecursionError` (chỉ tên lớp, không hậu tố); `cỡ 100000 lời gọi lồng nhau` (đếm tăng đơn điệu, không số 0 đầu; d1) / "vượt xa" / "giới hạn ≈ 1000" (thay `≫` do font thiếu glyph); "hai nguyên nhân khác nhau:" / "thiếu điều kiện dừng · dữ liệu quá sâu"; `FACT [E1 B, C, D, S1]` |
| 7 | code vòng lặp (6 dòng); `total(100000) = 5000050000`; "cũng có thể dùng list làm stack riêng:" / "cùng kết quả (5000050000)"; `FACT [E1 F, I]` |
| 8 | code tail (4 dòng); `total(100000, 0) → RecursionError`; **hai tầng (m4):** "lý do 2009 của Guido (blog)" + trích `TRE is incompatible with nice stack traces.` + "Guido van Rossum · Neopythonic · 2009", và "hiện tại CPython chưa có" / "tail call optimization (docs 3.14, S8)"; **`FACT [E1 G, S5, S6, S8]`** |
| 9 | `Đệ quy không xấu` / `đổi khi độ sâu có thể lớn` (dấu "·" của script thay bằng xuống dòng); "quan điểm của tác giả video"; nhãn **`OPINION`** (khung nét đứt, không có số liệu) |
| 10 | "Mỗi lời gọi chiếm" / "một chỗ trên stack"; `CPython mặc định ≈ 1000`; `vượt → RecursionError`; "điều kiện dừng đúng chưa đủ" / "nếu dữ liệu quá sâu"; hai chip `total(100) = 5050` · `RecursionError`; `FACT [S1, S3, E1]` |
| Outro | "Follow kênh và ấn thích" / "để không bỏ lỡ video mới!"; nhãn "Giọng đọc tạo bằng TTS (AI)" |

Phụ đề burned-in = lời đọc từng nhịp (số bằng chữ số), 34 cụm, kiểm bằng `prepare.py`.

**B. Chữ/hình MỚI do phim thêm (cần soát):**

| # | Chỗ | Nội dung | Ghi chú |
|---|---|---|---|
| N1 | nhịp 4–5 | Nhãn "giới hạn mặc định…" | theo yêu cầu m2; khớp S1/S3 |
| N2 | nhịp 5 | Thẻ "giới hạn mặc định: máy không sập" | gộp chữ script "Máy không sập" + m2 |
| N3 | nhịp 6 | "vượt xa" giữa hai dòng số | từ VO nhịp 6 ("vượt xa giới hạn") |
| N4 | nhịp 2–3 | nhãn tấm `total(k)` và "= giá trị" | theo vết n = 3, `onscreen.json` |
| N5 | mọi nhịp | Nhãn nguồn `FACT [..]`/`OPINION` | từ cột "Nhãn" của script (+ m1, m4) |
| N6 | hình | tháp tấm = lời gọi; mặt phẳng = giới hạn; cây (nhịp 9) | ẩn dụ hình, không chữ; tháp 36 tấm và cột nhịp 6 **không** biểu thị đúng 1000 hay 100000 tấm (không nhãn số tấm; số chỉ ở chữ); nhịp 3 tháp mọc chỉ ~2 s rồi bị chặn, không ngụ ý chạy vô hạn |

## Tràn safe zone / cận cảnh / lệch chủ ý (ghi cho QA)

1. Không dùng cận cảnh cắt thông tin; hook đủ thông tin từ frame 0 (code, hai kết quả, tiêu đề, nhãn).
2. Mặt phẳng giới hạn (hw 330 world) rộng hơn vùng chữ: ở nhịp 4–6 nét lưới chạy tới x≈100–960 (vượt x 180–900, chỉ là khung dây, không có chữ). Khung góc và thước HUD ở x 26–1054, y 175–1790 (trang trí, không chữ). Đế chiếu (bệ) chạm x≈60–1020 ở một số nhịp.
3. Thanh quét (sweep) chuyển cảnh chạy x 90–990 (0,5 s mỗi lần, 10 lần).
4. Glitch 3 khung một lần ở 26,375 s; rung máy nhẹ 0,25 s ở 19,125 s (mặt phẳng đập).
5. Chủ thể khung dây ≈ ⅓ chiều cao khung (≈ 600 px kể cả bệ) ở nhịp 4–5; **nhỏ hơn ⅓** ở nhịp 1, 7, 8, 10 (cảnh nhiều chữ/code: bảng chữ chiếm y 330–990). Bảng chữ đè lên phần đỉnh tháp ở nhịp 4–5 và 8 (bảng tối che dây, chữ không nằm trên dây).
6. Cỡ chữ dưới `docs/04`: phụ đề 40 px, code 34 px, nhãn ≥ 30 px (khung đối xứng 720 px; mục mở chờ chủ kênh như các tập trước). Nhãn nguồn 30 px.
7. Mọi tâm theo nét mực: `check_pixels.mjs` đo 181 khối chữ trên 29 khung đã vẽ: lệch tối đa 0,5 px.
8. Giọng đọc tạo lại sau QA (pronunciation.tsv: CPython → "xi Python", except → "ếch xép"); Whisper nghe "CPython" đúng ở nhịp 4, 8; nhịp 10 nghe "xin Python"; "except" vẫn nghe "accept" (gần âm, chưa có cách đọc nào khác). **QA nghe lại nhịp 5 và 10.**
