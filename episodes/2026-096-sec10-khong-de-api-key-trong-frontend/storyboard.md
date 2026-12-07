# Storyboard — SEC-10 Vì sao không nên để API Key trong frontend? (instruction-manual, 1080×1920, 30 fps)

- **Công cụ chính:** lemo-opuscar, style `instruction-manual` (Instruction Manual Art) — lý do và các chỗ lệch khỏi STYLE.md: mục "Chọn style" bên dưới.
- **Block/component tái sử dụng:** không dùng Remotion/Hyperframes. Engine chép từ `~/lemo-opuscar/styles/instruction-manual/demo/` (`iso.js`: `makeView`, `box`, `planeArrow`, `dashed`, `cross`, `tick`, `roundRect`, `clickMark`; `page.js`: vòng kính lúp; `rig.js`/`poses.js`: người không mặt, chỉ cần ở B5), khổ 1080×1920. Không chép `crib.js`/`film.js` của demo: vật là máy chủ, laptop, tệp, chìa khoá (key) — một hàm vẽ có bảng trạng thái (mục "Bảng trạng thái vật"). Cấu trúc tập theo `series/tech-shorts/production-lemo.md` (`align.py` → `prepare.py` → `TREATMENT.md` → `film.js` → `mix.py` → `build.sh`).
- **Nhạc / SFX:** ban nhạc nhỏ đếm bước (marimba, glockenspiel, pizzicato, piano nỉ) + foley giấy/đồ lắp ráp (xem mục Âm thanh). Do `video/mix.py` tự tổng hợp hoặc dùng sample CC0 của thư viện Lemo; ghi `assets/LICENSES.md`.
- **Giọng đọc:** VieNeu v3 Turbo, Hải Đăng; mốc theo `assets/audio/vo.vi/vo.json` (VO hết 58,66 s, outro 59,26–62,06 s, tổng 62,06 s). DUR dự kiến **63,5 s** (đuôi 1,4 s cho nốt chuông cuối), thấp hơn nhiều so với trần 88 s; không kéo dài thêm vì không cần. Có nhãn "Giọng đọc tạo bằng TTS (AI)" ở cảnh cuối.
- **Tái sử dụng đa ngôn ngữ:** mọi chữ là biến (`strings.vi.json`; key ghi ở bảng chữ); không bake chữ vào hình vẽ, không viết chữ lên mặt đẳng cự (isometric) của vật. Dòng code lấy từ mảng `ON_SCREEN_*` trong `research/code/demo.py`, kết quả `[...]` từ `output.txt`; không gõ tay. Hiện chỉ làm bản vi.

## Chọn style (ghi lý do)

**Chọn `instruction-manual`** (đúng ứng viên của brief), có điều kiện: hợp ở khung hình và ngữ pháp ký hiệu, **không hợp ở luật "chữ trên giấy chỉ là số và số đếm"**. Phải lệch luật đó và ghi rõ.

