# QA — 2026-011-ds11-so-chinh-ngap-nuoc

## VÒNG 2 (2026-10-28) — Kết quả: PASSED (có điều kiện nghe tai)
**0 blocker, 0 major, 2 minor còn lại (không chặn), 2 mục cần người nghe, 2 info.** Vòng 1 (FAILED, 1 major + 7 minor) giữ nguyên bên dưới.

- File kiểm: exports/2026-011-ds11-so-chinh-ngap-nuoc.vi.all.mp4, captions/ds11.vi.srt (35 cue), events.json. QA không nghe được audio.

### Kỹ thuật (đo lại)
- 1080x1920, H.264, AAC 48 kHz stereo, 24 fps (ngoại lệ Lemo), 82.500s. Loudness -14.1 LUFS, LRA 2.1, true peak -1.6 dBFS (không clip). Events: đúng một `mo` ở 31.06s (khớp LICENSES.md). Âm thanh kết thúc tự nhiên.

### Xác minh từng điểm sửa (tự trích khung)
| Mục vòng 1 | Kết quả vòng 2 |
|---|---|
| #1 B12 (major) | ĐÃ SỬA. Khung 68.0-70.0 mỗi 0.1s + khung đầy đủ 69.0: hàng trên Primary—Standby; bên dưới hai cột ngăn bằng vạch đứng: trái `Primary` gạch chéo (hỏng), nhãn "hoặc" dưới vạch, phải `Primary`~dây lượn sóng~`Standby` (chậm), dấu "?" đỏ vẽ đủ nét móc từ ~68.9. Chỉ một Primary theo mỗi khả năng, không còn đọc thành hai primary nối nhau. Chữ "Primary" ở cột trái bị nét gạch chéo đè (chủ đích, vẫn đọc được). |
| Chữ "hoặc" (mới, ngoài script) | CHẤP NHẬN. Liên từ thuần, không thêm khẳng định kỹ thuật, đúng ý "hỏng hoặc chỉ chậm" của lời đọc nhịp 12. Không phải số liệu/thuật ngữ nên không cần nguồn. Gợi ý nhỏ (không bắt buộc): script/storyboard nên ghi "hoặc" vào danh sách chữ được phép để lần sau khớp từng ký tự. |
| #4 chip B11 | ĐÃ SỬA. Khung 61-63: chip "chờ thêm ≥ 1 vòng đi–về" nằm dưới Standby, không đè ô; chip "bản chép hỏng → ghi có thể treo" tách riêng. |
| #5 chuyển cảnh ~36s, ~58s | CẢI THIỆN. ~36s (khung 35-37): plaque FAILOVER mờ dần, HEARTBEAT hiện sau, không còn chồng hai tiêu đề. ~58.3-58.9 (24 khung): còn khoảng 0.15s (3-4 khung) gần trống, chỉ có bác Thiết, tiêu đề "GIÁ" mờ dần và vài mảnh nhiễu; không nhấp nháy mạnh. Minor, chấp nhận. |
| #8 ông Lành teaser | ĐÃ SỬA. Khung 75-77: ông Lành vào hẳn trong khung, không sát mép; Cam (khăn đỏ, túi vàng) rõ. |
| #6 SRT cue 35 | ĐÃ SỬA: bắt đầu 01:17,940 (khớp cue 34 và hình). |
| #7 SRT cue 32 | ĐÃ SỬA: tách 2 dòng "Có bản dự phòng chưa đủ." / "Phải biết khi nào, và ai, được chuyển sang nó." |
| #2 "Lụt về", #3 "heartbeat" | KHÔNG ĐỔI, chỉ có bằng chứng ASR (không ổn định ở vòng 1) nên KHÔNG chặn gate; ghi trong "chưa kiểm được". |

