# Storyboard · SWE-05 (bản v2, assembly-line-diagram)

Lemo Opuscar, style `assembly-line-diagram`, 1080×1920, 24 fps. Hàm 200 dòng = một toà nhà máy cắt dọc: sảnh ba trạm trộn nhau, rồi vách dựng lên thành ba phòng. Màu chú giải: vàng đất = tên, xanh mòng két = số món, đỏ son = báo cáo. Khung nhìn sơ đồ V (x 180–900, y 250 đến ≤ 1290), khung code/kết quả bên dưới V (đáy ≤ 1290), phiếu phụ đề y 1318–1434. Mọi cụm căn theo x=540. Chi tiết: `video/TREATMENT.md`. Bản v1 (dark-keynote) ở `video-dark-keynote-v1/`.

| Cảnh | Giây | Hình và hành động |
|---|---:|---|
| 1 Hook | 0,00–7,10 | Frame 0 đủ chữ: biển trên giàn "Hàm 200 dòng, sửa ở đâu?", kiện "Đổi cách trình bày", dấu "Ví dụ giả định", cuộn xám 200 dòng. Máy đẩy nhẹ vào sảnh. |
| 2 Đọc hàm | 7,10–12,68 | Sảnh một không gian, ba trạm 1-2-3 cùng khởi động theo lời đọc; khung code hiện hàm `before`, tô ba vùng cùng màu trạm. |
| 3 Tìm chỗ sửa | 12,68–20,98 | Người đọc đi qua trạm 1, 2 tới trạm 3 (trình bày); dòng `return` sáng; biển "Theo mình"; kéo lùi thấy ba ống màu chằng chéo. |
| 4 Tách hàm | 20,98–26,56 | Khoảng lặng thật, vách và sàn rơi, ba phòng, ba bảng tên `clean_names` `count_items` `format_report`; mái gọi 1, 2, 3; khung code đổi sang `after`. |
| 5 Thử riêng | 26,56–33,02 | Máy theo màu đỏ vào phòng 3 (sửa hiển thị), sang phòng 2: kiện kiểm vào, phòng 1 và 3 tối; `count_items(orders)` rồi kết quả 5 đứng ≥ 1,4 s. |
| 6 Đối chiếu | 33,02–40,20 | Hai nhà thu nhỏ Trước/Sau, cùng lô dữ liệu, hai phiếu cùng `An, Bình \| Tổng: 5`, "Khớp trong các ca đã thử". |
| 7 Chốt | 40,20–48,24 | Kéo lùi toàn nhà, ba phòng sáng lần lượt; biển "Tách theo công việc" rơi; "Chạy lại ca kiểm tra" đu vào. |
| 8 Outro | 48,24–52,04 | Biển tên đứng trên mặt đất: câu cố định của series và "Giọng đọc tạo bằng TTS (AI)". |

Căn giữa (luật 10): giàn + biển tiêu đề căn quanh x=540 (đo ink trên mp4: giàn 334–745, biển 359,5–719,5, tâm 539,5); mái có hai bộ phận không dùng chung: giàn nhấc lên khi buồng "hàm xuất" (`after()`) xuất hiện, hạ xuống lại ở nhịp 7. Phụ đề: nền phiếu tâm 540, chữ căn giữa phiếu (tâm ink 538–540; cuống số trạm thu còn 66 px). Nhịp 4: sàn nhấc lên trong khoảng lặng, rơi xuống kèm rung máy ngắn (21,25–21,7 s). Nhịp 6: ô Trước/Sau sáng đúng lúc lời đọc nói "trước", "sau"; thẻ kết quả giữ đến hết lời "…có đổi hành vi không".

Chuyển cảnh có chữ chạm mép khung V trong thời gian ngắn (công cụ `video/tools/check-layout.mjs` vẫn báo, đã xem bằng mắt, có chủ ý): xe đẩy rời phòng 1 (~21,8 s) và vào lại (~27 s); máy đi sang phòng 2/3 làm bảng tên ở mép V (~24–25,5; ~27,5; ~31 s); biển rơi từ giàn (~43,9; ~46,3 s); đẩy máy vào sảnh (~7 s). Không có chữ nào ra ngoài vùng x 180–900 lúc đứng yên.

