# Storyboard — Authentication khác Authorization thế nào? (briefing-board, 1080×1920, 24 fps)

- **Công cụ chính:** lemo-opuscar, style `briefing-board` (Engineering Briefing Board). Lý do:
  1. Brief chọn ứng viên này và bảng gán SEC-02..06 (halftone-dossier, spy-titles, briefing-board, visual-investigation, glass-product) đã tách nhau: SEC-04 là tập duy nhất dùng briefing-board.
  2. Nội dung tập là "hai câu hỏi tách bạch, đi theo thứ tự, rồi một bản sai và một bản sửa đặt cạnh nhau, rồi tổng kết". Hợp với một bức tường liền: mỗi ô là một ý, máy quay đi theo đường dẫn từ ô này sang ô kế, cuối cùng lùi ra thấy cả bức tường làm poster. Cấu trúc chọn: biến thể "checklist đóng dấu từng mục" + "cảnh lùi ra toàn tường" (STYLE §11). Bản sai bị đóng dấu đỏ, bản sửa hiện sau đó.
  3. Thẻ code, tờ in kết quả (slip), thẻ nhãn, nam châm và con dấu là đúng ngữ pháp của style; không giả làm "ứng dụng thật", nên không vướng yêu cầu "giao diện đúng sản phẩm" như living-screencast.
- **Khác các style đã dùng (kiểm được):** dark-keynote (061), game-show (062), ascii-crt (063), living-screencast (064), transit-map (065), whiteboard (066), oscilloscope-math (067), và các style gán cho 088/089/091/092 (halftone-dossier, spy-titles, visual-investigation, glass-product). **Chưa kiểm được** tập 068–087 (storyboarder không có công cụ liệt kê thư mục): người điều phối phải xác nhận `briefing-board` chưa được dùng ở đó (brief ALG-20 là nguồn liệt kê). Nếu đã dùng, chọn style khác và báo lại; storyboard này chỉ cần đổi mục "Vật liệu" và "Chuyển động".
- **Phải khác demo của style ≥ 4/6 mục (DIRECTOR §11):** demo là cây cầu 40 s, ảnh thật là cầu và tàu, cấu trúc "loại dần, tàu đâm cột", đơn vị mét, tiếng còi, chữ Hán. Tập này: chủ đề phần mềm, hai ảnh ẩn dụ + giấy in code, cấu trúc hai cột Z-order + dải kết luận giữa tường, không có số đo/đơn vị, không có tàu/còi, chữ Việt, kết bằng bản tuyên bố (không phải kết quả đo). Khác trên 4/6 (story, đối tượng ảnh, cấu trúc hình, phép đo, kết thúc, nhạc/foley); producer ghi bảng 6 mục trong TREATMENT §10.
- **Rủi ro và phương án dự phòng (ghi cho producer):**
  - (R1) **Ảnh thật.** STYLE yêu cầu ảnh cắt của vật thật, license CC0/PD/CC BY, không có chữ/logo trong ảnh, chụp cùng họ ánh sáng. Cần 2 ảnh ẩn dụ: thẻ ra vào/thẻ nhân viên (cho "bạn là ai") và tủ hồ sơ nhiều ngăn (cho "bạn được làm gì"). Ảnh là **ẩn dụ minh hoạ**, không phải bằng chứng về hệ thống thật; không gắn chữ khẳng định lên ảnh. Nếu không có ảnh đủ license/độ phân giải (≥ 1 px nguồn / px màn hình ở cỡ lớn nhất) thì vẽ phác bằng bút dạ (STYLE §10 cho phép); không dùng ảnh sinh bằng AI.
  - (R2) **Font bút dạ có phủ tiếng Việt không.** LXGW Marker Gothic trong STYLE là font mẫu cho chữ Hán; phải chạy `fetch_fonts.py` với toàn bộ chữ trong bảng dưới và kiểm dấu thanh/dấu mũ (ă â ê ô ơ ư đ + 5 thanh) trước khi dựng. Nếu thiếu: chọn font bút dạ khác có subset Vietnamese (OFL), ghi `LICENSES.md`. Dấu `≠` không dùng glyph: vẽ bằng nét mực.
  - (R3) **Thời gian đọc ngắn ở nhịp 3** (4,1 s cho ≈ 200 ký tự trên tường). Xem mục "Thời gian đọc".
- **Block/component tái sử dụng:** engine `demo/kit/board.js` (camera, print, tag, magnet, ink, stamp, erase, `sceneTexts`, `subCheck`) chép vào `video/`; `tools/camcheck.mjs`, `rescheck.mjs`, `subcheck.mjs`. Thẻ code/slip là "printed card" của engine, font mono JetBrains Mono (OFL), tắt ligature (`letterSpacing` ≠ 0). Phụ đề là dải acrylic mờ của engine nhưng chỉnh 2 dòng (xem "Chỗ lệch có chủ ý").
- **Nhạc / SFX:** nhạc là mẫu CC0 của thư viện Lemo (ban nhạc nhỏ: bass, trống nhẹ, gỗ; không piano-dây), ≈ 14 dB dưới lời, duck −10/−6 dB; foley tổng hợp (bút dạ, nam châm, giấy hạ xuống, con dấu, tẩy); tiếng phòng (điều hoà) ≈ −20 dB dưới lời. License ghi `assets/LICENSES.md` và `video/CREDITS` khi dựng. Không có khoảng lặng thêm (`--gap-before` không dùng; `vo.json` có gap 0,3 s chuẩn).
- **Giọng đọc:** VieNeu v3 Turbo, Hải Đăng (`assets/audio/vo.vi/vo.json`, tổng 76,34 s gồm outro). Phim DUR dự kiến **77,3 s** (outro kết thúc 76,34 s + ≈ 1 s giữ khung cuối).

## Chữ trên màn hình (liệt kê MỌI chữ/số hiện trên hình; fact-checker kiểm bảng này)

Nguồn code/kết quả: `research/code/snippet.py` + `snippet-output.txt` (Python 3.9.6, 7 dòng, dòng cuối `ALL ASSERTS PASSED` không lên hình). Mọi dòng code ≤ 27 ký tự. Chuẩn hoá trình bày (nội dung ký tự không đổi): (a) bỏ khoảng trắng canh lề trước `->` (`login an        ->` thành `login an ->`, `handle an, doc 2->` thành `handle an, doc 2 ->`); (b) hai dòng output dài (> 27 ký tự) **ngắt làm hai dòng** trên slip: `get_doc_sai(an,2) -> ghi chu Binh` (33 ký tự) thành `get_doc_sai(an,2)` / `  -> ghi chu Binh`, và `get_doc(an,2) -> PermissionError` (32 ký tự) thành `get_doc(an,2)` / `  -> PermissionError`. Kết quả Python hiện nguyên `None`, `('an', 'user')`, `PermissionError`. "Cột Delta" = so với `script.vi.md` v1.1 (cột On-screen).

