# Fact-check — 2026-108-it20-compiler-va-interpreter-khac-nhau

- **Script đã kiểm:** script.vi.md (v1.0)
- **Người/agent kiểm:** fact-checker
- **Ngày:** 2026-12-08
- **Kết quả:** passed (0 blocker, 0 major, 4 minor)

Trang đã tự mở lại bằng WebFetch (2026-12-08): S10 craftinginterpreters (A Map of the Territory), S3 docs.python.org/3/reference/introduction.html, S2 dis, S1 glossary (mục bytecode, CPython, virtual machine), S7 PEP 744. Không mở lại: S9 (JVM spec; chỉ hỗ trợ nhãn phụ, VO không nói về Java), S5/S6 (S6 chỉ làm nguồn cho ví dụ `while True print`), S8, S4. Lưu ý: WebFetch cũng là bản tóm tắt qua mô hình nhỏ; các trích dẫn nguyên văn trùng với trích dẫn của researcher, nên độ tin cậy tăng nhưng chưa phải đọc thô.

## Khẳng định

| # | Khẳng định | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| C1 | Compiler dịch source code sang dạng khác, thường cấp thấp hơn, không chạy nó | VO+hình nhịp 2 | FACT | S10: "it translates source code to some other form but doesn't execute it"; "translating a source language to some other—usually lower-level—form" | verified | — | VO không có chữ "toàn bộ". Giữ |
| C2 | `go build` dịch code Go ra machine code rồi dừng | nhịp 2 | FACT | S10: "If you run go build, it compiles your Go source code to machine code and stops." | verified | — | Giữ |
| C3 | Interpreter nhận source code và thực thi ngay | nhịp 3 | FACT | S10: "it takes in source code and executes it immediately." | verified | — | Giữ |
| C4 | CPython có compiler dịch ra bytecode, rồi virtual machine chạy bytecode | nhịp 4 | FACT | S10 "CPython is an interpreter, and it has a compiler"; S1 bytecode, virtual machine ("Python's virtual machine executes the bytecode emitted by the bytecode compiler") | verified | — | Không có câu "Python là interpreted/compiled". Giữ |
| C5 | Trong thử nghiệm: file lỗi cú pháp ở dòng 3 thì không dòng nào in; `SyntaxError: invalid syntax` | nhịp 1, 5 | FACT (thử nghiệm) | code, chạy lại 3.9.6 và 3.13.12 | verified, có điều kiện | minor | Docs không nói thẳng; script đã gắn "trong thử nghiệm của mình, file chạy trực tiếp" cả VO lẫn hình. Phải giữ cụm đó. Xem minor M1, M2 |
| C6 | Lỗi lúc chạy (`1/0` dòng 2): dòng 1 vẫn in rồi mới lỗi | nhịp 5 | FACT (thử nghiệm) | code | verified | — | Chạy lại với đúng chuỗi trên hình: stdout `dong 1`, ZeroDivisionError, cả 3.9.6 và 3.13.12 |
| C7 | `dis` hiện bytecode; bytecode đổi giữa các bản Python | nhịp 6 | FACT | S2: "Bytecode is an implementation detail of the CPython interpreter. No guarantees are made that bytecode will not be added, removed, or changed between versions of Python."; S1; output 3.9 vs 3.13 khác nhau | verified | — | Nguồn nói "không đảm bảo" và thực nghiệm cho thấy khác nhau; "đổi giữa các bản" đủ chính xác |
| C8 | `LOAD_CONST 0 (3)` / `STORE_NAME 0 (x)` cho `x = 1 + 2` trên 3.13 | hình nhịp 6 | FACT (code) | `dis_demo.py313.out`; chạy lại bằng uv Python 3.13.12 | verified | — | Hai dòng khớp từng ký tự (output chạy lại diff rỗng với `.out`). Giữ nhãn "Python 3.13, minh hoạ". Dòng thật đứng sau `RESUME 0`; "2 dòng đầu của listing" trong cột visual thực ra là 2 dòng đầu của dòng nguồn 1, không phải 2 dòng đầu tuyệt đối (xem M3) |
| C9 | Một ngôn ngữ có nhiều cách cài đặt (CPython, PyPy); "cách chạy là chuyện của cách cài đặt" | nhịp 7 | FACT + ASSUMPTION | S3: CPython "original and most-maintained implementation", PyPy là implementation khác; S10: "Compiling is an implementation technique" | partially | minor | Vế 1 verified (S3). Vế 2 không có câu nguồn thẳng, chỉ suy gián tiếp; trong VO đang đọc như sự thật, dù bảng nhãn ghi ASSUMPTION. Không sai và không gây hiểu lầm, nhưng đề xuất bỏ vế 2 cho chặt (xem dưới) |
| C10 | PyPy có JIT; JIT = compiler dịch ngay trong lúc chương trình chạy | nhịp 7 | FACT | S3: PyPy hỗ trợ "a Just in Time compiler"; S10: "Naturally enough, this is called just-in-time compilation" (JIT, sinh native code lúc nạp/chạy); S7: "compile the optimized micro-ops 'just in time' for execution" | verified ở mức khái niệm | — | "tức compiler dịch ngay trong lúc chương trình chạy" phù hợp S10/S7. Không so tốc độ. Giữ |
| C11 | Hook nhịp 1: ví dụ 3 dòng, dòng 3 sai cú pháp, không dòng nào in | nhịp 1 | ASSUMPTION + FACT | code | verified | minor | Xem M1, M4 |
| C12 | Takeaway: compiler dịch, interpreter chạy, CPython có cả hai | nhịp 8 | FACT | S10 | verified | — | Đơn giản hoá không thành sai |
| C13 | Tiêu đề "Compiler và Interpreter khác nhau?" | tiêu đề | — | — | verified | — | Không clickbait |

