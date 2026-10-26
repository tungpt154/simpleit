# Storyboard — 2026-001-ds01-tin-nhan-qua-truong-lang

- **Tập:** ds01 "Tin nhắn phải đi qua trưởng làng" · script `script.vi.md` v2.1 (fact-check `passed`)
- **Công cụ chính:** `lemo-opuscar`, style `dong-ho` (`brand/styles/dong-ho/`), 1080×1920, **24 fps** (quyết định của user). Lý do: tập mở đầu series, câu chuyện làng bằng tranh khắc gỗ; ma trận `docs/06-tooling.md` xếp "phim ngắn có phong cách nghệ thuật / mở đầu series" cho Lemo. Engine và bộ nhân vật đã dựng: `demo/print.js`, `kit.js`, `cast.js`, `pages.js`.
- **Thời lượng:** VO thật **74.94s** (`assets/audio/vo.vi/vo.json`, giọng Thanh Bình, gap 0.3s giữa các nhịp) + đuôi 4.0s (ấn đỏ + dòng miễn trừ) = **78.94s → khoá 79.0s = 1896 frame** (v1; sau khi đổi "chè"→"trà": VO 75,18 s + 4,0 s → **79,25 s = 1902 frame**). Timeline giấy 94s của script bị bỏ; cột "giấy" chỉ để đối chiếu.
- **Nhạc / SFX:** đàn tranh (mẫu thật, CC0 theo STYLE §7), sáo (flute thay thế, không phải sáo trúc thật), mõ/woodblock, chiêng nhỏ, foley giấy/gỗ. Không dùng nhạc có bản quyền. Ghi license từng mẫu vào `assets/LICENSES.md`. Mix: nhạc thấp hơn VO ~8 dB, ambience ~4 dB, −14 LUFS, true peak ≤ −1 dBTP, `mux.sh` grain 0.
- **Giọng đọc:** TTS VieNeu-TTS v3 Turbo, Thanh Bình (`series/dinh-sinh/voice.md`). Đặt file VO tại 0.00s; **không** cắt hay giãn VO. Mọi thời điểm tính từ `start` trong `vo.json`.
- **Nhãn bắt buộc:** dòng "làng hư cấu" + ghi chú TTS hiện trên video ở đuôi (xem B15). Chân mô tả đầy đủ và nhãn AI từng nền tảng do `publisher-prep` làm theo `series/dinh-sinh/publish-notes.md` (Facebook Reels bật khai báo AI; TikTok bật nhãn AI cho tới khi xác minh).

## Quy ước dựng (áp cho mọi nhịp)

**Safe zone (docs/04, bảo thủ):** trên 250px, dưới 450px (chữ/khung chính không xuống dưới y=1470), phải 180px (không đặt gì quan trọng ở x>900), trái 60px. Cột an toàn cho chữ: **x 100–900** (tâm x=500).

```
y=0    ┌──────────────────────────────┐
       │ (UI nền tảng, bỏ trống)      │
y=250  ├──────────────────────────────┤
       │ PLAQUE TIÊU ĐỀ  y 260–410    │  ← 1 chỗ cố định cho mọi plaque
y=420  │                              │
       │ TRANH / SƠ ĐỒ   y 420–1320   │  ← nhân vật, mặt đất, nhãn
y=1320 │                              │
y=1340 │ PHỤ ĐỀ cartouche y 1340–1460 │  ← tâm ≤ y 1400, rộng ≤ 800
y=1470 ├──────────────────────────────┤
       │ (UI nền tảng, bỏ trống)      │
y=1920 └──────────────────────────────┘
```

- **Phụ đề cháy:** cartouche kem `#f4eed9`, viền đôi, ấn đỏ nhỏ bên trái, Noto Serif 600. STYLE nói ≈40px, `docs/04` đòi chữ nội dung ≥44px → **dùng 44px** (≈33 ký tự/dòng, tối đa 2 dòng, B10 tối đa 3). Chữ đúng nguyên văn lời đọc trong `vo.json`. In vào bằng reveal mask 0.3s, tắt bằng fade. Thời gian giữ: ≥ max(1.8s, nói + 0.6s) khi đứng một mình; khi mẩu sau nối ngay thì thay thẳng (nhận xét ở B1, B10).
- **Thời điểm trong nhịp ("≈")** ước theo tỉ lệ âm tiết trong từng nhịp, vì `vo.json` chỉ có mốc theo nhịp, không theo từ. **Trước khi dựng: chạy căn chỉnh từ (forced alignment/Whisper) lên VO để lấy mốc từng từ**, hoặc nghe và chỉnh tay. Mốc bắt đầu/kết thúc nhịp (cột "VO") là chính xác.
- **Chuyển cảnh nằm trong khoảng gap 0.3s** giữa hai nhịp VO khi có thể: bắt đầu ở lúc nhịp trước hết, hình mới ổn định trước hoặc ngay khi VO nhịp sau bắt đầu.
- **Nhịp chuyển động:** nhân vật/thiên nhiên 8 fps (bước 3 frame), camera 24 fps (từng frame), nước/mưa 12 fps. Phần lớn khung tĩnh, mỗi cảnh 1–2 chuyển động nhỏ. Mỗi chuyển động "đọc" cần giữ ≥ ~1s. Reveal in: ~0.3s, quét chéo, trượt 5–6px vào khớp. Plaque rơi vào (fade + trượt ngắn); ấn "đóng" (scale 1.35 → 1 trong 0.2s).
- **Màu khăn đội đưa tin (đỏ/vàng/xanh/đen/trắng)** chỉ dành cho năm người đó; không đặt thêm người khăn màu tương tự cạnh họ. Lưu ý `danNonLa` có khăn đỏ ở hông, `danQuaiThao` có yếm đỏ: **không cho dân làng vào cảnh có đủ đội đưa tin (B7 nửa sau, B14)** trừ khi lùi xa và nhỏ.
- **Không lồng chữ vào hình (tái dùng song ngữ):** mọi chữ là biến (xem bảng cuối). Cuộn giấy, bảng, cổng chỉ dùng hình ảnh (sóng = đê, bông lúa = mùa); nhãn chữ đi bằng plaque nhỏ là biến. Con ấn chỉ có hình (mái nhà hai cột), không chữ.
- **Số liệu:** 50 / 200 / 1.000 là minh hoạ (`ASSUMPTION`). Không thêm con số, benchmark, đơn vị nào khác lên sơ đồ; đồng hồ/thang đo không có số.
- **Lật sang mặt sau:** lật phẳng 2D (co `scaleX` 1→0 rồi mở ra mặt sau phản chiếu, mép giấy dày vài px, không phối cảnh) để không phạm "no 3D flips" của STYLE §6. Xem điểm chưa chắc #3.