| Cảnh (giây theo vo.json) | Chữ / số hiện trên hình | Nhãn | Nguồn | Delta so với script |
|---|---|---|---|---|
| B1 (0–7,36), từ frame 0 | `Authentication` · `≠` (vẽ bằng nét mực, không phải glyph) · `Authorization` (tiêu đề 2 dòng) | FACT | S5, S7, S8 | Có sẵn (tiêu đề "Authentication ≠ Authorization"), chỉ xuống dòng |
| B1 | `Demo · dữ liệu giả` (thẻ nhãn) | ASSUMPTION (demo giả định) | snippet.py | Có sẵn |
| B1 | slip: `login an -> ('an', 'user')` · `get_doc_sai(an,2)` · `  -> ghi chu Binh` | ASSUMPTION (toy) · output thật | snippet-output.txt dòng 1, 3 | Có sẵn; ngắt dòng + bỏ canh lề |
| B1 | dấu ✓ cạnh dòng `login` (nét mực) và vòng tròn đỏ quanh `ghi chu Binh` | hình, không chữ | — | Mới (chỉ là dấu, không mang khẳng định thêm). ✓ nghĩa "đăng nhập thành công" |
| B2 (7,66–19,98) | `Authentication` · `bạn là ai?` · số `1` | FACT | S6, S7 | Có sẵn (thẻ 1) + số thứ tự |
| B2 | `Authorization` · `bạn được làm gì?` · số `2` | FACT | S8, S5 | Có sẵn (thẻ 2) |
| B2 | nhãn mũi tên `thông thường` | FACT (có hedge) | S7 ("often as a prerequisite") | Có sẵn |
| B2 | `NIST · OWASP` (dòng nguồn, mono) | FACT | S6, S7, S8, S5 | Có sẵn |
| B2 | 2 ảnh ẩn dụ (thẻ ra vào; tủ hồ sơ), không chữ | hình minh hoạ | CREDITS (khi chọn ảnh) | Mới: ảnh. Không mang khẳng định kỹ thuật; không chữ/logo trong ảnh |
| B3 (20,28–24,36) | thẻ code `login`: `def login(name, pw):` · `  u = USERS.get(name)` · `  if u and u[0] == pw:` · `    return (name, u[1])` · `  return None` | FACT (code chạy được) | snippet.py, assert pass | Có sẵn (≤ 8 dòng) |
| B3 | slip 1: `login an -> ('an', 'user')`; slip 2: `login an, sai pw -> None` | FACT (output thật) | snippet-output.txt dòng 1–2 | Có sẵn; bỏ canh lề |
| B3 | nhãn `Dữ liệu giả` / `password plain text chỉ vì là đồ chơi` (2 dòng) | ASSUMPTION | snippet.py (docstring) | Có sẵn (tách 2 dòng) |
| B3 | 2 đường dẫn nét mực từ `return (name, u[1])` và `return None` tới hai slip | hình | — | Mới (trang trí/liên kết, không chữ) |
| B4 (24,66–29,86) | thẻ code: `def get_doc_sai(user, i):` · `  return DOCS[i][1]` (khung bút đánh dấu dòng `return`) | FACT (code chạy được) | snippet.py | Có sẵn |
| B4 | slip: `get_doc_sai(an,2)` · `  -> ghi chu Binh` | ASSUMPTION (toy) · output thật | snippet-output.txt dòng 3 | Có sẵn; ngắt dòng |
| B4 | con dấu đỏ `✗ thiếu kiểm quyền` | FACT [S5] (thiếu kiểm quyền trên từng tài liệu) | S5 | Có sẵn (nhãn ✗ "thiếu kiểm quyền") |
| B4 | thẻ nam châm nhỏ `dữ liệu giả` | ASSUMPTION | snippet.py | Mới (nhãn bắt buộc cho dữ liệu demo; không đổi nghĩa) |
| B5 (30,16–36,32) | tiêu đề thẻ `quy tắc của demo` (mono, trên đỉnh thẻ code) | ASSUMPTION (owner/admin là của demo) | fact-check #8 | Có sẵn |
| B5 | thẻ code: `def get_doc(user, i):` · `  owner, text = DOCS[i]` · `  if user[0] == owner:` · `    return text` · `  if user[1] == "admin":` · `    return text` · `  raise PermissionError` | FACT (code chạy được) | snippet.py, assert pass | Có sẵn (≤ 8 dòng) |
| B5 | slip: `get_doc(an,2)` · `  -> PermissionError` | FACT (output thật) | snippet-output.txt dòng 4 | Có sẵn; ngắt dòng |
| B5 | nhãn `deny by default` + dấu ✓ (nét mực) | FACT | S5, S9 | Có sẵn |
| B5 | `OWASP` (dòng nguồn, mono) | FACT | S5, S9 | Có sẵn |
| B5 | thẻ nam châm nhỏ `dữ liệu giả` | ASSUMPTION | snippet.py | Mới (như B4) |
| B6 (36,62–49,80) | slip 1: `handle sai pw -> 401`; nhãn `401: chưa xác thực được` | FACT | S1 §15.5.2, S2 | Có sẵn (nhãn); slip bỏ canh lề |
| B6 | slip 2: `handle an, doc 2 -> 403`; nhãn `403: đã hiểu, từ chối` | FACT | S1 §15.5.4, S3, S4 | Có sẵn; slip bỏ canh lề (có thêm khoảng trắng trước `->`) |
| B6 | thẻ nam châm nhỏ `dữ liệu giả` | ASSUMPTION | snippet.py | Mới (như B4). Số 404 chỉ nói, **không lên hình** |
| B7 (50,10–58,58) | `Kiểm quyền ở server` / `mỗi request` (thẻ, 2 dòng) | FACT | S5 | Có sẵn ("Kiểm quyền ở server · mỗi request") |
| B7 | `Ẩn nút = chỉ cải thiện UX` / `không được là thứ quyết định` / `client dễ bị vượt qua` (ghi chú 3 dòng) | FACT (suy ra sát nguồn) | S5 | Có sẵn (v1.1), ngắt 3 dòng |
| B7 | sơ đồ khối: hộp `Client (giao diện giả)`, hộp `Server`, nhãn mũi tên `request`, thẻ nam châm `Xem` (bị gỡ ra) | FACT (khái niệm) · hình minh hoạ | S5 | **Mới (cần delta fact-check):** nhãn hộp và chữ `request`/`Xem`. Từ "request", "server", "client" đã có trong VO; nút "Xem" nêu ở cột Visual của script |
| B8 (58,88–63,84) | `OWASP Top 10:2025` · `A01 Broken Access Control` · `hạng 1` (số 1 viết to) | FACT | S9 | Có sẵn. Không hiện "100%" |
| B9 (64,14–72,94), dải giữa tường | `Authentication: bạn là ai` · `Authorization: bạn được làm gì` | FACT | S6, S7, S8, S5 | Có sẵn |
| B9 | `Theo mình: mỗi lần đọc dữ liệu,` / `hỏi 'user này có quyền không?'` | OPINION | — | Có sẵn (ngắt 2 dòng) |
| Outro (73,54–76,34) | `Follow kênh và ấn thích` / `để không bỏ lỡ video mới!` | cố định của series | `series/dinh-sinh/outro.vi.txt` | Có sẵn (câu outro) |
| Outro | `Giọng đọc tạo bằng TTS (AI)` | nhãn bắt buộc của series | `style.md` | Có sẵn (series) |
| Mọi nhịp có phụ đề | phụ đề = đúng văn bản VO từng nhịp, số bằng chữ số (401, 403, 404, 1, 10, 2025) | — | `vo.json` | Có sẵn. Phụ đề viết thường/hoa như VO, giữ `None`, `HTTP`, `OWASP` nguyên ký tự |

