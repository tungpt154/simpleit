# Storyboard — 2026-121-swe15-memory-leak-trong-ung-dung

- **Công cụ:** Lemo-Opuscar, style `brick-toy` (bản 2D plan view, xem `video/TREATMENT.md` §1 về lệch khỏi STYLE.md 3D). Khổ 1080×1920, **24 fps** (ngoại lệ Lemo), MP4 H.264/AAC.
- **Lời đọc:** Hải Đăng (VieNeu), tạo bằng `scripts/tts/`; mốc thời gian `assets/audio/vo.vi/vo.json`, mốc từng từ `video/words.json`. Script đã pass fact-check ở v2 (xem `fact-check.md`).
- **Ví dụ giả định:** huy hiệu "Ví dụ giả định" cố định trên màn hình, giữa trục x=540, từ khung 0 đến hết nhịp 9 (suốt thời gian hiện code), không trượt theo cú whip.
- **Căn giữa:** mọi khung tiêu đề, thẻ, phụ đề, outro căn tâm nét mực x=540 (kiểm bằng `tools/check_center.mjs` trên mọi khung và đo lại trên mp4). Không có lệch có chủ ý.
- **Lệch kích thước ghi để QA:** code 30 px (Inconsolata) trong thẻ rộng 744 px (x 168–912): dòng 47 ký tự không vừa thấp hơn; chữ nằm trong x 180–900, chỉ nền thẻ vượt 12 px mỗi bên. Phụ đề 40 px (như các tập Lemo trước, mục mở chờ chủ kênh). Mọi nhãn ≥ 30 px. Font chữ Việt: Nunito (sau QA; Fredoka vẽ sai dấu chồng).

## Chữ trên màn hình (cột N = chữ MỚI so với script, cần delta fact-check)

| Nhịp | Chữ / hình | Nguồn trong script | N |
|---|---|---|---|
| 1 | "Có GC vẫn tăng" / "bộ nhớ?" (hai dòng của thẻ tiêu đề) | nhịp 1 on-screen "Có GC vẫn tăng bộ nhớ?" | không |
| 1–9 | huy hiệu "Ví dụ giả định" | nhịp 1 on-screen; ràng buộc fact-check #2 | không |
| 1 | khay gạch tự đầy dần (hình, không chữ) | nhịp 1 visual "Khối gạch xếp dần" | không |
| 2 | code 4 dòng `profile_leaky` (nguyên văn, do `onscreen_leak.py` sinh) | nhịp 2, `research/code/demo.py` | không |
| 2 | nhãn `cache_global` trên khay | tên biến trong code nhịp 2 | không (định danh có trong code) |
| 3 | "Không còn truy cập được → thu hồi" ; "Còn truy cập được → giữ lại" (mỗi thẻ ngắt thành 2 dòng, đặt thành hai cột đối xứng quanh x=540) | nhịp 3 on-screen | không |
| 3 | nhãn `cache_global` dưới gạch "gốc" đen; dây nối / dây đứt, vòng xanh quanh gạch được giữ | nhịp 3 visual "Gạch có dây nối vào gốc" | không (nhãn lặp định danh) |
| 4 | "1000" → `gc.collect` → "1000" ; "2000" | nhịp 4 on-screen (số do code sinh: 1000/1000/2000) | không |
| 4 | khay 48 gạch rồi 96 gạch (minh hoạ tỉ lệ 1:2, mỗi viên không đại diện số mục chính xác, không có nhãn) | nhịp 4 | N-hình: minh hoạ |
| 5 | "Còn cần" ; "≠" ; "còn truy cập được" | nhịp 5 on-screen "Còn cần ≠ còn truy cập được" | không (tách thành hai thẻ) |
| 6 | `tracemalloc` ; "snapshot trước" ; "snapshot sau" ; `compare_to` | nhịp 6 on-screen "tracemalloc: snapshot trước / sau → compare_to" | không (tách thành thẻ) |
| 6 | hai cột gạch (12 viên so với 2 viên), không số byte | nhịp 6 "tăng nhiều hơn hẳn" (assert D1 > 5×) | N-hình: tỉ lệ minh hoạ, 12:2 = 6:1, chỉ là hình |
| 6 | nhãn dưới hai cột: "không giới hạn" ; "có giới hạn" | VO nhịp 6 ("cache không giới hạn … cache có giới hạn") | **N: nhãn mới trên hình** |
| 7 | code 3 dòng `@functools.lru_cache(maxsize=128)` … (nguyên văn, do `onscreen_leak.py` sinh) | nhịp 7, `demo.py` | không |
| 7 | "2000 → 128" | nhịp 7 on-screen | không |
| 7 | khay đầy, gạch cũ bị đẩy ra, gạch mới vào (hình) | nhịp 7 visual "Khối gạch bị đẩy ra" | không |
| 8 | "Theo mình:" / "cache nên có giới hạn" (hai dòng của thẻ vàng) | nhịp 8 on-screen "Theo mình: cache nên có giới hạn" | không (đúng nhãn OPINION) |
| 8 | khay có hàng rào đỏ (hình) | nhịp 8 | không |
| 9 | "Không cần nữa" ; "+" ; "còn tham chiếu" ; "=" ; "leak" | nhịp 9 on-screen "Không cần nữa + còn tham chiếu = leak" | không (tách thành thẻ) |
| 10 | "Follow kênh và ấn thích để không bỏ lỡ video mới!" (gõ theo từng từ) | `series/dinh-sinh/outro.vi.txt` | không |
| 10 | "Giọng đọc tạo bằng TTS (AI)" | nhãn cố định của chuỗi | không |

**Tóm lại cho delta fact-check:** chỉ có **một** nhãn chữ mới: "không giới hạn" / "có giới hạn" dưới hai cột ở nhịp 6 (lặp lại cụm của VO nhịp 6). Không có số mới, không có đơn vị byte.

## Nhịp (thời gian thực xem `video/timeline.json`)

| # | Cảnh | Chuyển động chính |
|---|---|---|
| 1 | Hook: thẻ tiêu đề, huy hiệu, khay 8 hàng | gạch rơi vào khay liên tục (mở đầu đã có 16 viên) |
| 2 | Code `profile_leaky`, khay `cache_global` | mỗi "người dùng mới" một viên rơi; dòng 3 sáng |
| 3 | Hai làn: bị gạt đi / được giữ | gạch không dây trượt đi và mờ; gạch có dây có vòng xanh |
| 4 | 1000 → gc.collect → 1000 / 2000 | vạch vàng quét khay, gạch vẫn ở lại; khay đầy gấp đôi |
| 5 | Còn cần ≠ còn truy cập được | tấm vàng ≠ đập xuống |
| 6 | tracemalloc / snapshot / compare_to / hai cột | hai thẻ hiện lần lượt, hai cột gạch mọc |
| 7 | Code `lru_cache(maxsize=128)`, khay | gạch cũ bị đẩy ra, đỏ thay xanh; thẻ `2000 → 128` |
| 8 | Ý kiến | thẻ vàng nảy; hàng rào đỏ vẽ quanh khay |
| 9 | Tóm lại | ba thẻ xếp, "leak" đập xuống, đống gạch |
| 10 | Outro | ba gạch ghép, Follow gõ từng từ, nhãn TTS, kéo ra ×0,8 |