## Lưới thời gian (theo `vo.json`, cập nhật 2026-10-26: nhịp 3 "uống trà" dài 3,60 s)

> **Mọi mốc con và mốc trong các bảng bên dưới là giờ VO cũ (v1).** Từ B4 trở đi cộng **+0,24 s**; B3 giãn từ 3,36 s lên 3,60 s (mốc con B3 đã đo lại: nghỉ 10,12–10,33 và 10,96–11,43). Nguồn mốc chính thức là `video/story.js` (`warp()`); tổng VO 75,18 s, đuôi 4,0 s, phim 79,25 s = 1902 frame.

| Nhịp | VO bắt đầu | VO kết thúc | Frame (24fps) bắt đầu | Giấy (script) |
|---|---|---|---|---|
| B1 | 0.00 | 2.16 | 0 | 0–3 |
| B2 | 2.46 | 9.18 | 59 | 3–11 |
| B3 | 9.48 | 13.08 | 228 | 11–17 |
| B4 | 13.38 | 17.62 | 321 | 17–26 |
| B5 | 17.92 | 25.28 | 430 | 26–38 |
| B6 | 25.58 | 32.86 | 614 | 38–50 |
| B7 | 33.16 | 36.60 | 796 | 50–55 |
| B8 | 36.90 | 41.94 | 886 | 55–63 |
| B9 | 42.24 | 49.52 | 1014 | 63–72 |
| B10 | 49.82 | 54.14 | 1196 | 72–77 |
| B11 | 54.44 | 58.92 | 1307 | 77–82 |
| B12 | 59.22 | 67.30 | 1421 | 82–86 |
| B13 | 67.60 | 72.40 | 1622 | 86–91 |
| B14 | 72.70 | 75.18 | 1745 | 91–94 |
| B15 (đuôi, không VO) | 75.18 | 79.18 | 1804 | — |

Nhịp B1–B6 là **mặt trước** (tranh làng), B7–B12 là **mặt sau** (Engineering), B13–B14 lại là mặt trước, B15 là tờ giấy trắng + ấn.

## Beats

Cột "Thời gian" = mốc VO thật; mốc con (≈) xem ghi chú ở trên. "Biến" là khoá trong bảng biến cuối file.

### Mặt trước

