# Fact-check — 2026-101-swe06-early-return-giam-long-nhau

- **Script đã kiểm:** `script.vi.md` v1.
- **Người kiểm:** fact-checker độc lập.
- **Ngày:** 2026-12-07.
- **Kết quả:** passed.

## Khẳng định

| # | Khẳng định | Vị trí | Loại | Nguồn | Verdict | Mức độ | Ghi chú |
|---|---|---|---|---|---|---|---|
| 1 | Lớp giả định còn chỗ nhưng đã đóng đăng ký. | Nhịp 1 · lời đọc, chữ mở | ASSUMPTION | D1 | Có nhãn “Ví dụ giả định” | — | Hai trạng thái độc lập. Kết quả công bố ở nhịp 6. |
| 2 | Bản đầu đặt kiểm tra số chỗ trong nhánh đang mở. Để tới `return "OK"`, cả hai điều kiện phải đúng. | Nhịp 2 · lời đọc và mã | FACT | S2, D1 | verified | — | Giữ nguyên thụt lề và thứ tự. |
| 3 | Bản viết lại trả `CLOSED` ngay nếu đã đóng và không đánh giá điều kiện số chỗ. | Nhịp 3 · lời đọc và mã | FACT | S1–S3, D1 | verified | — | `return` kết thúc lần gọi hiện tại trong ví dụ. |
| 4 | Nếu đang mở và hết chỗ thì trả `FULL`. Nếu vượt qua cả hai bước thì trả `OK`. | Nhịp 4 · lời đọc và mã | FACT | S1, S2, D1 | verified | — | `OK` chỉ thể hiện đủ điều kiện theo hàm kiểm tra trạng thái. |
| 5 | Nhánh `return "OK"` nằm ở thân hàm sau khi tách kiểm tra, bớt thụt lề so với bản đầu. | Nhịp 4 · lời đọc và mã | FACT | S3, D1 | verified | — | Hai bản kiểm cùng tiêu chí, giảm mức lồng trong cấu trúc mã. |
| 6 | Với lớp đang mở, hai bản cùng trả `FULL` khi hết chỗ và `OK` khi còn chỗ. | Nhịp 5 · lời đọc và kết quả | FACT | D1 | verified | — | Ưu tiên lấy giá trị và nhãn từ kết quả `verify.py --json`. |
| 7 | Bản sửa giữ kết quả `CLOSED` cho lớp đã đóng dù còn chỗ hoặc đã hết chỗ. | Nhịp 6 · lời đọc và kết quả | FACT | D1 | verified | — | Khi cùng thỏa hai lý do dừng, kiểm đóng trước thì nhánh hết chỗ không chạy. |
| 8 | Trả về sớm phù hợp khi lý do dừng rõ ràng, nên kiểm thử các ca có nhiều lý do cùng lúc. | Nhịp 7 · lời đọc, câu chốt | OPINION | S3, D1 | Có tín hiệu “Theo mình” | — | Giữ phạm vi khuyến nghị của ví dụ. |

## Code

Chạy `python3 -B research/code/verify.py` trên Python 3.9.6 và so kết quả với [output.txt](research/code/output.txt). Bốn ca lên hình lấy từ `--json`, với `CLOSED` là “Đã đóng”, `FULL` là “Hết chỗ” và `OK` là “Có thể đăng ký”. Kiểm độc lập thêm 2.002 ca với cả hai giá trị của `opened` và số chỗ nguyên từ 0 đến 1.000. Hai hàm cho cùng kết quả mong đợi trong các ca này. Dùng một đối tượng không hỗ trợ so sánh như đầu dò nội bộ để xác nhận `opened=False` tránh thực hiện phép so sánh số chỗ ở cả hai bản. Kiểm cấu trúc AST xác nhận nhánh lồng ở bản đầu, hai điều kiện ngang cấp và `return "OK"` cuối thân hàm ở bản sau. Phạm vi ví dụ vẫn là số chỗ nguyên không âm.

## Hook và tiêu đề

