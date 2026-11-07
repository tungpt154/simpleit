# QA — ds43 "Ghi sổ rồi, quên báo" (bản render md5 fa949f98d3c5c784fc6e55ad09e9d355, 83.04s)

Reviewer độc lập, 2026-11-08. Ghi đè QA lần trước (FAILED). Kết quả: **PASSED** (0 blocker, 0 major, 6 minor/ghi chú).

## Lỗi
| # | Mức | Timestamp | Mô tả | Đề xuất |
|---|---|---|---|---|
| 1 | minor | VO toàn bộ | QA không nghe được âm thanh; chỉ có ASR (faster-whisper medium). ASR khớp script ở mọi nhịp, trừ các lỗi quen của ASR ở đầu câu/tên riêng (Tào, "cần báo", "Khác với làng" ~65s, "Nhưng rồi", "idempotent"). Chưa có ghi nhận người nghe hết VO + mix một lượt. Mix: -14.0 LUFS, nhạc không lấn lời theo số đo nhưng chưa nghe. | Người dùng nghe lướt cả video một lượt trước khi đăng, nhất là nhịp 12 "Khác với làng ở chỗ". |
| 2 | minor | 51–56s (B10) | "message relay" trong `pronunciation.tsv` vẫn `ear?` (chưa người nghe duyệt). ASR bản cuối đọc đúng "message relay" (và "Relay" ở 58s). | Người dùng nghe duyệt; không chặn. |
| 3 | minor | 8.0s, 35.7s, 43.5s, 56.3s, 74.8s, 79.0s | Khung đầu beat hụt/trống ~0.3s (B2, B3 mở với đáy tranh vỡ lốm đốm, B9, B11 hộp rỗng chưa có chữ, B14), cộng hiệu ứng lật trang/giấy. Không nhấp nháy mạnh. | Chấp nhận. |
| 4 | minor | 8–13s, 28–36s, 75–83s (B3,B4,B6,B7,B14) | Hình thưa, nhân vật nhỏ, vùng giữa/dưới trống. Không chồng. B3 đã sửa đúng: người sau bàn bên trái thấy đủ đầu ở 9s, 11.5s, 12.8s. | Chấp nhận. |
| 5 | minor | 77–83s (B14) | Hiệu ứng "chép lại cả kho" yếu: 3 ô tin bay, kệ sách sáu cuốn; ý được chữ tiêu đề truyền tải. | Không chặn. |
| 6 | minor | 40–41s (B8), 46s (B9), 75s (B13) | B8: biểu tượng "database" sát chữ "database" (khe ~5px ở độ phân giải gốc), không chạm. B9: nhãn "database" và "transaction" sát viền khung. B13: ô đỏ 3 dòng chữ khít, mây ngay dưới. B5 (~19–22s) tiêu đề có dòng cuối mồ côi. Không đè nhau; layout-check 0 lỗi, 0 tight. | Nới nếu sửa. |
| 7 | minor | toàn video | 24fps, `docs/04` ghi 30fps. Ngoại lệ series (ds42 cũng 24fps). | Ghi vào spec như ngoại lệ series. |

