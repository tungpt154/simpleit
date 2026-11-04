# QA độc lập — tập 34 (bản render sau sửa chồng hình, 2026-11-05)

- Reviewer: `qa-reviewer`, độc lập với người dựng; không sửa sản phẩm.
- Bản kiểm: `exports/2026-034-ds34-mot-tram-la-thu-mot-tram-cai-bat.vi.all.mp4`, sha256 `9ea05301b1dca1bb91c21433b6afd7ad809361327cde99b396ca2038a276e1da` (file mtime 2026-11-05 00:29). Script v3.1, fact-check passed (2026-11-04).
- **Kết luận: HÌNH ĐẠT — CÒN CHỜ NGHE VO/NHẠC. `gates.qa` = `pending`.**
  Không còn blocker/major về hình. Reviewer **không nghe** giọng đọc/nhạc (người dùng cũng chưa nghe); mục nghe VO là việc còn mở của con người, không được ghi là đã duyệt. Không chuyển publish-ready trước khi nghe duyệt.

## Bằng chứng đã xem (trích mới từ MP4, thư mục tạm `/tmp/ds34qa.b29n`, không dùng ảnh/json cũ)

1. 162 khung, **mỗi 0,5s** (0–80,5s), tạo contact sheet 3 khung/hàng ở 720px rộng/khung, xem **mọi khung 1s** (81 khung, 27 tấm) để đọc chữ, nhãn, biên.
2. **Khung chuyển cảnh**: ranh giới nhịp 20,06; 32,12; 35,06; 42,08; 48,94; 52,6; 62,32; 69,42; 73,24 tại +0,1 / +0,25 / +0,4s, 640px/khung (9 ranh giới đã xem; các ranh giới 2,54; 7,0; 14,4; 58,02; 77,76 chỉ xem qua khung 0,5s/1s, chưa xem +0,1/+0,25/+0,4). Cross-fade/vẽ-dần giữa nhịp không sinh chồng hình ngoài ý đồ.
3. **Crop 1080x640 full-res**: 12,5s và 17,5s (nhịp 4, 5: cột đếm, Cam/bà Hai, thư), 22s và 27s (nhịp 6), 50,5s và 51,7s (nhịp 10), 65s và 67,5s (nhịp 13, dấu X), 71s và 74s (nhịp 14, 15).
4. Đo kỹ thuật: ffprobe, ebur128, volumedetect. Chạy lại `video/tools/check-layout.mjs`.

## Chồng hình / biên / safe zone (trọng tâm)

| Hạng mục | Kết quả |
|---|---|
| Chồng chữ-chữ, chữ-hình, hình-hình | **Không thấy** ở bất kỳ khung nào đã xem (kể cả khung 0,5s và chuyển cảnh). |
| Nhãn dính hộp | Không. Gần nhất: "có thể phải chờ gom" (nhịp 10, ~50,5s) cách khung danh sách khoảng 24px và cách hàng thư ~25px (crop full-res); không chạm. "tốn sức nơi nhận" (nhịp 13) cách quầy ~20px. Chấp nhận được. |
| Tràn safe zone | Không. Tiêu đề bắt đầu y~275 (> 250), phụ đề kết thúc y~1450 (< 1470), nội dung x 66–900. Ornament viền là trang trí, không phải chữ. |
| Cột đếm nhịp 4–5 so với đò | Cột (x~665–710) nằm trên đò; crop 12,5s/17,5s cho khoảng hở ~40px tới mặt sông, không chạm quầy. Lời người sửa ghi 15–19px là cận dưới; thực tế hở đủ. |
| Dấu X nhịp 13 | Nằm **trên** quầy (crop 67,5s), không đè mái quầy; vẫn đọc được là "nơi nhận quá tải". |
| Cam co 0,85 → 0,75 | Vẫn nhận ra ngay (khăn đỏ, túi chàm, ở 22s cao tương đương bà Hai/thợ chèo). Không coi là lỗi. |
| Khoảng trống phần dưới | Nhịp 6/11/12 để trống dải y 1300–1480 (an toàn cho UI nền tảng), không phải lỗi. |

`check-layout.mjs` tự chạy lại: `captions 31; >2 lines 0; <1.2s 0; cue overlaps 0; layout frames 240; layout errors 0; tight 0`, exit 0. Nhận xét độc lập: công cụ chỉ kiểm hộp bao ở 16 phase/nhịp tại trạng thái tĩnh, nên không thay được việc xem khung; kết quả máy khớp với kết quả xem tay (không phát hiện thêm lỗi nào mà công cụ bỏ sót). Lưu ý: lần chạy này ghi đè `exports/layout-check.json` (nội dung cùng kết quả sạch).

## Lỗi / ghi chú (không chặn gate hình)

| # | Mức | Timestamp | Mô tả |
|---|---|---|---|
| 1 | minor | 33–69s (nhịp 7–13) | Hình mờ của cảnh trước ("giấy dó soi ngược") lộ sau cảnh mới, ~8–10% độ đậm (Cam, đò, danh sách, đồng hồ cát). Có chỗ nằm xuyên qua vật thể thật, ví dụ bóng đồng hồ cát nằm trong khung danh sách ở 50,5s và trong "tờ 2" ở 65s. Phù hợp ý đồ nhịp 7 (mặt sau tờ giấy) nhưng kéo dài tới nhịp 13 thì gây nhiễu nhẹ. Đề xuất: giảm độ đậm hoặc tắt từ nhịp 9. |
| 2 | minor | 42,08–48,94s (nhịp 9) | Storyboard ghi "10 mũi tên nhỏ 'tác giả?' → gộp còn 2 mũi tên". Video chỉ có 1 mũi tên + 10 ô trống; "gộp còn 2" chỉ nằm trong chữ. Hình không mâu thuẫn chữ, nhưng chưa vẽ đúng storyboard. Bản cũ (frame-final-47) đã như vậy, nên **không phải hồi quy do sửa chồng hình**. |
| 3 | minor | 2,5–7s; 73–81s | Tiêu đề "Làng Đình Sinh · 5 xóm" ngắt dòng mồ côi chữ "xóm" ở nửa đầu nhịp 2. Phụ đề 70–72s có dòng mồ côi "đắt". Chỉ thẩm mỹ. |
| 4 | minor | metadata | `exports/production-check.json` cũ: sha256 `61203aec…`, ngày 2026-11-04, không khớp bản render hiện tại. Cần cập nhật khi chốt. |

