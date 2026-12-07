# QA — 2026-072-alg05-hash-map-tim-o-1-bang-cach-nao

**Verdict hiện hành (sau QA delta 2, 2026-12-06): PASSED về hình/kỹ thuật** (0 blocker, 0 major; lỗi FIG.7 chip chồng đã đóng). Điều kiện không phải blocker kỹ thuật: chủ kênh nghe `owl`/`dog`/`get` (+ duyệt cỡ chữ và lệch STYLE) và ghi vào `publish.md`. Các verdict FAILED cũ bên dưới là lịch sử, đã bị thay thế. Verdict gốc: 1 major, 5 minor, 2 nit. Bản render `exports/alg05-hash-map-tim-o-1-bang-cach-nao.vi.mp4` (73,6 s, blueprint, Canvas 2D). QA tự trích khung từ mp4 bằng ffmpeg và xem nguyên khổ các khung 0, 2, 5, 8, 12, 14,6, 16, 19,3, 20, 24, 27, 30, 33, 38, 41,8, 45, 46, 48, 52, 56, 60, 64, 67, 69, 69,2, 71, 73, cộng tấm ghép 14 khung (0,25 s) cho 43,4–46,8 s. Đo tâm nét mực bằng script (luminance > 200). Không nghe được âm thanh: phần giọng đánh giá qua `asr_diffs` Whisper trong `vo.json`.

## Lỗi
| # | Mức | Vị trí | Mô tả | Đề xuất |
|---|---|---|---|---|
| 1 | **major** | FIG.7, ≈ 44,4–46,0 s | Khi các chip khoá rơi vào thùng 0, chip `cat/dog/ant` (rồi `bee/owl`) chồng lên nhau, chữ đè nhau không đọc được, chip còn nhô lên trên miệng thùng (khung 45 s, tấm ghép ô 7–10). Khoảng 1,5 s, ngay sau khoảng lặng nên người xem đang nhìn. | Giãn nhịp rơi (mỗi chip chờ chip trước nằm yên) hoặc xếp chồng có khoảng cách ngay từ lúc rơi. Dựng lại, QA delta 43–48 s. |
| 2 | minor | 12–16 s | Nhãn khối tiêu đề lệch pha: khung 16 s đã là `FIG. 3 · TRA KHOÁ` nhưng khối ghi `HÌNH 2 / 9`; khung 69,2 s `TÌNH TRẠNG` mới gõ `O(1)` trong khi VO đã nói xong "trung bình" (gõ chậm hơn lời, đầy đủ ở khung sau). | Đồng bộ lúc đổi số hình; gõ trạng thái nhanh hơn. |
| 3 | minor | 19,14–20,7 s | Cận cảnh ×1,5: dải thùng tràn ra ngoài x 180–900 (khung 20 s: 125–1022, khung 19,3 s: thùng 7 bị cắt mép phải); tiêu đề `FIG. 4 ·` và `owl` đang gõ lệch tâm (khung 20 s). Đã khai báo trong storyboard (cận cảnh có tràn). | Chấp nhận (rủi ro chủ kênh, xem dưới). |
| 4 | minor | 36,4–41,8 s | Đẩy ×1,05: mép bảng FIG.6 x 162–918 (đo khung 38 s), khung phụ đề không đổi; ngoài vùng an toàn trái/phải 18 px, nhưng vẫn cách mép khung 1080 > 160 px (nút nền tảng bên phải ≈ 180). Đã khai báo. | Chấp nhận. |
| 5 | minor | 56 s (FIG.8) | Đường quét mặt cắt (nét đứt dọc x≈752) cắt ngang chữ `CPython` và `mảng)` trong thẻ dict; chỉ thoáng qua, là hiệu ứng chủ ý nhưng đè chữ. Mảng dict 8 ô còn đang vẽ (7 ô). | Cho đường quét đi sau chữ hoặc làm mờ vùng chữ; hoặc chấp nhận (thoáng). |
| 6 | minor | VO nhịp 3–5, 8 | Whisper nghe `dog` thành "doc"/"cha bóc", `owl` thành "ao" (3/3 lần; trùng phương án dự phòng "ao"), `get` thành "két"/"o kết", `duyệt` thành "diệt" (Whisper vi hay sai, có thể do mô hình). `collision`, `CPython`, `dict` ("pythondick" = đọc "dích-t"), `ô của một`/`ô của en` ("em" ở nhịp 7): không báo lỗi lớn. | Chủ kênh nghe lại nhịp 3, 4, 5, 7, 8 trước publish (mục `ear?` trong `pronunciation.tsv` chưa được đóng). Nếu "owl" đọc "ao": đổi khoá minh hoạ (vd. một từ dễ đọc) hoặc xác nhận chấp nhận. |
| 7 | nit | srt | `exports/subtitles_vi.srt` 29 cụm gồm cả câu outro (outro hiện bằng ô riêng, không phải phụ đề cháy). Không lỗi. | — |
| 8 | nit | FIG.9 | Dấu xanh lục `O(1) TRUNG BÌNH` nghiêng ~−3°, tâm 540,5; chữ lệch ≤ 1 px. Đúng chủ ý. | — |