Không có số liệu thêm ngoài 401/403/404/1/10/2025; không có tên công ty, CVE, tên khách hàng. Không có chữ nào ngoài bảng này (kể cả tên file, số tập, tên tool). Mọi nhãn tiếng Việt viết có dấu đầy đủ; tên ảnh không hiện.

**Ghi chú dựng (2026-12-07, motion-producer):** chữ trên hình giữ nguyên bảng trên, không thêm/đổi chữ nào. Delta fact-check M1/M2 đã áp dụng (thẻ nhân viên có ảnh và tên, không thẻ quẹt cửa; ✓ chỉ sát dòng `login`; sơ đồ B7 không vẽ Server trả dữ liệu, không ✓ cho request). Thay đổi trình bày: ảnh ẩn dụ → hình vẽ bút dạ bằng code (không có ảnh bên thứ ba); thẻ `Xem` đặt trong hộp Client; hàng B2 dời xuống 20 px; chi tiết `video/BUILD-NOTES.md`.

**Chữ mới cần delta fact-check (tối thiểu):** nhãn hộp `Client (giao diện giả)`, `Server`, nhãn mũi tên `request`, thẻ `Xem` (B7); thẻ `dữ liệu giả` (B4–B6); dấu ✓ cạnh `login` ở B1. Không có mục nào đổi nghĩa so với script.

## Bố cục bức tường (1080×1920 là khung nhìn; bức tường 2160×3840 "board px", z=1 là 1:1)

Một bức tường liền, 2 cột × 4 hàng ô + một dải giữa dành riêng cho kết luận. Cột trái tâm bx=540, cột phải tâm bx=1620, dải giữa tâm bx=1080. Đường dẫn Z (nét graphite đứt) nối các ô, máy quay đi theo đường đó.

```
bx:   0        1080       2160
by    ┌──────────┬──────────┐
 100  │ B1 hook  │ B2 định  │  hàng 0  (tâm by=500)
 900  │ L0       │ nghĩa R0 │
      ├──────────┼──────────┤
 900  │ B3 login │ B4 bản   │  hàng 1  (tâm by=1300)
1700  │ L1       │ sai   R1 │
      ╞══════════╧══════════╡
1700  │  DẢI KẾT LUẬN (B9)  │  tâm (1080, 1920) = tâm poster
2140  │  + outro            │  chỉ máy quay cảnh cuối tới đây
      ╞══════════╤══════════╡
2140  │ B5 bản   │ B6 mã    │  hàng 2  (tâm by=2540)
2940  │ sửa   L2 │ HTTP  R2 │
      ├──────────┼──────────┤
2940  │ B7 server│ B8 OWASP │  hàng 3  (tâm by=3340)
3740  │ L3       │ R3       │
      └──────────┴──────────┘  by 3840
```

- **Nội dung mỗi ô** nằm trong x=180–900 của ô (cột trái bx 180–900, cột phải bx 1260–1980), cao ≤ 720 (trong cell cao 800, chừa 40 mỗi đầu). Khung nhìn đặt tâm ô tại màn hình (540, 790): máy quay ở `(cx_ô, cy_ô + 170)`, z=1. Nhờ vậy dải nội dung màn hình là y 430–1150, trên dải phụ đề (y ≥ 1324).
- Cạnh trên bức tường (by=0) hiện ở y≈290 màn hình khi ở hàng 0, nằm trong vùng UI phía trên nên chỉ là viền khung/bóng, không có chữ. Ở hàng 3 phía dưới bức tường là tường xám, không có chữ.
- **Poster (z=0.5, tâm (1080, 1920))**: hiện toàn bộ bức tường vừa khung 1080×1920; dải kết luận ở tâm khung hình (y màn hình 850–1070, trong vùng an toàn y ≤ 1470); ô code chỉ là kết cấu (chữ code ≈ 17 px trên màn hình, ghi ở "Chỗ lệch"), chữ tuyên bố ≥ 30 px màn hình.
- Căn x=540: mọi cụm chính của một ô đối xứng quanh tâm ô (nên ở màn hình là x=540); khối trong cụm (ảnh trái, nhãn phải) được phép bất đối xứng nhưng hai mép cụm cách đều 540 (180 và 900).

## Beats

Mốc thời gian lấy từ `vo.json` (gap 0,3 s giữa nhịp). Mốc trong nhịp ("+x") là ước lượng theo thứ tự câu; **`align.py` (Whisper) chốt mốc từng từ**, producer đổi các mốc "+x" theo `words.json`. Quy tắc chuyển ô: máy quay **rời ô cũ ở (hết nhịp cũ − 0,5 s)**, **tới ô mới ở (đầu nhịp mới + 0,2 s)**, dài ≈ 1,0 s, ease b > a (có quán tính), không rung tay (hand=0: tâm giữ ≤ 1 px; chỉ khi máy quay đang chuyển ô mới dời khỏi x=540); đường dẫn Z được vẽ trong lúc đi. Vật in của ô mới **hạ xuống từ phía máy quay ngay trước khi máy quay tới** để chữ đã nằm yên khi tới.

