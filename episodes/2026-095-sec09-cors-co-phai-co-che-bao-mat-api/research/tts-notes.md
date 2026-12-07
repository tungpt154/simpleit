# TTS notes SEC-09 (2026-12-07)
Lệnh: `scripts/tts/tts.sh scripts/tts/render.py episodes/2026-095-... --voice "Hải Đăng" --outro --verify 3`. Output: `assets/audio/vo.vi/` (beat_*.wav, vo.vi.wav/mp3, vo.json). Log: `research/render.log`, `research/en_check*.log`.

## Cập nhật 2026-12-07 (sửa API/curl, xem video/BUILD-NOTES.md): VO kết thúc 73.14 s, outro 74.04–76.84, tổng 76.84 s. Nhịp 1/6/8 tổng hợp lại; bảng dưới là bản đầu.

## Thời lượng (bản đầu): VO kết thúc 72.82 s (mục tiêu ≤ 82), outro 73.72–76.52, tổng 76.52 s (≤ 88). Đạt, không cắt.
| Nhịp | start | end | dài |
|---|---|---|---|
| 1 | 0.00 | 6.24 | 6.24 |
| 2 | 6.54 | 14.70 | 8.16 |
| 3 | 15.00 | 24.60 | 9.60 |
| 4 | 24.90 | 32.42 | 7.52 |
| 5 | 32.72 | 42.00 | 9.28 |
| 6 | 42.30 | 51.90 | 9.60 |
| 7 | 52.20 | 61.08 | 8.88 |
| 8 | 61.38 | 72.82 | 11.44 |
| outro | 73.72 | 76.52 | 2.80 |
(vo.json có nhịp giả "401" dài 0 s: render.py đọc nhầm dòng bảng phát âm trong script; vô hại, bỏ qua.)

## ASR-en từng thuật ngữ (carrier ngắn; ASR rất nhiễu)
| Thuật ngữ | Cột tts | Kết quả | Ghi chú |
|---|---|---|---|
| CORS | cors | không PASS chuỗi | "CORS" -> C-U-R-S/Cores; "cors" -> "Cores" (đúng âm); "C O R S" COGS, "course" COS, "sea oars" FAIL. Verify trong video: cos/cause/cores. NGHE KỸ NHẤT |
| API | ay pee eye (sửa 2026-12-07; cũ a p i) | PASS | từ điển chung ép "ây-pi-ai" (kiểu Việt) nên phải ghi đè; "A P I" FAIL (APE) |
| curl | cur l (sửa 2026-12-07; cũ curl bị TTS đánh vần) | cur l/curr l PASS; cur-l, ker l, cur el, kurl command FAIL | CLEAR/KIL/CURL/curve; kerl, C U R L, girl, curls FAIL. NGHE KỸ |
| GET | get | FAIL | nghe ra GIT/GAT/"ghét"; chỉ "get request" PASS. NGHE KỸ (nhịp 4) |
| preflight | preflight | PASS (carrier); verify nhịp 5 "pre fly" | "pre flight" cũng PASS; NGHE |
| origin | origin | PASS | "or i gin" FAIL |
| token, JavaScript, Authorization, header, Python, demo | nguyên chữ | PASS | |
| app.example / other.example | app example / other example | PASS | "example" đơn FAIL (Xsample) |
| 401 | bốn trăm linh một | theo SEC-04 | |
Không dùng phiên âm Việt cho từ Anh nào (ngoại trừ không có). Tất cả status `ear?`.

## Sửa API/curl 2026-12-07
Biến thể curl thử trong câu nhịp 1 (seed 0): curl 6,08 s (Whisper-vi nghe "cơ" = đánh vần), cur l 6,16 s (nghe "color", một từ), curr l 6,40 s, ker l 6,48 s ("cơ lờ"). Chọn `cur l`. API `ay pee eye`: Whisper-vi nghe "API" (nhịp 1, 8), "IPI" (nhịp 6). Nhịp đổi: 1, 6, 8; còn lại giữ nguyên wav.