### Kiểm lại các mục còn lại
- Chữ trên hình: các khung dày ở B8-B14 và đuôi khớp script v2.1/storyboard, trừ "hoặc" đã đánh giá ở trên. Không chữ thừa, không PII.
- SRT: 35 cue, tuần tự, cue 1-34 vẫn là lời đọc, cue 34 = câu outro nguyên văn, cue 35 = hai disclaimer (làng hư cấu + TTS) đúng chữ.
- Đuôi 77-82.5s: wash, ấn nhà, plaque 2 dòng disclaimer hiện từ ~77.7s, câu "Follow kênh và ấn thích để không bỏ lỡ video mới!" hiện từ ~77.9 đến ~80; disclaimer ở lại đến hết. Đạt.
- Mõ một lần (31.06s). Màu: teaser dùng vàng/cam/đỏ/chàm đúng điểm nhấn, không phủ. Nhãn opinion giữ (cartouche kết nhịp 13).
- Safe zone: tiêu đề y >= ~260, phụ đề/cartouche y ~1310-1460 (<1470), sơ đồ B12 trong khung. Hook 0-3s không đổi từ vòng 1. Nhấp nháy: chỉ hai lần lật tờ + wash cuối, không > 3 lần/giây.
- License: LICENSES.md đủ dòng (mõ 1 lần ở 31.06s, font OFL, TTS Apache-2.0), không asset ngoài danh sách.

### Lỗi còn lại
| # | Timestamp | Mô tả | Mức độ |
|---|---|---|---|
| R2-1 | ~58.5-58.7 | ~0.15s khung gần trống ở chuyển cảnh B10→B11 | minor |
| R2-2 | ~68-69 | Nét gạch chéo đè chữ "Primary" cột trái (chủ đích) | minor/info |
| info | fact-check.md | Chưa thấy mục v2.1 (fact-checker đang cập nhật), không tính lỗi | info |
| info | publish.md | Chưa có; publisher-prep phải thêm chân TTS + "làng hư cấu" + nhãn AI, QA kiểm lại sau | info |

### Chưa kiểm được (cần người nghe tai trước khi đăng)
- Phát âm "Lụt về" (nhịp 3, ~8.2-10.0s) và "heartbeat" (nhịp 8, 12) — chỉ có ASR, vòng 1 không ổn định. Nếu nghe sai: đổi tts_text/pronunciation.tsv và tạo lại nhịp đó.
- Nghe mix: nhạc có lấn lời không, tiếng mõ, nhịp ngắt câu, "dự phòng"/"failover".
- Xem trên điện thoại / UI nền tảng; chuyển động liên tục.

---

# VÒNG 1 (lịch sử) — FAILED

- **File kiểm:** exports/2026-011-ds11-so-chinh-ngap-nuoc.vi.all.mp4 · captions/ds11.vi.srt (35 cue) · script.vi.md v2.1 · fact-check.md (passed v1, re-check v2) · assets/audio/vo.vi/vo.json (15 nhịp) · assets/LICENSES.md · storyboard.md · exports/_build/events.json, tail.json · series/dinh-sinh/{bible.md, outro.vi.txt, pronunciation.tsv, publish-notes.md}
- **Ngày:** 2026-10-28 · Vòng 1
- **Kết quả: FAILED** — 0 blocker, 1 major, 7 minor, 3 info. Major sửa nhỏ (nhãn một ô trong sơ đồ B12); sửa xong cần dựng lại và QA lại phần B12.
- **QA KHÔNG nghe được audio.** Dùng Whisper medium (faster-whisper) thay cho tai người; xem mục "KHÔNG kiểm được".

## Spec (ffprobe + ebur128)
- 1080x1920, H.264 yuv420p, AAC 48 kHz stereo, **24 fps** (ngoại lệ Lemo, docs/04), 1980 frame, **82.500s** (trong 30-90s).
- Loudness **-14.1 LUFS**, LRA 2.1 LU, true peak **-1.6 dBFS**, max sample -1.6 dB (đạt -14 / <= -1 dBTP, không clip).
- events.json: đúng **một** sự kiện `mo` tại **31.06s** (lúc lật mặt sau, ngay trước VO nhịp 7 bắt đầu 31.24), khớp storyboard và LICENSES.md.
- Âm thanh kết thúc tự nhiên: VO hết 80.26s, mean -29 dB ở 80-81s, im ở 81s+.

