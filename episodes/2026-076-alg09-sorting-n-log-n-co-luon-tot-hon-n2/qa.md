# QA — 2026-076-alg09-sorting-n-log-n-co-luon-tot-hon-n2

**Verdict hiện hành: PASSED có điều kiện nghe** (0 blocker, 0 major hình/số/nội dung, 4 minor, 5 nit; điều kiện: chủ kênh nghe các từ ở mục "Danh sách nghe"). Bản render: `exports/alg09-sorting-n-log-n-co-luon-tot-hon-n2.vi.mp4` (80,33 s). QA tự trích khung từ mp4 bằng ffmpeg và xem ở độ phân giải đủ lớn: khung 0 nguyên khổ 1080x1920; 14 khung nguyên khổ hoặc crop 900 px ở các nhịp; cả 10 lần lau giấy (H1..H10 = 10,875; 17,0; 26,29; 31,71; 42,08; 45,92; 52,5; 65,63; 69,08; 75,92 s), mỗi lần 4 khung ở +0,06/+0,15/+0,25/+0,35 s; ~45 khung bổ sung trong các nhịp (P1 mỗi 2 s, P2, P3 hoạt họa con trỏ/highlight, P4 chia đôi, P5 bộ đếm, P6 đường cong, P7, P8a, P8b, P9, outro 77,6/78,4/79,5/80,2 s). Quét tự động 4 khung/s tìm vùng nội dung gần trống. Không nghe được âm thanh trực tiếp: giọng đánh giá qua `asr_diffs` Whisper trong `vo.json`.

## Lỗi
| # | Mức | Vị trí | Mô tả | Đề xuất |
|---|---|---|---|---|
| 1 | minor | 14–17 s (P2) | Tiêu đề 3 dòng `1 phép so sánh = 1 lần so thứ tự hai phần tử`: chân chữ "p" của "phần" cách vạch ngang ngay dưới chỉ khoảng 3 px (nhãn khít đáy). Không chạm, nhưng sát. | Nâng vạch ~10–12 px hoặc hạ tiêu đề; không cần render lại cả phim nếu chỉ dựng lại P2. |
| 2 | minor | 20–21 s (P3, highlight) | Dải highlight cam của dòng `if a[j-1] <= a[j]:` / `break` rộng x 168–912 (nhô ra ngoài lưới 180–900 mỗi bên ~12 px). Hộp cam `4.932` ở P4 (29–32 s) thò trái ~8 px (x ≈ 172). Trong vùng an toàn (x 90–990) nên không vi phạm safe zone; tâm vẫn 540. | Chấp nhận, hoặc thu padding vào lưới. |
| 3 | minor | 56–66 s (P8a), 66–69 s (P8b) | Chú thích `chi tiết cài đặt, đổi theo phiên bản, không phải quy luật chung` vẽ ở cỡ 30 px, độ mờ 0,7 (các dòng khác 0,8): đúng là phần giảm khẳng định nên quan trọng, nhưng nhạt và nhỏ nhất phim. Cùng lúc chip MAX_MINRUN "trần độ dài đoạn, không phải ngưỡng chuyển sang insertion" 30 px, độ mờ 0,8. Đọc được ở nguyên khổ, khó trên điện thoại nhỏ. | Nâng độ đậm/độ mờ lên 1,0 hoặc tăng lên 34 px (đủ chỗ: P8a nội dung dừng y ≈ 1252, phụ đề từ 1300). |
| 4 | minor | 38–41 s (P5) | Bộ đếm lên giá trị trung gian rồi chốt (`15.438` ở ~35 s, `5.308` ở ~38,5 s) trước khi tới `250.099` / `8.705`. Đếm đơn điệu, không có chữ số ngẫu nhiên (khác tập 075). Một khung chụp màn hình có thể chứa số khác bảng chữ. | Chấp nhận (ý đồ: số "chạy"); hoặc rút thời gian đếm. |
| 5 | nit | 0 s | Khung 0 không có phụ đề (hiện từ ~0,5 s); nội dung hook đủ ở khung 0. | Không. |
| 6 | nit | 80,2 s (outro) | Từ `lỡ` và `video` trong `bỏ lỡ video mới!` cách nhau rất hẹp (kerning khi đặt từng từ, đã khai báo). Khung 78,4 s: `bỏ` bị cắt đáy một khung đang hiện (chuyển tiếp, không tồn tại ở khung cuối). | Không bắt buộc. |
| 7 | nit | toàn phim | 24 fps (chuẩn thư viện Lemo, docs/04 ghi 24 là "chưa xác nhận từng nền tảng"); thử đăng nháp. | Theo docs/04. |
| 8 | nit | âm thanh | Nhạc nền thấp hơn lời ~11 dB trong đoạn lời (stem 12–30 s: lời -16,3 LUFS, nhạc -27,4); treatment ghi ~14 dB (duck có thể lệch). Không lấn lời trên số đo. | Chủ kênh nghe mix. |
| 9 | nit | `assets/LICENSES.md` | Còn dòng mẫu trống đầu bảng. | Xoá dòng mẫu. |