Kết quả cho lớp đóng nhưng còn chỗ được giải ở nhịp 6. Cấu trúc bớt lồng nhau hiện trực tiếp trong mã và phần khuyến nghị có dấu hiệu ý kiến. Dùng nhãn “Có thể đăng ký” vì hàm chỉ trả trạng thái. Tránh phụ đề hoặc chữ hình hàm ý đã đặt chỗ, giảm số điều kiện phải qua trên nhánh thành công hoặc luôn tăng hiệu năng.

## Bảo mật, PII và ẩn danh

Tình huống giả định, không có thông tin nhận dạng, dữ liệu nội bộ hoặc nội dung bảo mật.

## Tổng kết

0 blocker · 0 major · 0 minor.

## Fact-check bổ sung bản dựng

- Hai mảng mã trong `video/timeline.json` khớp từng dòng và khoảng thụt lề với AST của `nested` và `guarded` trong `demo.py`. Mã dựng hiển thị trực tiếp các mảng đó. Dấu nhấn của bản đầu đi theo `if opened` → `if seats > 0` → `return "OK"`. Bản sau lần theo `if not opened` → `return "CLOSED"`, rồi minh họa hai kết quả ở các nhánh còn lại.
- Mảng kết quả khớp JSON trả về khi chạy lại `research/code/verify.py --json`. Các ca đang mở hiển thị `FULL` và `OK`. Hai ca đã đóng hiển thị `CLOSED` ở cả hai cột. Nhãn “Ưu tiên lý do đã đóng” và “Kiểm tra đóng trước” đúng thứ tự điều kiện của ví dụ. Nhãn “Có thể đăng ký” giữ phạm vi kiểm trạng thái.
- Từng mốc đổi nhấn nằm trong nhịp tương ứng và có đúng thứ tự. Ghép 21 cue phụ đề theo thứ tự, chuẩn hóa xuống dòng, cho kết quả khớp từng chữ với kịch bản và câu outro. Các cue không chồng thời gian. Outro có lời đầy đủ trên thẻ hình và trong phụ đề rời.
- Nhãn “Ví dụ giả định” có ngay ở cảnh mở đầu. “Early return · trả về sớm” giải thích thuật ngữ trên hình. Khuyến nghị cuối đi cùng lời dẫn “Theo mình”. Không phát hiện khẳng định kỹ thuật mới ngoài phạm vi đã kiểm.

**Kết quả bổ sung:** passed · 0 blocker · 0 major · 0 minor.

- Kiểm bổ sung tiêu đề cảnh 4 “Hết chỗ hay còn chỗ?”. Câu hỏi phù hợp với hai kết quả `FULL` và `OK` khi lớp đang mở. Dữ liệu, thứ tự và lời đọc giữ nguyên. Kết quả: passed.

## Kiểm bổ sung nhịp lợi ích

