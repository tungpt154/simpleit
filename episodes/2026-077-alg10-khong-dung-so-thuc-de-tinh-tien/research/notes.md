# Research notes — ALG-10 · Vì sao không nên dùng số thực để tính tiền?

Ngày: 2026-12-06. ID → `research/sources.md`. Code → `research/code/` (E1). Mọi số tiền là **ví dụ giả định**.

## Ý chính
Số thực nhị phân (float, IEEE 754 binary64 trong Python) không biểu diễn chính xác đa số số thập phân như 0.1 [S1], nên tính tiền bằng float không đảm bảo chính xác. Hai cách an toàn: (1) số nguyên theo đơn vị nhỏ nhất (minor units, vd cent) [S5 cho độ rộng minor unit], (2) `Decimal` khởi tạo từ **chuỗi** [S2]. Làm tròn là **quyết định nghiệp vụ**, không phải chi tiết kỹ thuật [S2, E1].

## Tóm tắt (mỗi ý gắn nguồn)
1. **Nguyên nhân.** "Most decimal fractions cannot be represented exactly as binary fractions"; 0.1 không biểu diễn chính xác dạng nhị phân [S1]. Python float ~ IEEE 754 binary64 trên gần hết nền tảng [S1]. Chỉ nhắc, chi tiết ở ALG-01.
2. **Hiện tượng.** `0.1+0.1+0.1` → `0.30000000000000004`, `== 0.3` → False [S1, E1]. Cộng 10 lần 0.1 bằng vòng lặp → `0.9999999999999999` [E1]. 1.000.000 lần cộng 0.10 bằng float → `100000.00000133288` thay vì 100000 [E1] (đây là số đo thật của máy, không phải "mọi máy": phụ thuộc thứ tự cộng).
3. **Không phải bug.** "not a bug in Python, and it is not a bug in your code either"; cùng hiện tượng ở ngôn ngữ dùng float phần cứng [S1].
4. **`round()` không cứu được.** `round(0.1,1)*3 == round(0.3,1)` vẫn False [S1]; `round(2.675, 2)` = 2.67 vì giá trị lưu hơi nhỏ hơn 2.675 [S3, E1: `Decimal(2.675)` = 2.67499999...].
5. **Decimal.** Docs: "suitable for accounting applications" [S1]; `0.1+0.1+0.1-0.3` = đúng 0 trong decimal [S2, E1]. **Bẫy lớn:** `Decimal(0.1)` giữ nguyên lỗi của float: `0.1000000000000000055511151231257827021181583404541015625` [S2, E1]; phải `Decimal("0.1")`. Dữ liệu tiền nhận từ chuỗi (nhập liệu, JSON dạng chuỗi) → vào Decimal trực tiếp.
6. **Decimal không tự làm tròn về 2 số.** Phép chia, nhân với phần trăm tăng số chữ số; cần `quantize(Decimal("0.01"))` [S2 FAQ]. Mặc định prec = 28, rounding = ROUND_HALF_EVEN [S2]; `Decimal(1)/Decimal(3)` ra 28 chữ số [E1].
7. **Số nguyên minor units.** Lưu 19.99 thành 1999 cent: cộng/trừ chính xác [E1]; Python int không giới hạn kích thước (quan sát E1; docs chưa trích). Chia vẫn cần quy tắc: chia 10000 cent cho 3 → [3334, 3333, 3333], không mất cent [E1]. Float: `[33.33]*3` tổng 99.99 [E1].
8. **Minor unit khác nhau theo tiền tệ.** ISO 4217 List One (2026-09-17): USD 2, EUR 2, **VND 0, JPY 0**, KWD 3 [S5]. Vậy "nhân 100" không đúng mọi nơi: phải tra số chữ số của tiền tệ. Với VND, ISO ghi 0 chữ số thập phân, nên số nguyên chính là đồng [S5]. Lưu ý: S5 là dữ liệu danh sách, không trích định nghĩa.
9. **Làm tròn là nghiệp vụ.** 7.325 → ROUND_HALF_EVEN 7.32, HALF_UP 7.33, DOWN 7.32, UP 7.33 [S2 liệt kê mode; E1 chạy]. Làm tròn từng dòng vs làm tròn trên tổng có thể lệch 1 cent (giả định 3 x 0.35 phí 8%: 0.09 vs 0.08) [E1]. Chọn mode/thời điểm làm tròn do quy tắc nghiệp vụ/quy định áp dụng, không phải do thư viện; **không nói quy định cụ thể**.

