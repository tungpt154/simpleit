# Storyboard — 2026-002-ds02-nam-nguoi-dua-tin

- **Tập:** ds02 "Năm người đưa tin, một hàng dài" · `script.vi.md` **v3** (người ốm = Quýt; nhịp 7 "Trong hệ thống"; fact-check v3 chạy song song, xem `status.yaml`)
- **Công cụ chính:** `lemo-opuscar`, style `dong-ho` (`brand/styles/dong-ho/`), 1080×1920, **24 fps**. Lý do: giữ nhất quán với tập 1 và cả series (một style cho cả mùa, `docs/06-tooling.md`); ma trận xếp "phim ngắn có phong cách nghệ thuật / series flagship" cho Lemo. Dùng lại engine và bộ nhân vật đã dựng: `demo/print.js`, `kit.js`, `cast.js`, `pages.js`, hiệu ứng lật 2D từ tập 1.
- **Thời lượng:** VO thật **79.90s** (`assets/audio/vo.vi/vo.json`, Thanh Bình, gap 0.3s giữa các nhịp) + đuôi 5.1s (ấn đỏ + dòng miễn trừ) = **85.00s → 2040 frame** (trong khoảng 30–90s của `docs/04`). Cột "Thời điểm" của script (~92s) bị bỏ.
- **Nhạc / SFX:** đàn tranh (mẫu thật, CC0), sáo (flute thay thế, không phải sáo trúc thật), woodblock, chiêng nhỏ, foley giấy/gỗ. **Mõ chỉ dùng một lần, ở lúc lật sang mặt sau** (bible §8: mõ là tín hiệu cố định chuyển sang Engineering); các tick giao diện dùng woodblock nhẹ để không loãng tín hiệu. Không dùng nhạc có bản quyền; ghi license từng mẫu vào `assets/LICENSES.md`. Mix: nhạc thấp hơn VO ~8 dB, ambience ~4 dB, −14 LUFS, true peak ≤ −1 dBTP, `mux.sh` grain 0.
- **Giọng đọc:** TTS VieNeu-TTS v3 Turbo, Thanh Bình (`series/dinh-sinh/voice.md`). Đặt VO tại 0.00s; **không** cắt hay giãn. Mọi mốc tính từ `start` trong `vo.json`. Script ghi "(tiếng mõ)" ở nhịp 7 nhưng VO TTS **không** đọc tiếng mõ, nên mõ là SFX thêm vào ở khoảng gap (xem B7).
- **Nhãn bắt buộc:** dòng "làng hư cấu" + ghi chú TTS hiện trên video ở đuôi (B15). Chân mô tả đầy đủ và nhãn AI từng nền tảng do `publisher-prep` làm theo `series/dinh-sinh/publish-notes.md` (Facebook Reels bật khai báo AI; TikTok bật nhãn AI cho tới khi xác minh; YouTube Shorts không bắt buộc theo tiêu chí hiện tại, vẫn ghi dòng TTS).

## Quy ước dựng (áp cho mọi nhịp, giữ nguyên như tập 1)

**Safe zone (docs/04, bảo thủ):** trên 250px, dưới 450px (chữ/khung chính không xuống dưới y=1470), phải 180px (không đặt gì quan trọng ở x>900), trái 60px. Cột an toàn cho chữ: **x 100–900** (tâm x=500).

```
y=0    ┌──────────────────────────────┐
       │ (UI nền tảng, bỏ trống)      │
y=250  ├──────────────────────────────┤
       │ PLAQUE TIÊU ĐỀ  y 260–410    │  ← 1 chỗ cố định cho mọi plaque đầu nhịp
y=420  │                              │
       │ TRANH / SƠ ĐỒ   y 420–1320   │  ← nhân vật, nhãn, chip, cartouche đỏ
y=1320 │                              │
y=1340 │ PHỤ ĐỀ cartouche y 1340–1460 │  ← tâm ≤ y 1400, rộng ≤ 800
y=1470 ├──────────────────────────────┤
       │ (UI nền tảng, bỏ trống)      │
y=1920 └──────────────────────────────┘
```