## Kiểm tra đặc biệt
- Không so sánh tốc độ, không nói "Python là interpreted/compiled", không REPL/.pyc/JIT CPython: đã rà toàn VO và chữ trên hình, đúng.
- OPINION: không có; EXPERIENCE duy nhất là "trong thử nghiệm của mình" (kết quả chạy máy, không phải trải nghiệm công việc, không cần ẩn danh).
- Bảo mật/PII/ẩn danh: không có nội dung nhạy cảm, không phải nội dung SEC, không tên người/công ty.

## Code
- Chạy lại `python3 -I dis_demo.py`: Python 3.9.6 (`/usr/bin/python3`) và 3.13.12 (uv). Cả hai qua mọi assert và diff rỗng với `dis_demo.py39.out` / `dis_demo.py313.out`.
- Listing 3.13: `1 LOAD_CONST 0 (3)`, `STORE_NAME 0 (x)` đúng như hình nhịp 6.
- **Lệch chuỗi in:** `dis_demo.py` mục 3 và 4 ghi file với chuỗi `'DONG 1 DA CHAY'`, còn script/hình dùng `print('dong 1')`. Script ghi "lấy đúng từ dis_demo.py mục 3" là không chính xác về chuỗi. Fact-checker đã tạo `research/code/onscreen_demo.py` (+`.py39.out`, `.py313.out`) dùng đúng chuỗi trên hình: file 3 dòng `print('dong 1')` / `print('dong 2')` / `while True print('x')` cho stdout rỗng, rc=1, `SyntaxError: invalid syntax`; file `print('dong 1')` / `print(1/0)` cho stdout `dong 1`, ZeroDivisionError. Kết quả giống nhau trên 3.9.6 và 3.13.12. Hình dùng chuỗi nào cũng được, miễn khớp file này.
- Kết quả khớp lời nói: có.

## Minor (không chặn gate)
- **M1 (nhịp 1, 5, phần Code của script):** đổi câu "lấy đúng từ dis_demo.py mục 3" thành tham chiếu `onscreen_demo.py` (chuỗi 'dong 1') hoặc đồng bộ chuỗi trong `dis_demo.py`.
- **M2 (hook "Vì sao?" / nhịp 5):** hook hỏi "Vì sao?" nhưng script cố ý không nêu nguyên nhân (docs không nói thẳng cho script chính). Nhịp 4 (S1: source được compile ra bytecode rồi VM chạy) ngầm trả lời. Chấp nhận. Nếu muốn nối rõ mà vẫn đúng nguồn: nhịp 5 thêm "Khớp với việc CPython dịch ra bytecode trước khi máy ảo chạy." Không thêm "vì compile cả file" như sự thật của docs.
- **M3 (nhịp 6):** "2 dòng đầu của listing" chính xác hơn là hai dòng của câu lệnh `x = 1 + 2` (sau `RESUME 0`). Khi dựng chỉ cần hiện đúng hai dòng đó, không gõ tay, kèm nhãn 3.13.
- **M4 (hình nhịp 5):** hình ghi `1/0` ở dòng 2; code thật là `print(1/0)`. Không sai về ý (lỗi ở dòng 2 trước khi in được), nhưng nên ghi `print(1/0)` nếu hiện code nguyên dòng.
- **C9 đề xuất sửa nhịp 7:** thay "Cùng một ngôn ngữ có thể có nhiều cách cài đặt, như CPython hay PyPy. Cách chạy là chuyện của cách cài đặt. PyPy còn có JIT, ..." bằng "Cùng một ngôn ngữ có thể có nhiều cách cài đặt, như CPython hay PyPy. PyPy còn có JIT, tức compiler dịch ngay trong lúc chương trình chạy." Bỏ chữ "cách chạy: chuyện của cách cài đặt" trên hình. Không bắt buộc (không blocker/major), nhưng nếu giữ thì phải coi là nhận định diễn giải, không phải câu nguồn.

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 4 (+ gợi ý sửa C9)
- `gates.fact_check: passed`.

