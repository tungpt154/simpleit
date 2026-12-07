# QA — 2026-064-swe01-goi-api-khong-co-timeout

- **File kiểm:** exports/swe01-goi-api-khong-co-timeout.vi.mp4 (+ subtitles_vi.srt, poster.jpg)
- **Ngày:** 2026-11-30
- **Người/agent kiểm:** qa-reviewer (độc lập; không sửa video/code)
- **Kết quả:** **passed kèm ghi chú** — 0 blocker · 0 major · 8 minor · 4 mục người phải nghe/kiểm (mục "Chờ người")

## Spec (ffprobe / ebur128, đo lại trên file export)
- 1080×1920 · 30/1 CFR · H.264, yuv420p, tv, bt709 / AAC 48 kHz stereo · 83,63 s video / 83,60 s audio (≤ 90 s) · 14,9 MB, ~1,42 Mbps (đủ cho nền phẳng; không thấy block ở frame full-res).
- Loudness: **−14,2 LUFS** integrated, LRA 2,2 LU, **true peak −2,6 dBFS** (≤ −1,5: đạt; khớp số producer −14,16 / −2,64).
- Stem: giọng −15,5 LUFS, nhạc −30,3 LUFS (thấp hơn giọng ~15 dB: nhạc không lấn lời), foley −27,4.
- Khoảng lặng thiết kế có thật (silencedetect −40 dB): 41,33–42,43 s (#1) và 50,73–51,67 s (#2); đuôi 82,10–83,60 s. Không frame đen (blackdetect không báo; frame 83,3 s còn nền tối, luma TB 23).
- Không nhấp nháy: bước đổi độ sáng lớn nhất giữa hai frame liên tiếp 2,25/255 (t=30,27 s); khoảng freeze ~54,3 s ≤ 1,2.

## Lỗi

| Timestamp | Mô tả | Hạng mục | Mức độ |
|---|---|---|---|
| 42,3–51,7 (nhịp 6) | **m1**: terminal vẫn hiện `8 giây` + `Sau 8 giây: vẫn chờ` (mờ dần) trong khi code đã là `timeout=(3, 5)`. Đây là kết quả lần chạy trước, chưa chạy lại; VO ngay sau nói "Chạy lại" và nhịp 7 đặt lại bộ đếm. Phán quyết: **không gây hiểu sai** (hợp logic: chưa chạy lại thì output cũ còn), nhưng nên thêm nhãn "lần chạy trước" hoặc mờ hẳn. | nội dung | minor |
| 62,6–70,9 (nhịp 8) | **m3**: dòng `timeout=None  # = chờ mãi` (dòng 7) xám tối, gạch ngang, nằm sát mép trên cửa sổ (tab `app.py` bị cắt ở đỉnh khung ×1,25). Rất khó đọc trên điện thoại; gạch ngang dễ hiểu là "đã xoá/không dùng" trái với lời "Truyền None thì cũng chờ mãi". Ý được phụ đề + VO giữ, nên không phải major. Đề xuất: bỏ gạch ngang, tăng tương phản, hoặc đưa ra khoảng giữa. | khả năng xem / nội dung | minor |
| 10–13 s | **m4**: đã kiểm — dòng lint `Không timeout = có thể chờ rất lâu` **có** ở 9,5–13,7 s (viền vàng, 2 dòng, hiện đủ). Không lỗi. (Chữ ~26–28 px, nhỏ; xem mục kích thước.) | nội dung | ghi nhận |
| 33–41 s, 60–70 s | Nhãn trung thực `mô phỏng, đo trên một máy` nằm **cùng hàng với tab `Byte`/`Luồng`**, cách tab ~8 px: nhìn như một tab thứ tư, chữ ~24–26 px. Kiểm tự động không báo vì không chạm, nhưng là nhãn "mô phỏng" bắt buộc nên cần nổi hơn. | khả năng xem | minor |
| 71–78 s | Thẻ `Giá trị: tuỳ dịch vụ` rất nhỏ (~26 px) và nằm trong nền đã tối/mờ; thông điệp chính của nhịp 9 chủ yếu nhờ VO + phụ đề. | khả năng xem | minor |
| toàn bài | Phụ đề 40 px, chữ giao diện (tab, nhãn terminal) ~26–30 px: dưới mốc docs/04 (nội dung ≥ 44, code ≥ 36). Code lớn ≥ 36 đạt (`requests.get(url)` ~38 px). Series style đã ghi quyết định đo trên frame; chủ kênh nên chốt. Chrome (tab/số dòng/Terminal) chỉ trang trí, chấp nhận. | khả năng xem | minor |
| toàn bài | Cụm chính nằm trong y 262–1295, **dưới y 1440–1920 trống ~1/3 khung** ở nhịp ×1 (cửa sổ + phụ đề nằm nửa trên). Không vi phạm luật nào (và an toàn cho UI nền tảng), chỉ là bố cục dồn lên trên. | khả năng xem | minor (thẩm mỹ) |
| exports/poster.jpg | Poster (sửa 28/11 09:19) **cũ hơn video** (30/11 10:23): cửa sổ x 122–957 (video frame 0: 132–947), Tiến pose khác. Nếu dùng làm ảnh bìa nên xuất lại từ bản chốt. | kỹ thuật | minor |
| 60,6–70,9 | Ở ×1,25 đỉnh cửa sổ bị cắt (tab `app.py`, nút ▶ ở y ≈ 0) và ở 54–58 s `app.py` → `pp.py`, `Terminal` → `erminal`, `Mạng` → `ạng`. Xem phán quyết bên dưới. | khả năng xem | minor |

## Phán quyết các mục được hỏi riêng

**(1) Luật người dùng 1 — thông tin chính trong khung từ frame 0.** Đã trích 0–5,2 s mỗi 0,2 s (27 frame) và xem full-res frame 0: cửa sổ x 132–947 hiện trọn; `requests.get(url)`, `8 giây` + vòng quay, `Sau 8 giây: vẫn chờ`, `server cục bộ · mô phỏng`, phụ đề đều có từ frame 0; camera chỉ trôi ×1→×1,035, không cắt gì. **Đạt.** Đẩy máy (×1,15–1,42) xảy ra sau khi thông tin đã hiện trọn ở ×1 (nhịp 1 cho code+số+nhãn; thẻ tài liệu hiện đủ trước cú đẩy ở nhịp 3). Freeze ≈ 54–56 s: **phán quyết — chấp nhận.** Cái bị cắt (`pp.py`, `erminal`, `ạng`) chỉ là chrome (tên tab/terminal/tab bảng), thông tin chính `ReadTimeout sau ~5 giây`, huy hiệu lỗi, `5 giây`, `đo trên một máy`, và dòng code `timeout=(3, 5)` đều trọn trong khung; đã hiện trọn ở ×1 trước đó. Điều kiện: không để chữ chính (số, tên lỗi, nhãn trung thực) bị cắt trong close-up; hiện chưa vi phạm. Ngoại lệ: nhịp 6 (≈ 46 s) dòng `requests.get(url,` bắt đầu x≈140 (< 180) và chú thích `(kết nối, đọc)` chạm x≈1000 — vẫn trọn trong khung 1080, ở y ≈ 800 (trên vùng nút phải của nền tảng); chấp nhận nhưng nên giữ.

**(2) Không chip mã tập; chữ số.** Đạt: không chip; phụ đề và hình dùng chữ số (`8 giây`, `3 luồng`, `6 việc`, `(3, 5)`, `10 giây`, `2 giây`).

**(3) Căn giữa / safe zone.** Cửa sổ ×1 tâm 539,5 (x 132–947, đạt ≤ 1 px). Tâm mực chữ phụ đề đo trên các frame sạch: 538,5–540,5 (7, 20, 25, 29, 33, 38, 53, 62, 67, 72, 77 s). Các frame còn lại có chữ cửa sổ lẫn vào vùng đo; xem bằng mắt thấy pill cùng trục. Đáy chữ phụ đề y 1421–1422; viền pill ~1440 (frame 0 thấy viền ở 1440, bóng có thể > 1440 vài px: không thấy ảnh hưởng). Outro (80 s): thông báo + cửa sổ tâm x≈540. Chữ ×1 trong x 180–900 (ngoại trừ viền cửa sổ 132–947, chỉ là chrome; `Code` kết thúc 899). Đỉnh cửa sổ y 262 ≥ 250. Tại ×1,15–1,42 chữ ra ngoài 180–900 là ngoại lệ đã khai trong storyboard. Nhãn chrome 30 px đọc được ở full-res; trên điện thoại ~11 pt: chấp nhận vì chỉ là chrome.

**(4) Phụ đề.** 33 cụm = 32 cụm lời + 1 outro (srt khớp). Mọi cụm ≤ 2 dòng, ≤ 30 ký tự (max 30 theo NFC; awk báo dài là đếm byte), cụm ngắn nhất 1,8 s (≥ 1,5). Đồng bộ với lời đọc: ASR phân đoạn 0,0/5,8/13,8/22,3/30,3/33,1/38,3/42,3/45,3/51,6/60,6/70,6 khớp `vo.json`; các cụm theo word timestamps. Có 1 khoảng trống phụ đề 41,84–42,34 s đúng khoảng lặng #1. Đạt.

**(5) Âm thanh.** Đạt số liệu (trên). ASR (faster-whisper medium, tiếng Việt, trên mix cuối) đối chiếu script: câu nào cũng ra đúng nội dung, trừ các từ ghi ở mục "Chờ người". `pronunciation.tsv` còn 10 dòng `ear?` chưa có xác nhận nghe.

**(6) DIRECTOR §11.** So với DEMO.md (6 tiêu chí): cấu trúc (demo: 4 chương có chapter pill / tập này: một mạch, không chapter) khác; mở đầu (demo: mascot trèo ra khỏi logo terminal / tập này: frame 0 đã đủ thông tin, Tiến đứng chờ) khác; signature shot (demo: cell division + chế độ tối lan toàn màn / tập này: đồng hồ báo thức đặt lại theo từng byte) khác; đường máy (demo push-in+whip nhiều cảnh / tập này: trôi, đẩy sau khi hiện đủ, whip xuống bảng Luồng) khác; nhịp nhạc (demo band vào ở tiêu đề, tom fill mỗi chương / tập này: phòng yên, hai khoảng lặng thật, nhạc nhẹ −30 LUFS) khác; kết (demo karaoke-ball slogan / tập này: ngủ, tối dần, thông báo outro) khác. **6/6 khác** (≥ 4 đạt). Tái dùng "ngữ pháp" của demo (time-lapse tag `▶▶ 2×`, spotlight freeze) là thuộc bộ công cụ của style, hợp lệ. Mascot "Tiến": lưới 14×13 tự vẽ, màu hồng; demo là Clawd 18×10 từ ký tự quadrant: **nguyên bản**. `grep -rniE "lemo ?lab|opus 5\.5" video/` chỉ ra `CREDITS:5` (câu "Chưa có xác nhận… không ghi là sản phẩm hay được LemoLab duyệt", cho phép theo §11). CREDITS đủ: engine, font (OFL, có file OFL), mẫu nhạc CC0 (VCSL, VSCO-2 CE), TTS Hải Đăng, hình vẽ bằng code; `assets/LICENSES.md` khớp. Không frame đen, không nhấp nháy.

**(7) Trung thực nhãn trên hình.** Xem m1/m3/m4 ở bảng. Số đo: `~5 giây` (5,03 s, [S5]), `10 giây mà không lỗi` có nhãn "mô phỏng/đo trên một máy", `8 giây` là mốc dừng demo. Nhịp 8–9: code `timeout=(3, 5)` + terminal `10 giây mà không lỗi` nhất quán với lời (nhỏ giọt 2 giây/byte không lỗi vì ReadTimeout tính giữa byte). Không phát hiện nhãn sai về kỹ thuật. Không thấy PII/đường dẫn/tab trình duyệt nào ở mọi frame đã xem (terminal chỉ có `$ python app.py`).

**(8) Độ dài.** 83,6 s ≤ 90 s. Hook: 0–3 s đã thấy code + 8 giây + vòng quay + phụ đề "Dòng code này chạy đã 8 giây mà vẫn chưa xong", rõ cả khi tắt tiếng.

## Checklist
- [x] Chữ trên hình khớp script/storyboard (nhịp 1, 2, 3, 5, 6, 7, 8, 9, outro đã đối chiếu frame; chrome đã có delta fact-check). Chỉ khác: m1/m3 như trên.
- [x] Phụ đề khớp lời, đúng chính tả thuật ngữ (`requests`, `timeout`, `ReadTimeout`, `None`).
- [ ] **Nghe hết VO bằng tai người** — chưa thể xác nhận bằng ASR (xem mục dưới).
- [ ] Mô tả bài đăng (dòng TTS) — chưa có `publish.md` ở bước này; bắt buộc ở publisher-prep. Nhãn TTS trên hình có ở outro (`Giọng đọc tạo bằng TTS (AI)`). Series tech-shorts: không cần dòng "làng hư cấu".
- [x] Nhãn opinion/experience: "Con số này mình đo trên một máy" (VO + hình), "(3, 5) chỉ là ví dụ" còn nguyên.
- [x] Không PII/nhạy cảm.
- [x] Kỹ thuật, âm lượng, khả năng xem (chồng hình: không thấy chồng ngoài ý đồ trên các frame ×1 và chuyển cảnh đã xem; check-layout báo sạch; nhãn `mô phỏng…` sát tab là minor ở trên).

## Chờ người nghe/kiểm (không phải lỗi đã xác nhận)
1. **"timeout" = "tham-ao"** (từ điển series Đình Sinh): ASR nghe ổn "timeout" ở hầu hết chỗ, nhưng ở ~60 s ra "tham ảo", ~10 s ra "tham ao" lúc đầu. Nghe lại nhịp 2, 3, 6, 8, 9.
2. **"ReadTimeout" = "rít tham-ao"** (~54 s): ASR ra "zip timeout". Đây là tên lỗi chính của video, phải nghe rõ.
3. **"requests" = "ri-quét-s"**: ASR ra "request add" / "liquid" / "zquest" (nhịp 2, 3, 5, 7). Nghe xem chữ "s" cuối có thành âm lạ ("ách") không.
4. **"byte" = "bai"**: ASR ra "bài" 4 lần (nhịp 6 "tính giữa các bai", nhịp 8 "mỗi 2 giây một bai", "các bai"). Trùng âm với "bài" tiếng Việt; có tab `Byte` + phụ đề `byte` hỗ trợ nhưng người nghe thuần âm có thể hiểu sai. Cân nhắc đọc "bai-t" hoặc "bít" nếu nghe mơ hồ.
5. **Số "(3, 5)"** (≈ 44 s): VO "bằng ba, năm"; ASR ra "timeout bằng **3 năm**". Phụ đề và code hiện `(3, 5)` nên người xem có hình thì ổn, nhưng nghe một mình có thể ra "ba năm". Kiểm độ ngắt giữa "ba" và "năm"; đề xuất đọc "ba rồi năm" hoặc "ba và năm". Tương tự ≈ 70,6 s "Số ba, năm chỉ là ví dụ" (ASR "Số 3, 5": ổn).
6. Các từ ASR nghe lệch nhưng có thể do mô hình: "prô-đắc-sần" (production) → "Perodaction"; "Vì sao" (22,5 s) → "vì sang"; "giây thứ hai" (33 s) → "dây thứ 2"; "Truyền None" (≈ 69 s) → "chuyền nân"; "dòng code" (0 s) → "Gióng code". Nghe lại 0–1 s ("Dòng code này") và 22,5 s ("Vì sao nguy hiểm").
7. Nhịp ngắt câu tự nhiên và hai khoảng lặng 0,9/1,4 s: nghe cả bản đầy đủ có tiếng.