- **Phụ đề cháy:** cartouche kem `#f4eed9`, viền đôi, ấn đỏ nhỏ bên trái, Noto Serif 600 **44px** (≈33 ký tự/dòng, tối đa 2 dòng; 3 dòng chỉ khi bất khả kháng). Chữ **nguyên văn lời đọc** trong `vo.json`, chỉ cắt mẩu ở dấu câu. In vào bằng reveal mask 0.3s, tắt bằng fade. Giữ ≥ max(1.8s, nói + 0.6s) khi đứng một mình; khi mẩu sau nối ngay thì thay thẳng (các mẩu giữ ngắn hơn quy tắc được liệt kê ở "Điểm chưa chắc" #7).
- **Plaque đầu nhịp (`X — Y`)**: tên biến lưu cả chuỗi, tách ở " — ": phần đầu bằng **Alfa Slab One hoa 64px** (docs/04: tiêu đề ≥ 64px; STYLE ghi ≈60px), phần sau bằng Noto Serif 700 **44px**. Plaque rơi vào (fade + trượt ngắn), con ấn nhỏ "đóng" (scale 1.35→1 trong 0.2s) khi plaque đầu tiên của một cảnh hiện. Mỗi nhịp có plaque mới **thay** plaque cũ tại cùng chỗ (y 260–410).
- **Chữ thuật ngữ trong plaque nhãn (mặt sau)**: thuật ngữ tiếng Anh bằng chữ monospace OFL (producer chọn font, ghi license), phần giải nghĩa bằng Noto Serif 44px. Mọi chữ tối thiểu 44px.
- **Mốc con ("≈")** ước theo số âm tiết trong từng nhịp (`vo.json` chỉ có mốc theo nhịp). **Trước khi dựng: chạy forced alignment (Whisper/MFA) lên VO để lấy mốc từng từ**, hoặc nghe và chỉnh tay. Mốc bắt đầu/kết thúc nhịp (cột "VO") là chính xác. Riêng những chỗ ước đặc biệt không chắc: khoảng nghỉ giữa các câu trong B4/B6/B12, và vị trí "load balancer" trong B7.
- **Chuyển cảnh nằm trong khoảng gap 0.3s** giữa hai nhịp VO khi có thể.
- **Nhịp chuyển động:** nhân vật/thiên nhiên 8 fps (bước 3 frame), camera 24 fps (từng frame), nước/mưa 12 fps. Phần lớn khung tĩnh, mỗi cảnh 1–2 chuyển động nhỏ, mỗi chuyển động "đọc" giữ ≥ ~1s. Reveal in ~0.3s, quét chéo, trượt 5–6px vào khớp.
- **Màu khăn đội đưa tin (Cam đỏ / Quýt vàng / Dừa xanh / Mít đen / Na trắng)** chỉ dành cho năm người đó. `danNonLa` có khăn đỏ ở hông, `danQuaiThao` có yếm đỏ: trong cảnh có đủ đội đưa tin (B2, B3, B4, B13) **chỉ dùng `danNonLa` và `beHaiBui`, vẽ nhỏ (s≈0.35, bằng nửa người đưa tin), không dùng `danQuaiThao`**.
- **Không lồng chữ vào hình (tái dùng song ngữ):** mọi chữ là biến (bảng cuối). Thẻ "ốm", dấu ✓ ✗, bộ đếm lỗi đều là **hình vẽ**, không phải chữ. Con ấn chỉ có hình (mái nhà hai cột).
- **Số liệu:** 1.000 và 5 là minh hoạ (`ASSUMPTION`). Không thêm số liệu, tên sản phẩm, benchmark, ngưỡng nào khác lên hình; không ghi số 1–5 lên sơ đồ (thứ tự thể hiện bằng mũi tên, không bằng chữ số); bộ đếm lỗi là vạch kiểm đếm không gắn ngưỡng.
- **Lật sang mặt sau / về mặt trước:** lật phẳng 2D (co `scaleX` 1→0 rồi mở mặt sau phản chiếu, không phối cảnh) như tập 1, để không phạm "no 3D flips" của STYLE §6.

## Lưới thời gian (theo `vo.json`, frame = round(giây × 24))

| Nhịp | VO bắt đầu | VO kết thúc | Frame bắt đầu | Frame kết thúc | Giấy (script) |
|---|---|---|---|---|---|
| B1 | 0.00 | 3.04 | 0 | 73 | 0–3 |
| B2 | 3.34 | 8.94 | 80 | 215 | 3–10 |
| B3 | 9.24 | 11.88 | 222 | 285 | 10–15 |
| B4 | 12.18 | 18.42 | 292 | 442 | 15–24 |
| B5 | 18.72 | 22.80 | 449 | 547 | 24–32 |
| B6 | 23.10 | 34.06 | 554 | 817 | 32–48 |
| B7 | 34.36 | 40.76 | 825 | 978 | 48–54 |
| B8 | 41.06 | 46.10 | 985 | 1106 | 54–61 |
| B9 | 46.40 | 52.16 | 1114 | 1252 | 61–66 |
| B10 | 52.46 | 58.22 | 1259 | 1397 | 66–73 |
| B11 | 58.52 | 63.56 | 1404 | 1525 | 73–78 |
| B12 | 63.86 | 73.94 | 1533 | 1775 | 78–84 |
| B13 | 74.24 | 76.48 | 1782 | 1836 | 84–88 |
| B14 | 76.78 | 79.90 | 1843 | 1918 | 88–92 |
| B15 (đuôi, không VO) | 79.90 | 85.00 | 1918 | 2040 | — |

B1–B6 **mặt trước** (tranh làng); B7–B12 **mặt sau** (Engineering, mực chàm); B13–B14 lại là mặt trước; B15 tờ giấy trắng + ấn. Tổng 2006 frame.

## Các tờ tranh mặt trước (dùng lại giữa các nhịp)

| Tờ | Dùng ở | Bố cục |
|---|---|---|
| **Tờ A** (ngõ + gốc đa) | B1, B4 (nửa sau) | Gốc đa lớn bên trái-trên (x 80–400, y 440–820), bốn người ngồi quạt (`duaSit`, `quytSit`, `mitSit`, `naSit`, s≈0.55; Dừa ngồi ở chỗ ngoài cùng bên trái mà v2 dành cho Quýt). Cam (`cam`, dáng đứng/chạy s≈0.95, tâm x≈580, chân y≈1180) ở giữa ngõ hẹp giữa hai dải luỹ tre. Trạng thái "hook": thư ngập quanh chân Cam (đống thư tới ngang hông + vài lá bay). Trạng thái "queue" (B4): hàng 8 dân nhỏ xếp đuôi sau Cam, thư ít hơn. Dựng lại từ "Tờ 3" của tập 1 để người xem thấy nối tiếp. |
| **Tờ B** (bản đồ năm ngõ) | B2, B3, B4 (nửa đầu) | Luỹ tre ngang y 450–560 có **năm cổng ngõ** (x 160/330/500/670/840); mỗi cổng một người đưa tin đứng (s≈0.55, thứ tự trái→phải: Cam, Dừa, Quýt, Mít, Na; Quýt là người ở giữa, người sẽ ốm). Phía dưới là sân đình: cây đa trái-dưới (x 80–300, y 800–1300), mái đình phải-dưới (x 620–880, y 900–1300), giữa sân trống (chỗ đặt bàn ở B6). Dân nhỏ (`danNonLa`, `beHaiBui`) cầm thư đi trên sân và các lối. |
| **Tờ D** (nhà Quýt) | B5 | Mái hiên trên cùng (sharp polygon, ngói vảy cá), chõng tre giữa-trái, Quýt **nằm** trên chõng, đầu gối gối, đắp chăn hoa thoi tới ngực (dáng mới `quytLie` trong `cast.js`; mắt nhắm bằng hai nét ngắn, một giọt mồ hôi, một tay áo đen đặt trên chăn; **vẫn giữ khăn vàng, áo đen, tóc cắt ngắn, má đỏ**), chồng thư bên phải, một dân nhỏ (`danNonLa`) đến từ trái, ba vòng mặt trời nhỏ xếp cung phía trên. |
| **Tờ E** (sân đình, bàn phân thư) | B6, B13 | Cây đa lớn bên trái (thân x 80–300, tán phủ trên cùng); cụ Bá (`cuBa`, vuốt râu/chỉ tay, s≈0.8) đứng trước thân cây x≈200; **bàn phân thư** giữa-phải (bàn gỗ x 380–800, mặt bàn y 700–780) có giá **năm ô** nhỏ phía trên (x 330–750, y 540–700; mỗi ô rộng ~76px, trên mép mỗi ô một dải khăn màu theo thứ tự trái→phải: đỏ, xanh, vàng, đen, trắng/giấy); một dân (`danNonLa`) đứng sau bàn (nửa thân trên, mặt bàn che chân) làm người chia thư. |
| **Tờ F** (lò rèn) | B14 | Cửa lò rèn (mái, ống khói, đe, lửa nhỏ) bên phải; Cam (`cam`, dáng đứng cầm thư) ngoài cửa bên trái; vòng mặt trời thấp bên phải-trên. |

## Beats

Cột "Thời gian" = mốc VO thật. "Biến" là khoá trong bảng biến cuối file.

### Mặt trước

| Beat | Thời gian | Visual | Chuyển động / camera | Text overlay (biến) | Vị trí | Âm thanh |
|---|---|---|---|---|---|---|
| **B1 hook** | 0.00–3.04 | **Tờ A trạng thái hook.** Cam giữa ngõ bị thư vây kín tới ngang hông, vài lá thư bay quanh; bốn người kia ngồi gốc đa phe phẩy quạt. Nhìn không tiếng vẫn hiểu "một người ngập, bốn người nhàn". | Khung 0 đã có nét đen; khối màu vào khớp 0.0–0.7s. Sau đó đẩy chậm 100→106% về phía Cam (24 fps). Cam đổi chân và vung tay đỡ thư (8 fps); bốn người quạt qua lại 8 fps, nhịp lệch nhau; thư bay xoay 8 fps. | Plaque `hook_text` (Alfa Slab hoa, 2 dòng) rơi vào ≈0.3, ấn đóng ≈0.6. Phụ đề `sub_b1` 0.0–3.30 | Plaque y 260–410; Cam tâm x≈580; gốc đa x 80–400 | Mở im lặng ngắn 0.0–0.15s rồi một nốt đàn tranh; tiếng giấy quét khi khối màu vào; ấn đóng: thump thấp; nhạc vào rất nhỏ. Tiếng quạt phật phật khẽ. |
| **B2** | 3.34–8.94 | **Tờ B.** Năm người đưa tin đứng ở năm cổng ngõ, mỗi người một khăn màu. Dân nhỏ cầm thư đi quanh sân, mỗi người nhìn về một người đưa tin (chưa dồn về ai). | Trượt phải→trái ngắn 0.25s ở gap 3.04–3.30, rồi khoá khung. Đẩy chậm 100→105% từ ≈5s. Dân bước 8 fps; người đưa tin đổi chân khe khẽ. Mỗi lúc một người đưa tin giơ tay chào (≈5.8, ≈6.6, ≈7.4) để nhận ra "năm người". | Cartouche tiêu đề: dòng 1 `village_name` in ≈3.4; dòng 2 `village_pop` in ≈4.6 (lúc "một nghìn người"), `village_team` in tiếp ≈6.0 (lúc "năm người" sau "đội đưa tin"). Phụ đề `sub_b2a` 3.34–5.55, `sub_b2b` 5.55–9.00 | Cartouche y 260–420 (dòng 1 Alfa 64, dòng 2 Serif 44, tổng rộng ≤ 800); năm cổng y 450–760 | Gió luỹ tre + gà xa rất nhỏ; đàn tranh ostinato nhẹ; woodblock tách nhẹ khi mỗi mảng chữ in. |
| **B3** | 9.24–11.88 | **Tờ B.** Chỉ vài lá thư (3–4) trên sân; năm người đưa tin luân phiên: hai người chạy ra ngõ (một người ở cổng trái, một ở cổng phải), ba người còn lại đứng nhàn nhã. | Khoá khung; kéo ra nhẹ 105→102%. Người chạy bước 8 fps trượt dọc lối, người đứng vẫy quạt/đổi chân. Lúc "Ai rảnh thì chạy" (≈10.8) một người đang đứng bắt lấy lá thư và chạy (đổi từ `stand` sang `run`). | Plaque `head_few` thay cartouche tiêu đề ≈9.3. Phụ đề `sub_b3` 9.24–12.00 | Plaque y 260–410 | Nhịp nhẹ, ấm; chân chạy gỗ rỗng thưa. |
| **B4** | 12.18–18.42 | **Nửa đầu (12.18–16.0): Tờ B.** Dân với thư đi về phía người mình quen: lúc "dân quen ai…" các đường chấm từ dân tới nhiều người đưa tin khác nhau; lúc "cả làng đều quen Cam" các đường chấm **bẻ dồn** về cổng Cam (cổng trái nhất), dân quay đầu theo. **Nửa sau (16.35–18.42): Tờ A trạng thái queue** — hàng dân nhỏ xếp đuôi dài sau Cam, Cam chạy không xuể (hai tay đầy thư), bốn người kia ngồi gốc đa quạt, gốc đa yên ả. | Nửa đầu: đường chấm in từng đường 8 fps (≈13.0–14.4), bẻ về Cam ≈14.8–15.6. Trượt phải→trái ngắn 0.25s **trong khoảng nghỉ giữa "…quen Cam." và "Cam chạy…" (≈16.1–16.35; mốc ước)** để sang Tờ A. Cam vung tay nhanh hơn (8 fps), hàng dân nhích từng người; bốn người ngồi quạt chậm. Đẩy chậm 100→104%. | Plaque `head_many` thay `head_few` ≈12.3. Phụ đề `sub_b4a` 12.18–14.75, `sub_b4b` 14.75–16.35, `sub_b4c` 16.35–18.60 | Plaque y 260–410; hàng người trong y 450–1300 (không có người trong y > 1300) | Woodblock nhanh hơn một chút; tiếng thở dài sáo (slide xuống) ≈17.3 lúc "bốn người kia ngồi". Bỏ ostinato ấm. |
| **B5** | 18.72–22.80 | **Tờ D.** Quýt nằm trên chõng đắp chăn (`quytLie`), nhắm mắt, giọt mồ hôi. Một dân nhỏ tới từ trái, đặt (dúi) thư xuống chồng thư cạnh chõng, lần lượt vài lá. Chồng thư phủ bụi (chấm giấy lấm tấm). Ba vòng mặt trời nhỏ hiện lần lượt trên cung phía trên (= ba ngày, không số). | Trượt phải→trái ngắn 0.25s ở gap 18.42–18.72. Quýt thở (chăn lên xuống nhẹ 8 fps). ≈20.6–21.2 dân đặt 3 lá thư lên chồng (8 fps). ≈21.9–22.6 ba mặt trời in lần lượt (mỗi cái 0.3s, cách 0.35s), bụi phủ dày dần (chấm hiện thêm). Giữ khung 0.5s cuối. | Plaque `head_sick` thay `head_many` ≈18.8. Phụ đề `sub_b5a` 18.72–21.69, `sub_b5b` 21.69–23.10 | Plaque y 260–410; chõng x 84–640, y 1010–1108 (Quýt nằm trên mặt chõng y 1010); chồng thư x 600–800, y 880–1100; cung mặt trời y 450–600 | Nhạc chậm lại, chỉ còn đàn tranh một nốt; hơi thở nhẹ; giấy đặt khẽ (3 lần); woodblock thưa khi mỗi mặt trời hiện. |
| **B6** | 23.10–34.06 | **Tờ E.** Nhiều bước nhỏ (xem dưới). | Trượt phải→trái ngắn 0.25s ở gap 22.80–23.10. Khoá khung, đẩy chậm 100→106% hướng về bàn phân thư suốt nhịp. | Plaque `desk_title` ≈23.26 (cố định cả nhịp). Một "chip" nhỏ `desk_step1/2/3` thay nhau ở cùng chỗ (xem dưới). Phụ đề `sub_b6a` 23.10–25.56, `sub_b6b` 25.56–28.06, `sub_b6c` 28.06–30.26, `sub_b6d` 30.26–31.66, `sub_b6e` 31.66–34.06 | Plaque y 260–410; chip y 1200–1280 (rộng ≤ 600, tâm x=500), kèm ba chấm tròn tiến độ nhỏ bên trái chip; bàn y 540–780 | Đàn tranh giữ một giai điệu nhẹ; các bước nhỏ có woodblock tách; **không có mõ**. |

**Chi tiết B6 (mốc ≈, chuẩn hoá bằng forced alignment):**
- **23.10–25.56 "Cụ Bá cho đặt một bàn phân thư ở sân đình."** Bàn phân thư in vào ≈23.56 (mặt bàn, rồi giá năm ô với dải khăn màu), cụ Bá chỉ tay vào bàn ≈24.16, dân chia thư (`danNonLa`) hiện sau bàn ≈24.56. Ô còn trống.
- **25.56–28.06 "Lúc đầu, bàn chia lần lượt…"** Chip `desk_step1` ("lần lượt") in ≈25.76, chấm tiến độ #1 sáng. Người chia thư bỏ lần lượt vào các ô từ trái sang phải (đỏ → xanh → vàng → đen → trắng), mỗi lần một lá, mỗi ô nhấp một cái theo màu khăn (8 fps), ≈0.35s/ô.
- **28.06–30.26 "Sau, bàn giao cho ai đang cầm ít thư nhất."** Chip `desk_step2` ("ít thư nhất") thay chip cũ ≈28.26, chấm #2 sáng. Trong mỗi ô lúc này có chồng thư **cao thấp khác nhau**; **ô thứ hai (Dừa) có chồng thấp nhất** (các ô khác cao hơn rõ rệt; Quýt là ô giữa, không phải ô thấp nhất): tay người chia thư bỏ lá thư vào ô thứ hai ≈29.36, ô đó nhấp, chồng cao thêm một lá.
- **30.26–31.66 "Ai ốm thì tạm không giao."** Chip `desk_step3` ("ai ốm thì nghỉ") thay chip cũ ≈30.36, chấm #3 sáng. **Ô vàng của Quýt úp thẻ "ốm"**: tấm thẻ tre nhỏ úp lên ô, trên thẻ là hình **Quýt nằm đắp chăn thu nhỏ** (tái dùng dáng `quytLie` ở B5, không có chữ) ≈30.66; người chia thư rút tay khỏi ô vàng, lá thư tiếp theo được bỏ qua sang ô khác ≈31.16.
- **31.66–34.06 "Có điều: giờ lá thư nào cũng phải qua cái bàn ấy."** Từ mọi hướng sân, năm-sáu dân nhỏ cầm thư (từ cây đa, mái đình, các lối) đi **về cùng một chỗ là bàn**; các đường chấm từ mọi hướng đổ vào bàn (in ≈32.06–33.16); chip biến mất; đường chấm rõ dần. Cụ Bá quay nhìn bàn. Giữ khung 0.8s cuối nhịp ngay trước lật. (Đây là mầm của cái giá ở B11.)

### Mặt sau (Engineering)

B7–B12 là **một tờ mặt sau**, sơ đồ lớn dần. Giấy dó trơn, ấm, sợi dài, không điệp; hình mặt trước (bàn phân thư) mờ xuyên qua (~8% multiply, phản chiếu); nét đen + xanh, **một điểm nhấn đỏ duy nhất = hộp Load balancer** (từ B7 tới B12). Bố cục (dịch vào safe zone, không dùng nguyên `engineering-frame.jpg`):

```
y 260-410   [ plaque: LOAD BALANCER / bộ cân bằng tải ]             (eng_title, eng_sub)
y 450-1070  Client (x≈170)         LB (x 330-530, y 620-860)      cột thư nhỏ    Server x5 (x 730-880)
              ○ ○ ○   ====>   [ bàn phân thư thu nhỏ, KHUNG ĐỎ ]  ====>  ▏▏▏▏▏   ▭ ▭ ▭ ▭ ▭
                                    ▲ điểm nhấn đỏ duy nhất          (x 620-680)  mỗi ô cao ~100, cách 15,
                                                                                     y 480-1040; cạnh mỗi ô
                                                                                     một đầu người đưa tin
                                                                                     nhỏ có dải khăn màu
y 1100-1320 Dải nhãn: mỗi lần MỘT plaque nhãn (rr / lc / hc / cost / differs), thay nhau
y 1340-1460 Phụ đề
```

```mermaid
flowchart LR
  C1["Client"] --> LB
  C2["Client"] --> LB
  C3["Client"] --> LB
  LB["Load balancer (hộp ĐỎ; biểu tượng bàn phân thư)"] --> S1["Server"]
  LB --> S2["Server"]
  LB --> S3["Server (Quýt)"]
  LB --> S4["Server"]
  LB --> S5["Server"]
  LB -.->|"nét chấm: bản nhân đôi (B11)"| LB2["Load balancer (nhân đôi)"]
```

Cell của năm server ứng với năm người đưa tin theo thứ tự trên→dưới: Cam, Dừa, Quýt, Mít, Na (Quýt là ô giữa, ô sẽ xám). Không ghi số 1–5. Không quá 6 khối mỗi khung (nhóm client = 1 khối, LB = 1, nhóm server = 1, cộng nhãn).

| Beat | Thời gian | Visual | Chuyển động / camera | Text overlay (biến) | Vị trí | Âm thanh |
|---|---|---|---|---|---|---|
| **B7** | 34.36–40.76 | Tờ giấy **lật** sang mặt sau. Hộp đỏ giữa chứa biểu tượng bàn phân thư thu nhỏ (bàn + giá năm ô); bên trái nhóm "Client" (3 dân nhỏ cầm thư); bên phải cột "Server" năm ô. | **Mõ ở 34.11** (trong gap). Lật 2D: mặt trước co `scaleX` về 0 trong 33.86–34.14 (ngay lúc nói "cái bàn ấy"), mặt sau mở 34.14–34.61. Khung khoá. Hộp đỏ in vào ≈34.71 (lúc "Trong hệ thống"); plaque `eng_title` rơi ≈35.67 (ngay trước "load balancer" ≈35.96), ấn đóng ≈35.97; nhóm Client + mũi tên vào in ≈38.20–38.95 (lúc "Nó nhận request"); năm mũi tên ra + năm ô Server in lần lượt (0.15s/ô) ≈39.15–40.10 (lúc "rồi chia cho nhiều server"). | `eng_title` + `eng_sub`; tag `eng_client` ≈38.20, tag `eng_server` ≈40.10. Phụ đề `sub_b7a` 34.36–37.93, `sub_b7b` 37.93–40.92 | Plaque y 260–420; hộp y 620–860; client x≈170, server x 730–880 | Mõ (gỗ khô, 1 tiếng); tiếng giấy lật; ấn đóng; đàn tranh ngừng 0.3s rồi vào nốt nghiêm hơn (chuyển giọng "giải thích thẳng"); woodblock tách mỗi mảng in. |
| **B8** | 41.06–46.10 | Cùng sơ đồ. Chỉ còn một mũi tên "đang chọn" từ hộp đỏ đi lần lượt qua năm ô Server từ trên xuống dưới rồi vòng lại ô đầu (mũi tên cong vòng ở rìa phải, không có chữ số). Sau đó một lá thư **to dày** ("nặng") rơi vào ô thứ tư, ô đó phình ngang ~15% (trong khung x ≤ 880) với cột thư cao hơn hẳn các ô khác. | ≈41.22–42.32 mũi tên chọn nhảy qua 5 ô, mỗi ô sáng 0.2s, rồi vòng lại. ≈42.32 plaque nhãn in (`rr_term` + `rr_gloss`). ≈43.92 lá thư nặng xuất hiện cạnh hộp, ≈44.32 đi vào ô thứ tư (Mít), ô phình + chồng thư cao thêm ≈44.72; giữ 1.0s cuối cho người xem đọc "lệch". | Plaque nhãn: `rr_term` (monospace) + `rr_gloss`. Phụ đề `sub_b8a` 41.06–43.82, `sub_b8b` 43.82–46.22 | Plaque nhãn y 1110–1260; sơ đồ y 480–1060 | Woodblock đều (tick) khi mũi tên nhảy, nhịp ổn định; thư nặng: một tiếng "bịch" gỗ thấp, nhịp bị lệch. |
| **B9** | 46.40–52.16 | Cùng sơ đồ. Bên trái mỗi ô Server hiện một **cột thư nhỏ** (số lá khác nhau; cột ô thứ tư cao nhất, cột ô thứ hai thấp nhất; ô Quýt ở giữa). Một mũi tên từ hộp đỏ **chọn cột thấp nhất** (ô thứ hai, Dừa) và **đã chỉ vào ô đó ngay từ 46.40** (lúc VO nói "ít thư nhất"), không quét qua ô khác trước khi chốt. Để cột nghĩa là "đang làm" chứ không phải "đã nhận", trên đầu vài cột thỉnh thoảng một lá thư "xong" bay ra và cột thấp xuống. | ≈46.52–47.72 năm cột in lần lượt (0.2s). ≈48.22 plaque nhãn in (`lc_term` + `lc_gloss`). ≈49.32 hai lá "xong" bay khỏi hai cột (cột thấp xuống). ≈50.32–52.12 mũi tên chọn nhảy tới cột thấp nhất, giữ 0.8s, một lá thư rơi vào ô đó, cột cao thêm một nấc. | Plaque nhãn: `lc_term` + `lc_gloss`. Phụ đề `sub_b9a` 46.40–49.52, `sub_b9b` 49.52–52.27 | Cột thư x 620–680, y 480–1040; plaque y 1110–1260 | Woodblock tách mỗi cột; tiếng giấy bay khi "xong"; đàn tranh nốt chọn khi mũi tên chốt. |
| **B10** | 52.46–58.22 | Cùng sơ đồ. Ô giữa (Quýt) **chuyển xám**, hiện biểu tượng Quýt nằm đắp chăn thu nhỏ (`quytLie`); mũi tên từ hộp đỏ **vòng qua** ô xám sang các ô khác. Dấu ✗ (hai nét khắc) trên ô xám, dấu ✓ (nét khắc) trên bốn ô còn lại. Cuối nhịp ô xám **sáng lại** (mực xanh trở về), dấu ✓ thay ✗, mũi tên nối lại với ô đó. | ≈52.62–53.42 ô giữa (Quýt) xám dần (wash khối, không gradient) và mũi tên bẻ vòng qua (≈53.32). ≈53.72 plaque nhãn in (`hc_term` + `hc_ok`/`hc_bad` kèm dấu hình). ≈54.52–55.72 dấu ✗/✓ in lần lượt (✗ trước, ≈55.22). ≈55.92–57.02 hai lá thư đi qua, đều vòng qua ô xám. ≈57.12–58.12 ô sáng lại, mũi tên nối lại. | Plaque nhãn: `hc_term` (monospace) + hai dòng `hc_ok` / `hc_bad` kèm dấu ✓ ✗ vẽ bằng nét khắc. Phụ đề `sub_b10a` 52.46–54.52, `sub_b10b` 54.52–56.92, `sub_b10c` 56.92–58.27 | Plaque y 1100–1280 (3 dòng); ô xám y ≈ 640–740 (ô giữa) | Nhạc ngưng một nhịp khi ô xám; woodblock đục (✗) rồi sáng (✓); khi sáng lại: nốt đàn tranh đi lên. |
| **B11** | 58.52–63.56 | Cùng sơ đồ nhưng tập trung vào hộp đỏ: các mũi tên **từ mọi client dồn vào hộp**, dày hơn, hộp đỏ nhấp một lần. Sau đó **biểu tượng bàn phân thư được nhân đôi**: bản sao nét chấm hiện bên dưới hộp (y 880–1040), kèm hai mũi tên chấm (client → bản sao, bản sao → server) mờ. | ≈58.62 plaque cost in. ≈59.22–60.32 mũi tên client dày lên, hộp đỏ nhấp ≈60.32 (lúc "load balancer"). ≈61.72–62.92 bản sao nét chấm trượt ra từ dưới hộp (không phải "chuyển đổi", chỉ hiện song song). Không thêm chữ "failover/standby" (không có trong script). | `cost_label` (plaque, "Cái giá:" in Alfa 64, phần sau Serif 44). Phụ đề `sub_b11a` 58.52–61.22, `sub_b11b` 61.22–63.67 | Plaque y 1100–1260; bản sao y 880–1040, x 330–530 | Nốt trầm khi hộp nhấp; woodblock tách khi bản sao hiện; nhạc hơi thấp xuống. |
| **B12** | 63.86–73.94 | **Hai phần.** **12a (63.86–69.02), "Khác với làng":** hai ô tranh nhỏ chồng dọc. Ô trên (y 470–780): dân nhỏ (`danNonLa`) **ghé hỏi** Quýt nằm đắp chăn trên chõng (`quytLie`); trên đầu dân hiện bong bóng nghĩ có hình Quýt nằm đắp chăn thu nhỏ ("biết ai ốm"). Ô dưới (y 810–1100): biểu tượng máy chủ (giá 3 ngăn, hai chấm đèn; **mặt trống**) với bong bóng nói nét chấm chỉ có dấu "…" (không nói được gì), hộp đỏ LB thu nhỏ ở bên cạnh có dấu "?". **12b (69.12–73.94), "phải tự dò":** wash về sơ đồ chính: hộp đỏ LB và năm ô Server; biểu tượng **bàn tay hai ngón "bắt mạch"** từ LB gõ lần lượt vào từng ô, ô nào đáp thì hiện ✓; ô Quýt không đáp. Gần ô xám hiện **bộ đếm lỗi**: lá thư gửi tới ô bị gạch chéo, mỗi lần thêm một vạch kiểm đếm; ô chuyển xám khi vạch đầy. | 12a: panel in từ trên xuống (0.3s/ô). ≈65.32–66.92 (lúc "ở làng, ghé hỏi…") dân gõ nhẹ vào chõng, bong bóng nghĩ hiện ≈66.32. ≈67.12–68.82 bong bóng máy hiện "…" nhấp 8 fps. ≈68.92–69.12 wash khối đổi panel → sơ đồ (không cross-dissolve). 12b: ≈70.92–72.32 (lúc "gửi yêu cầu kiểm tra định kỳ") bàn tay gõ lần lượt các ô (mỗi ô 0.25s) rồi lặp, ô đáp thì sáng ✓. ≈72.52–73.82 (lúc "đếm những lần gửi bị hỏng") ba-bốn lá thư tới ô Quýt lần lượt bị gạch chéo, mỗi lần một vạch (vạch kiểm đếm, không gắn con số), ô xám. Giữ 0.3s cuối trước lật. | Plaque `differs_label` in ≈64.02 (giữ hết cả nhịp). Phụ đề `sub_b12a` 63.86–67.02, `sub_b12b` 67.02–69.07, `sub_b12c` 69.07–72.42, `sub_b12d` 72.42–74.12 | Plaque y 1160–1320 (2 dòng, x 100–900); panel/sơ đồ trong y 450–1130 | Mõ **không** dùng; woodblock nhịp "bắt mạch" đều (như nhịp tim) ở 12b; nốt đàn tranh "lệch" khi gạch chéo; cuối nhịp ngưng nhạc ở ≈73.82 để chuẩn bị lật lại. |

### Quay lại mặt trước

| Beat | Thời gian | Visual | Chuyển động / camera | Text overlay (biến) | Vị trí | Âm thanh |
|---|---|---|---|---|---|---|
| **B13** | 74.24–76.48 | **Tờ E** (sân đình): bàn phân thư dưới cây đa, người chia thư sau bàn; năm người đưa tin **cùng chạy** ra năm ngõ (mỗi người một hướng, dáng `run`, thư trong tay). Cụ Bá đứng cạnh bàn, tay buông thoải mái; không có dân nhỏ lẫn vào (tránh đè lên đội đưa tin). Con ấn đỏ đóng ở góc tranh. | Lật ngược 2D: co `scaleX` mặt sau trong 73.67–73.97 (lúc VO B12 còn nói "…bị hỏng"), mở mặt trước 73.97–74.47. Khoá khung; bước chạy 8 fps. Cartouche đỏ son: câu 1 in ≈74.22, câu 2 in ≈75.17 (lúc "Phải chia…"). Con ấn đóng ≈75.72 (scale 1.35→1) ở góc tranh trái-trên. | `closing_line` cartouche đỏ son 44px (2 dòng: "Thêm người chưa đủ." / "Phải chia việc cho đều."), làm **phụ đề thay thế** cho nhịp này. Hiện 74.12–76.77 | Cartouche y 1180–1330, x 100–900. Ấn x≈180, y≈330. Năm ngõ trong y 450–1150 | Đàn tranh giai điệu đầy; ấn đóng thump + tiếng giấy dính; sáo kéo dài. |
| **B14 teaser** | 76.78–79.90 | **Tờ F.** Cam đứng ngoài cửa lò rèn, tay cầm thư, nhìn vào; bên trong cửa, bác Thiết (`bacThiet`, nhỏ) đang quay lưng với búa bên đe; vòng mặt trời thấp ngả về phải, cho cảm giác đợi lâu. | Trượt phải→trái 0.2s ở gap 76.48–76.78. Cam đổi chân, nhìn trời rồi nhìn thư (8 fps); lửa lò nhấp 8 fps; mặt trời hạ chậm 12 fps (76.82–79.82). Đẩy chậm 100→104%. | Plaque `next_ep` ≈76.92. Phụ đề `sub_b14` 76.78–80.12 (3 dòng) | Plaque y 260–430 (2 dòng); Cam x≈380 | Nhạc hẫng: sáo kết ở nốt chưa giải; tiếng búa đập xa; giấy nhẹ. |
| **B15 đuôi** | 79.90–83.90 | Tranh rửa về giấy trắng (paper is the white), chỉ còn con ấn đỏ giữa khung, thêm plaque nhỏ miễn trừ. | 79.90–80.45 tranh "rút" về giấy (wash back). 80.45–80.80 ấn đóng giữa khung. 80.62–80.97 plaque miễn trừ in (cùng lúc ấn, bỏ giấy trống). 80.97–85.00 giữ tĩnh; nhạc tắt dần, im lặng từ ≈84.55. | `disclaimer_fiction` ("Làng Đình Sinh là làng hư cấu.") và `disclaimer_tts` ("Giọng đọc được tạo bằng TTS.") — hai dòng trong một plaque nhỏ, 44px, hiện 80.62–85.00 (≈4.4s; đủ in rõ ≈4.0s) — v3.1: kéo đuôi 4.0 → 5.1s | Ấn y≈760; plaque y 950–1130, x 100–900 | Một nốt đàn tranh ngân; sau đó im lặng hoàn toàn (cả đuôi hồi âm). |

## Phụ đề: nguyên văn từng mẩu

Nguyên văn lấy từ `vo.json`, chỉ cắt ở dấu câu. Mốc ≈ ước theo âm tiết; chuẩn hoá bằng căn chỉnh từ trước khi dựng. Ghép các mẩu trong một nhịp phải ra đúng `text` của nhịp đó.

| Id | ≈ Bắt đầu–kết thúc (s) | Nội dung |
|---|---|---|
| `sub_b1` | 0.00–3.30 | Năm người đưa tin. Một người ngập thư, bốn người ngồi chơi. |
| `sub_b2a` | 3.34–5.55 | Làng Đình Sinh, năm ấy có một nghìn người, |
| `sub_b2b` | 5.55–9.00 | và một đội đưa tin năm người. Ai gửi thư thì tự tìm một người. |
| `sub_b3` | 9.24–12.00 | Lúc thư còn ít: không sao. Ai rảnh thì chạy. |
| `sub_b4a` | 12.18–14.75 | Lúc thư nhiều: dân quen ai thì tìm người đó. |
| `sub_b4b` | 14.75–16.35 | Mà cả làng đều quen Cam. |
| `sub_b4c` | 16.35–18.60 | Cam chạy không xuể, bốn người kia ngồi gốc đa. |
| `sub_b5a` | 18.72–21.69 | Rồi Quýt ốm. Không ai biết, vẫn dúi thư cho Quýt. |
| `sub_b5b` | 21.69–23.10 | Thư nằm im ba ngày. |
| `sub_b6a` | 23.10–25.56 | Cụ Bá cho đặt một bàn phân thư ở sân đình. |
| `sub_b6b` | 25.56–28.06 | Lúc đầu, bàn chia lần lượt: người này rồi người kế. |
| `sub_b6c` | 28.06–30.26 | Sau, bàn giao cho ai đang cầm ít thư nhất. |
| `sub_b6d` | 30.26–31.66 | Ai ốm thì tạm không giao. |
| `sub_b6e` | 31.66–34.06 | Có điều: giờ lá thư nào cũng phải qua cái bàn ấy. |
| `sub_b7a` | 34.36–37.93 | Trong hệ thống, cái bàn ấy là load balancer — bộ cân bằng tải. |
| `sub_b7b` | 37.93–40.92 | Nó nhận request rồi chia cho nhiều server phía sau. |
| `sub_b8a` | 41.06–43.82 | Chia lần lượt gọi là round robin. Đơn giản, |
| `sub_b8b` | 43.82–46.22 | nhưng việc nặng nhẹ khác nhau thì máy vẫn có thể lệch tải. |
| `sub_b9a` | 46.40–49.52 | Giao cho người ít thư nhất gọi là least connections: |
| `sub_b9b` | 49.52–52.27 | request đi tới server đang có ít kết nối nhất. |
| `sub_b10a` | 52.46–54.52 | Bỏ qua người ốm là health check: |
| `sub_b10b` | 54.52–56.92 | server bị coi là không khoẻ thì tạm không nhận request, |
| `sub_b10c` | 56.92–58.27 | khoẻ lại mới được giao việc tiếp. |
| `sub_b11a` | 58.52–61.22 | Cái giá: mọi request đều qua load balancer, |
| `sub_b11b` | 61.22–63.67 | nên chính nó cũng cần có bản dự phòng. |
| `sub_b12a` | 63.86–67.02 | Khác với làng ở chỗ: ở làng, ghé hỏi là biết ai ốm. |
| `sub_b12b` | 67.02–69.07 | Máy hỏng thì thường không nói được gì. |
| `sub_b12c` | 69.07–72.42 | Load balancer phải tự dò — gửi yêu cầu kiểm tra định kỳ, |
| `sub_b12d` | 72.42–74.12 | hoặc đếm những lần gửi bị hỏng. |
| B13 | 74.12–76.77 | thay bằng cartouche đỏ son `closing_line` (cùng nguyên văn: "Thêm người chưa đủ. Phải chia việc cho đều.") |
| `sub_b14` | 76.78–80.12 | Nhưng rồi… người đưa tin lại phải đứng chờ người nhận viết thư trả lời. (3 dòng: "Nhưng rồi… người đưa tin" / "lại phải đứng chờ người nhận" / "viết thư trả lời.") |

## Bảng biến chữ (tái dùng cho bản EN)

Thuật ngữ giữ nguyên chính tả gốc trong mọi ngôn ngữ. Đặt vào `captions/` hoặc file i18n của tập; bản EN do `localizer` điền. Chuỗi có " — " được tách thành tiêu đề + dòng phụ (xem quy ước plaque).

| Khoá | Giá trị VI | Ghi chú |
|---|---|---|
| `hook_text` | 5 người đưa tin — 1 người ngập thư | Alfa Slab hoa, 2 dòng |
| `village_name` | Làng Đình Sinh | cartouche B2 dòng 1 |
| `village_pop` | 1.000 người | dấu chấm ngăn nghìn (EN: 1,000); `ASSUMPTION` |
| `village_team` | 5 người đưa tin | B2 dòng 2 sau `village_pop`, nối bằng " · " |
| `head_few` | Thư ít — không vấn đề | |
| `head_many` | Thư nhiều — dồn hết vào Cam | |
| `head_sick` | Quýt ốm — thư vẫn tới tay Quýt | |
| `desk_title` | Bàn phân thư | |
| `desk_step1` / `desk_step2` / `desk_step3` | lần lượt / ít thư nhất / ai ốm thì nghỉ | ba chip thay nhau ở B6 |
| `eng_title` | LOAD BALANCER | giữ nguyên EN |
| `eng_sub` | bộ cân bằng tải | |
| `eng_client` / `eng_server` | Client / Server | giữ nguyên EN |
| `rr_term` / `rr_gloss` | round robin / = chia lần lượt | |
| `lc_term` / `lc_gloss` | least connections / = ít việc đang làm nhất | |
| `hc_term` | health check | |
| `hc_ok` / `hc_bad` | khoẻ / không khoẻ | đi kèm dấu ✓ ✗ vẽ bằng nét khắc, không phải chữ |
| `cost_label` | Cái giá: một chỗ mọi request phải qua | "Cái giá:" là phần đầu, còn lại là dòng phụ |
| `differs_label` | Khác với làng: máy hỏng không nói được — phải dò | 2 dòng |
| `closing_line` | Thêm người chưa đủ. Phải chia việc cho đều. | cartouche đỏ son; nhãn `OPINION` trong script (câu kết series) |
| `next_ep` | Tập sau: Người đưa tin đứng chờ ở ngõ | |
| `disclaimer_fiction` | Làng Đình Sinh là làng hư cấu. | theo `publish-notes.md` |
| `disclaimer_tts` | Giọng đọc được tạo bằng TTS. | |
| `sub_*` | xem bảng phụ đề | đồng bộ với `vo.json` |

Mọi hình (thẻ "ốm", cột thư, bộ đếm lỗi, dấu ✓ ✗, bong bóng "…" và "?") **không có chữ vẽ vào**; "…" và "?" là hình khắc (không dùng font).

## Nhân vật và prop dùng

**Nhân vật (bộ cố định `cast.js`):** `cam` (khăn đỏ), `quyt` (vàng), `dua` (xanh), `mit` (đen), `na` (trắng), các dáng ngồi `duaSit`, `quytSit`, `mitSit`, `naSit` và dáng nằm ốm `quytLie` (mới, B5/B10/B12); `cuBa` (B6, B13); `danNonLa` và `beHaiBui` (dân nhỏ, người chia thư); `bacThiet` (B14, nhỏ, tuỳ chọn). Không dùng: `danQuaiThao` (yếm đỏ dễ lẫn khăn đỏ Cam), `baHai`, `ongLanh`, `chuTao`, `ongCong`, `anhTuan`, `thayPhuc`, `nguoiLa`. Không gắn tên chữ lên hình.

## Asset cần dựng (ngoài cast đã có)

| Asset | Dùng ở | Ghi chú |
|---|---|---|
| Tờ A (ngõ + gốc đa), hai trạng thái hook/queue | B1, B4 | Nối tiếp "Tờ 3" tập 1; thêm quạt (prop mới) cho bốn người ngồi; đống thư ngập chân Cam |
| Tờ B: luỹ tre có năm cổng ngõ + sân đình | B2–B4 | Tái dùng cây đa, mái đình, luỹ tre trong `scene.js`; "sân có 5 ngõ" của tập 1 có thể dùng lại |
| Tờ D: nhà Quýt, chõng tre, chăn hoa thoi, chồng thư phủ bụi, ba vòng mặt trời | B5 | Chõng (`chongShape`), chăn: prop; Quýt dùng dáng mới `quytLie` (cast.js: mắt nhắm, chăn, gối, tay áo đen); giọt mồ hôi: tuỳ chọn `sweat` |
| Bàn phân thư: bàn gỗ + giá năm ô có dải khăn màu + thẻ "ốm" (hình Quýt nằm đắp chăn thu nhỏ) | B6, B13, B7 (biểu tượng) | Prop mới; vẽ lại thu nhỏ làm biểu tượng LB |
| Chồng thư/cột thư có độ cao biến thiên; thư "nặng" (dày, to) | B6, B8, B9, B12 | Prop mới |
| Biểu tượng server (giá 3 ngăn, hai chấm đèn, mặt trống) | B7–B12 | Dựa `engLayers` trong `pages.js` / "biểu tượng máy chủ" tập 1; ô Server kèm đầu người đưa tin nhỏ có dải khăn |
| Hộp đỏ LB; nhóm client; mũi tên chọn; mũi tên vòng; bản sao nét chấm; dấu ✓ ✗ bằng nét khắc; bộ đếm vạch; bàn tay hai ngón "bắt mạch"; bong bóng "…" / "?" | B7–B12 | Vẽ lại theo lưới safe zone (không dùng nguyên `engineering-frame.jpg`) |
| Hiệu ứng lật 2D mặt trước ↔ mặt sau | B7, B13 | Tái dùng từ tập 1 |
| Tờ F: cửa lò rèn (mái, ống khói, đe, lửa), mặt trời hạ | B14 | Lò rèn nguội của tập 1 B5 + thêm lửa; `bacThiet` đứng quay lưng nếu cần dáng mới |
| Cartouche phụ đề, cartouche đỏ son, plaque, chip, plaque miễn trừ, ấn đỏ | toàn tập | Font OFL self-host `fonts/`; thử dấu `ặ ữ ỗ ợ ỷ ẫ`; chip/plaque nhãn có mono OFL cho thuật ngữ Anh |
| Nhạc ~84s + SFX (mõ x1, woodblock, ấn đóng, giấy lật, giấy đặt/bay, bước chân gỗ, quạt, búa xa) | toàn tập | License ghi `assets/LICENSES.md`; sáo = flute thay thế; "đàn bầu" chỉ xấp xỉ |

## Ghi chú cho motion-producer

- Mọi `start` lấy từ `vo.json`; frame = round(giây × 24). Đặt VO ở frame 0, đừng đổi tốc độ. Tổng **2040 frame** (85.00s).
- Mũi tên, plaque, chip, tag sơ đồ đều là layer riêng để thay chữ EN; không bake chữ vào ảnh nền.
- Cụ Bá và đội đưa tin dùng đúng bản trong `cast.js`, không vẽ lại. Trong cảnh nhiều người dùng màu khăn để phân biệt đội đưa tin; dân nhỏ chỉ `danNonLa`, `beHaiBui`.
- Trong B9 cột thư đại diện việc **đang làm** (thư xong thì bay ra và cột thấp xuống), không phải tổng thư đã nhận. Trong B8 thư "nặng" chỉ là hình ảnh cho "việc nặng nhẹ khác nhau", **không** thêm con số (script không đưa số 2x lên video).
- B10: ô Quýt chỉ xám **tạm thời**, rồi sáng lại; không vẽ ô bị "xoá" hay "chết". B11: bản sao nét chấm chỉ nói "bản dự phòng", không thêm chữ chuyển đổi/failover. B12: vạch kiểm đếm không có ngưỡng cụ thể.
- Kiểm thử trên điện thoại: xem preview trong khung UI TikTok/Reels/Shorts (phụ đề không bị che, phải/dưới trống).
- Không thêm lời đọc, thuật ngữ, con số hay nhãn kỹ thuật ngoài bảng biến. Nếu phát hiện ý kỹ thuật cần đổi → ghi vào đây và báo quay lại fact-check.

## Điểm chưa chắc / cần user hoặc lead xem

1. **Mốc con (≈) là ước theo âm tiết.** Cần forced alignment trước khi dựng, đặc biệt: khoảng nghỉ trong B4 (chỗ trượt sang Tờ A ≈16.1–16.35), các ranh giới câu trong B6 và B12, và vị trí đọc "load balancer"/"least connections"/"health check" (TTS đọc thuật ngữ Anh, xem `pronunciation.tsv`).
2. **Mõ không nằm trong VO.** Script ghi "(tiếng mõ)" ở nhịp 7 nhưng VO không đọc. Storyboard thêm mõ như SFX ở 34.11 (trong gap 0.3s) và lật 2D ôm lấy hai bên. Gap 0.3s ngắn nên nhịp lật bắt đầu từ cuối B6 ("cái bàn ấy") mở sang đầu B7. Nếu muốn lật trọn trong gap, cần bớt thời lượng lật còn ~0.3s.
3. **Chuỗi ba bước B6 ("lần lượt → ít thư nhất → ai ốm thì nghỉ")** không hiện cùng lúc vì không vừa 44px trong x 100–900; chia thành ba chip thay nhau + ba chấm tiến độ. Nếu cần hiện cả chuỗi để người xem tắt tiếng đọc nhanh, cân nhắc 3 dòng trong plaque.
4. **Thẻ "ốm" ở B6** (script ghi thẻ "ốm") vẽ bằng **hình** Quýt nằm đắp chăn, không chữ, để tái dùng song ngữ. Cần user đồng ý.
5. **Hình thể Quýt ốm (đã giải quyết ở v3):** người làm yêu cầu dáng nằm; đã thêm `quytLie` vào `cast.js` và ghi ở `series/dinh-sinh/cast.md` (nằm trên chõng, gối, chăn hoa thoi, nhắm mắt, giọt mồ hôi; giữ khăn vàng, áo đen).
6. **Prop/dáng mới:** quạt cho bốn người ngồi; chõng + chăn; bàn phân thư; bàn tay "bắt mạch" (cố ý không dùng thầy Phúc vì tập 29 mới giới thiệu, nhưng hình hai ngón tay gợi trước nhân vật đó; chấp nhận hay đổi biểu tượng?); `bacThiet` đứng quay lưng ở B14 (script chỉ ghi Cam, bác Thiết là chi tiết hình ảnh thêm, bỏ được).
7. **Phụ đề giữ ngắn hơn quy tắc max(1.8s, nói + 0.6s):** `sub_b4b` (≈1.6s), `sub_b5b` (≈1.4s), `sub_b6d` (≈1.4s), `sub_b10c` (≈1.35s). Vì mẩu sau thay ngay; QA xác nhận đọc kịp. B13 cartouche đỏ son giữ ≈2.65s (< nói 2.24 + 0.6 = 2.84): kéo dài được tới sát B14 nếu cần.
8. **Phụ đề 3 dòng ở B14** (71 ký tự) vượt "tối đa 2 dòng"; tách thành 2 mẩu 2 dòng sẽ ngắn hơn quy tắc giữ. Giữ 3 dòng như B10 tập 1.
9. **"Một điểm nhấn đỏ" ở mặt sau vs khăn Cam đỏ** trên đầu người đưa tin nhỏ cạnh ô Server: dải khăn năm màu có thể làm loãng điểm nhấn. Giải pháp thay thế: đầu người đưa tin để nét đen, chỉ ô Quýt (ô giữa, người ốm) mang màu vàng; user/QA xem thử.
10. **Lặp chữ giữa plaque và phụ đề** (B1 `hook_text`, B12 `differs_label` gần giống phụ đề cùng lúc) theo đúng on-screen của script. Nếu rối khi xem thử, QA quyết bỏ một.
11. **Cỡ chữ plaque tiêu đề:** dùng Alfa Slab 64px (docs/04 ≥64px; STYLE ≈60px), chữ phụ/nhãn 44px, không dùng 33px của STYLE. Giữ nhất quán với tập 1.
12. **Hook (nhãn `ASSUMPTION`) có chữ số "5" và "1" trong `hook_text`.** Chúng chỉ lặp lại VO ("năm", "một"), không phải số liệu mới; xác nhận không cần nguồn.
13. **Cái giá ở B11** chỉ dùng hình "bản sao nét chấm"; script ghi ý "bản dự phòng" dựa gián tiếp S4 (xem ghi chú fact-check). Không thêm chú thích nào khác về cách chuyển đổi.
14. **Chung với tập 1:** cast chưa được user xem lại; 24 fps chưa xác nhận trên từng nền tảng; safe zone chưa xác minh với tài liệu nền tảng; nhãn AI TikTok chưa xác minh; chưa có chuyên gia kiểm tra bảng màu/chất liệu (bible §8). Đuôi 4.0s (miễn trừ + TTS) vẫn do user quyết (nếu bỏ dòng TTS trên video thì đuôi còn ~2.5s).
15. **Câu kết `OPINION`:** `closing_line` hiện không có tiền tố "Theo mình…" (đúng như tập 1, là câu kết series). Nếu dự án muốn đánh dấu rõ trên video, cần quyết cho cả series.


## Lịch sử sửa
- **v3 (2026-10-26)** — theo script v3 (yêu cầu của người làm): người ốm Dừa → **Quýt** (B5, thẻ "ốm" B6, ô xám B10, ảnh B12); Dừa vào chỗ Quýt ở gốc đa (B1, B4) và ở cổng/ô thứ hai (B2–B4, B6–B13), Quýt thành người ở giữa/ô giữa nên dải màu: ô giữa ở mặt sau mang khăn vàng, dải trên bàn phân thư đỏ–xanh–vàng–đen–trắng; thêm dáng nằm `quytLie`; B7 "Trong phần mềm" → "Trong hệ thống". VO nhịp 5 (3.92 → 4.08s) và nhịp 7 (6.24 → 6.40s) tạo lại bằng TTS cục bộ → mọi nhịp từ B6 trở đi lệch +0.16s, từ B8 +0.32s; tổng VO 79.58 → 79.90s, phim 83.58 → 83.90s (2014 frame). Mốc con trong B5 và B7 đo lại bằng silencedetect + Whisper trên VO mới; B6, B8–B14 dời đều.
- **v3.1 (2026-10-26)** — sửa 3 lỗi minor của QA, không đổi VO/script: (1) B9 mũi tên bàn phân thư chỉ vào ô thấp nhất (ô thứ hai) từ 46.40; (2) đuôi B15: bỏ ≈0.35s giấy trống (ấn 80.45, plaque 80.62), kéo đuôi 4.0 → 5.1s, tổng 83.90 → 85.00s (2040 frame), nhạc/mix dời theo; (3) B13 cartouche dòng 2 vào 75.36–75.66 (VO 75.48), ấn 75.66, cartouche giữ tới ≈76.70 (dòng 2 hiện ≈1.3s), chồng nhẹ lên lúc trượt sang B14 nhưng phụ đề B14 vẫn vào 76.78. Chữ/phụ đề/SRT giữ nguyên.