| Beat | Thời gian | Visual | Chuyển động | Text overlay (biến) | Vị trí (màn hình, x=540, ô nội dung y 430–1150) | Âm thanh |
|---|---|---|---|---|---|---|
| B1 hook | 0,00–7,36 | Ô L0. **Frame 0 đã đủ thông tin**: tiêu đề hai dòng với `≠` bằng mực, thẻ `Demo · dữ liệu giả`, một slip in 3 dòng (cả hai mép thấy trọn). Bức tường men trắng, viền khung, vệt tẩy mờ. | Máy quay `(540, 670)` z=1 tĩnh, không rung tay (sửa sau QA MAJ-1). Phản chiếu cửa sổ trượt chéo qua bảng (0–2 s). 0,30–0,70: nét mực vẽ ✓ cạnh dòng login. +3,0 (lúc VO "ghi chú của Bình"): vòng tròn đỏ vẽ quanh `ghi chu Binh` (0,5 s). +5,6 (lúc VO "authentication khác authorization"): nét `≠` được đi lại đậm hơn (không thêm chữ). Không cận cảnh; máy quay rời ô ở 6,86. | `hook_title_1`=Authentication, `hook_title_2`=Authorization, `hook_tag`=Demo · dữ liệu giả, `hook_slip`=3 dòng | Tiêu đề: `Authentication` y 410–530 (marker 84 px, rộng ≤ 700); `≠` y 540–610; `Authorization` y 620–720. Thẻ nhãn y 750–800. Slip x 220–860, y 840–1080 (3 dòng mono 34 px, ≈ 556 px rộng). Mọi khối tâm x=540. Không có phần tử nào dưới y=1150. | Phòng (điều hoà) từ 0; giấy "đã nằm" không có tiếng hạ (đã ở trên tường); tiếng bút ✓ (0,3); bút đỏ + tiếng mực (3,0); một nhạc dẫn vào ở 0,0 (bass + gỗ nhẹ) |
| B2 | 7,66–19,98 | Ô R0 (cột phải, hàng 0). Hai hàng so le: hàng A ảnh thẻ ra vào (trái) + thẻ nhãn `Authentication / bạn là ai?` (phải) với số `1`; mũi tên mực xuống; hàng B thẻ nhãn `Authorization / bạn được làm gì?` (trái) + ảnh tủ hồ sơ (phải) với số `2`. Nhãn `thông thường` cạnh mũi tên; dòng nguồn `NIST · OWASP`. | Chuyển ô L0 → R0: 6,86–7,86 (tịnh tiến phải, trượt xuống nhẹ theo đường Z). +0,3 ảnh thẻ hạ xuống (có nảy) rồi nhãn A đóng nam châm; +3,0 (lúc "Ví dụ, password đúng…"): chỉ nhấn số `1` bằng một nét gạch dưới (không thêm chữ). +5,0 (lúc "Authorization trả lời…"): ảnh tủ hạ xuống + nhãn B đóng nam châm. +9,2 (lúc "Thông thường"): mũi tên mực vẽ từ A xuống B kèm nhãn `thông thường`. Tĩnh sau đó tới 19,5. Máy quay z=1 suốt. | `a_title`=Authentication, `a_sub`=bạn là ai?, `b_title`=Authorization, `b_sub`=bạn được làm gì?, `step_1`=1, `step_2`=2, `arrow_tag`=thông thường, `src_line`=NIST · OWASP | Hàng A y 430–690: ảnh x 180–400 (220×250), nhãn A x 430–900 (470 rộng; `bạn là ai?` marker 56 px, `Authentication` sans 44 px). Mũi tên y 690–800 tại x=540, nhãn `thông thường` x 570–800 cạnh mũi tên. Hàng B y 800–1060: nhãn B x 180–650; ảnh tủ x 680–900 (220×250). Dòng nguồn y 1090–1140 (mono 32 px, giữa). Hai hàng đối xứng chéo quanh 540. | Ảnh hạ xuống: tiếng đập bảng + giấy; nam châm clack (hai nốt cao độ khác nhau cho A và B); bút mực khi vẽ mũi tên; nhạc giữ nhịp, mỗi 1–2 nhịp có một vật hạ xuống |
| B3 | 20,28–24,36 | Ô L1. Thẻ code `login` (5 dòng) ở trên; hai slip dưới (kết quả); nhãn 2 dòng `Dữ liệu giả / password plain text chỉ vì là đồ chơi`. Đường mực nối `return (name, u[1])` → slip 1 và `return None` → slip 2. | Rời R0 ở 19,48, tới L1 ở 20,48 (đường chéo sang trái–xuống, 1,0 s). Thẻ code hạ xuống trước khi tới (≈ 19,9). +0,0 (lúc "Hàm login"): khung bút bao cả hàm; +1,3 (lúc "Đúng thì trả về user"): đường mực tới slip 1 + slip 1 hạ; +2,6 (lúc "sai thì trả None"): đường mực tới slip 2 + slip 2 hạ. Tĩnh z=1. Rời L1 ở 23,86. | `code_login`, `slip_login_ok`=login an -> ('an', 'user'), `slip_login_bad`=login an, sai pw -> None, `demo_note_1`=Dữ liệu giả, `demo_note_2`=password plain text chỉ vì là đồ chơi | Thẻ code x 270–810 (540 rộng, 5 dòng mono 34 px ≈ 24×20,4 = 490), y 430–730. Slip 1 x 240–840, y 780–860; slip 2 x 240–840, y 890–970. Nhãn demo 2 dòng (sans 32 px) y 1030–1130, giữa. | Giấy hạ xuống (đập + vỗ), tiếng bút kẻ đường nối, slip hạ nhẹ; nhạc giữ |
| B4 | 24,66–29,86 | Ô R1. Thẻ code `get_doc_sai` (2 dòng) ở trên; slip kết quả (2 dòng) ở giữa; con dấu đỏ `✗ thiếu kiểm quyền` đóng xuống; thẻ `dữ liệu giả` ghim góc. | Rời L1 → R1: 23,86–24,86 (ngang sang phải). Thẻ code hạ xuống ở ≈ 24,5. +1,0 (lúc "chỉ cần có user"): khung bút quanh dòng `return DOCS[i][1]`. +2,8 (lúc "An đăng nhập đúng, nên đọc được"): slip hạ xuống. +3,9: **con dấu đỏ đóng**, máy quay giật nhẹ 6 px rồi lò xo lại (một cú rung duy nhất của cả phim). Giữ tới 29,36. Sau khi thông tin hiện trọn ≥ 1 s, được phép đẩy vào z=1,12 trong 1,0 s ở 28,2–29,2 vào dòng `return` (không cắt chữ). | `code_bad`, `slip_bad`, `stamp_bad`=✗ thiếu kiểm quyền, `demo_tag`=dữ liệu giả | Thẻ code x 270–810, y 460–620 (2 dòng + khung bút). Slip x 240–840, y 690–830 (2 dòng). Con dấu y 880–990 tại x=540 (xoay nhẹ −6°, vẫn đối xứng quanh 540). Thẻ nam châm `dữ liệu giả` x 700–880, y 400–440 (góc trên phải của thẻ code, không che chữ). | Giấy hạ; **thud của con dấu** (vật đầu tiên "nặng" của phim), rung; nhạc có một nốt đồng trầm trên nhịp đóng dấu; bút khung |
| B5 | 30,16–36,32 | Ô L2. Thẻ code `get_doc` (7 dòng) với tiêu đề `quy tắc của demo`; slip 2 dòng `get_doc(an,2) / -> PermissionError`; nhãn `deny by default` với ✓ và dòng nguồn `OWASP`; thẻ `dữ liệu giả` ghim góc. | Rời R1 → L2: 29,36–30,36 (đường chéo sang trái–xuống, đi qua dải kết luận còn trống, thấy vệt tẩy mờ). Thẻ hạ xuống ≈ 29,9. +0,8 (lúc "kiểm tra từng tài liệu"): khung bút quanh `if user[0] == owner:`. +2,6 (lúc "chỉ owner hoặc admin"): khung bút thứ hai quanh `if user[1] == "admin":`; +3,8 (lúc "còn lại bị từ chối"): đường mực tới slip, slip hạ. +5,0 (lúc "deny by default"): nhãn đóng nam châm, ✓ vẽ bằng nét mực. Tĩnh z=1. Rời ở 35,82. | `code_good`, `code_good_head`=quy tắc của demo, `slip_good`, `deny_tag`=deny by default, `src_owasp`=OWASP, `demo_tag`=dữ liệu giả | Tiêu đề thẻ y 430–470 (mono 30 px). Thẻ code x 270–810, y 470–850 (7 dòng × 48 px). Slip x 240–840, y 890–1010 (2 dòng). Nhãn `deny by default` + ✓ x 200–620, y 1050–1130. `OWASP` x 700–880, y 1060–1110 (mono 32 px). Thẻ `dữ liệu giả` x 700–880, y 400–440 (góc trên phải). Hai khối hàng cuối đối xứng quanh 540 (200–620 và 700–880 không đối xứng nội bộ nhưng cụm 200–880 nằm giữa 180–900 ± 20; producer đo bằng nét mực). | Giấy hạ; hai tiếng bút khung; nam châm clack khi ghim nhãn; nhạc giữ nhịp |
| B6 | 36,62–49,80 | Ô R2. Hai slip, mỗi slip một nhãn: `handle sai pw -> 401` + `401: chưa xác thực được`; `handle an, doc 2 -> 403` + `403: đã hiểu, từ chối`; thẻ `dữ liệu giả` ghim. VO nhắc 404 nhưng **không có chữ 404 trên hình**. | Rời L2 → R2: 35,82–36,82 (ngang sang phải). Slip 1 hạ ≈ 37,0 (lúc "Trên HTTP, 401"); nhãn 401 đóng nam châm +1,5 (lúc "thiếu hoặc sai thông tin xác thực"). Slip 2 hạ ≈ 42,6 (lúc "403 nghĩa là server hiểu request"); nhãn 403 đóng +46,0 (lúc "thường gặp khi đã đăng nhập mà không đủ quyền"). Từ ≈ 47,5 tĩnh (câu về 404, không thêm hình). Máy quay z=1. Nhịp dài 13,2 s nên chuyển động chính chỉ có hai lần hạ giấy. | `slip_401`, `tag_401`, `slip_403`, `tag_403`, `demo_tag` | Slip 1 x 240–840, y 480–560; nhãn 401 x 270–810, y 590–680 (sans 40 px, 1 dòng). Slip 2 x 240–840, y 760–840; nhãn 403 x 270–810, y 870–960. `dữ liệu giả` x 700–880, y 400–440. Phần dưới y 1000–1150 để trống (nhịp thở). | Hai lần giấy hạ + clack nam châm (cao độ khác nhau 401 / 403); nhạc giữ nhịp; không có tiếng nhấn lúc VO nói 404 |
| B7 | 50,10–58,58 | Ô L3. Sơ đồ khối vẽ bằng bút dạ: hộp `Client (giao diện giả)` trên cùng, mũi tên mực xuống `request`, hộp `Server` dưới; thẻ `Xem` ghim trên hộp Client rồi bị gỡ; thẻ `Kiểm quyền ở server / mỗi request` ghim lên hộp Server; ghi chú 3 dòng ở đáy. Không URL, không hệ thống thật. | Rời R2 → L3: 49,30–50,30 (đường chéo sang trái–xuống). 50,5 hộp Client vẽ, thẻ `Xem` đóng nam châm; +1,2 (lúc "Kiểm quyền phải làm ở server"): hộp Server vẽ + thẻ kiểm quyền ghim; +3,0 (lúc "trên mỗi request"): mũi tên `request` vẽ Client → Server (nét mực qua mặt hộp, vẫn đi tới); +4,0 (lúc "Ẩn nút"): **thẻ `Xem` bị gỡ, bật về phía ống kính** (nam châm pop) nhưng mũi tên request vẫn nằm đó; +5,5 (lúc "Nó không được là thứ quyết định"): ghi chú bút dạ viết từng chữ. Tĩnh z=1. Rời ở 57,6. | `client_box`=Client (giao diện giả), `server_box`=Server, `req_tag`=request, `btn_tag`=Xem, `rule_1`=Kiểm quyền ở server, `rule_2`=mỗi request, `note_1`=Ẩn nút = chỉ cải thiện UX, `note_2`=không được là thứ quyết định, `note_3`=client dễ bị vượt qua | Hộp Client x 300–780, y 430–560 (tâm 540). Mũi tên y 560–700 tại x=540, nhãn `request` x 570–760. Hộp Server x 330–750, y 700–830. Thẻ `Xem` ghim ở mép trên hộp Client (x 480–600, y 410–450, đang gỡ ra). Thẻ kiểm quyền x 270–810, y 850–930 (2 dòng, sans 32 px). Ghi chú 3 dòng (marker 44 px, rộng ≤ 700) y 960–1150. | Bút dạ kẻ hộp (kêu theo độ dài nét); clack nam châm; **tiếng gỡ nam châm "pop"** ở ≈ 54,1; bút viết ghi chú; nhạc giữ nhịp |
| B8 | 58,88–63,84 | Ô R3. Thẻ in `OWASP Top 10:2025` / `A01 Broken Access Control`; số `hạng 1` viết to bằng mực xanh (số đo/xếp hạng) bên dưới. Không hiện 100%. | Rời L3 → R3: 58,38–59,38 (ngang sang phải). Thẻ hạ xuống ≈ 59,1 (lúc "Broken Access Control"); +2,3 (lúc "xếp số 1"): `hạng 1` viết bằng mực xanh, mũi tên đo nhỏ gạch dưới số (một cú vẽ). Tĩnh z=1 tới 63,4. | `owasp_head`=OWASP Top 10:2025, `owasp_item`=A01 Broken Access Control, `owasp_rank`=hạng 1 | Thẻ in x 220–860, y 480–680 (2 dòng, sans 44 px; dòng 2 dài 25 ký tự ≈ 600 px). `hạng 1` marker 160 px, tâm x=540, y 740–940. Phần dưới để trống. | Thẻ hạ xuống (đập + vỗ); bút mực xanh; nhạc giữ nhịp, nốt nhấn nhẹ ở `hạng 1` |
| B9 | 64,14–72,94 | **Cảnh lùi ra toàn tường (chữ ký của style, dùng một lần)**: từ R3 lùi và đi vào giữa, thấy cả tám ô + đường dẫn Z; trong dải kết luận bút dạ viết hai dòng định nghĩa, rồi máy quay đẩy nhẹ vào dải và viết ghi chú ý kiến. | Lùi ra: 63,34–65,64 (z 1,0 → 0,5; tâm về (1080,1920)), "một lần duy nhất". Tới 65,64 đã thấy trọn tường (cả hai mép) — poster giữ ≥ 3,0 s. +1,2 sau đầu nhịp (65,3): viết `Authentication: bạn là ai`; +4,0 (68,1): viết `Authorization: bạn được làm gì`. **69,9–71,2** đẩy chậm vào dải (z 0,5 → 0,68, giữ toàn bộ chữ trong x 180–900); 70,9: viết ghi chú ý kiến 2 dòng (`Theo mình: …`). 72,94: nhịp kết thúc. | `verdict_authn`, `verdict_authz`, `opinion_1`=Theo mình: mỗi lần đọc dữ liệu,, `opinion_2`=hỏi 'user này có quyền không?' | Dải kết luận tại tâm (1080,1920) board = (540, 960) màn hình ở poster. Ở z=0.5: dòng 1 (marker 60 board px) y màn hình ≈ 895; dòng 2 ≈ 945; ghi chú 2 dòng (sans 44 board px) ≈ 1010–1045. Tổng dải y 850–1070. Sau đẩy z=0,68: dòng 1 ≈ 880, dòng 2 ≈ 945, ghi chú 1010–1060; chữ rộng nhất ≈ 990 board px → ≈ 673 px màn hình (≤ 720). Mọi dòng tâm x=540. | Tiếng điều hoà trở lại rõ khi lùi (0,6 s); nhạc đổi sang nhịp rộng, bass đi; bút dạ viết dài; không có nhạc nhấn "kết thúc" (không phải kết quả đo) |
| B10 outro | 73,54–76,34 | Trong dải kết luận: ghi chú ý kiến **được tẩy thành bóng mờ (≈ 7%)** và thẻ outro hạ xuống đúng vị trí đó: `Follow kênh và ấn thích / để không bỏ lỡ video mới!`; dưới là nhãn mono `Giọng đọc tạo bằng TTS (AI)`. Hai dòng định nghĩa giữ nguyên. | 73,2: tẩy (0,5 s) rồi thẻ outro hạ xuống 73,6; nhãn TTS ghim 74,3. Máy quay giữ z=0,68, đẩy rất chậm (×1,02). Không có phụ đề (câu outro đã nằm trên thẻ). 76,34–77,3: giữ khung cuối (poster của video), nhạc xuống dần. | `outro_1`=Follow kênh và ấn thích, `outro_2`=để không bỏ lỡ video mới!, `tts_label`=Giọng đọc tạo bằng TTS (AI) | Thẻ outro tâm x=540, y 1000–1060 (2 dòng, sans 44 board px ≈ 30 màn hình). Nhãn TTS y ≈ 1075 (mono 40 board px ≈ 27 màn hình), tâm x=540. | Tẩy (nỉ), thẻ hạ xuống, nam châm clack; nhạc xuống dần; ngưỡng −14 LUFS |

