# TREATMENT — IT-22 Kubernetes giải quyết bài toán gì? (Spreadsheet Film, dọc 1080×1920, 24 fps, 65,6 s)

## 0. Chọn style (bản dựng lại 2026-12-08)
Lý do dựng lại: chủ kênh yêu cầu, vì IT-21 (tập liền kề) cũng dùng swiss-motion. Bản cũ giữ ở `video-swiss-motion-v1/` và `exports-swiss-motion-v1/`.

Đã dùng ở IT-11…IT-24: iso-infographic, blueprint, hologram-hud, microgame, whiteboard, transit-map, game-show, ascii-crt, living-screencast, telestrator, assembly-line-diagram, circuit-board, dark-keynote, oscilloscope-math, sketchnote, swiss-motion, pictogram-motion, security-xray.

Ứng viên đã đọc STYLE.md:
| Style | Kết luận |
|---|---|
| `precise-mechanism` | Loại: mô hình 3D máy móc thật (bánh răng, mặt cắt, chùm tia), vượt khả năng dựng và không có "cơ cấu" thật cho Kubernetes. |
| `pip-simulation` | Loại: mô phỏng đám Pip 3D (three.js), thư viện không kèm mã demo; chi phí lớn, Pod thành "con vật" dễ gây hiểu nhầm. |
| `data-physical` | Loại: đòi số liệu thống kê thật làm vật thể và dòng nguồn trên hình; tập này không có số liệu. |
| `news-package` | Loại: khung 16:9, dải tin + mục nguồn, không hợp dọc và không có "tin". |
| **`spreadsheet`** | **Chọn.** Vẽ được bằng code thuần (Canvas 2D), không đòi tài sản/dữ liệu thật; "ô = điểm ảnh", "tô có điều kiện = luật chạy" khớp với đúng ý bài: mong muốn so với thực tế, một ô (Pod) mất rồi được thay. Thanh công thức "nói" lời, cuộn bảng là máy quay. Chữ nhỏ đọc được vì ô và chữ vẽ lớn. |

