# TREATMENT — ALG-04 · Array và Linked List: chọn sai sẽ thế nào? (Lemo-Opuscar, `brick-toy`)

## 1. Chọn style và lý do
Ứng viên đã gán `brick-toy` được giữ. Nội dung là so sánh hai cấu trúc: một dãy ô liền khối (array) với chuỗi khối nối bằng mũi tên (linked list), và "dịch / nhảy / gán" là hành động tay-trên-gạch; gạch cắm vào nhau, trượt, nối lại hợp với nội dung hơn mọi style đã dùng. Không cần footage thật.
**Lệch có chủ ý khỏi STYLE.md (ghi để QA):** STYLE là 3D (three.js, ánh sáng softbox, DOF, AO). Thư mục `styles/brick-toy/` ở máy này **không có `demo/` (engine, `bricks.js`, `set.js`)**, nên bản này là **2D canvas nhìn từ trên xuống (plan view)**: gạch có stud, bóng đổ, vát cạnh, vệt sáng; tấm nền matte có stud; bàn gỗ thật (vân vẽ bằng code) với đồ thật ngoài tiêu cự (cốc, sách) và bút chì, cốc đúng tỉ lệ lộ ra ở cảnh kéo ra. Không có AO/DOF thật, không có vật lý rigid-body. Giữ: bảng màu gạch chuẩn, nền thực màu muted, gạch bước 12 fps (chân hai) + máy 24 fps, click gạch ở mọi lần đặt, chữ trên thẻ in, phụ đề trên viên thuốc tối có gạch nhỏ, không dùng tên/logo/hình người nhỏ của hãng đồ chơi.

## 2. Ba cấu trúc ứng viên
1. **Catalogue**: mỗi nhịp một cảnh gạch riêng, xếp hàng ở cuối. (Chọn một phần: nhịp 10 lặp lại hai hàng và ba thẻ lựa chọn.)
2. **Hai người xây hai phía bàn**: array bên trái, linked list bên phải. Khó trên khung dọc.
3. **Tháo rời**: bóc từng phần của một cấu trúc. Không hợp (nội dung là so sánh thao tác).
**Chọn: catalogue theo nhịp, nối bằng cú trượt dọc mặt bàn.** Hai hàng chuẩn (array xanh dương liền khối trên ray; linked list đỏ nối bằng mũi tên) quay lại ở nhịp 1 và nhịp 10 để người xem thấy cùng một cặp.

## 3. Benchmark và khác demo
Demo `brick-toy` (Rocket from Spare Parts): 3D, phi hành gia gạch xây tên lửa lên mặt trăng, 54 s, chuyển bằng máy. Bản này khác ≥ 4/6 mục:
| Mục | Demo | Tập này |
|---|---|---|
| Cấu trúc | một câu chuyện có nhân vật (xây tên lửa) | catalogue so sánh hai cấu trúc, không nhân vật |
| Mở đầu | cảnh dựng, kể chuyện | hook hiện đủ số và chữ ngay khung đầu (quy tắc tập) |
| Máy | 3D (low angle, orbit, rack focus) | plan view cố định, chỉ trượt dọc bàn và kéo ra cuối |
| Kết | tên lửa bay | ba gạch ghép lại, kéo ra thấy tấm nền trên bàn có bút chì và cốc (scale reveal) |
| Âm nhạc | glockenspiel/piano phiêu lưu | ukulele + glockenspiel + kalimba + woodblock, 100 BPM, C–G–Am–F |
| Màu | đủ primaries, nền bàn gỗ ánh nắng | xanh dương = array, đỏ = linked list, vàng = thao tác; tấm nền xám |

## 4. Danh sách cảnh (khớp `timeline.json`)
| # | Giây | Cảnh |
|---|---|---|
| 1 | 0–6 | Hook: thẻ tiêu đề, hai thẻ số (`1 bước` xanh, `900.000 bước` đỏ), hai hàng gạch. Con trỏ vàng nhảy một bước tới ô i ở array; ở linked list nhảy 7 nút. |
| 2 | 6–13 | `1 bước = đọc / dịch / nhảy… / gán`: bốn hình minh hoạ lần lượt chạy (sáng ô, trượt ô, nhảy nút, đổi mũi tên). |
| 3 | 13–20 | Code `SNIP_GET`, dải mini (array thẳng, linked list từng nút; dòng `hops += 1` sáng khi nói "từng nút"), bảng. |
| 4 | 20–26 | Code `insert_array`, 4 ô dịch phải lần lượt từ cuối, gạch vàng rơi vào ô k. |
| 5 | 26–32 | Code `insert_after`, gạch vàng rơi xuống dưới hai nút, hai mũi tên nối lại, thẻ `O(1) khi đã có nút`. |
| 6 | 32–39 | Hai thanh gạch: array 24 ô xanh; linked list 23 ô đỏ xếp dần (tìm) + 1 ô vàng (nối); thẻ "Rẻ ở chỗ nối, đắt ở chỗ tìm". |
| 7 | 39–46 | Hai thanh gần bằng nhau, tấm vàng `≠ giây` đập xuống giữa. |
| 8 | 46–55 | Xoá đầu: ô đầu bay đi, các ô còn lại dịch trái (array) so với nút đầu bay đi (linked list); thẻ amortized; chuỗi cấp phát. |
| 9 | 55–63 | Ba thẻ (list = array / deque / binary search), mỗi thẻ có gạch huy hiệu. |
| 10 | 63–70 | Ba lựa chọn, hai hàng quay lại. |
| 11 | 70–74 | Outro: ba gạch ghép, câu Follow gõ theo từng từ, nhãn TTS, kéo ra ×0,72. |

## 5. Cue map và chuyển cảnh
Mốc từ lời đọc (Whisper `words.json`): xem `tools/prepare.py` (bảng `A`, assert chữ nghe được). Chuyển cảnh = "whip dọc mặt bàn" 0,46 s (bàn gỗ lướt, nhoè ngang 5 mẫu), bắt đầu ở khoảng nghỉ giữa hai nhịp; H5 (32,14) và H7 (45,94) bắt đầu ngay sau hai khoảng lặng thật.

## 6. Âm thanh
Nhạc ≈ 14 dB dưới lời, duck −10/−6 dB; ukulele arpeggio + upright bass; glockenspiel nhấn hợp âm ở nhịp 3–5, 8, 10; woodblock ở nhịp 6–8; thưa ở nhịp 9; tan ở outro. Foley tổng hợp: click gạch (cộng hưởng ~2,9 và 4,6 kHz) ở mỗi lần đặt/hiện thẻ, bước nhảy, trượt, ding, whoosh. **Hai lặng thật** (digital zero): 31,84–32,14 và 45,64–45,94 (trước "Chưa có nút thì phải đi tìm" và "Xoá phần tử đầu thì khác").