**Số phần tử chữ mỗi nhịp** (kiểm "không chồng nhau"): B1 4 khối; B2 5 khối + 2 ảnh; B3 4; B4 4; B5 6; B6 5; B7 6; B8 3; B9 4; B10 3. B5 và B7 là nhịp đông nhất; nếu QA thấy chật, **rút gọn** theo thứ tự: B5 bỏ dòng nguồn `OWASP`, B7 bỏ nhãn `Xem` (giữ mũi tên + ghi chú). Không rút bằng cách giảm cỡ chữ.

## Thời gian đọc (STYLE §4) và rủi ro

- **B3 (4,08 s)** có ≈ 200 ký tự (thẻ code 5 dòng + 2 slip + nhãn). Quy tắc style (≈ 15 ký tự/s + 1,5 s) đòi ≈ 14 s: không thể. Giảm thiểu: thẻ hạ xuống trước khi máy quay tới (≈ 0,6 s thấy sớm); dòng `login an -> ('an', 'user')` đã hiện ở B1; đường mực chỉ dẫn mắt theo thứ tự VO. Producer ghi vào TREATMENT là mức đọc "theo câu nói", QA có thể coi là minor.
- **B5 (6,16 s)**, **B6 (13,2 s)**, **B7 (8,5 s)**: chữ chủ yếu là code/ghi chú đã được đọc to; thời gian ở trên hình ≥ nhịp trừ 0,5 s chuyển ô.
- **Phụ đề** (xem dưới): ≥ 1,5 s mỗi cụm khi có thể (một vài cụm cuối nhịp kéo vào khoảng gap 0,3 s).

