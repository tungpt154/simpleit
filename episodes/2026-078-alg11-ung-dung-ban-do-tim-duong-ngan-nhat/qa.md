# QA — ALG-11 (lần 2 là kết quả hiện hành; lần 1 ở dưới)

**VERDICT LẦN 2: PASSED** (0 blocker · 0 major · 5 minor còn lại). Điều kiện: người nghe VO/nhạc/ba khoảng lặng trước publish (chỉ có số đo). Không sửa video.

## QA lần 2 (delta, 2026-12-06) — đo ink bbox trên frame mp4 (4 khung/s toàn phim + 24 khung/s quanh các điểm nghi ngờ)
| Mục lần 1 | Kết quả lần 2 |
|---|---|
| M1 poster | ĐẠT. `poster.jpg` 1080×1920 = khung hook t 4,5 s: tiêu đề (190–888, tâm 539), hai dòng so sánh (A-B=4; A-C-B=1+2=3), đồ thị đủ trọng số (tâm 540), nhãn "Đồ thị và số là ví dụ giả định" (tâm 540), phụ đề trọn câu "Vậy máy tìm đường ngắn nhất thế nào?" (tâm 539,5). Dòng so sánh thứ hai cả cụm (vạch vàng + chữ) tâm 542 (lệch 2 px, minor). |
| M2 code nhịp 4 | ĐẠT. Dòng dài nhất `if d + w < dist.get(v, 1e9):` kết thúc x 870 (24,0–30,75 s, mọi 0,25 s); mép trong thẻ x 893 → hở ≈ 22 px (≥ 12). Dòng sáng x 198–881: hở trái 12 px, phải 11–12 px (đo ở 1:1; sát ngưỡng, không còn chạm mép; chấp nhận, minor m7). Ba cụm sáng đúng thứ tự pop (25,25), if/continue (26,75), heappush (28,0), quay lại if/continue (29,25–30,5). |
| M3 nhịp 7 | ĐẠT. Hai nhãn tên "Dijkstra" và "A*" hiện cùng lúc ở 51,08 s (một khung 51,08 chỉ "Di", tâm 521 = khung chuyển, chấp nhận); từ 51,12 s cụm x 189–887 (tâm 538, lệch 2 px, dài hơn ≤ 1 px nên ghi minor m8), từ 52,9 s 189–889 (tâm 539). "A* 82 nút" tới ở ~52,4–52,8 s theo lời (nhãn A* đã có từ 51,1 s), cụm không còn lệch 473. Trong safe x 180–900. |
| m1–m4 | m1 (tiêu đề nhịp 3), m3 (lưới 5–6, khung mảnh), m4 (outro 70,5 s, tiêu đề 64,5 s): quét 24 khung/s tại 13,6–14,7; 38,5–39,6; 58,3–58,6; 64–64,8; 70,2–71,2: không còn khung nào lệch > 1 px, trừ: (a) 21,4–22,25 s dòng thứ tự đang gõ + nhãn số "4", "7" ở nút làm ink toàn khung tâm 545–549 (≈ 0,9 s, dòng chữ giữ chỗ 190–890 từ 22,33 s tâm 539,5): minor m2 còn sót; (b) 49,21–49,29 s cụm đang chuyển tâm 537,5–538,5 (2–3 khung). Nhãn "đích cách 9 bước" và "Python 3.9.6" in từ giữa ra nhưng đủ chữ ngay đầu nhịp (đã đủ ở 24,0 s và 36,5 s), đọc được trước chuyển cảnh: ĐẠT. |
| m5 | Còn: code 28 px (< 34), chỉ dòng 1–14. Chủ kênh quyết (đã ghi storyboard). |
| m6 | Còn, hiệu ứng riso có chủ ý. Không thấy chồng hình ngoài ý đồ. |

## Kỹ thuật (ffprobe/ffmpeg đo lại)
1080×1920, H.264 yuv420p, 24 fps (1794 khung), AAC 48 kHz stereo, 74,75 s: ĐẠT. ebur128 −14,0 LUFS, LRA 1,7, true peak −2,0 dBTP (≤ −1,5): ĐẠT.

