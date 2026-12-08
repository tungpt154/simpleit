# Storyboard — 2026-108-it20-compiler-va-interpreter-khac-nhau

- **Công cụ:** Lemo-Opuscar, style `sketchnote` (xem `video/TREATMENT.md`), 1080×1920, 24 fps, 64,44 s (lời đọc 60,14 s + outro 2,8 s + đuôi 1,5 s).
- **Nguồn chữ:** script.vi.md (fact-check passed). Chuỗi dữ liệu (code, kết quả, listing) do `video/tools/onscreen.py` sinh từ `research/code/onscreen_demo.py` và `research/code/dis_demo.py313.out` (có assert), không gõ tay.

## Chữ trên màn hình (bảng để đối chiếu / delta fact-check)

| Nhịp | Chữ trên hình (nguyên văn) | Nguồn trong script / fact-check | Ghi chú |
|---|---|---|---|
| 1 | Compiler và Interpreter / khác nhau? | tiêu đề tập (C13) | hai dòng; chữ có trong script ở tiêu đề, **mới trên hình** |
| 1, 5 | Ví dụ minh hoạ | nhịp 1 "Ví dụ minh hoạ" | cờ hiện suốt khối hook (nhịp 1) và khối ví dụ (nhịp 5); nhịp 6 có nhãn "minh hoạ" |
| 1 | `print('dong 1')` · `print('dong 2')` · `while True print('x')` | nhịp 1 + `onscreen_demo.py` | từng dòng đọc từ file chạy thật |
| 1 | không in gì | nhịp 1 "kết quả: không in gì" | |
| 1 | SyntaxError: invalid syntax | nhịp 1, C5 | dòng cuối stderr khi chạy thật (assert) |
| 2 | COMPILER · source code · dạng khác · (thường cấp thấp hơn) · không chạy · go build · machine code · dừng | nhịp 2 | |
| 3 | INTERPRETER · source code · thực thi ngay | nhịp 3 (nhãn ô "chạy" của cột visual thay bằng "thực thi ngay" đúng cột on-screen) | |
| 4, 6 | CPython · source code · compiler · bytecode · virtual machine | nhịp 4 | |
| 5 | Trong thử nghiệm của mình, / file chạy trực tiếp | nhịp 5 | |
| 5 | Lỗi cú pháp · không dòng nào chạy · Lỗi lúc chạy · print(1/0) ở dòng 2 · dong 1 · ZeroDivisionError · dòng 1 vẫn in, rồi lỗi | nhịp 5, M4 | `dong 1` và tên lỗi do chạy thật (assert) |
| 6 | dis.dis(code) · LOAD_CONST 0 (3) · STORE_NAME 0 (x) · Python 3.13, minh hoạ, / đổi giữa các bản | nhịp 6, M3 | hai dòng sau `RESUME 0` đọc từ `dis_demo.py313.out` (assert); chữ nhỏ trên trang, đọc được sau cú lặn |
| 7 | Một ngôn ngữ, / nhiều cách cài đặt · Python · CPython · PyPy · JIT · = dịch trong · lúc chạy | nhịp 7 (C9, C10) | |
| 8 | compiler: dịch · interpreter: chạy · CPython: cả hai | nhịp 8 | |
| cuối | Giọng đọc tạo bằng TTS (AI) | quy ước series (nhãn TTS ở cảnh cuối) | |

**Chữ mới so với script (cần delta xác nhận):** chỉ có hai dòng tiêu đề tập (nguyên văn tiêu đề đã qua C13). Không thêm chữ/ý nào khác; **bỏ** chú thích tuỳ chọn "1 + 2 đã thành 3" và dòng nguồn `x = 1 + 2`. Outro ("Follow kênh…") nằm trong `.srt` **và được burn** trên hình (đổi 2026-12-08, thay chủ ý cũ "chỉ .srt"; xử lý minor m5 của QA).

## Nhịp và cảnh