## Chữ trên màn hình (delta fact-check)

S = lấy từ script đã pass; N = chữ mới của phim, cần delta. Chuỗi code sinh bằng `research/code/onscreen_swe05.py` có assert (`video/onscreen.json`), không gõ tay.

| ID | Nhịp | Chữ trên hình | Loại | Ghi chú |
|---|---|---|---|---|
| T1 | 1 | "Hàm 200 dòng, sửa ở đâu?" | S | VO nhịp 1 |
| T2 | 1 | "Đổi cách trình bày"; "Ví dụ giả định" | S | script; có từ frame 0. Dấu nằm tách khỏi kiện (hở 12 px) và khỏi người đọc. Từ 7,15 s (máy zoom ra, chữ trên xe cần ≥ 30 px) kiện đổi sang 2 dòng; dấu "Ví dụ giả định" chuyển lên thẻ góc phải khung code (đến 16,25 s, rồi thành "Theo mình"). Từ 16,25 s đến hết phần nội dung (mờ dần 47,7–47,99 s, trước outro) có chip cố định "Ví dụ giả định" (chữ 30 px, nền kem, viền mực, y 1431–1465) ngay dưới phiếu phụ đề, tâm x=540; để có chỗ, phiếu phụ đề dời lên y 1312 và thấp còn 104 px (cách khung code 22 px, cách chip 12 px) |
| T2b | 3–7 | Chip "Ví dụ giả định" cố định dưới phụ đề | S | cùng chữ T2 từ script; chỉ đổi vị trí/thời lượng (không thêm chữ mới); chip nằm trong vùng an toàn dưới (≤ y 1470), không chạm phụ đề, không đè sơ đồ/code |
| T3 | 2 | Hàm `before` rút gọn (8 dòng) | S | code chạy được ở `research/code/` |
| T4 | 2 | Bảng trạm "Làm sạch tên", "Tính số món", "Trình bày" | N | nhãn của phim cho ba việc VO nêu: làm sạch tên, tính tổng số món, ghép dòng báo cáo; nhãn rút gọn, cần delta |
| T5 | 2 | Tag "Bản rút gọn" | S | VO |
| T6 | 3 | "Theo mình"; "Sửa câu chữ ở đâu?" | S, N | OPINION đã có; cờ "Sửa câu chữ ở đâu?" là câu hỏi của phim, nối VO "tìm đoạn trình bày" |
| T7 | 4 | `clean_names` `count_items` `format_report` | S | tên hàm trong script |
| T8 | 4 | Hàm `after` (6 dòng) | S | `research/code/` |
| T9 | 5 | `count_items(orders)` và kết quả `5` | S | chạy thật, `onscreen.json` |
| T10 | 6 | "Trước", "Sau khi tách", "Cùng dữ liệu thử", `An, Bình \| Tổng: 5`, "Khớp trong các ca đã thử" | S, N (nhãn Trước/Sau) | output chạy thật; chỉ kết luận trong các ca đã thử |
| T11 | 7 | Biển "Tách theo công việc"; "Theo mình"; "Chạy lại ca kiểm tra"; "công việc" | S | VO nhịp 7 |
| T12 | 8 | Câu CTA cố định; "Giọng đọc tạo bằng TTS (AI)" | S | outro series, nhãn TTS |

Việc cần delta: T4 và T6 (nhãn/câu hỏi do phim thêm), nhãn Trước/Sau ở T10. Ẩn dụ nhà máy chỉ nói về người đọc/người sửa, không về tốc độ chạy.

## Metadata đăng bài (nháp)

- Tiêu đề: Vì sao một hàm 200 dòng có thể khó bảo trì?
- Mô tả: Một báo cáo đơn hàng giả định cần đổi cách trình bày. Xem cách tách công việc, thử riêng phép tính và so đầu ra.
- Hashtag: #python #laptrinh #baotri #refactoring #softwareengineering
