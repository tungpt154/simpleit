# TREATMENT — ALG-06 "Vì sao vòng lặp lồng nhau chưa chắc là O(n²)?" (Lemo-Opuscar, style `pen-plotter`, 1080×1920, 24 fps)

Viết trước khi đọc `styles/pen-plotter/DEMO.md` (DIRECTOR §4). Lời đọc cố định: `vo.json` 66,44 s (+ giữ 1,1 s lúc tắt đèn = 67,54 s). Chữ/số theo `storyboard.md`.

## 0. Style có hợp không?
Hợp, giữ `pen-plotter`. Ý nghĩa: **thời gian máy vẽ ∝ số lần chạy**. Một phép toán (`ops += 1`) = một chấm do bút đặt xuống. Đoạn A đặt 100 chấm (n = 10) thành hình vuông, đoạn B chỉ 10 chấm thành đường chéo, `b_reset` thành tam giác 55 chấm, `range(i)` thành tam giác 45 chấm (dài dần), `range(3)` thành dải 30 chấm. Hình "bản đồ lần chạy" (hàng i, cột j) là cách thấy trực tiếp "cộng số lần chạy" thay vì đếm vòng lặp. Không hiện thời gian giây nào (luật "không đo giây"). Không cần đổi style.

## 1. Ba cấu trúc ứng viên
**A. Một cuộn giấy, một bản đồ lần chạy (chọn).** Máy vẽ cố định theo khung; mỗi nhịp một tờ trượt vào dưới dầm (cấp giấy 0,48 s ở khoảng nghỉ lời). Mỗi tờ in sẵn khung, code, nhãn; bút vẽ trực tiếp phần lập luận (gạch chân, chấm, số, công thức). Mở bằng tờ hook đã đủ thông tin; kết bằng nhấc tờ cuối lộ tờ trắng kế tiếp.
**B. Hai tờ cạnh nhau (A và B) so sánh.** Hai con số hook sẽ nằm trọn nhưng 720 px không đủ cho hai khối code song song; loại.
**C. Một nét dài nối mọi nhịp.** Đẹp nhưng không có chỗ cho bảng số và code; loại.

## 2. Logline và cung
*Hai vòng lặp lồng nhau, nhưng bút chỉ đặt 10 chấm thay vì 100: độ phức tạp là tổng số chấm.* Setup (0–8 s): hook đủ thông tin, bút nét đậm lại hai con số. Định nghĩa (8–15): tờ `ops += 1`, vạch đếm. Turn (15–36): A vuông → B đường chéo → **đổi sang bút đỏ** (phát hiện duy nhất: `j = 0` trong vòng ngoài → tam giác). Payoff (36–47): tam giác dài dần, dải 3n. Quy tắc (47–60): ba bước + thước tỉ lệ ×2/×4/×2,2 (heuristic). Chốt (60–67): hai thumbnail vuông/chéo, nhấc tờ, lời follow, tắt đèn.

## 3. Khác demo (≥ 4/6 mục)
| Mục | Demo (8848.86) | Phim này |
|---|---|---|
| Tài liệu | bản đồ đường đồng mức, dữ liệu DEM thật | bảng code + lưới 10×10 "lần chạy"; dữ liệu do code đếm |
| Cách mở | bút chọn từ giá, cận cảnh | tờ đã vẽ xong, nhìn rộng; bút nét đậm lại hai con số |
| Cách kết | con số hero + kéo ra toàn bàn | nhấc tờ lộ tờ trắng, viết lời follow, tắt đèn trên bút đã về chỗ |
| Đường máy ảnh | 3D, nhiều góc thấp/macro | top-down cố định, tờ cuộn dưới dầm, trôi ×1,015 trong mỗi tờ |
| Mực | nâu / xám / đen / đỏ | chàm (dữ liệu) / đen (khung) / xám (lưới) / đỏ son (phát hiện) |
| Nhạc | 120 BPM, D major, mỗi bút một họ nhạc cụ | 92 BPM, D dorian, thưa; marimba, vibraphone, chuông ở lúc bút đỏ chạm giấy |