## Phụ đề (≤ 2 dòng × 30 ký tự, dải trên y ≤ 1440, tâm x=540)

Dải acrylic mờ cao ≈ 110 px, y 1324–1440, rộng 720 (x 180–900), chữ 40 px sans, tâm x=540. Số viết bằng chữ số. Mốc dưới đây chia theo tỉ lệ ký tự trong nhịp, **chỉ để tham chiếu**; `align.py` + `prepare.py` chốt mốc từng cụm theo `words.json` (cụm ≥ 1,5 s nếu có thể; không ngắt giữa `Top 10`, `bản 2025`, `deny by default`, `Broken Access Control`).

| Nhịp | Cụm (dòng 1 / dòng 2) |
|---|---|
| B1 | `An đăng nhập đúng password,` · `rồi vẫn đọc được ghi chú` / `của Bình.` · `Đây là demo dữ liệu giả,` / `cho thấy authentication` · `khác authorization.` |
| B2 | `Authentication trả lời` / `câu hỏi: bạn là ai.` · `Ví dụ, password đúng giúp` / `xác minh danh tính.` · `Authorization trả lời câu hỏi` / `khác: bạn được phép làm gì.` · `Thông thường, authentication` / `đến trước,` · `rồi mới tới authorization.` |
| B3 | `Hàm login nhận tên` / `và password.` · `Đúng thì trả về user,` / `sai thì trả None.` |
| B4 | `Bản đầu chỉ cần có user là` / `trả về tài liệu bất kỳ.` · `An đăng nhập đúng, nên đọc` / `được tài liệu của Bình.` |
| B5 | `Bản sửa kiểm tra từng` / `tài liệu:` · `chỉ owner hoặc admin mới` / `được đọc, còn lại bị từ chối.` · `Đó là deny by default.` |
| B6 | `Trên HTTP, 401 nghĩa là thiếu` / `hoặc sai thông tin xác thực.` · `403 nghĩa là server hiểu` / `request nhưng từ chối,` · `thường gặp khi đã đăng nhập` / `mà không đủ quyền.` · `Một số hệ thống trả 404` / `để giấu sự tồn tại` · `của tài liệu.` |
| B7 | `Kiểm quyền phải làm ở server,` / `trên mỗi request.` · `Ẩn nút trên giao diện chỉ` / `giúp trải nghiệm tốt hơn.` · `Nó không được là thứ` / `quyết định ai được truy cập,` · `vì phía client dễ bị vượt qua.` |
| B8 | `Broken Access Control` / `xếp số 1 trong OWASP` · `Top 10 bản 2025.` |
| B9 | `Tóm lại: authentication là` / `bạn là ai,` · `authorization là bạn` / `được làm gì.` · `Theo mình, mỗi lần đọc` / `dữ liệu,` · `hãy tự hỏi: user này có` / `quyền với tài liệu này không?` |
| B10 | không phụ đề (thẻ outro nằm trên tường) |

