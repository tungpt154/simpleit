# QA — 2026-073-alg06-vong-lap-long-nhau-chua-chac-o-n2

**Verdict hiện hành: PASSED có điều kiện nghe** (0 blocker, 0 major, 5 minor, 4 nit; điều kiện: chủ kênh nghe các từ ở "Danh sách nghe"). Bản render: `exports/alg06-vong-lap-long-nhau-chua-chac-o-n2.vi.mp4` (67,54 s). QA tự trích khung từ mp4 (ffmpeg): 136 khung mỗi 0,5 s cho cả phim, xem nguyên khổ 1080x1920 các khung 0; 6; 8,5; 13,5; 19,5; 21,5; 28,5; 32,5; 35,5; 37; 38; 41,5; 46,5; 55,5; 58,5; 60,5; 62,5; 65,5 s (khung hook, mọi nhịp, outro), crop 1080 px ở 27,5; 29,4; 35,8; 43,3; 59,2 s; tile 8 khung/s quanh hai lần cấp giấy (8,0–8,8 s và 36,0–36,8 s) và 6 khung/s ở 58,9–59,9 s. Không nghe được âm thanh trực tiếp: giọng đánh giá qua `asr_diffs` trong `vo.json`.

## Lỗi
| # | Mức | Vị trí | Mô tả | Đề xuất |
|---|---|---|---|---|
| 1 | minor | 26–30 s (nhịp 4) | Chip `vòng trong chạy tổng cộng n lần` (y ≈ 1300) cách đỉnh thẻ phụ đề (y 1312) chỉ ~4 px; ở ~29,4 s xe bút che một phần chip và chân chữ (y, g) sát/chạm đỉnh thẻ. Chip mang ý chính nhịp 4 nhưng chen giữa dòng `gấp đôi n → số lần ×2` và phụ đề. | Nâng chip hoặc bảng số lên ≥ 24 px so với thẻ; chỉ dựng lại tờ nhịp 4. |
| 2 | minor | 19,5 s (nhịp 3) | `n × n = n²` (y ≈ 640) và nhãn `n = 10 · mỗi chấm = 1 lần chạy ops += 1` (y ≈ 678) cách nhau ~10 px (nhãn khít); khi bút viết `n²` đầu bút/xe bút che nhãn. | Tăng khoảng cách ~10–12 px. |
| 3 | minor | 59,0–59,6 s (nhịp 8) | Chú thích `n log n cũng ≈×2,2` bị đầu bút/xe che đến ~59,4 s và đủ chữ chỉ ~0,3 s trước khi tờ trượt (59,6 s). Chú thích quan trọng (giới hạn của heuristic) gần như không đọc kịp. | Viết sớm hơn (nhịp 8 có ~12 s), hoặc giữ tờ thêm ~1 s. |
| 4 | minor | ~44,5 s (nhịp 7), ~60 s (nhịp 9) | Dầm bút (y ≈ 1280–1307 ở nhịp 7) chạm/đè bóng đỉnh thẻ phụ đề (y 1312). Nhịp 9: dầm (y 555–580) sát đỉnh hai thumbnail (y 588) khi bút viết `Hãy cộng số lần chạy`. | Chấp nhận như ngoại lệ "dầm lướt", hoặc dịch dòng cuối lên. |
| 5 | minor | 0–8 s | Khung 6 s: dầm/xe bút che dòng `def b(n):` của đoạn B và chạm chữ `lần` của `đoạn B: 1.000 lần` khi bút nét đậm số. Khung 0 đủ (xem mục Hook). Đã ghi trong storyboard "dầm/xe lướt qua chữ in sẵn" nhưng đây là hook. | Chấp nhận (ngoại lệ đã ghi), cân nhắc nét đậm số từ phía trên. |
| 6 | nit | 30–36 s | Code `def b_reset(n):` nhãn `đoạn B, j = 0 đặt trong vòng ngoài`: gọi là "đoạn B" nhưng tên hàm khác `b`; đã có trong storyboard (★). Không sai. | Không. |
| 7 | nit | khung 0 | Số `1.000.000` / `1.000` ở khung 0 sáng/nhạt hơn so với sau khi bút nét đậm (4–6 s). Vẫn đọc đủ. | Không. |
| 8 | nit | 67,54 s | 24 fps (chuẩn Lemo; docs/04 ghi chưa xác nhận từng nền tảng). | Theo docs/04. |
| 9 | nit | 66,7–67,5 s | Tắt đèn đen dần cuối, không nhấp nháy. Video bitrate rất thấp (~0,1 Mb/s; 671 KB cho ~67 s) vì cảnh gần tĩnh; các khung xem không có block/banding rõ. | Theo dõi khi nền tảng nén lại. |

