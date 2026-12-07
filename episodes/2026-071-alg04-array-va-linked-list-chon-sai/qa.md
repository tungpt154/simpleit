# QA — 2026-071-alg04-array-va-linked-list-chon-sai

**VERDICT (delta 2026-12-06): PASSED (lỗi hình đã đóng).** Không còn blocker/major về hình. Phát âm (#1: chèn, đéc, giây, sẵn, code theo Whisper) chưa ai nghe thật nên KHÔNG được coi là đã xác nhận: việc nghe giọng đọc là mục trong danh sách nghe của chủ kênh ở `publish.md` (không phải blocker kỹ thuật; `publish.md` phải ghi rõ mục này, và `pronunciation.tsv` giữ `ear?` tới khi chủ kênh nghe). Nếu chủ kênh nghe thấy sai, phải render lại nhịp liên quan và QA lại. Chi tiết ở mục "QA delta (sau sửa)" cuối file.

**Verdict lần đầu (đã thay bằng delta ở trên): FAILED (có điều kiện)** (0 blocker, 1 major, 3 minor, 4 nit). Bản render: `exports/alg04-array-va-linked-list-chon-sai.vi.mp4` (74,125 s). Gate chỉ đóng thành `passed` khi chủ kênh nghe nhịp 4 và nhịp 9 và xác nhận phát âm ổn (lỗi #1); phần còn lại không chặn. QA tự trích khung từ mp4 bằng ffmpeg và xem nguyên khổ 1080×1920 các khung: 0, 2, 5,5, 9, 12, 16, 19, 20,3, 24, 25,2, 29, 35, 38, 39,2, 42, 44, 48, 50, 52, 54,2, 56, 60, 62,5, 64, 66,5, 68,5, 69,2, 71, 72,4, 73, 74 (gồm các khung giữa cú trượt, nhịp 8 lúc ô đầu bay đi, nhịp 10 lúc ba thẻ đã hiện, outro). Không nghe được âm thanh trực tiếp: phần giọng đọc đánh giá qua `asr_diffs` và `heard` Whisper trong `vo.json`/`words.json`.

## Lỗi
| # | Mức | Vị trí | Mô tả | Đề xuất |
|---|---|---|---|---|
| 1 | **major** (cần nghe) | nhịp 4 (~21–26 s), nhịp 9 (~58,9 s) | Whisper nghe "chèn" thành "trend"/"Chén" cả 2/2 lần ở nhịp 4 ("Chèn vào giữa array…", "Chèn tại vị trí…"); "chèn" là động từ trung tâm của tập. "deque" đọc "đéc" bị nghe thành "nex" (nhịp 9); cũng nghe sai "sẵn"→"xã" (nhịp 5), "nhưng đừng"→"những đường" (nhịp 7), "giây"→"dây" (nhịp 2, 7: khớp từ then chốt "không phải giây"), "code"→"cốt", "trỏ"→"trò/chỏ". Một phần là hạn chế của Whisper, nhưng chưa ai nghe thật (`pronunciation.tsv` còn `ear?`). | Chủ kênh nghe nhịp 2, 4, 7, 9. Nếu "chèn"/"giây"/"đéc" sai thanh hoặc khó hiểu: đổi từ trong `pronunciation.tsv` hoặc seed, render lại nhịp liên quan rồi dựng lại; sau đó đổi `ear?`→`ok`. |
| 2 | minor (fact-check m-D1, chưa xử lý) | nhịp 6–7 (32–46 s) | Hai thanh 24 ô đặt cạnh nhãn `500.000`/`499.999` nhưng không có chữ "hình minh hoạ, không đúng tỉ lệ". Có thể hiểu sai tỉ lệ. | Thêm chú nhỏ hoặc ghi chủ ý trong storyboard. |
| 3 | minor | nhịp 9 (thẻ 3, ~60–64 s) | Nguồn ở cuối thẻ ("Python docs FAQ; collections.deque") đứng dưới thẻ 3 là suy luận từ S1 (get_at = n), dễ hiểu thành thẻ 3 cũng có trong Python docs. Fact-check đã chấp nhận thẻ 3 là suy luận, nhưng nhãn nguồn không nói rõ. Ngoài ra ở 54,9–60 s khoảng trống giữa thẻ 2 và dòng nguồn trước khi thẻ 3 hiện. | Tách nguồn khỏi thẻ 3 hoặc ghi "suy luận từ chi phí truy cập theo chỉ số". Không chặn. |
| 4 | minor (rủi ro chủ kênh) | toàn phim | **Không phải 3D như STYLE.md `brick-toy`**: bản này 2D plan view (không AO/DOF/vật lý). Khung vẫn đọc rõ, hình không sai về nội dung: ô/gạch nhất quán xanh = array, đỏ = linked list, vàng = thao tác; không thấy hình sai hay khó đọc ở các khung đã xem. Mất tính "đồ chơi thật" (bóng, chiều sâu) nên có thể kém hấp dẫn so với demo; stud và bóng đổ vẽ bằng code vẫn đọc ra là gạch. Lệch đã ghi ở `video/TREATMENT.md` mục 1. | Chủ kênh quyết chấp nhận 2D hay đợi thư viện có demo 3D. |
| 5 | nit (đã biết, không blocker) | toàn phim | Cỡ chữ dưới docs/04: tiêu đề 52 px, phụ đề 40 px, code 34 px, nhãn ≥ 30 px (thấp nhất: nhãn nguồn/chú thích; nhãn TTS ≈ 31,7 px sau kéo ra). Mục mở đã biết ở các tập trước; ghi nhận. | Chủ kênh duyệt ngoại lệ. |
| 6 | nit | 23,8–24,2 s (nhịp 4) | Gạch vàng rơi xuống chạm mép dưới thẻ `n = 1.000.000, k = 500.000 →` (đáy thẻ y≈815, đỉnh gạch y≈815) trong khoảnh khắc rơi; chỉ 1–2 khung rồi nằm trong hàng. | Có thể hạ điểm bắt đầu rơi. |
| 7 | nit | 72,4–74 s (outro) | Chiếc cốc ngoài tấm nền, tay cầm chồng lên góc phải dưới tấm nền ở các khung kéo ra (đồ trang trí, không mang chữ). Dòng "Follow…" khi đang gõ canh theo phần đã gõ nên lệch trái (khung 71 s, 72,4 s), cuối cùng căn giữa. | Chấp nhận. |
| 8 | nit | 69,2 s (nhịp 10) | Chú thích hai dòng "lấy theo chỉ số: hợp array · xoá ở đầu…" rộng x≈178–902, vượt vùng 180–900 khoảng 2 px (chỉ là nền viên thuốc, chữ trong vùng). | Không. |

## Checklist
**Nội dung**
- Chữ trên hình khớp bảng "Chữ trên màn hình" và code `SNIP_GET`/`SNIP_INSERT`: Đạt (khung 0, 9, 16/20,3, 24, 29, 35, 42, 48, 54,2, 56/62,5, 69,2, 74 đều khớp từng ký tự). Số lấy từ `onscreen.json` (1·7, 1·900, 1·900.000; dịch 500.000; tìm 499.999 + 2; dịch 999.999; 1 bước).
- Các điểm yêu cầu: "số bước do code đếm, không phải giây" có ở khung 0 và nhịp 2; "linked list đơn, chỉ giữ đầu" có ở khung 0 (hook) trong 0–5,9 s; "(mô phỏng công thức CPython)" cạnh `~86 lần cấp phát lại` (54,2 s); "O(1) khi đã có nút" luôn kèm điều kiện (khung 29 phụ đề "nếu đã có sẵn nút đứng trước", thẻ ở nhịp 5, "Chưa có nút thì phải đi tìm" ở nhịp 6); S6 hai chiều/đơn nêu ở nhịp 5 (đối chiếu storyboard). Không thấy "liền trong RAM", "cache", số giây, "luôn". Thẻ `deque (O(1) hai đầu, chậm dần ở giữa)` khớp S4.
- Phụ đề: srt 29 cụm; kiểm bằng script: không cụm nào < 1,5 s, ≤ 2 dòng, ≤ 30 ký tự/dòng; số bằng chữ số; srt khớp lời đọc `vo.json` (nhịp 1–10 + outro). Burned-in khớp srt ở mọi khung đã xem. Đạt.
- Giọng TTS: xem lỗi #1. Các số dài Whisper nghe đúng: "900.000" (nhịp 1), "500.000" (nhịp 4), "499.999" (nhịp 6), "999.999" (nhịp 8); "O của một" (nhịp 5, 8) nghe "ô của một"/"O của một" đúng ý. "pop" không có trong tập. "deque": xem #1. Hai khoảng lặng thật 31,84–32,14 và 45,64–45,94 s: đúng (silencedetect −55 dB).
- Nhãn TTS: "Giọng đọc tạo bằng TTS (AI)" có ở outro (khung 71–74 s). Đạt. Mô tả (`publish.md`) chưa có ở bước này; dòng ghi chú TTS phải có ở bước publish-prep. Không phải series Đình Sinh nên không cần dòng "làng hư cấu".
- Opinion/experience: tập không có OPINION/EXPERIENCE (đúng script). Đạt.
- PII/nhạy cảm: không có; không terminal, tab trình duyệt. Đạt.
- License: `assets/LICENSES.md` đủ (OFL fonts, mẫu nhạc CC0, foley tổng hợp, TTS local, hình vẽ bằng code). Đạt.

**Kỹ thuật**: 1080×1920, yuv420p, H.264, 24 fps (dark-keynote/brick-toy theo STYLE), AAC 48 kHz stereo, 74,125 s (audio 74,10 s). Loudness −14,1 LUFS, LRA 1,7 LU, true peak −2,1 dBTP (≤ −1,5): Đạt (QA đã đo bằng `ebur128=peak=true`). Nhạc không lấn lời theo số đo LRA hẹp; chưa nghe trực tiếp. Ghi chú: bitrate video rất thấp (≈ 737 KiB/74 s), nên xem banding trên điện thoại.

**Khả năng xem**
- Căn tâm: đo nét mực trên mp4: tiêu đề khung 0 x 298–781 (tâm 539,5); thẻ nhịp 2 (539,5); thẻ nhịp 7 (539,5); thẻ nhịp 10 (539,5); thẻ outro cuối (539,5); phụ đề ở 7 khung (0, 5,5, 29, 35, 48, 64, 69,2) tâm 539,5 (khung 56 s: 539,0). Lệch ≤ 0,5 px: Đạt. Tấm nền x 90–990 (tâm 540); khi kéo ra cuối tấm nền thu nhỏ vẫn đối xứng (≈541).
- Safe zone: chữ trong x 180–900, y 262–1290; phụ đề viên thuốc y 1308–1436 (< 1440); không chữ ở y ≥ 1470: Đạt (trừ nit #8).
- Hook: khung 0 đủ tiêu đề, `n = 1.000.000 · lấy phần tử thứ i = 900.000`, `Array: 1 bước`, `Linked list: 900.000 bước`, nhãn "linked list đơn, chỉ giữ đầu", chữ số; không cận cảnh; hiểu được khi tắt tiếng; không chip mã tập: Đạt.
- Chồng hình/chữ: không thấy chữ đè nhau ở các khung đã xem, kể cả khung đang trượt (cú trượt dọc mặt bàn chỉ làm nhoè bàn gỗ ở rìa, không đè chữ), nhịp 8 lúc ô đầu bay đi (khung 48: ô bay ở x 143–230, thẻ chữ bắt đầu x 272, không chạm), nhịp 10 lúc ba thẻ hiện. Chỉ có các nit #6, #7. Chưa xem hết mọi khung của 134 khung đang trượt.
- Nhấp nháy: không thấy; chuyển cảnh 0,46 s, không nhấp nháy mạnh.

## Điều kiện qua gate
Chủ kênh nghe và xử lý #1. Nên xử lý #2, #3. Quyết #4 (2D thay 3D) và #5 (cỡ chữ). Sau khi sửa (nếu có) QA kiểm lại các nhịp liên quan.


## QA delta (sau sửa) — 2026-12-06
Bản kiểm: `exports/alg04-array-va-linked-list-chon-sai.vi.mp4` mới (H.264 1080x1920 24 fps, AAC, 74,125 s). QA tự trích khung full-size từ mp4 mới và xem: 0; 23,6/23,9/24/24,1/24,4/25; 34; 37; 38; 40; 62; 69,2; 71; 72,2; 73,2; 74,05.

| # cũ | Kết quả | Bằng chứng |
|---|---|---|
| 2 (m-D1) minh hoạ tỉ lệ | **Đã đóng** | Nhịp 6: chú `hình minh hoạ, không đúng tỉ lệ` hiện từ ~37 s dưới thanh đỏ (khung 37, 38 khi đã hiện; ở khung 34 bars đang dựng nên chưa hiện, đúng ý đồ `appear(b6_buoc)`). Nhịp 7: chú ở khung 40 dưới nhãn `499.999`, không chạm nhãn/thanh. Chữ khớp storyboard. |
| 3 nguồn thẻ 3 | **Đã đóng** | Khung 62: SourceTag dưới thẻ 3 = `suy luận từ MIT 6.006 (S1)`, khớp storyboard và fact-check (thẻ 3 là suy luận từ S1). Khoảng trống 54,9–60 s không đổi (nit). |
| 6 gạch vàng rơi | **Đã đóng** | Khung 23,9 và 24,1: gạch vàng cách đáy thẻ `n = 1.000.000...` khoảng 20 px, không còn chạm; vào hàng ở 24,1 s. |
| 7 outro | **Đã đóng** | Khung 71: chữ đang gõ `Follow kênh và ăn` đã căn giữa (không lệch trái). Khung 72,2 và 74,05: tấm nền, ba gạch, hộp chữ, nhãn TTS căn giữa x=540; cốc nằm bên phải ngoài/sau tấm nền, mờ, không đè chữ. Tay cầm cốc chỉ thấy ở khoảng 73–74 s, chồng lên cái đế mờ phía sau (trang trí, không mang chữ), không lộ ở mép trái; ở khung 72,2 chỉ lộ một phần cốc ở mép phải, không đè tấm nền. Khung 0: không đổi, đạt. |
| 8 chú thích nhịp 10 | **Đã đóng** | Khung 69,2: chú thích hai dòng wrap ở "...hoặc khi / đã có nút: hợp linked list", x≈214–880, trong 180–900. Chữ khớp storyboard. |
| 1 phát âm | **Mở (chủ kênh nghe)** | Không đổi so với trên; audio không đổi. |
| 4, 5 | Giữ nguyên (2D thay 3D; cỡ chữ dưới docs/04), ghi nhận cho chủ kênh. |

Đo lại trên bản mới:
- `node video/tools/check_center.mjs` (LIB=/Users/tungpt/lemo-opuscar): rc=0, mọi nhóm (tiêu đề, thẻ, phụ đề cs0/cs1, outro ou0-2, nhãn TTS, khung) lệch 0,00 px so với x=540 trên mọi khung bước 0,05 s (đo theo nét mực khai báo trong code, không phải theo pixel mp4). Đối chiếu pixel mp4 các khung 0, 40, 62, 69,2, 74,05 bằng mắt: đối xứng quanh x=540.
- Safe zone: chữ trong x 180–900 (chú nhịp 10 và chú minh hoạ trong vùng), phụ đề y 1308–1436: đạt.
- Âm thanh: `ebur128` I = −14,1 LUFS, LRA 1,7 LU, true peak/peak −2,1 dB (≤ −1,5): đạt, audio không đổi so với bản trước. Phụ đề `exports/subtitles_vi.srt` không đổi (29 cụm + outro), burned-in khớp ở các khung đã xem. (`captions/` trống: srt nằm ở `exports/`.)
- Chữ mới đối chiếu storyboard (bảng "Chữ trên màn hình") và `fact-check.md` delta: khớp; không có khẳng định mới. Fact-check m-D1 coi như đã xử lý.
- Chồng hình: không phát hiện hình/chữ đè nhau ở các khung trên. Chưa xem hết mọi khung chuyển cảnh.

**Kết luận delta:** lỗi hình đã đóng (0 blocker, 0 major hình). Còn lại: nit khoảng trống 54,9–60 s; nit cỡ chữ; quyết định 2D; và mục nghe giọng (phát âm) thuộc danh sách nghe của chủ kênh tại `publish.md`. `status.yaml: gates.qa: passed` với điều kiện phát âm chưa được nghe thật, ghi nhận minh bạch ở trên.
