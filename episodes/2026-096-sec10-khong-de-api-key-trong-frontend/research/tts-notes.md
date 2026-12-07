# TTS notes — SEC-10 (2026-12-07)

Lệnh: `scripts/tts/tts.sh scripts/tts/render.py episodes/2026-096-sec10-khong-de-api-key-trong-frontend --voice "Hải Đăng" --outro --verify 3`
Đầu vào: script.vi.md v1.1 (fact-check PASSED; delta check VO sau), pronunciation.tsv (8 thuật ngữ, không có số trong VO).

## Thời lượng (vo.json, gap 0,3 s)
| Nhịp | Bắt đầu (s) | Dài (s) | Kế hoạch script |
|---|---|---|---|
| 1 | 0,00 | 7,2 | 0–7 |
| 2 | 7,50 | 4,3 | 7–19 |
| 3 | 12,12 | 9,4 | 19–30 |
| 4 | 21,78 | 7,2 | 30–42 |
| 5 | 29,28 | 6,9 | 42–53 |
| 6 | 36,46 | 7,1 | 53–63 |
| 7 | 43,88 | 6,6 | 63–72 |
| 8 | 50,74 | 7,9 | 72–82 |
| outro | 59,26 | 2,8 | cố định |

VO kết thúc ≈ 58,6 s (mục tiêu ≤ 82 s: đạt, dư ≈ 23 s). Tổng cả outro 62,06 s (≤ 88 s: đạt). Mốc kế hoạch trong script (cột 2) lệch nhiều: phải dựng lại theo mốc này (dùng align.py). Nhịp 2 chỉ 4,3 s trong khi kế hoạch hình 12 s.

## ASR (Whisper language=en, carrier câu ngắn) — PASS không thay việc nghe
| Thuật ngữ | Biến thể thử | Kết quả | Dùng (cột tts) |
|---|---|---|---|
| API key | 2026-12-07 (người nghe yêu cầu API đọc "ây-pi-ai"): "ay pee eye key" nghe ra "IPI key" (key đúng; cụm FAIL), "ay pee eye, key" FAIL, "a p i key" FAIL; riêng "API": "ay pee eye" PASS, "a p i" PASS, "A P I"/"A, P, I"/"ay pee ai" FAIL. (Trước đó "A P I key" PASS, "API key" FAIL) | ASR chỉ gợi ý | ay pee eye key |
| OWASP | "OWASP" (OVCAP RSV), "oh wasp" (OWASD), "O W A S P", "oh-wasp", "owasp" (OAuth), "oh wosp", "oh waasp" đều FAIL | FAIL | oh wasp (gần nhất) |
| ASVS | "ASVS" PASS; "A S V S" (SVS) FAIL; "ay ess vee ess" FAIL | PASS | ASVS |
| JavaScript | "JavaScript", "Java Script" PASS | PASS | JavaScript |
| server, build, frontend | PASS | PASS | server, build |
| file | "file" nghe ra "files" (coi PASS); "a file" FAIL | PASS? | file |
| key | nghe ra "keys" (coi PASS) | PASS? | key |

Ghi chú render: ASR tiếng Việt trong --verify báo lệch ở "A P I key" (nhịp 1), "oh wasp ASVS key" (nhịp 3), "key" (nhịp 5, 7: nghe ra "khi"/"ký") — ASR Việt không hiểu từ Anh nên chưa kết luận sai; nhịp 7 chọn seed 1 (vẫn lệch ở 3 "key"). NGHE KỸ: key ở nhịp 5, 7.
Chưa dùng phiên âm Việt cho từ nào; OWASP chưa có biến thể PASS.

## Sửa phát âm API 2026-12-07
Người nghe yêu cầu "API" đọc kiểu Anh (ây-pi-ai). Cột tts: "A P I key" -> "ay pee eye key" (status vẫn ear?). Chỉ nhịp 1 có "API" (tts_text); nhịp khác giữ nguyên wav. Tổng hợp lại riêng nhịp 1 (lib.synth, seed 0/1/2 thử; ASR-vi: seed 0 nghe "api" + nhưng/những, seed 1 "ipa", seed 2 "api"+key/ký; chọn seed 0), không chạy render.py cả tập.
Độ dài nhịp 1: 7,20 s -> 7,36 s, cắt đuôi còn 7,30 s (fade 8 ms); khoảng lặng sau nhịp 1 = 0,20 s (thay 0,30) để mọi nhịp sau giữ nguyên mốc: start 0 / 7,5 / 12,12 / 21,78 / 29,28 / 36,46 / 43,88 / 50,74 / outro 59,26; tổng 62,06 s. Whisper-vi nghe nhịp 1: "API key" (nguyên cụm). NGHE: API có ra "ây-pi-ai" không, key không thành "kê".
