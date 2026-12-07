# Script (vi) — Recursion có thể làm chương trình crash?

- **ID:** 2026-075-alg08-recursion-co-the-lam-crash
- **Phiên bản:** v1 (2026-12-06)
- **Số từ (VO):** 265 từ viết (đếm từ cách nhau bởi dấu cách trong cột VO; số tính 1 từ; chưa tính outro). Số trong VO giữ tối thiểu: 100, 100000, khoảng 1000. 5050 và 5000050000 chỉ ở trên hình. **Ước lượng:** ≈ 78–84 s lời đọc (3,3 từ/s; chưa đo, xem "Độ dài lời đọc" trong `series/tech-shorts/style.md`), cộng outro ≈ 3 s. Rủi ro vượt 82 s: cắt theo "Thứ tự cắt".
- **Ý chính:** Mỗi lời gọi hàm chiếm một chỗ trên call stack. CPython chặn ở mức mặc định khoảng 1000 lời gọi lồng nhau và dừng bằng `RecursionError` (bắt được bằng `try/except`, không sập máy). Điều kiện dừng đúng chưa đủ nếu dữ liệu quá sâu; khi độ sâu có thể lớn thì dùng vòng lặp hoặc stack tự quản.
- **Diễn giải "crash" (title):** chương trình dừng với lỗi (exception) nếu không bắt, không phải sập máy. Video nói rõ điều này ở nhịp 4–5.

## Phương án hook
1. **(hàm đúng vẫn lỗi, đối lập hai số)** "Hàm này cộng dồn các số đến n, và nó đúng. Với n bằng 100, chạy tốt. Với n bằng 100000, Python báo lỗi." Chứng minh ở nhịp 4–6 [E1 B, D]. Rủi ro: người xem hiểu "Python không chạy được số lớn"; nhịp 6 nói rõ do giới hạn độ sâu, không phải sai thuật toán.
2. **(câu hỏi)** "Một hàm đúng, vì sao vẫn lỗi khi n đủ lớn?" Chứng minh ở nhịp 6. Rủi ro: câu hỏi suông, không có số đối chiếu.
3. **(phản trực giác)** "Đệ quy đúng vẫn có thể bị Python chặn." Chứng minh ở nhịp 4–6 [S1, E1 D]. Rủi ro: kết luận trừu tượng ngay giây 0, thiếu tình huống cụ thể; dễ bị đọc thành "đệ quy xấu".

**Chọn:** #1. Lý do: cụ thể, hai số do code tính [E1 B, D], hiện đủ code + kết quả ở frame đầu, nội dung chứng minh đầy đủ. #3 để dành cho caption (kèm "do giới hạn của CPython").

## Kịch bản