## Kết quả theo mục
**Nội dung**
- Chữ trên hình khớp script v1.4: ĐẠT. Tiêu đề, "Kho-17", "ID đã xử lý", "không cần 2PC / distributed transaction", "bốn xóm xa không hay", "Tập sau: Thêm một cuốn sổ, chép lại cả kho". Không có tên sản phẩm/số liệu/API ngoài script. Không có "exactly-once".
- Kỹ thuật: ĐẠT. Dual-write lệch hai chiều (mất tin; tin không có trong dữ liệu, hai dấu chéo lần lượt); outbox cùng transaction, "có cả hai, hoặc không gì"; relay đánh dấu/xoá; at-least-once = không mất, có thể trùng; idempotent consumer ghi ID đã xử lý, bỏ qua Kho-17 thứ hai; B12 đối chiếu làng (dòng viết dở) với database (đủ hai dòng hoặc trống). Khớp bản đã pass fact-check.
- Phụ đề `captions/ds43.vi.srt` (36 cue): ĐẠT. Khớp chữ VO và script, ≤2 dòng, không cue < 1.2s, không chồng; thuật ngữ đúng (dual-write, transactional outbox, message relay, at-least-once, idempotent). Cue 36 = "Follow kênh và ấn thích để không bỏ lỡ video mới!". Khung trích xem được: phụ đề đồng bộ với VO/hình sau khi dịch timing B9–B15 (B9 "Lệ ấy gọi là transactional outbox" 43–46s, B12 "Database thì tự lo" 70s, B13 75s, B14 80s).
- Phát âm: "dual-write" (bản 'dual, write' ngắt 125ms) `ear-ok` 2026-11-08 trong tsv, "idempotent" `ear-ok` 2026-10-26; ASR không nghe đúng hai từ này ("Dual Write" ở bản mới nghe được, "I'm potent" ở idempotent) nhưng đã được người dùng duyệt bằng tai — không tính lỗi. "transactional outbox" `ok`, ASR đúng. "message relay" `ear?` (lỗi 2).
- Disclaimer outro: ĐẠT. Khung cuối (82s): "Làng Đình Sinh là làng hư cấu" + "Giọng đọc được tạo bằng TTS" + câu Follow kênh nguyên văn (VO 79.5–82s sau ngắt tự nhiên 0.76s). Dòng TTS/làng hư cấu trong mô tả: chưa có `publish.md` (thuộc publisher-prep, phải có).
- Nhãn opinion: câu kết B13 giữ như script. Không có phát biểu kinh nghiệm cá nhân khác.
- PII/nhạy cảm: ĐẠT (không terminal, tab, tên thật).
- `assets/LICENSES.md`: ĐẠT (TTS Apache-2.0 theo trang model, engine MIT, font OFL, mẫu nhạc CC0, SFX tổng hợp). Mở: quyền dùng giọng TTS trước khi đăng (`voice.md`).

**Kỹ thuật** (ffprobe/ffmpeg)
- 1080×1920, H.264 + AAC 48k stereo, 83.04s (trong 30–90s). 24fps (lỗi 7).
- Loudness -14.0 LUFS, LRA 2.8, true peak -1.7 dBFS: ĐẠT, không clip. Im lặng > 0.7s chỉ một chỗ (79.5–80.3s, trước outro).

**Khả năng xem**
- Safe zone: ĐẠT (phụ đề ~y 1330–1450, tiêu đề cách mép; layout-check.json: 0 lỗi, 0 tight, 256 khung).
- Chồng hình: không thấy chồng ngoài ý. Đã xem khung tỷ lệ 720×1280 tại đầu beat B1–B14 và B3 nhiều thời điểm (8.2, 9, 11.5, 12.8s), B8 (crop full-res 43s), chuyển cảnh B7→B8 (35.7s lật trang), B8→B9 (43.5s), B10→B11 (56.3–56.5s), B13, B14, outro. Khung giữa chuyển cảnh lốm đốm là hiệu ứng giấy, không phải lỗi.
- Hook 0–3s: ĐẠT khi tắt tiếng (tiêu đề "Ghi sổ xong — bốn xóm xa không hay", chú Tào, sổ "xuất mười bao", lá tin, bốn nhà xa).
- Đọc được: chữ lớn, phụ đề đủ thời gian. Không nhấp nháy mạnh.

## Đánh giá lại lỗi cũ
- Phát âm dual-write / không nghe cảm quan (cũ: major): hạ. Hai thuật ngữ chính đã được người dùng duyệt bằng tai; còn lại chỉ "message relay" `ear?` (minor).
- Khung đầu beat trống, hình thưa, hiệu ứng B14, chữ mồ côi B5, 24fps: giữ minor.
- B3 nhân vật bị che đầu: ĐÃ SỬA.

## Kết luận
PASSED. `status.yaml`: gates.qa = passed, stage = localize. Khuyến nghị (không chặn): người dùng nghe lướt cả video một lượt và duyệt "message relay" trước khi đăng.
