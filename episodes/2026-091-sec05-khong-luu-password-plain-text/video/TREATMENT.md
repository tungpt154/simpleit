# TREATMENT — SEC-05 "Vì sao không được lưu password dạng plain text?"

Style: **visual-investigation** (Lemo-Opuscar). 1080×1920, 24 fps (ngoại lệ Lemo của chuỗi), giọng Hải Đăng có sẵn (`vo.json`, lời đọc hết 81,23 s, outro 81,83–84,63 s), DUR = 85,2 s.
Viết **trước** khi đọc `DEMO.md`. Storyboard (`../storyboard.md`) cố định chữ, nhịp và mốc; tài liệu này quyết định cách làm hình, camera, âm thanh.

## 0. Style có hợp không (kiểm bằng contact sheet — kết quả ghi ở mục 9)

Style vốn dành cho một sự kiện thật có footage trên một đồng hồ chung. Tập này không có sự kiện, không footage, không ảnh. Giữ phần **ngữ pháp bằng chứng** (tài liệu trích nguyên văn có dòng quyết định tô đỏ, dữ liệu thật của `output.txt`, bản vẽ nét mảnh, thẻ nguồn nhỏ, một màu nhấn chỉ để chỉ, cắt cứng + chớp trắng, "đã biết / chưa biết" tách bạch); **bỏ** đồng hồ sự kiện, `T+`, playhead, tiếng tích tắc, grain trên ảnh (grain chỉ còn trên thẻ giấy, α 0,10), mọi footage/ảnh. Nếu contact sheet frame 0 và ~66 s cho thấy "hồ sơ điều tra" làm bài dạy lập trình khó đọc, đổi sang style chưa dùng và ghi lý do ở mục 9.

## 1. Ba cấu trúc ứng viên

**A. Một câu hỏi, trả lời lần lượt bằng từng nguồn (hồ sơ).** Frame 0 là câu hỏi + bảng DB giả định đã đủ thông tin; mỗi nhịp thêm một mẩu bằng chứng (OWASP, NIST, sơ đồ hash, thẻ "quá nhanh/chậm", bảng salt + hash thật, danh sách xếp hạng OWASP, một dòng ý kiến), kết bằng bản kết luận hai dòng ✗/✓ có thẻ nguồn. Camera đứng yên; chỉ có nét vẽ chạy.

**B. Mở bằng khung quyết định rồi tua lại.** Mở bằng bảng bị khoanh đỏ, tua ngược về "DB plain text", rồi dựng lại từng nguồn. Hợp ngữ pháp "rewind cold open" nhưng: (1) hook của series bắt buộc hiện đủ thông tin ngay từ frame 0, tua ngược làm 2–3 giây đầu là chuyển động mất chữ; (2) bài không có "khoảnh khắc quyết định" thật để tua về, nên sẽ giả vờ.

**C. Đồng hồ chặt (T−x → T+y).** Không có sự kiện nào để gắn đồng hồ; bị loại ngay (và storyboard đã bỏ).

**Chọn A.** Lý do: mọi khẳng định trong tập đều dẫn về một nguồn cụ thể (S1 OWASP, S2 NIST, S9 output demo), nên "từng nguồn một" là hình dạng thật của nội dung, không phải mánh; hook đủ thông tin; không giả vờ có sự kiện. Cái "xoay" (turn) của tập: từ "hash là đủ" (nhịp 4) sang "hash nhanh vẫn không hợp" (nhịp 5), rồi "chưa đủ nếu thiếu salt" (nhịp 6). Phần kết **echo** frame 0: bảng `alice | Summer2026!` ở đầu ↔ bảng `salt + hash` ở nhịp 6 (cùng bố cục khung, cùng hai tên), và kết luận ✗ (plain text) / ✓ (hash chậm + salt) ngay sau.

## 2. Logline và vòng cung