Thời điểm ước lượng ở 3,3 từ/s; storyboard lấy thời điểm thật từ `vo.json`. Style Lemo ứng viên `hologram-hud` (quyết ở treatment). Không hiện mã tập. Thông điệp lỗi trên hình là output thật Python 3.9.6 [E1]; nếu quay lại phải chạy lại.

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–7s | Hàm này cộng dồn các số đến n, và nó đúng. Với n bằng 100, chạy tốt. Với n bằng 100000, Python báo lỗi. | Tiêu đề: `Recursion có thể làm chương trình crash?`<br>Code `total` (xem mục Code) hiện trọn khung<br>Hai kết quả đối lập, đủ ngay frame đầu: `total(100) = 5050` · `total(100000) → RecursionError`<br>Nhãn: "Python 3.9.6 (CPython) · kết quả do code chạy ra" | Code trọn khung ở giữa; hai dòng kết quả (xanh / đỏ) bên dưới; không cận cảnh cắt thông tin | FACT [E1 B, D] |
| 2 | 7–15s | Mỗi lần hàm gọi chính nó, lời gọi mới chiếm thêm một chỗ trên call stack. Lời gọi cũ vẫn đứng đó chờ kết quả. | Chồng khối: `total(3)` → `total(2)` → `total(1)` → `total(0)`, các khối cũ ghi "chờ"<br>Dòng: `n + total(n - 1)` ← "phép cộng chờ kết quả gọi bên dưới"<br>Chú thích: "ví dụ minh hoạ n = 3" | `stack`: khối xếp chồng dần lên khi gọi; hai dòng code tương ứng sáng lên | FACT [S1] · giải thích khái quát (xem ghi chú cho fact-checker) |
| 3 | 15–22s | Đến khi gặp điều kiện dừng, kết quả mới được trả ngược về từng lời gọi. Thiếu điều kiện dừng thì hàm gọi mãi. | Dòng code sáng: `if n == 0:` / `return 0`<br>Mũi tên trả ngược: `0 → 1 → 3 → 6` (minh hoạ n = 3)<br>Code thiếu điều kiện dừng (2 dòng): `def total(n):` / `return n + total(n - 1)` kèm nhãn "thiếu điều kiện dừng" | `stack`: chạm đáy rồi các khối tháp ra từng khối; sau đó cảnh thứ hai: chồng khối không có đáy, cao mãi | FACT [E1 B, C] |
| 4 | 22–31s | Nhưng CPython chặn trước khi stack tràn. Trình thông dịch đặt giới hạn khoảng 1000 lời gọi lồng nhau, mặc định của CPython. Vượt giới hạn, Python dừng bằng lỗi RecursionError. | `sys.getrecursionlimit()` → `1000`<br>Nhãn: "mặc định của CPython"<br>Output: `RecursionError: maximum recursion depth exceeded`<br>Chú thích: "giới hạn này ngăn đệ quy vô hạn làm tràn C stack" | `stack`: chồng khối chạm vạch "giới hạn" rồi dừng, khung lỗi hiện | FACT [S1, S3, S2, E1 A, C] |
| 5 | 31–38s | RecursionError là lỗi bình thường, bắt được bằng try và except. Với giới hạn mặc định, máy không sập. Chương trình chỉ dừng nếu không ai bắt lỗi. | Code: `try:` / `total_bad(10)` / `except RecursionError:`<br>Chú thích: "RecursionError kế thừa RuntimeError"<br>Nhãn: "không bắt → chương trình dừng với lỗi · bắt được → chạy tiếp" | `statement`: khung try/except, lỗi đi vào khối except, thẻ "Máy không sập" | FACT [S2, E1 C] |
| 6 | 38–47s | Còn hàm của mình đã có điều kiện dừng đúng. Nhưng độ sâu cỡ 100000 lời gọi vượt xa giới hạn, nên vẫn lỗi. Thuật toán không sai. | Hai dòng: `total(100000)`: có điều kiện dừng, vẫn `RecursionError`<br>So sánh: `100000 lời gọi lồng nhau` ≫ `giới hạn ≈ 1000`<br>Nhãn: "hai nguyên nhân khác nhau: thiếu điều kiện dừng · dữ liệu quá sâu" | `statement`: thanh độ sâu 100000 vượt xa vạch 1000; dấu "đúng" ở điều kiện dừng | FACT [E1 B, C, D, S1] |
| 7 | 47–52s | Khi độ sâu có thể lớn, viết lại bằng vòng lặp. Với 100000, vòng lặp ra kết quả. | Code vòng lặp `total` (xem mục Code)<br>Kết quả: `total(100000) = 5000050000`<br>Chú thích: "cũng có thể dùng list làm stack riêng: cùng kết quả (5000050000)" | `code`: highlight `while n > 0:`; số kết quả hiện | FACT [E1 F, I] |
| 8 | 52–63s | Viết lại kiểu tail call cũng không cứu được, vì CPython không tối ưu tail call. Theo Guido van Rossum, người tạo Python, hồi đó lý do là giữ stack trace dễ đọc khi debug. | Code tail (xem mục Code) → `RecursionError` ở `total(100000, 0)`<br>SourceTag: Guido van Rossum, blog Neopythonic, 2009: "TRE is incompatible with nice stack traces."<br>Nhãn: "quan điểm thiết kế của Guido năm 2009 · bản chạy thử: Python 3.9.6" | `code` + `quote`: code tail báo lỗi, thẻ trích dẫn bên dưới | FACT [E1 G, S5, S6] |
| 9 | 63–71s | Theo quan điểm của mình, đệ quy không xấu. Với cây hay đồ thị, nó thường đọc dễ hơn. Chỉ cần đổi khi độ sâu có thể lớn. | Dòng lớn: `Đệ quy không xấu · đổi khi độ sâu có thể lớn`<br>Nhãn: "quan điểm của tác giả video" | `statement`: thẻ nhãn quan điểm; không số liệu | OPINION |
| 10 | 71–80s | Tóm lại: mỗi lời gọi chiếm một chỗ trên stack, CPython cho khoảng 1000 chỗ. Vượt thì RecursionError. Điều kiện dừng đúng chưa đủ nếu dữ liệu quá sâu. | Dòng lớn: `Mỗi lời gọi chiếm một chỗ trên stack · CPython mặc định ≈ 1000 · vượt → RecursionError`<br>Subline: "điều kiện dừng đúng chưa đủ nếu dữ liệu quá sâu" | `takeaway`: chồng khối thu nhỏ, hai con số hook (5050 và RecursionError) quay lại | FACT [S1, S3, E1] |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` · `[UNVERIFIED]` (phải xử lý trước fact-check). Tập này có đúng một OPINION (nhịp 9), không có EXPERIENCE, ASSUMPTION hay UNVERIFIED.

Câu outro cố định do `render.py` tự thêm sau nhịp 10, không nằm trong bảng.

## Thứ tự cắt nếu `vo.json` dài quá (chỉ xoá/rút ngắn, không thêm khẳng định)
1. Bỏ nhịp 9 (OPINION), vì không có khẳng định kỹ thuật nào phụ thuộc vào nó.
2. Rút nhịp 8: bỏ câu "Theo Guido van Rossum, ... khi debug." (giữ SourceTag trên hình); khi đó vẫn giữ "Python không tối ưu tail call" kèm nhãn bản chạy thử trên hình.
3. Rút nhịp 2: bỏ câu "Lời gọi cũ vẫn đứng đó chờ kết quả." (giữ trên hình).
4. Rút nhịp 5: bỏ câu "Chương trình chỉ dừng nếu không ai bắt lỗi." (giữ chú thích trên hình).
Không cắt: "khoảng 1000, mặc định của CPython" (nhịp 4, 10), "bắt được bằng try và except / Máy không sập" (nhịp 5), "Thuật toán không sai" (nhịp 6).

## Code trên màn hình
Python 3, ASCII, mỗi dòng ≤ 27 ký tự. Bản chạy được: `research/code/onscreen_alg08.py` (Python 3.9.6; có assert; đầu ra ở `research/code/output.txt`).

```python
def total(n):
    if n == 0:
        return 0
    return n + total(n - 1)