## Thay đổi sau gate (2026-12-08)
Áp dụng đúng đề xuất minor của fact-checker; không thêm ý mới, không đổi verdict.
- **C9 / nhịp 7:** cũ "Cùng một ngôn ngữ có thể có nhiều cách cài đặt, như CPython hay PyPy. Cách chạy là chuyện của cách cài đặt. PyPy còn có JIT, ..." → mới "Cùng một ngôn ngữ có thể có nhiều cách cài đặt, như CPython hay PyPy. PyPy còn có JIT, tức compiler dịch ngay trong lúc chương trình chạy." Bỏ dòng "cách chạy: chuyện của cách cài đặt" trên hình; bảng claims C9 cập nhật.
- **M1:** tham chiếu `dis_demo.py` mục 3 → `research/code/onscreen_demo.py` (chuỗi đúng như trên hình).
- **M2 / nhịp 5:** thêm "Khớp với việc CPython dịch ra bytecode trước khi máy ảo chạy." (câu do fact-checker đề xuất).
- **M3 / nhịp 6:** hình lấy đúng hai dòng của `x = 1 + 2` (sau `RESUME 0`) từ `dis_demo.py313.out`; ghi chú cho producer trong script.
- **M4 / nhịp 5:** hình `1/0` → `print(1/0)`.

## Delta fact-check chữ trên hình (sau dựng, 2026-12-08)
Đối chiếu bảng "Chữ trên màn hình" trong storyboard.md với script.vi.md, `research/code/onscreen_demo.py`, `dis_demo.py313.out`, `video/onscreen.json`, `video/tools/onscreen.py` (assert), và chuỗi trong `video/film.js`. Không sửa storyboard/script/video.

| Nhịp | Nhãn trên hình | Verdict | Ghi chú / đề xuất |
|---|---|---|---|
| 1 | "Compiler và Interpreter / khác nhau?" | verified | Chỉ là tiêu đề C13 tách hai dòng; không tuyên bố gì thêm (không so tốc độ, không "cái nào tốt hơn"). Giữ |
| 1, 5 | cờ "Ví dụ minh hoạ" | verified | Có trong VO nhịp 1; hiện cả khối hook và khối ví dụ nhịp 5 (film.js dòng 31, 106). Giữ |
| 1 | 3 dòng code, "không in gì", `SyntaxError: invalid syntax` | verified | `onscreen.json` khớp `onscreen_demo.py`; assert trong onscreen.py (stdout rỗng, rc != 0, dòng cuối stderr) |
| 2, 3 | COMPILER / INTERPRETER, `go build` → machine code, dừng | verified | Khớp C1-C3, không có chữ "toàn bộ" |
| 4 | CPython: source code → compiler → bytecode → virtual machine | verified | C4; không có "interpreted/compiled" |
| 5 | "Trong thử nghiệm của mình, / file chạy trực tiếp" | verified | Đúng điều kiện C5 |
| 5 | `print(1/0)` dòng 2, "dong 1", ZeroDivisionError | verified | Khớp M4 và assert (`rt`) |
| 6 | `dis.dis(code)`, `LOAD_CONST 0 (3)`, `STORE_NAME 0 (x)` | verified | Hai dòng đứng ngay sau `RESUME 0`, khớp nguyên văn `.out` (dòng 4-5); onscreen.py assert. Đã bỏ dòng nguồn `x = 1 + 2` và chú thích "1 + 2 đã thành 3": không gây thiếu sai (listing vẫn đúng, chỉ bớt giải thích) |
| 6 | "Python 3.13, minh hoạ, / đổi giữa các bản" | verified | C7, C8; `.out` dòng đầu "Python 3.13.12" |
| 7 | CPython · PyPy · JIT = dịch trong lúc chạy; "nhiều cách cài đặt" | verified | Đúng như script sau sửa C9; không còn "cách chạy là chuyện của cách cài đặt", không nói JIT của CPython, không so tốc độ |
| 8 | compiler: dịch / interpreter: chạy / CPython: cả hai | verified | C12 |
| cuối | "Giọng đọc tạo bằng TTS (AI)" | verified (ngoài phạm vi sự kiện) | Nhãn quy ước series, không phải khẳng định kỹ thuật |

Rà toàn bộ chuỗi trong film.js: không có so sánh tốc độ, không "Python là interpreted/compiled", không "toàn bộ chương trình".

Lưu ý nhỏ (không chặn): `dis_demo.py313.out` có dòng cuối `'DONG 1 DA CHAY'` khác chuỗi hình; đã biết (xem mục Code), hình dựa vào `onscreen_demo.py` nên đúng.

Kết luận delta: 0 lỗi cần đổi hình. `gates.fact_check` giữ `passed`.
