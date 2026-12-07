# Storyboard — SWE-01 "Gọi API không có timeout nguy hiểm thế nào?"

- **Công cụ:** Lemo Opuscar, style `living-screencast` (Mascot Screencast). Treatment đầy đủ: `video/TREATMENT.md`.
- **Khung:** 1080×1920, **30 fps** (STYLE.md của style này; không phải ngoại lệ 24 fps của `dark-keynote`). Tổng 83,6 s (lời đọc + outro kết thúc 82,14 s, đuôi tối 1,5 s).
- **Nội dung cố định:** `script.vi.md` v1.2 (gate fact-check passed). Header script còn ghi "dark-keynote" là ghi chú cũ; style thực tế là `living-screencast`.
- Mốc thời gian lấy từ `assets/audio/vo.vi/vo.json` (có hai khoảng lặng thêm bằng `--gap-before 6=0.9 --gap-before 7=1.4`).

## Chữ trên màn hình (đọc từ frame thật của `exports/swe01-goi-api-khong-co-timeout.vi.mp4`)

Cột "Trong script" = có sẵn ở cột On-screen / mục Code của `script.vi.md`. Cột "Chrome giao diện" = chữ của khung trình soạn code/terminal mà script không liệt kê; **cần delta fact-check** (chỉ là tên chung của giao diện, không có số liệu mới).

| Nhịp | Giờ (s) | Trong script | Chrome giao diện (ngoài script) |
|---|---|---|---|
| 1 | 0–5,6 | `requests.get(url)` · `8 giây` (bộ đếm, cạnh vòng quay) · `Sau 8 giây: vẫn chờ` · `server cục bộ · mô phỏng` | `app.py` (tab) · số dòng `1`–`7` · `Terminal` · `$ python app.py` · tab `Mạng` `Luồng` `Byte` · hai nút `Server`, `Code` + đường nét đứt (bảng Mạng) |
| 2 | 5,9–13,7 | `Server im.` / `Code đứng yên.` · lint nổi: `Không timeout =` / `có thể chờ rất lâu` | như nhịp 1; dấu `?`, gói tin pixel (không chữ) |
| 3 | 13,96–22,2 | `Tài liệu requests (Quickstart)` · `…Failure to do so can cause your program` / `to hang indefinitely` | như nhịp 1 (nền mờ dần) |
| 4 | 22,5–30,0 | `Chờ lâu = giữ luồng` · `Cạn luồng →` · `lỗi có thể lan ra` | tab `Mạng` `Luồng` `Byte`; 8 ổ cắm (không chữ) |
| 5 | 30,3–41,4 | `3 luồng bị giữ` · `3 việc xếp hàng` · `mô phỏng, đo trên một máy` | `giây 0` → `giây 1` → `giây 2` (đồng hồ mô phỏng) · `Luồng 1` `Luồng 2` `Luồng 3` + số `1` `2` `3` trong làn · chip việc `4` `5` `6` |
| 6 | 42,3–50,3 | `requests.get(url,` / `timeout=(3, 5))` (gõ từng ký tự; màu nhấn xanh lá) · `(kết nối, đọc)` | số dòng, `app.py`, `Terminal`, `8 giây` còn mờ ở terminal; con trỏ chuột |
| 7 | 51,7–60,3 | đồng hồ đếm `1`…`5` + `giây` · `ReadTimeout sau ~5 giây` · `đo trên một máy` | `$ python app.py`, `Terminal`, tab `Mạng` `Luồng` `Byte`; đồng hồ báo thức pixel (không chữ) |
| 8 | 60,6–70,9 | `Không phải tổng thời gian` · `10 giây mà không lỗi` · `timeout=None  # = chờ mãi` (xám, gạch ngang) · `mô phỏng, đo trên một máy` | `▶▶ 2×` · trục `0 2 4 6 8 10` · bộ đếm `2`…`10 giây` · 5 vạch (hộp báo thức, không chữ) · tab `Byte` |
| 9 | 71,2–78,7 | `Giá trị:` / `tuỳ dịch vụ` · `Lời gọi mạng cần timeout` (thông báo) | `z` (Tiến ngủ) · `10 giây mà không lỗi` còn mờ ở terminal |
| Outro | 79,3–82,1 | (outro cố định) `Follow kênh và ấn thích để` / `không bỏ lỡ video mới!` | `Giọng đọc tạo bằng TTS (AI)` |

Phụ đề burned-in (viên thuốc kính mờ, Inter 40 px, ≤ 2 dòng × 30 ký tự) chạy theo lời đọc, 33 cụm, có cả cụm outro; nội dung = `exports/subtitles_vi.srt`. Số viết bằng chữ số (`8 giây`, `3 luồng`, `6 việc`, `(3, 5)`, `10 giây`). Không có chip mã tập.