**Mục mở đã biết (không tính vào verdict):** cỡ chữ dưới docs/04 (tiêu đề 46 px, nhãn 30 px, phụ đề 40 px; chip nhỏ nhất 30 px). Thẻ phụ đề rộng ≤ 612 px, đối xứng 540.

## Danh sách nghe (Whisper khác; chủ kênh nghe thật, không coi là blocker kỹ thuật)
| Từ | Vị trí | Whisper | Ghi chú |
|---|---|---|---|
| j ("gi") | nhịp 4 (~24–26 s), nhịp 5 (~31–34 s) | "sỉ"; nhịp 5 BỎ MẤT "j" ở hai chỗ ("j quay" → "xquay") | Ưu tiên nghe: nhịp 5 là câu quyết định ("Điều quyết định là j không bị đặt lại", "Đặt j bằng 0..."); nếu bỏ mất j thì nghĩa mất. Phụ đề và hình vẫn có chữ j nên người xem hiểu, nhưng đánh giá nặng nếu tai nghe không có "gi". |
| i ("ai") | nhịp 6 (~36,5 s) | "chạy ai lần ở" → "trại allen là" | Ưu tiên nghe: "vòng trong chạy i lần ở vòng thứ i" là câu then chốt nhịp 6; phụ đề/hình có chữ i. |
| ops ("óp") | nhịp 2 (~11–13 s) | "op" | Hình có `ops += 1`. |
| hằng (số) | nhịp 6, nhịp 8 | "hăng", "hàng" | Từ then chốt ("bỏ hằng số"). |
| code | nhịp 1, 2, 8 | "cốt" | Có phụ đề. |
| n, b | khắp nơi | "n"/"b" thay "en"/"bê" | Bình thường (Whisper ghi chữ). |
| lặp | nhịp 9 | "lập" | "đừng đếm số vòng lặp" – chốt phim; có phụ đề. |

