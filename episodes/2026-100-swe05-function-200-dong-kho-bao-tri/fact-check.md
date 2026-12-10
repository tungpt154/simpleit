# Fact-check — 2026-100-swe05-function-200-dong-kho-bao-tri

- **Script đã kiểm:** `script.vi.md`
- **Agent kiểm:** fact-checker độc lập
- **Ngày:** 2026-12-07
- **Kết quả:** passed

## Khẳng định

| # | Khẳng định | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | Được giao đổi cách trình bày báo cáo, gặp hàm 200 dòng làm nhiều việc. | Nhịp 1 · lời đọc và tiêu đề | ASSUMPTION | D1 | verified trong phạm vi ví dụ giả định | — | Hiện nhãn “Ví dụ giả định” cùng tiêu đề từ đầu. |
| 2 | Trong bản rút gọn, hàm `before` cắt khoảng trắng đầu và cuối mỗi tên, cộng số món rồi ghép dòng báo cáo. | Nhịp 2 · lời đọc, nhãn và mã | FACT | D1 | verified | — | Gắn nhãn bản rút gọn khi vào phần mã. |
| 3 | Chỗ cần tìm để sửa câu chữ trong hàm ban đầu là dòng trả về ghép văn bản. | Nhịp 3 · lời đọc và mã | FACT | D1 | verified | — | Làm nổi dòng `return`. |
| 4 | Số dòng là dấu hiệu để xem lại các công việc bị trộn. | Nhịp 3 · lời đọc | OPINION | — | Đánh dấu bằng “Theo mình” | — | Không suy thành ngưỡng bắt buộc. |
| 5 | Tách phần xử lý thành hàm có tên riêng. Hàm `after` gọi `clean_names`, `count_items` rồi `format_report`, cùng trình tự xử lý với `before`. | Nhịp 4 · lời đọc và mã | FACT | S1, D1 | verified | — | Hiện nguyên hàm, giữ thụt lề. |
| 6 | Việc trình bày nằm ở `format_report`; `count_items` có thể được kiểm riêng với dữ liệu đơn và trả về số nguyên mà không tạo báo cáo. | Nhịp 5 · lời đọc và kết quả | FACT | S2, D1 | verified | — | Kết quả 5 là từ dữ liệu giả định D1. |
| 7 | Hai bản có đầu ra khớp trong ba ca đã thử. Đối chiếu đầu ra là cách kiểm tra hành vi trên ca tương ứng. | Nhịp 6 · lời đọc và kết quả | FACT | S2, D1 | verified | — | Gắn “Cùng dữ liệu thử”; giới hạn kết luận theo các ca đã thử. |
| 8 | Khi sửa hàm dài, cân nhắc tách phần có lý do thay đổi riêng, đặt tên theo công việc rồi chạy lại ca kiểm tra. | Nhịp 7 · lời đọc, chữ chốt | OPINION | S1, S2 | Đánh dấu bằng “Theo mình” | — | Giữ điều kiện áp dụng. |

## Code

Chạy `python3 -B research/code/verify.py` trên Python 3.9.6. Output khớp từng dòng với [output.txt](research/code/output.txt). Chế độ `--json` trả cùng dòng `An, Bình | Tổng: 5` cho hai phiên bản và `count_items(orders) → 5`. Kiểm độc lập thêm 1.885 tổ hợp danh sách có độ dài từ 0 đến 3 trên tập tên và số món giả, cùng 1 ca gọi `count_items` riêng. Vòng lặp `append` ban đầu và list comprehension sau khi tách giữ cùng thứ tự và phép `strip()`; việc tính tổng dùng cùng các số món và không phụ thuộc vào danh sách tên. Việc tách phép ghép chuỗi thành biến trung gian không đổi kết quả trả về theo đầu vào đã mô tả. Số tổ hợp là bằng chứng kiểm nội bộ.

## Hook và tiêu đề

200 dòng là con số của tình huống giả định. Bản đầy đủ minh họa bằng hàm ngắn để nhìn thấy ba trách nhiệm. Lời đọc giới hạn nhận xét về số dòng bằng “Theo mình” và chỉ ra dấu hiệu chính là các công việc đang trộn vào nhau.

## Bảo mật, PII, ẩn danh

Dữ liệu demo gồm tên riêng rời và số lượng giả định. Kịch bản không có cá nhân, tổ chức, hệ thống hay dữ liệu thực có thể nhận diện. Không có lời kể trải nghiệm thực tế hoặc nội dung bảo mật.

## Tổng kết

0 blocker · 0 major · 0 minor.

## Đối chiếu bản dựng