| Beat | Thời gian | Visual | Chuyển động / camera | Text overlay (biến) | Vị trí | Âm thanh |
|---|---|---|---|---|---|---|
| **B1 hook** | 0.00–2.16 | Một tờ tranh: hàng người uốn chữ S quanh luỹ tre (3 tầng, mỗi tầng 4–5 người: `danNonLa`, `danQuaiThao`, `beHaiBui`, tay cầm thư) dẫn tới cổng nhà cụ Bá ở góc trên-trái, cụ Bá (`cuBaSeated`) nhỏ ở cửa. Nhìn không tiếng vẫn hiểu "xếp hàng chờ". | Khung 0 đã có nét đen; các khối màu vàng/đỏ/xanh vào khớp 0.0–0.7s (in từng khối). Sau đó đẩy chậm 100%→110% về phía cổng (24 fps). Người trong hàng bước 8 fps, vài người nhích về trước. | Plaque `hook_text` (Alfa Slab hoa, 2 dòng) rơi vào ở 0.3s; ấn đóng ở 0.6s. Phụ đề `sub_b1a` 0.0–2.45 | Plaque y 260–410; phụ đề y 1340–1460; hàng người trong y 450–1300 | Mở bằng im lặng ngắn 0.0–0.15s, rồi một nốt đàn tranh; tiếng giấy quét khi khối màu vào; ấn đóng: thump thấp. Nhạc vào rất nhỏ. |
| **B2** | 2.46–9.18 | Cùng tranh rồi trượt ngắn sang tờ 2: sân trước nhà cụ Bá, cụ ngồi chiếu (`cuBaSeated`, chén trà), mái đình/cây đa phía sau, vài dân làng nhỏ. Một người (`danNonLa`) cúi thì thầm vào tai cụ, cụ quay sang người thứ hai (`danQuaiThao`). | Trượt phải→trái 0.3s ở gap 2.16–2.46, rồi khoá khung. Sau 5.0s đẩy chậm về cụ Bá (100→108%). Thì thầm: người A cúi/đứng thẳng bước 8 fps; hơi nước chén trà 8 fps. Sơ đồ nhỏ in từng ô: ô A ≈6.3, ô cụ Bá ≈7.7 (lúc nói "cụ Bá"), ô B ≈8.4, mũi tên in theo. | Cartouche `title_village` ("Làng Đình Sinh · 50 người") in vào ≈2.7 và giữ tới 9.18. Sơ đồ `diag_a` → `diag_chief` → `diag_b` ≈6.3–8.9. Phụ đề `sub_b2a` 2.46–4.9, `sub_b2b` 5.0–7.4, `sub_b2c` 7.4–9.6 | Cartouche y 260–400. Sơ đồ ngang y 1100–1280 (3 ô biểu tượng, rộng ≤ 700, tâm x=500). Phụ đề y 1340+ | Gió luỹ tre + gà gáy xa nhỏ; đàn tranh giữ ostinato nhẹ; "tách" gỗ nhẹ mỗi ô sơ đồ hiện. |
| **B3** | 9.48–12.84 | Cùng tờ, cụ Bá lớn hơn ở giữa-dưới, tay nâng chén trà, hơi nước bốc. Hai người dân: một người rời khung trái, một người tới từ phải. Nhàn nhã. | Khoá khung; kéo ra nhẹ 108→104%. Hơi nước 8 fps; hai người bước 8 fps. | Plaque `head_50` ("50 người — không vấn đề") thay cartouche tại ≈9.5 (vị trí cũ). Phụ đề `sub_b3a` 9.48–11.3, `sub_b3b` 11.3–13.1 | Plaque y 260–400 | Ấm, nhịp mõ thưa. |
| **B4** | 13.14–17.38 | Cùng bố cục, hàng đợi dài ra thành 6–7 người (200). Chén trà nguội: **không** còn hơi nước. Cụ Bá quay trái/phải như con lắc. Bên cạnh chiếu: hai cuộn giấy có hình sóng (đê) và bông lúa (mùa), phủ bụi (chấm giấy lấm tấm 8 fps). | Cụ Bá xoay đầu liên tục (8 fps); hàng đợi nhích; khoá khung, lùi nhẹ 104→100%. Cuộn giấy bụi hiện ở ≈16.1 (lúc "Việc làng đành để đấy"). | Plaque `head_200` ("200 người — cụ chỉ còn chuyển tin") ≈13.2. Nhãn nhỏ `scroll_dike`, `scroll_harvest` cạnh cuộn ≈16.3. Phụ đề `sub_b4a` 13.14–16.0, `sub_b4b` 16.1–17.6 | Plaque y 260–400; cuộn giấy tầng thấp x 130–420, y 1050–1250 | Mõ gõ nhanh hơn một chút; tiếng thở dài sáo (slide xuống) ở ≈16.1. Bỏ ostinato ấm. |
| **B5** | 17.68–25.04 | Một tờ chia 3 dải dọc: trên (y 430–720) bà Hai (`baHai`) đứng chờ ở chợ, mặt trời trên trời; giữa (y 720–1020) cụ Bá bị vây kín bởi ~14 dân làng chồng lên nhau (nhỏ, nhìn về cụ); dưới (y 1020–1310) bác Thiết (`bacThiet`) ngồi khoanh tay cạnh lò rèn nguội (không lửa, không khói). Một lá thư nhỏ đứng yên giữa dải giữa, đường chấm từ bà Hai tới bác Thiết bị chặn ở chỗ cụ Bá. | Chuyển từ B4: đám đông "nở" ra theo hàng, 8 fps, 17.7–19.0 (1.000). ≈18.9 đám đông quay về phía cụ. ≈19.6 chú ý dồn lên dải trên: mặt trời đi từ thấp sang đỉnh (lượn chậm, 12 fps) trong ≈21.5–22.9 ("sáng tới trưa"), bà Hai đổi chân. ≈22.9 chú ý chuyển xuống bác Thiết: khoanh tay, lò nguội. ≈24.3 lá thư nhấp nháy tại chỗ ("tin chưa tới"). Camera: đẩy rất chậm vào dải giữa 100→106%, **không** pan (giữ cả ba dải đọc được). | Plaque `head_1000` ("1.000 người — cả làng chờ") ≈17.8. Phụ đề `sub_b5a` 17.68–19.5, `sub_b5b` 19.6–23.0, `sub_b5c` 23.0–25.3 | Plaque y 260–390. Ba dải trong y 430–1310; người lớn s≈0.55–0.6 (~240px) | Tiếng đám đông rì rầm tăng dần từ ≈18; chợ xa ở dải trên; tiếng đe nguội: im (lò rèn im lặng, một tiếng "tách" kim loại nguội ≈23.0). |
| **B6** | 25.34–32.62 | Cảnh sân quen thuộc, **không có dân làng đỏ**: cụ Bá đứng (`cuBa`, tư thế vuốt râu) ở trái-giữa, tay gần cầm cuộn "việc đê" (cuộn giấy mới). Năm người đưa tin: Cam (khăn đỏ), Quýt (vàng), Dừa (xanh), Mít (đen), Na (trắng) hiện thành một hàng trước mặt cụ, rồi toả năm hướng (năm ngõ) trên nền sân có 5 lối. | 25.4–27.5 cụ vuốt râu (cử động tay 8 fps). Đám đông biến mất bằng "mực nhạt dần về giấy" (không cross-dissolve; ở đây là wash khối). ≈29.6 năm người in vào cạnh nhau (mỗi người 0.15s lệch nhau). ≈30.0–31.0 mỗi người chạy ra một ngõ (trượt + bước 8 fps; camera giữ khung). ≈31.0–32.6 chỉ còn cụ Bá cầm cuộn, sân thoáng. | Plaque `head_team` ("Đội đưa tin: 5 người") ≈29.6. Phụ đề `sub_b6a` 25.34–28.2, `sub_b6b` 28.2–30.9, `sub_b6c` 30.9–32.9 | Plaque y 260–400. Năm ngõ toả trong y 450–1300, người đưa tin s≈0.7 | Sáo nhẹ nhõm đi lên; bước chân chạy gỗ rỗng (5 lớp lệch pha); mõ im. Cuối nhịp, giữ im lặng ngắn ở gap 32.62–32.92 để mõ vào rõ. |

