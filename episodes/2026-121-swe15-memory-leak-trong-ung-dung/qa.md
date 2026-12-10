# QA — 2026-121-swe15-memory-leak-trong-ung-dung (SWE-15, brick-toy 2D)

Ngày: 2026-12-10. Người kiểm: qa-reviewer (độc lập). Bản kiểm: `exports/swe15-memory-leak-trong-ung-dung.vi.mp4`. Không sửa video.
**Kết luận: FAILED** (2 major cần sửa trước khi qua; không có blocker). `gates.qa: failed`.

## Lỗi
| # | Mức | Thời điểm | Mô tả | Đề xuất |
|---|---|---|---|---|
| 1 | major | toàn phim (rõ nhất 0:00–0:04 tiêu đề; 0:27–0:30 phụ đề; 0:47; 1:04) | Font Fredoka vẽ sai các chữ Việt có dấu chồng: "vẫn" ra "vãn" (mất mũ ^, chỉ còn ngã), "cần" ra "cãn", "gần" ra "gãn", "nhất"/"biết" như "nhãt"/"biẽt", "ấn" (outro) như "ãn". Đã phóng khung 0 (nearest-neighbor) xác nhận. Hook "Có GC vẫn tăng" đọc nhầm thành "vãn". Dấu hỏi "chỉ" thì đọc được ở phóng to, nhưng nhỏ trên điện thoại dễ ra "chi". | Đổi font cho tiêu đề/thẻ/phụ đề sang font có glyph dấu chồng đúng (hoặc dựng lại chữ bằng font khác chỉ cho các ký tự ẫ ầ ấ ế ề ể). Kiểm lại bằng phóng đại trên mọi từ có â/ê/ô + dấu. |
| 2 | major | 0:10–0:18 (nhịp 3) | Cụm hình chính (gốc đen + dây + gạch ở hai làn) lệch trái: hộp bao ~x 255–633, tâm ~444, lệch ~96 px khỏi x=540 (nửa phải làn trống). Vi phạm luật 10 (cụm chính căn x=540); storyboard khai không có lệch có chủ ý; `check_center` chỉ đo khối chữ nên không bắt được. | Căn cụm gốc-dây-gạch quanh x=540 (hoặc dịch gạch ra giữa/đặt đối xứng), hoặc ghi lệch có chủ ý. |
| 3 | minor | 0:04–0:10, 0:26–0:40, 0:58–0:66 | Nửa dưới và khoảng giữa khung trống nhiều (vd. 0:05–0:07 chưa có khay, y 600–1300 chỉ có đế nền; nhịp 3, 5, 6 lane cao ~y 1050–1300 trống; outro y 740–1500 trống). Bố cục lệch về nửa trên. Không chồng hình. | Đẩy cụm xuống/giãn ra hoặc phóng to cụm chính ở nhịp 3, 5, 6. |
| 4 | minor | 0:37–0:40 (nhịp 6) | Nhãn "không giới hạn"/"có giới hạn" nền mờ + chữ xám nhạt khi vừa hiện (khung 38,9 s), tương phản thấp; cỡ chữ ~30 px sát ngưỡng. Hai cột 12 vs 2 viên không số, có nhãn và phụ đề "nhiều hơn hẳn": đủ rõ là minh hoạ, rủi ro đọc thành số liệu thật thấp. | Cho nhãn hiện đủ độ đậm trước khi cột đạt đỉnh. |
| 5 | minor | 1:06–1:07,8 (kéo ra ×0,72) | Chữ outro và nhãn "Giọng đọc tạo bằng TTS (AI)" co còn ~21 px (< 30 px) trong ~1,8 s cuối. Tâm khay vẫn x=540. | Chấp nhận được nếu giữ khung tĩnh ≥ 1 s ở cỡ đầy đủ (đã có 0:64–66); ghi nhận. |
| 6 | minor | 0:04, 0:10, 0:18, 0:26, 0:31, 0:40, 0:51, 0:58, 0:63 (9 cú whip, 0,46 s) | Whip ngang (TREATMENT ghi "dọc") để lại bóng mờ nhiều lớp và pill phụ đề mờ chồng bóng; huy hiệu đứng yên đúng yêu cầu. Chồng hình có chủ ý nhưng 9 lần/68 s có thể gây khó chịu. Không có nhấp nháy sáng/tối mạnh. | Xem trên điện thoại; nếu khó chịu thì giảm số lớp bóng. |
| 7 | minor | `assets/LICENSES.md` | Còn dòng mẫu trống đầu bảng; ghi chú engine 2D lấy từ ALG-04 nằm ở CREDITS/TREATMENT, không có trong LICENSES. | Xoá dòng trống, thêm ghi chú. |
| 8 | nhận xét | TREATMENT §1 | Lệch khỏi demo 3D của style (2D plan view, engine ALG-04) đã khai minh bạch; không ảnh hưởng chính xác nội dung. Chấp nhận. | Chủ kênh quyết. |

