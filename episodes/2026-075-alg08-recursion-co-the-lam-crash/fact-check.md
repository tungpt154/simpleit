# Fact-check — 2026-075-alg08-recursion-co-the-lam-crash

- **Script đã kiểm:** script.vi.md (v1, 2026-12-06)
- **Người/agent kiểm:** fact-checker (độc lập với người viết)
- **Ngày:** 2026-12-06
- **Kết quả:** **passed** (0 blocker, 0 major, 4 minor, 2 nit). Minor nên áp trước storyboard, không chặn gate.

Nguồn đã **tự mở lại** 2026-12-06: S1 (docs `sys`), S5 (blog Guido, tải HTML và grep), S3 qua sources (đã khớp E1), và nguồn bổ sung mới S8 (What's New 3.14, xem #17). S2, S4, S6, S7 không mở lại: S2 chỉ dùng cho "kế thừa RuntimeError" (E1 C xác nhận bằng `issubclass`); S4, S7 không dùng trên hình/VO; S6 không dùng trong VO.

## Khẳng định

V = verified, P = partially, U = unsupported, W = wrong.

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "Hàm này cộng dồn các số đến n, và nó đúng." | nhịp 1 | FACT | E1 B | V | — | `total(10)=55`, `total(100)=5050` = n(n+1)/2, assert trong code. |
| 2 | "Với n bằng 100, chạy tốt. Với n bằng 100000, Python báo lỗi." / `total(100)=5050`, `total(100000) → RecursionError` | nhịp 1 | FACT (hook) | E1 B, D | V | — | Chạy lại: khớp. Nhãn "Python 3.9.6 (CPython)" đúng. Hook được nhịp 4–6 chứng minh; nhịp 6 chặn hiểu nhầm "thuật toán sai". |
| 3 | "Mỗi lần hàm gọi chính nó, lời gọi mới chiếm thêm một chỗ trên call stack. Lời gọi cũ vẫn đứng đó chờ kết quả." | nhịp 2 | FACT (giải thích nền) | S1 (gián tiếp) + code | **P** | **minor (m1)** | Xem "Quyết định (1)" bên dưới. |
| 4 | Chồng `total(3)→total(2)→total(1)→total(0)`; `n + total(n - 1)` "chờ kết quả" | nhịp 2 | FACT (minh hoạ) | code, E1 B | V | — | Phép cộng `n + total(n-1)` chỉ tính được sau khi lời gọi dưới trả về: đúng theo ngữ nghĩa code (tự in vết n = 3). Đã ghi "ví dụ minh hoạ n = 3". |
| 5 | "Đến khi gặp điều kiện dừng, kết quả mới được trả ngược về từng lời gọi." / `0 → 1 → 3 → 6` | nhịp 3 | FACT | code, E1 | V | — | Tự chạy vết n = 3 với `total` của video: `total(1)=1`, `total(2)=3`, `total(3)=6`, đáy `total(0)=0`. Khớp. Khuyến nghị storyboard lấy từ code (script đã nêu). |
| 6 | "Thiếu điều kiện dừng thì hàm gọi mãi." + code thiếu điều kiện dừng | nhịp 3 | FACT (logic) | E1 C | V | nit (n1) | Đúng theo logic hàm; trên Python thực tế bị chặn ở nhịp 4, và VO nói đúng điều đó ngay sau. Không sai. |
| 7 | "Python chặn trước khi stack tràn." | nhịp 4 | FACT | S1 | V | nit (n2) | S1 (mở lại): "This limit prevents infinite recursion from causing an overflow of the C stack and crashing Python." Khớp. "Python" nên đọc là CPython; hình đã có nhãn. |
| 8 | "giới hạn khoảng 1000 lời gọi lồng nhau, mặc định của CPython" / `sys.getrecursionlimit()` → `1000` | nhịp 4, 10 | FACT | S3, E1 A | V | — | Chạy lại: 1000. S1 (mở lại) không ghi giá trị 1000 (đúng như sources.md); giá trị đến từ S3 (`Py_DEFAULT_RECURSION_LIMIT 1000`) và E1. "Khoảng" phù hợp vì chạy được thực tế 996 (E1 E). Không nói "đúng 1000 lời gọi". |
| 9 | "Vượt giới hạn, Python dừng bằng lỗi RecursionError." / `RecursionError: maximum recursion depth exceeded` | nhịp 4 | FACT | S2, E1 C | V | — | Thông điệp trên hình đúng output C của 3.9.6. Lưu ý: ở D/G thông điệp có hậu tố " in comparison"; nếu storyboard hiện thông điệp cho `total(100000)` thì phải có hậu tố đó hoặc chỉ hiện tên lớp lỗi (như script đang làm). |
| 10 | "RecursionError là lỗi bình thường, bắt được bằng try và except." / "kế thừa RuntimeError" | nhịp 5 | FACT | S2, E1 C | V | — | E1 C: `except RecursionError` bắt được, `issubclass(RecursionError, RuntimeError)=True`. |
| 11 | "Máy không sập." | nhịp 5 | FACT | E1 C, S1 | **P** | **minor (m2)** | Xem "Quyết định (3)". |
| 12 | "Chương trình chỉ dừng nếu không ai bắt lỗi." | nhịp 5 | FACT | S2 (là exception) | V | — | Hành vi chuẩn của exception chưa bắt. Chú thích trên hình "không bắt → dừng với lỗi · bắt được → chạy tiếp" khớp. |
| 13 | "Còn hàm của mình đã có điều kiện dừng đúng. Nhưng độ sâu cỡ 100000 lời gọi vượt xa giới hạn, nên vẫn lỗi. Thuật toán không sai." | nhịp 6 | FACT | E1 B, D | V | — | `total(100000)` lồng khoảng 100001 mức ≫ 1000; "cỡ" xử lý lệch 1. |
| 14 | "Khi độ sâu có thể lớn, viết lại bằng vòng lặp. Với 100000, vòng lặp ra kết quả." / `5000050000`; "cũng có thể dùng list làm stack riêng" | nhịp 7 | FACT | E1 F, I | V | — | Chạy lại: 5000050000 = 100000·100001/2 (cả F và I). Không nói nhanh hơn/tốt hơn. |
| 15 | "Viết lại kiểu tail call cũng không cứu được" / code tail → `RecursionError` ở `total(100000, 0)` | nhịp 8 | FACT | E1 G | V | — | Chạy lại: RecursionError ở 3.9.6; `total_tail(100)=5050` đúng. |
| 16 | "vì Python không tối ưu tail call" | nhịp 8 | FACT | E1 G, S5, S6, **S8** | **P** | **minor (m3)** | Xem "Quyết định (2)". |
| 17 | "Theo Guido van Rossum, người tạo Python, hồi đó lý do là giữ stack trace dễ đọc khi debug." / SourceTag "TRE is incompatible with nice stack traces." | nhịp 8 | FACT (quan điểm có nguồn) | S5 | V (có nit) | nit (n3) | Mở lại S5: "If you want a short answer, it's simply unpythonic." và "First, as one commenter remarked, TRE is incompatible with nice stack traces: when a tail recursion is eliminated, there's no stack frame left to use to print a traceback…". Trích đúng nguyên văn, ngày 2009-04-22 đúng. Lưu ý: Guido nêu câu này là "as one commenter remarked" (lý lẽ của một người bình luận mà ông tán thành làm lý do thứ nhất). Gán "lý do của Guido" là chấp nhận được; xem n3. |
| 18 | "Theo quan điểm của mình, đệ quy không xấu… cây hay đồ thị… đọc dễ hơn. Chỉ cần đổi khi độ sâu có thể lớn." | nhịp 9 | OPINION | — | V (đã đánh dấu) | — | Có "Theo quan điểm của mình" và nhãn "quan điểm của tác giả video" trên hình. Không số liệu, không "luôn". |
| 19 | "Tóm lại: mỗi lời gọi chiếm một chỗ trên stack, CPython cho khoảng 1000 chỗ. Vượt thì RecursionError. Điều kiện dừng đúng chưa đủ nếu dữ liệu quá sâu." | nhịp 10 | FACT | như #3, #8, #13 | V (kế thừa m1) | — | Nhất quán với các nhịp trước. Hai con số hook quay lại (5050, RecursionError) khớp E1. |
| 20 | Code 4 đoạn (OK, BAD, LOOP, TAIL), ASCII, ≤ 27 ký tự/dòng | on-screen | code | E1 | V | — | Xem mục Code. |

## Quyết định cho các điểm scriptwriter nêu

**(1) Nhịp 2 "mỗi lời gọi chiếm một chỗ trên call stack" gắn [S1].** Không có câu docs nguyên văn, và S1 chỉ nói "the maximum depth of the Python interpreter stack" cùng "overflow of the C stack": đây là mô tả giới hạn độ sâu, gián tiếp chứng thực rằng độ sâu lời gọi lồng nhau tiêu tốn stack. Hai ý trong nhịp 2 (lời gọi mới thêm một mức; lời gọi cũ chờ) là ngữ nghĩa cơ bản của ngôn ngữ, kiểm chứng trực tiếp bằng vết n = 3 và bằng chính `RecursionError` ở 1000 mức lồng. Không có số, không có tên cơ chế sai (VO tránh "stack frame", byte). **Chấp nhận, không cần hạ thành ASSUMPTION**, nhưng nhãn "FACT [S1]" mạnh hơn nguồn. **m1:** đổi nhãn thành `FACT [S1 (gián tiếp), E1 B, C]` kèm ghi chú "kiến thức nền; S1 chứng thực qua giới hạn độ sâu", hoặc bổ sung một nguồn A nếu có (docs `Python tutorial/Data Structures` hoặc docs `inspect`/`traceback` không đủ rõ; không bắt buộc). Không cần sửa VO.

**(2) Nhịp 8 "Python không tối ưu tail call".** Bằng chứng: E1 G (3.9.6, tail 100000 vẫn lỗi); S5/S6 (Guido 2009 từ chối TRE); và nguồn A mới mở lại hôm nay **S8: What's New in Python 3.14** (https://docs.python.org/3/whatsnew/3.14.html): "This is not to be confused with tail call optimization of Python functions, which is currently not implemented in CPython." (phân biệt với "tail-calling interpreter" nội bộ của 3.14, không liên quan; tên gọi dễ gây nhầm nhưng không làm sai câu của video). Do đó câu đúng cho CPython tới 3.14, kể cả khi sources.md cũ nói "không có nguồn hiện tại". **m3:** (a) thêm S8 vào `sources.md` và nhãn nhịp 8 `[E1 G, S5, S6, S8]`; (b) hedge nhẹ nên áp vì nguồn nói "CPython", không phải mọi bản triển khai Python: VO "...vì CPython không tối ưu tail call." (thay "Python"); hoặc giữ "Python" nhưng nhãn trên hình đã có "(CPython)". Hedge "theo bản mình chạy thử" **không cần** nữa nhờ S8. Chưa kiểm 3.15 (docs đang đọc 3.15.2 ở S1 nhưng chưa quét mục whatsnew 3.15): hạn chế đã biết, chấp nhận vì VO ở thì hiện tại cho CPython đã kiểm tới 3.14.

**(3) Nhịp 5 "Máy không sập".** Bằng chứng: E1 C (chạy `total_bad(10)` ở mức mặc định: chỉ ra `RecursionError`, quá trình tiếp tục chạy các bước sau; chạy lại không sập). S1: giới hạn tồn tại để ngăn tràn C stack gây crash. Ngoại lệ có thật (S1: `setrecursionlimit` quá cao "can lead to a crash") nhưng video không nói đến. Câu nói về "máy" (cả hệ thống) là đúng và còn rộng hơn mức cần thiết: chương trình Python vẫn sống. **m2 (nhẹ):** thêm "với giới hạn mặc định": "Với giới hạn mặc định, máy không sập." hoặc chú thích hình "(giới hạn mặc định)" để không bị đọc rộng thành "đệ quy sâu nào cũng an toàn". Không blocker/major.

**(4) Ví dụ n = 3 (0 → 1 → 3 → 6).** Đúng. Vết tự chạy: `total(0)=0`, `total(1)=1`, `total(2)=3`, `total(3)=6`. Thứ tự "trả ngược" 0 → 1 → 3 → 6 khớp từng dòng; chỉ là minh hoạ, đã ghi nhãn. Không có `5050` hay `5000050000` trong VO (chỉ trên hình, đúng như script nêu).

## Đơn giản hoá

- "Chỗ trên stack" thay "stack frame"; "lời gọi lồng nhau" thay "độ sâu đệ quy": chấp nhận, không thành sai.
- "Python" thay "CPython" trong vài câu VO (nhịp 1, 4, 8): hình có nhãn CPython; nhịp 8 nên hedge (m3).
- Không nói về `setrecursionlimit`, 3.12 (S4), Java: không gây sai.
- "Crash" ở tiêu đề được diễn giải ở nhịp 4–5 là "dừng với lỗi", không phải sập máy: chấp nhận (xem Hook).

## Code

- File: `research/code/onscreen_alg08.py`, `output.txt`, `README.md`. Môi trường: `python3 -I`, Python 3.9.6, macOS arm64, chạy lại 2026-12-06.
- Kết quả: rc = 0, `OK: moi assert dat`, `diff` với `output.txt` rỗng (SAME).
- Khớp lời nói: A=1000 (nhịp 4), B=55/5050 (nhịp 1), C lỗi + `issubclass` True (nhịp 4–5), D/G lỗi (nhịp 1, 6, 8), F/I=5000050000 (nhịp 7).
- Kiểm thêm (tự viết, không lưu): vết n = 3 (1, 3, 6).
- ASCII, ≤ 27 ký tự/dòng: assert trong file đạt cho cả 4 đoạn.
- Mọi số trên hình có trong `output.txt` hoặc là số học hiển nhiên (n = 3). Cảnh báo nhỏ: [E] 996 và [H] chỉ để tham khảo, không dùng trên hình (đúng như script).

## Hook & tiêu đề

Hook #1 (hàm đúng, n=100 chạy, n=100000 lỗi) do code chứng minh và được nhịp 4–6 giải thích. Tiêu đề "Recursion có thể làm chương trình crash?" hơi rộng: video làm rõ "crash" = dừng với lỗi bắt được, không sập máy. Chấp nhận vì nhịp 4–5 trả lời trực tiếp; không clickbait đánh đổi chính xác. Caption (hook #3) phải kèm "do giới hạn của CPython".

## Bảo mật, PII, ẩn danh

- [x] Không có PII, credentials, tên công ty/khách hàng.
- [x] Không có EXPERIENCE nên không áp ẩn danh hoá.
- [x] Không phải nội dung an ninh mạng; không demo crash bằng `setrecursionlimit` cao (đúng chủ trương). Code chỉ là hàm cộng dồn.

## Lỗi và đề xuất

### Blocker / Major
Không có.

### Minor
- **m1 — Nhãn nhịp 2 mạnh hơn nguồn.** Đổi nhãn thành `FACT [S1 gián tiếp, E1 B, C]` và ghi trong ghi chú "kiến thức nền, S1 chứng thực qua giới hạn độ sâu stack". VO giữ nguyên.
- **m2 — Nhịp 5 "Máy không sập".** Đề xuất VO: "Với giới hạn mặc định, máy không sập." (hoặc thêm chú thích hình "giới hạn mặc định"). Nếu cắt thời lượng, giữ được cả hai vì chỉ thêm 3 từ.
- **m3 — Nhịp 8 "Python không tối ưu tail call".** Đề xuất VO: "...vì CPython không tối ưu tail call." Thêm S8 (What's New 3.14, câu: "tail call optimization of Python functions, which is currently not implemented in CPython") vào `sources.md` và nhãn nhịp 8 `[E1 G, S5, S6, S8]`. Không cần "theo bản mình chạy thử".
- **m4 — Nhãn on-screen nhịp 8 "quan điểm thiết kế của Guido năm 2009".** Đúng; nhưng khi thêm S8, nên tách hai tầng cho rõ: "Quan điểm 2009 của Guido (lý do)" và "Hiện tại: CPython chưa có tail call optimization (docs 3.14)". Tránh để lý do 2009 bị đọc là tình trạng hiện tại.

### Nit
- **n1 — Nhịp 3 "hàm gọi mãi".** Đúng theo logic; giữ cảnh thứ hai chồng khối "cao mãi" ngắn, đừng để ngụ ý Python chạy vô hạn (nhịp 4 đã sửa).
- **n2 — "Python chặn" vs "CPython".** Nếu còn chỗ, đọc "CPython chặn" ở nhịp 4 (nhịp 4 đã có "mặc định của CPython").
- **n3 — S5 "as one commenter remarked".** Lý lẽ stack trace được Guido dẫn lại từ một người bình luận. Nếu muốn chặt: SourceTag "Guido van Rossum, 2009 (nêu lại một lý do từ bình luận)" hoặc giữ như cũ vì Guido nêu nó làm lý do đầu tiên cho lập trường của mình. Không sai sự thật.

## Ghi chú ngoài phạm vi fact-check (cho production)
- Độ dài VO ước lượng 78–84 s + outro chưa đo; cần đo `vo.json`; làm theo "Thứ tự cắt" nếu > 82 s. Thêm chữ ở m2/m3 chỉ vài từ.
- `pronunciation.tsv` còn `ear?`: "RecursionError", "CPython", "tail call" cần nghe thử.
- Thông điệp lỗi trên hình phải lấy đúng từng chuỗi: C không hậu tố, D/G có " in comparison"; nếu ghi chung "RecursionError" thì không cần hậu tố.

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 4 (m1–m4) · Nit: 3 (n1–n3).
- Gate: **passed** → `status.yaml: gates.fact_check: passed`, `stage: storyboard`. Scriptwriter nên áp m1–m4 trước storyboard; kiểm lại chỉ các câu nhịp 2, 5, 8.
- 2026-12-06: lead áp m2 ("Với giới hạn mặc định"), m3 ("CPython" + S8), n2 vào script.vi.md. Còn m1 (nhãn nhịp 2) và m4 (tách 2009/hiện tại trên hình): storyboarder áp.

## Delta chữ trên màn hình (2026-12-06)

Phạm vi: bảng "Chữ trên màn hình" (A và B) của `storyboard.md`, đối chiếu `script.vi.md` (đã áp m2, m3, n2), `research/sources.md`, `research/code/output.txt`. Mở lại: S5 (có đúng "TRE is incompatible with nice stack traces"), S8 (What's New 3.14, có đúng "tail call optimization of Python functions, which is currently not implemented in CPython").

| Hạng mục | Kết quả |
|---|---|
| Số khớp output | OK: 5050 (B), 1000 (A), 5000050000 (F, I), `0 → 1 → 3 → 6` (vết n = 3 tính bằng code, minh hoạ), "Python 3.9.6 (CPython)" (ENV) |
| Chỉ tên lớp lỗi sau nhịp 4 | OK: nhịp 4 hiện nguyên văn C (không hậu tố); nhịp 1, 5, 6, 8, 10 chỉ `RecursionError`, không hậu tố "in comparison" |
| "Giới hạn mặc định" | OK: nhịp 4 (S1, S3), nhịp 5 thẻ "giới hạn mặc định: máy không sập" (m2), nhịp 10 "CPython mặc định ≈ 1000"; không còn "Python mặc định" chung chung |
| Hai tầng nhịp 8 | OK: tầng 1 "lý do 2009 của Guido (blog)" + trích S5 + "Neopythonic · 2009"; tầng 2 "hiện tại CPython chưa có tail call optimization (docs 3.14, S8)". Đúng m4. Nhãn `[E1 G, S5, S6, S8]` khớp m3 |
| OPINION nhịp 9 | OK: khung nét đứt, "quan điểm của tác giả video", không số liệu, không "luôn/không bao giờ" |
| Nhãn nguồn nhịp 2 (m1) | OK: `FACT [S1 gián tiếp, E1 B, C]` |
| N1 đến N6 | OK, không khẳng định mới thiếu nguồn; N3 "vượt xa" khớp VO nhịp 6; N6 có ghi tháp không biểu thị đúng 1000/100000 |
| "luôn / không bao giờ / mọi" | Không có trên hình |

Lỗi mới: blocker 0, major 0.
- **nit d1 (nhịp 6):** chữ "100000 lời gọi lồng nhau" bỏ "cỡ" của VO ("độ sâu cỡ 100000"); thực tế khoảng 100001 mức. Đề xuất "cỡ 100000 lời gọi lồng nhau" nếu còn chỗ; không bắt buộc.
- **nit d2 (nhịp 8):** "hiện tại" dựa trên docs 3.14; 3.15 chưa quét (hạn chế đã biết từ m3). Nhãn đã ghi rõ "docs 3.14", chấp nhận.
- **nit d3 (nhịp 4):** "làm tràn C stack" là cách nói gọn của S1 ("overflow of the C stack"); chấp nhận.

Gate: giữ **passed**.