Logline: *Hai người dùng giả định cùng một password; xem OWASP và NIST nói gì, rồi bảng cơ sở dữ liệu đúng trông ra sao.*
Setup (1) bảng plain text bị khoanh → bằng chứng nguồn (2, 3) → cách đúng (4) → xoay: nhanh cũng sai (5) → salt khiến cùng password ra hash khác (6) → xếp hạng hàm hash theo OWASP + vì sao demo dùng PBKDF2 (7) → ý kiến, một nhịp (8) → kết luận (9).

## 3. Benchmark

- **Học:** cách các đơn vị xác minh tin tức đặt một trang tài liệu nguyên văn trên nền tối và tô đúng dòng quyết định (mực đỏ quét từ trái sang phải) thay vì diễn giải; ngữ pháp "tách đã biết / chưa biết"; thẻ nguồn nhỏ ở trên khung. Trang OWASP Password Storage Cheat Sheet (đặt thuật toán thành danh sách xếp hạng, ghi "legacy", "khi cần FIPS").
- **Không lấy:** tên/logo/branding của bất kỳ đơn vị nào; footage, ảnh, bản đồ; đồng hồ; bố cục ngang 16:9.

## 4. Danh sách cảnh (shot list)

Không có camera di chuyển: "camera" là bố cục và cú cắt; mọi nhịp là mặt phẳng phẳng (tài liệu/sơ đồ), cận cảnh thông tin luôn **sau khi** đã hiện trọn.

| Cảnh | Khung | Lý do |
|---|---|---|
| 1 | Toàn: tiêu đề 2 dòng trên, thẻ "Ví dụ giả định", khung DB; ở 1b thêm khung nét đứt lệch 24 px (bản sao), mắt vẽ nét, vòng khoanh | cho thấy "ai đọc được DB hay bản sao của nó" bằng hình thay vì chữ |
| 2a/2b | Trung: một thẻ giấy trích dẫn; rồi hai thẻ chồng | hai nguồn độc lập cùng chỉ một chỗ (plain text sai; salted + hashed đúng) |
| 3 | Hai khung chồng, mũi tên nét đứt, ✗ | "lộ ở A, thử ở B" |
| 4 | Sơ đồ 4 khối đối xứng | hash một chiều, so khớp |
| 5 | Hai thẻ chồng (✗ nhanh / ✓ chậm), **không có lưới chấm** (xem mục 7) | chỉ chữ + hai dấu hiệu, tránh bị hiểu là tốc độ bẻ khoá |
| 6 | Bảng hai khối alice/bob (dữ liệu thật của output) | echo frame 0 |
| 7a–7b | Danh sách xếp hạng 4 dòng cỡ lớn + thanh dấu hiệu nhảy | thứ tự là nội dung |
| 7c–7d | Bố cục nén: danh sách + khung code 3 dòng | "demo dùng PBKDF2 vì có sẵn" |
| 8 | Thẻ giấy sạch, chip "Theo mình" + 1 dòng lớn | ý kiến tách khỏi sự thật bằng hình khác hẳn (giấy sạch, không trích dẫn, không tag nguồn) |
| 9 | Hai dòng ✗/✓ + thẻ nguồn | kết |
| 10 | Nền trơn, thanh đỏ ngắn, nhãn TTS | outro |

## 5. Beat sheet và cue map

Mọi mốc lấy từ `timeline.json` (`K`, từ `words.json`, Whisper); không gõ tay giây. Danh sách mốc: xem `tools/prepare.py` (bảng `A`). Chuyển cảnh = cắt cứng tại `đầu nhịp − 0,15 s` + chớp trắng 4 frame (≈ 0,17 s) tại vạch cắt; chỉ nét vẽ mới chạy dần. Không mờ, không bay.