## Khớp chữ / phụ đề / VO
- VO (vo.json) khớp từng nhịp với cột VO của script v2.1 (chỉ khác ký hiệu **đậm** markdown). Ghép 34 cue đầu của SRT = ghép `text` 15 nhịp (kiểm bằng mã: True). Không cue chồng nhau, tuần tự.
- Câu dẫn nhịp 7 "Trong hệ thống, …" đúng bible §5 (không còn "Trong phần mềm").
- Câu outro: cue 34 "Follow kênh và ấn thích để không bỏ lỡ video mới!" nguyên văn outro.vi.txt (77.94 = nhịp 15 start); ASR cắt riêng đoạn đuôi nghe ra đúng câu. Cue 35 = 2 disclaimer (fiction + TTS) đúng chữ; trên hình plaque 2 dòng + ấn từ ~78s đến hết.
- Chữ trên hình (đã xem ~83 khung/1s + khung dày ở các chuyển cảnh) khớp script/storyboard "chữ được phép": "CÓ SỔ DỰ PHÒNG / vẫn bị đòi nợ lần nữa", "Bác Thiết — còn nợ", "LÀNG ĐÌNH SINH / 2.000 người", chip "Sổ chính → Bản đình" (hiện từ ~7.2s), "LỤT / không vào được sổ chính", "Ngày 1: chờ / Ngày 2: không ghi được / Ngày 3: đổi sang bản đình", "BẢN ĐÌNH THIẾU / những dòng chưa kịp chép", "Bác Thiết — đã trả", "LUẬT MỚI / quá 3 buổi → coi như hỏng", "cụ Bá quyết", "chép xong, có biên nhận → mới báo "đã ghi"", "Giá: ghi chậm hơn", "FAILOVER / chuyển đổi dự phòng", Primary / Standby / Primary mới, "HEARTBEAT", heartbeat, timeout, "ASYNCHRONOUS REPLICATION", "async: báo "xong" → chép sau", "⚠ failover có thể mất dữ liệu", "SYNCHRONOUS REPLICATION", "sync: chép xong + xác nhận → mới báo "xong"", "failover sang đúng bản đã xác nhận", "GIÁ", "chờ thêm ≥ 1 vòng đi–về", "bản chép hỏng → ghi có thể treo", "KHÁC VỚI LÀNG", "máy chỉ thấy im lặng — không thấy vì sao", cartouche đỏ câu kết, "TẬP SAU / Hai cuốn sổ cùng làm chủ". Không chữ thừa. ⚠ (tam giác), → (mũi tên vẽ), ≥ hiển thị đúng. Tiêu đề thuật ngữ in HOA (FAILOVER, HEARTBEAT, ASYNCHRONOUS REPLICATION) là kiểu plaque của series, nhãn trong sơ đồ giữ chữ thường đúng chính tả.
- Nhãn opinion: câu kết nhịp 13 còn nguyên trong VO/SRT/cartouche đỏ. Không có đoạn EXPERIENCE. Số "2.000 người", "3 buổi", "3 ngày" là minh hoạ làng hư cấu; không có số liệu kỹ thuật.
- "Mõ" chỉ một lần. Màu: vàng chỉ ở dải đất/nón/túi, không phủ; Cam (khăn đỏ, túi vàng) to và rõ ở teaser 74-77s; mặt sau chàm + đỏ đúng một điểm nhấn.
- Không PII/bí mật ở mọi khung.
- Mô tả (publish): episode **chưa có publish.md** nên chưa kiểm được dòng TTS + "làng hư cấu" trong mô tả (xem info C). Chân bắt buộc nằm ở series/dinh-sinh/publish-notes.md.

