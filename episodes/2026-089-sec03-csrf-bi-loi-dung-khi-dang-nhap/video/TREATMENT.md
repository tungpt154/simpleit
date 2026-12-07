# TREATMENT — SEC-03 "CSRF: bị lợi dụng khi đang đăng nhập" (Lemo-Opuscar · spy-titles · 1080×1920 · 24 fps)

Viết TRƯỚC khi mở `DEMO.md` và mã cảnh của demo (chỉ đã đọc `STYLE.md`, `DIRECTOR.md`, và đầu `paper.js`/`glyph.js` để biết API engine). Lời đọc: Hải Đăng (VieNeu), `vo.json` 82,06 s kể cả outro; phim = 82,06 + 0,94 đuôi = **83,0 s**.

## Kiểm style
`grep -rl "spy-titles" episodes/*/{brief,storyboard,video/TREATMENT}.md` chỉ ra duy nhất tập 089 (đã chạy 2026-12-07). Giữ `spy-titles`.

## Ba cấu trúc ứng viên
1. **Rượt đuổi** (chuẩn của thể loại): "request giả" đuổi theo "cookie" qua các bối cảnh, kết bằng việc cookie được bảo vệ. Hình thì hợp, nhưng là đúng cliché của style (và của demo), kéo theo gián điệp/rượt đuổi mà chủ đề phòng thủ không cần; khó chứa 3 thẻ code và 3 bảng kết quả. Loại.
2. **Hai điệp viên, một khung** (chia chéo): bên trái "request thật", bên phải "request giả", hai nửa chỉ gặp nhau ở server. Hợp nhịp 2 và nhịp 4, nhưng nhịp 3, 5, 6 (code, thang kiểm Origin, thẻ SameSite) không có chỗ; đường chéo cắt ngang khối chữ ≥ 30 px làm hỏng khả năng đọc ở khung dọc. Loại.
3. **Chữ là bối cảnh: tám địa điểm = tám dòng của một trang credits** (chọn). Mỗi nhịp lời đọc là một "địa điểm" (một nền màu, một dòng chữ-làm-kiến-trúc); cắt cứng theo stab kèn đồng đúng điểm bắt đầu nhịp VO; nội dung kỹ thuật (code, kết quả, thang kiểm) nằm trong địa điểm đó như vật dụng bằng giấy. Cuối phim kéo máy ra: hoá ra tám địa điểm là tám dải của cùng một trang credits, tiêu đề **CSRF** nằm giữa trang. Mô típ gốc của style ("credits là kiến trúc", "đối tượng truy đuổi là tiêu đề") được dùng ngược: tiêu đề **vỡ ra từ cảnh 1** (khối "trang khác" vỡ thành các dải giấy rồi ráp lại thành `CSRF`) thay vì ráp ở cuối.

**Chọn #3.** Hợp bài vì tập có nhiều chữ/thẻ/bảng; nền đổi màu mỗi nhịp giúp người xem biết "đang sang ý mới" mà không cần chip mã tập; khung đủ thông tin ngay frame 0 (rule 1 người dùng).

## Logline và cung
Một trình duyệt đang đăng nhập có thể bị lừa gửi request thay người dùng, vì server chỉ nhìn cookie; thêm CSRF token (và các lớp bổ sung) thì request giả bị từ chối.
- Setup (0–9,3 s): sơ đồ đủ thông tin, "trang khác" vỡ thành tiêu đề `CSRF`.
- Cơ chế (9,6–20 s): trình duyệt tự gửi cookie; server không phân biệt thật/giả.
- Bước ngoặt (20,3–41,1 s): mô phỏng cookie-only nhận cả request giả (số dư 100 → 40, nền đỏ); thêm CSRF token → `403`.
- Lớp bổ sung (41,4–66,1 s): Origin/Referer, SameSite/GET, XSS.
- Kết (66,4–83 s): đừng coi cookie là bằng chứng duy nhất; kéo máy ra thấy trang credits.

## Benchmark (của riêng tập này)
- **Saul Bass, *North by Northwest* (1959)**: chữ trượt dọc các đường lưới, chữ **là** cấu trúc. Học: mọi khối chữ đáp theo lưới và dừng đột ngột theo nhịp; một đường chéo duy nhất. Không lấy: lưới toà nhà kính, kiểu chữ, màu.
- **Pablo Ferro / Saul Bass, các tiêu đề chữ động thập niên 60 (*Dr. Strangelove*, *Anatomy of a Murder*)**: chữ đọc nhanh nhưng đủ lâu nhờ ít chữ trên mỗi khung. Học: một khung = một ý, chữ đặc, nền phẳng. Không lấy: bàn tay, nhân vật, kiểu chữ viết tay.