### Mặt sau (Engineering)

Cả B7–B12 là **một tờ mặt sau**, sơ đồ lớn dần. Giấy dó trơn, ấm, sợi dài, không điệp; hình mặt trước mờ xuyên qua (~8% multiply, phản chiếu); nét đen + xanh, **một điểm nhấn đỏ**. Bố cục sơ đồ (vẽ lại từ `engineering-frame.jpg` nhưng **dịch vào safe zone**: ảnh mẫu đặt cột phải ở x≈950 và nhãn dưới ở y≈1330–1390, trùng UI/phụ đề):

```
y 260-410   [ plaque: BOTTLENECK / nút thắt cổ chai ]         (var: eng_title, eng_sub)
y 450-1000  Người (cột trái, x≈170)            Hộp giữa (x 400-600, y 560-900)     Cột phải (x≈800)
              ○○○○○  ==mũi tên dày==>   [ ┃ cụ Bá thu nhỏ ┃ ]  ==mũi tên mảnh==>  ○ (xong)
                                               ▲ đỏ (điểm nhấn)
y 1040-1290 Dải nhãn khái niệm (plaque nhỏ, hiện từng cái theo VO)
y 1340-1460 Phụ đề
```

```mermaid
flowchart LR
  A1[Người] --> C
  A2[Người] --> C
  A3[Người] --> C
  A4[Người] --> C
  A5[Người] --> C
  C["Hộp giữa: cụ Bá thu nhỏ + 'Server trung tâm' (khung ĐỎ)"] -->|mũi tên mảnh| D[Việc xong]
  C -.->|hàng đợi trước hộp| Q[Thư xếp hàng]
```

Mũi tên vào nhiều và dày, mũi tên ra ít và mảnh. Không ghi con số.