## 4. Quyết định kỹ thuật và chỗ lệch STYLE (phải biết)
- **Không có engine/demo của style trong thư viện ở máy này** (chỉ STYLE.md, DEMO.md, style.json): viết engine canvas 2D riêng; không có 3D, không bóng đổ/độ sâu trường.
- **Chữ**: font đơn nét có tiếng Việt không có sẵn. Chữ dùng Inter (OFL, có tiếng Việt) và IBM Plex Mono, bút "viết" bằng quét lộ chữ theo tốc độ đường nền 240 px/s; đây là chữ đặc, không phải nét đơn như STYLE §4. Phụ đề burned-in là thẻ giấy ở y≈1372 (yêu cầu của dự án; không phải "screen-space title").
- **Động học**: 7 px/mm tưởng tượng (bút xuống 100 mm/s = 700 px/s, bút lên 250 mm/s, chấm 0,13 s). Mỗi hành động có tổng thời gian máy; nếu dài hơn khung lời thì chia thành đoạn chạy tối đa ×1,5 tốc độ thật, giữa các đoạn thời gian máy **nhảy** (jump-cut time-lapse; có gõ gỗ). Tờ in sẵn là "lượt vẽ trước đã cắt" (không thấy nét xuất hiện).
- Đổi bút (đen→… ) chỉ có hai lần: chàm→đỏ (29,75–31,6) và đỏ→chàm (36,1–37,5), cộng chàm→đen cho outro; rút ngắn so với 2–4 s thật (ghi lại là nén).
- Sau hành động cuối của mỗi tờ, bút về nghỉ trên cùng để dầm không che chữ.
- Không dùng macro/cận cảnh: mọi thông tin luôn trọn khung (tránh tràn safe zone). Ghi nhận: dầm/xe lướt qua chữ khi bút làm việc (chính là vật thể trong ảnh).

## 5. Cảnh
| Nhịp | Giây | Tờ | Hành động của bút |
|---|---|---|---|
| 1 hook | 0–8,1 | tiêu đề, hai code, hai số, nhãn | nét đậm lại 1.000.000 (3,6–4,95) và 1.000 (5,1–6,3) |
| 2 | 8,4–15,0 | định nghĩa | viết "1 phép toán = 1 lần chạy / ops += 1"; khoanh hai dòng `ops += 1`; vạch đếm 5 nét |
| 3 | 15,3–21,6 | đoạn A | gạch chân for i, for j; 100 chấm; n × n = n²; 100 / 10.000 / 1.000.000; ×4 |
| 4 | 21,9–29,9 | đoạn B | gạch chân; 10 chấm chéo; 10 / 100 / 1.000; ×2 |
| 5 | 30,2–36,2 | b_reset | bút đỏ: khoanh j = 0, mũi tên về; 55 chấm; 55 / 5.050 / 500.500 |
| 6 | 36,5–43,4 | range(i) | gạch chân; 45 chấm; công thức; 45 / 4.950 / 499.500; "vẫn O(n²)" |
| 7 | 43,7–47,0 | range(3) | 30 chấm; 3n; 30 / 300 / 3.000 |
| 8 | 47,3–59,6 | cách làm | ba bước; thước ×1…×5; ×4, ×2, ×2,2 |
| 9 | 59,9–63,0 | chốt | hai dòng hero; thumbnail vuông / chéo in sẵn |
| 10 | 63,6–66,4 | tờ trắng | bút đen: lời follow; nhãn TTS in sẵn; tắt đèn từ 66,7 |

## 6. Âm thanh
Tiếng máy từ sự kiện mỗi khung (tốc độ bút → cao độ bước, bút xuống → tiếng cào, tick khi thả, tick nhỏ mỗi chấm, gỗ mỗi cú nhảy, clack ở giá bút, cấp giấy, nhấc tờ). Nhạc 92 BPM Dm–Gm–F–Am, ≈ 14 dB dưới lời, duck −10/−6 dB; tắt nhạc suốt lúc đổi sang bút đỏ; chuông khi bút đỏ chạm giấy; sau nhấc tờ vibraphone rồi dư âm.