Mọi số đo hiện trên hình: `~5 giây` (đo 5,03 s trên Python 3.9.6, requests 2.32.5, macOS arm64, [S5]); `10 giây mà không lỗi` (demo nhỏ giọt 2 giây/byte, tổng 10,0 s); `giây 2 / 3 luồng / 6 việc`; tất cả đi kèm nhãn "mô phỏng" hoặc "đo trên một máy". `8 giây` là mốc dừng của demo, không phải thời gian treo tối đa.

## Bố cục và đo (frame 1080×1920)

- Cửa sổ trình soạn code: x = 132–947 khi máy ở ×1 → tâm **539,5**. Phụ đề (viên thuốc + chữ): tâm chữ 538,5–540,5 trên mọi frame có phụ đề đã đo; đáy chữ y ≤ 1422 (≤ 1440). Chữ phụ đề rộng nhất x = 265–816.
- Khung mở (t=0): thấy trọn cả hai mép cửa sổ, code, vòng quay, `8 giây`, nhãn mô phỏng; không cận cảnh.
- **Ngoại lệ có chủ ý (ghi theo `production-lemo.md`):** khi máy đẩy vào (×1,15–×1,42 ở nhịp 2, 3, 5, 6, 7, 8) cửa sổ và chữ trong nó tràn ra ngoài x 180–900 (đo: mép cửa sổ x = 5–1071), vài chữ ở mép bị cắt có chủ ý ở khoảnh khắc "spotlight freeze" (t ≈ 56 s: `pp.py`, `erminal`). Mọi thông tin đã hiện trọn ở khung ×1 trước đó (nhịp 1: code + số + nhãn; nhịp 3: thẻ tài liệu hiện đủ trước khi đẩy; nhịp 7: dòng lỗi hiện đủ trước cú đẩy).
- Kiểm tự động `video/tools/check-layout.mjs` (bước 0,5 s): "SẠCH: không có chồng/sát/tràn" (`video/out/layout.log`). Không thay thế mắt người.

## Bảng nhịp

| # | Giờ (s) | Máy / Cảnh | Tiến (nhân vật) | Âm |
|---|---|---|---|---|
| 1 | 0–5,6 | toàn cửa sổ, trôi ×1→×1,035 | đứng chờ trên dòng code, mắt liếc vòng quay | phòng yên, tick vòng quay |
| 2 | 5,9–13,7 | đẩy tới bảng Mạng ×1,2 rồi lùi ×1 | nhảy xuống bảng Mạng, ném gói tin, quay lại ngồi | pop gói tin, pop lint |
| 3 | 13,96–22,2 | đẩy vào thẻ tài liệu ×1,3 (sau khi thẻ đã hiện đủ) | đứng mép thẻ, mắt chạy theo dòng trích | arpeggio piano |
| 4 | 22,5–30,0 | whip xuống bảng Luồng ×1,26 | đứng đầu hàng ổ cắm | cạch mỗi ổ cắm đầy |
| 5 | 30,3–41,4 | theo Tiến ×1,3 | đứng đầu hàng đợi, giọt mồ hôi | hi-hat, tick hàng đợi |
| — | 41,4–42,3 | khoảng lặng #1 (0,9 s) | | chỉ nền phòng |
| 6 | 42,3–50,3 | lùi ×1 rồi đẩy tới chỗ gõ ×1,3 | nhảy lên thẻ `(kết nối, đọc)`, mắt từ 3 sang 5 | phím gõ, hợp âm Mi thứ 7 |
| — | 50,3–51,7 | khoảng lặng #2 (1,4 s) | | click chuột là âm đầu tiên |
| 7 | 51,7–60,3 | ×1,2 → **spotlight freeze** ×1,42 ở `ReadTimeout` | đồng hồ báo thức reo, thoát vòng quay | cajón, đóng băng ~1 s, hợp âm Sol |
| 8 | 60,6–70,9 | bảng Byte ×1,25, nhãn `▶▶ 2×` | mỗi byte đặt lại đồng hồ báo thức | groove, xylophone |
| 9 | 71,2–78,7 | lùi ×1, tối dần | ngủ, `z` | một nốt harp |
| Outro | 79,3–82,1 | thông báo hệ thống | ngủ | tắt dần |

## Đã xem frame (phần độ phân giải đủ lớn)

Contact sheet 2 lượt (bước 3 s, lệch 1,5 s; 28 ô mỗi lượt) trên bản export; frame đầy đủ 1080×1920 tại t = 0, 2, 4, 7, 11, 16, 20, 26, 29, 33, 38, 43, 47, 52, 56, 58, 62, 67, 71, 76, 80, 82 s. Đã xem kỹ (độ phân giải ½): 0, 20, 33, 47, 56, 62, 71, 80.