| Beat | Thời gian | Visual | Chuyển động / camera | Text overlay (biến) | Vị trí | Âm thanh |
|---|---|---|---|---|---|---|
| **B7** | 32.92–36.36 | Tờ giấy lật: mặt sau hiện. Hộp đỏ ở giữa chứa cụ Bá thu nhỏ (`cuBa` s≈0.45); nhãn ô "Server trung tâm" cạnh hộp. | **Mõ ở 32.65** (trong gap). Lật 2D 32.72–33.60 (0.9s): mặt trước co `scaleX` về 0, mặt sau mở ra. Ngay sau đó khung khoá. Plaque `eng_title` rơi vào ≈34.4 (ngay trước "bottleneck" ≈34.6), ấn đóng ≈34.7. Hộp đỏ in vào ≈35.0; khung đỏ nhấp nhẹ 1 lần ≈35.4–36.0 ("nút thắt cổ chai"). | Plaque `eng_title` + `eng_sub`; tag `eng_server` ("Server trung tâm") ≈35.2. Phụ đề `sub_b7` 32.92–36.5 | Plaque y 260–430; hộp y 560–900 | Mõ (gỗ khô, 1 tiếng); tiếng giấy lật (rubbing + slide); ấn đóng; đàn tranh ngừng 0.3s rồi vào nốt nghiêm hơn (chuyển giọng sang "giải thích thẳng"). |
| **B8** | 36.66–41.70 | Năm biểu tượng "Người" (`danNonLa`, `danQuaiThao`, `beHaiBui`… s≈0.2) xếp cột trái; mũi tên dày từ mỗi người đổ vào hộp; bên phải chỉ một mũi tên mảnh đi ra. | ≈36.7–38.6 năm mũi tên in lần lượt (0.3s/mũi tên, "mọi yêu cầu"). ≈38.7 plaque nhãn `centralized_coordination` rơi vào trên hộp. ≈39.6 mũi tên ra mảnh in vào và nhãn cột phải `eng_out` tương tự; giữ khung 1s để đọc phễu (nhiều vào, ít ra). | Nhãn `centralized_coordination` (monospace/Serif, tiếng Anh nguyên văn); chú thích nhỏ `eng_many_in`. Phụ đề `sub_b8a` 36.66–39.6, `sub_b8b` 39.6–41.9 | Nhãn y 1040–1130; cột trái x≈170, cột phải x≈800 (≤ 880) | Mỗi mũi tên: nét bút gỗ ngắn; nhạc lặp pulse đàn tranh. |
| **B9** | 42.00–49.28 | Cùng sơ đồ. Mũi tên ra có vài dấu "xong" (3 vạch nhỏ, không số). Trước hộp xuất hiện hàng thư xếp dài dần. Đồng hồ (không số, 12 vạch) cạnh biểu tượng bà Hai. | ≈43.2 plaque `throughput` hiện, vạch "xong" quanh mũi tên ra chớp 1 lần. ≈44.7–47.2 hàng thư trước hộp tăng từ 2 → 7 lá (8 fps). ≈48.3 plaque `latency` hiện; kim đồng hồ quay nhanh (12 fps) 48.3–49.3. | `throughput_label` ("throughput = việc xong / giờ"), `latency_label` ("latency = thời gian chờ"). Phụ đề `sub_b9a` 42.0–44.7, `sub_b9b` 44.7–47.4, `sub_b9c` 47.4–49.5 | Hai plaque trong dải y 1040–1290, mỗi cái rộng ≤ 380; đặt trái và phải, không đè nhau | Tiếng giấy chồng nhẹ khi thư xếp; kim đồng hồ: tick nhanh dần (woodblock); mõ thưa nhưng tăng dần. |
| **B10** | 49.58–53.90 | Bà Hai (`baHai` s≈0.22, **cử động nhẹ, đứng đợi**) ở cột trái; một lá thư đi theo vòng mũi tên đến hộp rồi quay về chỗ bà. | 49.6–52.8 lá thư chạy hết một vòng đi-về (24 fps trượt, thư chấm nhỏ); bà Hai đổi chân 8 fps. Dấu "…" nhỏ trên đầu bà. ≈52.9 plaque `sync_label` rơi vào cạnh vòng. **Không** vẽ bà bất động hoặc bị trói/ngủ; chỉ "đợi tin về". | `sync_label` ("synchronous communication"); chú thích `sync_note` ("đợi xong mới làm tiếp"). Phụ đề `sub_b10a` 49.58–52.9, `sub_b10b` 52.9–54.3 | Vòng lớn y 480–1000, plaque y 1040–1130 | Nhịp trống tay chậm; nhạc ngưng khi thư "về". |
| **B11** | 54.20–58.68 | Hộp đỏ **tách** thành 5 ô song song, mỗi ô một người đưa tin (khăn 5 màu); mũi tên vào và ra chia theo 5 đường. Không còn hình cụ Bá thu nhỏ (đã gỡ theo yêu cầu: nó đè lên ô thứ 5); khung đỏ chuyển sang đen, điểm nhấn đỏ chuyển sang con ấn của plaque `scale_out`. | ≈54.4 hộp rung nhẹ rồi tách (reveal mask chia dọc, 0.5s). ≈55.3 plaque `scale_out_label` rơi vào. ≈55.9–57.0 năm đường chạy song song. ≈57.0–58.7 giữ khung 1.5s để đọc. | `scale_out_label` ("scale out"), `scale_out_note` ("thêm người, không phải ép một người"). Phụ đề `sub_b11a` 54.2–57.0, `sub_b11b` 57.0–58.9 | Năm ô trong x 330–670, y 560–940; plaque y 1040–1180 | Giấy xé nhẹ khi tách; năm nốt đàn tranh song song (pentatonic). |
| **B12** | 58.98–67.06 | Nửa trái: biểu tượng cụ Bá (có giọt mồ hôi/ngáp). Nửa phải: biểu tượng máy chủ (giá 3 ngăn, hai chấm đèn; mặt trống) **không** có giọt mồ hôi. Một vạch ngang "giới hạn" chắn trước máy chủ. | ≈59.2 plaque `differs_label` ("Khác với làng…") in vào cạnh dấu "≠". ≈61.7 vạch giới hạn in ngang. ≈64.8–65.6 thư dồn trước vạch (xếp hàng). ≈66.4–67.0 vài lá thư bị gạch chéo và rơi khỏi sơ đồ (bị bỏ). | `differs_label` ("Khác với làng: máy không mệt — nhưng vẫn có giới hạn"). Phụ đề `sub_b12a` 58.98–61.7, `sub_b12b` 61.7–64.8, `sub_b12c` 64.8–67.3 | Plaque y 1040–1250 (3 dòng), sơ đồ y 450–1000 | Mõ nhẹ khi vạch giới hạn đóng; giấy rơi. Cuối nhịp, nhạc ngưng ở 67.06 để chuẩn bị lật lại. |

### Quay lại mặt trước