```

Thiếu điều kiện dừng (nhịp 3, 5):

```python
def total(n):
    return n + total(n - 1)
```

Vòng lặp (nhịp 7):

```python
def total(n):
    s = 0
    while n > 0:
        s += n
        n -= 1
    return s
```

Biến thể tail (nhịp 8):

```python
def total(n, a=0):
    if n == 0:
        return a
    return total(n-1, a+n)
```

Số liệu hiện trên hình (mọi số lấy từ `research/code/output.txt` [E1]): `sys.getrecursionlimit() = 1000` (A); `total(10) = 55`, `total(100) = 5050` (B); `RecursionError: maximum recursion depth exceeded` khi thiếu điều kiện dừng (C); `total(100000)` có điều kiện dừng vẫn `RecursionError` (D); vòng lặp `total(100000) = 5000050000` (F); biến thể tail `total(100000, 0)` vẫn `RecursionError` (G); list làm stack `total(100000) = 5000050000` (I). Nhịp 2–3 dùng n = 3 chỉ để minh hoạ (`0 → 1 → 3 → 6` là tổng cộng dồn, tính tay trùng định nghĩa `total`; storyboard nên lấy từ code để chắc).

Bỏ khỏi hình/VO (không có nguồn hoặc ngoài phạm vi): hướng dẫn tăng `setrecursionlimit` (không khuyên; E1 H không dùng), số byte một frame, kích thước stack OS, độ sâu mặc định Java/C, tên ngôn ngữ có tail call optimization, mọi số giây, độ sâu chạy được thực tế (996; chỉ tham khảo).

## Takeaway (1 câu)
Mỗi lời gọi hàm chiếm một chỗ trên call stack; CPython mặc định cho khoảng 1000 chỗ rồi dừng bằng `RecursionError` bắt được, nên điều kiện dừng đúng vẫn chưa đủ khi dữ liệu quá sâu.

## Ghi chú cho TTS (`pronunciation.tsv` của tập; chưa nghe thử, đánh dấu `ear?`)
- Số: 100 → "một trăm"; 100000 → "một trăm nghìn"; 1000 → "một nghìn". Kiểm `tts_text` trong `vo.json`.
- **RecursionError** (đọc theo chữ Anh, rủi ro cao), **CPython**, **try**, **except**, **call stack**, **stack**, **stack trace**, **tail call**, **debug**, **list**, **Guido van Rossum**: để TTS thử, nếu sai thì sửa cột tts.
- "n" → "en".

## Ghi chú cho fact-checker (rủi ro fact-check)
- **"Khoảng 1000, mặc định của CPython"** (nhịp 4, 10): S3 (`Py_DEFAULT_RECURSION_LIMIT 1000`, có `#ifndef`), E1 A. Docs `sys` [S1] không ghi 1000. VO không nói "đúng 1000 lời gọi chạy được" (E1 E: 996).
- **Nhịp 2 "mỗi lần hàm gọi chính nó, lời gọi mới chiếm thêm một chỗ trên call stack. Lời gọi cũ vẫn chờ"**: giải thích khái quát; theo `sources.md` không có câu trích docs nguyên văn về "stack frame". Gần nhất: S1 ("maximum depth of the Python interpreter stack"). Nếu fact-checker không chấp nhận gắn S1, yêu cầu researcher bổ sung nguồn hoặc hạ nhãn thành ASSUMPTION (nội dung nền tảng, không có số). Lời đọc không dùng từ "stack frame", không nói byte.
- **Nhịp 3 "Thiếu điều kiện dừng thì hàm gọi mãi"**: trên Python thực tế bị chặn ở nhịp 4 bằng `RecursionError` [E1 C]; câu đúng với logic hàm, không ngụ ý chạy vô hạn trên Python.
- **Nhịp 4 "Python chặn trước khi stack tràn"**: S1 ("prevents infinite recursion from causing an overflow of the C stack and crashing Python"). Không nói "Python crash".
- **Nhịp 5 "bắt được bằng try và except; Máy không sập"**: S2 (là exception, kế thừa RuntimeError); E1 C bắt được `RecursionError` bằng `except`. "Máy không sập" dựa vào E1 (chạy thật không sập) và S1; không khẳng định cho trường hợp `setrecursionlimit` quá cao (S1: "can lead to a crash"), và video không nói về trường hợp đó. Cân nhắc nếu fact-checker muốn thêm hedge.
- **Nhịp 6 "độ sâu cỡ 100000"**: `total(100000)` gọi lồng khoảng 100001 mức; "cỡ" đã dùng để tránh sai lệch 1. "Thuật toán không sai" = có điều kiện dừng đúng, `total(100)` đúng [E1 B, D].
- **Nhịp 7 "vòng lặp ra kết quả"**: không nói nhanh hơn hay tốt hơn (không đo). Không có "[OPINION] vòng lặp tốt hơn" trong VO.
- **Nhịp 8 "Python không tối ưu tail call"**: dựa vào E1 G (3.9.6) và quan điểm Guido 2009 [S5, S6]; VO nói "hồi đó" và hình ghi "quan điểm 2009 · bản chạy thử 3.9.6". Không có nguồn 2026 xác nhận tình trạng hiện tại. Nếu fact-checker thấy câu "Python không tối ưu tail call" cần hedge mạnh hơn, đề xuất "Python không tối ưu tail call (theo bản mình chạy thử)". Không nêu ngôn ngữ nào có TCO.
- **Nhịp 9 OPINION**: "đệ quy không xấu; cây/đồ thị đọc dễ hơn; chỉ đổi khi độ sâu lớn" không có nguồn, đã gắn OPINION và nói "Theo quan điểm của mình". Không có chữ "luôn tốt hơn".
- **Chỗ đã đơn giản hoá:** "chỗ trên stack" thay cho "frame"; "lời gọi lồng nhau" thay cho "độ sâu đệ quy"; không đề cập thay đổi 3.12 (S4) hay `setrecursionlimit`.
- **Chưa đo:** thời lượng VO; cách đọc "RecursionError" cần nghe.
- **[UNVERIFIED]:** không có.