## Sắc thái — scriptwriter KHÔNG đơn giản hoá sai
- **Không nói "float luôn sai"**: tổng giỏ 5 mục (19.99, 5.05, 0.10, 0.20, 0.30) bằng float in ra `25.64`, đúng [E1]; `sum([0.1]*10) == 1.0` là True [S1]. Đúng: "không đảm bảo", và sai số có thể tích luỹ/lộ ra khi so sánh `==`.
- **Không nói "0.30000000000000004 là bug"** [S1].
- **Không nói "dùng Decimal là xong"**: `Decimal(0.1)` sai; chia/nhân cần `quantize`; mode mặc định HALF_EVEN (làm tròn "banker's") có thể không phải thứ nghiệp vụ muốn [S2]. Không dùng cụm "banker's rounding" như khẳng định nguồn (docs tên "ROUND_HALF_EVEN"; cụm kia chưa có nguồn).
- **Không nói "số nguyên cent là luôn đúng"**: đúng với cộng/trừ; nhân phần trăm, chia vẫn cần quy tắc làm tròn [E1]. Và hệ số 100 không phổ quát [S5].
- **Float không dùng được ở đâu?** Giới hạn: chỉ nói "không nên cho giá trị tiền/kế toán cần chính xác"; docs trích "accounting applications" cho Decimal [S1]. Không nói "float cấm tuyệt đối" (vd ước lượng, thống kê vẫn dùng float: ý kiến/suy luận, không nguồn).
- **Ngôn ngữ khác**: Python docs nói hiện tượng chung cho float phần cứng [S1]. Tên kiểu tiền của Java/C#/SQL chưa kiểm chứng; không nói. Nếu cần "ngôn ngữ nào cũng có decimal", **không có nguồn**.
- **ISO 4217 minor unit**: ví dụ 0/2/3 từ S5; còn 13 mục "N.A." và 2 mục có 4 (CLF) — đừng nói "chỉ có 0, 2, 3".
- **Không tư vấn tài chính/pháp lý/kế toán.** Ví dụ tiền giả định, không tên ngân hàng/sản phẩm/sự cố thật.
- Nếu đưa `0.30000000000000004` lên hình: đây là kết quả `repr` ngắn nhất (Python ≥ 3.1) [S1]; giá trị thật lưu là xấp xỉ gần nhất [S1].

## Hiểu lầm phổ biến
- "Chỉ cần round() là đủ" → S1/S3/E1 cho thấy không.
- "Decimal(0.1) cho 0.1 đúng" → sai, E1.
- "Float sai vì Python tệ" → S1: do bản chất nhị phân.
- "Tiền luôn có 2 chữ số thập phân" → S5.
- "Làm tròn có đáp án đúng duy nhất" → E1 bốn mode, bốn kết quả (hai giá trị).

## Gợi ý mở đầu (ví dụ giả định)
Màn hình `0.1 + 0.1 + 0.1` → `0.30000000000000004`, `== 0.3` → `False` (E1, snippet). Hoặc "hoá đơn giả định 1.000.000 dòng x 0.10": float ra `100000.00000133288`, số nguyên cent ra `10000000` (= 100000.00) [E1].

## Không tìm được nguồn
Xem cuối `sources.md`: sự cố tài chính thật, quy định pháp luật làm tròn, định nghĩa ISO "minor unit" (văn bản chuẩn), benchmark Decimal, kiểu tiền ngôn ngữ khác, cụm "banker's rounding".