## Checklist
**Nội dung**
- Chữ trên hình khớp bảng "Chữ trên màn hình" và `onscreen.json`: **Đạt**. Đã xem trực tiếp: hook (tiêu đề, `500,5`/`1,07` + `(trung bình)`, nhãn `n = 1.000 khoá mẫu user0…user999 · bảng 4.096 ô · hàm băm nhân 31 · số lần so sánh do code đếm`), FIG.2 (`khoá → số → số mod 8 → ô`, `cat → 312 → … ô 0`), FIG.3 (`ví dụ giả định · hàm minh hoạ: tổng mã ký tự, không phải hàm dùng thực tế` có từ 14,6 s), FIG.4 (`collision = …`, `mỗi ô giữ một chuỗi (chaining)`, hàng đếm `cat 1 … owl ?`), FIG.5 (14 dòng code khớp E1), FIG.6 (5 hàng 63,00/127 … 1,07/2; `O(1) trung bình`; `list 1.000 phần tử: trung bình 500,5 nhiều nhất 1.000`; `MIT 6.006 · Sedgewick–Wayne`), FIG.7 (`h(k) = 0 → mọi khoá vào ô 0`, `1.000 khoá: trung bình 500,5 / nhiều nhất 1.000`, `xấu nhất: O(n)`), FIG.8, FIG.9.
- Trọng điểm được yêu cầu: nhãn hàm băm nhịp 1 và nhịp 2–4 tách bạch, có "hàm minh hoạ"; "trung bình" đi cùng mọi O(1) trên hình (hook, FIG.6, FIG.9 dòng lớn và dấu xanh); FIG.8 có `Python dict (theo mã nguồn CPython): open addressing`, `mô hình ≠ dict thật`, `Mô hình trong video: chaining`; `?` ở ô owl là trạng thái chờ, đúng bảng; owl ở ô 5 của mảng dict chỉ là minh hoạ (không có chữ nào khẳng định quy tắc dò; tuy nhiên hình không ghi "vị trí minh hoạ", xem rủi ro). FIG.9 subline `hàm băm tệ: xấu nhất O(n) · bảng quá chật: trung bình chậm dần` đã tách hai vế (đã xử lý m3 của fact-check). Phần dict/hashable: không thấy dòng `{[1, 2]: "x"}` / `TypeError` / tuple trong các khung đã xem (khung 56, 60 chưa có; storyboard liệt kê); **chưa xác nhận** có xuất hiện ở khoảng 60–63 s hay không (không có khung 61–63). Cần xem lại khung 61–63 khi kiểm delta.
- Phụ đề khớp VO: **Đạt**. 29 cụm, kiểm bằng script: không cụm nào < 1,5 s, ≤ 2 dòng, ≤ 30 ký tự; số bằng chữ số (`500,5`, `ô 2`, `2 lần`); nội dung khớp `tts_text` (sau khi đổi chữ thành số). Cụm 4 ("Cách làm: hàm băm biến khoá / thành số,") hơi ngắn nhưng đủ thời gian.
- Giọng TTS: xem #6; hai khoảng lặng 43,18–43,48 và 63,38–63,68 s đo lại bằng silencedetect (−60 dB): **Đạt**. `Whisper` không báo lỗi `collision`, `CPython` (không có diff), `bảng băm`, `hash`.
- Nhãn TTS (AI): `Giọng đọc tạo bằng TTS (AI)` ở khung outro (73 s): **Đạt**. Mô tả/`publish.md`: chưa có (bước sau).
- Opinion/experience: tập không có: **Đạt**. PII/nhạy cảm: không có ở mọi khung: **Đạt**.
- License: `assets/LICENSES.md` đủ (Inter, Patrick Hand, IBM Plex Mono, Noto Sans Math đều OFL; nhạc CC0; foley tự tạo; TTS local đã xác nhận): **Đạt**. `video/fonts/OFL-patrickhand.txt` có.