- Nhịp 7 mới giới hạn nhận định bằng “Trong ví dụ này” và nhãn “Lợi ích trong ví dụ”. Trong `nested`, phép thử số chỗ nằm trong `if opened`. Trong `guarded`, hai điều kiện nằm cùng mức thụt lề, với `return "CLOSED"` và `return "FULL"` ngay dưới điều kiện tương ứng. Dòng cuối của hàm là `return "OK"` và chỉ chạy khi hai điều kiện dừng đều sai. Ba nhãn tóm tắt mô tả đúng cấu trúc cụ thể của demo. [S1](https://docs.python.org/3/reference/simple_stmts.html#the-return-statement) · [S2](https://docs.python.org/3/reference/compound_stmts.html#the-if-statement) · [S3](https://refactoring.com/catalog/replaceNestedConditionalWithGuardClauses.html) · [D1](research/code/demo.py)
- Chạy lại demo thấy đầu ra khớp từng dòng với bằng chứng đã lưu. Kiểm AST xác nhận tầng lồng ở bản đầu, kết quả trực tiếp của từng điều kiện dừng và nhánh hợp lệ nằm đúng dòng cuối. Câu chốt cũ chuyển sang nhịp 8 vẫn giữ “Theo mình” cùng khuyến nghị kiểm thử thứ tự ưu tiên.

**Kết quả bổ sung:** passed · 0 blocker · 0 major · 0 minor.

- Bản dựng nhịp lợi ích giữ tiêu đề “Lợi ích trong ví dụ”. Thẻ “Ít lồng nhau” nhấn hai dòng điều kiện cùng mức lề. Thẻ “Điều kiện đi cùng kết quả” nhấn cặp `if not opened` và `return "CLOSED"` làm minh họa, còn cặp hết chỗ vẫn hiện ngay dưới. Thẻ “Nhánh hợp lệ nằm cuối hàm” nhấn đúng dòng cuối `return "OK"`. Mã hiện khớp AST, ba thẻ đổi theo đúng thứ tự, và văn bản phụ đề khớp kịch bản mới cùng outro. Kiểm hình và chữ bổ sung: passed.

## Kiểm bổ sung phần mở rộng, nhịp 7–12

| Nhịp | Kết quả kiểm |
|---|---|
| 7 | Hai điều kiện đứng ngang cấp, mỗi điều kiện dừng có ngay lệnh trả kết quả và dòng cuối xử lý ca hợp lệ. Nhận xét “dễ đọc hơn” nêu cảm nhận về cấu trúc của ví dụ vừa xem. [S2, S3, D1] |
| 8 | Bớt tầng lồng có thể giúp đọc luồng, bảo trì và mở rộng khi các lý do dừng nằm cùng chỗ. Lời dẫn “theo mình” giới hạn khuyến nghị, kèm nhắc kiểm thứ tự ưu tiên. Cả hai bản vẫn có hai điều kiện. Chữ “độ phức tạp khi đọc luồng” nói về công sức lần theo mã. [S3, D1] |
| 9 | Khi `opened=False`, hàm trả `CLOSED` trước phép kiểm tra số chỗ. Đầu dò tự báo lỗi nếu phép so sánh chạy đã xác nhận nhánh này bỏ qua phép kiểm tra đó. [S1, D1] |
| 10 | Đầu vào sai, thiếu quyền hoặc trạng thái chưa phù hợp là các ví dụ có thể xử lý bằng điều kiện dừng rõ ràng nếu giao ước của hàm cho phép. Câu “Theo mình” giữ tính khuyến nghị. Demo chỉ minh họa trạng thái đăng ký. [S3, D1] |
| 11 | Trường hợp biên có kết quả riêng và hàm có nhiều lý do buộc dừng là những tình huống có thể dùng mẫu này. Lớp vừa đóng vừa hết chỗ minh họa vì sao kiểm thử điều kiện đồng thời giúp giữ thứ tự ưu tiên. [S3, D1] |
| 12 | Nhận xét nhiều điểm trả về rải rác có thể khó theo dõi là một lưu ý. Việc thoát hàm cần giữ nghĩa vụ giải phóng tài nguyên. `finally` thích hợp sẽ chạy khi `return` rời khối `try`. `with` gọi thao tác thoát của context manager đã vào thành công. Ví dụ kiểm độc lập xác nhận `__exit__` chạy sau `return` trong khối `with`. [S1, S4] |

Chạy lại demo, đối chiếu chính xác với đầu ra đã lưu. Kiểm thêm 40 tổ hợp đầu vào hợp lệ và xác nhận hai bản giữ kết quả. Phần bổ sung bao gồm giảm lồng, dễ đọc, đơn giản hóa khi lần theo luồng, bảo trì và mở rộng, bỏ qua phần xử lý dư, các nhóm tình huống sử dụng, lưu ý nhiều điểm thoát và giải phóng tài nguyên. Khi dựng, giữ cụm “khi đọc luồng” để tránh hàm ý số nhánh hoặc độ phức tạp thuật toán giảm.

**Kết quả:** passed · 0 blocker · 0 major · 0 minor.

- Kiểm hình mở rộng, cảnh 7–12: dòng nhấn trong `guarded` mô tả đúng hai điều kiện ngang cấp, cặp điều kiện và kết quả, dòng cuối `return "OK"`, và đường thoát `CLOSED` bỏ qua phép so sánh số chỗ. Các thẻ chỉ rõ độ phức tạp khi đọc luồng, bảo trì, thứ tự, nhóm tình huống nên dùng, điểm trả về rải rác, dọn tài nguyên và gợi ý `with` hoặc `try/finally`. Storyboard thống nhất với bản dựng. Kiểm 13 cảnh và 38 cue cho thấy phụ đề khớp kịch bản cùng outro, thứ tự đổi nhấn đúng, mã và dữ liệu đầu ra khớp bản chạy. Kết quả: passed.

## Delta (circuit-board)

Phạm vi: chữ mới ở cột N của `storyboard.md`, chuỗi trong `video/src/*.js`, `timeline.json`, frame `video/out/fin/`. Script và lời đọc không đổi.

| Chữ mới | Đối chiếu | Verdict |
|---|---|---|
| `IN` (chân vào, trang nested và guard) | Là đầu vào `opened, seats` của hàm. Không khẳng định thêm. | Đúng |
| `OPENED` (cổng, trang nested, `world.js:96`) | Khớp `if opened:` trong `nested`. Lối thoát trái về `CLOSED` là nhánh `return "CLOSED"` ở cuối hàm, đúng. | Đúng |
| `SEATS` (cổng, nested `:98` và guard `:114`) | Là tên biến `seats`. Ở nested ứng với `seats > 0`, lối `FULL` là nhánh sai. Ở guarded ứng với `seats <= 0`, lối `FULL` là nhánh đúng. Nhãn là tên biến nên không sai. | Đúng |
| `NOT OPENED` (cổng, guard, `:112`) | Khớp `if not opened:` với lối thoát `CLOSED`. | Đúng |
| `OK`, `FULL`, `CLOSED` (nhãn chân) | Trùng đúng chuỗi trả về trong `demo.py`. Khớp `results` trong `timeline.json` và đầu ra `verify.py`. | Đúng |
| `RETURN` (cổng, trang inputs và edge, `:155`) | Khớp từ khoá `return` của Python. Hai trang này chỉ là danh sách "khi nào dùng" và "ca cần dừng". Không thêm số liệu hay nhận định. | Đúng |
| `?` (chip, hook) | Là ký hiệu "hàm trả gì?". Hai đầu vào "Còn chỗ" và "Đã đóng đăng ký" dồn về chip, đúng với đề bài hook. Frame `f_3.4` xác nhận. | Đúng |
| Chip `Kết quả nào?` và các nhãn bảng (`Trước`, `Sau`, nhãn `label` từ `verify.py`) | Khớp kịch bản. Bốn nhãn kết quả lấy từ `verify.py --json`. | Đúng |

Kiểm bằng cách chạy lại:
- `demo.py` và `verify.py` (`python3 -I`, bản sao tạm, nạp qua `sys.path` vì `-I` bỏ thư mục script): đầu ra trùng từng dòng với `research/code/output.txt`. Sáu ca đều có `before == after`. Với `--json`, bốn ca đầu khớp `timeline.json`.
- `onscreen_circuit.py` (bản sao tạm): `onscreen ok: ['CLOSED', 'FULL', 'OK', 'CLOSED']`. Mã trên màn hình khớp AST của `nested` và `guarded` (mỗi hàm 6 dòng).

Kiểm ẩn dụ mạch:
- "Cổng chặn" ở đầu đường chính và "bậc thang" ở nested diễn tả đúng cấu trúc lồng và ngang cấp. Treatment đã bỏ phương án có số liệu ("số bậc", thời gian), nên không có hàm ý hiệu năng. Storyboard cũng ghi rõ điều này.
- Việc dừng sau cổng đầu và phần phía sau tối dần ở cảnh bỏ qua đúng với `return` sớm. Hành vi hai bản không đổi, khớp `verify.py`.
- Cờ "Ví dụ giả định" giữ nguyên ở hook (`main.js:296`) và nhãn "Giọng đọc tạo bằng TTS (AI)" ở outro (`:381`).
- Các chuỗi khác trong `main.js` (ví dụ `Khi nào nên dùng?`, `Những ca cần dừng`, `Python · with / try…finally`) có sẵn ở bản v1 đã passed. Lời đọc không khẳng định gì ngoài script.

Lỗi:
- Blocker: 0
- Major: 0
- Minor: 1. `main.js` ghi "lối thoát", còn script và storyboard ghi "đường thoát". Chỉ là khác từ, ý không đổi. Đề xuất đồng bộ nếu có dịp dựng lại. Không chặn.

**Kết quả delta: passed · 0 blocker · 0 major · 1 minor.**