## Checklist
**Nội dung**
- Chữ trên hình khớp bảng storyboard và script v2: Đạt. Xem trực tiếp: tiêu đề + `đoạn A: 1.000.000 lần`, `đoạn B: 1.000 lần`, hai code nguyên văn, nhãn `n = 1000 · số lần chạy (ops), không phải giây · code ví dụ, đã chạy`; `code ví dụ giả định, đã chạy bằng Python 3`, `mỗi vạch = 1 lần chạy`, `đếm số lần, không đo giây`; `n × n = n²`, 100/10.000/1.000.000, `gấp đôi n → số lần ×4`; 10/100/1.000, `×2`, `vòng trong chạy tổng cộng n lần`; `b_reset`, `n(n+1)/2, bậc n²`, 55/5.050/500.500 (xem ở 35,8 s); `for j in range(i):`, `biến thể: vòng trong`, `0, 1, 2, …, n−1 (dài dần)`, `0 + 1 + … + (n−1) = n(n−1)/2`, 45/4.950/499.500 (43,3 s), `bỏ hằng số 1/2`; `range(3)`, `3n`, 30/300/3.000; ba bước, `Mẹo kiểm: gấp đôi n`, `≈×2 → gợi ý n`, `≈×4 → gợi ý n²`, `n log n cũng ≈×2,2`, `mẹo kiểm nhanh (heuristic), không phải chứng minh`; `Đừng đếm số vòng lặp. Hãy cộng số lần chạy.` + `A: 1.000.000`, `B: 1.000`; outro. Không có "luôn O(n²)", "while trong for luôn O(n)", không số giây, không "chứng minh được". Hình nửa hình vuông (45 chấm, hàng i có i chấm) đúng "dài dần". Chip phụ nhân đôi nhịp 7 đã bỏ (đúng storyboard).
- Phụ đề khớp VO: Đạt. Script kiểm: 27 cụm (26 burned-in + outro trên tờ), không cụm nào < 1,5 s, ≤ 2 dòng, ≤ 30 ký tự/dòng, số bằng chữ số; văn bản srt = `text` trong `vo.json` (chỉ khác ở câu outro). Chính tả thuật ngữ đúng.
- Giọng TTS: xem "Danh sách nghe". Khoảng lặng ≥ 0,6 s ở −45 dB: không có (chỉ khe 0,3 s giữa nhịp theo `gap`). Chưa nghe tổng thể.
- Nhãn TTS: `Giọng đọc tạo bằng TTS (AI)` ở cảnh cuối: Đạt. Mô tả/làng hư cấu: chưa có `publish.md`; không áp dụng (series tech-shorts, không phải Đình Sinh).
- Opinion/experience: script không có EXPERIENCE; mẹo gấp đôi n được gắn nhãn heuristic cả lời đọc ("Đó là mẹo, không phải chứng minh") và hình. Đạt. Code ghi "ví dụ giả định, đã chạy" (hình + lời đọc nhịp 2). Đạt.
- PII/nhạy cảm: không có (không terminal, tab, tên). Đạt.
- Không chip mã tập: Đạt.
- License: Inter, IBM Plex Mono, Noto Sans Math (OFL; có `video/fonts/OFL-*.txt`). Nhạc: VCSL (marimba, vibraphone, glockenspiel) và VSCO2 CE (contrabass pizz); QA mở `~/lemo-opuscar/core/audio/instruments/vcsl/LICENSE` và `vsco2ce/LICENSE` thật: đều CC0 1.0. Tiếng máy tổng hợp bằng code. `assets/LICENSES.md` và `video/CREDITS` khớp. Đạt.

**Kỹ thuật** (ffprobe/ffmpeg đo trên mp4)
- 1080x1920, yuv420p, H.264, 24 fps (r_frame_rate 24/1), AAC 48 kHz stereo, 67,54 s: Đạt (24 fps theo chuẩn Lemo/docs/04).
- Loudness (ebur128): −14,1 LUFS, LRA 1,7 LU, true peak −2,2 dBTP (≤ −1,5): Đạt. Không clip. Nhạc không lấn lời trên số đo (LRA thấp); chưa nghe.

**Khả năng xem**
- Hook: khung 0 hiện đủ tiêu đề, hai code, `1.000.000`, `1.000`, nhãn, phụ đề; hiểu được khi tắt tiếng. Đạt.
- Safe zone: chữ trong x 268–812 và y 270–1432 (thẻ phụ đề y 1312–1432); giá bút/ray ngoài vùng chữ. Đạt. Cỡ chữ: mục mở đã biết.
- Căn giữa: đo nét mực trên mp4 (ffmpeg → numpy): tiêu đề x 272–807 (tâm 539,5); thẻ phụ đề các khung 0/6/19,5/55,5/60,5 s tâm 540 (cạnh thẻ); chữ phụ đề 539,5; outro 269–810 (539,5); nhãn TTS 351–728 (539,5); thước nhịp 8 x 235–845 (540). Sai số ≤ 0,5 px. Đạt. Hình thumbnail nhịp 9 và hai cột A/B đối xứng quanh 540. Đạt.
- Chồng nhau: không có chữ đè chữ hay chữ đè hộp trong khung tĩnh; các lần cấp giấy (8,0–8,8 s, 36,0–36,8 s và các lần khác trong tile 8 khung/s) chữ cũ bị dầm "quét" ra, không có hai tờ chồng chữ; lỗi #1–#5 là khít/dầm lướt. Không có blocker/major.
- Không nhấp nháy: không có.