**Kỹ thuật** (ffprobe/ebur128): H.264 yuv420p, 1080×1920, 24 fps (chuẩn Lemo, đã ghi trong docs/04), AAC 48 kHz stereo, 73,6 s (trong 30–90 s): **Đạt**. Loudness −14,2 LUFS (LRA 2,1), true peak −2,6 dBFS (≤ −1,5): **Đạt**. Bitrate video ≈ 780 kbps, thấp: nên kiểm banding nền xanh trên điện thoại.

**Khả năng xem**
- Căn tâm x = 540: đo nét mực trên mp4 tại 0, 27, 30, 41,8, 48, 60, 69,2, 73 s: tiêu đề 539,5, hàng thẻ/khung 539,5, bảng 539,5, code 539,5, phụ đề 539,5–540, khung outro 539,5, ghi chú TTS 539,5; khung dấu xanh 540,5 (đo mắt). Chuyển cảnh/cận cảnh (19,3, 20 s) lệch có chủ ý/đang chuyển máy. **Đạt**.
- Safe zone: nhãn/tiêu đề y ≥ 270; phụ đề đáy y ≈ 1435 (< 1470); chữ trong x 180–900 (trừ cận cảnh #3, #4 đã khai báo). Khung giấy/viền ở ngoài vùng chỉ trang trí. **Đạt** với ngoại lệ đã ghi.
- Cỡ chữ dưới docs/04 (phụ đề 40, code 34, nhãn nhỏ ≥ 30, tiêu đề FIG. ≈ 40 vs spec ≥ 64): mục mở đã biết chờ chủ kênh, **không tính blocker**; nhãn phụ ở FIG.6/FIG.7 (`list 1.000 phần tử…`, `MIT 6.006 · …`, `CPython dictobject.c · Python docs`) nhỏ trên điện thoại.
- Hook: khung 0 hiện đủ thông tin (tiêu đề, hai số kèm "trung bình", nhãn hàm băm/cỡ bảng/khoá mẫu), không chip mã tập, số bằng chữ số; hiểu được khi tắt tiếng: **Đạt**. Mở khung 0 chưa thấy phụ đề lệch.
- Chồng hình/chữ: lỗi #1 (major), #5; các khung còn lại không thấy chữ đè nhau; khoảng cách ≥ 12 px theo `check_layout.mjs`. Chưa xem hết khung pan 6,9–8 s, 19,1, 28,7–29, 43,5–44.
- Nhấp nháy: cắt cứng 3 lần (19,14, 43,48, 63,68) kèm lặng; không thấy nhấp nháy mạnh: **Đạt**.

## Đối chiếu độ lệch khỏi STYLE.md `blueprint` (`video/BUILD-NOTES.md`)
Canvas 2D thay WebGL2, không bàn vẽ/bóng đổ/cuộn giấy, không "NOTE n"/GENERAL NOTES, font Patrick Hand thay Architects Daughter, phụ đề cố định đáy, một màu xanh lục dùng một lần. Đánh giá: **chấp nhận được** cho nội dung (thông tin rõ, bố cục sạch), nhưng là rủi ro cho chủ kênh: (1) hình thức nghèo hơn style gốc, có thể bị đánh giá "chưa đúng blueprint"; (2) TREATMENT §8 so với DEMO dựa trên mô tả, chưa mở DEMO.md/poster (không có trên máy), "khác ≥ 4/6" chưa xác nhận; (3) đổi style so với `precise-mechanism` đã gán cần chủ kênh duyệt (style per ep theo bộ nhớ dự án); (4) producer chỉ xem lại nguyên khổ 2 khung ở bản cuối, QA đã bổ sung nhưng sửa sau QA vẫn cần delta.

## Điều kiện qua gate
Sửa #1, dựng lại, QA delta 43–48 s (nên đồng thời sửa #2, #5); xem lại khung 61–63 s (dòng `TypeError`/tuple); chủ kênh nghe #6 và duyệt ngoại lệ cỡ chữ + lệch STYLE. Chưa được chuyển `publish-ready`.


## QA delta (sau sửa) — 2026-12-06
Bản mp4 mới 73,6 s, 1080x1920, 24 fps, H.264/AAC. Tự trích khung full-size và xem: 43,5–46,5 s (bước 0,25 s, thêm 10 khung bước 1/24 s quanh 45,3–45,7 s), 47, 48, 56, 61, 62, 63, 68, 70–73,4 s, khung 0. Âm lượng đo lại: -14,2 LUFS, true peak -2,6 dBFS (Đạt, không đổi). Phụ đề không đổi (xem đúng cụm trên khung 56, 61, 62, 68).

| # | Mức | Kết quả |
|---|---|---|
| 1 FIG.7 chip chồng | **Đã giảm, còn sót (major, ngắn)** | Thùng xếp từ đáy lên, trạng thái cuối 46 s sạch (cat/dog/ant/bee/fox/owl chồng đều, không đè chữ). Nhưng khi chip đang rơi vẫn chạm/đè: ~45,30 s `fox` đè mép `bee`; ~45,47–45,53 s `owl` đè `fox`, chữ mất đọc (khung 45,5 s). Tổng ≈ 0,15–0,2 s. Nhỏ hơn nhiều so với 1,5 s trước, nhưng cùng loại lỗi chip chồng nhau. Gốc: chip sau thả khi chip trước chưa chạm đáy/chưa dừng. |
| 2 Khối tiêu đề | Đạt | `HÌNH 3/9` đổi cùng FIG.3; FIG.7 hiện `HÌNH 7/9`; trạng thái đã gõ theo nhịp (khung 61 s `mô hình ≠ dict thật`). Khung 70–73 s đã xem. |
| 3, 4 cận cảnh | Giữ nguyên (chấp nhận, đã khai báo) | |
| 5 FIG.8 đường quét | Đạt | Khung 56 s: đường quét chỉ trong hàng mảng, không cắt chữ; mảng 8 ô đang vẽ. Có dòng `vị trí ô chỉ minh hoạ` (khung 61–62 s). |
| FIG.9 dòng phụ | Đạt | `hàm băm tệ: xấu nhất O(n)` (68 s) khớp fact-check m3; `O(1) trung bình` có ở phụ đề. |
| 61–63 s | Đạt (nit) | Xem 61, 62, 63, 63,6 s: có `{[1, 2]: "x"}`, `TypeError: unhashable type: 'list'`, `tuple (1, 2) làm khoá được;` / `list, dict, set thì không`, khớp storyboard và fact-check #20. Trạng thái cuối căn giữa (dòng TypeError 190–895, tâm ≈ 542; dòng tuple ≈ 540). Khi đang gõ (61–62,5 s) các dòng căn trái tạm thời: nit. Nhãn `mô hình ≠ dict thật` (y≈630) sát đáy khung trên (y 600) và lặp ở ô TÌNH TRẠNG: minor/nit. |
| Khung 0, outro | Đạt | Tiêu đề, hai thẻ 500,5/1,07, khung outro và `Giọng đọc tạo bằng TTS (AI)` căn giữa. Outro đang gõ (71 s) dòng 2 căn trái tạm thời, trạng thái cuối 73,4 s căn giữa: nit. |
| TTS owl/dog/get | Không đổi, chờ chủ kênh | Không phải blocker kỹ thuật; ghi điều kiện nghe ở publish.md. |

**Verdict delta 1 (lịch sử, đã bị thay thế bởi QA delta 2): FAILED (còn 1 major ngắn).** Chỉ còn FIG.7: chip chồng khi đang rơi ở ≈ 45,30 và 45,47–45,53 s (≈ 0,15–0,2 s). Đề xuất: giãn nhịp thả chip để chip sau chỉ rơi khi chip trước đã nằm yên hoặc cách ≥ 1 chiều cao chip; nên đẩy nhãn `mô hình ≠ dict thật` xuống ≥ 12 px khỏi khung. Sau khi dựng lại chỉ cần QA delta 45–46 s; nếu sạch thì `gates.qa: passed` với điều kiện chủ kênh nghe owl/dog/get ở publish.md.


## QA delta 2 — 2026-12-06 (verdict hiện hành: PASSED)
Bản mp4 mới 73,6 s (H.264, 1080x1920, 24 fps, AAC). Tự trích khung full-size mỗi 0,1 s trong 44,3–47,1 s (29 khung, xem khung nguyên khổ 45,4 s), cộng chuỗi 24 fps cắt vùng thùng 0 cho 44,5–45,4 và 46,1–47,0 s (đọc ở độ phân giải gốc), cộng khung 0, 56, 56,6, 62, 73 s. Loudness -14,2 LUFS, true peak -2,5 dBFS (Đạt).

| # | Mức | Kết quả |
|---|---|---|
| FIG.7 chip chồng (#1 cũ) | **Đã đóng** | Mỗi chip chỉ rơi sau khi chip trước nằm yên (cat ~44,6, dog ~45,05, ant ~45,46, bee ~45,82, fox ~46,15, owl ~46,43–46,64 s). Không khung nào có chip đè/chạm chữ chip khác, không nhô quá miệng thùng; chỉ có vòng gợn nước ở đáy chip vừa chạm. Trạng thái cuối cat/dog/ant/bee/fox/owl + dấu ba chấm sạch. |
| Nhãn `mô hình ≠ dict thật` (FIG.8) | Đạt | Khung 62 s: nhãn y≈642, cách khung trên (đáy 600) ~30 px và khung dưới (đỉnh 678) ~30 px; không chạm. Khung 56,6 s: đường quét và chữ không đè; `vị trí ô chỉ minh hoạ` đang hiện dần. |
| Khung 0, outro | Đạt | Tiêu đề, hai thẻ `500,5`/`1,07` (kèm "trung bình"), nhãn khoá mẫu, khung outro và `Giọng đọc tạo bằng TTS (AI)` căn giữa (đo tâm nét mực 539,5–540, sai số ≤ 1 px). Safe zone: chữ trong x 180–900, y ≥ 270, phụ đề đáy y ≈ 1435; không đổi. |
| Hình–lời lệch (chip cuối chạm đáy 46,64 s, VO "dồn mọi khoá vào một ô" xong ≈ 45,6 s) | Nit, không gây hiểu nhầm | Lệch ≈ 1 s. Phụ đề lúc đó vẫn là "Ngược lại, hàm băm tệ dồn mọi khoá vào một ô thì" và chữ `h(k) = 0 → mọi khoá vào ô 0` ghi sẵn trên hình, nên người xem hiểu đúng ý; xếp chồng nối tiếp đến owl chỉ minh hoạ hệ quả (chuỗi dài), dấu ba chấm báo "còn nữa". Khoảng lặng/nhịp sau đó là VO chuyển ý (xấu nhất O(n)). Có thể rút ngắn nếu muốn chặt hơn, không bắt buộc. |
| Âm thanh/kỹ thuật | Đạt | -14,2 LUFS, LRA 2,1, true peak -2,5 dBFS (≤ -1,5). |
| TTS owl/dog/get | Chờ chủ kênh (không phải blocker kỹ thuật) | Xem #6. |

**Verdict: PASSED** (hình và kỹ thuật). `gates.qa: passed` với điều kiện ghi ở `publish.md`: chủ kênh nghe lại nhịp 3, 4, 5, 7, 8 (owl có thể đọc "ao", dog, get, duyệt) và đóng mục `ear?` trong `pronunciation.tsv`; nếu owl đọc sai thì đổi khoá minh hoạ hoặc xác nhận chấp nhận; chủ kênh duyệt ngoại lệ cỡ chữ và lệch STYLE blueprint. Nit còn lại: dòng gõ dở căn trái tạm thời (61–62,5 s, 71 s).
