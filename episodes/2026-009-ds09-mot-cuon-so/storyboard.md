# Storyboard — 2026-009-ds09-mot-cuon-so

- **Tập:** ds09 "Một cuốn sổ, một ngọn đèn dầu" (tập 9/30) · `script.vi.md` **v3** · fact-check `passed` (re-check v3, 2026-10-27). Chỉ bản **vi** (bản EN tạm dừng), nhưng mọi chữ vẫn là biến để sau này localize.
- **Công cụ chính:** `lemo-opuscar`, style `dong-ho` (`brand/styles/dong-ho/`, bản gốc `~/lemo-my-styles/dong-ho/`), 1080×1920, **24 fps**. Lý do: giữ một style cho cả mùa (`docs/06-tooling.md`); series flagship có phong cách nghệ thuật; dùng lại engine, bộ nhân vật và props đã dựng ở ds01–08. Cấu trúc như ds08: mặt trước (chuyện làng) → **lật 2D sang mặt sau** (Engineering, mực chàm, một điểm đỏ) → lật về mặt trước (câu kết) → teaser → đuôi.
- **Thời lượng — dựng từ `vo.json` THẬT** (`assets/audio/vo.vi/vo.json`, voice Thanh Bình, gap 0.3s): 15 nhịp + nhịp `outro` (nhịp 16 trong file). Nhịp 15 hết **78.04s**; gap 0.6s; outro bắt đầu **78.64s**, dài 2.32s (hết **80.96s** = `total`). Đuôi thêm **2.24s** → hình hết **83.20s = frame 1997** (trong khoảng 30–90s). Frame = round(giây × 24). Cột thời điểm của script (~90s) bị bỏ vì lệch ~12s so với VO thật. Đã đối chiếu `start + duration + 0.3 = start nhịp sau` cho nhịp 1–14 (ví dụ 0+2.24+0.3 = 2.54; 17.52+8.24+0.3 = 26.06; 75.32+2.72 = 78.04) và `78.04 + 0.6 = 78.64` cho outro.
- **Nhạc / SFX:** đàn tranh (mẫu thật, CC0), sáo (flute thay thế, không phải sáo trúc thật), woodblock, chiêng nhỏ, foley giấy/gỗ/lửa lép bép/dầu đổ/bước chân/đám đông. **Mõ chỉ dùng một lần, lúc lật sang mặt sau, trong gap nhịp 6→7: ≈33.62s (gap 33.50–33.80)** (bible §8). Mọi tick/cộp/đóng dấu/biển hạ dùng woodblock hoặc foley, không dùng mõ. Không dùng nhạc có bản quyền; ghi license từng mẫu vào `assets/LICENSES.md` của tập (khuôn lấy từ ds05–08). Mix: nhạc thấp hơn VO ~8 dB, ambience ~4 dB, −14 LUFS, true peak ≤ −1 dBTP, `mux.sh` grain 0.
- **Giọng đọc:** TTS VieNeu-TTS v3 Turbo, Thanh Bình. Đặt VO tại 0.00s; **không** cắt hay giãn. Mọi mốc đầu/cuối nhịp tính từ `start`/`duration` trong `vo.json`. Script ghi "(tiếng mõ)" ở nhịp 7 nhưng VO **không** đọc → mõ là SFX thêm ở gap. VO có các từ tiếng Anh `single point of failure`, `redundancy`, `replication`, `replica`, `availability`, `database`, và "Follow" (outro): QA nghe lại (xem "Điểm chưa chắc" #3).
- **Nhãn bắt buộc:** `disclaimer_fiction` + `disclaimer_tts` hiện ở đuôi **cùng lúc** câu outro (78.64s). Chân mô tả đầy đủ theo `series/dinh-sinh/publish-notes.md`.
- **Câu outro cố định (bible §5):** "Follow kênh và ấn thích để không bỏ lỡ video mới!" Phụ đề cháy hiện **nguyên văn** (biến `outro_line` = `sub_outro`, nguồn `series/dinh-sinh/outro.vi.txt`). Không sửa chữ, không bỏ. Outro nằm **sau teaser** (nhịp 15).
- **Mốc con (≈)** trong mỗi nhịp ước theo số ký tự (`vo.json` chỉ có mốc theo nhịp). Mốc đầu/cuối nhịp là **chính xác**. Trước khi khoá dựng: căn mốc con từ audio (silencedetect + onset, như ds05–08).
- **Yêu cầu của user áp dụng ở đây:** không để vàng lan tràn; nhân vật / đồ vật / nền tách màu rõ; có ngọn đèn dầu, lửa cháy sém sổ, biển "Không bán chịu", ba cuốn sổ ở ba mái nhà, sơ đồ mực chàm mặt sau; sơ đồ Database/Primary/Replica đúng script, không thêm số liệu / khẳng định mới.

## Tái sử dụng và dựng mới

Tôi đã mở và đối chiếu: `brand/styles/dong-ho/demo/cast.js` (nhân vật), `episodes/2026-008-ds08-ca-lang-gui-lai/video/props.js` và `props8.js` (hàm vẽ). **Chưa** mở `main.js` / `story.js` / `common.js` / `props7.js` của ds08 và `video/` của ds05–07, nên chưa xác nhận API cảnh (`sheet`, `tags`, camera, lật 2D, plaque); motion-producer đối chiếu khi dựng.

**Tái dùng (đã thấy tên hàm):**
- Nhân vật (`cast.js`): `cam` / `drawCourier('cam', …)` (dáng `run`/`hold`), `drawCourier('quyt'|'dua'|'mit'|'na', …)`, `cuBa` (`k.opt = { point: true, scroll: true }` đã có), `baHai`, `ongLanh`, `danNonLa` (theo `cast.md`; hàm chưa mở).
- `props.js` (ds08/video, gồm ds02+ds03): `mailbox` (dùng `fill:null, roof:'G'` để khỏi vàng/đỏ), `stall` (quầy; xem prop sửa cộng thêm), `crossMark`, `checkMark`, `tally`, `qMark`, `thoughtBubble`, `dottedRing`, `camIcon`, `letterBlk`, `stackAt`, `waterPatch` (không cần).
- `props8.js` (ds08): `lampInk` (đèn dầu, halo vàng ≤200px), `thickBook` (sổ dày, bìa teal, gáy đỏ), `serverBox`, `clientBox`, `slimArrow`, `letterPile`, `earth` (dải đất vàng hẹp y 1180–1290; bỏ phần cầu), `reveal` (in dần; ở `props.js`).
- Cartouche phụ đề, plaque `X — Y`, cartouche đỏ son, con ấn, plaque miễn trừ, wash, lật 2D mặt trước ↔ mặt sau, giấy dó mặt sau mờ xuyên qua: lấy từ ds06–08.

**Dựng MỚI cho ds09 (prop / pose chưa có):**
1. `lampTipped(k, cx, by, s, ang, P)` — đèn dầu **nghiêng/đổ** (xoay `lampInk` 0→~75°, thêm giọt dầu); ngọn lửa vàng nhỏ nhấp 8 fps.
2. `oilSpill` — vệt dầu chảy trên mặt bàn (nét chàm, **không tô vàng**).
3. `fireOnBook(k, x, y, s, P)` — lửa **liếm mép sổ**: lưỡi đỏ + lõi vàng, ≤150×170px, nhấp 3 pha 8 fps; vài tàn lửa chấm vàng nhỏ.
4. `burntBook(k, cx, cy, s, char)` — `thickBook` + mép giấy **cháy sém đen** (đa giác nhọn, tô `K`, `char` 0..3 = lan dần), vài cuộn khói nét chàm. Gáy đỏ nằm bên TRÁI, lửa ở mép giấy bên PHẢI (cách ≥200px) để hai mảng đỏ không dính nhau.
5. `signBoard(k, cx, y, w, h)` — **biển gỗ treo** "Không bán chịu": tấm ván giấy trắng viền chàm, hai dây treo, viền đỏ son mảnh; **chữ do `main.js` in** (biến `sign_nocredit`, Noto Serif 700 ≥44px). Có animation hạ xuống 3 bước (8 fps) và kéo lên.
6. `thinBook` — sổ mỏng gập (B3), cùng bìa teal + gáy đỏ như `thickBook` nhưng dày ~25%.
7. `anThu` (án thư: bàn thấp nét chàm, **không tô vàng**) và `nhaThuBa` (nhà thủ bạ mở mặt trước: mái ngói teal + nét chàm, hai cột chàm, án thư bên trong). **Không** dùng `gateHouse` (mái đỏ + cột vàng, quá nhiều đỏ/vàng).
8. `ongLanhLie` — ông Lành **nằm ốm** trên chõng (kính tròn, râu dê, nhắm mắt, đắp chăn hoa thoi teal, giọt mồ hôi). Khuôn theo `drawQuytLie`. Chõng **nét chàm, không tô vàng**: thêm tham số `fill` vào `chongShape` (cộng thêm, mặc định vẫn `'Y'`) hoặc dựng `chongInk`.
9. **Tùy chọn cộng thêm vào `cast.js`: `ongLanh` nhận `k.opt.noLedger = true`** để không vẽ cuốn sổ nhỏ vàng trong tay (xem "Vấn đề cần quyết" #2). Cộng thêm, không đổi gì đã có; cập nhật `cast.md`.
10. **Tùy chọn cộng thêm `stall(..., { canopy: 'G', wood: null })`** để quầy bà Hai không đỏ/vàng chồng lên yếm đỏ (mặc định giữ nguyên) — xem "Vấn đề cần quyết" #4.
11. Ba kiểu mái ở Tờ R: `roofHouse` (nhà ông Lành, ngói teal nhỏ), `roofDinh` (đình, mái cong lớn, **ngói teal** không đỏ), `roofHouse` biến thể (nhà cụ Bá, thêm tán cây nét chàm) + `bookAlcove` (cuốn sổ đặt trên bệ dưới mái; dùng `thickBook` thu nhỏ).
12. `pageLeaf` — một trang giấy rời (hình chữ nhật nghiêng, vài nét ngang, **không chữ**) cho Cam cầm và cho mũi tên chép (B6, B10).
13. `moon` (vầng trăng khuyết nét chàm, không vàng), `sunMark` (vòng mặt trời nét chàm) và `threeSuns` (ba vòng, tô lần lượt) — "ba ngày liền" (B5).
14. **Mặt sau:** `bookInk` (sổ vẽ chỉ nét chàm, không màu, không gáy đỏ); `dbBox(k, x0, y0, x1, y1, {state})` = `serverBox` + `bookInk` thu nhỏ trên mặt hộp, trạng thái `normal | crossed | lit | ghost`; `ledgerLines(k, box, n)` (n vạch ngang trong hộp = "các dòng đã ghi", **hình, không số**); `coinStack` (đồng xu chàm: vòng + lỗ vuông, chồng 1–3, **không $, không số tiền**); `plusMark`; `dashedBracket` (khung đỏ nét đứt); `dashedGhostArrow`.
15. `miniRoof` (đình cong / nhà ông Lành) và `tallyMark` biến thể (dùng `tally` có sẵn) cho teaser B15.
16. Tờ tranh mới: **Tờ P** (hai ô trên–dưới), **Tờ H** (nhà thủ bạ mở), **Tờ L** (đường dồn về sổ), **Tờ R** (ba mái nhà), **Tờ M** (chợ mở lại), **Tờ N** (teaser hai cuốn sổ), **Tờ D** (mặt sau, một tờ, sơ đồ đổi dần).

## Quy ước dựng (giữ như ds01–08)

**Safe zone:** trên 250px, dưới 450px (chữ/khung chính không xuống dưới y=1470), phải 180px (không đặt gì quan trọng ở x>900), trái 60px. Cột chữ an toàn **x 100–900**.

```
y=0    ┌──────────────────────────────┐
       │ (UI nền tảng, bỏ trống)      │
y=250  ├──────────────────────────────┤
       │ PLAQUE TIÊU ĐỀ  y 260–420    │  1 chỗ cố định cho plaque đầu nhịp
y=450  │ TRANH / SƠ ĐỒ   y 450–1320   │  nhân vật, ô tranh, nhãn, cartouche đỏ
y=1320 │                              │
y=1340 │ PHỤ ĐỀ cartouche y 1340–1460 │  tâm ≤ y 1400, rộng ≤ 800
y=1470 ├──────────────────────────────┤
       │ (UI nền tảng, bỏ trống)      │
y=1920 └──────────────────────────────┘
```

- **Phụ đề cháy:** cartouche kem `#f4eed9`, viền đôi, ấn đỏ nhỏ bên trái, Noto Serif 600 **44px** (≈33 ký tự/dòng, tối đa 2 dòng, ≤66 ký tự/mẩu). Chữ **nguyên văn `text`** trong `vo.json`, chỉ cắt ở dấu câu hoặc ranh giới câu; ghép các mẩu trong nhịp ra đúng `text`. In bằng reveal mask 0.3s, tắt bằng fade; tắt mẩu cũ ≥0.08s trước khi in mẩu mới. Phụ đề là **lớp phủ riêng, không bị lật cùng tờ tranh**.
- **Plaque đầu nhịp (`X — Y`)**: tên biến lưu cả chuỗi, tách ở " — " **đầu tiên** (hoặc " · " / ": " khi bảng biến ghi); phần đầu Alfa Slab One hoa 64px, phần sau Noto Serif 700 44px. Plaque mới **thay** plaque cũ tại cùng chỗ (y 260–420). Ấn nhỏ "đóng" (scale 1.35→1 trong 0.2s) khi plaque đầu tiên của một cảnh hiện.
- **Chữ thuật ngữ (mặt sau):** thuật ngữ tiếng Anh (`Database`, `Primary`, `Replica`, `database`) bằng Noto Sans Mono (OFL), giải nghĩa bằng Noto Serif 44px. Mọi chữ tối thiểu 44px.
- **Chuyển cảnh nằm trong gap 0.3s** (nhịp 15 → outro có gap 0.6s dành cho wash về giấy trắng).
- **Nhịp chuyển động:** nhân vật/lửa 8 fps (bước 3 frame), camera 24 fps. Phần lớn khung tĩnh, mỗi cảnh 1–2 chuyển động nhỏ, mỗi chuyển động "đọc" giữ ≥ ~1s (ngoại lệ có ghi chú: B1, B3, B14, B15, và B5/B6 dày — xem "Điểm chưa chắc").
- **Bảng màu (bắt buộc, từ ds04 v2 + memory dự án):**
  - Nền chính là **giấy trắng**; **vàng không bao giờ chiếm quá ~12% diện tích khung (mục tiêu <8%)**. Vàng chỉ dùng cho: dải đất hẹp (y 1180–1290), ngọn lửa đèn / lõi lửa trên sổ + halo ≤200px, khăn Quýt / áo Mít / bao Cam (nhân vật), dải trang trí nhỏ ở áo cụ Bá / ông Lành. **Không** tô vàng nền, mái, nhà, án thư, chõng, biển, quầy (gỗ), bàn.
  - Tách màu theo vai: **nhân vật** = màu đã khoá trong `cast.js`; **đạo cụ** (sổ, đèn, án thư, biển, mailbox, mái, hộp máy, mũi tên) = chàm + giấy + teal nhạt + đỏ son tiết chế; **nền** = giấy trắng + dải đất. Không để đạo cụ cùng màu với nhân vật đứng sát nó.
  - **Ông Lành** mặc áo `ROBE` (teal/chàm, xem `cast.js`) và trong tay có cuốn sổ nhỏ vàng gáy đỏ. **Sổ lớn bìa teal KHÔNG được đặt sát thân/áo ông Lành** (teal dính teal). Luôn đặt sổ lên án thư **lệch sang bên**, cách thân ≥150px, nền sau sổ là giấy trắng. Đừng ôm sổ trước ngực như ds08 B13.
  - **Cam** (khăn đỏ, áo `ROBE` teal, bao vàng): trong bán kính ~150px quanh đầu không có vật đỏ khác (gáy sổ, yếm bà Hai, mái quầy đỏ, áo Dừa); luôn đứng trước giấy trắng.
  - **Dừa** (áo đỏ) và **bà Hai** (yếm đỏ): không đứng cạnh nhau hay cạnh Cam (<300px) trong cùng khung.
  - **Na** (khăn trắng): đứng trước nền chàm nhạt hoặc dải teal, không đứng trước giấy trắng trơn.
  - **Cụ Bá** (khăn xếp đen, áo `ROBE` viền vàng): đứng trước giấy trắng, cách mái teal ≥200px.
  - **Lửa** = đỏ + vàng nhỏ, chỉ ở mép sổ, ≤150×170px; cách gáy đỏ ≥200px. Khói = nét chàm.
  - Mặt sau: nét chàm + đen, **một điểm nhấn đỏ duy nhất tại mỗi thời điểm** (liệt kê theo nhịp ở dưới).
- **Nhân vật tập này (đối chiếu `series/dinh-sinh/cast.md`):**
  - **Cam (`cam`)**: B6 (nhân vật chính, chép sổ), B10 (biểu tượng `camIcon` cầm trang giấy trên mũi tên). Không xuất hiện ở các nhịp khác.
  - **Ông Lành (`ongLanh`)**: B2, B3 (đứng sau án thư, che nửa thân dưới để gợi dáng ngồi; kính tròn, râu dê, bút lông), B5 (`ongLanhLie`, mới). Bác Thiết, chú Tào vắng mặt (script không nhắc).
  - **Cụ Bá (`cuBa`)**: B6 (`k.opt = { point: true }` chỉ sang đình; tay kia cầm cuộn giấy nếu gượng thì bỏ).
  - **Bà Hai (`baHai`)**: B1, B4, B5, B14 (quầy bà Hai, ngón tay tính nhẩm giữ làm dấu hiệu).
  - **Đội đưa tin Quýt, Dừa, Mít, Na (`drawCourier(id, …)`)**: B4 (người đưa tin khăn màu chạy từ chợ tới nhà ông Lành), B14 (Mít/Na ở chợ mở lại, tùy chọn). Khăn mỗi người một màu, không đổi.
  - **Người dân không tên `danNonLa`**: khách ở quầy bà Hai (B1, B5, B14).
  - **Không dùng** `danQuaiThao` (yếm đỏ), `beHaiBui`, `bacThiet`, `chuTao`, `anhTuan`, `thayPhuc`, `ongCong`, `nguoiLa`. Không gắn tên chữ lên hình.
- **Không lồng chữ vào hình:** mọi chữ là biến (bảng cuối). Mũi tên, ✕, ✓, "…", vạch, đồng xu, trang giấy (vài nét ngang), lá thư, vầng trăng là **hình vẽ**. Con ấn series chỉ có hình (mái nhà hai cột).
- **Chữ/số được phép trên hình** (chỉ các chuỗi này, đều là biến; đều có trong script on-screen / visual, hoặc VO): `Một ngọn đèn đổ — cả chợ ngừng bán chịu`, `Không bán chịu` (biển, lấy từ cột Visual của script), `Làng Đình Sinh · 1.000 người`, `1 cuốn sổ`, `50 người — nhớ trong đầu`, `500 người — mọi câu hỏi về một cuốn sổ`, `1.000 người — sổ hỏng, chợ dừng`, `3 bản sổ — ở 3 nơi`, `tốn công · phải giữ cho khớp`, `SINGLE POINT OF FAILURE`, `điểm lỗi duy nhất (SPOF)`, `1 database · 1 máy`, `cả hệ thống dừng`, `redundancy — nhiều bản giống nhau`, `replication — sao chép`, `bản sao = replica`, `Database`, `Primary`, `Replica`, `availability — độ sẵn sàng`, `hệ thống còn phục vụ được`, `Giá: thêm máy · thêm tiền · giữ cho khớp`, `Khác với làng: chép tự động — nhưng vẫn có độ trễ`, cartouche đỏ son câu kết, `Tập sau: Hai cuốn sổ, hai con số`. **Không** có chữ số nào khác (số trên hình chỉ là `1`, `3`, `50`, `500`, `1.000` trong các chuỗi trên; số vạch / số dòng / số đồng xu / số ô đều là hình, không đếm bằng chữ số, không đơn vị).
- **Lật sang mặt sau / về mặt trước:** lật phẳng 2D (co `scaleX` 1→0 rồi mở mặt sau phản chiếu, không phối cảnh), đúng STYLE §6 ("no 3D flips").
- **Mô-típ xuyên tập:** hòm thư (tập 3) trước nhà ông Lành ở B2 và B5; người đưa tin khăn màu (tập 1–2) chạy hỏi sổ ở B4; bà Hai + quầy chợ (tập 5+) làm "người dùng"; Cam chép sổ ở B6. Cuốn sổ gáy đỏ bìa teal (ds08 B13) là hình lặp xuyên B1–B6, B14, B15.

## Lưới thời gian (theo `vo.json`; frame = round(giây × 24))

| Nhịp | VO bắt đầu | VO kết thúc | Frame bắt đầu | Frame kết thúc | Giấy (script) |
|---|---|---|---|---|---|
| B1 | 0.00 | 2.24 | 0 | 54 | 0–3s |
| B2 | 2.54 | 8.38 | 61 | 201 | 3–11s |
| B3 | 8.68 | 12.52 | 208 | 300 | 11–16s |
| B4 | 12.82 | 17.22 | 308 | 413 | 16–24s |
| B5 | 17.52 | 25.76 | 420 | 618 | 24–36s |
| B6 | 26.06 | 33.50 | 625 | 804 | 36–48s |
| B7 | 33.80 | 38.44 | 811 | 923 | 48–53s |
| B8 | 38.74 | 43.22 | 930 | 1037 | 53–57s |
| B9 | 43.52 | 48.16 | 1044 | 1156 | 57–63s |
| B10 | 48.46 | 53.98 | 1163 | 1296 | 63–69s |
| B11 | 54.28 | 61.64 | 1303 | 1479 | 69–74s |
| B12 | 61.94 | 65.22 | 1487 | 1565 | 74–78s |
| B13 | 65.52 | 71.84 | 1572 | 1724 | 78–82s |
| B14 | 72.14 | 75.02 | 1731 | 1800 | 82–87s |
| B15 teaser | 75.32 | 78.04 | 1808 | 1873 | 87–90s |
| **B16 outro** + đuôi | 78.64 | 80.96 (hình hết 83.20) | 1887 | 1943 (hình hết **1997**) | outro |

B1–B6 **mặt trước** (chuyện làng); **lật ở gap B6 → B7** (collapse 33.44–33.62, **mõ 33.62**, mở 33.64–33.94); B7–B13 **mặt sau** (Engineering, mực chàm); **lật về ở gap B13 → B14** (collapse 71.78–71.96, mở 71.98–72.28); B14 mặt trước (câu kết), B15 teaser, rồi wash về giấy trắng (78.10–78.58), B16 = giấy trắng + ấn + plaque. **Tổng 1997 frame (83.20s).** Số thứ tự beat B1–B15 khớp số nhịp trong `vo.json`/script; **B16 = nhịp VO `outro`**.

## Các tờ tranh mặt trước

Quy ước chung: **dải đất vàng hẹp** y 1180–1290 (chỉ khi cảnh ngoài trời); đạo cụ chàm + giấy + teal nhạt; viền đỏ son mảnh tiết chế.

| Tờ | Dùng ở | Bố cục |
|---|---|---|
| **Tờ P** (hai ô trên–dưới, cùng một khung) | B1, B5 | Hai ô viền chàm đôi: **ô trên** x 80–900, y 450–860 = **chợ** (quầy bà Hai, khách `danNonLa`); **ô dưới** x 80–900, y 890–1310 = **nhà thủ bạ** (án thư, cuốn sổ dày, ngọn đèn dầu). Một mũi tên chấm dọc nối ô trên xuống sổ (chợ bán chịu *nhờ* sổ). Quầy bà Hai s≈0.8: cx≈330, cao ≈340 (chân y≈830), bà Hai đứng sau quầy; biển treo trên thanh trước quầy x 560–900? → biển `signBoard` w≈400, h≈96 đặt cx≈650, y 560–660, **hạ từ trên khung xuống**. Ô dưới: án thư ngang x 120–860, mặt bàn y≈1170; **sổ lớn** cx≈300, y 940–1160 (cao ≈220, gáy đỏ bên trái); **đèn dầu** cx≈660, y 960–1170, cao ≈190, halo vàng ≤200px; lửa liếm mép giấy bên phải sổ (x≈410). Ông Lành **không** có trong ô này ở B1; ở B5c ô dưới được thay (xem B5). Dải đất vàng không dùng (trong nhà). |
| **Tờ H** (nhà thủ bạ mở mặt trước) | B2, B3 | `nhaThuBa` x 80–900, y 450–1210: mái ngói teal nhỏ y 450–560, hai cột chàm, án thư x 440–880, mặt bàn y≈1090. **Ông Lành** đứng sau án thư, cx≈300, s≈0.95 (cao ≈420, chân y≈1210) → án thư che nửa thân dưới. **Sổ** đặt trên án thư bên phải, cx≈690, cách thân ≥150px, nền sau là giấy trắng. **Hòm thư** (`mailbox` fill:null, roof:'G', cx≈160 ngoài cột trái, chân y≈1210, s≈0.9, cao ≈190). Dải đất vàng hẹp y 1210–1290. Dải mái nhà xa nét chàm (8–10 mái nhỏ, không đếm) y 480–540 ở B2 để gợi "một nghìn người". |
| **Tờ L** (đường dồn về sổ) | B4 | Bố cục chéo, từ góc trái-trên xuống phải-dưới: **quầy bà Hai** cx≈220, y 470–800 (s≈0.7); hai mái nhà nhỏ nét chàm (cx≈110, y 830–990 và cx≈230, y 1050–1200) làm hai "ngõ" khác; **nhà thủ bạ** x 560–900, y 760–1220 với **sổ rất dày** cx≈720; ba đường làng nét chàm nối ba nguồn tới sổ, mỗi đường một mũi tên (`slimArrow`) và một người đưa tin khăn màu đang chạy (Quýt, Mít, Na; Dừa ở đường giữa, cách bà Hai ≥300px). Dải đất vàng y 1210–1290. |
| **Tờ R** (ba mái nhà) | B6 (nền), B14 (ô trên thu nhỏ) | Ba mái hàng ngang x 70–330 (nhà ông Lành), 360–640 (**đình**, mái cong lớn, ngói teal), 670–900 (nhà cụ Bá, thêm tán cây nét chàm); mái y 500–700, **cuốn sổ ở bệ dưới mỗi mái** y 710–850 (thu nhỏ ≈0.5 `thickBook`). Đường chấm nét chàm y≈1190 nối ba nhà. **Cụ Bá** (B6A) cx≈190, s≈0.75, chân y≈1260 (đầu ≈ y 930); **Cam** s≈0.6 (đầu ≥150px dưới gáy đỏ sổ gần nhất), chân y≈1190, chạy dọc đường chấm. **Chip** `tag_cost` y 900–960 giữa hai hàng. **Trăng** x 740–860, y 460–540. Dải đất vàng hẹp y 1230–1290. |
| **Tờ M** (chợ mở lại) | B14 (ô dưới) | Quầy bà Hai cx≈330 (s≈0.8), **không còn biển**; 2 khách `danNonLa` tiến tới; Mít (áo vàng) hoặc Na tùy chọn. Không đứng sát Cam (Cam vắng). |
| **Tờ N** (teaser) | B15 | Hai cuốn sổ mở cạnh nhau x 90–470 và x 510–890, y 700–1080. Trên mỗi sổ: mái nhỏ (trái = đình mái cong, phải = nhà ông Lành) y 560–680. Mỗi sổ có một hàng: biểu tượng bà Hai (nét chàm, **khăn mỏ quạ + ngón tay giơ**, giống hệt hai bên) rồi **vạch đếm khác nhau** (trái ít vạch, phải nhiều vạch hơn; số vạch tuỳ ý, không phải số liệu). Không ông Lành, không nhân vật khác. |

## Beats

Cột "Thời gian" = mốc VO. "Biến" là khoá trong bảng biến cuối file. Mọi mốc ≈ trong nhịp là ước theo số ký tự.

### Mặt trước — chuyện làng

| Beat | Thời gian | Visual | Chuyển động / camera | Text overlay (biến) | Vị trí | Âm thanh |
|---|---|---|---|---|---|---|
| **B1 hook** | 0.00–2.24 | **Tờ P.** Tắt tiếng vẫn hiểu: ô dưới **ngọn đèn dầu đổ nghiêng, lửa liếm mép cuốn sổ dày**; ô trên **quầy bà Hai treo biển "Không bán chịu"**, khách đứng nhìn. Frame 0 đã có đèn nghiêng ~15° và quầy chưa có biển (thumbnail đọc được). | Khung 0 có nét đen; khối màu vào 0.0–0.5s. Camera đẩy chậm 100→106% về phía sổ (ô dưới). ≈0.0–0.65 đèn nghiêng 15°→75° (3 bước 8 fps), dầu chảy ra bàn; ≈0.7–1.2 lửa bén vào mép phải sổ, nhấp 8 fps (giữ đến hết nhịp); ≈1.35–1.75 (lúc "ngừng bán chịu") biển hạ xuống (3 bước) và khách quay lưng nửa bước. Ba chuyển động ngắn trong 2.24s: ngoại lệ hook (xem "Điểm chưa chắc" #8). | Plaque `hook_text` rơi ≈0.15 ("MỘT NGỌN ĐÈN ĐỔ" / "cả chợ ngừng bán chịu"), ấn đóng ≈0.45; chữ trên biển `sign_nocredit`; phụ đề `sub_b1` 0.00–2.46 | Plaque y 260–420; ô trên y 450–860, ô dưới y 890–1310; biển cx≈650, y 560–660; sổ cx≈300; đèn cx≈660; phụ đề y 1340–1460 (cách ô dưới ≥30px) | Mở im lặng 0.0–0.1 rồi một nốt đàn tranh; đèn nghiêng: gỗ/thủy tinh "cạch" (woodblock, **không mõ**); dầu chảy foley; lửa lép bép từ ≈0.8; biển hạ: gỗ "cộp"; ấn đóng thump thấp. |
| **B2** | 2.54–8.38 | **Tờ H.** Ông Lành đeo kính, bút lông, **ngồi/đứng sau án thư bên cuốn sổ duy nhất**; hòm thư trước nhà ông; dải mái nhà xa gợi cả làng. | Cắt từ B1 trong gap 2.24–2.54, camera lùi 108→100% rồi đẩy chậm 100→103%. ≈2.7 cartouche; ≈3.6 (lúc "một nghìn người") dải mái nhà xa in dần (reveal 0.4s); ≈5.0–6.5 (lúc "Ai nợ ai, ai đã trả… một cuốn sổ") sổ trên án thư in, nhãn `book_tag` in ≈6.3 kèm mũi tên chỉ vào sổ; ≈7.4–8.3 (lúc "của ông Lành, thủ bạ") ông Lành in (reveal) và gật nhẹ, bút lông chấm xuống sổ (2 bước 8 fps). Ông Lành là nhân vật duy nhất có động tác. | Cartouche `village_head` ("LÀNG ĐÌNH SINH" Alfa 64 + "1.000 người" serif 44), nhãn nhỏ `book_tag`; phụ đề `sub_b2a` 2.54–4.80, `sub_b2b` 4.88–7.30, `sub_b2c` 7.38–8.60 | Cartouche y 260–420; ông Lành cx≈300, cao ≈420; sổ cx≈690, y 900–1090, cao ≈190; hòm thư cx≈160; nhãn `book_tag` y 840–900 phía trên sổ; mái xa y 480–540 | Gió luỹ tre; đàn tranh ostinato nhẹ; woodblock tách mỗi mảng chữ in; bút lông sột soạt; giấy khi sổ in. |
| **B3** | 8.68–12.52 | **Tờ H**, sổ đổi thành **sổ mỏng gập** (`thinBook`) trên án thư. Ông Lành **mỉm cười**. Trên đầu ông, **bong bóng nghĩ** chứa ~6 đầu người tí hon (không đếm): ông "nhớ hết trong đầu". | Cắt trong gap 8.38–8.68. ≈8.85 plaque; ≈9.2–10.2 (lúc "ông Lành nhớ hết trong đầu") bong bóng nghĩ in (reveal), 6 đầu hiện lần lượt (≈9.4, 9.6, 9.8, 10.0, 10.2, 10.4); ≈11.3–12.4 (lúc "Sổ chỉ để cho chắc") `thinBook` nhấp nhẹ (scale 1.00→1.06, 2 bước) để nhấn "mỏng, chỉ để cho chắc". Giữ ≥0.4s. | Plaque `head_50` ("50 NGƯỜI" / "nhớ trong đầu"); phụ đề `sub_b3a` 8.68–11.30, `sub_b3b` 11.38–12.74 | Plaque y 260–420; ông Lành cx≈300; bong bóng cx≈460, y 470–700, rx≈190; `thinBook` cx≈690, cao ≈110 | Đàn tranh nốt thưa; woodblock nhẹ mỗi đầu hiện; gió nhẹ. |
| **B4** | 12.82–17.22 | **Tờ L.** Quầy bà Hai (góc trái-trên) và hai "ngõ" khác; **bốn người đưa tin khăn màu** (Quýt vàng, Mít đen, Na trắng, Dừa xanh) **chạy dọc ba đường làng tới nhà ông Lành**; từ mọi đường, **mũi tên dồn về một cuốn sổ rất dày**. Bà Hai dùng ngón tay tính nhẩm rồi sai người đi. | Cắt trong gap 12.52–12.82. ≈12.95 plaque; ≈13.3 (lúc "sổ dày lên") sổ phóng nhẹ (scale 1.00→1.12, 2 bước); ≈14.4–15.4 (lúc "Bà Hai cho ai mua chịu") bà Hai giơ ngón tay, người đưa tin đầu tiên (Quýt) rời quầy chạy (8 fps); ≈15.4–17.0 (lúc "cũng sai người sang hỏi ông Lành") ba mũi tên dồn về sổ in lần lượt (≈15.5, 16.0, 16.5), thêm ba người đưa tin chạy. Giữ khung kín ≥0.5s đến 17.2. | Plaque `head_500` ("500 NGƯỜI" / "mọi câu hỏi về một cuốn sổ"); phụ đề `sub_b4a` 12.82–14.40, `sub_b4b` 14.48–17.44 | Plaque y 260–420; bà Hai cx≈220, chân y≈800; đường chéo từ (200,820) tới (640,1000), từ (230,1130) tới (640,1050) và từ (330,700) tới (640,960); sổ cx≈720, y 900–1120; Dừa cách bà Hai ≥300px | Chợ rì rầm; bước chân chạy dồn; giấy sột soạt; đàn tranh nhịp dồn hơn (cảm giác chật). |
| **B5** | 17.52–25.76 | **Tờ P** (kể bốn đoạn bằng một khung hai ô): **5a** cả chợ bán chịu nhờ sổ (mũi tên chấm từ khách xuống sổ); **5b** đêm, đèn dầu đổ, **sổ cháy sém**; **5c** ô dưới đổi cảnh: **ông Lành nằm ốm đắp chăn** (`ongLanhLie`), **hòm thư ngoài nhà tràn thư, dấu hỏi**; **5d** ô trên: **ba vòng mặt trời**, quầy bà Hai **treo biển "Không bán chịu"**, mũi tên chấm gạch chéo. | Wash trong gap 17.22–17.52. **5a (17.52–20.30):** ≈17.6 plaque head; ô trên: khách (3 `danNonLa`) đưa tay mua, bà Hai đếm ngón (8 fps); ô dưới: sổ + đèn thẳng; mũi tên chấm dọc từ ô trên xuống sổ in ≈18.6–19.6. **5b (20.30–22.88):** ≈20.4 (lúc "Rồi một đêm") vầng trăng in góc ô trên; ≈20.7–21.4 (lúc "đèn dầu đổ") đèn nghiêng 3 bước + dầu chảy; ≈21.6–22.5 (lúc "Sổ cháy sém") lửa bén mép sổ, mép giấy **cháy đen** lan 3 bước (`burntBook`, char 1→3), khói; `head_1000` sub-line "sổ hỏng, chợ dừng" in ≈21.9. **5c (22.1–22.9):** wipe in-sweep 0.25s ≈22.1–22.35 ô dưới sang **giường ốm**: ông Lành nằm (mồ hôi 2 bước) ≈22.4–22.9; **hòm thư** ngoài cửa in ≈22.5. **5d (22.96–25.76):** ≈23.1–24.4 (lúc "Ba ngày liền, không ai tra được") ba vòng mặt trời in lần lượt ở góc ô trên (≈23.2, 23.8, 24.4); thư chồng vào hòm thư (n 0→3, rơi 0→3, 3 bước), dấu hỏi `qMark` nổi trên hòm ≈23.6; ≈24.7–25.6 (lúc "chợ ngừng bán chịu") biển hạ (3 bước), khách quay lưng; mũi tên chấm từ chợ tới nhà bị **✕** (`crossMark`) ≈25.2. Giữ khung kết ≥0.2s tới 25.76. | Plaque `head_1000` ("1.000 NGƯỜI" từ ≈17.6; dòng phụ "sổ hỏng, chợ dừng" hiện ≈21.9); chữ biển `sign_nocredit`; phụ đề `sub_b5a` 17.52–20.20, `sub_b5b` 20.30–22.88, `sub_b5c` 22.96–25.84 | Plaque y 260–420; ô trên y 450–860, ô dưới y 890–1310; 5c: ông Lành nằm x 100–560, y 1010–1220, hòm thư cx≈760, chân y≈1250; trăng x 740–860, y 470–550; ba mặt trời x 720–880, y 470–560 | Chợ ồn nhẹ; 5b: dầu đổ foley, lửa lép bép tăng, sáo trầm (tối); 5c: đàn tranh ngừng, thở nặng nhẹ (foley); 5d: giấy rơi vào hòm; biển hạ "cộp" (woodblock); nhạc ngừng, đàn tranh một nốt hẫng. |
| **B6** | 26.06–33.50 | **Tờ R**: ba mái nhà, ba cuốn sổ. Cụ Bá chỉ sang đình; hai bản mới in thêm; Cam chạy giữa ba nhà với trang giấy mới; sổ ba nơi nối nhau bằng đường chấm. | Wash sang Tờ R trong gap 25.76–26.06; chỉ mái + sổ nhà ông Lành có sẵn. **6A (26.06–29.12):** ≈26.2 plaque; ≈26.3–27.4 cụ Bá đứng trước, tay chỉ sang đình (`point`); ≈27.5–28.2 (lúc "một để ở đình") đình + sổ in; ≈28.4–29.0 (lúc "một ở nhà cụ") nhà cụ Bá + sổ in. Cụ Bá tắt (reveal ngược) ≈29.1. **6B (29.20–31.07):** ≈29.3 trăng in; ≈29.4–31.0 Cam chạy dọc đường chấm, mang `pageLeaf`, dừng ở đình ≈30.0 (một dòng mới in vào sổ) và nhà cụ ≈30.7 (một dòng mới). **6C (31.12–33.50):** ≈31.2 chip `tag_cost` in; ≈31.4–32.3 (lúc "Tốn công hơn") Cam thở mệt, giọt mồ hôi 2 bước; ≈32.3–33.4 (lúc "ba bản phải luôn giống nhau") ba sổ có **cùng số dòng** (`ledgerLines` bằng nhau) và đường chấm nối ba sổ sáng lên (nét đậm). Giữ tableau tới 33.44 (làm hình mờ xuyên qua khi lật). | Plaque `head_three` ("3 BẢN SỔ" / "ở 3 nơi"); chip nhỏ `tag_cost` (serif italic 44); phụ đề `sub_b6a1` 26.06–27.54, `sub_b6a2` 27.62–29.12, `sub_b6b` 29.20–31.07, `sub_b6c` 31.12–33.72 | Plaque y 260–420; mái y 500–700; sổ y 710–850; chip y 900–960; cụ Bá cx≈190 (chân y≈1260); đường chấm y≈1190; Cam s≈0.6, chân y≈1190, đầu ≥150px dưới gáy đỏ | Gió lá đa; bút lông khi chép; bước chân Cam; woodblock tách mỗi sổ in; đàn tranh ostinato; nhịp chậm lại ở 6C. |

### Mặt sau (Engineering)

B7–B13 là **một tờ mặt sau (Tờ D)**, sơ đồ đổi dần theo khái niệm. Giấy dó trơn, ấm, sợi dài, không điệp; tableau B6 (ba mái nhà + ba sổ) **mờ xuyên qua** (~8% multiply, phản chiếu) ở đầu B7 rồi mờ dần; nét đen + chàm, **một điểm nhấn đỏ duy nhất tại mỗi thời điểm**. Dịch vào safe zone, không dùng nguyên `engineering-frame.jpg`. Các hình làng (sổ) thu nhỏ thành biểu tượng cạnh nhãn kỹ thuật, nét chàm không tô màu (không gáy đỏ).

```
y 260-420   [ plaque đầu nhịp: SINGLE POINT OF FAILURE / 1 DATABASE / REDUNDANCY / REPLICATION / AVAILABILITY / GIÁ / KHÁC VỚI LÀNG ]
y 450-1100  SƠ ĐỒ (ô máy 230-280 rộng; B7-B9 hàng ngang; B10-B13 cây: Primary trên, Replica dưới)
y 1100-1320 chip / chú thích (spof_sub, sys_stop, replica_def, avail_note, cost_line), tối đa 2 dòng
y 1340-1460 Phụ đề
```

```mermaid
flowchart LR
  subgraph B7["B7 SPOF"]
    K7["sổ thu nhỏ (bookInk)"] --- D7["Database (1 ô, VÒNG ĐỎ)"]
  end
  subgraph B8["B8 một chỗ hỏng thì dừng"]
    C8["3 ô client (không chữ)"] ==> D8["Database 1 máy (✕ ĐỎ)"]
    D8 -.-> S8["cả hệ thống dừng"]
  end
  subgraph B9["B9 redundancy"]
    D9a["Database"] --- D9b["Database"] --- D9c["Database"]
  end
  subgraph B10["B10 replication"]
    P10["Primary"] -->|"Cam cầm trang giấy"| R10a["Replica"]
    P10 --> R10b["Replica"]
  end
  subgraph B11["B11 availability"]
    X11["Primary (✕ ĐỎ)"]
    C11["client"] ==>|"đọc"| R11["Replica (sáng)"]
  end
  subgraph B12["B12 giá"]
    M12["thêm máy"] --- T12["thêm tiền (xu)"] --- K12["giữ cho khớp (dây ĐỎ)"]
  end
  subgraph B13["B13 khác với làng"]
    P13["Primary: 1 dòng mới"] -->|"chép tự động"| R13["Replica: chưa có dòng đó (ngoặc ĐỎ)"]
  end
```

Không quá 6 khối mỗi khung. Quy tắc vẽ ô máy: một **ô máy** (`dbBox`) = `serverBox` (hộp có ngăn kéo + đèn + đế) có biểu tượng sổ nét chàm trên mặt; nhãn bằng chữ mono ở trên hộp. Các dòng đã ghi trong hộp là `ledgerLines` (vạch, không số).

| Beat | Thời gian | Visual | Chuyển động / camera | Text overlay (biến) | Vị trí | Âm thanh |
|---|---|---|---|---|---|---|
| **B7** (SPOF) | 33.80–38.44 | Tableau ba mái nhà **lật** sang mặt sau, mờ xuyên qua. Trên giấy dó: **cuốn sổ nét chàm** (`bookInk`) thu nhỏ thành biểu tượng, đặt **cạnh một ô `Database` duy nhất**; **vòng đỏ** quanh ô. | **Mõ ở 33.62** (trong gap 33.50–33.80). Lật 2D: collapse 33.44–33.62, mở mặt sau 33.64–33.94. Plaque `spof_head` rơi ≈34.2, ấn đóng ≈34.5. ≈34.3–35.1 (lúc "Trong hệ thống, cuốn sổ duy nhất ấy") `bookInk` in, lớn (x 130–400, y 560–780); ≈35.2–35.9 sổ thu nhỏ (scale 1→0.45, 3 bước) trượt sang trái ô; ô `Database` in ≈35.3 (hộp + nhãn); ≈36.0–37.2 (lúc "single point of failure") vòng đỏ vẽ quanh ô; ≈37.3–38.3 (lúc "điểm lỗi duy nhất") chip `spof_sub` in. Giữ ≥0.2s. | Plaque `spof_head` ("SINGLE POINT" / "OF FAILURE", 2 dòng 64px, ngoại lệ); chip `spof_sub`; nhãn `db_label`. Phụ đề `sub_b7a` 33.80–35.90, `sub_b7b` 35.98–38.60. **Điểm đỏ: vòng quanh ô Database (từ ≈36.0).** | Plaque y 255–400; sổ nhỏ x 130–280, y 640–760; ô `Database` x 350–680, y 580–880 (nhãn mono y 520–570); chip y 1110–1190 | Mõ (gỗ khô, 1 tiếng); giấy lật; ấn đóng; đàn tranh ngừng 0.3s rồi vào nốt nghiêm hơn ("giải thích thẳng"); vòng đỏ vẽ: tick nhẹ. |
| **B8** (một chỗ hỏng) | 38.74–43.22 | Ô `Database` giữ nguyên. **Ba ô client** (`clientBox`, không chữ) bên trái, **mũi tên dồn vào một ô**; ô **gạch chéo (✕ đỏ)**, mũi tên tắt (nét đứt); chip `sys_stop`. Cuối nhịp, plaque đổi thành `one_db` và ô được ôm bằng vòng chấm nét chàm ("đúng một máy"). | Wash đổi sơ đồ trong gap 38.44–38.74: plaque B7 giữ đến 40.9. ≈38.85–39.6 client in (3 ô) và ba `slimArrow` dồn vào ô (≈39.0, 39.2, 39.4); ≈39.8–40.3 (lúc "hỏng") ✕ đỏ vẽ trên ô (2 nét, 3 bước), mũi tên chuyển nét đứt ≈40.3; ≈40.4–40.9 (lúc "cả hệ thống dừng") chip `sys_stop` in; ≈40.95 plaque **thay** bằng `one_db` (lúc "ví dụ một database"); ≈41.6–43.0 (lúc "chỉ chạy trên đúng một máy") `dottedRing` nét chàm ôm cả ô máy. Giữ ≥0.3s tới 43.22. | Plaque `spof_head` đến ≈40.9, rồi `one_db` ("1 DATABASE" / "1 máy"); chip `sys_stop`. Phụ đề `sub_b8a` 38.74–40.85, `sub_b8b` 40.93–43.44. **Điểm đỏ: ✕ trên ô Database (từ ≈39.8).** | Client x 100–200, y 580–920 (ba ô cách đều); mũi tên x 210–340; ô `Database` x 350–680, y 580–880; chip `sys_stop` y 1000–1080; vòng chấm quanh ô | Woodblock tick nhanh dần khi mũi tên dồn; ✕: gỗ trầm "cộp"; mũi tên tắt: tick tắt dần; đàn tranh nốt chọn. |
| **B9** (redundancy) | 43.52–48.16 | **Một ô `Database` nhân thành ba ô giống hệt** ngang hàng; ngoặc đỏ nét đứt ôm cả ba; **biểu tượng ba cuốn sổ** (`bookInk`) dưới ba ô để nối với làng. Client và mũi tên của B8 mờ đi. | Wash trong gap 43.22–43.52. Plaque `redundancy_def` thay ≈44.5 (lúc "redundancy"). ≈43.7–44.4 client và mũi tên nhạt dần; ô `Database` dịch về trái (x 90–320); ≈44.2 và ≈44.8 hai bản sao trượt ra từ ô đầu (3 bước 8 fps mỗi lần) tới vị trí giữa và phải; ≈45.9–47.2 (lúc "nhiều bản giống nhau") `dashedBracket` đỏ vẽ ôm ba ô ≈46.2; ≈46.8–47.8 (lúc "của cùng một thành phần") ba `bookInk` nhỏ in dưới ba ô. Giữ ≥0.4s tới 48.16. | Plaque `redundancy_def` ("REDUNDANCY" / "nhiều bản giống nhau"); nhãn `db_label` trên mỗi ô. Phụ đề `sub_b9a` 43.52–45.76, `sub_b9b` 45.84–48.38. **Điểm đỏ: ngoặc quanh ba ô (từ ≈46.2).** | Plaque y 260–420; ba ô x 90–320 / 380–610 / 670–900, y 560–860; sổ nhỏ y 920–1010; ngoặc y 540–880 | Woodblock tách mỗi lần nhân; ngoặc đỏ: gỗ trầm; đàn tranh nốt chọn. |
| **B10** (replication) | 48.46–53.98 | Ba ô xếp lại thành **cây**: ô trên **`Primary`**, hai ô dưới **`Replica`**; **mũi tên chép** từ `Primary` sang hai `Replica`; **Cam (`camIcon`) cầm trang giấy** đi trên mũi tên trái. Mỗi `Replica` ở một hộp riêng (máy khác), có `ledgerLines` giống `Primary`. | Sắp xếp lại ≈48.6–49.2 (ô giữa lên trên thành `Primary`, hai ô còn lại xuống dưới, 3 bước); plaque `repl_head` thay ≈49.9; ≈50.0–50.9 (lúc "sao chép") hai mũi tên in (≈50.1, 50.5), Cam dịch dọc mũi tên trái (3 bước), `pageLeaf` trên tay; ≈51.0 chip `replica_def` in; ≈51.2 nhãn `Replica` ×2 in và **khung đỏ** vẽ ôm hai ô `Replica` ≈51.5; ≈52.4–53.8 trang thứ hai chạy dọc mũi tên phải. Giữ ≥0.4s tới 53.98. | Plaque `repl_head` ("REPLICATION" / "sao chép"); chip `replica_def` ("bản sao = replica"); nhãn `primary_label`, `replica_label`. Phụ đề `sub_b10a` 48.46–51.02, `sub_b10b` 51.10–54.20. **Điểm đỏ: khung quanh hai ô Replica (từ ≈51.5).** (Chấm đỏ nhỏ trên khăn `camIcon` là dấu nhận diện, chấp nhận.) | Plaque y 260–420; `Primary` x 340–620, y 480–720; `Replica` trái x 100–340, y 880–1100 và phải x 580–820; Cam cx≈300, y 760–880 (cao ≈130); chip y 1150–1230 | Woodblock tách mỗi mũi tên; giấy khi trang giấy chạy; khung đỏ: gỗ trầm "cộp"; đàn tranh nốt chọn. |
| **B11** (availability) | 54.28–61.64 | Giữ cây `Primary` → hai `Replica`. **Một client** (không chữ) bên trái: mũi tên **đọc** ban đầu vào `Primary`; `Primary` bị **✕ đỏ**; mũi tên đọc chuyển sang **`Replica` đang sáng** (hộp tô teal nhạt, mũi tên đậm); nét đứt rỗng từ `Replica` hướng về chỗ `Primary` chỉ "có thể thay thế" (không có nhãn, không hoàn tất). | Plaque B10 (REPLICATION) giữ đến ≈59.4. ≈54.5–55.8 (lúc "Một máy hỏng") ✕ đỏ vẽ trên `Primary` (3 bước), mũi tên client→`Primary` chuyển nét đứt; ≈56.0–57.4 (lúc "vẫn còn bản khác để tra") mũi tên client→`Replica` in đậm, `Replica` sáng; ≈57.4–57.8 (lúc "và có thể thay thế") `dashedGhostArrow` nét đứt rỗng từ `Replica` hướng `Primary` hiện mờ (xem "Vấn đề cần quyết" #5); ≈58.0–59.6 (lúc "Hệ thống vẫn có thể phục vụ") mũi tên đọc nhấp 2 bước; ≈59.4 plaque **thay** bằng `avail_def` (lúc "availability"); ≈59.8 chip `avail_note` in; ≈60.6 `checkMark` nét chàm cạnh client. Giữ ≥0.6s tới 61.64. | Plaque `repl_head` đến ≈59.4, rồi `avail_def` ("AVAILABILITY" / "độ sẵn sàng"); chip `avail_note`; nhãn `Primary`, `Replica`. Phụ đề `sub_b11a` 54.28–57.84, `sub_b11b` 57.90–59.62, `sub_b11c` 59.70–61.86. **Điểm đỏ: ✕ trên Primary (từ ≈54.5).** | `Primary` x 340–620, y 480–720; `Replica` x 100–340 và 580–820, y 880–1100; client x 100–200, y 560–660; chip y 1180–1250 | Hộp ✕: gỗ trầm "cộp"; mũi tên đọc: woodblock tick; `Replica` sáng: đàn tranh một nốt sáng hơn; kết: sáo kéo nhẹ. |
| **B12** (giá) | 61.94–65.22 | Bắt đầu chỉ có `Primary` (đơn); lần lượt **thêm hai hộp máy** (`plusMark` giữa), **chồng đồng xu** bên phải, **dây nối đỏ** giữa ba hộp (giữ cho khớp). Mỗi hộp có cùng số dòng `ledgerLines`. | Plaque `cost_head` ("GIÁ") thay ≈62.1 (đúng lúc "Cái giá"). ≈62.4–63.3 (lúc "thêm máy") hai hộp thêm in (≈62.6, 63.0), `plusMark` ≈62.7; dòng `cost_line` in từng đoạn: "thêm máy" ≈62.5, "· thêm tiền" ≈63.5, "· giữ cho khớp" ≈64.4; ≈63.4–64.3 (lúc "thêm tiền") `coinStack` 1→2→3 xu (≈63.5, 63.8, 64.1); ≈64.3–65.1 (lúc "giữ các bản khớp nhau") dây nối đỏ vẽ giữa ba hộp (≈64.4) và `ledgerLines` ba hộp bằng nhau (nhấp 2 bước). Giữ ≥0.1s. | Plaque `cost_head`; dòng `cost_line` (serif 44, 1 dòng ≤800px, in từng đoạn); nhãn `Primary`, `Replica`. Phụ đề `sub_b12` 61.94–65.44. **Điểm đỏ: dây nối giữa ba hộp (từ ≈64.4).** | Plaque y 260–420; ba hộp x 90–320 / 380–610 / 670–900, y 560–860; xu x 650–880, y 950–1090 (chồng thấp); `cost_line` y 1180–1250 | Woodblock tách mỗi hộp; xu chồng: tick kim loại nhẹ (foley); dây nối đỏ: "cộp" trầm; đàn tranh nốt chọn. |
| **B13** (khác với làng) | 65.52–71.84 | Cây `Primary` → hai `Replica`. **Mũi tên chép chạy liên tục** (chấm di chuyển 8 fps, không có Cam); `Primary` có dòng mới, hai `Replica` **chưa có dòng đó** (trễ); **ngoặc đỏ** chỉ chỗ lệch. | Plaque `differs_label` thay ≈65.7: head "KHÁC VỚI LÀNG" ngay; dòng phụ "chép tự động —" hiện ≈66.0 và "nhưng vẫn có độ trễ" hiện ≈69.0. ≈66.0–68.5 (lúc "máy chép tự động, gần như liên tục") chấm chạy liên tục trên hai mũi tên; `Primary` in dòng mới ≈66.4, 67.2, 68.0 và hai `Replica` theo sau gần như tức thì (cách ≤1 bước); ≈68.8–71.6 (lúc "thường vẫn trễ một chút… các bản chưa khớp") `Primary` in dòng mới ≈69.0, chấm di chuyển chậm; `Replica` trái nhận dòng ≈70.0; `Replica` phải **chưa** nhận; ngoặc đỏ ≈70.2 chỉ khoảng chênh; giữ ≥0.8s tới 71.84 (kết ở trạng thái **chưa khớp**, dẫn vào tập sau). | Plaque `differs_label` ("KHÁC VỚI LÀNG" / "chép tự động — nhưng vẫn có độ trễ"). Phụ đề `sub_b13a` 65.52–68.62, `sub_b13b` 68.70–71.90. **Điểm đỏ: ngoặc chỗ lệch (từ ≈70.2).** | Plaque y 260–420; cây như B11; ngoặc cạnh hộp `Replica` phải, y 930–1060 | Chấm chạy: woodblock tick đều nhanh; chỗ lệch: tick lệch pha, ngoặc đỏ "cộp" nhẹ; đàn tranh nốt chưa giải. |

### Quay lại mặt trước, teaser và đuôi

| Beat | Thời gian | Visual | Chuyển động / camera | Text overlay (biến) | Vị trí | Âm thanh |
|---|---|---|---|---|---|---|
| **B14** (câu kết) | 72.14–75.02 | Mặt trước: ô trên **Tờ R thu nhỏ — ba cuốn sổ ở ba mái nhà**; ô dưới **Tờ M — chợ mở lại**: biển "Không bán chịu" kéo lên, khách tiến tới quầy, bà Hai đếm ngón. **Con dấu đỏ** đóng góc trái-trên. | Lật ngược 2D: collapse 71.78–71.96, mở mặt trước 71.98–72.28. Khoá khung. ≈72.4–73.2 biển kéo lên (3 bước 8 fps) và khách bước tới (2 bước); cartouche đỏ son in: dòng 1 "Thứ gì chỉ có một," ≈72.3, dòng 2 "ngày nó hỏng, cả làng dừng lại." hiện thêm trong cùng cartouche ≈73.2; ấn đóng ≈74.0 (scale 1.35→1) ở góc trái-trên. Giữ cartouche tới 75.24, fade ngay trước nhịp 15. | `closing_line` cartouche đỏ son 44px (2 dòng), làm **phụ đề thay thế** cho nhịp này | Cartouche y 1180–1360, x 100–900; ô trên y 450–780 (ba mái thu nhỏ); ô dưới y 800–1150 (chợ); ấn x≈180, y≈330 | Đàn tranh giai điệu đầy; ấn đóng thump + giấy dính; sáo kéo dài; chợ ồn nhẹ trở lại. |
| **B15 teaser** | 75.32–78.04 | **Tờ N.** Hai cuốn sổ mở cạnh nhau; cùng một hàng "Bà Hai" (biểu tượng bà Hai nét chàm, giống hệt hai bên) nhưng **vạch đếm khác nhau** (trái ít vạch, phải nhiều vạch). Mái nhỏ: trái đình, phải nhà ông Lành. | Trượt phải→trái 0.25s trong gap 75.02–75.32. ≈75.45 plaque `next_ep`; ≈75.6 hai sổ in; ≈76.1 hàng bà Hai in cả hai bên; ≈76.8–77.4 (lúc "bản ở đình và bản nhà ông Lành") hai mái in; ≈77.4–77.9 (lúc "ghi khác nhau") hai nhóm vạch in lần lượt (≈77.4, 77.7) rồi vòng đỏ ôm hai nhóm ≈77.9. Nhịp ngắn 2.72s: tối đa 3 chuyển động như trên. | Plaque `next_ep` ("TẬP SAU" / "Hai cuốn sổ, hai con số"); phụ đề `sub_b15` 75.32–78.20 | Plaque y 260–420; sổ trái x 90–470, phải x 510–890, y 700–1080; mái y 560–680; hàng bà Hai y 820–900; vạch y 940–1010 | Nhạc hẫng: sáo kết ở nốt chưa giải; giấy sột soạt; woodblock mỗi nhóm vạch; im dần. |
| **Khoảng lặng / wash** | 78.04–78.64 | Tranh B15 **rút về giấy trắng**. | 78.10–78.58 wash (8 fps): mảng màu rút dần, còn nét đen mờ rồi giấy trắng. Phụ đề `sub_b15` tắt 78.20. Nhạc nhỏ dần, nốt sáo tắt. | — | — | Im lặng gần như hoàn toàn 78.40–78.64. |
| **B16 outro + đuôi** | 78.64–80.96 (VO outro) → **83.20** (hết đuôi) | Giấy trắng, **con ấn đỏ** giữa khung kèm **plaque miễn trừ** (2 dòng: làng hư cấu, giọng TTS) hiện **cùng lúc câu outro được đọc**; phụ đề cháy hiện nguyên văn câu outro ở vị trí phụ đề chuẩn. | Ấn đóng giữa khung (scale 1.35→1) 0–0.2s sau start outro; plaque reveal 0.35s từ **đúng 78.64**; giữ tĩnh tới hết đuôi (plaque ≈4.56s, ≥3s). Nhạc: một nốt đàn tranh ngân ≈ +0.36s sau start (thấp hơn VO ~10 dB), tắt dần ≈ +3.1…+4.1s, **im lặng ~0.7s cuối**. Phụ đề `sub_outro` in tại 78.64 (reveal 0.2s), giữ tới 81.56 rồi fade. VO xong 80.96; sau đó còn 2.24s (≥0.8s yêu cầu). | `disclaimer_fiction` + `disclaimer_tts` (hai dòng trong một plaque nhỏ, 44px); `sub_outro` (= `outro_line`) | Ấn y≈760 (cao ≈110px); plaque y 950–1130, x 100–900; phụ đề y 1340–1460 (**không chạm plaque**: cách 210px) | Một nốt đàn tranh ngân, VO outro, sau đó im lặng hoàn toàn. |

## Phụ đề: nguyên văn từng mẩu

Nguyên văn lấy từ `text` trong `vo.json` (khớp script v3 từng ký tự theo fact-check), chỉ cắt ở dấu câu hoặc ranh giới câu. Mốc ≈ ước theo số ký tự; chuẩn hoá bằng căn mốc từ audio trước khi khoá. Ghép các mẩu trong một nhịp ra đúng `text` của nhịp đó. Mọi mẩu ≤2 dòng ở 44px.

| Id | ≈ Bắt đầu–kết thúc (s) | Nội dung |
|---|---|---|
| `sub_b1` | 0.00–2.46 | Một ngọn đèn đổ… và cả chợ ngừng bán chịu. |
| `sub_b2a` | 2.54–4.80 | Làng Đình Sinh, năm ấy đã có một nghìn người. |
| `sub_b2b` | 4.88–7.30 | Ai nợ ai, ai đã trả, đều nằm trong một cuốn sổ — |
| `sub_b2c` | 7.38–8.60 | của ông Lành, thủ bạ. |
| `sub_b3a` | 8.68–11.30 | Lúc năm mươi người: ông Lành nhớ hết trong đầu. |
| `sub_b3b` | 11.38–12.74 | Sổ chỉ để cho chắc. |
| `sub_b4a` | 12.82–14.40 | Lúc năm trăm người: sổ dày lên. |
| `sub_b4b` | 14.48–17.44 | Bà Hai cho ai mua chịu cũng sai người sang hỏi ông Lành. |
| `sub_b5a` | 17.52–20.20 | Lúc một nghìn người: cả chợ bán chịu nhờ cuốn sổ ấy. |
| `sub_b5b` | 20.30–22.88 | Rồi một đêm, đèn dầu đổ. Sổ cháy sém. Ông Lành lại ốm. |
| `sub_b5c` | 22.96–25.84 | Ba ngày liền, không ai tra được, chợ ngừng bán chịu. |
| `sub_b6a1` | 26.06–27.54 | Cụ Bá cho chép thêm hai bản: |
| `sub_b6a2` | 27.62–29.12 | một để ở đình, một ở nhà cụ. |
| `sub_b6b` | 29.20–31.07 | Tối nào Cam cũng chép trang mới sang. |
| `sub_b6c` | 31.12–33.72 | Tốn công hơn — và ba bản phải luôn giống nhau. |
| `sub_b7a` | 33.80–35.90 | Trong hệ thống, cuốn sổ duy nhất ấy là |
| `sub_b7b` | 35.98–38.60 | single point of failure — điểm lỗi duy nhất. |
| `sub_b8a` | 38.74–40.85 | Một chỗ mà hỏng thì cả hệ thống dừng — |
| `sub_b8b` | 40.93–43.44 | ví dụ một database chỉ chạy trên đúng một máy. |
| `sub_b9a` | 43.52–45.76 | Cách làng làm gọi là redundancy — dự phòng: |
| `sub_b9b` | 45.84–48.38 | có nhiều bản giống nhau của cùng một thành phần. |
| `sub_b10a` | 48.46–51.02 | Với dữ liệu, đó là sao chép — replication. |
| `sub_b10b` | 51.10–54.20 | Mỗi bản trên máy khác là một bản sao — replica. |
| `sub_b11a` | 54.28–57.84 | Một máy hỏng, vẫn còn bản khác để tra, và có thể thay thế. |
| `sub_b11b` | 57.90–59.62 | Hệ thống vẫn có thể phục vụ — |
| `sub_b11c` | 59.70–61.86 | gọi là availability, độ sẵn sàng. |
| `sub_b12` | 61.94–65.44 | Cái giá: thêm máy, thêm tiền, và phải giữ các bản khớp nhau. |
| `sub_b13a` | 65.52–68.62 | Khác với làng ở chỗ: máy chép tự động, gần như liên tục. |
| `sub_b13b` | 68.70–71.90 | Nhưng thường vẫn trễ một chút, nên có lúc các bản chưa khớp. |
| B14 | 72.14–75.24 | thay bằng cartouche đỏ son `closing_line` (cùng nguyên văn: "Thứ gì chỉ có một, ngày nó hỏng, cả làng dừng lại.") |
| `sub_b15` | 75.32–78.20 | Nhưng rồi… bản ở đình và bản nhà ông Lành ghi khác nhau. |
| `sub_outro` (= `outro_line`) | 78.64–81.56 | Follow kênh và ấn thích để không bỏ lỡ video mới! |

Các mẩu tắt ≥0.08s trước khi mẩu sau in; cột "kết thúc" là mốc giữ lý tưởng, motion-producer thu về `start` mẩu sau − 0.08s khi có chồng. Phụ đề là lớp phủ riêng, không lật cùng tranh. Kiểm ghép: B2 = `b2a`+`b2b`+`b2c`, B5 = `b5a`+`b5b`+`b5c`, B6 = `b6a1`+`b6a2`+`b6b`+`b6c`, B7 = `b7a`+`b7b`, v.v. đúng `text` trong `vo.json`.

## Bảng biến chữ (tái dùng cho bản EN, tạm dừng)

Thuật ngữ giữ nguyên chính tả gốc trong mọi ngôn ngữ. Chuỗi có " — " tách thành tiêu đề + dòng phụ (tách ở " — " đầu tiên) trừ khi ghi khác. Mũi tên, ✕, ✓, "…", vạch, đồng xu vẽ bằng hình (trừ khi ghi "glyph").

| Khoá | Giá trị VI | Ghi chú |
|---|---|---|
| `hook_text` | Một ngọn đèn đổ — cả chợ ngừng bán chịu | plaque B1; script on-screen nhịp 1; `ASSUMPTION` |
| `sign_nocredit` | Không bán chịu | chữ trên biển gỗ B1, B5, B14 (kéo lên); lấy từ cột Visual của script nhịp 1 và 5 (xem "Vấn đề cần quyết" #1); `ASSUMPTION` |
| `village_head` | Làng Đình Sinh · 1.000 người | cartouche B2, tách ở " · " đầu: "LÀNG ĐÌNH SINH" + "1.000 người"; dấu chấm ngăn nghìn (EN: 1,000); script on-screen nhịp 2; `ASSUMPTION` |
| `book_tag` | 1 cuốn sổ | nhãn nhỏ B2; script nhịp 2 |
| `head_50` | 50 người — nhớ trong đầu | plaque B3; script nhịp 3; `ASSUMPTION` |
| `head_500` | 500 người — mọi câu hỏi về một cuốn sổ | plaque B4; script nhịp 4; sub ≈26 ký tự; `ASSUMPTION` |
| `head_1000` | 1.000 người — sổ hỏng, chợ dừng | plaque B5; head hiện từ 17.6, dòng phụ hiện ≈21.9; script nhịp 5; `ASSUMPTION` |
| `head_three` | 3 bản sổ — ở 3 nơi | plaque B6; script nhịp 6; `ASSUMPTION` |
| `tag_cost` | tốn công · phải giữ cho khớp | chip nhỏ B6, serif italic 44; script nhịp 6 |
| `spof_head` | SINGLE POINT OF FAILURE | plaque B7, 2 dòng ("SINGLE POINT" / "OF FAILURE") do chiều rộng; `FACT [S1][S4]` |
| `spof_sub` | điểm lỗi duy nhất (SPOF) | chip B7, serif 44; theo glossary; `FACT [S1][S4]` |
| `one_db` | 1 database · 1 máy | plaque B8, tách ở " · ": "1 DATABASE" + "1 máy"; script nhịp 8; ví dụ `ASSUMPTION` |
| `sys_stop` | cả hệ thống dừng | chip B8; script nhịp 8; `FACT [S1][S4]` |
| `redundancy_def` | redundancy — nhiều bản giống nhau | plaque B9; script nhịp 9 dùng `redundancy` = nhiều bản giống nhau; `FACT [S2]` |
| `repl_head` | replication — sao chép | plaque B10 (giữ đến ≈59.4); script nhịp 10; `FACT [S5][S1]` |
| `replica_def` | bản sao = replica | chip B10, mono/serif 44; script nhịp 10; `FACT [S5][S1]` |
| `primary_label` | Primary | nhãn ô, mono 44; script nhịp 10 (`primary → replica`); chỉ trên sơ đồ |
| `replica_label` | Replica | nhãn ô, mono 44; script nhịp 10–11 |
| `db_label` | Database | nhãn ô, mono 44; script nhịp 7, 9 |
| `avail_def` | availability — độ sẵn sàng | plaque B11 (thay ≈59.4); script nhịp 11; `FACT [S2][S3]` |
| `avail_note` | hệ thống còn phục vụ được | chip B11; script nhịp 11; `FACT [S2][S3]` |
| `cost_head` | Giá | plaque B12 (đầu của `cost_line`); `FACT [S1][S2]` |
| `cost_line` | Giá: thêm máy · thêm tiền · giữ cho khớp | script nhịp 12; tách ở ": " → plaque "GIÁ" + dòng 1 hàng in từng đoạn (thêm máy / thêm tiền / giữ cho khớp); `FACT [S1][S2]` |
| `differs_label` | Khác với làng: chép tự động — nhưng vẫn có độ trễ | plaque B13, tách ở ": " đầu tiên: "KHÁC VỚI LÀNG" + "chép tự động — nhưng vẫn có độ trễ" (34 ký tự, 44px); `FACT [S5][S6]` |
| `closing_line` | Thứ gì chỉ có một, ngày nó hỏng, cả làng dừng lại. | cartouche đỏ son 2 dòng; nhãn `OPINION` trong script (câu kết series, đúng về kỹ thuật) |
| `next_ep` | Tập sau: Hai cuốn sổ, hai con số | plaque B15, tách ở ": ": "TẬP SAU" + "Hai cuốn sổ, hai con số"; script nhịp 15 |
| `outro_line` = `sub_outro` | Follow kênh và ấn thích để không bỏ lỡ video mới! | phụ đề cháy nguyên văn; lấy từ `series/dinh-sinh/outro.vi.txt`, **không sửa** |
| `disclaimer_fiction` | Làng Đình Sinh là làng hư cấu. | theo `publish-notes.md` |
| `disclaimer_tts` | Giọng đọc được tạo bằng TTS. | |
| `sub_*` | xem bảng phụ đề | đồng bộ với `vo.json` (`text`) |

## Nhân vật và prop dùng

**Nhân vật (`cast.js`):** `ongLanh` (B2, B3; `ongLanhLie` mới ở B5), `baHai` (B1, B4, B5, B14), `cuBa` (B6), `cam` / `drawCourier('cam')` (B6; `camIcon` B10), `drawCourier('quyt'|'mit'|'na'|'dua')` (B4; Mít/Na B14 tùy chọn), `danNonLa` (khách chợ B1, B5, B14). Không gắn tên chữ lên hình. Đã đối chiếu `series/dinh-sinh/cast.md`; Cam, Dừa, bà Hai (mảng đỏ) không đứng sát nhau; bác Thiết và chú Tào không xuất hiện.

**Prop có sẵn:** `lampInk`, `thickBook`, `mailbox`, `stall`, `serverBox`, `clientBox`, `slimArrow`, `crossMark`, `checkMark`, `tally`, `qMark`, `thoughtBubble`, `dottedRing`, `camIcon`, `letterPile`, `earth`, `reveal`.

**Prop MỚI cần vẽ:** `lampTipped`, `oilSpill`, `fireOnBook`, `burntBook`, `signBoard`, `thinBook`, `anThu`, `nhaThuBa`, `ongLanhLie` (+ `chongInk`/`fill`), `roofHouse`, `roofDinh`, `bookAlcove`, `pageLeaf`, `moon`, `sunMark`/`threeSuns`, `miniRoof`, mặt sau: `bookInk`, `dbBox`, `ledgerLines`, `coinStack`, `plusMark`, `dashedBracket`, `dashedGhostArrow`. Tuỳ chọn cộng thêm: `ongLanh` `k.opt.noLedger`, `stall` `{canopy, wood}`.

## Ghi chú cho motion-producer

- Mọi `start` lấy từ `vo.json` (đã dùng ở bảng "Lưới thời gian"); frame = round(giây × 24). Đặt VO ở frame 0, không đổi tốc độ. **Tổng 1997 frame** (83.20s).
- **Đuôi bắt buộc:** ấn đỏ + `disclaimer_fiction` + `disclaimer_tts` **hiện đúng lúc** outro bắt đầu (78.64), plaque giữ ≥3s, kết thúc hình ≥0.8s sau khi outro đọc xong (thực tế 2.24s). Phụ đề outro ở vị trí chuẩn (y 1340–1460), plaque ở y 950–1130: **không chồng nhau, không dưới y=1470**. Kiểm trên khung UI TikTok/Reels/Shorts.
- Wash nhịp 15 → giấy trắng nằm trong khoảng lặng 78.04–78.64; không bắt đầu trước khi VO nhịp 15 kết thúc (78.04).
- **Mõ một lần duy nhất** (≈33.62). Không dùng mõ cho tick, "cộp", biển hạ, đèn đổ.
- **⚠ Sơ đồ Database/Primary/Replica (mặt sau) chỉ được vẽ đúng những gì script nói:**
  - B7–B9: một ô `Database`; nhân thành **ba ô giống hệt** (redundancy). Không đặt tên sản phẩm, không "cluster", "node", "shard", "failover", "HA".
  - B10: `Primary` → **hai** `Replica`, mỗi bản ở máy (hộp) riêng; mũi tên chép **một chiều** từ `Primary`. Không vẽ ghi (write) vào `Replica`, không mũi tên hai chiều.
  - B11: chỉ có **đọc ("tra") chuyển sang `Replica`**. **Không** vẽ `Replica` tự được thăng thành `Primary`, không vẽ failover tự động, không chữ "failover/promote". "Có thể thay thế" chỉ là nét đứt rỗng, không hoàn tất (chi tiết là tập 11).
  - B12: không số lượng máy, không số tiền, không biểu tượng tiền tệ thật; xu là hình.
  - B13: không đơn vị thời gian, không nói "bất đồng bộ/đồng bộ" bằng chữ (VO không nói); kết ở trạng thái chưa khớp.
  - Không thêm số liệu (phần trăm, giây, số lượng) ngoài các chuỗi trong bảng biến.
- **⚠ B8 là ví dụ minh hoạ** ("ví dụ một database chỉ chạy trên đúng một máy"), không phải định nghĩa duy nhất của SPOF. Hai ý tách theo thứ tự VO: định nghĩa chung (✕, `sys_stop`) trước, ví dụ database (`one_db`) sau.
- **⚠ B6 / B15 / B1:** không thêm ý "cuốn sổ nhà ông Lành là Primary" bằng chữ; hình chỉ cho thấy Cam chép từ bản gốc sang hai bản kia (trùng B10). Teaser B15 chỉ là hai sổ **ghi khác nhau**, không nói bản nào đúng.
- **Ông Lành (`cast.js`):** tay vốn cầm cuốn sổ nhỏ vàng gáy đỏ; nếu không có `noLedger`, dùng án thư che tay (mặt bàn y≈1090 ở Tờ H) để "một cuốn sổ duy nhất" là cuốn trên bàn.
- **Cam / Dừa / bà Hai (nhiều mảng đỏ):** B4 và B14 có Dừa/bà Hai trong cùng khung → cách ≥300px; kiểm trên điện thoại. B6 Cam cách gáy đỏ ba cuốn sổ ≥150px.
- **Vàng:** kiểm diện tích vàng từng cảnh <12% (mục tiêu <8%). Nơi dễ vượt: B1/B5 (`stall` gỗ vàng + halo đèn + bao Cam không có ở đó), B14 (chợ). Nếu vượt, bật `stall(…, { canopy: 'G', wood: null })`.
- **Lửa:** đỏ + vàng nhỏ chỉ ở mép sổ phải, cách gáy đỏ ≥200px (B1, B5b). Mép sổ cháy đen vẽ bằng đa giác nhọn (STYLE §9, không bo tròn).
- **Biển "Không bán chịu":** chữ do text layer in (biến `sign_nocredit`), không bake vào hình; cùng một prop `signBoard` ở B1, B5, B14 (kéo lên); chữ ≥44px, nền giấy trắng, viền chàm; viền đỏ son mảnh.
- Kiểm thử trên điện thoại: xem preview trong khung UI TikTok/Reels/Shorts (phụ đề không bị che, phải/dưới trống).
- Không thêm lời đọc, thuật ngữ, con số hay nhãn kỹ thuật ngoài bảng biến. Phát hiện ý kỹ thuật cần đổi → ghi vào "Vấn đề cần quyết" và báo quay lại fact-check.

## Điểm chưa chắc / cần user hoặc lead xem

1. **Mốc con (≈) là ước theo số ký tự.** Cần căn mốc từ audio (silencedetect + onset), đặc biệt: B5 (8.24s, bốn đoạn, ba mẩu phụ đề), B6 (7.44s, bốn mẩu), B11 (3 mẩu), B13 (2 mẩu dài).
2. **Mốc cố định đã chắc:** mọi mốc đầu/cuối nhịp và outro (78.64–80.96) đến từ `vo.json`; đuôi 2.24s do tôi chọn (hình hết 83.20s = frame 1997), ≥0.8s theo yêu cầu.
3. **Phát âm / nhận dạng.** Fact-check v3: `single point of failure`, `redundancy`, `replication`, `replica`, `availability` có dòng `ok` trong `pronunciation.tsv`; `database` và `SPOF` chưa có dòng (SPOF không nằm trong VO); `primary` chỉ trên hình. QA nghe lại toàn bộ VO, nhất là "single point of failure", "database", "Follow".
4. **Mõ không nằm trong VO.** Script ghi "(tiếng mõ)" ở nhịp 7, VO không đọc. Mõ thêm như SFX ≈33.62 trong gap 33.50–33.80; lật 2D collapse 33.44–33.62 và mở 33.64–33.94 (phần mở chồng 0.14s đầu VO nhịp 7, không che chữ vì phụ đề là lớp riêng và plaque rơi ≈34.2).
5. **B5 dày:** 8.24s với 4 đoạn (chợ bán chịu → đèn đổ/cháy sém → ông Lành ốm → hòm thư/ba ngày/biển). Mỗi đoạn ngắn (~1–2.5s), có wipe. Nếu QA thấy rối: bỏ ba vòng mặt trời hoặc bỏ `qMark`; hoặc bỏ đoạn 5a (đã có B4).
6. **B6 dày (7.44s, ba ý, ba nhà, 2 nhân vật):** nếu rối, bỏ vầng trăng hoặc bỏ giọt mồ hôi Cam.
7. **Phụ đề ngắn hơn quy tắc max(1.8s, nói + 0.6s):** `sub_b2c` (≈1.2s, "của ông Lành, thủ bạ."), `sub_b3b` (≈1.4s, "Sổ chỉ để cho chắc."), `sub_b6a1` (≈1.5s), `sub_b8a` (≈2.1s ok), `sub_b11c` ok. Mẩu sau thay ngay; QA xác nhận đọc kịp. Ghép `b2b`+`b2c` thành 1 mẩu 70 ký tự sẽ vượt 2 dòng, không ghép được.
8. **B1 chỉ 2.24s với ba chuyển động ngắn** (đèn đổ, lửa bén, biển hạ), ngoại lệ chủ ý cho hook; frame 0 đã đọc được ý. Kiểm trên điện thoại xem "đèn đổ + lửa + biển" đọc ra trong 2.24s; nếu rối, bỏ chuyển động khách quay lưng.
9. **B2/B3 dùng chung một Tờ H** nhưng khác sổ (dày / mỏng) — ổn vì B3 là hồi tưởng về lúc 50 người. B2 nói "một nghìn người" trước B3 "năm mươi người" (script đảo thứ tự để làm mốc).
10. **B7 plaque hai dòng 64px** (`SINGLE POINT` / `OF FAILURE`) vì 23 ký tự Alfa rộng >800px; dòng phụ `spof_sub` chuyển xuống chip y 1110–1190. Ngoại lệ so với quy ước "plaque 1 dòng đầu + 1 dòng phụ".
11. **Chữ lấy từ VO / visual, không từ cột on-screen của script:** `sign_nocredit` ("Không bán chịu", visual nhịp 1/5), dòng phụ "sổ hỏng, chợ dừng" (on-screen nhịp 5 có), "độ sẵn sàng" (VO + on-screen). Dòng phụ `avail_def` = "độ sẵn sàng" lấy từ on-screen nhịp 11.
12. **Cast chưa dựng sẵn:** `ongLanhLie`, ông Lành ngồi/đứng sau án thư, `noLedger`. Nếu dựng gượng, cộng thêm vào `cast.js` + `cast.md`.
13. **Bảng màu / chuyên gia:** cast chưa được user xem lại; 24 fps chưa xác nhận trên từng nền tảng; safe zone chưa xác minh; chưa có chuyên gia kiểm tra bảng màu (bible §8). Hai điểm từ memory dự án: tránh vàng chiếm diện tích lớn và tách màu nhân vật/đạo cụ/nền — đã áp dụng ở mục "Quy ước dựng" (đặc biệt ông Lành teal vs sổ teal, Cam vs gáy đỏ, lửa vs gáy đỏ).
14. **Tôi chưa mở `main.js` / `story.js` / `common.js` / `props7.js`** và `video/` của ds05–07 nên chưa xác nhận API plaque / wash / camera / lật 2D; kế thừa theo ds08.

## Vấn đề cần quyết (để quay lại script/fact-check hoặc người quyết)

Không sửa script/VO/fact-check. Chỉ ghi nhận:

1. **Chữ "Không bán chịu" trên biển.** Script nhịp 1 và 5 ghi biển này ở cột Visual, không ở cột On-screen. Storyboard coi là chữ prop (biến `sign_nocredit`). Nếu không muốn có chữ ngoài on-screen, đổi biển thành dấu ✕ như biển cầu ds08 (nhưng user yêu cầu biển "Không bán chịu"). **Cần user xác nhận.**
2. **Ông Lành và cuốn sổ trong tay.** `cast.js` vẽ sẵn cuốn sổ nhỏ vàng gáy đỏ trong tay ông Lành; sổ lớn bìa teal của ds08 trùng màu `ROBE`. Đề xuất: thêm `noLedger` (cộng thêm) và luôn đặt sổ lớn trên án thư cách thân ≥150px. **Cần lead/user đồng ý thêm `noLedger` vào `cast.js`** hoặc chấp nhận dùng án thư che tay.
3. **Cam là điểm lỗi duy nhất trong quy trình chép** (ghi chú fact-check). Storyboard **không** hiển thị ý này (không thêm khẳng định mới); để dành cho tập sau.
4. **Quầy `stall` của ds03 có mái đỏ + gỗ vàng.** Cạnh bà Hai (yếm đỏ) và sổ gáy đỏ trong khung hai ô (B1, B5) có thể quá nhiều đỏ/vàng. Đề xuất thêm tuỳ chọn `{ canopy: 'G', wood: null }` (cộng thêm, mặc định không đổi). Nếu không, chấp nhận mái đỏ nhưng thu nhỏ.
5. **"Có thể thay thế" ở B11.** VO nói "vẫn còn bản khác để tra, và có thể thay thế"; fact-check dặn không nói bản còn lại tự nhận ghi hay tự thăng thành Primary. Storyboard chỉ vẽ **nét đứt rỗng** từ `Replica` hướng chỗ `Primary` (không nhãn, không hoàn tất). Nếu fact-checker thấy nét đứt vẫn gợi failover tự động, bỏ nét đứt và chỉ giữ "tra" (mũi tên đọc sang `Replica`).
6. **`Primary` chỉ xuất hiện trên hình** (on-screen nhịp 10), VO không đọc; fact-check đã ghi nhận. Không cần sửa.
7. **Cột thời điểm của script (~88–90s)** lệch 8–10s so với VO thật (78.04 + outro). Đã bỏ; không phải lỗi nội dung.
8. **Sổ ở nhà ông Lành là bản gốc / `Primary`.** Script không nói bản nào là gốc; hình B6 (Cam chép trang mới từ bản ông Lành sang hai bản kia) và B10 (`Primary` → `Replica`) ngầm hiểu như vậy, khớp "Tối nào Cam cũng chép trang mới sang". Nếu fact-checker cho rằng cần nói rõ hơn, ghi lại.

## Metadata đăng bài (nháp)

> `publisher-prep` hoàn thiện thành `publish.md`. Không clickbait; chỉ hứa điều video có (single point of failure; redundancy; replication và replica; availability; cái giá thêm máy, thêm tiền, giữ các bản khớp nhau; máy chép tự động nhưng thường vẫn trễ một chút). Chỉ bản VI (EN tạm dừng). Không nêu công ty / sản phẩm cụ thể.

- **Tiêu đề:** Cả chợ ngừng bán chịu vì một cuốn sổ — single point of failure (Chuyện làng Đình Sinh #9)
- **Mô tả:**
  ```
  Làng Đình Sinh có một nghìn người, mọi chuyện ai nợ ai nằm trong một cuốn sổ của ông Lành, thủ bạ. Một đêm đèn dầu đổ, sổ cháy sém, ông Lành lại ốm: ba ngày liền không ai tra được, chợ ngừng bán chịu. Cụ Bá cho chép thêm hai bản, một ở đình, một ở nhà cụ; tối nào Cam cũng chép trang mới sang. Tốn công hơn, và ba bản phải luôn giống nhau.
  Trong hệ thống, cuốn sổ duy nhất ấy là single point of failure (điểm lỗi duy nhất): một chỗ mà hỏng thì cả hệ thống dừng, ví dụ một database chỉ chạy trên đúng một máy. Có nhiều bản giống nhau của cùng một thành phần là redundancy (dự phòng). Với dữ liệu, đó là sao chép (replication); mỗi bản trên máy khác là một bản sao (replica). Một máy hỏng, vẫn còn bản khác để tra và có thể thay thế, hệ thống vẫn có thể phục vụ: gọi là availability (độ sẵn sàng). Cái giá: thêm máy, thêm tiền, và phải giữ các bản khớp nhau. Khác với làng: máy chép tự động, gần như liên tục, nhưng thường vẫn trễ một chút, nên có lúc các bản chưa khớp.
  Chuyện làng Đình Sinh, tập 9/30.

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
  ```
- **Hashtag:** #ChuyệnLàngĐìnhSinh #SinglePointOfFailure #Replication #SystemDesign #KỹSưPhầnMềm #HọcIT
- **Ghi chú nền tảng:** Facebook Reels bật khai báo AI; TikTok bật nhãn AI cho tới khi xác minh; YouTube Shorts không bắt buộc theo tiêu chí hiện tại, trả lời trung thực nếu Studio hỏi về giọng tổng hợp. Con người đăng, agent không tự đăng. Phụ đề/SRT phải có câu outro.
- **Nguồn (để mô tả/bình luận ghim nếu cần):** S1–S6 (chi tiết ở `research/sources.md`; fact-check v1 đã đối chiếu nguyên văn, v3 chỉ đổi câu dẫn nhịp 7). Mô tả không nêu tên nhà cung cấp hay sản phẩm.

## Lịch sử sửa
- **v1 (2026-10-27)** — bản đầu theo `script.vi.md` v3 và `vo.json` mới (15 nhịp + outro, 80.96s; outro 78.64s; đuôi +2.24s → 1997 frame, 83.20s).
