# Storyboard — 2026-017-ds17-bang-gia-noi-doi

- **Tập:** ds17 "Bảng giá nói dối" (tập 17/30) · `script.vi.md` **v2.1** (nhịp 7 "Trong hệ thống"; thay đổi duy nhất so với v2 đã qua fact-check) · fact-check `passed` (v2, 2026-10-26; changelog 2026-10-29). Chỉ bản **vi** (EN tạm dừng), nhưng mọi chữ vẫn là biến (`video/story.js` → `TXT`).
- **Công cụ chính:** `lemo-opuscar`, style `dong-ho` (`brand/styles/dong-ho/`), 1080×1920, **24 fps** (ngoại lệ Lemo, `docs/04`). Cấu trúc như ds11/ds13/ds16: mặt trước (chuyện làng) → **lật 2D sang mặt sau** (Engineering, giấy dó, mực chàm, một điểm đỏ) → lật về mặt trước (câu kết) → teaser → đuôi (disclaimer + outro). Hyperframes/Remotion: không dùng.
- **Thời lượng — dựng từ `vo.json` MỚI** (voice Thanh Bình, gap 0.3s, `total` 79.62s): 14 nhịp + nhịp `outro` (nhịp 15). Nhịp 14 hết **76.70s**; gap 0.6s; outro **77.30–79.62s**; đuôi thêm 2.59s → hình hết **82.208s = frame 1973**. `vo.json` khớp từng ký tự cột VO của script v2.1 (đã so bằng mã, 14/14 nhịp; nhịp 15 = `outro.vi.txt` nguyên văn; `tts_text` = `text`).
- **Mốc con** của từng cảnh lấy từ `ffmpeg silencedetect` (khoảng lặng thật) + `tools/align.py` (faster-whisper chỉ để lấy mốc thời gian từ, không dùng chữ nghe được) — ghi trong `video/story.js` (`Q`). **Chưa kiểm bằng tai.**
- **Mõ: đúng MỘT lần, 33.62s** (frame 807), lúc lật mặt sau, trong gap nhịp 6→7 (33.50–33.80). Mọi tick/cộp/đóng dấu dùng woodblock hoặc foley.
- **Nhạc/SFX:** đàn tranh, sáo (flute thay thế), woodblock, chiêng nhỏ, foley tổng hợp (giấy, phấn/bút lông, bước chân, xu, cát/giọt). Nhạc thấp hơn VO ~8 dB, −14 LUFS, TP ≤ −1 dBTP.
- **Luật áp dụng:** không vàng phủ rộng (vàng chỉ ở dải đất hẹp, màu nhân vật, và một mảng nhỏ ≈100×80px dưới con số "ngả vàng" ở B9/B10); chữ mặt trước không xuyên mặt sau (ghost chỉ là hình, không chữ); phụ đề ≤ 2 dòng, ≤ 66 ký tự; chữ mặt sau ≥ 44px; **không số liệu, không tên sản phẩm** — số duy nhất trên hình: `5.000`; giá = vạch (tally), không chữ số; nội dung kỹ thuật đúng như script đã fact-check, không thêm khẳng định.
- **Safe zone:** trên 250, dưới 450 (phụ đề tâm ≤ y 1400), phải 180 (nội dung quan trọng x ≤ 900), trái 60. Bài học QA ds16 áp dụng: bong bóng/hàng người không vượt x 900; không khung trống > 1s ở mặt sau (mỗi nhịp mặt sau có hình mới ≥ mỗi ~1.5s); hàng lặp không đếm được (hàng mũi tên vào kho tràn mép trái); biểu tượng bao gạo không dùng cạnh vạch giá (giá chỉ là vạch).

## Lưới thời gian (từ `vo.json`; frame = round(giây × 24))

| Nhịp | VO bắt đầu | VO kết thúc | Frame | Mặt |
|---|---|---|---|---|
| B1 | 0.00 | 2.40 | 0–58 | trước (tờ H) |
| B2 | 2.70 | 8.22 | 65–197 | trước (tờ S) |
| B3 | 8.52 | 11.48 | 204–276 | trước (tờ V) |
| B4 | 11.78 | 17.46 | 283–419 | trước (tờ D, chia đôi) |
| B5 | 17.76 | 23.20 | 426–557 | trước (tờ C, hai tầng) |
| B6 | 23.50 | 33.50 | 564–804 | trước (tờ G, hai ô) |
| *lật + mõ* | 33.44–33.94 | | 803–814 | |
| B7 | 33.80 | 38.60 | 811–926 | sau |
| B8 | 38.90 | 43.22 | 934–1037 | sau |
| B9 | 43.52 | 46.72 | 1044–1121 | sau |
| B10 | 47.02 | 53.34 | 1128–1280 | sau |
| B11 | 53.64 | 63.16 | 1287–1516 | sau |
| B12 | 63.46 | 70.82 | 1523–1700 | sau |
| *lật về* | 70.76–71.26 | | 1698–1710 | |
| B13 | 71.12 | 74.08 | 1707–1778 | trước (tờ K) |
| B14 teaser | 74.38 | 76.70 | 1785–1841 | trước (tờ T) |
| *wash* | 76.70 | 77.30 | | giấy trắng |
| B15 outro + đuôi | 77.30 | 79.62 (hình hết 82.21) | 1855–1973 | giấy trắng + ấn |

