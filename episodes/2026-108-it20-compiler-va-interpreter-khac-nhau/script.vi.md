# Script (vi) — Compiler và Interpreter khác nhau?

- **ID:** 2026-108-it20-compiler-va-interpreter-khac-nhau
- **Phiên bản:** v1.0 (2026-12-08, bản đầu)
- **Số từ (VO):** khoảng 210 từ viết (tách bằng dấu cách, chưa gồm outro cố định). Có 4 con số (3, 3, 0, 3.13) và nhiều thuật ngữ tiếng Anh. **Ước lượng:** 72–82 s lời đọc; bắt buộc đo lại bằng TTS (`render.py --verify 3`). Nếu quá 82 s, cắt theo thứ tự: nhịp 6, vế JIT ở nhịp 7, nửa sau nhịp 5.
- **Ý chính:** Compiler dịch source code sang dạng khác rồi mới chạy; interpreter thực thi source code ngay; CPython kết hợp cả hai (compiler ra bytecode, virtual machine thực thi).
- **Style (Lemo, gợi ý từ brief):** sketchnote; motion-producer được đổi nếu STYLE.md không hợp, phải ghi lý do.

## Phương án hook
1. "Ví dụ minh hoạ: một file Python 3 dòng. Hai dòng đầu in chữ, dòng 3 sai cú pháp. Chạy lên, không dòng nào được in ra. Vì sao?" (tình huống cụ thể; được chứng minh bởi nhịp 5 và `onscreen_demo.py`)
2. "Dòng 1 và dòng 2 đều đúng, vậy mà chạy file này, chúng không in gì. Chỉ vì dòng 3 sai cú pháp. Ví dụ minh hoạ trên Python." (cùng bằng chứng, mở bằng nghịch lý)

**Chọn:** #1. Lý do: nêu đủ tình huống ngay 3 giây đầu (3 dòng, dòng 3 sai, không in gì), có chữ "ví dụ minh hoạ" trong lời và trên hình, không hứa gì ngoài kết quả đã chạy thật (Python 3.9.6 và 3.13.12, file chạy trực tiếp).