## Hồi quy / nội dung
- Quét 4 khung/s toàn phim: tâm 539–540, trong x 180–900, trừ các khung đã nêu (21,5–22,0; 51,0–52,5 ở trên). Phụ đề khớp `subtitles_vi.srt` ở mọi khung đã xem (tâm 539,5; 2 dòng). Không thẻ rỗng.
- Số/thứ tự đúng ở mọi khung đã xem: A,C,B,D,E = 7; 55 vs 10 (đích cách 9); 92 vs 82 (cùng chi phí 25); h(A)=100 → 10 thay vì 2. Hiện "ví dụ giả định" và nguồn Sedgewick & Wayne đủ.
- Tấm hồng: không có pixel hồng trước 38,86 s (hồng đầu tiên ở 41,17 s ở khung đo); khung 38,83–38,9 chỉ là cắt cảnh, không thấy tấm quét. Giật tấm hồng 48,6–49,3 s vẫn là hiệu ứng riso (khung 49,21–49,25 hơi lệch tâm 537,5–538,5).
- Không nhấp nháy mạnh.
- Phạm vi quét thực tế: đã xem full-size/crop: poster, nhịp 4 (8 crop), nhịp 7 (6 khung), nhịp 3 (5 khung), 38,75–39,35 (10 khung) và 37 khung phiên 2 s ở độ phân giải 360 px (kết hợp đo ink 1080 px mọi 0,25 s).

## So với ALG-20 (để chủ kênh quyết, không chặn gate)
Đã đổi: giấy lạnh hơn, chữ in từ giữa ra, thêm khung lưới, hai nhãn cùng hiện. Vẫn trùng: engine riso, Be Vietnam Pro + JetBrains Mono, khuôn phụ đề, mực vàng, 104 BPM + "ka-chunk", kết một mực, outro. Mức trùng còn lại: trung bình ở vỏ (giấy khác chỉ vài đơn vị màu, người xem khó phân biệt); thấp-trung bình ở hình/bảng màu chính (cyan + hồng + tím vs navy + san hô). Nếu muốn tách thật: đổi tempo/khoá, khuôn phụ đề hoặc giãn lịch phát hành.

## Cần người nghe (chưa kiểm bằng tai)
Giọng Hải Đăng đọc "A*", "h", "g cộng h", "Dijkstra", "heapq", "OSRM", "Valhalla", "10x10" (`pronunciation.tsv` vẫn `ear?`); nhịp ngắt; nhạc không lấn lời; ba khoảng lặng 13,78–14,28 / 44,52–45,03 / 48,92–49,36. Mô tả/dòng ghi chú TTS thuộc publisher-prep.

---

# QA lần 1 (lịch sử)


**VERDICT: FAILED** — 0 blocker · 3 major · 6 minor. Không sửa video; chỉ báo lỗi. Sửa xong cần render lại và QA delta (poster, nhịp 4, nhịp 7).

## Kỹ thuật (đo lại thật bằng ffprobe/ffmpeg)
- 1080×1920, H.264, yuv420p (tv, bt709), 24 fps, AAC 48 kHz stereo; 74,75 s (≤ 100 s): PASS.
- ebur128: −14,0 LUFS, LRA 1,7, true peak −2,0 dBTP (≤ −1,5): PASS. volumedetect max −2,0 dB.
- Nhạc không lấn lời, ba khoảng lặng, foley, giọng TTS: **chưa nghe, chỉ có số đo; cần người nghe** (`pronunciation.tsv` vẫn `ear?`: A*, h, Dijkstra, OSRM, heapq, 10x10).