**Mục mở đã biết (không tính vào verdict, cần chủ kênh duyệt ngoại lệ bằng văn bản):** cỡ chữ dưới docs/04 (nội dung/nhãn/phụ đề 30–40 px so với ≥ 44 px; code 30 px so với ≥ 36 px và so với 34 px của các tập trước; tiêu đề P1 ~70 px đạt ≥ 64 ở hook nhưng P2/P6/P9 nhỏ hơn). Code insertion 39 ký tự ở 30 px, IBM Plex Mono: đọc được rõ ở nguyên khổ 1080 (xem khung 24,5 s), lệch phải đạt x ≈ 902 (cạnh lưới 900). Đã ghi trong storyboard "Điểm tràn / ngoại lệ".

## Danh sách nghe (Whisper nghe khác; không coi là blocker, chủ kênh nghe thật trước khi đăng)
| Từ | Vị trí | Whisper | Ghi chú |
|---|---|---|---|
| Merge (sort) | ~7,6 s (hook) | "mở" | Số `4.933` ngay sau; từ khoá của hook. Ưu tiên nghe. |
| Timsort | ~52,8–57 s (nhịp 8) | "line team sort" (cả "lai Timsort") | "lai" và "Timsort" dính nhau; tên riêng chính của nhịp. Ưu tiên nghe. |
| hằng (số) | ~45 s và ~76 s | "hàng" | Từ then chốt của câu kết ("hằng số và hình dạng dữ liệu"). Ưu tiên nghe. |
| kề (nhau) | ~2,5 s (hook) | "kể" | "cặp kề nhau" là điều kiện chính của hook; hình có chữ "kề nhau". |
| thuần túy | ~26,6 s | "tùy" | Cũng có chữ trên hình. |
| hỏi / n log n / O(n²) | 22 s; 26–29 s; 4–7 s | "còn"; "nlog n"; "o, n" | Có phụ đề và chữ trên hình; chỉ nghe nhịp. |
`MAX_MINRUN` không có trong lời đọc (chỉ trên hình). Khoảng lặng 31,70–32,00 và 52,52–52,82 s: đo bằng silencedetect, đúng từng khung.

## Checklist
**Nội dung**
- Chữ trên hình khớp bảng "Chữ trên màn hình" (storyboard) và script v2: Đạt. Xem trực tiếp: hook `1.000`/`4.933`, `n = 1.000, đã sắp xếp, chỉ 1 cặp kề nhau bị đổi chỗ · ví dụ dựng sẵn · số phép so sánh do code đếm`; code 11 dòng nguyên văn; `đã sắp xếp: n - 1 phép so sánh`; `4.932 ≈ 1/2 n lg n (≈ 4.983)`, `lg = log cơ số 2`, `bản thuần túy, không kiểm tra 'đã sắp xếp' trước`; `250.099` / `8.705`, `n² / 4 = 250.000`, `n = 1.000, ngẫu nhiên (seed 1) · ví dụ dựng sẵn`, `hai thanh cùng một thang`; P6 `đồ thị minh hoạ, không theo số liệu`; P7 `18,98 · 15,72 · 71,65 · 45,72`; P8a `CPython main: MAX_MINRUN = 64 (trần độ dài đoạn, không phải ngưỡng chuyển sang insertion)`, `listsort.txt`; P8b `Java (mảng số nguyên thủy)…`, `OpenJDK master, DualPivotQuicksort: 44 / 65 (điều kiện thực: size < 65 + bits)`; P9 hai cặp số; outro. Không khẳng định ngoài script/fact-check: các chữ MỚI đã có "Delta chữ trên màn hình: passed" trong `fact-check.md`. Chỉ lưu ý: `1.000 số gần sắp xếp` (P9) là cách nói gọn của "gần như đã sắp xếp" ở nhịp 1, không đổi nghĩa.
- Phụ đề khớp VO: Đạt. 32 cụm srt (31 burned-in + outro không burned), script kiểm: không cụm nào < 1,5 s, ≤ 2 dòng, ≤ 30 ký tự/dòng; số bằng chữ số (`1.000`, `4.933`, `250.099`, `8.705`); khớp lời đọc trong `vo.json`.
- Giọng TTS: xem "Danh sách nghe". Nhịp ngắt: hai khoảng lặng đúng; chưa nghe tổng thể.
- Mô tả (TTS, làng hư cấu): chưa có `publish.md` ở bước này; không áp dụng. Nhãn "Giọng đọc tạo bằng TTS (AI)" có ở cảnh outro.
- Opinion/experience: script không có; "ví dụ dựng sẵn" hiện trên hình ở P1, P2, P5 và có trong lời đọc nhịp 2. Đạt.
- PII/nhạy cảm: không có (không terminal, không tab). Đạt.
- License: Archivo, IBM Plex Mono (OFL, có `video/fonts/OFL-*.txt`). Nhạc: các mẫu vibraphone/marimba/glockenspiel lấy từ `vcsl` (Idiophones), upright từ `vsco2ce/Keys`, contrabass pizz từ `vsco2ce/Strings`; QA mở `vcsl/LICENSE` và `vsco2ce/LICENSE` thật: đều CC0 1.0. Không dùng mẫu FreePats (không gặp vấn đề CC0/CC-BY như ALG-10). Đạt.

