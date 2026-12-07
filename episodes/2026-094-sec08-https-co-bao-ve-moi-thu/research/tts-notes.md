# TTS notes — SEC-08 (2026-12-07)

Lệnh: `scripts/tts/tts.sh scripts/tts/render.py episodes/2026-094-sec08-https-co-bao-ve-moi-thu --voice "Hải Đăng" --outro --verify 3`
Output: `assets/audio/vo.vi/` (beat_01..08.wav, vo.vi.wav/mp3, vo.json). Từ điển tập: `pronunciation.tsv`.

## Thời lượng
VO kết thúc 63,66 s (mục tiêu ≤ 82 s), tổng gồm outro 66,46 s (≤ 88 s). Không cắt chữ nào.

| Nhịp | start (s) | dài (s) | seed | ASR-vi còn lệch |
|---|---|---|---|---|
| 1 | 0,00 | 7,12 | 0 | t l s/tls, h t m l/html, minh/mình |
| 2 | 7,42 | 9,28 | 0 | h t t p/httf, t l s/tls, lén/len |
| 3 | 17,00 | 5,76 | 0 | — |
| 4 | 23,06 | 8,16 | 0 | — |
| 5 | 31,52 | 6,08 | 1 | tới/tơi |
| 6 | 37,90 | 7,92 | 0 | h t t p s/"htt fs" |
| 7 | 46,12 | 7,44 | 1 | chuyển/truyền, h t m l/html, về xss/vxss |
| 8 | 53,86 | 9,20 | 2 | h t t p s/"htt fiat" |
| outro | 63,66 | 2,80 | 0 | — |

(Mốc kế hoạch 0–81 s của script lệch xa thực tế: VO thực chỉ ~64 s, mốc hình phải theo vo.json / align.py.)

## ASR tiếng Anh theo thuật ngữ (en_check, carrier "Chúng ta nói về {}, trong bảo mật.")
| Thuật ngữ | Biến thể → kết quả | Chọn |
|---|---|---|
| TLS | TLS PASS · T L S PASS · tee ell ess PASS | T L S |
| HTML | HTML FAIL ("Xtml") · H T M L PASS | H T M L |
| HTTPS | HTTPS PASS · H T T P S PASS | H T T P S |
| HTTP | HTTP PASS · H T T P PASS | H T T P |
| RFC | RFC PASS · R F C PASS | RFC |
| số 9846 | "RFC 9846" FAIL (ZF-C9846) · "RFC chín tám bốn sáu" PASS · đọc "chín nghìn…" FAIL | RFC chín tám bốn sáu (từng chữ số, như SEC-06) |
| XSS | XSS PASS · X S S PASS · ex ess ess FAIL | XSS |
| Let's Encrypt | cả 3 biến thể PASS | giữ nguyên (không cần đổi VO) |
| web | PASS | web |

Không dùng phiên âm Việt cho thuật ngữ Anh nào (trừ số 9846 đọc bằng chữ số Việt, vì ASR-en đọc "9846" nguyên cũng FAIL).

## Kiểm lại trên beat đã render (Whisper-en, tiếng Anh, nhịp thực)
Nhịp 1 "TLS", "HTML" nghe ra đúng; nhịp 2 "HTTPS ... TLS ... RFC 9846" đúng (HTTP bị nghe thành HTTPS); nhịp 4 "Let's Encrypt" đúng; nhịp 8 "HTTPS" đúng; nhịp 6, 7 ASR-en bị mồi (prompt) nên không có giá trị, cần NGHE.

## Nghe kỹ nhất (người phán quyết)
1. Nhịp 2: "H T T P" (ASR-vi nghe "httf"), "RFC chín tám bốn sáu".
2. Nhịp 6 và 8: "H T T P S" (ASR-vi nghe "htt fs", "htt fiat"; seed 2 ở nhịp 8).
3. Nhịp 7: "H T M L" + "XSS" ("vxss"); từ "chuyển" bị nghe "truyền".
4. "Let's Encrypt" (nhịp 4), "web".
Tất cả status `ear?`.
