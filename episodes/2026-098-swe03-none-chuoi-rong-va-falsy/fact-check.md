# Fact-check — 2026-098-swe03-none-chuoi-rong-va-falsy

- **Script đã kiểm:** `script.vi.md`, đủ 7 nhịp.
- **Ngày:** 2026-12-07.
- **Kết quả:** passed.

## Khẳng định

| # | Khẳng định | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | Xóa lời chào rồi lưu, mặc định “Xin chào” lại hiện. | 1 · VO, hình mở đầu | ASSUMPTION về giao diện, FACT về kết quả demo | D1 | verified | — | Giữ nhãn ví dụ giả định. |
| 2 | Trong ví dụ, `None` là chưa đặt, nên dùng mặc định. Chuỗi rỗng là đã chọn để trống. | 2 · VO, hai trạng thái cấu hình | ASSUMPTION về quy ước của demo | D1 | verified | — | Giữ phạm vi “trong ví dụ này”. |
| 3 | Khi giá trị được kiểm tra có giá trị sai, `not title` là `True`; hàm cũ trả về mặc định. | 3 · VO, hàm `old_title` | FACT | S1, S2, D1 | verified | — | — |
| 4 | Hàm cũ thay chuỗi rỗng bằng “Xin chào”. | 3 · VO, kết quả | FACT | D1 | verified | — | — |
| 5 | `bool(None)`, `bool('')` và `bool(0)` đều cho `False`. Có thể gọi những giá trị này là falsy khi nói về phép thử đúng/sai. | 4 · VO, ba phép thử | FACT | S1, D1 | verified | — | Giữ `0` trong bảng phép thử, tách khỏi cài đặt lời chào. |
| 6 | `title is None` kiểm tra đồng nhất với đối tượng `None`. Trong hàm mới, chỉ điều kiện này dẫn đến việc trả mặc định. | 5 · VO, hàm `new_title` | FACT | S3, S4, D1 | verified | — | — |
| 7 | Hàm mới trả lại các chuỗi nguyên vẹn, gồm chuỗi rỗng. | 5 · VO, hàm `new_title` | FACT | D1 | verified | — | — |
| 8 | Bản sửa vẫn hiển thị “Xin chào” nếu chưa đặt lời chào và giữ trạng thái để trống khi người dùng chọn như vậy. | 6 · VO, kết quả | FACT trong ví dụ | D1 | verified | — | — |
| 9 | Khi giá trị rỗng hợp lệ, kiểm tra theo điều kiện thiếu dữ liệu đã quy ước. Trong ví dụ này dùng `is None`. | 7 · VO, câu chốt | FACT về demo, khuyến nghị có điều kiện | S4, D1 | verified | — | — |

Nguồn đối chiếu: [S1 · Truth Value Testing](https://docs.python.org/3/library/stdtypes.html#truth-value-testing), [S2 · Boolean Operations](https://docs.python.org/3/library/stdtypes.html#boolean-operations-and-or-not), [S3 · Identity comparisons](https://docs.python.org/3/reference/expressions.html#is-not), [S4 · PEP 8](https://peps.python.org/pep-0008/#programming-recommendations), [D1 · Kết quả chạy](research/code/output.txt).

## Code

Đã chạy `PYTHONDONTWRITEBYTECODE=1 python3 research/code/verify.py` bằng Python 3.9.6. Kiểm tra `diff -u` xác nhận đầu ra khớp với `research/code/output.txt`. Đầu ra `--json` khớp các giá trị dự kiến cho bản dựng.

- `None` trả “Xin chào” ở cả hai phiên bản.
- Chuỗi rỗng trả “Xin chào” ở hàm cũ và `''` ở hàm mới.
- Chuỗi “Chào bạn” trả nguyên vẹn ở cả hai phiên bản.
- Ba phép thử đúng/sai chạy riêng và đều cho `False`.
- Khi dựng, lấy nguyên hai hàm từ demo và hiện khai báo `DEFAULT = "Xin chào"` hoặc nêu rõ tham chiếu đến hằng số của demo.

## Hook và tiêu đề

Hook được chứng minh bằng kết quả của hàm cũ với chuỗi rỗng, rồi được giải quyết khi người xem thấy bản sửa giữ lựa chọn để trống. Tiêu đề khớp phạm vi. Ví dụ phân biệt phép thử đúng/sai với ý nghĩa của giá trị trong cài đặt.

## Bảo mật, PII, ẩn danh

Dữ liệu lời chào là giả định và không chứa thông tin nhạy cảm, PII hay dữ liệu tổ chức.

## Tổng kết

Blocker 0 · Major 0 · Minor 0.

## Kiểm bổ sung bản dựng

- Đối chiếu `video/film.js`, `video/timeline.json` và `storyboard.md` với kịch bản. Cảnh đầu giữ nhãn “Ví dụ giả định”. Câu chốt giữ nhãn “Trong ví dụ này” cạnh `is None`.
- Dữ liệu của hai thẻ mã khớp nguyên văn từng dòng và thụt lề với hai hàm trong AST của `demo.py`. Cả hai thẻ đều hiện `DEFAULT = "Xin chào"`.
- Chạy lại `verify.py --json` và so toàn bộ đối tượng với `fixtures` trong timeline. Tất cả giá trị khớp. Cảnh `bool()` là nơi duy nhất dùng `fixtures.truth` và hiển thị `0` như một giá trị trong phép thử. Trên bảng cài đặt, `None` đi với mặc định và chuỗi rỗng đi với lựa chọn để trống sau khi chạy lại.
- Đối chiếu đủ 21 cue theo từng cảnh. Sau khi bỏ xuống dòng trình bày, phụ đề khớp lời đọc đã duyệt và câu outro cố định. Các cue nằm trong phần thời gian tương ứng. Lời outro nằm trong phụ đề rời và đã hiện sẵn trên thẻ kết.
- Không có khẳng định kỹ thuật mới cần bổ sung nguồn. Kết quả kiểm bổ sung **passed**.

## Kiểm lại lời đọc nhịp 4–5

- Nhịp 4 gọi chung “cả ba giá trị trên bảng” thay cho đọc từng tên. Các phép thử `bool(None)`, `bool('')`, `bool(0)` và nhãn `falsy` vẫn trên hình. Cả ba phép thử cho `False`, còn từng đầu vào có kiểu và ý nghĩa khác nhau. [S1 · Truth Value Testing](https://docs.python.org/3/library/stdtypes.html#truth-value-testing), [D1 · Kết quả chạy](research/code/output.txt).
- Nhịp 5 nói “chỉ kiểm tra trường hợp chưa đặt”. Nhịp 2 đã nêu quy ước “chưa đặt” tương ứng với `None` trong ví dụ. Cảnh vẫn hiện điều kiện `title is None`. Lời đọc về giá trị mặc định và các chuỗi được trả nguyên vẹn tiếp tục khớp hàm mới. [S3 · Identity comparisons](https://docs.python.org/3/reference/expressions.html#is-not), [S4 · PEP 8](https://peps.python.org/pep-0008/#programming-recommendations), [D1 · Kết quả chạy](research/code/output.txt).
- Đã chạy lại demo bằng Python 3.9.6. Đầu ra khớp bản đã ghi. Hai nhịp sửa lời đọc **passed**. Phụ đề cần xuất lại theo lời đọc đã sửa.