| Beat | Thời gian | Visual | Chuyển động / camera | Text overlay (biến) | Vị trí | Âm thanh |
|---|---|---|---|---|---|---|
| **B13** | 67.36–72.16 | Lật về mặt trước: sân làng thông thoáng, đối xứng; cụ Bá (`cuBa`) ở giữa-trái, tay cầm cuộn; năm người đưa tin ở năm ngõ; hai dân làng nhỏ, xa đi lại (đã gỡ người dân nhỏ bên trái vì đè lên cụ Bá; không đứng cạnh đội đưa tin). | Lật ngược 67.10–67.90 (2D, giống B7). Khoá khung; chuyển động nhỏ 8 fps. Cartouche đỏ son in vào: câu 1 ≈67.5, câu 2 ≈69.9. Con ấn đỏ (mái nhà hai cột) **đóng ở góc tranh** ≈71.0 (scale 1.35→1). | `closing_line` (cartouche đỏ son, 44px, 4 dòng) làm **phụ đề thay thế** cho nhịp này (không dùng thêm cartouche phụ đề, tránh lặp). | Cartouche y 1030–1320 (trên vùng phụ đề), x 100–900. Ấn đóng ở x≈180, y≈330 | Ấm trở lại: đàn tranh giai điệu đầy; ấn đóng thump + tiếng dính của giấy; sáo kéo dài. |
| **B14** | 72.46–74.94 | Tờ 3 (teaser): Cam ở giữa (`cam`, tư thế đứng/chạy), thư rơi chồng quanh chân, bốn người kia (Quýt, Dừa, Mít, Na) ngồi nghỉ gốc đa phía sau. | Trượt rất ngắn 0.2s (gấp), ở gap 72.16–72.46. Thư rơi từ trên xuống, chồng lên Cam (8 fps). Khung đẩy nhanh nhẹ 100→105%. | Plaque `next_ep` ("Tập sau: Năm người đưa tin, một hàng dài") ≈72.6. Phụ đề `sub_b14` 72.46–75.0 | Plaque y 260–430 (2 dòng); Cam tâm x≈480 | Nhạc hẫng: sáo kết ở nốt chưa giải; tiếng giấy rơi chồng. |
| **B15 đuôi** | 74.94–78.94 | Tranh rửa về giấy trắng (paper is the white), chỉ còn con ấn đỏ giữa khung, thêm plaque nhỏ miễn trừ. | 74.94–75.6 tranh "rút" về giấy (wash back to paper). 75.6–76.0 ấn đóng ở giữa. 76.0–78.94 giữ tĩnh; nhạc tắt dần, im lặng 78.4–78.94. | `disclaimer_fiction` ("Làng Đình Sinh là làng hư cấu.") và `disclaimer_tts` ("Giọng đọc được tạo bằng TTS.") — hai dòng trong một plaque nhỏ, 44px, ≈13 từ → giữ ≥ 3.5s (76.0–78.9) | Ấn y≈760; plaque y 950–1130, x 100–900 | Một nốt đàn tranh ngân; sau đó im lặng hoàn toàn (cả đuôi hồi âm). |

## Phụ đề: nguyên văn từng mẩu

Nguyên văn lấy từ `vo.json`, không sửa. Mốc ≈ ước theo âm tiết; chuẩn hoá bằng căn chỉnh từ trước khi dựng.

| Id | ≈ Bắt đầu–kết thúc (s) | Nội dung |
|---|---|---|
| `sub_b1a` | 0.00–2.45 | Cả làng xếp hàng… chỉ để nhắn một câu. |
| `sub_b2a` | 2.46–4.9 | Làng Đình Sinh, năm ấy có năm mươi người. |
| `sub_b2b` | 5.0–7.4 | Luật làng có một điều: muốn nhắn ai câu gì, |
| `sub_b2c` | 7.4–9.6 | phải nhờ cụ Bá — trưởng làng — chuyển giúp. |
| `sub_b3a` | 9.48–11.3 | Lúc năm mươi người: không vấn đề gì. |
| `sub_b3b` | 11.3–13.1 | Cụ vừa chuyển tin, vừa uống trà. |
| `sub_b4a` | 13.14–16.0 | Lúc hai trăm người: cụ không làm gì khác ngoài chuyển tin. |
| `sub_b4b` | 16.1–17.6 | Việc làng đành để đấy. |
| `sub_b5a` | 17.68–19.5 | Lúc một nghìn người: cả làng chờ cụ. |
| `sub_b5b` | 19.6–23.0 | Bà Hai muốn hỏi bác Thiết một câu, đứng đợi từ sáng tới trưa. |
| `sub_b5c` | 23.0–25.3 | Bác Thiết rảnh tay — chỉ là tin chưa tới. |
| `sub_b6a` | 25.34–28.2 | Cụ Bá vuốt râu: "Việc chuyển tin, giao cho người khác." |
| `sub_b6b` | 28.2–30.9 | Làng lập một đội đưa tin — năm người, chạy cùng lúc. |
| `sub_b6c` | 30.9–32.9 | Cụ chỉ giữ lại việc quyết định. |
| `sub_b7` | 32.92–36.5 | Trong phần mềm, cụ Bá có tên: bottleneck — nút thắt cổ chai. |
| `sub_b8a` | 36.66–39.6 | Khi mọi yêu cầu phải đi qua một chỗ — điều phối tập trung — |
| `sub_b8b` | 39.6–41.9 | cả hệ thống chỉ chạy nhanh bằng chỗ đó. |
| `sub_b9a` | 42.00–44.7 | Số việc xong mỗi giờ — throughput — bị chặn lại. |
| `sub_b9b` | 44.7–47.4 | Việc đến nhiều hơn sức xử lý thì phải xếp hàng, |
| `sub_b9c` | 47.4–49.5 | nên thời gian chờ — latency — tăng lên. |
| `sub_b10a` | 49.58–52.9 | Ai cũng phải đứng đợi tin đi rồi về mới làm tiếp — |
| `sub_b10b` | 52.9–54.3 | gọi là giao tiếp đồng bộ. |
| `sub_b11a` | 54.20–57.0 | Cách làng làm gọi là scale out: thêm người làm song song, |
| `sub_b11b` | 57.0–58.9 | thay vì bắt một người làm nhanh hơn. |
| `sub_b12a` | 58.98–61.7 | Khác với làng ở chỗ: máy không biết mệt như cụ Bá. |
| `sub_b12b` | 61.7–64.8 | Nhưng mỗi máy vẫn chỉ xử lý được chừng ấy việc mỗi giây — |
| `sub_b12c` | 64.8–67.3 | quá mức đó, việc phải xếp hàng, hoặc bị bỏ. |
| B13 | 67.36–72.16 | thay bằng cartouche đỏ `closing_line` (cùng nguyên văn) |
| `sub_b14` | 72.46–75.0 | Nhưng rồi… năm người đưa tin — ai nhận thư nào? |