| Nhịp | Cắt | Sự kiện theo lời (khoá K) |
|---|---|---|
| 1 | 0 | `b1_pw` (password) tô đỏ hai `Summer2026!` → `b1_ai` mắt → `b1_ban` khung nét đứt → `b1_thay` vòng khoanh |
| 2 | 9,03 | `b2_never` tô `never be stored in plain text` → `b2_plain` gạch + ✗ → 12,3 thẻ NIST → `b2_salted` tô → `b2_hashed` ✓ |
| 3 | 15,49 | `b3_lo` chip "password lộ" → `b3_thu` mũi tên + "thử" → 19,3 tiêu đề, ✗ lên mũi tên |
| 4 | 22,83 | `b4_hash` khối hash → `b4_giai` mũi tên ngược + ✗ → `b4_dn` khối so khớp → `b4_so` khối hash đã lưu → ✓ |
| 5 | 31,29 | `b5_nhanh` tô "quá nhanh" → `b5_khong` ✗ → 37,9 thẻ 2 → `b5_cham` ✓ |
| 6 | 40,55 | `b6_salt` tô salt (alice rồi bob) → `b6_cung` chip "cùng password" → `b6_khac` gạch chân salt → `b6_hashkhac` tô hash → `b6_luu` hai ngoặc → `b6_dn` chip đăng nhập |
| 7 | 54,53 | thanh dấu hiệu nhảy: dòng 1 (từ đầu) → `b7_scrypt` → `b7_bcrypt` → `b7_pbkdf2`; `b7_demo` cắt sang bố cục nén; `b7_argon` thanh quay về dòng 1 |
| 8 | 73,02 | cắt vào đủ cả hai dòng |
| 9 | 76,36 | ✗ ở `b9_khong`; dòng 2 từ `b9_luu`; ✓ ở `b9_salt` |
| 10 | 81,53 | outro |

Lệch so với ước lượng của storyboard (đã chốt bằng `words.json`): ở nhịp 7 giọng đọc vào "Demo dùng PBKDF2" ở ≈63,6 s chứ không phải 66,2 s, nên cắt sang bố cục nén ở 63,5 s (khung code có ≈ 9,5 s thay vì 6,8 s); danh sách 4 dòng vẫn hiện trọn ≥ 8,9 s trước đó. Nhịp 4c: `hash đã lưu` do lời nói vào ≈ 30,2 s (ước lượng 29,3 s), nên khối này vào ở 29,5 s.

Tempo nhạc: 84 BPM, ô nhịp 4/4 (một ô ≈ 2,86 s); các cú click/thump/✓ đặt đúng mốc từ nên **không** ép lên lưới; nhạc chỉ là bed, không dẫn nhịp cắt.

## 6. Bảng âm thanh (xem `mix.py`)

| Cảnh | Bed | Foley chính | Nhạc |
|---|---|---|---|
| 0–9 | phòng, D thấp (contrabass + cello) rất nhỏ | một tiếng bút chì khi tô; giấy khi khung nét đứt hiện; thump khi vòng khép | chỉ bed |
| 9–22 | như trên | giấy (thẻ), bút chì (gạch, mũi tên), thump khi ✗, vibraphone đơn khi ✓ | bed |
| 22–40 | như trên | pencil (mũi tên, khối), ✗ thump, ✓ vibraphone; không tiếng "thành công" ở nhịp 5 | bed |
| 40–54 | như trên | pencil, giấy; không nốt ✓ ở 6b (chưa kết luận) | bed |
| 54–60 | + ostinato pizzicato (Dm–B♭–Gm–A) | click mỗi lần thanh nhảy dòng | bed + pizz |
| 60–73 | bed | 3 tiếng gõ phím nhẹ khi 3 dòng code vào; click khi thanh quay về dòng 1 | bed |
| 73–76 | bed hạ 3 dB | giấy | bed |
| 76–81,5 | bed | thump ✗; vibraphone ✓; kết Dm add9 | bed + vibraphone, nốt kết |
| 81,5–85 | nhạc về 0 ≈ 84 s | — | — |

