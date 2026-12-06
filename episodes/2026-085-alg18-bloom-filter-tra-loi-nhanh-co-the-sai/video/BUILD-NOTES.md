# BUILD-NOTES — ALG-18 (bauhaus-shapes, 1080×1920, 30 fps, 78,76 s)
Dựng lại: `sh video/build.sh` (~4 phút, 2365 khung; không render lại lời đọc). Sau build: `LOUDNORM_TP=-2.5 python3 scripts/loudnorm.py exports/alg18-…vi.mp4` (đã chạy: −14,1 LUFS, LRA 2,2, true peak −2,2 dBTP).
- Đổi style security-xray → bauhaus-shapes (lý do ở TREATMENT). 30 fps theo STYLE.md. Jost thiếu tiếng Việt → Be Vietnam Pro + JetBrains Mono.
- check_center: lệch 0,00 px mọi khung (chữ, thẻ, mảng, chip, phụ đề). check_layout: chồng 0, ngoài vùng 0, sát < 12 px: các cặp dòng cùng một khối chữ (đoạn nguồn Bigtable/Cassandra 6–10 px, ghi chú 7 px) — khoảng cách dòng, không phải hai khối.
- Ô bật "nảy" 12% ở khoảnh khắc đặt bit (chạm viền ô bên cạnh ~1 px, ý đồ). Chấm dò nằm sát đỉnh ô (ý đồ).
- Phụ đề ngắn nhất 1,42 s ("khi ta chỉ thêm phần tử."); còn lại ≥ 1,5 s.
- Mục mở: thẻ nguồn nhịp 7 dài so với 6 s; code might_contain xuống dòng trong ngoặc (thụt 8 cột); hàng 4 bit ghi 15.08%/14.69% (output.txt) thay vì 15.1%/14.7%.

## Sửa theo qa.md (2026-12-06)
- M1: thẻ Cassandra rút gọn (55,4–60,3 s; hở chữ–viền ≥ 30 px, lh 48); M2: thẻ nguồn nhịp 2 từ 10,4 s, thẻ phán quyết kèm chữ ngay (11,59 / 12,53 s); M3: khung "phép đo riêng" (số 2 + chú thích + đĩa hiện cùng lúc 65,01 s), chip an/binh đổi chỗ theo nhịp 3.
- m1: binh/chi đặt sớm, chuỗi bit hiện ≈19,5 s giữ ≥1,2 s; m5: k1/k2 nhịp 6 hiện 41,5 s; "(xấp xỉ)" hiện 52,85 s; đĩa nhịp 6 dời x=811; nhãn "(hình minh hoạ)" ba SSTable; nhãn giả định nhịp 9 cỡ 32. Loudnorm chạy lại: −14,1 LUFS, LRA 2,2, TP −2,2.
- check_layout: chồng 0, ngoài vùng 0, sát <12: 0 (còn đúng 12 px hai dòng nhãn giả định nhịp 1).

## Sửa QA lần 2 (2026-12-06)
- M1 (nhịp 7): thẻ nguồn rút gọn. Bigtable `Bigtable: Bloom filter tuỳ chọn, giảm số lần đọc đĩa` (52 ký tự, hiện 54,9 s); Cassandra `Cassandra (docs): xác suất sai mặc định 0.01 (0.1 với LCS)` (59 ký tự, hiện 55,35 s); tổng 111 ký tự trong ~5,0 s ≈ 22 ký tự/s. Mỗi thẻ 2 dòng, cỡ 30, hở chữ–viền ≥ 24 px, thẻ 190–890 tâm 540. Chi tiết "0.01 cần ~3 lần bộ nhớ so với 0.1", OSDI 2006, locality group chuyển sang publish.md. Loudnorm chạy 1 lần (TP −2,5): −14,1 LUFS, LRA 2,2, TP −2,2.