## Đối chiếu nhận dạng giọng (Whisper medium, VO sạch + bản mix) và pronunciation.tsv
| Thuật ngữ | Kết quả | Ghi chú |
|---|---|---|
| failover (x3 trong VO) | bản mix: "failover" đúng ở cả 2 lần nghe được; chạy riêng nhịp 7: "fileover" | tsv: ok; chấp nhận, nên nghe tai |
| heartbeat (x2) | "hạt beat" / "hạt bịt" / "hát beat"; một lần nghe ra "heartbeat" (nhịp 12 riêng) | tsv ghi `ok` nhưng ASR không ổn định; cần tai (lỗi #3) |
| asynchronous / synchronous replication | nghe ra đúng cả hai | ok |
| Follow | "Follow kênh và ấn thích…" đúng | ok |
| "Lụt về" (nhịp 3) | ASR 4 lần không lần nào ra "lụt về": "thụt vy", "Hụt về", "Lục V", "Thụt Vy" | nghi đọc sai, cần tai (lỗi #2) |
| "dự phòng" (nhiều lần) | ASR luôn ra "giữ phong" | khả năng cao chỉ là ASR (d/gi đồng âm giọng Bắc) nhưng không loại trừ; cần tai |
| "hai nghìn người", "ba buổi" | đúng ("2.000 người", "ba buổi") | ok |
| timeout (tsv `tham-ao`, ear?) | **không được đọc thành lời** trong ds11, chỉ hiện chữ | không ảnh hưởng |
Ngoài ra ASR nhầm lặt vặt ("Cái giá"→"Đấy giá", "Có sẵn"→"Tó sẵn", "chờ"→"chở"): nhiễu nhận dạng đã thấy trong asr_diffs của vo.json, nên không coi là lỗi.

## Tốc độ đọc phụ đề
Cue được ghép theo lời đọc nên bám nhịp VO. Phần lớn 13-22 cps; cao nhất cue 27 (22.9 cps, 44 ký tự/1.92s), cue 13-14, 16, 23, 25 (~22). Cue 35 (disclaimer) 28.9 cps nhưng plaque trên hình hiện từ ~78s nên thực tế đủ thời gian. Phụ đề trên hình tối đa 2 dòng, ~33 ký tự/dòng, Noto Serif 44px.

## Safe zone / hook / nhấp nháy
- Plaque tiêu đề y ~255-440 (>= 250), phụ đề y ~1305-1460 (< 1470), chữ >= 44px, không chữ vượt x 900 hay sát lề trái (< 60px) ngoài hộp sơ đồ: B12 ô Primary dưới ~x 82 (đạt biên viền).
- Hook 0-3s rõ khi tắt tiếng (plaque + bác Thiết giơ tay + sổ "Bác Thiết — còn nợ" khoanh đỏ).
- Nhấp nháy: chỉ hai lần lật tờ (30.88 và 69.24, ~0.5s, nền giấy đổi từ kem sang kaki rồi sang kem, độ chênh nhẹ) và wash cuối 77.3-77.9; không có lặp nhanh > 3 lần/giây. Đạt.

## Lỗi
| # | Timestamp | Mô tả | Mức độ |
|---|---|---|---|
| 1 | ~68.4-69.2 (B12, "khác với làng") | Hàng "hai khả năng" vẽ liền một hàng: ô trái `Primary` gạch chéo, sợi dây mạng lượn sóng, ô phải cũng gán nhãn **`Primary`** (code main.js: `tag(TXT.primary_label, mid(PR)…)`). Trên hình có hai chữ "Primary" kề nhau nối bằng một dây, dễ đọc thành "primary hỏng nối sang primary mới / hai primary", trong khi script nói về MỘT máy chính với hai khả năng (hỏng hoặc chỉ chậm). Storyboard cũng ghi "ô `Primary` còn nguyên với dây kéo dài" nhưng bố cục và nhãn không phân tách hai khả năng (không có "hoặc"/vạch ngăn). Thêm vào đó dấu "?" đỏ ở khung 68.9 chỉ thấy một chấm đỏ, chưa thấy nét móc. Đề xuất: tách hai khả năng thành hai cột/hai hàng rõ (có "hoặc"), ô phải ghi `Standby` (hoặc chỉ vẽ một Primary với dây kéo dài tới Standby), vẽ đủ dấu "?". | **major** |
| 2 | 8.20-10.04 (B3) | "Lụt về" ASR không nhận ra 4/4 lần (xem bảng). Có thể TTS đọc sai từ khoá của nhịp. Giảm nhẹ: có plaque "LỤT" và phụ đề cùng lúc. Đề xuất: người nghe lại; nếu sai, đổi `tts_text` (vd. "Nước lụt về") rồi tạo lại nhịp 3. | minor (cần tai) |
| 3 | 36.34-41.86 (B8), 66.33-69.38 (B12) | "heartbeat" nghe ra "hạt/hát beat"; tsv ghi `ok` nhưng nhận dạng không ổn định ở bản này. Đề xuất: nghe tai; nếu lạ, thêm dòng `tts` vào pronunciation.tsv (đặt `ear?`). | minor (cần tai) |
| 4 | ~61.5 (B11) | Chip "chờ thêm ≥ 1 vòng đi–về" chồng lên đáy ô `Standby` (mép chip che đường đế). Còn đọc được. | minor |
| 5 | ~58.4-58.7 (B10→B11), ~36.0 | Lúc wash chuyển cảnh: ~0.3s khung gần trống chỉ còn một ấn đỏ nhỏ (58.0-58.3) đứng lẻ; ở 36.0 plaque "FAILOVER" và "HEARTBEAT" chồng mờ lên nhau, phụ đề đang in dở ("Để biết máy c…"). Chuyển cảnh, không phải lỗi dữ liệu. | minor |
| 6 | 80.40 (SRT cue 35) | SRT: cue disclaimer bắt đầu 80.40 trong khi trên hình hiện từ ~78s (tail.json t0 80.4 chỉ là thời điểm plaque chuyển hẳn); 59 ký tự trong 2.04s (28.9 cps). Đề xuất: đưa start về ~77.94 để khớp hình. | minor |
| 7 | SRT cue 32 | 71 ký tự một dòng (vượt 32-42 ký tự/dòng của docs/05) — video dùng cartouche đỏ 3 dòng nên không ảnh hưởng; chỉ ảnh hưởng nếu dùng SRT làm phụ đề rời. | minor |
| 8 | 76.0-77.0 (B14) | Ông Lành lội vào sát mép trái (~x 25-60, sau đó vào vị trí); chỉ nhân vật đang chuyển động, không chữ. | minor |
| info A | storyboard/script | Hình ảnh cảnh khác nhẹ so với "Visual gợi ý" (vd. mảnh giấy "đã trả" trong túi Cam thay vì ướt nước) — không ảnh hưởng nội dung. | info |
| info B | fact-check.md | Header ghi "script v1", re-check v2; script hiện là v2.1 (chỉ đổi câu dẫn "Trong phần mềm" -> "Trong hệ thống"). Không đổi khẳng định kỹ thuật, nhưng fact-check chưa ghi v2.1. | info |
| info C | publish | Chưa có `publish.md` của ds11. publisher-prep cần thêm chân mô tả bắt buộc (làng hư cấu + TTS) và bật nhãn AI; QA kiểm lại sau. | info |

## License (assets/LICENSES.md)
Đủ dòng cho mọi asset: nhạc/mõ/gong (VCSL, VSCO 2 CE — CC0; file LICENSE có trong ~/lemo-opuscar/core/audio/instruments/), SFX tổng hợp bằng mã, hình vẽ bằng mã, font Alfa Slab One + Noto Serif + Noto Sans Mono (OFL; file OFL có trong `brand/styles/dong-ho/demo/fonts/` và `video/fonts-mono/`), giọng Thanh Bình (VieNeu-TTS v3 Turbo, Apache-2.0 theo trang mô hình + xác nhận 2026-10-26). Mõ 31.06s và nhạc ~82.5s khớp events/video. Không thấy asset nào ngoài danh sách.

## KHÔNG kiểm được
- Nghe trực tiếp VO: phát âm thật của "Lụt về", "heartbeat", "dự phòng", "failover", nhịp ngắt câu, đồng âm. Whisper chỉ là proxy.
- Nghe mix: nhạc có lấn lời không (chỉ có LUFS/true peak tổng), tiếng mõ có đúng cảm giác và chỉ một lần (chỉ biết từ log 31.06s), ducking.
- Chuyển động thật: đã xem khung dày ở chuyển cảnh và các điểm nghi ngờ nhưng không xem phim liên tục; không đo lại độ nhấp nháy bằng công cụ.
- Hiển thị trên điện thoại / UI từng nền tảng (safe zone UI), 24fps trên từng nền tảng (chưa xác nhận trong docs/04).
- Mô tả/caption khi đăng (chưa có publish.md).
