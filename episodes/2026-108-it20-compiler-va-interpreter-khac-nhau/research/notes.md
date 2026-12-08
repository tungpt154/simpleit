# Notes — IT-20 Compiler và Interpreter khác nhau?

## Ví dụ mở đầu (thực, chạy được)
Một file Python 3 dòng: dòng 1 và 2 là `print` hợp lệ, dòng 3 thiếu dấu hai chấm (`while True print('x')`, đúng ví dụ lỗi trong tutorial [S6]). Chạy: không dòng nào in ra, báo `SyntaxError: invalid syntax` [S12 `dis_demo.py`, 3.9.6 và 3.13.12]. Ngược lại file có lỗi lúc chạy (`1/0` ở dòng 2) thì dòng 1 vẫn in rồi mới lỗi [S12]. Là ví dụ do mình viết, ghi "ví dụ minh hoạ" trên hình. Không có case study/postmortem công khai (không cần).

## Khẳng định
1. Compiler = dịch nguồn sang dạng khác (thường cấp thấp hơn), không thực thi: [S10] "translates source code to some other form but doesn't execute it". Ví dụ Go: `go build` ra mã máy rồi dừng [S10]. Chữ "toàn bộ chương trình" không có trong nguồn -> CÓ THỂ nói "dịch sang dạng khác rồi mới chạy", không nên nhấn "toàn bộ". Trạng thái: confirmed (bản đã hạ nhẹ), brief nói "mã máy hoặc bytecode": bytecode có nguồn [S1][S9].
2. Interpreter = "takes in source code and executes it immediately" [S10]. Câu brief "không tạo trước toàn bộ mã máy" là hệ quả đúng nhưng không có câu nguồn nguyên văn; nói theo S10. Confirmed (diễn đạt lại).
3. Compiled/interpreted là chuyện implementation, không phải ngôn ngữ: PARTIAL. Nguồn gián tiếp [S3][S9][S10], không có câu tuyên bố thẳng. Cho phép nói: "cùng một ngôn ngữ có thể có nhiều cách cài đặt: CPython, PyPy, Jython, IronPython" [S3][S1]; "JVM không bắt buộc là interpreter" [S9]. Không nói "ngôn ngữ X không phải compiled language" tuyệt đối.
4. CPython: mã nguồn -> bytecode -> máy ảo: confirmed [S1]. `.pyc` là cache bytecode, giúp tải nhanh hơn, KHÔNG chạy nhanh hơn [S4]; ghi vào `__pycache__` khi import module [S4][S12]. Tôi chạy file trực tiếp thì không thấy .pyc cho file chính (kiểm trong S12: assert, nhưng chỉ khẳng định cho test này, không có nguồn docs -> đừng nói ra). dis chạy thật [S12]: `x = 1 + 2` ra `LOAD_CONST 3` (hằng số được tính sẵn khi biên dịch, 1+2 đã thành 3), `STORE_NAME`, `LOAD_NAME print`, ... `CALL_FUNCTION` (3.9) / `CALL` (3.13). Bytecode khác nhau giữa 3.9 và 3.13 (3.13 có `RESUME`, `PUSH_NULL`, `BINARY_OP`) -> khớp S2 "implementation detail". Nếu hiện listing phải ghi rõ bản Python và nói đây là minh hoạ.
5. Kết hợp bytecode + VM + JIT: confirmed ở mức khái niệm. Java: class file chứa bytecode, JVM chạy [S9]; PyPy có JIT [S3]; CPython 3.13 có JIT thử nghiệm, mặc định tắt, cần build riêng [S7][S8]. Định nghĩa JIT: S10 (biên dịch sang mã native khi chạy); không đi sâu.
6. Lỗi cú pháp báo trước khi chạy dòng nào (Python, file chạy trực tiếp): verified bằng code [S12] ở 3.9.6 và 3.13.12; docs [S5] nói chuỗi `exec` được parse rồi mới chạy "unless a syntax error occurs"; [S6] mô tả parser báo lỗi. Không có câu docs nói thẳng "compile cả file trước khi chạy" cho script chính -> dựa vào code chạy thật, nói "thường/trong thử nghiệm của mình".

## Sắc thái
- Python docs tự viết "Python is an interpreted language, as opposed to a compiled one, though the distinction can be blurry because of the bytecode compiler" [S1]. Nên video nói "CPython vừa có compiler (ra bytecode) vừa có interpreter/VM" [S10], đừng khẳng định "Python không compile" hay "Python là compiled".
- Lỗi cú pháp trước, lỗi lúc chạy sau: chỉ kiểm cho file chạy trực tiếp. Chế độ tương tác (REPL) chạy từng câu lệnh: không kiểm, đừng nói. Module import muộn: lỗi cú pháp của nó chỉ xuất hiện lúc import (suy luận, chưa chạy thử) -> không nói.
- Vị trí báo lỗi không phải lúc nào cũng là chỗ cần sửa [S6].
- Bytecode không portable giữa phiên bản/VM [S1][S2]; magic number .pyc khác nhau 3.9 vs 3.13 [S12].

## Hiểu lầm phổ biến
- "Python là interpreted language, không có compile": sai về cơ chế CPython (có bước biên dịch ra bytecode [S1]); nhưng docs chính thức vẫn dùng chữ "interpreted" -> tránh tuyệt đối cả hai chiều.
- "`.pyc` làm chương trình chạy nhanh hơn": sai, chỉ tải nhanh hơn [S4].
- "Compiled luôn nhanh hơn": KHÔNG nguồn, không nói (S1 có câu "generally run more slowly" cho interpreted, BỎ vì là so sánh chung chung).
- "Compile = ra mã máy": sai, đích có thể là bytecode [S1][S9] hoặc dạng khác [S10].

## Gợi ý ví dụ cho video
Cạnh nhau: (trái) Go `go build` -> file chạy [S10]; (phải) CPython: .py -> bytecode -> VM [S1]; ở giữa: Java/PyPy kết hợp [S9][S3]. Hook: "File Python 3 dòng, dòng 3 sai cú pháp, hai dòng đầu không in gì" (verified). Có thể hiện `dis` rút gọn 3-4 dòng với nhãn "Python 3.13, minh hoạ".

## Được nói / Không được nói
CÓ THỂ: định nghĩa S10 (diễn đạt lại); CPython = compile ra bytecode + VM thực thi; cùng ngôn ngữ nhiều implementation; JIT thử nghiệm ở CPython 3.13 mặc định tắt; bytecode đổi theo phiên bản; thử nghiệm file có lỗi cú pháp không chạy dòng nào.
KHÔNG: so sánh tốc độ/"nhanh hơn/chậm hơn" (kể cả JIT); "Python là interpreted language" tuyệt đối; "Java là compiled language" tuyệt đối; "compile toàn bộ" như định nghĩa chuẩn; JIT của Python 3.14+; chi tiết HotSpot/V8; số lượng opcode/kích thước .pyc; REPL; ".pyc không tạo cho file chạy trực tiếp".

## Không tìm được nguồn
Xem cuối sources.md.