## Beats

| Beat | Thời gian | Hình (nhân vật từ `cast.md`) | Chữ trên hình (biến) | Phụ đề (nguyên văn `vo.json`, cắt ở dấu câu) | Âm thanh |
|---|---|---|---|---|---|
| **B1 hook** | 0–2.40 | **Bà Hai** (`baHai`) đếm xu ở quầy; sau lưng là bảng giá ở cổng chợ (4 vạch). Xu (`coinStack`) hiện 0.55; **mũi tên đỏ chỉ xuống** cạnh xu ở "lỗ" (1.90). Bà Hai không đổi mặt được (nhân vật cố định): "cau mày" thay bằng xu + mũi tên đỏ. | `hook_text` "BÁN ĐÚNG GIÁ BẢNG / vẫn lỗ" | `sub_b1` | nốt đàn tranh, tiếng chợ, xu |
| **B2** | 2.70–8.22 | Làng 5.000 người: kho (trái), chú Tào thong thả (`chuTao`), bảng giá (phải) có 5 người xem (`danNonLa`) hiện lần lượt; cửa kho vắng. | `village_head` "LÀNG ĐÌNH SINH / 5.000 người" | `sub_b2a–c` | gió luỹ tre, bước chân |
| **B3** | 8.52–11.48 | **Lịch tre** (6 thanh, lật xanh từng thanh) bên trái; bảng giá bên phải **đứng yên 4 vạch**. | `calm_head` "GIÁ ÍT ĐỔI / bảng gần như luôn đúng" | `sub_b3a–b` | tick khi lật |
| **B4** | 11.78–17.46 | **Chia đôi khung:** trái = kho, chú Tào, **sổ kho** (4 vạch → gạch → 7 vạch, bút lông); phải = cổng + bảng **vẫn 4 vạch**; mặt trời ở giữa trên (buổi sáng). | nhãn `Kho: giá mới` (14.25), `Bảng: giá cũ` (16.2) | `sub_b4a–c` | phấn/bút, giấy |
| **B5** | 17.76–23.20 | **Hai tầng:** trên = kho, chú Tào, bà Hai lấy bao gạo, **sổ nợ 7 vạch** (giá mới), lịch tre nhỏ (cuối tháng); dưới = bảng cũ 4 vạch, quầy, bà Hai (chuyển xuống ở 20.55), một khách, **xu** (1→3→1), **mũi tên đỏ chỉ xuống** (22.6, "lỗ"). | `debt_head` "KHO TÍNH GIÁ MỚI / bà bán giá cũ" | `sub_b5a–d` | xu, bước chân |
| **B6** | 23.50–33.50 | **Hai ô nhỏ:** ô 1 = gà gáy + mặt trời, tay + giẻ xoá bảng (4 vạch bớt dần), kho nhỏ + mũi tên chép lại; ô 2 = kho, **Cam chạy** (`cam`) ra cổng, xoá dòng giá; **góc bảng "chép giờ Thìn"** (29.55); cuối nhịp Cam chạy lại hai lượt. | nhãn ô `1. Xoá theo giờ`, `2. Kho đổi → xoá ngay`; góc bảng `chép giờ Thìn`; slip nghiêng `cái giá: chạy nhiều hơn` (31.55) | `sub_b6a–e` | gà (tick), bước chân, bút |
| **lật** | 33.44–33.94 | Lật 2D: co `scaleX` 1→0 (33.44–33.62), **mõ 33.62**, mở mặt sau (33.64–33.94). Tờ tranh B6 chỉ hiện mờ xuyên (8%, không chữ), tắt trước 36.2. | | | giấy lật + **mõ (1 lần)** |
| **B7** | 33.80–38.60 | Mặt sau: ô **Cache** (biểu tượng bảng giá, dòng 4 vạch cũ) và ô **Database** (biểu tượng kho, 7 vạch mới), mũi tên nét đứt (bản sao) Database→Cache; **dấu ✗ đỏ** (điểm đỏ duy nhất) trên dòng cũ ở Cache (37.2). | plaque `inval_head` "CACHE / INVALIDATION"; nhãn mono `Cache`, `Database` | `sub_b7a–b` | ấn, tick |
| **B8** | 38.90–43.22 | Thẻ trích dẫn (wash từ B7): câu tiếng Anh in nghiêng; dòng "— thường được cho là của Phil Karlton"; dòng nguồn. Không đổi chữ nguồn S4. | `quote_en`; `quote_by`; "Nguồn: Martin Fowler, TwoHardThings" | `sub_b8a–b` | giấy, slip |
| **B9** | 43.52–46.72 | Lại hai ô: dòng 4 vạch trong Cache **ngả vàng** (mảng nhỏ), mũi tên "trả ra" sang phải; **vòng đỏ** quanh dòng cũ (45.85). | plaque `stale_head` "stale data / = dữ liệu cũ" (từ 45.70) | `sub_b9` | giọt, tick |
| **B10** | 47.02–53.34 | Ô Cache + **đồng hồ cát** (cạn ở 48.7–49.6, dòng thành nét đứt mờ); **thanh trượt** TTL: bên trái "ngắn" + hàng mũi tên đi xuống kho tràn mép trái; bên phải "dài" + bảng con số ngả vàng. | plaque `ttl_head` "TTL"; nhãn `ngắn`, `dài`, `Cache` | `sub_b10a–c` | cát, tick |
| **B11** | 53.64–63.16 | **(a)** Cache | Database: mũi tên ghi vào Database (4 → gạch → 7 vạch), rồi **✗ đỏ** xoá dòng ở Cache (đổi thành ✗ mực ở 58.0); **(b)** một mũi tên ghi **đỏ** tách đôi vào Cache và Database (cùng 7 vạch), **đồng hồ cát** giữa hai ô (ghi chậm hơn). | mono `invalidate on write`, `write-through`, `Cache`, `Database` | `sub_b11a–g` | bút, tick, cát |
| **B12** | 63.46–70.82 | Hai ô: hai mũi tên chen nhau vào Cache; chip đúng thứ tự `sửa kho trước, xoá cache sau`; **thứ tự sai:** xoá dòng Cache → Database còn cũ → dòng cũ **chép ngược** lên Cache → Database mới 7 vạch, dòng Cache cũ bị **gạch đỏ** (70.05). | plaque `differs_head` "KHÁC VỚI LÀNG"; chip `differs_chip` | `sub_b12a–e` | tick, "cộp" trầm |
| **lật về** | 70.76–71.26 | Lật ngược 2D; mặt sau thu lại trước 71.0. | | | giấy lật |
| **B13** | 71.12–74.08 | Tờ K: kho, chú Tào, khách; **Cam chạy** từ kho ra cổng; bảng **7 vạch**, góc "chép giờ Thìn"; **cartouche đỏ son** 2 dòng thay phụ đề; **ấn đỏ** góc trái-trên (73.15, "dấu đỏ góc tranh"). | `closing_line` (2 dòng) | (cartouche) | đàn tranh đầy, ấn |
| **B14 teaser** | 74.38–76.70 | Trượt sang tờ T: kho **to** (≈300px rộng), cổng + bảng to; **tay + giẻ xoá bảng** (vạch mất dần), **cả chợ** (6 người) quay về phía kho, **mũi tên đỏ** chỉ về kho. | plaque `next_ep` "TẬP SAU / Bảng vừa xoá, cả chợ ùa vào kho" | `sub_b14` | sáo hẫng, bước chân |
| **wash** | 76.70–77.30 | Tranh rút về giấy trắng. | | | im gần hết |
| **B15 outro + đuôi** | 77.30–82.21 | Giấy trắng, **ấn đỏ** giữa khung + **plaque miễn trừ** hiện **cùng lúc** câu outro (77.30), giữ tới hết. | `disclaimer_fiction`, `disclaimer_tts`, `outro_line` | `sub_outro` (nguyên văn `outro.vi.txt`) | một nốt đàn tranh, rồi im |