So với DEMO.md (Simpson's paradox, "The Hidden Column"), khác ≥ 4/6 mục DIRECTOR §11:
1. **Cấu trúc**: demo = nghịch lý thống kê (số tổng → mở cột ẩn → đảo chiều); IT-22 = một bài "định nghĩa + vòng lặp": ví dụ giả định → khái niệm → mong muốn 3 → Pod → controller xoá/tạo → Scheduler → Service → giới hạn → câu chốt. KHÁC.
2. **Mở đầu**: demo = cận cảnh một ô công thức, gõ `=AVERAGE`; IT-22 = khung rộng đủ thông tin (3 Pod, một ô bị ✗, câu hỏi), không gõ gì. KHÁC.
3. **Cảnh đặc trưng**: demo = pull-out 700 ô thành bức tranh + pivot ô bay; IT-22 = ô Pod bị xoá (hộp đỏ → trống) rồi Pod mới nhảy từng ô lên chỗ trống. KHÁC.
4. **Đường máy quay**: demo = zoom 283 % → 36 % (kéo ra lớn); IT-22 = cuộn dọc theo trang 11 hàng (trượt chậm, giật nhanh, cuộn dài ngược lại), một cú đẩy 1,04× rồi lùi, không kéo ra xa. KHÁC.
5. **Kết**: demo = thang màu tràn cả sheet + ô gộp thẻ kết; IT-22 = cuộn dài về đầu sheet, ba Pod đủ, nhãn TTS. KHÁC.
6. **Nhạc**: cùng Đô trưởng 120 BPM, nhạc cụ gõ (marimba/xylophone/glockenspiel + kick/bass); khác ở chỗ KHÔNG có trống kit, hai khoảng lặng thật (36,0–37,25 gần lặng khi Pod bị xoá; 55,875–56,125 im hẳn). GẦN GIỐNG.
→ 5/6 khác.

## 1. Ba cấu trúc ứng viên
A. Cuộn dọc qua 7 trang của một sheet, mỗi nhịp một trang (chọn): hợp "một sheet, nhiều khối", cuộn là chuyển cảnh do chính bảng làm.
B. Một khung cố định, ô đổi nội dung tại chỗ: đơn điệu, khó giữ nhãn đứng yên.
C. Zoom xa–gần như demo: phải bỏ cỡ chữ ≥ 30 px khi zoom ra → loại.

## 2. Logline và vòng cung
Một bảng tính 3 cột (3 máy): bảng "khai báo" 3 Pod, một ô mất, controller xoá hẳn rồi tạo ô mới, Scheduler đặt vào chỗ trống; kết bằng cuộn về đầu bảng với đủ 3 Pod. Mở: câu hỏi (khung 0 đủ thông tin). Ngoặt: ô đỏ ✗ bị xoá (36,25 s, gần lặng). Kết: cuộn dài về đầu sheet.

## 3. Benchmark
Học: video "mọi thứ trong một bảng tính" — ô là điểm ảnh, thanh công thức làm lời thoại, tô theo luật, chữ lớn, nhịp gõ → Enter. Không lấy: giao diện hay màu của phần mềm bảng tính có thật, bố cục trang của bất kỳ kênh nào.

## 4. Hình dùng chung
- Khổ 1080×1920. Cột A–C = node 1–3, mỗi cột 200 px, vùng ô x 240–840 (tâm 540). Bên trái gutter số hàng (x 180–240), bên phải thanh cuộn (840–900): đối xứng quanh 540, chữ trong x 180–900. Hai dải xám x < 180 và x > 900 là vỏ phần mềm, chỉ có hình, không chữ.
- Hàng 1 đóng băng = cờ "Ví dụ giả định" suốt phần ví dụ (0 → 50,25 s), rồi bị xoá.
- Thanh công thức (x 180–900, y 262–330): hiện nội dung của ô đang chọn, gõ từng ký tự từ lúc nói, Enter thì ô nhận giá trị. Chữ gõ dở mọc từ mép trái cố định theo bề rộng chữ cuối (tạm thời; ghi trong storyboard).
- Màu: indigo = Pod đang chạy, lime = Pod mới tạo, đỏ = bản biến mất (chỉ trước 36,25 s), amber = ô nổi (dòng replicas, node được xét), xanh dương = khung tham chiếu vòng lặp, mực = vòng chọn + thanh. Không quá 5 màu việc.
- Chữ: Inter (OFL) 500–800; chữ nhỏ nhất 30 px (số hàng); phụ đề 40 px trong "ghi chú ô" vàng nhạt, ≤ 2 dòng × 30 ký tự, y ≤ 1440.

## 5. Danh sách cảnh (giờ theo timeline.json / words.json)
| Nhịp | Giờ (s) | Trang | Khung | Máy quay | Vì sao |
|---|---|---|---|---|---|
| 1 | 0–7,3 | P0 | rộng, đủ chữ + 3 Pod, một ô ✗ | đẩy 1,04× chậm từ 0,5 s, lùi ở "Kubernetes" | nhấn vào ô mất rồi mở ra |
| 2 | 7,3–14,4 | P0 | tiêu đề, 4 dòng, "node = máy trong cụm", nhãn node | tĩnh | đọc danh sách đúng từ nói |
| 3 | 14,4–22,5 | P1 | desired state, "3 bản sao" cỡ lớn, thẻ YAML, dòng replicas tô amber | trượt chậm 0,75 s sang P1 | "3" là điểm nhấn |
| 4 | 22,5–29,5 | P2 | POD, thanh Deployment, 3 nét nối | giật nhanh 0,375 s | vào đề tài mới |
| 5 | 29,6–38,4 | P2 | CONTROLLER, khung vòng lặp xanh, ô ✗ → xoá → Pod mới | tĩnh | cảnh ngoặt |
| 6 | 38,4–43,6 | P3 | Scheduler xét 3 node, Pod nhảy vào ô trống, các ô "đầy" gạch chéo, Pod chờ | trượt 0,75 s | nêu giới hạn |
| 7 | 43,6–50,0 | P4 | Pod tạm thời bị thay lần lượt, Service đứng yên | giật nhanh | |
| 8 | 49,75–56,0 | P5 | điều phối + container runtime | trượt | |
| 9 | 55,9–61,0 | P6 | im lặng 0,25 s, thanh mong muốn / thực tế (còn hở 24 px mỗi bên) | giật nhanh | "gần" không phải "bằng" |
| 10 | 60,9–65,6 | P0 | cuộn dài ngược về P0, 3 Pod, nhãn TTS giữ ≥ 2,8 s, phụ đề outro | cuộn dài 1 s | kết vòng |

## 6. Cue map
120 BPM (nốt móc kép 0,125 s). Mọi mốc hình lấy từ `timeline.json` (K, snap 0,125 s). Gõ bắt đầu đúng từ nói; Enter sau 0,3–1,2 s (14–38 ký tự/s). Không gõ khi máy quay đang chạy (kiểm bằng code lúc dựng).

## 7. Bảng âm thanh
| Đoạn | Nền | Foley | Nhạc |
|---|---|---|---|
| P0 | tiếng phòng nhỏ | phím gõ, Enter | hat + marimba thưa |
| P1–P2 | — | phím, nhảy ô, tô ô | + kick; + bass, xylophone (P2) |
| 36,0–37,25 | — | tiếng xoá | gần lặng (chỉ một nốt marimba) |
| 37,25 | — | thunk khi Pod mới hiện | vào đủ + glock |
| P3–P5 | — | tô ô, nhảy ô, thunk Pod thay | đủ lớp |
| 55,875–56,125 | — | không | im hẳn |
| P6 | — | | kick + bass + glock; nốt sine trượt theo thanh "thực tế" |
| Kết | — | | hợp âm Đô, marimba + glock |
Nhạc ≈ 14,0 dB dưới lời (RMS khi có lời), duck −6 dB; mẫu nhạc CC0 (VCSL).

## 8. Phụ đề và chữ
Ghi chú ô vàng nhạt, viền mực, tam giác đỏ góc trên phải, căn giữa theo nét mực; cụm liền nhau không đóng/mở lại hộp, chỉ đổi chữ. Số bằng chữ số (3). Câu outro "Follow kênh và ấn thích để không bỏ lỡ video mới!" cháy vào hình và `.srt`.
