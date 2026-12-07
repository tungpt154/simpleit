# QA — 2026-075-alg08-recursion-co-the-lam-crash

**Verdict hiện hành (sau delta 2026-12-06): FAILED, chỉ còn 1 mục chặn: major #2 cỡ chữ dưới docs/04 (ngoại lệ chủ ý storyboard #6, chưa có duyệt bằng văn bản của chủ kênh).** Các lỗi hình/kỹ thuật khác đã đóng (#3, #4); #1 phát âm chuyển sang danh sách nghe của chủ kênh. Khi chủ kênh duyệt ngoại lệ cỡ chữ (hoặc tăng cỡ), đặt `gates.qa: passed` với điều kiện nghe. Verdict cũ bên dưới ("FAILED, 2 major, 3 minor") đã lỗi thời.

## QA delta (sau sửa)
Trích khung full-size từ mp4 mới (nhịp 6 mỗi 0,1 s, 38,4–40,6 s; khung 0, 56, 76,5) và xem.

| # cũ | Kết quả |
|---|---|
| 1 CPython/except | Đã render lại với "xi Python", "ếch xép"; Whisper nghe CPython đúng ở nhịp 4, 8. Chưa nghe trực tiếp: nhịp 5 "except" vẫn bị Whisper nghe "accept"; nhịp 10 "xin Python". Không phải blocker kỹ thuật; chuyển sang danh sách nghe. |
| 2 cỡ chữ | MỞ. Không đổi; cần chủ kênh duyệt ngoại lệ bằng văn bản hoặc tăng cỡ. |
| 3 bộ đếm nhịp 6 | ĐÓNG. Đếm tăng đơn điệu 555, 3704, 8374, 15893, 33995, 51601, 88014 rồi 100000 giữ nguyên; không số 0 đầu. Chữ "cỡ 100000 lời gọi lồng nhau" đúng. |
| 4 khung trích dẫn nhịp 8 | ĐÓNG. Đáy khung y≈943, đỉnh tháp y≈1010 (cách ≈65 px). Bệ elip chỉ nằm sau hộp phụ đề (trang trí), chấp nhận. |

**Ghép beat_10.wav**: cùng seed 0, dài 8,24 s đúng bằng vo.json; biên đầu/cuối biên độ ≤10/32768 nên không click; bắt đầu 64,3 s khớp phụ đề. Chấp nhận.

**Phụ đề vs vo.json**: 34 cụm, kiểm bằng script: không cụm <1,5 s, ≤2 dòng, ≤30 ký tự, không chồng thời gian; cue nhịp 4 bắt đầu 18,18 s, nhịp 9 bắt đầu 57,68 s đúng vo.json (cue sau nhịp 8 đã dịch sớm khớp). Phụ đề ghi "CPython" (đúng chính tả), giọng đọc "xi Python" (chủ ý).

**Kỹ thuật đo lại**: 1080x1920, H.264/AAC, 24 fps, 77,08 s; −14,1 LUFS, LRA 1,8, true peak −2,6 dBTP: Đạt. Khoảng lặng 17,92–18,22 và 57,40–57,68 s đúng. Tâm: khung chữ x 180–900, phụ đề và outro (hộp 180–900) tâm 540: Đạt. Safe zone Đạt. Không chồng hình/chữ ở các khung đã xem (outro sạch).

**Danh sách nghe cho chủ kênh**: nhịp 4, 8 "xi Python"; nhịp 5 "try và ếch xép" (Whisper "accept"); nhịp 10 "xi Python" (Whisper "xin Python", bản ghép).

---
## Bản QA ban đầu (lỗi thời)
Bản render: `exports/alg08-recursion-co-the-lam-crash.vi.mp4`. QA tự trích khung từ mp4 (ffmpeg), xem nguyên khổ khung 0, 11, 28, 41, 56, 76 và tấm ghép 30 khung (mỗi 2,5 s); crop đoạn 37–43 s mỗi 0,25 s. Không nghe được âm thanh trực tiếp: phần giọng đọc đánh giá qua `asr_diffs` Whisper trong `vo.json`.