Lưu ý TTS: `vo.json` ghi `tts_text` khác chữ hiển thị ở B3 ("Nunn" cho None), B5 ("deny-by-default"), B6/B8 (số thành chữ, "Owe wasp"). Phụ đề và hình dùng **chữ gốc** (`None`, `OWASP`, 401/403/404, 1, 10, 2025), không dùng `tts_text`.

## Sơ đồ kỹ thuật cần dựng

Luồng khái niệm (B2) và hai nhánh của demo (B3–B6):

```mermaid
flowchart LR
  A["Authentication<br/>bạn là ai?"] -- "thông thường" --> Z["Authorization<br/>bạn được làm gì?"]
```

Điều tập cho thấy với `get_doc` (B4 so với B5; chữ trên hình lấy từ code, không từ sơ đồ này):

```mermaid
flowchart TD
  U["login(name, pw)"] -->|"None"| E401["handle → 401"]
  U -->|"user"| D{"get_doc(user, i)"}
  D -->|"owner hoặc admin<br/>(quy tắc của demo)"| OK["trả text (200)"]
  D -->|"còn lại"| P["PermissionError"]
  P --> E403["handle → 403"]
```

Sơ đồ B7 (vẽ bằng bút dạ, không đường dẫn thật):

```
        ┌────────────────────────┐
        │ Client (giao diện giả) │  [Xem]  <- gỡ ra (pop)
        └───────────┬────────────┘
                    │  request  (vẫn đi tới)
                    ▼
        ┌────────────────────────┐
        │        Server          │  <- [Kiểm quyền ở server / mỗi request]
        └────────────────────────┘
   Ẩn nút = chỉ cải thiện UX
   không được là thứ quyết định
   client dễ bị vượt qua
```

Mã trạng thái ở B6 là hai output thật của `snippet.py` (`handle sai pw -> 401`, `handle an, doc 2 -> 403`); sơ đồ trên chỉ để producer hiểu nhánh, không dựng lên hình (không thêm chữ 200, 404).

## Thiết kế để tái sử dụng (đa ngôn ngữ)

Mọi chữ là biến (cột "Text overlay (biến)" ở bảng Beats): `video/text.vi.json` (một file khoá → chuỗi). Không bake chữ vào ảnh: hai ảnh ẩn dụ không có chữ, `≠`, `✓`, `✗` là nét mực/đường vẽ. Tên hàm, tên biến, output code và các ký hiệu (`401`, `403`, `OWASP`, `None`) giữ nguyên ở mọi ngôn ngữ; chỉ nhãn/ghi chú/phụ đề đổi. Thẻ `Client (giao diện giả)` là biến (`client_box`) để bản EN dùng `Client (mock UI)`. Chiều rộng mọi chữ phải đo bằng nét mực: nhãn bản EN dài hơn ≈ 10–20% có thể làm vượt 720, nên mọi khối đều có khoảng dư 40 px mỗi bên.

## Chỗ lệch có chủ ý (ghi theo CLAUDE.md luật 10)