Không đồng hồ, không tích tắc. Hai khoảng lặng thật (nhạc + foley = 0, digital zero): 54,10–54,65 s (trước nhịp 7) và 72,75–73,20 s (trước nhịp 8, câu ý kiến); lặng đo từ `vo.vi.wav` bằng silencedetect, không thêm `--gap-before`. Nhạc ≈ 14 dB dưới lời; duck −10 dB khi có lời; mẫu nhạc của thư viện (CC0). Mục tiêu −14 LUFS, true peak ≤ −1,5 dBTP rồi `loudnorm.py` với `LOUDNORM_TP=-2.5`.

## 7. Phụ đề, tiêu đề, ràng buộc riêng của tập

- Phụ đề = trường `text` của `vo.json` (giữ chữ Latin: plain text, OWASP, SHA-256, Argon2id, PBKDF2, salt…), tách bằng `split(' ')`, ≤ 2 dòng × 30 ký tự, mỗi cụm ≥ 1,5 s (hard-min 1,3 s). Noto Sans 700 40 px, căn 540, bóng đen, đáy ≤ y 1440. Câu outro vào `subtitles_vi.srt` và phụ đề burned-in.
- Font: Noto Sans 700 (tiêu đề, khối), IBM Plex Mono 400/600 (thẻ nguồn, code, bảng), Source Serif 4 Italic (trích nguyên văn OWASP/NIST); đủ dấu tiếng Việt (kiểm bằng fontTools và frame render); ✓ ✗ → vẽ bằng nét. License OFL.
- **Mọi frame có `Summer2026!` hoặc alice/bob/hex có thẻ "Ví dụ giả định"** (T02). Frame 0 là frame duy nhất có `Summer2026!`.
- **Không hiện hành vi bẻ khoá hay tốc độ**: quyết định cho nhịp 5: **bỏ lưới chấm đổ nhanh (5b) và hàng chấm sáng chậm (5c)** — hai chuyển động đối lập đó chính là cách người xem đọc thành "tốc độ crack" dù không có số; hình còn thẻ chữ, ✗/✓ vẽ nét và tô đỏ `quá nhanh` / `chậm`. Ghi vào cột Δ để fact-check.
- Dòng T34 bỏ (đã chốt). Không chip mã tập. Số bằng chữ số.
- Mỗi nhịp tối đa một chuyển động chính; chữ sát nhau ≥ 12 px; kiểm bằng `check_layout.mjs` + xem frame.

## 8. So với demo (đọc DEMO.md sau treatment): 6/6 khác

| Mục | Demo (Hindenburg) | Tập này |
|---|---|---|
| Cấu trúc | mở bằng khung quyết định, tua ngược, dựng lại trên một đồng hồ | một câu hỏi, trả lời từng nguồn; không đồng hồ |
| Mở đầu | khung đóng băng cháy + vòng đỏ + lưới 2×2 + tua ngược | khung 0 đã đủ thông tin: câu hỏi + bảng DB giả định, tô đỏ rồi khoanh |
| Cú signature | freeze/circle/loupe, lưới đồng bộ 3 cột | tô đỏ dòng quyết định trên trích dẫn nguyên văn; thanh dấu hiệu nhảy trên danh sách xếp hạng |
| Camera | đẩy bản đồ, loupe ×2 | không di chuyển; chỉ cắt cứng + chớp trắng |
| Nhạc | timpani, tích tắc 0,5 s, tremolo, glockenspiel | chỉ bed D thấp + pizzicato ở 7a–7b, vibraphone cho ✓, không tích tắc |
| Kết | bản đồ bằng chứng + thẻ cuối | hai dòng ✗/✓ + thẻ nguồn, rồi outro trơn |

## 9. Kết quả kiểm

- Contact sheet frame 0 (0,5 s) và ~66 s (65 s): đọc được trên khổ dọc, "hồ sơ" không cản việc dạy lập trình; **giữ visual-investigation** (grep `visual-investigation` trong `episodes/*/video/TREATMENT.md` trước khi dựng: không tập nào khác dùng).
- Bỏ lưới chấm 5b/5c (theo delta fact-check mục 2).
- Nhịp 7: cắt sang bố cục nén ở 63,5 s theo lời (không phải 66,2 s).