Hợp:
- **Một vật xuyên suốt = chìa khoá (key).** Luật "vàng = thứ mới ở bước này / thứ người đọc tác động" cho đúng một vật màu vàng chạy hết phim: key nằm trong tệp (B1), bay vào hộp build có ✗ (B3), lắp vào máy chủ rồi chuyển trắng (B4), key mới màu vàng thay key cũ bị gạch (B7), và là mảnh vàng cuối cùng trên giấy trống (kết). Không phần tử nào khác dùng vàng (trừ vạch đánh dấu phụ đề, STYLE cho phép).
- **Hộp đúng/sai (do/don't box)** là ký hiệu có sẵn cho B3, B6 (key công khai quyền hẹp ✓ cạnh key bí mật ✗) và "Bản cũ ✗ / thu hồi + key mới ✓" ở B7. ✗/✓ vẽ bằng nét, đi kèm chữ, không dựa vào màu (đỏ/xanh chỉ dùng cho ✗/✓ theo STYLE).
- **Vòng kính lúp (magnifier circle)** giải bài toán "code phải đọc được mà vật nằm trên mặt đẳng cự": vật vẽ nhỏ, vòng nhỏ trên chỗ cần xem, đường dẫn, rồi vòng lớn vẽ lại ở 3–4× chứa code **phẳng** (B1, B2b, B4a). Chữ không bao giờ nằm trên mặt vật.
- **Mũi tên trước, vật theo sau** (arrow-driven assembly) hợp "tệp được tải về", "key lắp vào máy chủ", "request đi qua cổng".
- Kết bằng **một mảnh vàng cuối** (STYLE §11 Endings), khác kết "toàn trang" của demo.

Lệch có chủ ý khỏi STYLE.md (producer phải chịu, ghi vào TREATMENT):
1. **Chữ trên giấy.** STYLE: chỉ số bước và số đếm; còn lại do hình vẽ và lời nói. Tập này bắt buộc có chữ vì luật dự án: nhãn "Ví dụ giả định · key giả", nhãn "suy luận", "Theo mình", dòng nguồn (OWASP, MDN, GitHub Docs), nhãn ASSUMPTION, code và output thật. Cách giữ chất giấy in: chữ mực Inter trên tấm nhãn phẳng trắng/giấy, viền mực như ô "ghi chú" của sách hướng dẫn; ≤ 4 nhóm chữ cùng lúc; phần còn lại vẫn là hình và ký hiệu. Dòng "suy luận" dùng khung **nét đứt** + chữ, ý kiến dùng khung nét đứt + "Theo mình" (không chỉ dựa vào màu).
2. **Phụ đề.** STYLE: góc dưới trái, hai thứ tiếng. Tập này: **căn giữa x=540**, một thứ tiếng (vi), ≤ 2 dòng × 30 ký tự, nền giấy mềm cùng màu trang, đáy ≤ y=1440; vạch vàng 8 px đánh dấu cụm đang đọc đặt ở mép trái của nền (xem "Chỗ lệch có chủ ý").
3. **Số bước** 1–7 in ở góc trên trái mỗi bước (đúng STYLE, không phải mã tập; hook là "bìa", không có số). Cỡ 96 px thay vì 150 px vì khung nội dung chỉ rộng 720.
4. **fps 30** theo STYLE §5 (docs/04 ghi Lemo thư viện 24 fps; style này yêu cầu 30 để vật lướt mượt; cả hai đều trong khung nền tảng cho phép, producer ghi vào TREATMENT).
5. **Font code** JetBrains Mono (OFL, tắt ligature, `letterSpacing` ≠ 0) cho code; Inter cho nhãn và số bước. Code ASCII.

**Khác các style trước:** đẳng cự nét mực trên giấy trắng ngà, tô phẳng, không gradient, không bóng đổ, không có chất liệu 3D nào. Khác SEC-02 (`halftone-dossier`), SEC-03 (`spy-titles`), SEC-04 (`briefing-board`), SEC-05 (`visual-investigation`), SEC-06 (`glass-product`), SEC-01 (`ascii-crt`), ALG-01 (`dark-keynote`) và `living-screencast`/`game-show`. **Cần xác nhận:** (a) SEC-07..09 chưa có storyboard (không có `storyboard.md` trong thư mục các tập 093–095 lúc viết), nên chưa đối chiếu được; (b) tôi không liệt kê được thư mục `styles/` hay `grep` toàn bộ tập 061–091 (không có shell ở phiên này). Người dựng chạy `grep -ril instruction-manual episodes/*/brief.md episodes/*/video/TREATMENT.md episodes/*/storyboard.md` trước khi viết TREATMENT; nếu trùng thì đổi style và ghi lý do.

**Điều kiện đổi style:** nếu khi dựng thử B2 hoặc B5 mà tấm nhãn chữ che quá nửa vật (vật < 30% diện tích khung) hoặc trang trông như slide, thu bớt nhóm chữ (xem cột Δ) trước; nếu vẫn không đạt thì chọn style chưa dùng trong chuỗi và ghi lý do vào TREATMENT.

## Mốc nhịp thật (vo.json) và cửa sổ hình

| Nhịp | VO bắt đầu–kết thúc (s) | Dài (s) | Cửa sổ hình (s) | Ghi chú |
|---|---|---|---|---|
| 1 hook | 0,00–7,20 | 7,2 | 0,00–7,20 | mọi chữ có mặt từ frame 0 |
| 2 | 7,50–11,82 | 4,3 | 7,20–13,35 | **mượn 1,5 s sang nhịp 3** vì chữ nhịp 2 là chữ không còn VO (DevTools, regex); nhịp 3 vào bước ở 13,7 |
| 3 | 12,12–21,48 | 9,4 | 13,7–21,60 | chữ trích dẫn vào chậm ≈ 0,5–1,6 s so với lời, chấp nhận |
| 4 | 21,78–28,98 | 7,2 | 21,78–29,00 | |
| 5 | 29,28–36,16 | 6,9 | 29,28–36,20 | |
| 6 | 36,46–43,58 | 7,1 | 36,46–43,60 | |
| 7 | 43,88–50,44 | 6,6 | 43,88–50,85 | 7b giữ đến 50,85 để đủ 1,8 s đọc |
| 8 | 50,74–58,66 | 7,9 | 50,85–58,80 | |
| outro | 59,26–62,06 | 2,8 | 58,80–63,50 | mảnh vàng cuối, nhãn TTS, đuôi nhạc 1,4 s |

Các mốc con trong cột Thời gian bên dưới là **ước lượng theo tỉ lệ ký tự** trên `vo.json` (± 0,3 s); chốt lại bằng `align.py` → `words.json` rồi bảng `A` của `prepare.py`. Mọi mảnh chữ phải đọc được ≥ 1,5 s (kiểm tự động trong `prepare.py`).

## Chữ trên màn hình (liệt kê MỌI chữ/số hiện trên hình; fact-checker kiểm bảng này)

Cột **Δ** = `script` (chữ nằm sẵn ở cột On-screen/Visual của `script.vi.md` v1.1, đã qua fact-check), `tách` (cắt/tách từ chuỗi script, nghĩa không đổi) hoặc **MỚI** (do storyboard thêm; cần delta fact-check). Key luôn là key GIẢ `demo-key-7f3a9c21`. Mọi dòng code ≤ 27 ký tự (lấy từ `demo.py`, đã assert).

| Cảnh (giây theo vo.json) | Key | Chữ / số hiện trên hình | Nhãn | Nguồn | Δ |
|---|---|---|---|---|---|
| Mọi cảnh 0–62,06 | `sub` | phụ đề = đúng văn bản VO từng nhịp (VO không có số; chữ Latin giữ nguyên: API key, JavaScript, OWASP, ASVS, server, build, file) và câu outro | theo VO đã duyệt | `vo.json` | script |
| B2–B8 | `step_no` | `1` … `7` (số bước in góc trên trái; không phải mã tập) | ký hiệu | — | **MỚI** (chỉ số thứ tự) |
| B1 (0–7,2) | `stamp_fake` | `Ví dụ giả định · key giả` | ASSUMPTION (ví dụ giả định) | S15 | script |
| B1 | `cap_user_read` | `Người dùng của trang có thể đọc file này` | FACT (suy luận từ S6, S7) | S6, S7 | script |
| B1 | `file_name` | `app.js` | ví dụ giả định | — | script (cột Visual: "thẻ file `app.js` (giả)") |
| B1 | `code_bad` | `const API_KEY =` / `  "demo-key-7f3a9c21";` / `fetch(url, {headers: {` / `  Authorization:` / `    "Bearer " + API_KEY` / `}});` | FACT (S15, chuỗi JS giả trong demo) | S15 | script |
| B1 | `lbl_js_bad` | `JavaScript minh hoạ (rút gọn)` | nhãn code (m5) | S15 | script |
| B2a (7,2–11,2) | `lbl_srv` · `lbl_pc` | `Server` · `Máy người dùng` (đầu mũi tên tải file) | FACT (mô tả cơ chế) | S6 | script (cột Visual: mũi tên "server" sang "máy người dùng"); **MỚI** ở dạng nhãn |
| B2a | `lbl_dl` | `Trình duyệt tải file JavaScript về máy` | FACT | S6 | script |
| B2a (9,3–11,2) | `lbl_net` · `src_mdn` | `Network trong DevTools: xem request/response` · `Nguồn: MDN` | FACT | S7, S8 | script (VO đã cắt, chỉ còn chữ) |
| B2b (11,5–13,35) | `code_regex` | `import re` / `re.findall(` / `  r"demo-key-[0-9a-f]{8}",` / `  bundle)` | FACT (S15) | S15 | script |
| B2b | `res_regex` | `['demo-key-7f3a9c21']` | FACT (output thật) | S15 | script |
| B2b | `chip_fake_prefix` | `chỉ tìm tiền tố giả của bài này` | giới hạn phạm vi demo | S15 | script (chip trong cột Visual; fact-check yêu cầu delta) |
| B3 (13,7–21,6) | `cite_title` | `OWASP ASVS 5.0.0, mục 13.3.1` | FACT | S2 | script |
| B3 | `cite_body` | `Secret (gồm API key) không nằm trong mã nguồn hoặc build artifact` | FACT | S2 | script |
| B3 | `inf_note` | `File JavaScript gửi đi = build artifact: suy luận` (khung nét đứt) | ASSUMPTION | S2 | script |
| B3 | `ref_cwe` | `Tham khảo: MITRE CWE-798` | FACT (chỉ tham khảo) | S3 | script |
| B4a (21,78–25,9) | `lbl_key_server` | `Key chỉ ở server` | ASSUMPTION (cách làm suy ra từ S2, S3) | S2, S3 | script |
| B4a | `code_good` | `key = os.environ[` / `  "DEMO_API_KEY"]` / `up = call(key, question)` / `return up["answer"]` | FACT (S15; `call` là rút gọn) | S15 | script |
| B4a | `cap_env` | `Ví dụ: biến môi trường, kho quản lý secret` | FACT (hedge "ví dụ") | S1, S2, S12 | script |
| B4b (25,9–29,0) | `chain_pc` · `chain_srv` · `chain_svc` | `Trình duyệt` · `Server của mình` · `Dịch vụ ngoài` (ba nhãn dưới ba khối, nối bằng hai mũi tên) | ASSUMPTION (kiến trúc suy ra) | S2, S3 | tách (từ "Trình duyệt → server của mình → dịch vụ ngoài") |
| B4b | `lbl_new_file` | `File mới: không còn key` | FACT (demo) | S15 | script |
| B4b | `res_good` | `[GOOD] key trong bundle: []` (27 ký tự) | FACT (output thật) | S15 | script |
| B5 (29,28–36,2) | `need_server` | `Server cũng cần: kiểm tra quyền + giới hạn số lần gọi` | FACT | S9, S10, S11 | script |
| B5b | `res_codes` | `[200, 200, 200, 429]` (hiện dần từng số) | FACT (output thật, ví dụ giả định) | S15 | script |
| B5b | `lbl_denied` | `bị từ chối` (dưới `429`) | FACT (mô tả mã 429 của demo) | S15 | script (cột Visual) |
| B5b | `lbl_limit` | `Giới hạn 3 lần/client (ví dụ giả định)` | ASSUMPTION (ví dụ) | S15 | script |
| B5 | `src_owasp5` | `Nguồn: OWASP` | FACT | S9, S10, S11 | script |
| B6 (36,46–43,6) | `card_public` | `Một số dịch vụ: key công khai, quyền hẹp` | FACT (hedge "một số") | S12, S13 | script |
| B6 | `card_secret` | `Key bí mật (secret): không được công khai` | FACT | S12, S2, S3 | script (m3: thay "quyền rộng") |
| B6 | `read_docs` | `Đọc tài liệu của dịch vụ` | lời khuyên | S12, S13 | script |
| B6 | `limit_neq` | `Giới hạn ≠ bảo vệ tuyệt đối` | FACT (sắc thái) | S13, S3 | script |
| B7a (43,88–48,5) | `rm_not_enough` | `Xoá khỏi mã chưa chắc đủ` | FACT (hedge "chưa chắc") | S14 | script |
| B7a | `old_copy` | `Bản cũ có thể đã bị tải (suy luận)` (khung nét đứt) | ASSUMPTION | S14 (gián tiếp) | script (m4) |
| B7a | `commit_note` | `Commit còn truy cập được: GitHub Docs` (ghi chú nhỏ, tách khỏi `old_copy`) | FACT | S14 | script (m4) |
| B7b (48,6–50,85) | `revoke` | `Thu hồi key cũ → tạo key mới` | FACT | S1, S14 | script |
| B7b | `src_revoke` | `Thu hồi: OWASP` | FACT | S1 | script (m4) |
| B8a (50,85–54,5) | `sum_secret` · `sum_not_file` | `Key bí mật → server` · `Không nằm trong file gửi cho người dùng` | FACT (tóm tắt) | S2, S3 | script |
| B8 (50,85–58,8) | `stamp_fake8` | `Ví dụ giả định, key giả` | ASSUMPTION | S15 | script |
| B8b (54,5–58,8) | `opinion` | `Theo mình: key này có được phép công khai không?` (khung nét đứt) | **OPINION** | — | script |
| Outro (59,26–63,5) | `tts_label` | `Giọng đọc tạo bằng TTS (AI)` | nhãn bắt buộc của series | `style.md` | series |

**Chữ MỚI cần delta fact-check:** `step_no` (1–7, chỉ thứ tự); `lbl_srv`/`lbl_pc` (hai nhãn đầu mũi tên, nội dung mô tả cơ chế tải file, đã có ở S6); `chain_*` (tách ba nhãn từ một chuỗi script). Không có số liệu mới. **Đã bỏ khỏi hình so với cột Visual của script:** dòng chú thích nhỏ ở nhịp 5 "request từ trình duyệt tới server vẫn xem được" (tránh quá tải nhịp 5; nội dung này chỉ còn là suy luận trong VO "người lạ vẫn có thể gọi server", đã gắn ASSUMPTION ở script). Không đưa tên nhà cung cấp, logo, URL thật, key thật. Không có chữ ngoài bảng trên.

Chữ có ký tự đặc biệt cần kiểm glyph trong Inter: `→` `≠` `·` `×` (không dùng `✓ ✗`: vẽ bằng nét).

## Bảng trạng thái vật (một hàm vẽ, một bảng; số vật phải khớp qua các bước)

| Bước | Thêm/đổi | Key | Tệp `app.js` | Máy chủ | Laptop |
|---|---|---|---|---|---|
| B1 | tệp có key | vàng, nằm trong khe trên tệp | có key | — | — |
| B2 | tệp đi tới máy | vàng (còn trong tệp) | tới laptop | gửi đi | nhận |
| B3 | hộp build | vàng, bay vào hộp, ✗ | trong hộp | — | — |
| B4 | máy chủ giữ key | vàng → trắng khi lắp xong vào máy chủ | mới: **không key** | có key | gọi máy chủ |
| B5 | cổng + bộ đếm | trắng (trong máy chủ) | — | cổng kiểm quyền + bộ đếm 3 | người lạ gửi 4 lần |
| B6 | hai loại key | key công khai: vàng rồi trắng (đặt trong hàng rào); key bí mật: trắng, ✗ | — | — | — |
| B7 | bản cũ, key mới | key cũ: xám, ✗; key mới: vàng | mới sạch; bản cũ ở laptop | nhận key mới | giữ bản cũ |
| Kết | mảnh vàng cuối | một key vàng trên giấy trống | — | — | — |

Quy tắc: vàng chỉ có ở đúng một key tại một thời điểm; key trắng = đã lắp xong. Không tên hãng, không logo; máy chủ, laptop, tệp, hộp là vật hư cấu đơn giản.

## Bố cục chung (1080×1920, trục x=540)

- Khung nội dung **x=180–900, y=250–1470**; vùng hình + chữ **y=250–1310**; phụ đề là nền giấy mềm căn tâm x=540, rộng ≤ 720, ≤ 2 dòng × 30 ký tự, **y=1333–1440** (đáy ≤ 1440). Số bước ở góc trên trái (x=180–260, y=262–352): lệch có chủ ý (STYLE), mọi nhóm chữ khác căn quanh x=540 và không cắt vùng số bước.
- **Trang là tờ giấy dài.** Mỗi bước là một hàng trên tờ giấy (cách nhau 2000 px nên hàng sau không lộ chữ sớm); máy quay 2D chỉ **tilt** (nghiêng xuống hàng kế, số bước vào trước), **push** vào vòng kính lúp, không xoay, không phối cảnh. Tilt đặt trong khoảng lặng 0,3 s của lời đọc hoặc lúc không có chữ cần đọc.
- Cỡ chữ (px): số bước 96 (Inter 700); nhãn nội dung 32–40 (Inter 500); nhãn nhỏ ≥ 30; code 34 (JetBrains Mono, ~27 ký tự/dòng, rộng ≈ 20,4 px/ký tự); phụ đề 40 (Inter 500, mực `#1E1D1B` trên nền giấy `#F4F1EA`).
- Mỗi nhịp tối đa **một chuyển động chính** và **≤ 4 nhóm chữ cùng lúc** (hook đủ 4 nhóm ngay frame 0). Nhịp nặng được tách nhịp con; nhóm cũ ra trước khi nhóm mới vào.
- **Mở đầu hiện đủ thông tin:** frame 0 thấy trọn tấm nhãn "Ví dụ giả định · key giả", dòng "Người dùng của trang có thể đọc file này", tệp `app.js` có key, vòng kính lúp với đủ 6 dòng code (cả hai mép vòng). Không cận cảnh cắt chữ; chỉ cho đẩy máy ≤ 3% sau khi thông tin đã hiện.
- Vòng kính lúp: đường kính ≤ 650, nằm trọn khung; chữ/code bên trong cách mép vòng ≥ 16 px (đo bằng dây cung tại hàng chữ). Mọi chữ nằm trên **lớp phẳng** (không chạm mặt đẳng cự).

## Beats

Vị trí y là đề xuất để các phần tử không chồng nhau; tâm x=540 trừ chỗ ghi khác. Producer đo bằng tâm nét mực (`actualBoundingBox`), không bằng mắt.

| Beat | Thời gian | Visual | Chuyển động | Text overlay (key) | Vị trí | Âm thanh |
|---|---|---|---|---|---|---|
| **B1** hook | 0,00–7,20 (VO 0–7,20) | "Bìa" của sách hướng dẫn. Trên cùng tấm nhãn giả định; dưới là dòng giải thích; rồi tệp `app.js` (đẳng cự, một tấm dày) có **key vàng cắm trong khe**; vòng nhỏ trên chỗ key, đường chấm dẫn xuống vòng kính lúp lớn chứa code `code_bad`, **dòng key tô vàng**. Không người. | Frame 0 đã đủ chữ. 0,3–1,2 nét vẽ hiện đủ rồi màu vào (line-art-first). ≈3,0 ("API key") dòng key trong vòng chớp vàng một lần; ≈5,2 ("người dùng của trang có thể đọc được") vòng kính lúp lướt nhẹ 3% và gạch chân chấm dưới `cap_user_read`. Máy quay đứng, chỉ push ≤ 3%. | `stamp_fake`, `cap_user_read`, `file_name`, `code_bad`+`lbl_js_bad` (một nhóm), `sub` | `stamp_fake` y 270–330 (rộng ≈ 460); `cap_user_read` y 355–395 (30 px, ≈ 620); tệp+key y 410–610 (rộng ≤ 240); `file_name` y 615–650; vòng lớn tâm (540, 985) bán kính 325 (y 660–1310); code 6 dòng y 835–1100 (tâm ≈ 967); `lbl_js_bad` y 1150–1182 trong vòng; phụ đề 1333–1440 | một nốt marimba cao khi nét vẽ hiện; tick giấy khi vòng chớp; không nhạc dày |
| **B2a** (bước 1) | 7,20–11,20 | Server (tháp hộp) trên trái, laptop dưới phải, hai vật cân quanh 540. Mũi tên phẳng trong mặt đẳng cự từ server sang laptop; tệp `app.js` + key vàng trượt theo đường chấm và dừng ở laptop (có "click"). Trên laptop một vòng nhỏ (chờ cho B2b). | Mũi tên vẽ 7,5, tệp trượt 8,1–9,3, settle 9,5. Hiện `lbl_net` + `src_mdn` lúc 9,3 (chữ, không có chuyển động mới). | `step_no` (1), `lbl_srv`, `lbl_pc`, `lbl_dl` (7,6→11,2), `lbl_net` + `src_mdn` (9,3→11,2), `sub` | server x≈400, y 430–640; laptop x≈680, y 700–940; `lbl_srv` y 650–685; `lbl_pc` y 950–985; `lbl_dl` y 1030–1070 (một dòng); `lbl_net` 2 dòng y 1100–1180; `src_mdn` y 1200–1235 | tiếng giấy trượt; một nốt đi lên khi tệp tới, tick "click" khi dừng |
| **B2b** | 11,20–13,35 | Vòng nhỏ trên laptop **phóng thành vòng lớn** (push through the circle) chứa code regex. Dòng `re.findall(` tô, kết quả hiện một dòng tô vàng; chip dưới vòng. Các nhãn B2a ra trước khi vòng mở. | Vòng mở 11,2–11,5; code hiện cả khối 11,5; kết quả 11,7 (≥ 1,6 s đọc); chip 11,7. Tilt sang hàng 3 lúc 13,35–13,7. | `code_regex`, `res_regex`, `chip_fake_prefix`, `step_no` (1), `sub` | vòng tâm (540, 760) bán kính 300 (y 460–1060); code 4 dòng y 640–816; `res_regex` y 850–885; `chip_fake_prefix` y 1110–1145 (30 px, ≈ 480) | tick từng dòng code; một nốt glockenspiel khi kết quả hiện; ngắt nhạc ngắn khi tilt |
| **B3** (bước 2) | 13,70–21,60 | Một ô ghi chú in (khung mực): tiêu đề trích dẫn, thân trích, ô nét đứt "suy luận", dòng tham khảo. Phía dưới hình đẳng cự: **hộp build** (thùng mở) có tệp bên trong; key vàng bay vào hộp, **✗ nét đỏ** đóng lên đường bay (có chữ ở ô ghi chú, không dựa vào màu). Không người. | Tiêu đề 13,7; thân 14,4 (khớp "key bí mật"); key bay vào hộp 15,7–16,6 (khớp "mã nguồn hay file build"); ✗ đóng 16,7; `inf_note` 17,0 (khung nét đứt vẽ trước chữ); `ref_cwe` 19,6. **Ngắt nhạc cứng ngay trước ✗** (STYLE: lỗi làm nhạc dừng). | `step_no` (2), `cite_title`, `cite_body`, `inf_note`, `ref_cwe`, `sub` | `cite_title` y 400–455 (36 px); `cite_body` y 480–570 (2 dòng); `inf_note` khung nét đứt y 600–740 (2 dòng, 32 px); `ref_cwe` y 770–805; hộp build + key + ✗ y 850–1280, cụm tâm 540 | dừng nhạc 16,5 → "đóng dấu" ✗ (con dấu cao su khô) 16,7; nhạc quay lại rất nhỏ 17,3 |
| **B4a** (bước 3) | 21,78–25,90 | Máy chủ (hộp có khe key) ở giữa; mũi tên từ phải xuống (mũi tên trước); **key vàng bay vào khe và chuyển trắng** khi lắp xong. Trên máy chủ vòng nhỏ → vòng lớn bên dưới chứa code `code_good` (4 dòng) và `cap_env`. | Key bay 22,2–23,2, settle + trắng 23,4; vòng mở 23,8; code hiện 24,0 (giữ ≥ 1,7 s). | `step_no` (3), `lbl_key_server`, `code_good`, `cap_env`, `sub` | `lbl_key_server` y 400–440; máy chủ y 450–700 (nhỏ, tâm 540); vòng tâm (540, 1000) bán kính 270 (y 730–1270); code y 880–1056; `cap_env` 2 dòng y 1120–1200 trong vòng | một nốt chùm rơi khi key vào khe; tick "click" khi lắp xong |
| **B4b** | 25,90–29,00 | Vòng đóng lại; một hàng ba khối: Trình duyệt (laptop) → Server của mình → Dịch vụ ngoài, hai mũi tên phẳng. Dưới: tệp mới (tấm mỏng, **không có key**) và dòng output. | Mũi tên 1 vẽ 26,0, mũi tên 2 vẽ 27,3 (khớp "server mới gọi dịch vụ ngoài"); tệp mới + `lbl_new_file` + `res_good` vào 27,4, giữ ≥ 1,8 s. | `chain_pc`, `chain_srv`, `chain_svc`, `lbl_new_file`, `res_good`, `step_no` (3), `sub` | ba khối tâm x=270 / 540 / 810 (rộng ≤ 180) y 480–680; nhãn y 700–740; tệp mới y 770–830 (tâm 540); `lbl_new_file` y 840–875; `res_good` y 900–950 | nốt đi lên theo từng mũi tên; một nốt "đúng" khi `res_good` hiện (không vui quá) |
| **B5a** (bước 4) | 29,28–32,70 | Máy chủ có **cổng kiểm quyền** (thanh chắn + khe thẻ) và **bộ đếm** (mặt số 3). Không người. | Thanh chắn nâng/hạ một lần; kim bộ đếm xoay tới 3 lúc ≈32,0 ("giới hạn số lần gọi"). | `step_no` (4), `need_server`, `src_owasp5`, `sub` | `need_server` y 400–500 (2 dòng, 36 px); máy chủ + cổng + bộ đếm y 520–990, cụm tâm 540; `src_owasp5` y 1235–1270 | tiếng thanh chắn; tick kim đếm |
| **B5b** | 32,70–36,20 | Người không mặt (người lạ) đứng ở trái, tay bấm nút gửi bốn lần; bốn bao thư lướt tới cổng; ba lần cổng mở, lần thứ tư thanh chắn hạ, **✗ nét đỏ + `bị từ chối`**. Bên dưới `[200, 200, 200, 429]` hiện dần. Chỉ là mô phỏng demo, không ngụ ý cách tấn công. | Bấm lúc 32,9 / 33,4 / 33,9 / 34,4; số trả về hiện theo từng lần; 429 + ✗ lúc 34,5, giữ ≥ 1,7 s. `lbl_limit` vào 33,0. | `res_codes`, `lbl_denied`, `lbl_limit`, `need_server`, `src_owasp5`, `sub` | người lạ x≈260, cổng x≈760, y 560–990 (đối xứng quanh 540 theo bounding box); `res_codes` y 1020–1060 (mono 34 px, ≈ 410); `lbl_denied` y 1075–1110 dưới số `429`; `lbl_limit` y 1135–1170; `src_owasp5` y 1235–1270 | tick bấm; bốn nốt xuống dần; lần 4 dừng nhạc ngắn rồi con dấu ✗ |
| **B6a** (bước 5) | 36,46–39,90 | Hai ô cạnh nhau trong hộp đúng/sai: trái **key công khai** (key nhỏ vàng rồi trắng, nằm trong một **chuồng rào nhỏ** = phạm vi hẹp, ✓), phải **key bí mật** (key trắng trong thùng kín, **✗**). Hai ô cùng kích thước (không ngụ ý "quyền rộng"). | Ô trái vào 36,7, ô phải vào 38,5; hàng rào vẽ trước, key vào sau, rồi chuyển trắng. | `step_no` (5), `card_public`, `card_secret`, `sub` | ô trái x 180–510, ô phải x 570–900 (khoảng giữa đối xứng 540), y 400–780; key y 420–620; chữ mỗi ô y 640–780 (3 dòng, 32 px) | nốt đi lên khi ô trái; con dấu ✗ nhẹ khi ô phải |
| **B6b** | 39,90–41,40 | Giữ hai ô; ở giữa dưới hiện **cuốn tài liệu** (sổ nhỏ đẳng cự, mở) với một vòng kính lúp trên trang. | Cuốn sổ mở nhẹ 39,9. | `read_docs`, `card_public`, `card_secret`, `sub` | sổ tâm (540, 890) y 820–960; `read_docs` y 975–1015 | tiếng lật trang |
| **B6c** | 41,40–43,60 | Hàng rào quanh key công khai có **một đoạn hở** (nét mảnh), kèm chữ `≠`; không có mũi tên "đi xuyên" hàng rào và không viết "dễ vượt". | Đoạn hở hiện 41,6. | `limit_neq`, `card_public`, `card_secret`, `read_docs`, `sub` | `limit_neq` y 1070–1120 (36 px, ≈ 500) | một nốt thấp, không nhấn mạnh quá |
| **B7a** (bước 6) | 43,88–48,50 | Hai vật cân quanh 540. Trái: tệp **mới sạch** (key vàng bay lên rời tệp). Phải: laptop của người đã tải trước, bên trong **bản cũ vẫn có key** (viền nét đứt = suy luận). Đường chấm "tải về" từ tệp sang laptop (đã xảy ra trước). | Key lên khỏi tệp 44,5; `old_copy` + khung nét đứt vào 45,7; `commit_note` vào 46,8. | `step_no` (6), `rm_not_enough`, `old_copy`, `commit_note`, `sub` | `rm_not_enough` y 400–445; tệp trái x≈330, laptop phải x≈750, y 470–880; `old_copy` y 900–980 (2 dòng, 32 px); `commit_note` y 1090–1130 | tiếng giấy; một nốt lơ lửng khi hiện `old_copy` |
| **B7b** | 48,60–50,85 | Chữ B7a ra (0,2 s). Key cũ ở laptop bị **gạch ✗** (xám); **key mới vàng** trượt vào khe máy chủ (vật trái đổi thành máy chủ); dòng thu hồi. | Key mới trượt 48,9–49,7, settle 49,9; ✗ ở key cũ 49,2. | `revoke`, `src_revoke`, `step_no` (6), `sub` | `revoke` y 400–445 (36 px, ≈ 520); vật y 470–880; `src_revoke` y 1090–1130 | con dấu ✗ khô; nốt đi lên khi key mới vào |
| **B8a** (bước 7) | 50,85–54,50 | Hàng tóm tắt: máy chủ có key trắng (✓), tệp **sạch** chạy sang laptop. Dòng giả định ở đáy. | Tệp sạch chạy 51,5–52,6. | `step_no` (7), `sum_secret`, `sum_not_file`, `stamp_fake8`, `sub` | `sum_secret` y 400–460 (40 px, ≈ 360); `sum_not_file` y 480–530 (32 px, ≈ 650); máy chủ x≈300, tệp x≈540, laptop x≈780, y 580–860; `stamp_fake8` y 1240–1275 | nốt chuỗi đi lên |
| **B8b** | 54,50–58,80 | Hàng tóm tắt trượt lên (tilt). Ô **ý kiến** nét đứt chứa `opinion`; trên ô là **một key vàng** lơ lửng (mảnh vàng cuối). Dấu `?` vẽ bằng nét cạnh key. | Ô vào 54,7; key lơ lửng nhẹ (bob ≤ 8 px); chữ `Theo mình:` hiện trước 0,3 s. | `opinion`, `stamp_fake8`, `sub` | ô y 560–900 (rộng 560, 3 dòng 40 px); key tâm (540, 440); `stamp_fake8` y 1240–1275 | nhạc nhỏ dần còn một nốt kính |
| **B9** outro | 58,80–63,50 | Ô ý kiến trượt đi; **một key vàng** còn lại giữa tờ giấy trống. Không máy quay thêm. | Key đáp xuống tâm (540, 760) với một settle; đứng yên. Nốt chuông đơn ≈ 61,0; nhạc tắt trước 62,5. | `tts_label`, `sub` (câu outro, 2 dòng: `Follow kênh và ấn thích để` / `không bỏ lỡ video mới!`) | key y 640–880; `tts_label` y 1270–1300 (30 px); phụ đề 1333–1440 | gần như im lặng, rồi một nốt chuông; không nói thêm |

## Phụ đề

- Chữ = đúng `text` từng nhịp trong `vo.json`; VO giữ chữ Latin (API key, JavaScript, OWASP, ASVS, server, file, build, key); không có số trong VO. ≤ 2 dòng × 30 ký tự, căn tâm x=540, nền giấy mềm, vạch vàng 8 px đánh dấu cụm đang đọc, mỗi cụm ≥ 1,5 s. Chuẩn hoá NFC, `split(' ')` (không `split()`).
- GLUE (không ngắt giữa): `API key`, `Ví dụ giả định`, `key giả`, `JavaScript`, `OWASP ASVS`, `Theo mình`, `thu hồi`, `key mới`, `key cũ`.
- Kế hoạch cụm (ước lượng; `prepare.py` chốt theo `words.json`): nhịp 1 gồm 3 cụm (`Trang web này gọi dịch vụ` / `ngoài, và API key nằm ngay` · `trong file JavaScript. Ví dụ` / `giả định, key giả,` · `nhưng người dùng của trang` / `có thể đọc được.`); nhịp 2 gồm 2; nhịp 3 gồm 4 (cụm cuối `đây là suy luận của mình.` chỉ ≈ 1,5 s, là cụm sát nhất, kiểm lại sau align); nhịp 4 gồm 4; nhịp 5 gồm 3; nhịp 6 gồm 3; nhịp 7 gồm 3; nhịp 8 gồm 3; outro 1 cụm. Cụm nào < 1,5 s thì gộp với cụm kề trong giới hạn 2 dòng × 30 ký tự.
- Phụ đề không chồng `res_*`, `lbl_*` ở vùng y ≤ 1300; không có phụ đề trong khoảng lặng thật (nếu có).

## Sơ đồ kỹ thuật cần dựng

```mermaid
flowchart LR
  subgraph BAD["File gửi cho người dùng có key (ví dụ giả định)"]
    S1["Server"] -->|"tải app.js"| B1["Trình duyệt / máy người dùng"]
    B1 -.->|"đọc được: demo-key-7f3a9c21 (key giả)"| F1["app.js"]
  end
  subgraph GOOD["Key chỉ ở server"]
    B2["Trình duyệt"] -->|"gọi server của mình"| S2["Server của mình<br/>giữ key; kiểm quyền; giới hạn số lần gọi"]
    S2 -->|"gọi bằng key"| E2["Dịch vụ ngoài"]
    F2["app.js mới: không còn key"] -.-> B2
  end
  subgraph LEAK["Lỡ lộ"]
    OLD["Bản cũ ở máy đã tải (suy luận)"] -.-> REV["Thu hồi key cũ -> tạo key mới"]
  end
```

Wireframe B1 (frame 0), x=540 là trục, đơn vị px:

```text
y 270  [ Ví dụ giả định · key giả ]                 (tâm 540, x 309..771)
y 355   Người dùng của trang có thể đọc file này      (30px, x ≈ 230..850)
y 410            +--------+  tệp đẳng cự, key vàng cắm khe
                 |  app.js|  (rộng ≤ 240)
y 615             app.js                              (nhãn phẳng)
              .··· đường chấm từ vòng nhỏ ···.
y 660        ,-----------------------------------.
           /    const API_KEY =                      \   vòng kính lúp
          |      "demo-key-7f3a9c21";  <- tô vàng     |  tâm (540,985) r=325
          |    fetch(url, {headers: {                 |
          |      Authorization:                       |
          |        "Bearer " + API_KEY                |
           \   }});                                  /
y 1150      \   JavaScript minh hoạ (rút gọn)    /
y 1310       `-----------------------------------'
y 1333  [ phụ đề, 2 dòng x 30 ký tự ]                 (đáy 1440)
```

Wireframe B2a / B2b:

```text
B2a                                      B2b
y 262 [1]                                [1]
y 430      [server] x≈400                 ,------------------,
y 650       Server                       /  import re         \  tâm (540,760)
                 \  mũi tên + tệp        |  re.findall(        |  r=300
y 700             +--> [laptop] x≈680     |   r"demo-key-[0-9a-f]{8}",
y 950             Máy người dùng          |   bundle)           |
y 1030  Trình duyệt tải file JavaScript    |  ['demo-key-7f3a9c21']  <- vàng
        về máy                            \                    /
y 1100  Network trong DevTools: xem        `------------------'
        request/response                 y 1110 chỉ tìm tiền tố giả của bài này
y 1200  Nguồn: MDN
```

Wireframe B4b / B6a:

```text
B4b                                       B6a
y 262 [3]                                 [5]
y 480 [laptop]-->[server]-->[dịch vụ]     y 400 +---------------+ +---------------+
      x270       x540        x810               | key công khai | | key bí mật    |
y 700 Trình duyệt Server của  Dịch vụ ngoài     | (trong chuồng)| | (thùng kín) ✗ |
                  mình                    y 640 | Một số dịch vụ| | Key bí mật    |
y 770            [tệp mới, không key]           | : key công    | | (secret): không|
y 840        File mới: không còn key            | khai, quyền   | | được công khai |
y 900        [GOOD] key trong bundle: []  y 780 +---------------+ +---------------+
                                          y 820        [cuốn tài liệu]  (B6b)
                                          y 975     Đọc tài liệu của dịch vụ
                                          y 1070  Giới hạn ≠ bảo vệ tuyệt đối  (B6c)
```

Luồng thời gian của key vàng (để producer làm một đường duy nhất):

```text
B1 trong tệp -> B2 đi cùng tệp tới laptop -> B3 bay vào hộp build, ✗ -> B4 lắp vào máy chủ, trắng
-> B5 (trắng, trong máy chủ) -> B6 key công khai: vàng -> trắng trong chuồng
-> B7 key cũ xám ✗, key mới vàng vào khe -> B8b một key vàng lơ lửng -> kết: một key vàng trên giấy trống
```

## Âm thanh (cue map; mốc cuối chốt theo `words.json`)

- Palette theo STYLE §7: marimba, glockenspiel, pizzicato, piano nỉ; một nốt sáng mỗi khi một vật hạ xuống, đi lên theo hợp âm; foley giấy trượt, hộp đặt xuống, click lắp, con dấu cao su cho ✗/✓. Nhạc ≈ 14 dB dưới lời, duck −10 dB, foley −6 dB dưới lời; −14 LUFS, true peak ≤ −1 dBTP.
- **Nhạc dừng cứng** trước ✗ ở B3 (≈16,5 s) và trước 429 ở B5b (≈34,4 s); kết gần như im lặng rồi một nốt chuông (≈61,0 s).
- Không có khoảng lặng thêm bằng `--gap-before` (vo.json đã chốt, không tạo lại TTS).
- Mốc cắt/tilt: 7,2–7,5 · 13,35–13,7 · 21,6–21,78 · 29,0–29,28 · 36,2–36,46 · 43,6–43,88 · 50,5–50,85 · 58,8–59,26 (các khoảng lặng 0,3 s, không che lời). BPM do producer chọn để các mốc rơi trên ô nhịp ± 1 khung. Hit list dùng chung cho nhạc và `film.js`.
- Phát âm cần nghe (theo `pronunciation.tsv`/`tts-notes.md`): "A P I key", `OWASP` ("oh wasp", mọi biến thể ASR đều FAIL), `ASVS`, "key" ở nhịp 5, 7 (ASR Việt nghe thành "khi"/"ký"), `file`.

## Chỗ lệch có chủ ý (CLAUDE.md luật 10)

- **Số bước** ở góc trên trái (x=180–260): ký hiệu của style, cố ý lệch; các nhóm chữ khác không dùng nó làm tâm.
- **Vạch vàng 8 px** của phụ đề nằm ở mép trái của nền (nền và chữ vẫn căn tâm 540); đây là ngoại lệ màu vàng duy nhất ngoài key.
- **Code căn trái** trong vòng kính lúp (đúng ngữ pháp code); khối code căn tâm theo nét mực của dòng dài nhất và nằm trọn vòng có tâm x=540.
- B2a/B4b/B5b/B6/B7/B8a: hai hoặc ba vật bố trí đối xứng quanh 540 theo bounding box; riêng B2a server (x≈400) và laptop (x≈680) lệch nhau theo đường chéo đẳng cự nhưng tâm cụm = 540.
- Tilt và vòng kính lúp phóng to có thể đi ra ngoài khung an toàn trong ≤ 0,4 s; lúc đó không có chữ cần đọc.
- Không có cận cảnh nào làm chữ bị cắt.

## Việc cần fact-check lại (delta) và việc cần báo

1. Delta chữ MỚI ở mục "Chữ trên màn hình" (`step_no`, `lbl_srv`/`lbl_pc`, `chain_*`).
2. Không có vấn đề kỹ thuật của script cần quay lại fact-check ở bước này (script không bị sửa). Hai điểm ghi nhận: (a) hình B5b minh hoạ demo có giới hạn theo `client_id` do client tự gửi, chỉ là mô phỏng; không để hình ngụ ý cách nhận diện client đủ an toàn hoặc ngụ ý demo đã kiểm cả quyền lẫn giới hạn (demo chỉ có giới hạn, theo ghi chú của fact-check); (b) B6 không được dùng kích thước/vẻ "quyền rộng" cho key bí mật (m3).
3. Mọi key trên hình là `demo-key-7f3a9c21`; không hiện `demo-key-5b8e0d44`, không hiện tên nhà cung cấp/URL thật (`url` trong code là rút gọn của `https://api.example.com/...`).
4. Nhịp 2 mượn thời gian sang nhịp 3 (1,5 s) để các chữ không còn VO đạt ≥ 1,5 s; nếu sau `align.py` chưa đạt, bỏ `lbl_srv`/`lbl_pc` (không phải chữ script) trước, rồi mới giữ nguyên các chữ còn lại.
5. `inf_note` và `old_copy` là ASSUMPTION: phải giữ chữ "suy luận" và khung nét đứt; `opinion` là OPINION: giữ "Theo mình" và khung nét đứt.

## Metadata đăng bài (nháp)

- **Tiêu đề:** Vì sao không nên để API Key trong frontend?
- **Mô tả:**
  Mã JavaScript chạy ở trình duyệt thì được tải về máy người dùng, nên key bí mật để trong file frontend thì người dùng của trang có thể đọc được. Video dùng ví dụ giả định với key giả.
  Cách làm: để key bí mật ở server; server cũng cần kiểm tra quyền và giới hạn số lần gọi. Một số dịch vụ có loại key thiết kế để công khai, quyền hẹp, nên đọc tài liệu của dịch vụ. Lỡ lộ key thì thu hồi key cũ và tạo key mới.
  Nguồn: OWASP ASVS 5.0.0 (mục 13.3.1), OWASP Secrets Management Cheat Sheet, OWASP Authorization Cheat Sheet, OWASP API4:2023, MDN, Chrome DevTools (Network), MITRE CWE-798, GitHub Docs (xoá dữ liệu nhạy cảm khỏi repository), tài liệu của một số nhà cung cấp dịch vụ về loại key công khai.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
- **Hashtag:** #baomat #apikey #frontend #javascript #laptrinh #Shorts
- Ghi chú: không đưa mã tập (SEC-10) vào tiêu đề/caption; câu "Theo mình" là ý kiến, không đưa vào phần sự thật của mô tả; không nêu tên nhà cung cấp ở phần nội dung chính; số viết bằng chữ số (mô tả không có số liệu). `publisher-prep` hoàn thiện link nguồn (hạng A từ `research/sources.md`) và gắn nhãn AI theo từng nền tảng.

## Ghi chú cho motion-producer

- Đọc `series/tech-shorts/style.md`, `production-lemo.md`, `~/lemo-opuscar/styles/instruction-manual/STYLE.md` trước; đọc `DEMO.md` **sau** khi viết `video/TREATMENT.md`. Treatment phải khác demo ≥ 4/6 mục (DIRECTOR §11): vật (máy chủ/laptop/tệp/key, không phải giường cũi), mở đầu (bìa với vòng kính lúp, không phải parts explosion), kết (một mảnh vàng cuối, không phải toàn trang), cấu trúc (đúng/sai lặp lại qua một vật vàng), camera (tilt dọc theo hàng), nhạc.
- **Rủi ro 1, chữ vs style:** STYLE nói chữ chỉ là số. Tập này có 4 nhóm chữ/nhịp. Nếu trang trông như slide: bỏ `lbl_srv`/`lbl_pc` (B2a), `chip_fake_prefix` giữ (an toàn), rút `cap_env` thành một dòng (B4a). Không bỏ nhãn giả định/suy luận/ý kiến.
- **Rủi ro 2, nhịp 2:** cửa sổ hình 6,15 s cho 3 nhóm chữ + 1 vòng code; kiểm sau `align.py` rằng `res_regex` và `chip_fake_prefix` hiện ≥ 1,6 s trước khi tilt 13,35; nếu lời nhịp 3 lệch mốc thì dời tilt chứ không rút thời gian đọc.
- **Rủi ro 3, nhịp 5b:** người lạ và bốn bao thư không được thành "hướng dẫn tấn công": chỉ là bấm nút gửi, cổng từ chối lần 4. Người không mặt, tư thế đứng (STYLE: không đối mặt thẳng); chân ngoài footprint của vật.
- **Rủi ro 4, vàng:** chỉ một key vàng một lúc; kiểm trên frame B4a→B4b (trắng ngay khi lắp), B6a (key công khai vàng rồi trắng), B7b (key mới vàng, key cũ xám). Đỏ/xanh chỉ cho ✗/✓.
- **Rủi ro 5, vòng kính lúp:** B1 chiếm y 660–1310 sát nền phụ đề (1333). Đo; nếu < 20 px thì thu bán kính 315.
- **Rủi ro 6, glyph:** kiểm Inter có `→ ≠ · ×`; không dùng `✓ ✗` dạng chữ (vẽ nét). JetBrains Mono tắt ligature; code ASCII; ghi `assets/LICENSES.md` (Inter OFL, JetBrains Mono OFL, subset vietnamese).
- **Rủi ro 7, fps:** 30 fps theo style (docs/04 ghi Lemo 24); ghi vào TREATMENT và `build.sh`.
- Trước QA: xem frame render của hook, mỗi nhịp con, outro; đo `(left+right)/2` = 540 ± 1 px cho các nhóm chữ, vòng kính lúp, phụ đề, outro (không đo số bước); xem cả trạng thái tilt.
- Poster: khung B1 (đủ thông tin) hoặc B3; không chọn khung giữa chuyển động.
- Xuất `exports/<slug>.vi.mp4`, `subtitles_vi.srt` (có outro), `poster.jpg`.