## Bảng mực (vai trò quan trọng hơn mã màu; khác bảng của demo ở 2/4 mực)
Đen mực `#14161c` · giấy hồng nhạt `#f3d6cc` · **hot** đỏ `#d23a22` (chỉ cho "giả / 403 / cảnh báo") · **secondary** vàng chanh `#f0d23a` (chỉ cho cookie, huy hiệu, vạch nhấn trên nền đen). Biến thể sẫm chỉ để tạo chiều sâu: `paperD #e0b9ab`, `inkL #2b303b`, `hotD #9e2a17`. Nền: S1 giấy, S2 đen, S3 đỏ, S4 giấy, S5 vàng chanh, S6 đen, S7 đỏ, S8 giấy, outro đen. Dấu đúng/sai luôn có hình (✓ ✗ cắt giấy), không dựa vào màu.

## Font (OFL; ghi CREDITS và `assets/LICENSES.md`)
Kiểm bằng fontTools (2026-12-07): **League Gothic có đủ glyph tiếng Việt** (chỉ thiếu `→` và `≠`, hai ký hiệu này vẽ bằng hình cắt giấy); League Spartan có đủ (thiếu `→`, không dùng trong phụ đề); JetBrains Mono có `→`. Tiêu đề, khối chữ ≥ 56 px: League Gothic cắt lại từng chữ (opentype.js). Nhãn nhỏ 30–44 px và phụ đề: League Spartan (Gothic quá hẹp ở cỡ nhỏ trên điện thoại). Code 34 px: JetBrains Mono, `letterSpacing` ≠ 0 (tắt ligature).

## Danh sách cảnh (mốc là mốc nhịp `vo.json`; mốc từ trong nhịp lấy từ `timeline.json`)
| # | Giây | Khung / máy | Vì sao |
|---|---|---|---|
| 1 | 0–9,58 | Toàn cảnh dọc: khối "trang khác" trên, trình duyệt (silhouette) đứng giữa, mũi tên đứt nét mang tờ "request chuyển tiền" xuống khối ngân hàng. Máy **khoá**; khối vỡ → `CSRF` | Đủ thông tin từ 0 s; vỡ-ráp là "chuyển động bản địa" của style, đặt ở cuối nhịp 1 đúng lúc VO nói "CSRF" |
| 2 | 9,58–20,28 | Sơ đồ dọc đối xứng: trình duyệt / hai mũi tên song song cùng mang cookie / server. **Đẩy chậm** ×1,00 → 1,05 (từng khung) | Hai request giống hệt nhau; đẩy vào dấu `?` |
| 3 | 20,28–28,58 | Nền đỏ: thẻ code, terminal, thẻ ghi chú. **Đẩy mạnh** ×1,12 vào `40` đúng nhịp (rồi giữ) | Điểm đau của tập: `forged: 200` |
| 4 | 28,58–41,44 | Nền giấy: tiêu đề, thẻ code 10 dòng (5 dòng token sáng), terminal. **Lia dọc** (pan xuống ~60 px) từ code sang kết quả | Theo dõi mắt: từ code xuống ba dòng `403/403/200` |
| 5 | 41,44–54,3 | Nền vàng chanh: thang 3 hàng, thẻ code 3 dòng rồi thay bằng terminal 2 dòng | Một câu hỏi cho mỗi hàng |
| 6 | 54,3–66,44 | Nền đen: ba thẻ xếp cột, **máy khoá** (khung tĩnh = hơi thở), nhạc thưa | Chỗ nghỉ của phim |
| 7 | 66,44–72,26 | Nền đỏ: tam giác ⚠ cắt giấy, hai thẻ chữ. **Rung 2 khung** khi tam giác đáp | Cảnh báo ngắn |
| 8 | 72,26–79,26 | Nền giấy: hai huy hiệu (cookie, token) đối xứng, thẻ chốt, thẻ "Theo mình". **Kéo lùi chậm** ×1,06 → 1,00 | Kết ý |
| 9 | 79,26–83,0 | Nền đen: **kéo ra** ×1,55 → 1,00 trong 0,9 s; hiện tám dải credits quanh tiêu đề `CSRF` + nhãn TTS | Cú máy đáng nhớ |

Máy: khoá (1, 6) · đẩy chậm (2) · đẩy mạnh có điểm dừng (3) · lia dọc (4) · rung (7) · kéo lùi (8) · kéo ra (9) = **≥ 6 kiểu**; chuyển cảnh = cắt cứng theo stab (không dissolve); chữ không chịu máy ngang (trục máy luôn x=540), nên căn giữa không đổi.