Chữ được phép trên hình = các biến trong `video/story.js` (`TXT`) + phụ đề; mọi chuỗi có trong cột On-screen/Visual của script hoặc VO. Dấu ✗, →, ↔, vạch, ấn, mũi tên đều là hình vẽ.

## Teaser (B14)
To và rõ: kho mái ≈300px, cổng + bảng ≈230px rộng, tay xoá bảng, đám đông quay về kho, mũi tên đỏ. Khớp tập 18 ("Bảng vừa xoá, cả chợ ùa vào kho").

## Nhân vật và prop dùng
`baHai` (B1, B5), `chuTao` (B2, B4, B5, B13), `danNonLa` (B2, B5, B13, B14), `cam` (B6, B13 — chạy; **lưu ý:** bible §3 ghi Cam "tập 1–8", dùng làm người chạy là lựa chọn của tôi, đổi được). Prop mới trong `video/props17.js`: `bang17`, `cong17`, `lichTre17`, `gaGay17`, `gie17`, `soKho17`, `slider17`, `mui17`. Dùng lại: `props16` (khung, bảng, cổng, ô sơ đồ, đồng hồ cát), `props9–13`.

## Điểm chưa chắc / cần người xem
1. **Phát âm TTS (cần nghe):** nhận dạng giọng nói nghe nhầm ở "Khác với làng" ("Cao với lăng"), "bảng giá" nhịp 13 ("Mạng giá"), "stale data" ("Steal Data"), "Phil Karlton" ("Phil Caldone"), "ngay" (ngày), "xoá" (xóa). Đây là các chỗ cần tai người; thuật ngữ nằm trong `pronunciation.tsv` (ok, chưa ear-ok).
2. Hook B1: bà Hai không "cau mày" được (mặt nhân vật cố định); hook dựa vào xu + mũi tên đỏ + câu nói.
3. B13: bảng vẽ 7 vạch (tươi) — minh hoạ, không thêm khẳng định.
4. Chữ góc bảng "chép giờ Thìn" cỡ 40px (mặt trước, không phải phụ đề/mặt sau).
5. Cam chạy cho "cử người chạy ra" (xem trên).