## Kịch bản

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–9s | Ví dụ minh hoạ: một file Python 3 dòng. Hai dòng đầu in chữ, dòng 3 sai cú pháp. Chạy lên, không dòng nào được in ra. Vì sao? | `print('dong 1')` / `print('dong 2')` / `while True print('x')` / kết quả: không in gì · SyntaxError / "Ví dụ minh hoạ" | Frame đầu hiện trọn khung file 3 dòng (cả hai mép), dòng 3 tô đỏ, bên dưới ô kết quả trống kèm `SyntaxError: invalid syntax` | ASSUMPTION (ví dụ do mình viết) · FACT [S12] (kết quả chạy `onscreen_demo.py`) · FACT [S6] (dòng 3 là ví dụ lỗi trong tutorial) |
| 2 | 9–20s | Câu trả lời nằm ở hai khái niệm. Compiler dịch source code sang một dạng khác, thường cấp thấp hơn, và không chạy nó. Ví dụ go build dịch code Go ra machine code rồi dừng. | COMPILER / source code → dạng khác (thường cấp thấp hơn) · không chạy / `go build` → machine code, dừng | Cột trái của bản ghi tay: hộp "source" → mũi tên → hộp "dạng khác", dấu "dừng" | FACT [S10] |
| 3 | 20–25s | Interpreter thì nhận source code và thực thi ngay. | INTERPRETER / source code → thực thi ngay | Cột phải: hộp "source" → mũi tên → "chạy" | FACT [S10] |
| 4 | 25–35s | Thực tế hay kết hợp cả hai. CPython có một compiler dịch source code ra bytecode, rồi một virtual machine chạy bytecode đó. | CPython: source code → compiler → bytecode → virtual machine | Giữa hai cột: chuỗi 4 hộp nối mũi tên, "compiler" và "virtual machine" được tô nổi | FACT [S1, S10] |
| 5 | 35–49s | Quay lại ví dụ. Trong thử nghiệm của mình, lỗi cú pháp bị báo trước khi chạy dòng nào. Còn lỗi lúc chạy, như chia cho 0 ở dòng 2, thì dòng 1 vẫn in rồi mới lỗi. Khớp với việc CPython dịch ra bytecode trước khi máy ảo chạy. | Lỗi cú pháp: không dòng nào chạy / Lỗi lúc chạy (`print(1/0)` ở dòng 2): dòng 1 vẫn in, rồi lỗi / "Trong thử nghiệm của mình, file chạy trực tiếp" | Hai ô so sánh cạnh nhau, ô trái trống, ô phải có chữ "dong 1" rồi `ZeroDivisionError` | FACT [S12] (code chạy thật 3.9.6 và 3.13.12) · EXPERIENCE (thử nghiệm của mình, không phải khẳng định của docs) |
| 6 | 49–58s | Muốn xem bytecode, dùng module dis. Đây là minh hoạ trên Python 3.13, vì bytecode đổi giữa các bản Python. | `dis.dis(code)` / `LOAD_CONST 0 (3)` / `STORE_NAME 0 (x)` / "minh hoạ · Python 3.13 · đổi giữa các bản" | Cửa sổ terminal hiện đúng hai dòng của `x = 1 + 2` (ngay sau `RESUME 0`) lấy từ `dis_demo.py313.out`, kèm nhãn bản Python. Tuỳ chọn: chú thích "1 + 2 đã thành 3" nếu đủ thời lượng | FACT [S2, S12] |
| 7 | 58–70s | Cùng một ngôn ngữ có thể có nhiều cách cài đặt, như CPython hay PyPy. PyPy còn có JIT, tức compiler dịch ngay trong lúc chương trình chạy. | Một ngôn ngữ, nhiều cách cài đặt: CPython · PyPy / JIT = dịch trong lúc chạy | Một ô "Python" toả ra hai nhánh CPython và PyPy; nhánh PyPy có nhãn "JIT" | FACT [S3, S10, S7] |
| 8 | 70–76s | Nhớ nhé: compiler dịch, interpreter chạy, CPython có cả hai. | compiler: dịch / interpreter: chạy / CPython: cả hai | Ba nhãn lần lượt sáng trên bản ghi tay. Sau đó outro cố định tự nối | FACT [S10] |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` · `[UNVERIFIED]`

Ghi chú hình thức: không có `OPINION`. Thời điểm là ước lượng, cần đo lại sau TTS. Không có `[UNVERIFIED]`. Không nhắc: so sánh tốc độ, "Python là interpreted/compiled", REPL, import muộn, `.pyc`, JIT của CPython (bỏ để đủ thời lượng; nếu thêm thì chỉ "3.13 thử nghiệm, mặc định tắt" [S7, S8]).

## Code trên màn hình
- Nhịp 1: file 3 dòng minh hoạ, lấy đúng từ `research/code/onscreen_demo.py` (chuỗi khớp hình; 3.9.6 và 3.13.12 cho cùng kết quả: `stdout` rỗng, `SyntaxError: invalid syntax`). Trên hình dùng nội dung ví dụ rút gọn (`print('dong 1')`...) phải khớp file chạy thật; nếu đổi chuỗi in, phải chạy lại và kiểm assert.
- Nhịp 6 (ghi chú producer): hai dòng của `x = 1 + 2` (sau `RESUME 0`) lấy nguyên văn từ `dis_demo.py313.out` (Python 3.13.12): `LOAD_CONST 0 (3)`, `STORE_NAME 0 (x)`. Ghi "Python 3.13, minh hoạ". Không gõ tay.

## Takeaway (1 câu)
Compiler dịch source code sang dạng khác, interpreter thực thi ngay, và CPython kết hợp cả hai.

## Khẳng định cần fact-check

| ID | Khẳng định (trong VO/hình) | Nguồn | Mức chắc chắn |
|---|---|---|---|
| C1 | Compiler dịch source code sang dạng khác (thường cấp thấp hơn), không thực thi nó (không dùng chữ "toàn bộ") | S10 | verified (nguồn qua fetch tóm tắt) |
| C2 | `go build` dịch code Go ra machine code rồi dừng | S10 | verified (nguồn qua fetch tóm tắt) |
| C3 | Interpreter nhận source code và thực thi ngay | S10 | verified (diễn đạt lại) |
| C4 | CPython có compiler dịch source ra bytecode, rồi virtual machine chạy bytecode | S1, S10 | verified |
| C5 | Trong thử nghiệm: file có lỗi cú pháp ở dòng 3 thì không dòng nào in; báo `SyntaxError: invalid syntax` | S12 (3.9.6, 3.13.12), S6 | verified bằng code (chỉ file chạy trực tiếp; docs không nói thẳng) |
| C6 | Lỗi lúc chạy (`1/0` ở dòng 2): dòng 1 vẫn in rồi mới lỗi | S12 | verified bằng code |
| C7 | Module `dis` hiện bytecode; bytecode là chi tiết cài đặt, đổi giữa các bản Python | S2, S1, S12 | verified |
| C8 | Listing `LOAD_CONST 0 (3)` / `STORE_NAME 0 (x)` cho `x = 1 + 2` trên Python 3.13.12 | S12 (`dis_demo.py313.out`) | verified bằng code |
| C9 | Một ngôn ngữ có nhiều cách cài đặt (CPython, PyPy...) | S3 | verified (đã bỏ vế "cách chạy là chuyện của cách cài đặt" theo fact-check) |
| C10 | PyPy có JIT; JIT = compiler dịch ngay trong lúc chương trình chạy (mức khái niệm) | S3, S10, S7 | verified ở mức khái niệm (S10 mô tả qua nạp/native code, cần fact-checker xét cách diễn đạt "trong lúc chạy") |

## Cần fact-check chú ý
- **C9 / nhịp 7:** "cách chạy là chuyện của cách cài đặt" không có nguồn A/B nói thẳng; chỉ giữ ở mức nhẹ. Nếu fact-checker thấy quá tay, đổi thành "một ngôn ngữ có thể có nhiều cách cài đặt" và bỏ vế sau.
- **C10 / nhịp 7:** định nghĩa JIT "dịch trong lúc chạy" lấy từ S10/S7 qua tóm tắt; xác nhận câu chữ trước khi giữ. Không so sánh tốc độ, không nói JIT CPython.
- **C5 / nhịp 5:** chỉ đúng cho file chạy trực tiếp trong thử nghiệm của mình; VO và hình đã ghi "trong thử nghiệm của mình, file chạy trực tiếp". Không nói "vì compile cả file trước" như sự thật của docs, không nói REPL/import.
- **C1 / nhịp 2:** kiểm VO không có chữ "toàn bộ chương trình". S10 qua fetch tóm tắt, cần mở lại trang gốc.
- **C4 / nhịp 4:** không nói "Python là interpreted" hay "Python không compile / là compiled"; chỉ nói CPython có cả compiler lẫn virtual machine.
- **Nhịp 6:** listing đổi giữa bản Python; hình phải ghi "Python 3.13, minh hoạ". Output lấy từ file `.out`, không gõ tay.
- **Nhịp 1:** ví dụ do mình viết, "ví dụ minh hoạ" phải có cả trong lời và trên hình.

## Danh sách thuật ngữ tiếng Anh cho `pronunciation.tsv`
Giữ nguyên chữ Latin trong VO và phụ đề; thử biến thể bằng `en_check.py` nếu ASR không ổn.

| Thuật ngữ | Đề xuất ghi ban đầu (tts) | Ghi chú |
|---|---|---|
| compiler | compiler | |
| interpreter | interpreter | |
| source code | source code | |
| Python | Python | |
| CPython | C Python | thử biến thể |
| PyPy | pie pie | thử biến thể ("PyPy" nguyên chữ dễ sai) |
| bytecode | bytecode | thử "byte code" |
| virtual machine | virtual machine | |
| machine code | machine code | |
| go build | go build | |
| Go | Go | |
| dis | dis | thử "dis" / "D I S" |
| JIT | J I T | tách chữ cái; thử "jit" |

Số trong VO: `3` (nhịp 1, hai lần "3 dòng"/"dòng 3"), `0` (nhịp 5), `2`, `1` (nhịp 5, "dòng 2", "dòng 1"), `3.13` (nhịp 6). `pronunciation.tsv` chuyển thành chữ ("ba", "không", "hai", "một", "ba phẩy mười ba"). Đoạn chữ thường như `1/0` đọc là "chia cho 0" trong VO, không đọc ký hiệu.