## Nhịp (beat sheet) và cue map
Không có lưới nhạc chung: mốc cắt do lời đọc (không đổi được), nên **mỗi cảnh có lưới riêng** bắt đầu bằng stab tại đúng giây đầu nhịp (đặt sớm 8 ms), 120 BPM (0,5 s/nhịp) trong cảnh. Giữa cảnh: bass đi bộ + bongo/shaker; chữ/thẻ đáp theo mốc **từ** (Whisper), kèm slap giấy. Mốc: `CSRF` ráp xong ở từ "CSRF" của nhịp 1; thẻ đáp theo từ "cookie", "request thật/giả"; `40` đáp theo từ "bốn mươi"; `403` theo "bị từ chối"; hàng thang theo "Origin", "Referer"; thẻ ✓ ✗ Lax theo "SameSite", "GET", "Lax". Cú đẩy S3 ×1,12 đúng 0,1 s trước chữ `40`.
Nhạc cá tính: trumpet/trombone staccato xếp quãng tám + crash (stab), bass đi bộ (upright), bongo/conga + shaker, vibraphone cho S6, harpsichord hai nốt ở S5, organ ngắn ở S7. Thang âm thứ, dùng giai điệu gốc (không dùng motif bò chromatic nổi tiếng).

## Bảng âm thanh
| Cảnh | Nền | Foley | Nhạc |
|---|---|---|---|
| 1 | tape hiss rất nhỏ; 0,3 s đầu im | giấy "shh" khi tờ request trượt; slap khi `CSRF` ráp; vỡ = nhiều mảnh giấy | bass vào sau 0,3 s; stab + crash khi `CSRF` đáp |
| 2 | như 1 | slap mỗi thẻ; click kim loại khi cookie "gắn" | bass + bongo |
| 3 | + gõ phím (máy chữ) khi code hiện | slap mỗi dòng kết quả; nốt thấp khi `40` | stab dày hơn, bass nặng |
| 4 | | tem "thụp" khi `403`, slap mềm khi `200` | bass + shaker, trumpet lên |
| 5 | | slap từng hàng; tiếng bút | harpsichord; nhạc im nhẹ ở câu "thiếu header không chứng minh…" |
| 6 | | slap từng thẻ | **vibraphone thưa**, không bongo (khoảng im của nhạc) |
| 7 | | rung giấy + nốt cảnh báo ngắn | organ stab |
| 8 | | slap thẻ; click "button" | chord lớn + một nốt button ≈ 78,2 s |
| 9 | | giấy kéo (pull-out) | stab cuối, fade; **hai lặng thật** (nhạc + foley = 0): ngay trước stab nhịp 3 (20,28 − 0,3) và ngay trước thẻ chốt nhịp 8 (72,0–72,26), sau đó âm đầu tiên là stab/slap quan trọng nhất của đoạn |

## Chữ và phụ đề
Phụ đề: dải giấy hẹp **căn giữa x=540** (lệch demo, ghi ở storyboard "Chỗ lệch"), mép cắt xiên, nghiêng ≤ 0,6°, trượt từ trái 0,18 s, giữ ≥ 1,8 s; dải sáng trên nền tối, dải tối trên nền sáng; ≤ 2 dòng × 30 ký tự; League Spartan 600, 40–44 px. Credits sống trong cảnh, không trong dải phụ đề.

## So sánh với demo (DIRECTOR §11), làm SAU khi đọc DEMO.md
Demo (*The Velvet Cipher*): rượt đuổi chìa khoá; mở bằng lỗ khoá trên nền đen; máy lia ngang theo cuộc rượt; ráp tiêu đề bằng lưới chéo ở cao trào; kết đẩy vào ổ khoá rồi cắt về tiêu đề; bảng mực đen/kem/đỏ/mù tạt; hai nhân vật (điệp viên, người chuyển phát); stop-time.

| Mục | Demo | Tập này | Khác? |
|---|---|---|---|
| 1. Cấu trúc | rượt đuổi một đối tượng | explainer 8 địa điểm = 8 dải credits | khác |
| 2. Mở đầu | lỗ khoá một hình trên nền đen | sơ đồ đủ thông tin, nền giấy | khác |
| 3. Cú đặc trưng | lưới chéo ráp tiêu đề ở cao trào | khối vỡ thành `CSRF` ở cuối nhịp 1; kéo ra thấy trang credits ở cuối | khác |
| 4. Máy | lia ngang theo cuộc rượt, match cut hình tròn | khoá / đẩy / lia dọc / rung / kéo ra, cắt cứng theo stab | khác |
| 5. Nhạc, kết | big band 132 BPM, stop-time, đẩy vào ổ khoá, bongo cuối | lưới 120 BPM riêng mỗi cảnh, vibraphone thưa, không stop-time, kết kéo ra | khác |
| 6. Mực / nhân vật | đen-kem-đỏ-mù tạt; điệp viên + kẻ trộm | đen-hồng nhạt-đỏ-vàng chanh; một silhouette "trình duyệt" không mũ, không áo khoác | khác 2/4 mực; khác hẳn nhân vật |
Kết luận: **khác 6/6** (mục 6 chỉ khác một phần về mực). Cùng nhau với demo: đen và đỏ, chữ League Gothic, giấy cắt, stab kèn đồng = cắt.
