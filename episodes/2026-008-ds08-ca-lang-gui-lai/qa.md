# QA — 2026-008-ds08-ca-lang-gui-lai

- **File kiểm:** exports/2026-008-ds08-ca-lang-gui-lai.vi.all.mp4 (mtime 02:39, sau mọi file video/*.js) · captions/ds08.vi.srt (33 cue) · script.vi.md v3, storyboard.md, fact-check.md (passed), assets/audio/vo.vi/vo.json, assets/LICENSES.md, series/dinh-sinh/{bible,publish-notes,pronunciation.tsv}
- **Ngày:** 2026-10-27 · **Vòng 1**
- **Kết quả: passed** (có điều kiện: phần nghe VO/mix do người làm) — 0 blocker, 0 major, 4 minor, 3 info.

## Spec
- 1080x1920, yuv420p, **24 fps** (ngoại lệ Lemo, docs/04), H.264 High + AAC LC 48 kHz stereo. 1929 frame = 80.375s (audio 80.366s), trong 30–90s, khớp storyboard.
- Loudness **-14.0 LUFS**, LRA 1.9, true peak **-1.7 dBTP**, max sample -1.7 dB. Không clip.
- Độ sáng trung bình 16x28 (1929 frame): bước nhảy >12 chỉ ở 0.54 (khối màu vào), 31.71/31.96 (lật mặt sau), 67.79 và 71.71 (lật về mặt trước). Đều theo thiết kế, không nhấp nháy lặp.
- Vàng (đo mỗi giây, 80 mẫu): tối đa **6.9%** (t=73.0) <= 12%.

## Khớp chữ / phụ đề / VO
- SRT cue 1–30 ghép lại == văn bản 13 nhịp vo.json **từng ký tự (True, kiểm bằng script)**. Cue 31 == nhịp outro (nguyên văn); cue 32–33 là disclaimer.
- "Trong hệ thống" (v3) đúng ở vo.json nhịp 7 và 11, SRT cue 14, 24 và hình (36, 60–63).
- Chữ trên hình (đã xem khung mỗi nhịp) khớp script/bảng biến: "Cầu vừa sửa xong / cả làng ùa lên"; LÀNG ĐÌNH SINH 1.000 người · 1 cây cầu; chip "không thấy biên nhận → gửi lại"; CẦU GÃY; AI CŨNG GỬI LẠI / liên tục; SỬA XONG / dồn lên — lại đóng; CHỜ GẤP ĐÔI / bốc thăm thêm · tối đa 5 lần; RETRY STORM / bão thử lại; EXPONENTIAL BACKOFF / có trần + 1 → 2 → 4 → 8 …; JITTER / thêm ngẫu nhiên; RETRY LIMIT / mỗi request; RETRY BUDGET / cả hệ thống; KHÁC VỚI LÀNG / nhiều tầng cùng thử + "→ tới 4 × 4 × 4 = 64" + "Nguồn: Google SRE Book"; cartouche đỏ câu kết; TẬP SAU / Một cuốn sổ, một ngọn đèn dầu. Chính tả/dấu đúng. Không chữ nào ngoài script/bảng biến (grep video/*.js không có chuỗi cấm).
- **Khung 74.3 (nhịp 13):** đã render lại đúng bản cuối: ông Lành đeo kính, ôm sổ, ngọn đèn dầu đã sáng (vòng vàng) và bàn; plaque "TẬP SAU"; phụ đề "lại nằm ở cuốn sổ duy nhất của làng." Ở 72.5–73.4 đèn chưa sáng (lên dần theo thiết kế). Đạt.
- **Cầu 4 trạng thái:** nguyên (0.1/1.5/8, nhịp 1–2), gãy (10.5–15: hai đầu gãy lởm chởm, mảnh tre nổi), đông chen (13–20), vá lại tạm/oằn (23–26 cầu võng dưới đám đông), rồi cầu ổn với người xếp hàng thưa (69–70.5). Đọc ra ngay, không nhầm.
- **Bảng luật (nhịp 6, 29–31):** 5 vòng tròn đếm lần, thanh chờ dài dần, nắm hạt gạo + hàng đếm; vòng thứ 5 gạch chéo = "tối đa 5 lần". Khớp VO ("quá năm lần thì thôi"). Không thẻ tre.
- **Mặt sau nhịp 7–11:** 7 retry storm (nhiều mũi tên dồn vào một dịch vụ, thanh mức tải), 8 cột 1,2,4,8 + vạch trần đỏ nét đứt, 9 hai trục (cụm thẳng hàng vs rải ngẫu nhiên, khung đứt) , 10 năm vòng + gạch chéo vòng 5 rồi retry budget, 11 cây 1→4→16→64 và dòng "tới 4 × 4 × 4 = 64" + "Nguồn: Google SRE Book" (xem lỗi #1).
- **Đúng kỹ thuật:** đủ ba thành phần (backoff nhịp 8, jitter nhịp 9, giới hạn + budget nhịp 10), jitter được nêu là "để rải ra" (không sai nghĩa); "gấp bội — ví dụ gấp đôi", "thường có mức trần", "có thể thành 64" giữ sắc thái. Ẩn dụ "bốc thăm" = ngẫu nhiên không gây hiểu sai; nhịp 11 tự nêu "Khác với làng". Không số liệu ngoài 1.000 / 5 / 4×4×4=64 (hai số đầu là minh hoạ làng, số thứ ba có nguồn).
- Nhãn opinion: câu kết nhịp 12 nguyên văn trong VO, SRT, cartouche đỏ.

## Màu / mõ / hình
- Mõ đúng **một** sự kiện `mo` trong events.json ở 31.78s (mix.py: log_drum), khớp lúc lật sang mặt sau; LICENSES ghi đúng (không nghe được).
- Tách màu nhân vật: nhịp 1–2 các áo teal/vàng/đỏ/đen đứng cạnh nhau vẫn phân biệt được, người đưa tin khăn đỏ ở tiền cảnh; cuối nhịp 12 năm nhân vật năm màu áo rõ. Cụm teal đông ở 1.5s hơi liền khối nhưng chấp nhận.
- Safe zone: phụ đề cartouche y~1365–1460, plaque y~260–440, không chữ ở x>900; chữ >= 44px; plaque không chồng cartouche.
- Hook: 1.5s đã có plaque "Cầu vừa sửa xong / cả làng ùa lên", cầu, đám đông, phụ đề -> hiểu được khi tắt tiếng. Khung 0.1s mới là nét đen (khối màu vào dần, theo thiết kế).

## Phụ đề ngắn / nhanh (đọc có kịp?)
Tốc độ ký tự/giây (cue): 2 (1.88s, 22.3), 29 (1.52s, 21.7), 28 (3.53s, 20.7), 26 (1.02s, 20.6), 3 (1.84s, 20.1). Tất cả là câu/cụm ngắn đi cùng VO đang đọc và nội dung đã có trên plaque/hình, nên đọc kịp; cue 29 "Nhưng rồi… chuyện lớn nhất năm ấy" (1.52s) và cue 26 "Mỗi tầng thử bốn lần," (1.02s, cụm 4 từ) sát giới hạn nhưng chấp nhận được.

## Đuôi / outro
- Outro VO bắt đầu 75.8. Khung 75.9: phụ đề outro đang in dở, **chưa có plaque disclaimer**; 76.2: plaque đủ ("Làng Đình Sinh là làng hư cấu. / Giọng đọc được tạo bằng TTS."), giữ tới hết 80.3 (~4s). Câu outro trên hình và SRT nguyên văn.
- Cue 31–33 cùng bắt đầu 75.800 và chồng nhau.
- publish.md chưa có (kiểm dòng "làng hư cấu" + TTS ở publisher-prep).

## Lỗi
| # | Timestamp | Mô tả | Hạng mục | Mức độ |
|---|---|---|---|---|
| 1 | 67.2–67.8 | Chú thích "Nguồn: Google SRE Book" chỉ hiện ~0.55s (nhãn "→ tới 4 × 4 × 4 = 64" hiện từ 66.9, ~0.9s) rồi cả mặt sau tắt ở ~67.8; khó đọc kịp. Số 64 có nguồn nhưng nguồn gần như không đọc được | Khả năng xem | minor |
| 2 | 75.8–76.2 | Plaque disclaimer trễ ~0.2–0.4s so với lúc outro bắt đầu đọc (như ds06/ds07) | Nội dung | minor |
| 3 | SRT cue 31–33 | Ba cue cùng bắt đầu 75.800, chồng nhau; có thể lạ khi upload | Kỹ thuật | minor |
| 4 | 52.0–52.4, 60.0 | Chuyển nhịp 9→10 và 10→11: plaque tiêu đề tắt/mờ trong lúc VO đã đọc ý mới (thoáng ~0.3s); không ảnh hưởng hiểu | Khả năng xem | minor |
Info: (a) 24 fps chưa xác nhận trên từng nền tảng. (b) "request" ĐÃ có trong pronunciation.tsv (dòng 134, status ok), cùng retry, retry budget, retry storm, backoff, exponential backoff, jitter; "Follow", "TTS" nên nghe lại. (c) Không chạy được ASR (chỉ có model whisper tiếng Anh), nên không nghe/đối chiếu giọng.

## Checklist
**Nội dung**
- [x] Chữ/số trên hình khớp script đã pass.
- [x] Phụ đề == VO từng ký tự; thuật ngữ đúng chính tả.
- [ ] Giọng TTS: **không nghe được** (xem dưới).
- [ ] Mô tả bài đăng: publish.md chưa có.
- [x] Nhãn opinion giữ; hư cấu ẩn danh.
- [x] PII: hình vẽ bằng mã, không terminal/tab.
- [x] LICENSES đủ.

**Kỹ thuật**
- [x] 1080x1920, H.264/AAC, 80.4s; 24 fps (ngoại lệ Lemo).
- [x] -14.0 LUFS, TP -1.7 dBTP. Nhạc không lấn lời: **không nghe được**.

**Khả năng xem**
- [x] Safe zone, chữ lớn, đủ thời gian đọc (trừ #1 là chú thích nguồn).
- [x] Hook rõ trong 3s kể cả tắt tiếng.
- [x] Không nhấp nháy mạnh.

## Cần người
1. Nghe toàn bộ VO: "Trong hệ thống" (31.96, 59.64+), retry storm, exponential backoff, jitter, "request" (~55), retry budget, "sáu mươi tư", "Follow" (75.8), nhịp ngắt ở "—" và ":", tốc độ đều giữa các nhịp.
2. Nghe mix: mõ đúng một lần (~31.78), nhạc không lấn lời.
3. Xem chạy liền trên điện thoại: lật 31.7–32.0 và 67.8/71.7, UI nền tảng che safe zone.
4. Khai báo AI và mô tả khi đăng (publisher-prep, con người).

---

# Vòng 2 (2026-10-27) — sau khi TTS lại nhịp 10 ("retry  budget") và dựng lại

- **File kiểm:** exports/2026-008-ds08-ca-lang-gui-lai.vi.all.mp4 (1940 frame) · captions/ds08.vi.srt (32 cue: 30 nhịp 1–13, 1 outro, 1 disclaimer; không phải 31) · assets/audio/vo.vi/vo.json (tổng 78.60, outro 76.28–78.60) · video/words.json, exports/_build/events.json · pronunciation.tsv (riêng ds08).
- **Kết quả vòng 2: passed** — 0 blocker, 0 major, 1 minor còn lại (nguồn SRE hiện ~1.4s), 2 info. Phần giọng đọc/mix **không nghe được** (xem cuối).

## Spec (ffprobe + ebur128)
- 1080x1920, H.264, AAC 48 kHz stereo, **24 fps** (ngoại lệ Lemo), **1940 frame = 80.833s** (audio 80.813s) đúng kỳ vọng, trong 30–90s.
- Loudness **-14.0 LUFS**, LRA 1.8, true peak **-1.6 dBTP** (không clip).

## Phụ đề / VO / SRT
- SRT cue 1–30 ghép lại == văn bản 13 nhịp đầu trong vo.json **từng ký tự** (kiểm bằng script: True); cue 31 == nhịp outro nguyên văn; cue 32 = disclaimer. Cue theo thứ tự thời gian, **không chồng** (lần 1 có 3 cue chồng).
- vo.json nhịp 10 `text` giữ "retry budget" (một dấu cách), `tts_text` = "retry  budget" (hai dấu cách) — đúng pronunciation.tsv; chữ hiện trên hình/phụ đề **không** bị đổi (thấy "retry budget" ở khung 57.2 và cue 22).
- Đối chiếu mốc: tương quan đường bao âm lượng giữa vo.vi.wav và âm thanh mp4 tại 10 điểm đầu nhịp (2.6, 21.7, 31.96, 38.3, 45.5, 52.0, 60.1, 68.5, 72.3, 76.3) cho **lệch 0.00s** (r 0.84–1.0; 0.84 ở 31.96 do mõ chen vào). Mốc story.js (nhịp 10 52.06, 11 60.12, 12 68.50, 13 72.32, outro 76.28) trùng vo.json. => Sau dịch +0.48s **không lệch hình–tiếng** ở nhịp 10–13 và outro.
- Từ khoá: "retry request" (53.26), "retry budget" 56.54–57.32 (words.json) khớp plaque RETRY LIMIT -> RETRY BUDGET (crossfade 55.4–55.7, bảng gạo 55.7) và cue 22 (55.43). "Request/Retry/Budget" trong words.json là ASR, không dùng để kết luận cách đọc.

## Nhịp 10–13 và đuôi (đã trích khung xem ảnh)
- 52.2 JITTER -> 55.0 RETRY LIMIT (5 vòng, vòng 5 gạch chéo) -> 57.2/59.0 RETRY BUDGET (nắm gạo vơi dần) -> 59.9 vòng đỏ + thanh chờ -> 60.3 KHÁC VỚI LÀNG (cây 1->4->16->64) -> 68.0 lật về mặt trước. Chữ đúng, dấu đúng.
- Nhịp 12 (69.5, 71.5): cartouche đỏ "Ai cũng thử lại ngay thì không ai qua được. / Chờ một chút là giúp cả làng." (nhãn opinion giữ). Nhịp 13 (73.5, 74.6): ông Lành, sổ, đèn dầu sáng; plaque "TẬP SAU / Một cuốn sổ, một ngọn đèn dầu"; phụ đề đúng.
- Wash 75.7–76.2 sạch; 76.4 con dấu + phụ đề outro; 77.5–80.7 disclaimer 2 dòng cố định tới hết (khung 80.7 vẫn còn). Hết video không có khung đen/lệch.
- **Plaque tiêu đề không tắt giữa nhịp 7->11:** các đổi plaque (38.5, 45.5, 52.0, 55.5, 60.3) đều là crossfade, luôn có ít nhất một plaque trên hình (xem khung 38.46/38.54, 45.5/45.7, 51.9/52.1, 55.46–55.62, 59.9/60.3). Lỗi #4 lần 1 đã xử lý.
- **Mõ:** vẫn đúng **một** sự kiện `mo` (31.78s) trong events.json; không còn sự kiện nào khác loại mo. (Không nghe được.)
- **Disclaimer:** khung 76.3 chưa có; 76.45 đang hiện (mờ dần vào); 76.6 đầy đủ. Bắt đầu đúng 76.28 (story.js `disclaim: [76.28, 76.63]`), đầy đủ sau ~0.35s, giữ ~4.1s. Lỗi #2 lần 1 đã xử lý.
- **Chú thích "Nguồn: Google SRE Book" (khung/pixel theo từng frame):** xuất hiện 66.75, đặc 66.79, giữ tới khi cầu lật ở ~68.17–68.21 => **~1.4s** (lần 1: 0.55s). Cải thiện rõ nhưng **chưa đạt ≥1.5s như mục tiêu** (thiếu ~0.1s). Vẫn đọc được (3 từ + tên riêng, nền sạch). minor.
- **Chip công thức vs "sáu mươi tư":** chip "-> tới 4 x 4 x 4 = 64" vào lúc 66.75 (đặc), VO nói "sáu mươi tư" ở 67.38–67.84 (sớm ~0.6–0.8s). Không gây hiểu sai: VO đã đang đọc "ba tầng chồng lên nhau có thể thành…" (từ 65.70), phụ đề đã hiện đủ câu "…sáu mươi tư lần.", công thức chỉ minh hoạ trước một nhịp ngắn; vòng đỏ nhấn khối 64 lúc 67.43 trùng lúc nói "64". Chấp nhận (info).

## Xác nhận 4 minor lần 1
| # lần 1 | Trạng thái |
|---|---|
| 1 Nguồn SRE chỉ ~0.55s | Cải thiện ~1.4s, còn thiếu ~0.1s so với 1.5s -> **minor còn lại** |
| 2 Disclaimer trễ 0.2–0.4s | **Đã xử lý** (vào 76.28, fade 0.35s) |
| 3 SRT 3 cue chồng 75.8 | **Đã xử lý** (cue tuần tự, không chồng) |
| 4 Plaque tắt giữa nhịp 9->10, 10->11 | **Đã xử lý** (crossfade, không mất plaque) |

## Chữ/số trên hình
Mọi chữ/số khớp script v3/storyboard (kiểm khung nhịp 10–13 + đuôi; phần còn lại giữ nguyên kết luận vòng 1). Số 64 = S4 ("64 attempts (4^3)"), có chú thích nguồn; không số mới nào ngoài 1.000 / 5 / 4x4x4=64. PII: không.

## Lỗi
| # | Timestamp | Mô tả | Hạng mục | Mức độ |
|---|---|---|---|---|
| 1 (còn) | 66.79–68.17 | "Nguồn: Google SRE Book" hiện đặc ~1.4s, dưới mục tiêu 1.5s | Khả năng xem | minor |
| info A | SRT cue 32 | Disclaimer trong SRT xuất hiện 79.24–80.77 trong khi trên hình đã có từ 76.28; sidecar chỉ để upload, trên hình không bị lặp | Kỹ thuật | info |
| info B | 76.28 | Hình outro dùng con dấu + disclaimer cố định (không lỗi); 24 fps vẫn chưa xác nhận trên từng nền tảng | Kỹ thuật | info |

## Không nghe được (cần người)
- **Không nghe được VO và mix** (không có thiết bị nghe/ASR tiếng Việt). Cần người nghe: "retry  budget" (56.5–57.3) tự nhiên không ngắt cụm; "request" (~53.3); "sáu mươi tư" (67.4); "Follow" (76.3); nhịp ngắt ở "—" và ":"; tốc độ nhịp 10 và 11 sau khi TTS lại; mõ đúng một lần (31.78); nhạc không lấn lời. Các kết luận về cách đọc ở trên chỉ dựa vào chữ, mốc thời gian và tương quan đường bao.
- Xem chạy liền trên điện thoại (UI nền tảng che safe zone).
