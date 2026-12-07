# QA — 2026-077-alg10-khong-dung-so-thuc-de-tinh-tien

**Verdict hiện hành (QA delta 2026-12-06, bản render 19:57): PASSED** — 0 blocker, 0 major, 5 minor còn lại (xem "QA delta"), điều kiện nghe (#7) thuộc chủ kênh ở publish.md. Hai major của vòng 1 (khung 0 trống, nhịp 3 quá tải) đã đóng. Bản render: `exports/alg10-khong-dung-so-thuc-de-tinh-tien.vi.mp4`. Phần dưới "Vòng 1 (lưu lịch sử)" là kết quả bản cũ, KHÔNG còn hiệu lực nếu mâu thuẫn với delta.

## QA delta (sau sửa)
Phương pháp: trích khung full-size từ mp4 mới (0, 0,2, 0,5, 1, 3 s; 19,5–22,75 s; 48,5/48,75; 58,5–62; 66–70,5; 73–83,8 s), crop phóng đại, đo bbox nét mực bằng ffmpeg, ebur128, volumedetect quanh ba khoảng lặng, đọc license thư viện nhạc trên đĩa.

| # vòng 1 | Kết quả | Chi tiết |
|---|---|---|
| 2 (major) khung 0 | **Đóng** | Khung 0, 0,2, 0,5, 1 s: tiêu đề, `print(0.1+0.1+0.1)`, `0.30000000000000004`, `print(... == 0.3)`, `False`, "chạy thử · Python 3.9.6", nhãn ví dụ giả định, phụ đề đều có sẵn, đứng yên. Hook đủ thông tin khi tắt tiếng. Khung 3 s: thêm tô vàng `0.1 + 0.1 + 0.1`, phụ đề đổi "Kết quả không phải 0.3…". Không chồng hình. |
| 1 (major) nhịp 3 | **Đóng, còn minor** | 19,5 s thẻ float đang viết; 21,5 s cent/ghi chú còn đang viết; **21,75–22,1 s toàn trang hoàn chỉnh và đứng yên** (`100000.00000133288` khoanh, "một máy, một lần chạy · Python 3.9.6", `10000000 → 100000.00`, "giỏ 5 mục giả định: float in 25.64, đúng nhưng không có gì đảm bảo"); whip bắt đầu ~22,1, ở 22,25 trang vẫn đọc được, 22,75 đã sang trang "CÁCH 1". Trang đầy chỉ đứng yên ~0,4 s (cộng ~0,3 s lúc trượt) nên hai dòng cuối chủ yếu đọc theo lúc bút viết. Nhận xét: chấp nhận, ghi minor M1. |
| 3 whip 48,5 s | **Đóng** | 48,5 s dải đã đổi "CẦN TỰ LÀM TRÒN", nhãn ví dụ giả định đủ, không chạm; 48,75 s nhãn đã mờ cùng dải, không chồng. |
| 4 KWD | **Đóng phần lớn** | Hàng KWD viết từ ~68,5 s, đủ `KWD 3` ở 69 s (cue "VND và JPY có 0, / KWD có 3." chạy 66,6–69,7 s là một khối 2 dòng nên chỉ còn lệch ~2 s ở dòng KWD, trước ~3,5 s). Minor M2. |
| 5 nhãn miễn trừ | **Đóng, còn minor** | Có từ 73 s (2 dòng, căn tâm) đến hết, kể cả outro 83,8 s. Nhưng nhãn bị xoá và viết lại khi chuyển sang outro: 80,0 s còn; 80,5 s không có; 81 s mới viết dở "Kiến thức lập trì"; đủ lại từ ~82 s. Khoảng trống ~1–1,5 s. Minor M3. |
| 6 license | **Đóng** | Xem mục License. |
| 7 phát âm | **Mở (danh sách nghe)** | float, Decimal, EUR, JPY, KWD: chủ kênh nghe ở publish.md. Không phải blocker hình/kỹ thuật. |

Chữ mới "khuyến nghị: do quy tắc của hệ thống/nghiệp vụ quyết định, không phải mặc định thư viện": nằm cuối nhịp 7 (viết ~58,5–59,5 s; thấy rõ ở 59,4 s, 2 dòng, căn tâm, dưới hai thẻ 0.09/0.08, không chạm phụ đề), KHÔNG ở dưới dải "QUYẾT ĐỊNH NGHIỆP VỤ" nhưng vẫn cùng nhịp. Chữ **trùng từng ký tự** với đề xuất m2 của `fact-check.md` (dòng 81) và storyboard nhịp 7; không thêm khẳng định mới, không viện dẫn quy định. Không cần kiểm lại fact-check.

**Kỹ thuật (đo lại)**: 1080×1920, H.264/AAC, 24 fps (ngoại lệ Lemo), 83,875 s video / 83,93 s audio. Loudness −14,0 LUFS, LRA 2,0 LU, **true peak −2,2 dBFS** (ebur128 peak=true, không clip). Ba khoảng lặng thật còn nguyên (mean 0,25 s: 37,1 s −54,1 dB; 47,0 s −51,5 dB; 55,7 s −56,2 dB, so với −14…−21 dB hai bên). Phụ đề: `subtitles_vi.srt` không đổi (34 cụm, cue KWD 66,6–69,72 s như cũ); phụ đề trong mp4 khớp (3 s, 59 s, 66–70 s, 73–83 s đã xem).

**Căn tâm x=540 (bbox nét mực trên mp4 mới, ngưỡng tối)**: outro khung "Follow kênh…" x 186–893 → 539,5; pill "Giọng đọc tạo bằng TTS (AI)" 187–893 → 540,0; nhãn miễn trừ outro 304–775 → 539,5; nhãn ví dụ giả định 324–755 → 539,5; phụ đề 79,5 s 368–711 → 539,5; dải "TÓM LẠI" 372–708 → 540,0; thẻ nhịp 9 thứ nhất 194–889 → 541,5 (gồm bóng đổ), thẻ thứ hai 190–889 → 539,5. Giá trị 534,5 đo trước ở 79,5 s là **nét khoanh bút "quyết định nghiệp vụ"** (đầu nét tràn trái, chữ và vệt vàng thực 285–795 → 540); chữ + khoanh đo lại 190–887 → 538,5; không phải lệch bố cục. Tất cả ≤1,5 px (lề bóng đổ). Đạt.
**Safe zone**: nhãn đầu y≈262–312, phụ đề y≤1440, chữ x≥186; outro hộp 186–893. Đạt (cỡ chữ dưới docs/04 là mục mở đã biết).

**License nhạc (xác minh được)**: `~/lemo-opuscar/core/audio/instruments/vcsl/LICENSE` = "CC0 1.0 Universal" và `vcsl/README.md` ("This collection is under a Creative Commons 0 license… no credit"); `vsco2ce/LICENSE` = "CC0 1.0 Universal" (VS Chamber Orchestra: Community Edition); `freepats/kalimba/readme.txt` = "Published under the terms of Creative Commons CC0 public domain dedication". `video/mix.py` chỉ dùng kalimba, marimba, glockenspiel, vibraphone, vibraphone_bowed, harp, cellos_pizz (không dùng piano_fb/muldjord_kit, các mẫu CC-BY). `video/CREDITS` và `assets/LICENSES.md` khớp (CC0). Lưu ý: tôi xác minh từ thư viện cục bộ của Lemo, không tải lại từ nguồn trực tuyến; `video/out/instruments.txt` chỉ là dòng credit chung (không per-file). Ghi công không bắt buộc (CC0), có thể giữ dòng "Samples (CC0)…" tuỳ chọn trong mô tả.

### Lỗi còn lại (đều minor, không chặn gate)
| # | Mức | Vị trí | Mô tả |
|---|---|---|---|
| M1 | minor | 21,75–22,25 s | Trang nhịp 3 hoàn chỉnh chỉ đứng yên ~0,4 s trước whip; hai dòng cuối (`100000.00`, "float in 25.64…") đọc chủ yếu lúc bút viết. Nếu muốn chặt hơn, giữ thêm ~0,5 s. |
| M2 | minor | 66,6–69,7 s | Cue "KWD có 3." hiện cùng khối với "VND và JPY có 0," từ 66,6 s, hàng KWD viết 68,5 s (lệch ~2 s, đã giảm từ ~3,5 s). |
| M3 | minor | 80,2–82 s | Nhãn miễn trừ bị xoá/viết lại khi vào outro, trống ~1–1,5 s (storyboard ghi "đến hết"). |
| M4 | minor | cả phim | Cỡ chữ dưới docs/04 (mục mở đã biết). Bitrate video thấp (834 KiB/84 s): kiểm banding trên điện thoại. |
| M5 | minor | phát âm | #7 vòng 1: nghe float, Decimal, EUR, JPY, KWD (chủ kênh). Nếu sai, sửa `pronunciation.tsv`. |

**Điều kiện qua gate**: lỗi hình/kỹ thuật đã đóng. Điều kiện còn lại thuộc người: (1) chủ kênh nghe phát âm (M5) trước khi đăng, ghi vào publish.md; (2) publish.md cần dòng TTS trong mô tả. QA không nghe trực tiếp; phát âm chỉ dựa Whisper vòng 1.

---
# Vòng 1 (lưu lịch sử, đã thay bởi delta ở trên)

## Lỗi (vòng 1)
| # | Mức | Vị trí | Mô tả | Đề xuất |
|---|---|---|---|---|
| 1 | **major** | nhịp 3, 17,9–21,8 s | Quá tải trong 3,6 s lời đọc: dải "KHÔNG ĐẢM BẢO", thẻ float (3 dòng + khoanh 11 chữ số + 2 dòng ghi chú "một máy / một lần chạy · Python 3.9.6"), thẻ cent, ghi chú giỏ 5 mục (2 dòng). Bút chưa viết xong khi nhịp kết thúc: ở 21,5 s thẻ cent mới tới `100000.0` (chưa có `.00`), ghi chú giỏ 5 mục mới tới "nhưng không có gì đ"; whip bắt đầu ngay, ghi chú chỉ đọc đủ lúc trang đang trượt (22,3 s, đã ở mép trên khung). Kết quả đúng của cách số nguyên (`100000.00`) và dòng "float in 25.64, đúng" gần như không đọc được ở trạng thái tĩnh. Nhãn "một lần chạy" thì có đủ ở 21 s. | Rút chữ nhịp 3 (bỏ ghi chú giỏ 5 mục hoặc thẻ cent), hoặc giữ trang thêm ~1,5 s trước whip (cần kéo dài khoảng lặng/nhịp), hoặc tăng tốc bút. |
| 2 | **major** | khung 0–3 s | Khung 0 gần như trống (chỉ một chấm); bút viết dần: tiêu đề đủ ~2,0 s, `0.30000000000000004` ~3,5 s, `False` ~5 s, "chạy thử · Python 3.9.6" ~7,5 s. Hook không "đủ thông tin" ở khung 0 như TREATMENT và quy tắc tech-shorts (hook hiện trọn thông tin ngay) yêu cầu; tắt tiếng, 3 s đầu mới có tiêu đề + dòng lệnh 1, chưa có kết quả sai. `exports/poster.jpg` nên kiểm (không thuộc video). | Cho hook hiện sẵn hoặc viết nhanh (≤0,8 s); hoặc chủ kênh duyệt ngoại lệ ghi vào storyboard (hiện storyboard còn ghi hook "nhìn trọn khung"). |
| 3 | minor | 48,5–48,8 s (whip nhịp 6→7) | Trang cũ (dải "KHÔNG TỰ LÀM TRÒN", 1/3, quantize) trượt lên và đè/chạm nhãn cố định "Mọi số tiền trong video là ví dụ giả định" (đỉnh dải ~308 so với đáy nhãn ~312); vài khung (≈3–4). Chuyển cảnh, nhãn giữ đọc được. | Cho nhãn ở lớp trên + mờ dải khi qua, hoặc chấp nhận. |
| 4 | minor | 19–21 s, 66–69 s | Phụ đề đi trước hình: 66–69,7 s phụ đề "KWD có 3." nhưng hàng KWD chưa có trên bảng (hiện ~70 s; ở 68 s hàng 5 trống). | Dời hàng KWD sớm ~3 s. |
| 5 | minor | nhịp 9, 73,5–79,9 s | Storyboard ghi nhãn "không phải tư vấn tài chính, pháp lý hay kế toán" hiện "≈ 10 s đến hết phim"; thực tế hiện ~73,5→79,9 s (≈6,4 s), mất ở outro. Đủ thời gian đọc (2 dòng) nhưng sai ghi chú, không có ở cảnh outro. | Sửa storyboard hoặc giữ nhãn đến hết. |
| 6 | minor | license | `assets/LICENSES.md` ghi nhạc CC0 (freepats "xem file"); `video/out/instruments.txt` chỉ có một dòng credits chung "Samples (CC0): FreePats, VS Chamber Orchestra CE, VCSL", **không liệt kê license từng nhạc cụ**; `video/CREDITS` lại ghi "CC0/CC-BY". Mâu thuẫn, không xác minh được từng sample (kalimba, marimba, glockenspiel, vibraphone, harp, cello pizz). FreePats có mục CC-BY. | Đối chiếu license từng file mẫu thật trước khi đăng; nếu CC-BY thì thêm ghi công vào mô tả. |
| 7 | minor | phát âm (cần nghe) | Whisper nghe sai/lạ: "float" → "phần/furload" (nhịp 2, 3, 5), "Decimal" → "decimals/deximo" (nhịp 5, 6, 9), EUR → "eoa", JPY → "jpqi", "thực dấu phẩy" nhịp 2 mơ hồ. Không flag: cent ("xen"), ISO 4217, HALF_UP, DOWN, quantize, VND. | Chủ kênh nghe: float, Decimal, EUR, JPY, KWD (nhịp 2, 3, 5, 6, 8, 9); nếu sai sửa `pronunciation.tsv`. Không phải blocker kỹ thuật. |
| 8 | nit | 21 s | Khoanh oval 11 chữ số cắt qua dấu chấm sau `100000` (đúng ý đồ). | Không. |
| 9 | nit | 79,5 s | Nét khoanh "quyết định nghiệp vụ" chạm chữ q và vụ ở hai đầu (có chủ ý, kiểu bút). Dải "CÁCH 1 · SỐ NGUYÊN" chữ sát mép dải (322–758 trong 317–765). | Không. |
| 10 | nit | 48,7 s | Vạch cắt chạm cạnh phải chữ `3` thứ hai (vạch sau `0.33`, đúng ý, không in `0.33`). | Không. |

## Checklist
**Nội dung**
- Chữ trên hình khớp bảng "Chữ trên màn hình": Đạt (xem trực tiếp: tiêu đề, code hook, `0.30000000000000004`, False, `float = nhị phân`, "0.1 chỉ lưu gần đúng", `100000.00000133288`, `19.99 → 1999 cent`, `cents`, `Decimal("0.1")`/`Decimal(0.1)` ✓/✗, 57 chữ số xuống dòng, 28 chữ số 3, `.quantize(Decimal("0.01"))`, 4 mode 7.33/7.32/7.33/7.32, 0.09/0.08, USD 2 EUR 2 VND 0 JPY 0 KWD 3, ISO 4217 List One 2026-09-17, câu chốt). Hai dải mới đúng bảng B (8 nhãn dải băng: NGUYÊN NHÂN, KHÔNG ĐẢM BẢO, CÁCH 1, CÁCH 2, KHÔNG TỰ LÀM TRÒN, QUYẾT ĐỊNH NGHIỆP VỤ, ĐƠN VỊ NHỎ NHẤT, TÓM LẠI) đều có, không khẳng định mới. Lưu ý: 57 chữ số hiện 3 dòng, chữ số cuối đọc được ở 42 s (xem hết ở khung sau 41,8 s); chưa đối chiếu từng chữ số của chuỗi 57 với `output.txt` ngoài dạng đầu `0.1000000000000000055511151231257827021181583404541015625` (các đoạn nhìn thấy khớp).
- "Ví dụ giả định" nhãn đầu khung suốt phim (kể cả outro): Đạt. "Python 3.9.6" và "một lần chạy" cạnh số dài: Đạt (nhịp 3, 21 s). `Decimal("7.325")` từ chuỗi: Đạt. Subline VND/ISO 4217 "lưu thẳng số đồng": Đạt (71 s; suy từ S5, đã đưa vào fact-check). Nhãn miễn trừ: xem #5.
- "Ví dụ giả định" trong lời đọc nhịp 1; hedge "không đảm bảo" nhịp 3: Đạt.
- Phụ đề khớp VO: Đạt (34 cụm, kiểm bằng script: không cụm <1,5 s, ≤2 dòng, ≤30 ký tự, số bằng chữ số, 7.325/HALF_UP/DOWN/ISO 4217 đúng). Hai câu đã cắt khỏi VO (1.000.000 dòng; "Đừng để mặc định…") không có trong phụ đề và vẫn còn số trên hình: nhất quán.
- Giọng TTS: xem #7; ba khoảng lặng thật 37,08–37,39; 46,97–47,31; 55,68–56,10 s đúng cue (trước "nhưng truyền thẳng float", "cần quantize", "Làm tròn từng dòng").
- Nhãn TTS: "Giọng đọc tạo bằng TTS (AI)" ở outro (82,5 s): Đạt. Dòng ghi chú TTS trong mô tả: chưa có `publish.md`, chuyển publisher-prep. Không áp "làng hư cấu" (series tech).
- Opinion/experience: không có trong tập này. PII/nhạy cảm: không thấy. Font Itim, Patrick Hand OFL: Đạt. Nhạc: xem #6.
- Chip "đã nói ở tập 0.1 + 0.2" (12–16 s): là chip tham chiếu nội dung, không phải mã tập/số thứ tự của tập này; không vi phạm tinh thần "không chip mã tập" (chip tập hiện tại dạng "ALG-10" không có). Chấp nhận.

**Kỹ thuật**: 1080×1920, yuv420p, H.264/AAC 48 kHz stereo, 24 fps (ngoại lệ Lemo), video 83,875 s / audio 83,93 s (≤88 s tổng; VO 82,68 s). Loudness −14,0 LUFS, LRA 1,9, **true peak −2,4 dBTP** (ffmpeg ebur128; ≤ −1,5): Đạt. Bitrate video thấp (≈834 KiB/84 s, 80 KB/s tổng do âm thanh 194 kbps): kiểm banding giấy chấm trên điện thoại.

**Khả năng xem**
- Căn tâm (đo nét mực trên mp4): phụ đề 539,5; nhãn đầu khung 539,5; tiêu đề/dải 539,5 (7,5 s); hộp code hook 541,0 (gồm bóng đổ); bảng nhịp 8 540,0; hộp chốt 539,5; tên TTS 538,5; hộp outro 542 (có bóng đổ/lề dải); 28 chữ số 3 x 200–880 → 540. Lệch ≤1,5 px chỉ ở khung có bóng đổ; chữ chuẩn trục 540. Đạt. (Đã khai báo lệch trong storyboard cho bảng mode/tiền tệ; khung đối xứng.)
- Safe zone: nhãn đầu y≈262–312 (≥250), phụ đề đáy ≤1440, chữ x≥180 (câu 28 chữ số 200–880, dải tiêu đề đuôi 169–910 chỉ trang trí): Đạt. Cỡ chữ dưới docs/04: mục mở đã biết.
- Nhịp 3 đọc được hay không: không (xem #1). Nhịp 6: hình tô xám/vạch cắt sau `0.33` hiện rõ, không in kết quả, đọc được (48,3–48,7 s). Ride the pen nhịp 5 (≈41–42 s): không thấy chữ đè hoặc cắt; camera 1,06× không cắt nội dung.
- Nhấp nháy: không có nhấp nháy mạnh; whip giấy 3 khung nhẹ.

## Điều kiện qua gate
Sửa #1 (nhịp 3 quá tải) và #2 (hook khung 0) hoặc chủ kênh duyệt ngoại lệ bằng văn bản; xác minh license nhạc (#6); nghe #7 (thuộc danh sách nghe của chủ kênh ở publish.md). Sau render lại, QA xem lại 17–23 s, 0–8 s.