Lưu ý khi QA: `sub_b1a`, `sub_b10b` và vài mẩu nối nhau ngắn hơn quy tắc "giữ ≥ max(1.8s, nói+0.6s)" vì mẩu sau thay ngay; chấp nhận được, nhưng QA nên xác nhận đọc kịp.

## Bảng biến chữ (tái dùng cho bản EN)

Thuật ngữ giữ nguyên chính tả gốc trong mọi ngôn ngữ. Đặt vào `captions/` hoặc file i18n của tập; bản EN do `localizer` điền.

| Khoá | Giá trị VI | Ghi chú |
|---|---|---|
| `hook_text` | Cả làng xếp hàng — để nhắn một câu | Alfa Slab hoa, 2 dòng |
| `title_village` | Làng Đình Sinh · 50 người | |
| `diag_a` / `diag_chief` / `diag_b` | Người A / Trưởng làng / Người B | sơ đồ B2 |
| `head_50` | 50 người — không vấn đề | |
| `head_200` | 200 người — cụ chỉ còn chuyển tin | |
| `scroll_dike` / `scroll_harvest` | Việc đê / Việc mùa | nhãn nhỏ cạnh cuộn giấy |
| `head_1000` | 1.000 người — cả làng chờ | dấu chấm ngăn nghìn (EN: 1,000) |
| `head_team` | Đội đưa tin: 5 người | |
| `eng_title` / `eng_sub` | BOTTLENECK / nút thắt cổ chai | |
| `eng_server` | Server trung tâm | |
| `centralized_coordination` | centralized coordination | giữ nguyên EN |
| `eng_many_in` | mọi yêu cầu | chú thích mũi tên vào |
| `throughput_label` | throughput = việc xong / giờ | |
| `latency_label` | latency = thời gian chờ | |
| `sync_label` | synchronous communication | |
| `sync_note` | đợi xong mới làm tiếp | không nói "không làm được gì khác" (script v2) |
| `scale_out_label` | scale out | |
| `scale_out_note` | thêm người, không phải ép một người | |
| `differs_label` | Khác với làng: máy không mệt — nhưng vẫn có giới hạn | |
| `closing_line` | Hệ thống không chậm vì người trong làng làm việc chậm. Nó chậm vì tất cả đều phải đi qua cùng một người. | cartouche đỏ son, nhãn `OPINION` trong script (câu kết series) |
| `next_ep` | Tập sau: Năm người đưa tin, một hàng dài | |
| `disclaimer_fiction` | Làng Đình Sinh là làng hư cấu. | theo `publish-notes.md` |
| `disclaimer_tts` | Giọng đọc được tạo bằng TTS. | |
| `sub_*` | xem bảng phụ đề | đồng bộ với `vo.json` |

Mọi hình (cuộn giấy, bảng, cổng, sơ đồ) **không có chữ vẽ vào**; chỉ có hình biểu tượng.

## Nhân vật dùng (bộ cố định `cast.js`)

`cuBa`, `cuBaSeated`, `cam`, `quyt`, `dua`, `mit`, `na`, `baHai`, `bacThiet`, `danNonLa`, `danQuaiThao`, `beHaiBui`. Không dùng: `ongLanh`, `chuTao`, `ongCong`, `anhTuan`, `thayPhuc`, `nguoiLa`. **"Năm người giữ sổ" không dùng ở tập này.** Chưa gắn tên nhân vật trên hình (không có chữ nhãn tên).

## Asset cần dựng (ngoài cast đã có)

