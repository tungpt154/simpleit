# QA — 2026-074-alg07-stack-va-queue-co-gi-dac-biet

**Verdict hiện hành (QA delta, 2026-12-06): PASSED có điều kiện nghe** — 0 blocker, 0 major hình; còn 1 mục cần chủ kênh nghe (phát âm, #4) và vài minor/nit. Xem mục "QA delta (sau sửa)" ở cuối file.

> Ghi chú: verdict cũ "FAILED (4 major, 5 minor, 3 nit)" của bản render trước đã hết hiệu lực với #1, #2, #3 (đã đóng); #4 chuyển thành điều kiện nghe. Bảng "Lỗi" bên dưới là lịch sử bản trước.

## Lỗi
| # | Mức | Vị trí | Mô tả | Đề xuất |
|---|---|---|---|---|
| 1 | **major** | 42–45 s (nhịp 5) | Các thẻ số 1, 3, 4, 5 trong ống xanh chồng lên nhau khi "dịch trái" (3 đè lên 4, 4 đè lên 5, 5 chạm 1); sau 43,5 s thẻ số lớn `4.999.950.000` che hẳn thẻ số bay lên (chỉ thấy nửa thẻ 1, 2 sau mép thẻ chữ). Chồng hình ngoài ý đồ. | Giãn hàng thẻ (không để quá 3 thẻ trong ô), hoặc ẩn thẻ trước khi thẻ số lớn xuất hiện. |
| 2 | **major** | 56–59 s (nhịp 6, thẻ undo) | Thẻ `Ví dụ giả định: undo` dính hai mép: mép trên (viền y≈1184) cách viền thẻ chú thích DFS (y≈1167) chỉ 17 px, viền trắng ngoài chạm nhau; mép dưới (y≈1325) cách đỉnh phụ đề (y≈1340) khoảng 10 px, viền sát chữ. Ba khối liền nhau, nhãn dính hộp. Hai dòng trong thẻ (`go, type, delete` / `hoàn tác delete, rồi type`) không chạm nhau. | Hạ/thu nhỏ thẻ chú thích DFS hoặc dời thẻ undo; chừa ≥ 24 px giữa các thẻ và phụ đề. |
| 3 | **major** | 47,5–48,25 s (nhịp 5) | Thẻ `list: truy cập theo chỉ số nhanh, đầu chậm` (có trong bảng "Chữ trên màn hình" và là câu "không cắt" của script) chỉ hiện nửa thẻ khoảng 0,5–0,7 s rồi trang lật sang tím; người xem không đọc được. Thẻ `deque: hai đầu ~O(1), giữa O(n)` hiện trọn 46–47,5 s. Mất nửa so sánh list/deque. | Cho thẻ list hiện cùng lúc hoặc ngay sau thẻ deque, giữ ≥ 2 s trước khi lật trang. |
| 4 | **major** (cần chủ kênh nghe) | 0–6 s, 59–63 s, 63–70 s, 6–17 s | Whisper nghe "kiu" (đọc queue) thành "kill" ở cuối hook ("stack và kiu") và nhịp 7; "đéc" thành "đặt" ở nhịp 8 ("deque cho queue"); "chồng đĩa" thành "trồng đĩa" (nhịp 2); "lai-phô" thành "life o". Hook và câu chốt chứa từ khoá chính. Không thể xác nhận bằng tai. | Chủ kênh nghe lại câu hook, nhịp 2, 7, 8. Nếu sai: sửa `pronunciation.tsv` (thử `queue` → "kiu-u"/"kyu", `deque` → "đéc-kiu" hoặc "dê-kiu"; `chồng` có thể nhờ dấu phẩy), chỉ render lại các nhịp liên quan rồi dựng lại. |
| 5 | minor | 60,5–68,5 s (nhịp 7) | Hai thẻ `queue` đặt trên hộp `list` và `stack` đặt trên hộp `deque` (chéo so với câu chốt "list cho stack, deque cho queue"); chỉ lật đúng lúc 68,75–69 s. Có thể chủ ý ("list hay deque đều đóng vai"), nhưng 8 s hiển thị cặp ngược với câu kết. | Chú thích ý đồ hoặc đổi cặp ban đầu thành stack/list, queue/deque rồi lật. |
| 6 | minor | 59,5–61,4 s | Thẻ chú thích DFS vẫn còn trên trang xanh ngọc khi đồ thị đã mất (chữ cũ lơ lửng, không còn ngữ cảnh). Chú thích hiện từ 53,5 s, tổng 7,9 s, khung crisp (báo cáo producer "mờ" không tái hiện ở khung 4 khung/s). Chú thích trước DFS line ~1 s, đủ lâu để đọc. | Tắt chú thích khi trang lật (~59,5 s). |
| 7 | minor | 30–44 s | Nhãn `các ô còn lại dịch trái một ô` cách đáy thẻ code chỉ ~10 px; nhãn `list: cuối nhanh, đầu chậm` / `deque: hai đầu nhanh` sát đáy thẻ bảng (≈ 4–8 px). | Tăng khoảng cách. |
| 8 | minor | 50–60 s | Thẻ `Sedgewick & Wayne 4.1` chạm mép trên khung đồ thị (≈ 5 px chồng). | Dời thẻ nguồn lên 12–16 px. |
| 9 | minor | 62,25–63,5 s | Trong lúc lật thẻ nhịp 7 → 8, một lúc hộp list tối (đổ bóng) ở mặt cắt. Không phải lỗi chữ. | Chấp nhận. |
| 10 | nit | 70,5–72 s (outro) | Chữ gõ dần ("Follow") căn trái trong thẻ khi chưa gõ hết; khi hoàn chỉnh thì căn giữa (dòng 1 tâm 539,5; dòng 2 tâm 540). Khung outro x 150–932 vượt vùng 180–900 (chữ thì trong 212–868). Tiêu đề bìa sách bị thẻ che nửa, chữ "sách giấy" sát nhãn TTS. | Không cần sửa. |
| 11 | nit | toàn phim | Cỡ chữ dưới docs/04 (phụ đề 40 px, nhãn 30 px, code ≈ 34 px) do khung đối xứng 720 px; mục mở đã biết, chờ chủ kênh duyệt. Không tính blocker. | Chủ kênh quyết. |
| 12 | nit | srt | Cụm 31 (outro) có trong srt nhưng không burned-in (outro dùng thẻ). Không lỗi. | Không. |

## Checklist
**Nội dung**
- Chữ trên hình khớp bảng "Chữ trên màn hình" và code: Đạt, trừ lỗi #3 (thẻ list không đọc được). Xem trực tiếp: code 14 dòng, dòng `from collections import deque` trọn dòng ở x 222–858, không xuống dòng; hai cột `3, 2, 1` / `1, 2, 3`; bảng 45 / 499.500 / 4.999.950.000, nhãn `(mô hình đếm, không phải giây)` màu đỏ; `n(n-1)/2`; thẻ `n = 100.000 → 4.999.950.000 lần dịch (mô hình)`; `BFS (queue): A B C D E`, `DFS (stack): A B D C E`; chú thích DFS đúng chữ bảng (nêu "ở đây đẩy ngược để B trước C"); thẻ undo `go, type, delete` / `hoàn tác delete, rồi type`; `quy tắc lấy ra (hành vi)`; `IndexError`. Không thấy khẳng định ngoài script/fact-check; nhãn "Ví dụ giả định" có ở chồng đĩa, hàng chờ, undo.
- Không chip mã tập: Đạt. Số bằng chữ số: Đạt.
- Phụ đề khớp VO: Đạt. 31 cụm; kiểm script: không cụm nào < 1,5 s, ≤ 2 dòng, ≤ 30 ký tự. Văn bản srt khớp `text` trong `vo.json`.
- Giọng TTS: xem lỗi #4. Whisper nghe "bfs", "dfs", "abdce" đúng; "pop(0)" đọc "pop không" (không flag). "BFS/DFS" đọc theo chữ cái. Hai khoảng lặng thật 39,14–39,44 s và 63,40–63,70 s: đúng như treatment.
- Nhãn TTS (AI) ở outro: Đạt ("Giọng đọc tạo bằng TTS (AI)"). Mô tả/publish.md: chưa có ở bước này.
- Opinion/experience: không có (đúng script). PII/nhạy cảm: không có. Đạt.
- License: `assets/LICENSES.md` có nhạc CC0, HDRI/3D Poly Haven CC0, Baloo 2 và IBM Plex Mono (OFL), giọng TTS. Đạt.

**Kỹ thuật**: 1080×1920, yuv420p, H.264/AAC 48 kHz stereo, 24 fps (theo quy ước Lemo), 73,96 s. Loudness −14,1 LUFS, LRA 1,7, true peak −2,3 dBFS (≤ −1,5): Đạt. Không clip.

**Khả năng xem**
- Căn tâm: đo nét mực phụ đề 15 khung (1, 4, 10, 16, 30, 34, 40, 46, 50, 56, 60, 63, 66, 68 s): tâm 538,5–540,0 (phần lớn 539,5). Thẻ code 190–889, thẻ kết quả 182–898, khung tiêu đề 259–821 (tâm 540): Đạt.
- Safe zone: tiêu đề y ≥ 250, phụ đề y ≈ 1335–1430 (đáy ≤ 1440), chữ x trong 180–900: Đạt (khung outro chrome ngoài, xem nit #10).
- Hook: frame 0 đủ code, hai kết quả, tiêu đề, nhãn "kết quả do code chạy ra"; hiểu được khi tắt tiếng: Đạt.
- Chồng hình: lỗi #1, #2, #3, #7, #8. Khung lật trang (26,5–27,5 s, 47,5–48,5 s, 58–61 s, 69–70 s) không thấy chữ đè chữ ngoài các lỗi trên.
- Nhấp nháy: không thấy nhấp nháy mạnh.

## Điều kiện qua gate
Sửa #1, #2, #3 (hình); chủ kênh nghe và quyết #4 (phát âm "queue", "deque", "chồng"); quyết #11 (cỡ chữ). Sau render lại, QA kiểm lại 41–49 s, 55–61 s, 60–70 s và các cụm lời đã đổi.


## QA delta (sau sửa) — 2026-12-06
Bản render mới: `exports/alg07-stack-va-queue-co-gi-dac-biet.vi.mp4` (73,96 s, 1080x1920, H.264/AAC, 24 fps). Trích khung 4 khung/s (full-size, crop 1080x1000) cho 41–49, 52–62, 60–70 s; xem nguyên khổ khung 0, 54, 55,5, 72,5.

| # cũ | Kết quả | Chi tiết |
|---|---|---|
| 1 (nhịp 5, thẻ chồng) | **Đóng** | 41–47 s: chỉ còn tối đa 2 thẻ số trong ống xanh, không đè nhau (3,4 rồi 4,5 cách nhau rõ). Thẻ `4.999.950.000` (khoảng 42,5–46,5 s) nằm phía trên ống, không che thẻ số; thẻ bảng 45/499.500/… biến mất trước khi thẻ lớn vào. Không thấy chồng ở khung chuyển. |
| 2 (thẻ undo dính mép) | **Đóng** | 56–59,5 s: khoảng DFS card → undo card ≈ 30 px, undo card → phụ đề ≈ 110 px. Không dính. |
| 3 (thẻ list nửa trước khi lật) | **Đóng** | Thẻ `list: truy cập theo chỉ số nhanh, đầu chậm` hiện trọn từ 46,25 s (đo bằng signalstats) đến 47,75 s, lật trang lúc 48,0 s: ≈ 1,75 s nguyên vẹn trước lật (≥ 1,5 s yêu cầu). Hai thẻ deque/list xếp chồng dọc, không chạm nhau. |
| 4 (phát âm) | **Mở, cần chủ kênh nghe** | queue→"kill", deque→"đặt", chồng→"trồng", lai-phô. Không chặn kỹ thuật; nếu nghe sai thì sửa `pronunciation.tsv` và render lại (xem đề xuất bản đầu). |
| 5 (tag chéo) | **Đóng** | 60–70 s: tag `stack` nằm trên hộp `list`, tag `queue` trên hộp `deque` (đúng câu "list cho stack, deque cho queue"). |
| 6 (DFS card còn trên trang xanh) | **Đóng** | Chú thích DFS tắt lúc 55,75 s, trước khi lật trang (≈ 58,5 s). |
| 8 (Sedgewick chạm khung đồ thị) | **Đóng** | Đáy thẻ nguồn y≈292, đỉnh khung đồ thị y≈305 ở khung 54 s: cách ≈ 13 px, không chồng. |

**Chú thích thứ tự DFS (yêu cầu fact-check delta n1).** Chú thích hiện 52,9–55,7 s (≈ 2,8 s), nội dung: "DFS còn viết được bằng đệ quy; thứ tự thăm DFS phụ thuộc thứ tự đẩy (ở đây đẩy ngược để B trước C)". Thẻ kết quả `DFS (stack): A B D C E` hiện từ 54,25 s và VO "ra A B D C E" đọc 54,26–55,76 s: chú thích **còn nguyên trên màn hình suốt lúc VO nói kết quả** và hiện trước đó ≈ 1,3 s (VO "Duyệt theo chiều sâu, DFS, dùng stack tường minh"). Đánh giá: hedge không mất, người xem thấy kết quả và điều kiện cùng lúc; thời lượng 2,8 s cho 3 dòng ≈ 22 từ là **vừa đủ, hơi sát** (người đọc chậm có thể không xong dòng 3). Xếp **minor (không chặn)**; đề xuất nếu còn chỗ: kéo dài chú thích thêm ≈ 0,8–1 s tới ≈ 56,5 s, nhưng cần dời sao cho không chạm thẻ undo (hiện vào ≈ 56 s) — hoặc rút còn 2 dòng. Khoảng cách chú thích → thẻ DFS chỉ ≈ 10–12 px (viền trắng gần chạm, không chồng): minor, nên tăng lên ≥ 24 px nếu sửa.

**Đo lại**
- True peak −1,8 dBFS (ffmpeg ebur128, tự đo), loudness −14,1 LUFS, LRA 1,7: đạt (≤ −1,5).
- Tâm nét mực (nhìn khung nguyên khổ): phụ đề 539,5; tiêu đề khung 0 (258–821) và chữ outro (212–868) tâm 540; thẻ code/kết quả/thẻ tóm tắt đối xứng quanh 540. Đạt (không đo số từng pixel bằng script ở lần delta này; đo 15 khung ở bản đầu vẫn áp dụng, phụ đề không đổi).
- Safe zone: chữ x trong 180–900, phụ đề y ≤ 1440. Outro: khung thẻ viền ngoài ≈ 168–912 (viền trắng ngoài 168/912, viền tối 180–900), chữ 212–868, căn giữa. Chấp nhận (nit).
- Phụ đề: srt không đổi, khớp VO.
- Chữ mới "(với hàng dài)" trong thẻ tóm tắt `tk2` khớp storyboard/fact-check; thẻ cách tag 3D ≈ 19 px, không chạm (hơi sát, nit).
- Khung 0: tiêu đề, thẻ code, hai kết quả không chồng; hook đọc được khi tắt tiếng.
- Còn tồn tại (minor/nit, không chặn): #7 nhãn `list: cuối nhanh, đầu chậm` / `deque: hai đầu nhanh` vẫn sát đáy thẻ bảng (~10 px, 30–44 s) và sát phụ đề; #10, #11, #12 như cũ.

**Kết luận gate**: lỗi hình major đã đóng; `gates.qa: passed` với điều kiện chủ kênh nghe lại hook, nhịp 2, 7, 8 (queue, deque, chồng, lai-phô) trước khi publish; nếu nghe sai thì mở lại gate cho nhịp liên quan.