## Kết quả theo mục
**Nội dung**
- Chữ/code trên hình khớp script v2 và `onscreen.json`: code 4 dòng `profile_leaky` và 3 dòng `lru_cache(maxsize=128)` đúng từng ký tự; 1000/1000/2000/128; thẻ nhịp 3, 5, 6, 8, 9 khớp. PASS (trừ lỗi glyph #1). Không còn weakref / maxsize=None / "thường" trong script, phụ đề, onscreen.
- Phụ đề khớp VO (SRT = captions/ = exports/), số bằng chữ số, ≤ 2 dòng × ≤ 30 ký tự (đã kiểm bằng script), thuật ngữ đúng chính tả. PASS.
- Nhãn OPINION: thẻ vàng "Theo mình:" và VO nhịp 8 giữ "Theo mình" 2 lần. PASS. "Ví dụ giả định" hiện từ khung 0 đến hết nhịp 9, không trượt theo whip, tâm 539–540 ở mọi khung đo. PASS.
- Nhãn TTS (AI) ở outro, câu outro đúng `outro.vi.txt`. PASS.
- Mô tả (ghi chú TTS): chưa có `publish.md`, chưa kiểm được; không áp dụng dòng "làng hư cấu" (không phải Đình Sinh).
- Khớp hình–lời: gạch/khay khớp VO các nhịp 2–9 (1000 giữ nguyên qua gc.collect, đẩy gạch ở nhịp 7, hàng rào nhịp 8). PASS. Khay 48/96 gạch và cột 12/2 là minh hoạ, không số; rủi ro hiểu thành số liệu thấp.
- PII/nhạy cảm: không có. PASS.

**Kỹ thuật** (ffprobe/ffmpeg)
- 1080×1920, H.264 yuv420p, AAC 48 kHz stereo, 24 fps (docs/04 ghi 24 fps của Lemo chưa xác nhận từng nền tảng, thử đăng nháp), dài 67,83 s (khớp báo cáo). PASS.
- Loudness −14,1 LUFS, LRA 2,0 LU, true peak −2,1 dBFS, không clip. PASS. Nhạc có lấn lời hay không: cần người nghe.

**Khả năng xem**
- Tâm x=540 (đo nét mực/pixel trên 18 khung mp4): huy hiệu 539–540, viên phụ đề 539,5–540, chữ phụ đề 539,5–540, khay outro 540. PASS ngoại trừ cụm nhịp 3 (#2).
- Vùng an toàn: chữ trong x 180–900, phụ đề y ≤ 1435 (≤ 1440). Thẻ code 744 px vượt 12 px mỗi bên (nền thẻ), chữ trong vùng; viên phụ đề rộng nhất ở nhịp 2 (x 156–923) vượt vùng, chữ (x 257–822) trong vùng. Đánh giá: chấp nhận được. Code 30 px Inconsolata đọc rõ ở khung phóng; hơi nhỏ trên điện thoại.
- Chồng hình ngoài ý đồ: không thấy chồng chữ/nhãn/khung ở khung tĩnh (xem 68 khung 1 fps + các khung whip + khung 0,5 s ở nhịp 6–9). Nhãn cột nhịp 6 cách viên phụ đề ~36 px, không chạm.
- Hook trong 3 s: khung 0 đã đủ tiêu đề, huy hiệu, khay đầy dần, phụ đề; không chip mã tập. PASS (nhưng "vẫn" bị đọc thành "vãn", xem #1).
- Không có nhấp nháy mạnh.

## Danh sách cần người nghe / xem điện thoại
1. Nghe toàn phim (chưa ai nghe): ngắt câu, nhạc không lấn lời, khoảng im ở bước ngoặt.
2. Phát âm TTS (`pronunciation.tsv`, status ear?): "dict" đọc bằng "dick t" (nghe có thể kỳ lạ hoặc phản cảm, nhịp 2, 3; cân nhắc biến thể khác như "dik shun airy"/"dictionary" nếu nghe tệ); "garbage collecter" (dựng lại bằng Whisper ra "cabbage collector"); "G C dot collect"; "trace malloc"; "L R U cache"; "max size"; "cache"; "object".
3. Xem trên điện thoại thật: độ đọc chữ dấu chồng sau khi sửa #1; code 30 px; nhãn cột nhịp 6; cảm giác 9 cú whip.
4. Xác nhận 24 fps trên nền tảng (đăng nháp).

Không đổi `stage`. Sau khi sửa #1 và #2 cần QA lại (delta: dựng lại khung có dấu chồng và nhịp 3).


---
## Cập nhật sản xuất sau QA (motion-producer, 2026-12-10) — CHƯA QA lại
Sửa #1 (font Fredoka -> Nunito, đủ dấu chồng), #2 (nhịp 3 thành hai cột đối xứng quanh x=540, tâm hình 539,5), #3 (nhịp bố cục DY, nhãn cột nhịp 6 hiện đủ độ đậm ngay), #4 (nhãn nhịp 6), #5 (kéo ra ×0,8, chữ outro ≥ 35 px), #7 (LICENSES), #8 (TREATMENT ngang), và đổi phát âm dict -> "D I C T". Cần QA kiểm lại các khung liệt kê trong báo cáo. `gates.qa` vẫn `pending`.


---
## QA delta lần 2 (qa-reviewer độc lập, 2026-12-10)
Bản kiểm: `exports/swe15-memory-leak-trong-ung-dung.vi.mp4` (mới). Không sửa video. **Kết luận: PASSED** (không major; còn minor và mục cần người nghe). `gates.qa: passed`, stage giữ `production`.

| # | Lỗi cũ | Kết quả |
|---|---|---|
| 1 | Font dấu chồng (major) | ĐÃ SỬA. Nunito: "vẫn" (hook, khung 0) có đủ mũ + ngã; phụ đề "cần", "biết", "chỉ", "còn", "gần", "nhất", "ấn", "để" (outro) phóng nearest-neighbor đều đúng dấu; "chỉ" giữ dấu hỏi, không thành "chi". |
| 2 | Nhịp 3 lệch tâm (major) | ĐÃ SỬA. Đo pixel trên khung ~16–18 s: gốc đen trái x 299–400 (tâm 349,5), phải 679–780 (729,5); thẻ trái 182–517, thẻ phải 562–897 (tâm 349,5 / 729,5); gạch phải 677–783 (730). Trung bình hai cột = 539,5, đối xứng quanh 540 (±1). Chữ thẻ trong x 200–870, trong vùng an toàn 180–900. Hai thẻ ngắt 2 dòng đọc tốt, cỡ ~30 px. Chữ khớp script: "Không còn truy cập được → thu hồi" / "Còn truy cập được → giữ lại". |
| 4 | Nhãn nhịp 6 | ĐÃ SỬA. Khung ~39 s: "không giới hạn" (tâm ~360) / "có giới hạn" (~720) đã đậm, rõ, đối xứng quanh 540. |
| 5 | Chữ outro nhỏ | ĐÃ SỬA. Khung cuối (68 s): chiều cao chữ hoa ~30 px (cỡ ~40 px), nhãn "Giọng đọc tạo bằng TTS (AI)" cỡ ~34 px; không còn ~21 px. |
| 3 | Khoảng trống | Còn nhưng chấp nhận được: nhịp 3 trống y ~1100–1300, outro nửa dưới trống (~y 900–1450) vì bàn xếp lên trên; không chồng hình. minor. |
| 6 | 9 cú whip | Đổi sang ngang, TREATMENT khớp. Chênh sáng trung bình giữa hai khung liên tiếp tối đa 8,2/255 (không chớp mạnh). Huy hiệu đứng yên. Vẫn nên xem điện thoại. minor. |
| 7 | LICENSES | ĐÃ SỬA: không còn dòng mẫu trống, có Nunito và ghi chú engine 2D ALG-04. |

Không hồi quy:
- Kỹ thuật: 1080×1920, H.264, AAC, 24 fps, dài 68,13 s (VO kết thúc xa dưới 82 s). Loudness −14,2 LUFS, LRA 2,0, true peak −2,2 dBFS, không clip.
- Phụ đề: 29 cue, ≤ 2 dòng × ≤ 30 ký tự (đã kiểm bằng script), số bằng chữ số (1000, 2000, 128), `captions/` = `exports/`. Phụ đề "dict" giữ nguyên chữ viết, VO đọc "D I C T" (pronunciation.tsv).
- Huy hiệu "Ví dụ giả định" có ở khung 0, 16, 18, 39 (tâm ~540). Khung 0 đủ hook, tiêu đề, khay, phụ đề. Không còn weakref / maxsize=None.
- Hình–lời: kiểm điểm nhịp 3 (thẻ + gạch giữ lại, viền xanh khi VO "vẫn truy cập được"), nhịp 6 (cột không giới hạn khi VO "cache không giới hạn tăng"), outro. Khớp.
- Tâm: phụ đề, huy hiệu, khay outro, cụm nhịp 6 đều quanh 540.

Còn lại (minor, không chặn): khoảng trống nửa dưới nhịp 1–3, outro. Chữ code 30 px hơi nhỏ trên điện thoại.

**Cần người nghe / xem điện thoại (chưa ai nghe)**: "D I C T" (nhịp 2–3), cache, maxsize ("max size"), garbage collector ("collecter"), trace malloc, L R U cache, G C dot collect; ngắt câu, nhạc không lấn lời; độ đọc chữ trên điện thoại; cảm giác 9 cú whip; 24 fps trên nền tảng; `publish.md` chưa có (ghi chú TTS).
