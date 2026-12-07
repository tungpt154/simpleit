# Storyboard · SWE-06 (v2, circuit-board)

Lemo Opuscar **Circuit Board**, 1080×1920, **30 fps**, tâm bố cục x=540. Dựng lại hình ngày 2026-12-08; bản dark-keynote cũ ở `video-dark-keynote-v1/`, `exports-dark-keynote-v1/`. Lời đọc, script, outro, nhãn TTS và cờ "Ví dụ giả định" giữ nguyên. Không hiện mã tập. Mã Python ở khung riêng (JetBrains Mono 38 px) dưới sơ đồ mạch; chữ Việt trên "bảng in lụa" (Inter). Chữ khắc lụa nét đồng (viết hoa, cao 30 px) chỉ dùng cho nhãn chân.

Bố cục mỗi trang: tiêu đề y 268–388 · dải chú thích y 418–490 · sơ đồ mạch y 515–870 · khung mã y 912–1272 · phụ đề y 1316–1436. Camera khoá theo trang, đẩy tối đa 1,2 %, chuyển trang bằng whip dọc theo dây dẫn trong khoảng lặng giữa hai nhịp lời (cho phép nhãn chạy ra ngoài vùng an toàn trong lúc whip; bảng chữ đã mờ trước đó).

## Bảng nhịp

| Cảnh | Giây | Hình và hành động |
|---|---:|---|
| Hook | 0,00–4,70 | Hai đầu vào sáng sẵn: "Còn chỗ" (hổ phách), "Đã đóng đăng ký" (bạc-lục) dồn về chip "?"; tới "Hàm trả lời gì?" chip sáng, xung đi xuống bảng "Kết quả nào?". Nhãn "Ví dụ giả định" ở khối tiêu đề. |
| Bản đầu | 4,70–11,07 | Mạch bậc thang: IN → OPENED → SEATS → OK; CLOSED/FULL là hai nhánh vòng. Khung mã `nested`, nhấn `if opened` → `if seats > 0` → `return "OK"`. Cả hai cổng sáng cùng lúc ở "hai tầng kiểm tra". |
| Trả về sớm | 11,07–17,77 | Trục thẳng x=540: cổng NOT OPENED, lối thoát CLOSED sang trái. Xung dừng ở pad CLOSED; bảng "Đã đóng". |
| Hai đường còn lại | 17,77–24,23 | Cùng trang. Xung 1 qua hai cổng ra FULL (bảng "Hết chỗ"); xung 2 đi hết trục tới OK (bảng "Có thể đăng ký"). |
| Bản trước và sau | 24,23–29,90 | Trang đối chiếu: hai hàng ca đang mở, cột Trước/Sau; pad sáng khi xung đi qua, nhãn FULL/FULL, OK/OK lấy từ `verify.py --json`. |
| Trở lại hook | 29,90–36,83 | Hai hàng ca đã đóng, cả bốn ô CLOSED. Dải "Ưu tiên lý do đã đóng". Im lặng thật 32,0–32,65 s trước "Ngay cả khi…". |
| Giảm lồng, dễ đọc | 36,83–44,57 | Trang cổng chặn thứ hai: hai cổng cùng cột sáng; cặp cổng + CLOSED; trục xuống OK. Khung mã nhấn [1,3] → [1,2] → [5]. |
| Đơn giản hóa và bảo trì | 44,57–52,97 | Ba bảng nằm trên một thanh dẫn; xung đi xuống, mỗi pad ở khe sáng lên đúng lúc bảng được nhấn. |
| Bỏ qua phần không cần thiết | 52,97–59,27 | Xung thoát ở cổng đầu; phần sau (SEATS, FULL, OK) tối dần. Nhạc/foley rút còn hum 58,15–58,88 s; lời đọc vẫn nói tới 58,74 s nên đây KHÔNG phải im lặng thật (QA đo, lặng thật chỉ ~0,1 s). |
| Khi nào nên dùng? | 59,27–66,27 | Ba bảng trên thanh dẫn đổ vào cổng RETURN; mỗi bảng được nhấn thì xung chạy vào cổng. |
| Những ca cần dừng | 66,27–73,30 | Hai dây song song (hổ phách và bạc-lục) cùng tới cổng RETURN ở bảng hai và ba. |
| Khi nào cần cân nhắc? | 73,30–81,17 | Các lối thoát tách sang hai thanh tiếp đất; ký hiệu đất được khắc khi nói tới dọn tài nguyên. |
| Outro | 81,17–85,00 | Bảng CTA cố định, nhãn "Giọng đọc tạo bằng TTS (AI)"; xung chạy xuống và đèn LED nguồn sáng, giữ sáng đến hết. |