## Lỗi
| ID | Mức | Thời điểm | Mô tả | Đề xuất |
|---|---|---|---|---|
| M1 | **major** | `poster.jpg` (t 48,4 s) | Poster không có tiêu đề/chủ đề ("Ứng dụng bản đồ tìm đường ngắn nhất thế nào?"), không có nhãn "ví dụ giả định", không nói lưới 10x10. Chỉ có `f = g + h`, "A* mở 10 nút / Dijkstra 55 nút" và phụ đề "Cùng lưới đó…" (nói "lưới đó" khi chưa thấy lưới nào). Cùng kiểu lỗi poster ALG-20. Số 10 vs 55 không kèm hedge giả định, dễ đọc thành "A* luôn nhanh gấp 5 lần". | Dựng poster riêng (hoặc chọn khung khác) có tiêu đề + nhãn giả định + "lưới 10x10", không có phụ đề dở. |
| M2 | **major** | 23,9–31 s (nhịp 4) | Dòng code `if d + w < dist.get(v, 1e9):` kết thúc cách mép phải của thẻ code khoảng 6–9 px (đo trên crop 1:1; ngưỡng 12 px). Dòng sáng (highlight) cũng chạm hai mép thẻ. | Giảm cỡ/bớt thụt hoặc nới thẻ để hở ≥ 12 px; hoặc ngắt dòng. |
| M3 | **major** | 51,2–52,5 s (nhịp 7) | Cụm nhãn đối xứng chưa đủ: chỉ có nhãn "Dijkstra 92 nút" bên trái, nhãn "A* 82 nút" tới sau (gõ chữ "A* 82 nú" ở ~51,7 s); tâm cụm nhãn+lưới đo 473 (lệch 67 px so với 540) trong ~1,3 s. Cùng lỗi "cụm mới một nửa" của các tập trước. Sau 52,5 s cụm 190–890, tâm 540 và nằm trong 180–900: đạt. | Hiện hai nhãn cùng lúc (hoặc đặt chỗ trống cân bằng trước), không gõ nhãn phải sau nhãn trái. |
| m1 | minor | 14,5–14,75 s | Tiêu đề nhịp 3 đang gõ ("Dijk", "tổi"), căn mép trái, tâm ink 526–533; sau khi gõ xong căn đúng. Không chạm đồ thị (đã xem 14,0/14,25/14,5/14,7; gap ≥ 200 px): trễ 0,45 s hoạt động. | Có thể hiện nguyên dòng (fade) thay vì gõ. |
| m2 | minor | 20,75–22,0 s | Dòng thứ tự mở "A 0 → C 1 → B 3 → D 4 → E 7" đang gõ + nhãn số trên nút: ink 190–838–859, tâm 514–525 (lệch 15–26 px, ~1,3 s). Dòng hoàn chỉnh 190–890 đúng 540. | như m1 |
| m3 | minor | 31,0–33,2 s | Lưới nhịp 5 ở giai đoạn chỉ có chấm: ink 276–817, tâm 546,5 (lệch 6,5 px); nhãn "Lư" nửa chữ ở 31 s; nhãn "số nút phụ thuộc cách phá h" nửa chữ ở ~35,8 s. Khung sau khi đủ: tâm 540. | nhỏ; hiện nhãn trọn câu. |
| m4 | minor | 38,9–39,3 s; 64,25–64,75 s; 70,75–71,0 s | Chữ đang gõ lệch tâm (`f =` , "Đồ thị có trọng số" mới tới, outro). Ngắn, đã xem ở độ phân giải đủ. | |
| m5 | minor | 23,9–31 s | Code nhịp 4 cỡ 28 px (< 34 px của docs/04), chỉ dòng 1–14 của snippet (khai báo đồ thị + assert không hiện). Đọc được ở 1080 px, nhưng nhỏ trên điện thoại; đủ ý cho lời ("heappop", `if d > dist[u]`, `heappush` đều có và sáng đúng nhịp). Mục mở đã ghi, chủ kênh quyết. | |
| m6 | minor | 48,6–49,3 s | Giật tấm hồng lệch ~10 px ở khung đang chuyển (hiệu ứng riso có chủ ý, 2–3 khung); đường vàng chồng trong hàng ô tím nhìn rối ở 49,1 s. Nền mux xám hơn bản xem trước nhưng chữ vẫn đọc tốt. | |