1. **Poster z=0.5 và code trong ô** (≈ 17 px trên màn hình, dưới ngưỡng 20 px của STYLE §4): thẻ code ở poster chỉ là kết cấu vì chữ cần đọc lúc đó là dải kết luận (≥ 30 px, ≥ 41 px sau khi đẩy vào z=0,68). Cũng dưới khuyến nghị docs/04 (chữ nội dung ≥ 44 px) ở poster; cỡ ở các ô z=1 giữ docs/04 ≥ 44 px cho nhãn chính, code 34 px (đã là mục mở chờ chủ kênh theo `production-lemo.md`).
2. **Phụ đề 2 dòng × 30 ký tự** thay vì "1 dòng/ngôn ngữ nowrap, rộng 1.500 px" của STYLE §4: bắt buộc theo quy tắc chuỗi (khung nội dung 720 px). Dải phụ đề rộng 720, không rộng 1.500.
3. **Khung đầu**: STYLE §6 khuyên "off-centre, cropped, close"; ở đây frame 0 là cảnh trung tâm, hiện trọn thông tin (quy tắc mở đầu của người dùng). Cận cảnh chỉ sau khi thông tin đã hiện trọn (B4, z=1,12).
4. **Cảnh lùi ra toàn tường** diễn ra sớm hơn "cuối tuyệt đối": lùi lúc 63,3 s, giữ poster từ 65,6 s (≈ 9 s trong tổng 77,3 s, kèm phần đẩy vào). Đây là cảnh duy nhất lùi, chọn vì kết luận cần chữ to và nằm ở tâm tường.
5. **Con dấu và ảnh**: con dấu `✗ thiếu kiểm quyền` xoay −6° và ảnh nghiêng nhẹ; mọi khối vẫn đối xứng quanh x=540 (producer đo bằng bounding box nét mực, `production-lemo.md`). Ở B5 hàng cuối (`deny by default` trái, `OWASP` phải) là bất đối xứng nội bộ nhưng cụm nằm trong x 180–900.
6. Vật in của ô tiếp theo nhìn thấy mờ ngoài dải nội dung (y < 250 hoặc > 1330) khi máy quay đang nghỉ; không có chữ cần đọc nằm ngoài dải nội dung.
7. **Rung máy (sửa sau QA, 2026-12-07):** bỏ rung tay liên tục (`hand=0`) để tâm nét mực giữ x=540 ≤ 1 px khi nghỉ. Cú giật 6 px khi con dấu đóng ở B4 là rung duy nhất của cả phim và là chỗ lệch có chủ ý duy nhất về tâm (vài khung, dập tắt trong ≈ 0,4 s); trong lúc máy quay chuyển ô (1,0 s), mọi khối dời khỏi 540 theo đường đi, đó là chuyển cảnh.

## Metadata đăng bài (nháp)

> Nháp của storyboarder; `publisher-prep` hoàn thiện thành `publish.md`. Bám nội dung đã fact-check; không có thống kê, vụ việc, tên công ty ngoài OWASP/NIST/MDN/RFC 9110 được nhắc có nguồn.

- **Tiêu đề:** Authentication khác Authorization thế nào?
- **Mô tả:**
  Đăng nhập đúng chưa có nghĩa là bạn được xem mọi thứ. Authentication xác định bạn là ai; authorization xác định bạn được làm gì, và việc kiểm quyền phải làm ở server trên từng request.
  Video dùng một demo Python nhỏ với dữ liệu giả để so sánh bản thiếu kiểm quyền và bản deny by default, rồi giải thích hai mã HTTP 401 và 403. Quy tắc owner/admin trong demo chỉ là ví dụ.
  Nguồn: RFC 9110 (§15.5.2, §15.5.4), OWASP Authorization Cheat Sheet, OWASP Top 10:2025 A01, NIST CSRC Glossary.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
- **Hashtag:** #authentication #authorization #baomat #python #laptrinh (và #Shorts chỉ cho YouTube)
- **Ghi chú chân mô tả:** dòng cuối là chân mô tả bắt buộc của series (`publish.md` mẫu SEC-01). Không thêm "tình huống giả định" (không phải tập EXP). Không dùng "top OWASP/phổ biến nhất" trong caption; chỉ nói "hạng 1 trong OWASP Top 10:2025 (A01)" nếu còn chỗ. Hiệu chỉnh thêm của publisher-prep: nhãn AI theo `docs/04` (giọng TTS).

## Ghi chú cho motion-producer

- **Điều kiện bắt đầu:** `fact-check: passed` (script v1.1). Chữ mới ở bảng trên cần delta fact-check (nhãn hộp `Client (giao diện giả)`/`Server`/`request`/`Xem`, thẻ `dữ liệu giả`, dấu ✓ ở B1) **trước hoặc song song** với dựng; trường hợp bị từ chối thì bỏ chữ đó, không đổi nghĩa.
- **Quy trình:** `production-lemo.md`: `align.py` → `prepare.py` (mốc "+x" ở bảng Beats chỉ là ước lượng) → `TREATMENT.md` (3 cấu trúc ứng viên + chọn; bảng 6 mục khác demo) → `film.js` → `mix.py` → `build.sh`. Chuỗi code/slip trên hình **tính bằng code** (`research/code/onscreen_snippet.py` có assert đối chiếu `snippet-output.txt`), không gõ tay; chuẩn hoá khoảng trắng theo mục "Chữ trên màn hình". Dòng `get_doc_sai(an,2) -> ghi chu Binh` và `get_doc(an,2) -> PermissionError` được ngắt thành hai dòng (nội dung ký tự không đổi), kiểm tra mỗi dòng ≤ 27 ký tự và vừa thẻ 600 px với `letterSpacing` ≠ 0.
- **Đo thật:** căn tâm x=540 bằng bounding box nét mực trên frame render cho: hook (frame 0), mỗi beat, outro; sai số ≤ 1 px; tâm poster z=0.5 tại (540, 960). Kiểm `camcheck.mjs`: không có khung nghỉ nào cắt chữ/ảnh cần đọc; `rescheck.mjs`: ảnh ≥ 1 px nguồn / px màn hình ở z lớn nhất (B4 z=1,12 không cắt ảnh nào).
- **Màu:** graphite = tên, quy tắc, khung bút; xanh = số xếp hạng (B8); đỏ chỉ ở vòng quanh `ghi chu Binh` (B1) và con dấu `✗` (B4); không có hai nhấn đỏ cùng lúc. ✗/✓ luôn kèm hình dạng, không dựa vào màu.
- **`status.yaml`:** cập nhật `stage: storyboard`, `tool: lemo-opuscar`. `vo.json` tổng 76,34 s, DUR phim ≈ 77,3 s, 24 fps.
- **Báo lại cho fact-check/scriptwriter (không thay đổi script):** (1) thẻ nguồn "NIST · OWASP" ở B2 đúng với S6/S5 (OWASP) và S7/S8 (NIST); (2) chữ B7 mới như liệt kê; (3) không có vấn đề kỹ thuật phát hiện thêm. `vo.json` ghi ASR nghe "Bình" thành "mình"/"trú" ở B1/B4 ("ghi chú của Bình"): người nghe cần kiểm "Bình" trong danh sách nghe của `publish.md`.
- **Việc còn mở:** xác nhận style chưa dùng ở 068–087; chọn/cấp license ảnh (R1); kiểm font Việt (R2).