**Kỹ thuật** (ffprobe/ffmpeg đo trên mp4): 1080×1920, yuv420p, H.264 / AAC 48 kHz stereo, 24 fps, 80,33 s (mục tiêu 30–90 s). Loudness -14,0 LUFS, LRA 1,9, true peak -2,1 dBTP (ngưỡng ≤ -1,5): Đạt, không clip (flat factor 0). Video 798 KiB/80 s (~160 kb/s): rất thấp, nền phẳng; nên xem trên điện thoại kiểm banding.

**Khả năng xem**
- Căn tâm (đo nét mực trên mp4, 14 khung 0; 5,6; 13; 22; 24,5; 30; 40; 44; 50; 60; 68; 72; 74; 80,2): khối nội dung x 180–899, tâm 539,5; khung phụ đề (hộp trắng) tâm 539,5 (một khung 40 s đo 537,5 khi đang hiện), chữ phụ đề 539,5; outro 539,5. Sai ≤ 0,5 px trừ khung đang hiện: Đạt.
- Safe zone: nội dung x 180–900, y 250–1290; phụ đề y 1300–1440 (đáy < 1470); hộp trắng phụ đề cách nội dung ≥ 35 px ở các nhịp chật nhất (P7 chú thích y ~1244, P8a `listsort.txt` y ~1252): Đạt.
- Chồng hình/chữ: không thấy chữ đè chữ hay thẻ đè thẻ ngoài ý đồ ở các khung xem. Mười lần lau giấy: khung đang lau luôn có đường lau đen ngang với phần tờ cũ ở trên, tờ mới hiện dần ở dưới; không có chữ tờ cũ chồng trên chữ tờ mới (chỉ bị cắt sạch ở mép lau). Không có thẻ chỉ hiện nửa trước khi chuyển (mọi nhịp đã hiện đủ ≥ 2 s). Không có nhãn dính hộp (trừ #1). Đạt có 4 minor ở trên.
- Hook: khung 0 hiện đủ tiêu đề, `1.000` và `4.933`, hai thanh, băng 1.000 ô với cặp cam, nhãn "ví dụ dựng sẵn"; không chip mã tập: Đạt, đọc được khi tắt tiếng.
- Vùng trống: quét 4 khung/s, chỉ có vùng nội dung gần trống ở 52,75–53,25 s (0,5 s sau khoảng lặng), 76,25–77,0 s (lưới trống chủ ý trước outro) và trong khung lau: không có đoạn chết dài.
- Nhấp nháy: không có nhấp nháy mạnh; chuyển động lớn duy nhất là lau giấy 0,42 s × 10 lần (≈ 1 lần/8 s).

## Điều kiện qua gate
Chủ kênh nghe phát âm các từ ưu tiên (Merge, Timsort, hằng, kề) trước khi đăng; duyệt (hoặc từ chối) ngoại lệ cỡ chữ như các tập trước. Minor #1–#4 sửa tuỳ chọn; nếu sửa, chỉ cần kiểm lại P2, P3, P8, P5. Sửa notes.md "n = 3" (nit n3 của fact-check) không ảnh hưởng video.