## Khớp nội dung
- Số/thứ tự trên hình khớp script + `research/code/output.txt`: A 0→C 1→B 3→D 4→E 7, đường A-C-B-D-E = 7; 55 vs 10 (đích cách 9, cùng chi phí 9); 92 vs 82 (cùng chi phí 25; tường 8 ô: cột 8 ô); S-A-G h(A)=100 → 10, tối ưu 2; ô lưới đếm 0…55 và 1…10 đúng; số tạm nhịp 3 (4→3, D 6→4) hiện và bị thay đúng. PASS.
- Nhãn "Đồ thị và số là ví dụ giả định", "Cách mô hình hoá phổ biến (diễn giải)", "h = Manhattan (lưới 4 hướng)", "số nút phụ thuộc cách phá hoà", "Lưới có tường 8 ô (giả định)", "Chỉ nói về hai engine mã nguồn mở…" đều hiện đủ trước chuyển cảnh. Không địa danh/sản phẩm bản đồ thật; OSRM/Valhalla chỉ như script, không logo. PASS.
- Hình đúng nghĩa: quét 8 khung/s, không có pixel hồng trước 38,86 s (hồng đầu tiên ~39,9 s); ô xanh+hồng = tím đúng (nhịp 6: 10 ô tím nằm trong vùng xanh; nhịp 7: 82 tím + 10 ô xanh-only hàng cuối = 92). PASS.
- Phụ đề: 31 cụm, ≤ 2 dòng × 30 ký tự, khớp lời (chữ số), ngắn nhất 1,44 s, căn giữa 539–540 trên mọi khung. Cụm 23 kết bằng "," trong khi script có thể là ".": chỉ là dấu. PASS.
- Quy tắc người dùng: frame đầu đủ thông tin (tiêu đề, đồ thị đủ trọng số, hai dòng so sánh, nhãn giả định), không chip mã tập, số bằng chữ số, outro "Follow kênh và ấn thích…" + "Giọng đọc tạo bằng TTS (AI)" (tâm 539,5): PASS.
- Chữ nhỏ nhất ≈ 28–30 px (nhãn); không < 24 px. Nhãn nhịp 5 (bốn dòng dưới số đếm) hơi chật nhưng hở ≥ 12 px.
- Mô tả/publish: chưa có ở bước này (publisher-prep). `assets/LICENSES.md` đủ (Be Vietnam Pro, JetBrains Mono OFL, sample CC0, foley, VieNeu, engine riso): PASS.
- Bố cục tâm: tiêu đề, đồ thị nhịp 1, lưới, thẻ engine, tóm tắt, outro đo 539–540; cụm nhãn nhịp 7 neo 190 và 890, tâm 540, nằm trong 180–900 (chỉ lỗi M3 khi mới có một nhãn). Safe zone y 250–1470: đạt. Không nhấp nháy mạnh. Chồng hình ngoài ý đồ: không thấy (ngoài M2, m6).

## So sánh với ALG-20 (cùng style `risograph`, để chủ kênh quyết, không coi là blocker)
- Giống: cùng engine (`riso.js`), cùng font (Be Vietnam Pro + JetBrains Mono), cùng khuôn phụ đề (dải giấy, 40 px, xanh), cùng mực vàng #FFB511, giấy gần như nhau (#F6F1E6 vs #F4EEE2), cùng 104 BPM + "ka-chunk" khi tấm vào, cùng kết "một mực còn lại", cùng outro. Người xem lướt nhanh sẽ nhận ra cùng "họ".
- Khác: xanh cyan #0078BF (ALG-11) vs navy #3D5588 (ALG-20); hồng huỳnh quang #FF48B0 vs san hô #FF665E; nghĩa mực khác (hồng = A*, tím = ô cả hai mở; ALG-20: san hô = đổi chỗ); cấu trúc (lưới/đồ thị so sánh vs vòng băm/thanh); nhạc khác (Rê trưởng vibraphone/marimba/kalimba vs Rê thứ bass/guitar nylon).
- Mức trùng: trung bình-cao ở vỏ (khuôn, font, phụ đề, mực vàng, tempo), thấp-trung bình ở nội dung hình và bảng màu chính. Gợi ý nếu muốn tách: đổi tempo/khoá, đổi một mực nền (ví dụ chọn xanh cùng họ cho cả hai hoặc khác hẳn), hoặc cách giãn phát hành. Quyết định thuộc chủ kênh.

## Cần người nghe
Giọng Hải Đăng đọc "A*", "h", "g cộng h", "Dijkstra", "heapq", "OSRM", "Valhalla", "10x10"; nhịp ngắt; mức nhạc so với lời; ba khoảng lặng 13,78–14,28, 44,52–45,03, 48,92–49,36 (nội dung hình không có chữ mới ở các đoạn này; cần nghe xem có đúng chỗ lời nghỉ).