## Lỗi
| # | Mức | Vị trí | Mô tả | Đề xuất |
|---|---|---|---|---|
| 1 | **major** | nhịp 4 (~19–27 s), 8 (~52 s), 10 (~71 s) | Whisper (medium, vi) nghe "CPython" thành "savepython" 3/3 lần ở nhịp 4 và 8, "say python" ở nhịp 10; chắc chắn giọng không đọc "xi-pai-thơn" rõ. "except" nghe thành "accept" (nhịp 5, ~35 s). Từ khoá chính của tập (m2: "mặc định của CPython") có nguy cơ người nghe không hiểu. | Chủ kênh nghe lại nhịp 4, 8, 10. Nếu sai: sửa `pronunciation.tsv` (vd. `CPython` → "xi Python" / "Xi-pai-thơn"; `except` → "ếch-xép"), chỉ render lại nhịp 4, 5, 8, 10 rồi dựng lại. |
| 2 | **major** (có ghi nhận chủ ý trong storyboard #6) | toàn phim | Cỡ chữ dưới docs/04: tiêu đề ≈ 44 px (spec ≥ 64), nội dung/nhãn/phụ đề 30–40 px (spec ≥ 44), code 34 px (spec ≥ 36). Đọc được trên khung 1080 nhưng nhãn nguồn "FACT [...]" và dòng chú thích 30 px nhỏ trên điện thoại. | Chủ kênh duyệt ngoại lệ bằng văn bản hoặc tăng cỡ (khung đối xứng 720 px hạn chế). |
| 3 | minor | 39,0–40,5 s (nhịp 6) | Bộ đếm "100000 lời gọi lồng nhau" quay chữ số ngẫu nhiên trước khi chốt: hiện "813863", "028000", "850200" (khoảng 0,25–0,5 s mỗi giá trị, khoảng 2 giá trị chính). Số khác 100000 hiện thoáng qua, có số 0 đầu. Sai khớp bảng chữ; có thể bị chụp màn hình. | Đếm tăng đơn điệu tới 100000 hoặc hiện thẳng 100000. |
| 4 | minor | 56 s (nhịp 8) | Khung trích dẫn (nét đứt) bốn dòng, đáy y≈943 chạm đỉnh tháp ngay dưới; mô tả storyboard #5 đã ghi. Hai hộp liền nhau, hơi chật. | Chấp nhận hoặc hạ tháp thêm. |
| 5 | minor | 28 s (nhịp 4–5) | Thanh quét chuyển cảnh (x 90–990, ~y1480) tại khung 28; đã khai báo. Không gây chồng chữ. | Không cần sửa. |
| 6 | nit | 0–3 s | Nửa dưới khung (y>1500) trống, bố cục dồn lên phần trên; nằm trong vùng UI nền tảng nên hợp lý. | Không. |
| 7 | nit | srt | Cụm 34 (outro) có trong srt nhưng không burned-in (outro dùng thẻ). Không lỗi. | Không. |

## Checklist
**Nội dung**
- Chữ trên hình khớp bảng "Chữ trên màn hình" và code `onscreen.json`: Đạt (xem trực tiếp khung 0, 28, 41, 56, 76; nhịp 8 hai tầng "lý do 2009 của Guido (blog)" và "hiện tại CPython chưa có tail call optimization (docs 3.14, S8)" tách bạch; trích đúng "TRE is incompatible with nice stack traces."). Không khẳng định ngoài script/fact-check. Nhãn FACT đúng delta m1 (S1 gián tiếp), m3 (S8); nhãn OPINION có ở nhịp 9 cùng "quan điểm của tác giả video".
- Phụ đề khớp VO: Đạt (34 cụm; kiểm bằng script: không cụm nào <1,5 s, ≤2 dòng, ≤30 ký tự; số bằng chữ số; "Với giới hạn mặc định, máy không sập" có trong VO).
- Giọng TTS: xem lỗi #1 (CPython, except). "RecursionError" Whisper nghe "recursion error" (đọc đúng ý, chấp nhận). Hai khoảng lặng 17,92–18,22 và 57,56–57,84 s: đúng.
- Mô tả có ghi chú TTS / "làng hư cấu": không áp dụng cho `publish.md` ở bước này (chưa có); nhãn "Giọng đọc tạo bằng TTS (AI)" có ở cảnh outro. Đạt.
- Opinion/experience: nhịp 9 giữ nhãn trong VO và trên hình. Đạt.
- PII/nhạy cảm: không có. Đạt. License: `assets/LICENSES.md` đủ (OFL fonts, âm thanh tổng hợp, TTS local). Đạt.

**Kỹ thuật**: 1080×1920, yuv420p, H.264/AAC 48 kHz stereo, 24 fps (theo yêu cầu), 77,53 s. Loudness −14,0 LUFS, LRA 1,7, true peak −2,3 dBTP (≤ −1,5): Đạt. Khuyến nghị: bitrate rất thấp (video ~770 KiB/77 s), kiểm banding trên điện thoại.

**Khả năng xem**
- Căn tâm: đo nét mực trên mp4 các khung 0, 11, 28, 41, 56, 76: khung chữ x 180–900, tâm 539,5; tiêu đề/phụ đề/outro 539,5. Lệch ≤ 0,5 px: Đạt (mặt phẳng giới hạn/bệ 112–971 chỉ trang trí, tâm 541,5 khi mặt phẳng nghiêng, đã khai báo).
- Safe zone: nhãn FACT y≈262–305 (≥250), phụ đề y 1310–1435 (trên vùng 450 px đáy = 1470), chữ trong x 180–900: Đạt.
- Hook: frame 0 đủ code, hai kết quả, tiêu đề, nhãn; không chip mã tập: Đạt.
- Chồng hình/chữ: không thấy chữ đè nhau ở các khung đã xem; chỉ lỗi #3, #4. Chưa xem hết mọi khung sweep ở độ phân giải đầy đủ.
- Nhấp nháy: glitch 3 khung ở 26,4 s và rung 19,1 s (đã khai báo, nhẹ); không thấy nhấp nháy mạnh.

## Điều kiện qua gate
Nghe và xử lý #1; chủ kênh quyết #2; nên sửa #3. Sau render lại, QA kiểm lại nhịp 4–5, 8, 10 và 39–40 s.