| Asset | Dùng ở | Ghi chú |
|---|---|---|
| Tờ 1: hàng người uốn chữ S + luỹ tre + cổng nhà cụ Bá | B1 | Dùng lại hàm luỹ tre/mái trong `scene.js`; không sao chép tranh Đông Hồ có thật |
| Tờ 2: sân nhà cụ Bá, chiếu, chén trà (hơi nước 3 phase), cây đa, mái đình | B2–B6 | Phần lớn có trong `scene.js` (đình, đa, luỹ tre, chiếu, ấm trà); cần chỉnh bố cục vào safe zone |
| Bộ phase "con lắc" cho cụ Bá quay trái/phải | B4 | Thêm biến thể đầu/tay trong `cast.js` |
| Cuộn giấy (hình sóng đê, bông lúa), có biến thể phủ bụi | B4, B6, B13 | Prop mới; cụ Bá cầm trong tay (`cuBa` tay gần) |
| Đám đông ~14 người xếp chồng (nhỏ) | B5 | Sinh bằng hàm lặp `danNonLa`, `danQuaiThao`, `beHaiBui` với seed cố định |
| Lò rèn nguội + dáng **bác Thiết ngồi khoanh tay** | B5 | `bacThiet` hiện chỉ có dáng đứng cầm búa → thêm dáng ngồi (hoặc dùng dáng đứng đặt búa xuống nếu không kịp; xem điểm chưa chắc #4) |
| Mặt trời lên đỉnh (chuyển động 12 fps) | B5 | Từ vòng mặt trời trong `scene.js` |
| Sân có 5 ngõ toả ra (bản đồ) | B6, B13 | |
| Hộp đỏ "điểm nghẽn" + biểu tượng cụ Bá thu nhỏ; biểu tượng "Người" nhỏ; biểu tượng máy chủ; đồng hồ không số; hàng thư; vạch giới hạn | B7–B12 | Dựa `engLayers` trong `pages.js`; **vẽ lại theo lưới safe zone** |
| Trang mặt sau: giấy dó trơn + hình mặt trước xuyên qua (phản chiếu) | B7–B12 | Có sẵn `paper: 'back'` trong engine |
| Hiệu ứng lật 2D (scaleX) mặt trước ↔ mặt sau | B7, B13 | Mới |
| Tờ 3: Cam giữa đống thư + gốc đa; dáng **ngồi** cho Quýt, Dừa, Mít, Na | B14 | `courier()` chỉ có run/stand/wave/hips/hold → thêm `sit`, hoặc dùng `stand` dựa gốc cây (điểm chưa chắc #4) |
| Cartouche phụ đề (kem), cartouche đỏ son, plaque (Alfa Slab / Noto Serif), plaque miễn trừ, ấn đỏ | toàn tập | Font OFL, self-host `fonts/`; thử dấu `ặ ữ ỗ ợ ỷ ẫ` |
| Nhạc gốc ~79s + SFX (mõ, ấn đóng, giấy lật/rubbing, bước chân gỗ, đám đông, đồng hồ tick, giấy rơi) | toàn tập | License ghi `assets/LICENSES.md`; sáo = flute thay thế; "đàn bầu" chỉ xấp xỉ, không gọi là bản thu thật |

## Ghi chú cho motion-producer

- Mọi `start` lấy từ `vo.json`; frame = round(giây × 24). Đặt VO ở frame 0, đừng đổi tốc độ. Tổng 1896 frame.
- Mũi tên, plaque, tag sơ đồ đều là layer riêng để thay chữ EN; không bake chữ vào ảnh nền.
- Mọi khối màu clip trong viền; cụ Bá & đội đưa tin dùng đúng bản trong `cast.js`, không vẽ lại. Khi nhiều người trong cùng cảnh, dùng màu khăn để phân biệt đội đưa tin.
- Kiểm thử trên điện thoại: xem preview trong khung UI TikTok/Reels/Shorts (phụ đề không bị che, phải/dưới trống).
- Không thêm lời đọc, thuật ngữ, con số hay nhãn kỹ thuật ngoài bảng biến. Nếu phát hiện ý kỹ thuật cần đổi → ghi vào đây và báo quay lại fact-check.

## Điểm chưa chắc / cần user hoặc lead xem

1. **Cast chưa được user xem lại** (`cast-sheet-1/2.jpg`). Storyboard đã giả định hình dáng và dấu hiệu hiện tại; nếu user đổi cast, B5–B6, B14 phải dựng lại.
2. **Bible nói đội Quýt/Dừa/Mít/Na xuất hiện "từ tập 2"**, nhưng script tập 1 (nhịp 6, 14) đã dùng cả năm. Storyboard theo script (đã qua fact-check). Cần user xác nhận đây là cố ý (giới thiệu sớm) và có cập nhật bible §3 không.
3. **"Tờ giấy lật" (B7, B13):** STYLE §6 cấm "3D flips". Storyboard dùng lật phẳng 2D (co scaleX); nếu user thấy vẫn là 3D, phương án thay là cắt về tờ giấy trắng rồi in mặt sau từ nét đen ("hard cut to blank sheet"), mất ý "lật".
4. **Hai dáng chưa có trong `cast.js`:** bác Thiết ngồi khoanh tay (B5) và đội đưa tin ngồi (B14). Cần thêm; phương án dự phòng là dáng đứng, không ảnh hưởng nghĩa.
5. **Mốc từng từ chưa có.** Mốc con (≈) suy từ âm tiết; "bottleneck" đọc bằng TTS nên có thể lệch (xem `series/dinh-sinh/pronunciation.tsv`). Cần forced alignment hoặc nghe lại để chốt plaque/ấn.
6. **Safe zone vs. khung mẫu `engineering-frame.jpg`:** ảnh mẫu đặt nhãn ở y≈1330–1390 và cột phải ở x≈950; đã dời vào cột an toàn, bố cục phải dựng lại, không dùng ảnh nguyên bản. Safe zone chính nó chưa xác minh với tài liệu nền tảng (`docs/04`).
7. **Phụ đề 44px vs STYLE ≈40px:** chọn 44px theo `docs/04`. Nếu phụ đề 2 dòng bị chật, rút mẩu, không giảm cỡ chữ.
8. **Đuôi 4.0s không có VO (B15)** để hiển thị dòng "làng hư cấu" + TTS đủ thời gian đọc; tổng 78.94s vẫn trong 30–90s. Nếu muốn ngắn hơn: bỏ dòng TTS trên video (vẫn giữ trong mô tả theo `publish-notes.md`) và đuôi còn ~2.5s. Cần user quyết.
9. **Lặp chữ ở B1/B12:** `hook_text` và `differs_label` gần giống phụ đề cùng lúc (theo script on-screen). Giữ nguyên; nếu thấy rối khi xem thử, bỏ phụ đề ở B1 (vì plaque đã là chữ) — cần QA quyết, không tự bỏ.
10. **Thoại cụ Bá ("Việc chuyển tin, giao cho người khác."):** TTS dùng chung giọng người kể (không đổi giọng). Chưa chốt "vài giọng TTS phân biệt" (bible §8); tập này giữ một giọng.
11. **Ngưỡng nền tảng:** 24 fps chưa xác nhận trên từng nền tảng; nên đăng nháp thử. Nhãn AI TikTok chưa xác minh.
12. **Hai điều chưa xác minh của style** (thứ tự in; mảng màu hoàn toàn phẳng) và chưa có chuyên gia kiểm tra bảng màu/chất liệu (bible §8); không ảnh hưởng nội dung kỹ thuật.
