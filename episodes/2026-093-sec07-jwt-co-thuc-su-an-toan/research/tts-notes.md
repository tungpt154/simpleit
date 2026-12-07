# TTS notes — 2026-093 (đo 2026-12-07, Hải Đăng, `render.py --outro --verify 3`)

Script v1.1. VO kết thúc 66,24 s; outro 66,84–69,64 s; tổng 69,64 s (mục tiêu VO ≤ 82, tổng ≤ 88: đạt, dư ~15 s VO).
Lưu ý: tập có "đã ký/ nêu hedge" đầy đủ; nhịp 9 nằm ở 61,44–66,24 s, không cần cắt chữ. Phần VO sửa m1/m4 đã nằm trong bản đo này.

| Nhịp | Kế hoạch | Bắt đầu | Kết thúc | Dài (s) | ASR-vi lệch (seed) |
|---|---|---|---|---|---|
| 1 | 0–8 | 0,00 | 6,16 | 6,16 | JWT (s0) |
| 2 | 8–22 | 6,46 | 18,22 | 11,76 | JWT x2, "giấu" (s1) |
| 3 | 22–29 | 18,52 | 24,36 | 5,84 | OWASP (s1) |
| 4 | 29–38 | 24,66 | 31,54 | 6,88 | "sửa" (s2) |
| 5 | 38–45 | 31,84 | 37,36 | 5,52 | không |
| 6 | 45–52 | 37,66 | 43,10 | 5,44 | "chữ ký"→"trước khi" (s0) |
| 7 | 52–63 | 43,40 | 51,16 | 7,76 | "hạn"→"hạ" (s0) |
| 8 | 63–74 | 51,46 | 61,14 | 9,68 | OWASP→"owasd" (s1) |
| 9 | 74–82 | 61,44 | 66,24 | 4,80 | "xong"→"song" (s1) |
| outro | | 66,84 | 69,64 | 2,80 | không |

## ASR-en từng thuật ngữ (en_check.py, carrier tiếng Việt, Whisper language=en)
| Thuật ngữ | Biến thể | Kết quả |
|---|---|---|
| JWT | "JWT" | FAIL (JVCapti) |
| JWT | "J W T" | FAIL (JV-Capti) |
| JWT | "J, W, T" / "J W T token" | FAIL |
| JWT | "jot" | FAIL |
| JWT | "jay double-u tee" | PASS — CHỌN (cột tts) |
| JWT | "jay dub tee" | PASS |
| OWASP | "OWASP", "O W A S P", "O wasp", "Owasp", "oh wass p", "O wasp project" | FAIL |
| OWASP | "oh wasp" | FAIL (nghe ra OWASD; gần nhất) — CHỌN, ear? |
| token | token | PASS |
| Python | Python | PASS |

Trong render (ASR-vi nội bộ) "jay double u tee"/"oh wasp" bị so với "jwt"/"owasp" nên báo lệch: đó là hệ quả của cột tts, không phải lỗi.
Cần người nghe: OWASP (nhịp 3, 8) kỹ nhất; JWT (nhịp 1, 2 x2) có thật là "jay double-u tee"; token, Python nghe lướt.