Không có blocker. Không có major. Không có nhấp nháy mạnh (đổi cảnh bằng vẽ-dần/cross-fade ~0,4s, độ tương phản thấp).

## Nội dung

- Chữ trên màn hình khớp script v3.1: tiêu đề từng nhịp ("1 món — 1 chuyến", "10 món — 10 chuyến", "100 kiểu bát — 100 lá thư — 100 chuyến", "Một lá — cả danh sách — một chuyến", "ROUND TRIP", `request → response = ≥ 1 round trip`, "đường xa → mỗi lượt lâu hơn", `chatty I/O`, `N+1`, "ví dụ Rails: 1 + 10 = 11 lần hỏi / gộp còn 2", `batching · ít lần gửi, mỗi lần to hơn`, "có thể phải chờ gom", "gói có giới hạn", `partial failure`, "cả lô / không gì" – "từng món" – "chỉ rõ món nào lỗi", `pagination · page token`, "Khác với làng: không cần chờ từng lá", "gửi song song được", "nhiều đường quá → tốn sức nơi nhận", cartouche kết, "Tập sau: Xóm Chè chờ ba giờ"). Không có số độ trễ nào trên màn hình. Số duy nhất là 1+10=11→2 (ví dụ Rails) và các số hư cấu 1/10/100/5 xóm.
- Nghĩa hình sau khi dời bố cục được giữ: nhịp 1 (một chồng thư, đò chở một lá), 4–5 (vạch đếm cột bến, tối, bà Hai chưa đủ giá), 6 (Cam, một lá danh sách, hai quầy: gạch chéo cả lá vs ✓ + một ✗), 7–8 (Client/Server, mũi tên đi về, đồng hồ cát), 10 (nhiều thư gom thành một danh sách, đồng hồ cát, nhãn giới hạn), 11 (hai nhánh), 12 (tờ 1 → tờ 2, ô page token), 13 (đò đơn, rồi nhiều mũi tên song song, X ở nơi nhận), 15 (bà Thơm nón lá, giỏ đeo hông, sách danh mục, đường quanh co). Chỉ có ghi chú #2 ở trên.
- Nhãn: truyện làng là hư cấu và được nói rõ ở disclaimer cuối ("Làng hư cấu / Giọng đọc TTS"). Nhịp 14 (OPINION) vẫn nằm trong câu "Thư nhẹ mà đường xa, thì cái đắt…" có điều kiện; không có nhãn nói thành lời, đúng như script/bible.
- Phụ đề `captions/ds34.vi.srt`: 31 cue, khớp từng từ với cột VO của script (đã so tay cả bảng: nhịp 1–15 và câu outro "Follow kênh và ấn thích để không bỏ lỡ video mới!"); thuật ngữ round trip, chatty I/O, N+1, batching, partial failure, pagination viết đúng. Cue cuối 77,76–80,32s trước khi video kết thúc 80,875s.
- Outro: câu follow hiện cùng hai dòng disclaimer ở khung cuối (từ ~80s), đúng quy ước outro series.
- Mô tả (`publish.md`): có dòng "Đình Sinh là làng hư cấu…" và "Giọng đọc trong video là giọng tổng hợp (TTS)" ở cả ba nền tảng.
- License (`assets/LICENSES.md`): đàn tranh VCSL CC0, log drum VSCO CC0, font Alfa Slab One + Noto Serif OFL, TTS Thanh Bình Apache-2.0 theo trang mô hình (quyền dùng do chủ series xác nhận 2026-10-26). Đầy đủ cho các asset đã biết.
- PII/nhạy cảm: không có (không terminal, không tab, không tên người/công ty thật).

## Kỹ thuật

| Chỉ số | Kết quả | Mục tiêu |
|---|---|---|
| Độ phân giải | 1080x1920 | đạt |
| FPS | **24** (avg 24/1) | 30 chuẩn; 24 là chuẩn Lemo, đã chấp nhận ghi ở `docs/04` (chưa xác nhận từng nền tảng, thử đăng nháp) |
| Codec | H.264 High yuv420p bt709 / AAC LC 48 kHz stereo | đạt |
| Độ dài | 80,875s | 30–90s, đạt |
| Âm lượng | -14,0 LUFS integrated, LRA 2,6 LU, true peak -1,7 dBFS, max sample -1,7 dB | gần -14 LUFS, TP ≤ -1; đạt, không clip |

## Việc còn mở (con người)

- [ ] **Nghe toàn bộ MP4 cuối**: giọng Thanh Bình đọc "round trip", "chatty I/O", "N+1", "batching", "pagination", nhịp ngắt câu, độ lớn đàn tranh/mõ so với lời. Chưa ai nghe (reviewer không nghe được, người dùng chưa nghe). `pronunciation.tsv` mới đối chiếu qua chữ, không qua tai.
- [ ] Sau khi nghe: cập nhật `gates.qa` sang `passed` (hoặc `failed` kèm timestamp).
- [ ] Cập nhật `exports/production-check.json` (ghi ghi chú #4).