- Hai đoạn trên hình khớp từng dòng và thụt lề với nguyên hàm `before` và `after` trong `demo.py`. Vùng sáng của hàm cũ lần lượt chỉ chuẩn hóa tên, tính số món và trình bày. Nhãn “Bản rút gọn” làm rõ quan hệ với tình huống 200 dòng ở hook.
- Giá trị trong `timeline.json` đối chiếu trực tiếp với `verify.py --json`. Hai thẻ “Trước” và “Sau” đều hiện `An, Bình | Tổng: 5`. Kết quả kiểm riêng là `5` cho `count_items(orders)`, đúng dữ liệu giả của demo. Nhãn “Sau khi tách” chỉ hàm mới và “Khớp trong các ca đã thử” giới hạn đúng phạm vi kết luận.
- Cả 23 cue phụ đề từ timeline khớp lời đọc và outro chuẩn sau khi chuẩn hóa ngắt dòng. Cue đúng thứ tự và không chồng thời gian.

Kết quả đối chiếu bản dựng đạt. Không có thay đổi khẳng định kỹ thuật.

## Delta (assembly-line)

Phạm vi: chữ mới trên hình style assembly-line-diagram (cột N của bảng "Chữ trên màn hình" trong storyboard.md; chuỗi trong `video/scene.js`, `video/film.js`). Script và giọng không đổi. Ngày kiểm: 2026-12-08.

### Chạy lại code
- `onscreen_swe05.py` chạy trên bản sao tạm (`python3 -I`): assert qua, in "8 dòng before, 6 dòng after, An, Bình | Tổng: 5 | count_items(orders) → 5". `onscreen.json` sinh ra giống hệt `video/onscreen.json` (diff rỗng).
- `verify.py` nạp qua `sys.path.insert` (chạy `-I` trực tiếp báo thiếu module `demo`, chỉ do cách nạp): output khớp từng dòng với `output.txt` (Trước = Sau = `An, Bình | Tổng: 5`; `count_items(orders) → 5`; khớp trên danh sách trống, một đơn, nhiều đơn).

### Bảng chữ mới
| ID | Chữ trên hình | Đối chiếu | Verdict |
|---|---|---|---|
| T4 | Nhãn trạm "Làm sạch tên", "Tính số món", "Trình bày" (`TASKS` trong scene.js) | Khớp lời đọc nhịp 2 (làm sạch tên, tính tổng số món, ghép dòng báo cáo). Thứ tự và vùng tô khớp `before`: tên = dòng 1-3, số món = dòng 4, trình bày = dòng 5-7 (assert trong onscreen_swe05.py). | verified |
| T4/T7 | Nhãn trạm đổi sang `clean_names`, `count_items`, `format_report` | Lấy từ `onscreen.json.names`; assert `def <tên>(` có trong demo.py; thứ tự 1-2-3 ứng đúng với ba nhãn việc. | verified |
| T6 | Cờ "Sửa câu chữ ở đâu?" (header khung code nhịp 3) | Câu hỏi của phim, nối VO "tìm đoạn trình bày"; dòng `return` (ghép văn bản) nằm trong vùng trình bày. Không khẳng định mới. | verified |
| T10 | Nhãn "Trước" / "Sau" (cặp nhà máy và thẻ kết quả); "Sau khi tách" | Hiển thị `An, Bình \| Tổng: 5` cho cả hai, khớp verify. "Khớp trong các ca đã thử" giữ giới hạn phạm vi. | verified |
| T2 | "Đổi cách / trình bày", "Ví dụ giả định" (kiện) | Khớp script, có nhãn giả định. | verified |
| T12 | "Giọng đọc tạo bằng TTS (AI)" | Khớp nhãn outro series. | verified |
| Chú giải màu | Vàng đất = tên, xanh mòng két = số món, đỏ son = báo cáo | Chỉ nằm ở comment đầu scene.js và TREATMENT.md, không có chuỗi chú giải hiển thị trên hình. Ánh xạ khớp với zones. | verified |

### Ẩn dụ và phạm vi
- Ẩn dụ nhà máy/phòng chỉ nói về việc đọc, tìm chỗ sửa, kiểm tra riêng; việc tách hàm vẫn giữ hành vi (verify: đầu ra khớp trong các ca đã thử, không khái quát hơn). Không có chữ nào về tốc độ, hiệu năng, bộ nhớ hay ngưỡng "200 dòng là xấu". Con số 200 chỉ xuất hiện trong hook "Hàm 200 dòng, sửa ở đâu?" kèm "Ví dụ giả định" và "Bản rút gọn", như script. "Theo mình" vẫn đánh dấu hai ý kiến (nhịp 3, 7).
- Ví dụ giả định giữ nguyên: dữ liệu demo giả, không PII, không nội dung bảo mật.

### Lỗi
- Major: 0.
- Minor: 0.
- Ghi chú (không phải lỗi): `onscreen_swe05.py` gọi `verify.py` qua `subprocess` không kèm `-I`; vô hại vì cùng thư mục, nhưng ai chạy bằng `python3 -I verify.py` trực tiếp sẽ thấy lỗi import `demo`. Cân nhắc ghi vào README.md của code.

### Kết luận delta
passed: 0 blocker, 0 major, 0 minor. Không sửa status.yaml theo yêu cầu.
