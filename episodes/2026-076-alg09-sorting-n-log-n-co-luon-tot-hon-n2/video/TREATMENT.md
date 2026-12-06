# TREATMENT — ALG-09 "Sorting O(n log n) có luôn tốt hơn O(n²)?" (Lemo-Opuscar, style `swiss-motion`, 1080×1920, 24 fps)

Viết trước khi mở DEMO.md (DIRECTOR §4). Thư viện trên máy này không có `styles/swiss-motion/demo/` (chỉ STYLE.md, DEMO.md, style.json), nên engine (`engine.js`) viết riêng theo STYLE.md §10. Lời đọc cố định: `assets/audio/vo.vi/vo.json` 79,33 s (gồm outro) + giữ khung cuối 1,0 s = phim 80,33 s.

## 1. Ba cấu trúc ứng viên
**A. "Chương trình hai thuật toán" (chọn).** Mỗi nhịp lời đọc là một tờ giấy trên cùng lưới 12 cột × 720 px (x 180–900). Chữ flush-left, số khổng lồ cạnh ghi chú nhỏ, thanh có khối lượng (độ dài tỉ lệ số phép so sánh). Ngoại lệ (tín hiệu cam, duy nhất một thứ mỗi lúc): cặp kề nhau đứng sai chỗ, con trỏ dừng ở `break`, thanh 250.099 chạy tuyến tính không bám nhịp, khe giữa hai đường cong, bên thắng của mỗi cặp ở nhịp tóm tắt. Chuyển tờ = lau giấy từ dưới lên có dao ở mép.
**B. "Bảng tin thời gian".** Lưới 24 hàng, mỗi hàng một nhịp. Loại: nhịp có 16 s (nhịp 8) làm hàng quá cao, và dễ thành đồ thị.
**C. "Poster quay 90°".** Một poster dữ liệu quay ngang. Loại: quá gần demo (xoay 90° và dừng) và chữ xoay khó đọc.
**Chọn A**: thông tin đầy đủ ngay khung đầu; mỗi tờ khớp một ý của lời đọc; lau giấy giữ chữ ở vị trí cố định (không zoom vào thông tin chưa hiện).

## 2. Logline và cung
*Số phép so sánh không chỉ phụ thuộc Big O mà phụ thuộc cả hình dạng dữ liệu: 1.000 số gần như đã sắp xếp, insertion sort (O(n²)) cần 1.000, merge sort 4.933.*
Setup (0–11 s): hook đủ số. Giải thích (11–32 s): một phép so sánh là gì, insertion dừng sớm, merge luôn ~½ n lg n. Bước ngoặt (32 s, sau lặng thật): xáo trộn 1.000 số, 250.099 so với 8.705. Mở rộng (42–52 s): Big O, bảng n nhỏ. Lặng thật thứ hai (52,5 s) rồi "số so sánh không phải mọi chi phí": Python, Java. Kết (69–80 s): hai cặp số quay lại; lưới trống; câu outro.

## 3. Benchmark
Học: poster chữ Zurich thập niên 1950–70 (lưới mô-đun, flush-left, tương phản cỡ chữ cực đoan) và cách hệ nhận diện chữ động bám nhịp. Không học: bố cục cụ thể của poster nào; không dùng Helvetica/Akzidenz.

## 4. Danh sách cảnh (tờ)
| Tờ | Giờ | Cỡ cảnh / máy | Vì sao |
|---|---|---|---|
| P1 hook | 0–10,9 | khoá, full | đủ thông tin từ khung 0 (tiêu đề, hai số khổng lồ, hai thanh, băng 1.000 ô, chú thích) |
| P2 định nghĩa | 10,9–17,4 | khoá | hai thanh = hai phần tử; đường cam = một lần hỏi thứ tự; "1" là đơn vị đếm |
| P3 insertion | 17–26,7 | khoá | code trọn khung (11 dòng, 30 px) + băng 10 ô: lùi hai bước, dừng; rồi quét 9 lần hỏi |
| P4 merge | 26,3–32,1 | khoá | 5 tầng chia đôi (dao) rồi trộn lại; `4.932 ≈ 1/2 n lg n` |
| P5 ngẫu nhiên | 31,7–42,5 | khoá | băng xáo trộn tuyến tính; số đếm lên tuyến tính; thanh cam dài so với sợi 8.705 |
| P6 Big O | 42,1–46,3 | khoá | hai đường cong tách xa; khe cam |
| P7 n nhỏ | 45,9–52,9 | khoá | thanh 18,98 / 15,72 và 71,65 / 45,72; băng gần đúng thứ tự |
| P8a Python | 52,5–66 | khoá | thanh lai (đen | gạch chéo) → run tự nhiên → một run → binary insertion co 8→1 |
| P8b Java | 65,6–69,5 | khoá | mảng đen có ba đoạn nhỏ gạch chéo |
| P9 tóm lại | 69,1–76,4 | khoá | câu chốt + hai cặp thanh (mỗi cặp một thang) |
| P10 kết | 75,9–80,3 | khoá | lưới trống sau dao cắt, câu outro từng từ, nhãn TTS |
Máy: không zoom, không pan; chuyển động lớn duy nhất là lau giấy 10 lần (0,42 s). Ghi chú: tuy STYLE đề xuất vài kiểu máy, phim chọn khoá để chữ nhỏ (≥ 30 px) luôn đọc được trên điện thoại.