## Metadata đăng bài (nháp)
> `publisher-prep` hoàn thiện thành `publish.md`. Chỉ bản VI. Không số liệu, không tên sản phẩm. Hashtag không dấu.

- **Tiêu đề:** Cache invalidation là gì? Chuyện bảng giá ở cổng chợ (Chuyện làng Đình Sinh #17)
- **Mô tả:**
  ```
  Bà Hai bán đúng giá trên bảng mà vẫn lỗ. Làng Đình Sinh có năm nghìn người; từ hôm có tấm bảng ở cổng chợ, chẳng ai phải vào kho hỏi giá nữa. Giá ít đổi thì bảng gần như luôn đúng. Rồi giá đổi trong một buổi sáng: kho đã sửa sổ, ngoài cổng chợ bảng vẫn con số hôm qua. Làng bàn ra hai cách: mỗi sáng xoá bảng chép lại từ kho, hoặc kho đổi giá thì cử người chạy ra xoá dòng ấy ngay. Bảng càng tươi, người càng phải chạy nhiều.
  Trong hệ thống, đây là cache invalidation: làm cho bản sao trong cache khỏi nói chuyện cũ. Dữ liệu đã cũ mà vẫn được trả ra gọi là stale data. Cách thứ nhất là TTL: hết hạn sau một khoảng thời gian, ngắn quá thì cứ phải vào kho, dài quá thì bảng cũ lâu. Cách thứ hai: ghi vào kho trước rồi xoá mục trong cache (invalidate on write); nếu muốn ghi kho và sửa bảng trong cùng một lần thì đó là write-through: tươi ngay nhưng ghi chậm hơn. Khác với làng ở chỗ: máy làm rất nhiều việc cùng lúc nên thứ tự cũng quan trọng; xoá bảng trước khi sửa kho, giá cũ có thể bị chép lại ngay.
  Bảng giá nhanh hơn kho. Nhưng kho mới là nơi nói thật.
  Chuyện làng Đình Sinh, tập 17/30. Tập sau: Bảng vừa xoá, cả chợ ùa vào kho.

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
  ```
- **Hashtag:** #chuyenlangdinhsinh #cache #caching #systemdesign #kysuphanmem #hocit
- **Ghi chú nền tảng:** theo `series/dinh-sinh/publish-notes.md` (Facebook Reels bật khai báo AI; TikTok bật nhãn AI; YouTube trả lời trung thực nếu được hỏi). Con người đăng.
- **Minh hoạ/hư cấu:** năm nghìn người, "cả tháng mới đổi giá", bà Hai, chú Tào, sổ nợ, số vạch giá (ASSUMPTION). Câu "two hard things": chỉ nói "thường được cho là của Phil Karlton" (S4). Câu kết là `OPINION` (câu kết series, đúng kỹ thuật [S2]).
- **Ảnh bìa:** khung ≈ 1.2s (plaque "BÁN ĐÚNG GIÁ BẢNG / vẫn lỗ", bà Hai, xu, bảng giá).