## Chữ trên màn hình

Cột N = chữ mới của bản v2 (cần delta fact-check). "—" = đã có trong script/v1.

| Cảnh | Chữ | N |
|---|---|---|
| Hook | Ví dụ giả định · Còn chỗ, nhưng đã đóng · Còn chỗ · Đã đóng đăng ký · Kết quả nào? | — |
| Hook | `?` (chip, chữ khắc lụa) | N |
| Bản đầu | Hai tầng kiểm tra · Điều kiện lồng nhau · mã `nested` | — |
| Bản đầu, trả về sớm, mọi trang cổng | IN · OPENED · SEATS · NOT OPENED · OK · FULL · CLOSED (nhãn chân/cổng, khắc lụa; khớp tên biến và chuỗi trả về trong mã) | N |
| Trả về sớm | Trả về sớm · Đã đóng? Trả về ngay · Early return · trả về sớm · mã `guarded` · Đã đóng | — |
| Hai đường còn lại | Hết chỗ hay còn chỗ? · Hết chỗ? Trả về · Các nhánh còn lại · Hết chỗ · Có thể đăng ký | — |
| Trước và sau | Cùng kết quả · Trước · Sau · Mở, hết chỗ · Mở, còn chỗ · FULL/OK (từ verify) | — |
| Trở lại hook | Kiểm tra đóng trước · Đóng, còn chỗ · Đóng, hết chỗ · CLOSED · Ưu tiên lý do đã đóng | — |
| Lợi ích | Lợi ích trong ví dụ · Sau khi viết lại · Giảm độ lồng nhau · Dễ đọc: điều kiện cạnh kết quả · Nhánh hợp lệ nằm cuối hàm | — |
| Bảo trì | Dễ bảo trì và mở rộng · Giảm độ phức tạp khi đọc luồng · Dễ bảo trì và mở rộng · Giữ thứ tự ưu tiên | — |
| Bỏ qua | Bỏ qua phần không cần chạy · Dừng trước khi kiểm tra số chỗ · Đã đóng → bỏ qua bước sau | — |
| Khi nào dùng, ca cần dừng, cân nhắc | tiêu đề và ba bảng mỗi nhịp như v1 | — |
| Khi nào dùng / ca cần dừng | RETURN (nhãn cổng, khắc lụa) | N |
| Outro | Follow kênh và ấn thích · để không bỏ lỡ video mới! · Giọng đọc tạo bằng TTS (AI) | — |

Hình mới không hàm ý số liệu hay hiệu năng: không có số, đo thời gian hay "nhanh hơn". Tia sáng chỉ minh hoạ đường điều khiển của một lần gọi hàm; "tối dần" ở cảnh bỏ qua nghĩa là các phép kiểm sau không chạy trong ca đóng.

## Metadata đăng bài (nháp)

- **Tiêu đề:** Early Return giúp code Python dễ đọc thế nào?
- **Mô tả:** Trả về sớm giúp ví dụ này bớt lồng nhau, đặt kết quả cạnh điều kiện và để nhánh hợp lệ ở cuối. Xem khi nào dùng, kiểm cả ca có nhiều điều kiện dừng cùng đúng và giữ việc dọn tài nguyên trên mọi đường thoát. Ví dụ giả định về đăng ký lớp.
- **Hashtag:** #python #laptrinh #earlyreturn #guardclause #refactoring