## 5. Cue map
Tempo **90 BPM** (1 phách = 16 khung; móc kép = 4 khung), D thứ: Dm | Bb | F | Am. Mốc hình gắn vào từ trong `words.json` (`prepare.py`, bảng A). Phụ đề: nhãn bảo tàng (giấy trắng, vạch mực 2 px phía trên, chữ flush-left, hợp nét mực căn 540), ≤ 2 dòng × 30 ký tự, ≥ 1,5 s.
Nhạc: vibraphone hai nốt + hat (P1) → + bass pizz (P2–3) → + kick (P3–4) → marimba + glockenspiel (P4) → **lặng thật 31,70–32,00** → P5 đầy dàn, glockenspiel khi số chạm 250.099 → P6 thưa → P7 đầy → **lặng thật 52,52–52,82** → P8–9 đầy nhất → P10 tan, một nốt upright.

## 6. Bảng âm thanh
| Đoạn | Foley | Nhạc |
|---|---|---|
| P1 | clack chữ, thunk số, vạch dưới số "tss" | vibraphone + hat |
| P2 | clack từng dòng, tss đường cam, thunk "1" | + bass |
| P3 | dao khi tô code, tick mỗi lần hỏi, snap mỗi lần đổi chỗ | + kick, marimba |
| P4 | dao từng tầng, snap khi trộn | đầy |
| P5 | sine trượt theo số đang chạy (ngoại lệ duy nhất "hát") | đầy |
| P6–7 | tss vẽ đường cong, snap khi thanh hạ cánh | thưa → đầy |
| P8–9 | dao từng run, tick binary | đầy nhất |
| P10 | dao khi lưới trống, clack từng từ outro | tan |
Mọi chuyển tờ: giấy trượt + snick dao. Nhạc ≈ 14 dB dưới lời, duck −10 dB (nhạc) / −6 dB (foley); −14 LUFS.

## 7. Phụ đề và tiêu đề
Archivo (OFL, có đủ tiếng Việt), một họ cho toàn phim; **ngoại lệ có chủ ý: khối code dùng IBM Plex Mono** (code cần đều ký tự; OFL). Tiêu đề là khối flush-left tự co để dòng dài nhất = 720 px, nên nét mực căn đúng x=540.

## 8. Đối chiếu với DEMO.md (đọc SAU treatment; DIRECTOR §11)
| Mục | Demo (Five Rules for a Poster) | Phim này | Khác? |
|---|---|---|---|
| Cấu trúc | năm luật dựng một poster, poster là bản nhạc | hai thuật toán so sánh trên cùng lưới, kể bằng số liệu | khác |
| Mở đầu | vạch đỏ cắt ngang, lưới mọc ra | hook tĩnh đủ thông tin (số khổng lồ) | khác |
| Cảnh đặc trưng | vòng tròn đỏ phá lưới; poster = score | cặp đứng sai chỗ + thanh 250.099 chạy tuyến tính; thanh mang khối lượng | khác |
| Máy | spread khoá, xoay 90°, kéo xa tường poster | khoá + lau giấy, không xoay | khác |
| Nhạc | motorik 120 BPM, A dorian, saw arpeggio, score chung dữ liệu | 90 BPM, D thứ, vibraphone/marimba + bass pizz + kick/hat; không dùng dữ liệu chung | khác |
| Kết | thẻ cuối, poster hero | lưới trống sau dao, câu outro | khác |
Khác 6/6 (giữ chung: palette giấy–mực–một màu tín hiệu và nguyên tắc ease/dao của STYLE).
