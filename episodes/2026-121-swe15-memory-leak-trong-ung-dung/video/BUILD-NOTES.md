# BUILD-NOTES — SWE-15 (brick-toy 2D plan view, 1080×1920, 24 fps, 68,13 s; font Nunito)
Dựng lại: `cd video && WORKERS=3 sh build.sh` (≈ 3 phút; chạy nền). Loudnorm một lần trong `tools/finalize.py`: −14,1 LUFS, peak mẫu −2,1 dBFS.
## Đã kiểm
- `check_center`: mọi khối chữ/khung khai ctr=540 lệch 0,00 px (nét mực, mọi khung không đang chuyển máy). Đo lại trên mp4 cuối: huy hiệu, thẻ tiêu đề, thẻ code, thẻ "2000", thẻ vàng nhịp 8, thẻ "leak", thẻ outro, viên phụ đề đều tâm 539,5–540 px (khung 3,5 · 9,5 · 43,5 · 56,5 · 62,9 · 65,8); chữ nét mực tiêu đề, huy hiệu, "leak", phụ đề, outro, thẻ vàng: 539,5–540.
- `check_layout --step 0.1`: chồng 0, ngoài vùng an toàn 0, sát < 12 px 0 (62 khung đang chuyển máy bỏ qua).
- `prepare.py`: assert chữ Whisper tại từng chỉ số, phụ đề ghép = lời đọc, ≤ 2 dòng × 30 ký tự, mọi cụm ≥ 1,5 s (cụm đầu nhịp 1 "Xem ví dụ…" nối sát cụm sau vì hở 0,04 s không đủ).
## Lệch / mở
- Không phải 3D (TREATMENT §1). Code 30 px Inconsolata trong thẻ 744 px (nền thẻ vượt x 180–900 mỗi bên 12 px; chữ trong vùng). Không có khoảng lặng digital-zero (lời đọc không có khoảng nghỉ dài). Chưa nghe toàn phim.
- Số gạch trong khay (48 / 96 / 12 vs 2) là hình minh hoạ, không mang số liệu.

## Sau QA 2026-12-10
- Font Nunito thay Fredoka (dấu chồng đúng, kiểm phóng nearest-neighbor ở hook, phụ đề nhịp 5, outro). Nhịp 3 thành hai cột đối xứng (350/730). `tools/check_group.mjs` đo tâm cụm hình chính (gạch/khay/thẻ) mỗi nhịp; 540 ở mọi nhịp (nhịp 3 hình 542,5 do vòng xanh; pixel mp4 539,5).
- TTS render lại với `dict` đọc "D I C T": tổng lời đọc 67,00 s. Kéo ra cuối ×0,8.