| # | Giờ (s) | Lời | Hình | Máy |
|---|---|---|---|---|
| 1 | 0–7,6 | Ví dụ minh hoạ… Vì sao? | Khối A đã viết sẵn từ frame 0 (tiêu đề, cờ, thẻ code, ô kết quả). Bút thêm: vệt xám dòng 1–2 ("hai dòng đầu"), vòng quanh dòng 3, mũi tên xuống, gạch dưới "không in gì", vòng vàng quanh `SyntaxError` ("vì sao?") | giữ, đẩy 1,0→1,02 |
| 2 | 7,6–16,9 | Compiler dịch… go build… | Khối B: banner COMPILER, source code (vàng) → mũi tên → "dạng khác", "không chạy", hàng `go build` → `machine code`, "dừng" | giật xuống, đẩy nhẹ |
| 3 | 16,9–20,7 | Interpreter… | Khối C: banner, source code (vàng) → mũi tên → "thực thi ngay" | trượt |
| 4 | 20,7–27,5 | CPython có compiler… VM | Khối D: banner CPython; chuỗi 4 hộp; compiler và VM tô xám đậm | giật; máy đi theo bút xuống (1,3×), kéo ra 1,0× |
| 5 | 28–39 | Quay lại ví dụ… | Khối E: cờ + hai ô lỗi cùng một khung | trượt, giữ |
| 6 | 39,5–46 | Muốn xem bytecode… dis… 3.13 | Giật ngược lên khối D, lặn (2,5×) vào cửa sổ trong hộp bytecode: `dis.dis(code)`, 2 dòng listing, nhãn bản Python | whip, lặn, giữ |
| 7 | 46,4–56 | Cùng một ngôn ngữ… JIT | Khối G: cây Python → CPython/PyPy; JIT | giật xuống |
| 8 | 56–64,4 | Nhớ nhé… + outro | Khối H: khung ba dòng, vệt vàng theo lời; nhãn TTS | giật xuống, giữ ≥ 5 s |

## Chỗ lệch tâm / ra ngoài vùng có chủ ý hoặc tạm thời (luật 10)

- **Không có chỗ lệch tâm có chủ ý.** Mọi khối đối xứng quanh x = 540; đo tâm nét mực trên mp4 xuất ra: |lệch| ≤ 0,5 px ở mọi điểm nghỉ (xem báo cáo).
- **Chuyển cảnh** (giật/trượt giữa các khối, 0,6–0,8 s mỗi lần): nội dung trôi ngang/dọc theo trang, khối trước/sau hiện ở mép; phụ đề vẫn ở x = 540.
- **Cú lặn 41–46 s**: hai mép hộp bytecode bị cắt bởi mép khung (có chủ ý; cửa sổ bên trong rộng 700 px nằm trong x 190–890); phần trang dưới y ≈ 1130 mờ dần vào giấy để không nằm dưới mảnh phụ đề.
- **Ride the pen 21,4–26,2 s** ở zoom 1,3: hộp rộng 440 px trang → 572 px màn hình, vẫn trong x 180–900; banner CPython 490 px → 637 px.
- Khối A, B, H ở zoom đẩy nhẹ (≤ 1,04): rộng nhất 680–700 px × 1,02–1,04 ≤ 724 px; ink đo được x 179–907 ở A (sát biên 180–900, ghi nhận).
- Nhãn "dừng" (nhịp 2) đứng yên chỉ ≈ 0,7 s trước khi máy rời; "đổi giữa các bản" (nhịp 6) ≈ 1,6 s; hai dòng "= dịch trong / lúc chạy" (nhịp 7) ≈ 1,3–1,6 s. Các chữ này cũng nằm trong phụ đề và lời đọc cùng lúc.
- Chữ vi mô trong cửa sổ bytecode: 17–22 px trên trang (≈ 42–55 px sau cú lặn); ở khung toàn chuỗi (1,0×) chúng chưa được viết (viết ở nhịp 6).
