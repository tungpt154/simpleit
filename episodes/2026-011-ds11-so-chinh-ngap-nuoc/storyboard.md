# Storyboard — 2026-011-ds11-so-chinh-ngap-nuoc

- **Tập:** ds11 "Sổ chính ngập nước" (tập 11/30) · `script.vi.md` **v2.1** (nhịp 7 "Trong hệ thống") · fact-check `passed` (re-check v2). Chỉ bản **vi** (bản EN tạm dừng), nhưng mọi chữ vẫn là biến để sau này localize.
- **Công cụ chính:** `lemo-opuscar`, style `dong-ho` (`brand/styles/dong-ho/`, bản gốc `~/lemo-my-styles/dong-ho/`), 1080×1920, **24 fps** (đã chốt). Lý do: một style cho cả mùa (`docs/06-tooling.md`); dùng lại engine, bộ nhân vật và props ds01–10 (nhất là `video/props10.js` của ds10: `receipt`, `bookBoard`, `hourglass`, `penIcon`, `eyeIcon`, `pageHeap`, `queueRow`, `chanCao`, `flood`, `miniHouse`, `ledgerBox`, `arrow10`, `redArrow`, `pageLeaf10`, `moon10`, `sun10`, `farRoofs10`, `signBoard10`). Cấu trúc như ds10: mặt trước (chuyện làng) → **lật 2D sang mặt sau** (Engineering, mực chàm, một điểm đỏ) → lật về mặt trước (câu kết) → teaser → đuôi.
- **Thời lượng — dựng từ `vo.json` MỚI** (`assets/audio/vo.vi/vo.json`, voice Thanh Bình, gap 0.3s, `total` 80.26s): **14 nhịp + nhịp `outro` (nhịp 15 trong file).** Nhịp 14 hết **77.34s**; gap 0.6s; outro bắt đầu **77.94s**, dài 2.32s, hết **80.26s = `total`**. Đuôi thêm **2.24s** → hình hết **82.50s = frame 1980** (trong khoảng 30–90s). Đã đối chiếu `start + duration + 0.3 = start nhịp sau` cho nhịp 1–13 (3.36+0.3=3.66; 7.90+0.3=8.20; 9.96+0.3=10.26; 15.86+0.3=16.16; 20.24+0.3=20.54; 30.94+0.3=31.24; 36.04+0.3=36.34; 41.78+0.3=42.08; 50.40+0.3=50.70; 58.38+0.3=58.68; 63.64+0.3=63.94; 69.30+0.3=69.60; 73.52+0.3=73.82) và `77.34 + 0.6 = 77.94` cho outro. Nhịp 1–14 khớp từng ký tự `text` với script v2.1. Cột thời điểm của script (kết ở 90s) **bị bỏ** vì lệch VO thật (VO ngắn hơn ~10s).
- **Nhạc / SFX:** đàn tranh (mẫu thật, CC0), sáo (flute thay thế, không phải sáo trúc thật), woodblock, chiêng nhỏ, foley giấy/gỗ/bút lông/bước chân/đám đông/ấn đóng/nước/đò. **Mõ chỉ dùng một lần, lúc lật sang mặt sau, trong gap nhịp 6→7: 31.06s = frame 745 (gap 30.94–31.24)** (bible §8). Mọi tick/cộp/đóng dấu/biển hạ dùng woodblock hoặc foley, không dùng mõ. Không nhạc có bản quyền; ghi license từng mẫu vào `assets/LICENSES.md` của tập (khuôn ds05–10). Mix: nhạc thấp hơn VO ~8 dB, ambience ~4 dB, −14 LUFS, true peak ≤ −1 dBTP, `mux.sh` grain 0.
- **Giọng đọc:** TTS VieNeu-TTS v3 Turbo, Thanh Bình. Đặt VO tại 0.00s; **không** cắt hay giãn. Script ghi "(tiếng mõ)" ở nhịp 7 nhưng VO **không** đọc → mõ là SFX thêm ở gap. VO có từ tiếng Anh `failover`, `heartbeat`, `asynchronous replication`, `synchronous replication`, "Follow" (outro). Trong `asr_diffs`, ASR nghe `failover` thành "fileover" và `heartbeat` thành "hạt bịt" (nhịp 7, 8) → QA nghe lại (xem "Điểm chưa chắc" #3); chưa đối chiếu `pronunciation.tsv`.
- **Nhãn bắt buộc:** `disclaimer_fiction` + `disclaimer_tts` hiện ở đuôi **cùng lúc** câu outro bắt đầu (77.94s). Chân mô tả đầy đủ theo `series/dinh-sinh/publish-notes.md`.
- **Câu outro cố định (bible §5):** "Follow kênh và ấn thích để không bỏ lỡ video mới!" Phụ đề cháy hiện **nguyên văn** (biến `outro_line` = `sub_outro`, nguồn `series/dinh-sinh/outro.vi.txt`). Không sửa chữ, không bỏ. Outro nằm **sau teaser** (nhịp 14).
- **Mốc con (≈)** trong mỗi nhịp ước theo số âm tiết (`vo.json` chỉ có mốc theo nhịp). Mốc đầu/cuối nhịp là **chính xác**. Trước khi khoá dựng: căn mốc con từ audio (silencedetect + onset, như ds05–10).
- **Yêu cầu của user áp dụng ở đây:** (1) **không để vàng phủ khắp**; nhân vật / đồ vật / nền tách màu rõ (xem "Quy ước dựng"); (2) **Cam nhìn thấy rõ ở khung teaser** (B14: Cam to, đứng giữa tiền cảnh trước giấy trắng, không bị mái/nước/vật đỏ che hay dính); (3) **nước lụt và đò vẽ thật** (không placeholder): thiết kế ở "Cảnh lụt" bên dưới; (4) **nhịp 6 sau fact-check:** dân đợi **trước ĐÌNH** (sổ chính hiện tại), Cam chạy **giữa đình và nhà cụ Bá**; (5) **không nói / hiển thị gì ngoài script đã có nguồn**; (6) **không tiếng Anh** (không phụ đề EN, không chữ EN ngoài thuật ngữ kỹ thuật trong script).
- **Mặt sau (Engineering):** **không số liệu thời gian** (không "giây", không "ms"), **không tên sản phẩm**; chữ thuật ngữ chỉ: `failover`, `Primary`, `Standby`, `Primary mới`, `heartbeat`, `timeout`, `async`/`asynchronous replication`, `sync`/`synchronous replication`. "Ba buổi" (hình: 3 mặt trời) chỉ ở mặt trước. Mọi "dòng ghi" vẽ bằng **vạch**, không số.
- **Bài học QA ds09/ds10 áp dụng sẵn:** (1) chữ mặt trước **không** xuyên qua mặt sau (chỉ hình tableau mờ ở đầu B7, tắt hẳn trước B8); (2) mọi phụ đề ≤ 2 dòng; (3) teaser to và nhận ra được (mái ≥ 220px rộng, nhân vật/vật ≥ 150px); (4) chỗ khác nhau giữa hai bản phải **thấy rõ** (hiệu ≥ 3 vạch, khung/vòng đỏ to); (5) không dùng nét đứt "failover" cũ của ds09 (ds11 thiết kế riêng mũi tên đỏ ở B7).

## Tái sử dụng và dựng mới

Tôi đã mở và đối chiếu: `episodes/2026-010-.../video/props10.js` (toàn bộ hàm, kể cả chữ ký), `series/dinh-sinh/cast.md`, `storyboard.md` ds10, `research/sources.md` ds11. **Chưa** mở `cast.js`, `props.js`…`props9.js`, `main.js`, `story.js`, `common.js`; tên hàm ngoài `props10.js` lấy theo storyboard ds10/`cast.md`, motion-producer đối chiếu khi dựng.

**Tái dùng (đã thấy trong `props10.js`):** `receipt(k,cx,cy,s,stamp,tilt)`, `bookBoard(k,x0,y0,x1,y1,ground)` (trả về tâm dòng trống để in chữ), `hourglass`, `hourglassTick`, `penIcon`, `eyeIcon`, `pageHeap`, `queueRow(k,x0,by,s,n,gap,dir,P)`, `chanCao`, **`flood(k,ySurf,x0,x1,yb,P)`** (nước: nền xanh teal với dải giấy trắng khắc xuyên, sóng nét đen, mặt nước nét dày, **không vàng, không khối teal đặc** — dùng cho mọi cảnh lụt), `miniHouse`/`miniRoof10` (biểu tượng nhà/đình mặt sau), `ledgerBox` (state `normal|ghost`, n vạch), `ledgerCard`, `arrow10`, `redArrow`, `pageLeaf10`, `farRoofs10`, `signBoard10`, `moon10`, `sun10`, `houseTree`. Từ ds08/09 (theo storyboard ds10, chưa mở): `roofHouse` (`{tree:true}`), `roofDinh`, `thickBook`, `thinBook`, `bookAlcove`, `camIcon`, `qMark`, `checkMark`, `crossMark`, `dashedBracket`, `dashedInk`, `ground9`, `reveal`, `waterPatch` (**không dùng**, đã có `flood`).
**Nhân vật (`cast.js`, theo `cast.md`):** `bacThiet` (B1), `ongLanh` (B2, B14; `k.opt = { noLedger: true, robe: 'R', sleeve: 'K' }` — xem "Điểm chưa chắc" #4), `cam` / `drawCourier('cam', …, 'run'|'hold'|'stand')` (B5, B6, B14), `cuBa` (B4, B6; `k.opt = {stroke}` vuốt râu), `baHai` (B4 panel 1), `danNonLa` (B3, B4, B6, B14). Cartouche phụ đề, plaque `X — Y`, cartouche đỏ son, con ấn, plaque miễn trừ, wash, lật 2D mặt trước ↔ mặt sau: lấy từ ds06–10.

**Dựng MỚI cho ds11 (prop / pose chưa có — tất cả vẽ bằng kit, không chữ trong hình trừ chuỗi trong "Chữ được phép trên hình"):**
1. **`dongDo` (đò)** — thuyền nan thật, vẽ cho cảnh lụt: thân hình lưỡi liềm hai đầu cong lên (dài 360–420px ở B3), viền nét dày; mạn thuyền một dải đỏ son mảnh; ba nét ván khắc trắng; một sào tre dài chống xuống nước; **một `danNonLa` đứng ở lái** (s≈0.5) cầm sào. Hai trạng thái: `dongDo(…, 'drift')` (nghiêng 3°) và `'stuck'` (mũi đò dựa vào cọc ngõ, nghiêng 8°, sào cong). Thân đò **giấy trắng + nét đen** (không vàng, không teal) để tách khỏi nước teal.
2. **`ngoNgap`** — ngõ nhà ông Lành bị ngập: hai hàng cọc tre/hàng rào nhô lên khỏi nước (cọc dày 16px, đầu tre có mắt, cao 90–150px, bước 70px), một cổng ngõ hai trụ gạch nhô nửa trụ; hai hàng thu nhỏ dần vào trong nhà (chồng/bước nhỏ, không phối cảnh).
3. **`nhaNgap`** — nhà ông Lành chỉ còn mái: `roofHouse` + `flood` phủ tới sát mái; mái **giấy trắng + gờ nóc đỏ son + ngói bằng nét lưỡi liềm đen** (không teal, để tách khỏi nước). Một mảnh hiên/cột đen thấp nhô khỏi nước.
4. **`thietShrug`** — pose bác Thiết **giơ hai bàn tay trắng, lòng bàn tay hướng người xem**, vai nhún, lông mày rậm nhíu; vẫn khăn đỏ, tạp dề da vàng (chỉ phần nhỏ), **không búa** (tay trống). Thêm vào `cast.js`.
5. **`camWet`** — Cam ở dáng đứng (`drawCourier('cam', …, 'stand')`) + túi vải mở, mảnh giấy nhô ra khỏi túi, giọt nước nét chàm nhỏ rơi từ túi và chân (3 pha 8 fps). Prop `wetSlip` (dưới) là mảnh giấy.
6. **`wetSlip`** — mảnh giấy ướt: tờ giấy trắng nhăn mép, **hai dòng chữ** (`slip_paid`), một mảng teal khắc nhiễu (vết ướt) phủ góc dưới, 3 vệt nước chảy xuống, giọt rơi. Cỡ lớn trong `lens`.
7. **`lens`** — khung phóng to hình tròn viền đôi (nét giấy cuộn, chỉ hình) dùng để thấy mảnh giấy rõ ở B5 (đường chấm nét chàm nối từ túi Cam).
8. **`tripleSun`** — ba `sun10` nhỏ (r≈44) nối nhau bằng nét chấm = "ba buổi" (hình, không số). Dùng ở B6.
9. **`seal`** — **ấn đỏ "sổ chính"** ≤70×70px đặt góc cuốn sổ (con ấn series: mái nhà hai cột, **không chữ**), dùng `stamp()` của `print.js` thu nhỏ. Là vật đánh dấu "đây đang là sổ chính": B2 trên sổ nhà ông Lành; B4 panel 3 **chuyển** sang bản đình (ấn đóng); B6 trên sổ đình; B14 trên **cả hai** sổ (mầm tập 12). Chỉ là dấu hình, **không thêm chữ, không thêm thông tin**.
10. **`cuBaPoint`** — pose cụ Bá **chỉ tay** (tay phải duỗi, ngón trỏ) vào cuốn sổ; tay trái vuốt râu (`k.opt.stroke`). Thêm vào `cast.js`.
11. **`ongLanhWade`** — pose ông Lành lội nước: hai chân trong nước tới bắp chân (nước vẽ bằng `flood` đè lên chân, không che thân), hai tay giũ cuốn sổ (sổ `thickBook` cầm trước ngực nghiêng, **giọt nước văng**), sau đó tay phải giơ `penIcon`. Thêm vào `cast.js` (hoặc prop ghép).
12. **`thietIcon`** — biểu tượng bác Thiết nét chàm (khăn có **chấm đỏ nhỏ**, tạp dề, một ngón tay giơ), 150–180px, làm "client" ở mặt sau B9–B11. (Ở ds10 là `baHaiIcon`.)
13. **`heartbeatLine`** — đường nhịp tim nét chàm (gai nhọn lặp), có thể "chạy" (dịch pha) hoặc **phẳng**; **`timeoutDial`** — đồng hồ bán nguyệt nét chàm: cung 180°, 5 vạch nhỏ, kim, **một vạch lớn tô đỏ** = "quá hạn"; kim quay 0→vạch đỏ trong 3 bước. Không số.
14. **`wavyCable`** — sợi dây mạng kéo dài, ngoằn ngoèo, nét chàm dày; một xung (chấm) đang đi trên dây; dây dài hơn dây thường ≥2 lần.
15. **`inkLine`/`inkDrop`** — một **dòng mực** (nét ngang dày) chạy trên mũi tên chép; biến thể "bị cắt": đứt đôi, nửa sau rơi (3 pha) xuống `flood` nhỏ, vòng sóng nét chàm loang.
16. **`matWeave`** — chiếu cói (lưới đan chữ nhật nét khắc, STYLE §2), dùng B13 làm nền sổ mở.
17. **`panelFrame`** — khung nhỏ viền đôi (như viền tờ tranh nhưng thu nhỏ) dùng cho 3 khung B4; **`lensTag`** không cần.
18. **`crossBox`** — gạch chéo `ledgerBox`: hai nét chéo nét đen dày (`crossMark` có sẵn nếu ổn).
19. Tờ tranh mới: **Tờ S** (hook), **Tờ R2** (hai nhà), **Tờ L** (lụt), **Tờ P3** (ba khung), **Tờ N** (Cam & sổ thiếu), **Tờ R6** (luật), **Tờ D11** (mặt sau, một tờ), **Tờ R13** (nước rút), **Tờ F11** (teaser).
20. **Không** cần: `lampDim`, `moon10`/`sun10` chỉ dùng `sun10` (B6); `pageHeap`/`chanCao` chỉ dùng nếu rảnh; `farRoofs10` (B2, tuỳ chọn).

## Cảnh lụt (nước + đò) — thiết kế vẽ thật

Mục tiêu: người xem tắt tiếng vẫn hiểu "ngập ngõ, đò không qua được, nhà chỉ còn mái". Dùng ngữ pháp Đông Hồ: nước = **dải teal khắc xuyên hàng lưỡi liềm giấy trắng**, mặt nước là **đường sóng đen dày**; mọi thứ trên nước tách khỏi nước bằng **nền giấy trắng + nét đen dày + một dải đỏ son mảnh**.
- **Màu:** nước = teal (qua `flood`, ~50% teal, 50% giấy trắng khắc xuyên); mái nhà ngập = giấy trắng + gờ nóc đỏ (không teal); đò = giấy trắng + nét đen + dải đỏ mảnh; nhân vật trên đò mặc áo chàm (`danNonLa`). **Không vàng** trên nước, đò, mái nhà ngập. Dải đất vàng hẹp chỉ ở phần khô (đình, cụ Bá), ≤ y 1180–1290.
- **Tờ L (B3):** nhà ông Lành `nhaNgap` x 80–420, mái y 600–760 (rộng ≥ 300px); `ngoNgap` chạy từ nhà ra phải (x 420–880), hai hàng cọc tre nhô khỏi nước, cổng ngõ hai trụ ở x≈620. Mặt nước y≈820 (dâng từ 960 → 880 → 820 trong 3 bước; nước phủ x 70–900, đáy y 1290). **Đò** `dongDo` cx≈760, y 900–1010, dựa vào trụ cổng ngõ (`'stuck'`), người dân chống sào bất lực, **một ✕ nét đen to** phủ đường chấm nét chàm từ đò tới nhà (dấu "không qua được"). Bên trái nhà: hai mái xa (`miniHouse`) nhô chút. Trời: giấy trắng, **không** mưa.
- **Cảnh nước ở B4 (khung 1, 2), B6 (mép trái), B9 (vũng nhỏ mặt sau), B13 (nước rút), B14 (nước thấp):** cùng `flood`, đổi `ySurf` và `P` (pha sóng); nước 12 fps (STYLE §5).
- **Nước rút (B13):** `ySurf` hạ 3 bước (y 940 → 1010 → 1070), để lộ dải đất vàng hẹp (y 1180–1290) và nhà ông Lành mọc lên khỏi mặt nước, chân cột đen lộ ra.

## Quy ước dựng (giữ như ds01–10)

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

- **Phụ đề cháy:** cartouche kem `#f4eed9`, viền đôi, ấn đỏ nhỏ bên trái, Noto Serif 600 **44px** (≈33 ký tự/dòng, **tối đa 2 dòng**, ≤66 ký tự/mẩu). Chữ **nguyên văn `text`** trong `vo.json`, chỉ cắt ở dấu câu hoặc ranh giới câu; ghép các mẩu trong nhịp ra đúng `text`. In bằng reveal mask 0.3s, tắt bằng fade; tắt mẩu cũ ≥0.08s trước khi in mẩu mới. Phụ đề là **lớp phủ riêng, không bị lật cùng tờ tranh**.
- **Plaque đầu nhịp (`X — Y`)**: tên biến lưu cả chuỗi, tách ở " — " **đầu tiên** (hoặc " · " / ": " / " → " khi bảng biến ghi); phần đầu Alfa Slab One hoa 64px, phần sau Noto Serif 700 44px. Plaque mới **thay** plaque cũ tại cùng chỗ (y 260–420). Ấn nhỏ "đóng" (scale 1.35→1 trong 0.2s) khi plaque đầu tiên của một cảnh hiện. Tối đa 1 dòng đầu + 1 dòng phụ (≤33 ký tự); chuỗi dài hơn thì **chuyển phần sau xuống chip**.
- **Chữ thuật ngữ (mặt sau):** `failover`, `Primary`, `Standby`, `heartbeat`, `timeout`, `async`, `sync` bằng Noto Sans Mono (OFL), giải nghĩa bằng Noto Serif 44px. Mọi chữ tối thiểu 44px.
- **Chuyển cảnh nằm trong gap 0.3s** (nhịp 14 → outro dùng gap 0.6s dành cho wash về giấy trắng).
- **Nhịp chuyển động:** nhân vật 8 fps (bước 3 frame), nước 12 fps, camera 24 fps. Phần lớn khung tĩnh, mỗi cảnh 1–2 chuyển động nhỏ, mỗi chuyển động "đọc" giữ ≥ ~1s (ngoại lệ có ghi chú: B3, B4, B6, B9, B12).
- **Bảng màu (bắt buộc, theo yêu cầu user):**
  - Nền chính là **giấy trắng**; **vàng không bao giờ chiếm quá ~12% diện tích khung (mục tiêu <8%)**. Vàng chỉ dùng cho: dải đất hẹp (y 1180–1290), bao Cam / tạp dề Thiết / viền áo cụ Bá (nhân vật). **Không** tô vàng nền, mái, nhà, sổ, biển, chiếu, nước, đò. Tập này **không có lửa, không có đèn** → vàng rất ít; kiểm từng cảnh <8%.
  - Tách màu theo vai: **nhân vật** = màu đã khoá trong `cast.js`; **đạo cụ** (sổ, biển, mái, hộp máy, mũi tên, đồng hồ) = chàm + giấy + teal nhạt + đỏ son tiết chế; **nền** = giấy trắng + dải đất; **nước** = teal khắc xuyên. Không để đạo cụ cùng màu với nhân vật đứng sát nó (ví dụ sổ bìa teal không đặt sát áo teal, nước teal không đặt sát nhân vật áo teal — nhân vật lội nước chỉ chạm nước ở bắp chân).
  - **Cam** (khăn đỏ, áo `ROBE` teal, bao vàng): luôn đứng trước giấy trắng; trong bán kính ~150px quanh đầu không có vật đỏ khác (gáy sổ, ấn, yếm, áo đỏ); nước teal không dính áo Cam. **Bác Thiết** (khăn đỏ, tạp dề vàng): chỉ B1, không đứng cạnh Cam. **Ông Lành**: áo đỏ (`robe:'R'`, tay `'K'`) để khác cụ Bá (áo chàm) và để tách khỏi sổ bìa teal + nước teal; luôn cách Cam ≥300px khi cùng khung (B14).
  - **Cụ Bá** (áo chàm viền vàng): đứng trước giấy trắng; không đứng trước mái teal. **Bà Hai** (yếm đỏ) chỉ B4 khung 1, không cùng khung với Cam.
  - Mặt sau: nét chàm + đen, **một điểm nhấn đỏ duy nhất tại mỗi thời điểm** (liệt kê theo nhịp). Chấm đỏ nhỏ trên khăn `camIcon`/`thietIcon` là dấu nhận diện, chấp nhận.
- **Không lồng chữ vào hình:** mọi chữ là biến (bảng cuối). Mũi tên, ✕, ✓, "…", vạch, nhịp tim, đồng hồ, ấn là **hình vẽ**. Con ấn series chỉ có hình (mái nhà hai cột).
- **Chữ/số được phép trên hình** (chỉ các chuỗi này, đều có trong script ở on-screen, cột Visual hoặc VO): `Bác Thiết — còn nợ` (trên sổ đình, B1), `Bác Thiết — đã trả` (trên mảnh giấy, B5), `Làng Đình Sinh · 2.000 người`, `Sổ chính → Bản đình`, `Ngày 1: chờ`, `Ngày 2: không ghi được`, `Ngày 3: đổi sang bản đình`, các chuỗi luật B6, `FAILOVER · chuyển đổi dự phòng`, `Primary`, `Standby`, `Primary mới`, `heartbeat`, `timeout`, `hoặc` (liên từ giữa hai khả năng ở B12, thêm sau QA vòng 1), `async`/`asynchronous replication`, `sync`/`synchronous replication`, các chip nhịp 9–12, câu kết, `Tập sau: Hai cuốn sổ cùng làm chủ`. **Số duy nhất trên hình**: `2.000`, `1`, `2`, `3` trong "Ngày 1/2/3", `3` trong "quá 3 buổi", `≥ 1` ở chip B11 (đều từ script); số vạch / số người trong hàng / số mặt trời đều là **hình, không đếm bằng chữ số**.
- **Lật sang mặt sau / về mặt trước:** lật phẳng 2D (co `scaleX` 1→0 rồi mở mặt sau phản chiếu, không phối cảnh), đúng STYLE §6 ("no 3D flips").
- **Mô-típ xuyên tập:** biên nhận đóng dấu (tập 6, `receipt`) = acknowledgement; biển "Chỉ tra" (tập 10, `eyeIcon`); Cam chép sổ (tập 9); ba nhà (ông Lành, đình, cụ Bá) từ ds09–10; ấn đỏ = "đang là sổ chính".

## Lưới thời gian (theo `vo.json` MỚI; frame = round(giây × 24))

| Nhịp | VO bắt đầu | VO kết thúc | Frame bắt đầu | Frame kết thúc | Giấy (script, bỏ) |
|---|---|---|---|---|---|
| B1 | 0.00 | 3.36 | 0 | 81 | 0–3s |
| B2 | 3.66 | 7.90 | 88 | 190 | 3–10s |
| B3 | 8.20 | 9.96 | 197 | 239 | 10–14s |
| B4 | 10.26 | 15.86 | 246 | 381 | 14–23s |
| B5 | 16.16 | 20.24 | 388 | 486 | 23–31s |
| B6 | 20.54 | 30.94 | 493 | 743 | 31–46s |
| B7 | 31.24 | 36.04 | 750 | 865 | 46–51s |
| B8 | 36.34 | 41.78 | 872 | 1003 | 51–56s |
| B9 | 42.08 | 50.40 | 1010 | 1210 | 56–65s |
| B10 | 50.70 | 58.38 | 1217 | 1401 | 65–72s |
| B11 | 58.68 | 63.64 | 1408 | 1527 | 72–76s |
| B12 | 63.94 | 69.30 | 1535 | 1663 | 76–81s |
| B13 | 69.60 | 73.52 | 1670 | 1764 | 81–86s |
| B14 teaser | 73.82 | 77.34 | 1772 | 1856 | 86–90s |
| *(wash)* | 77.34 | 77.94 | 1856 | 1871 | — |
| **B15 outro** + đuôi | **77.94** | 80.26 (hình hết **82.50**) | **1871** | 1926 (hình hết **1980**) | outro |

B1–B6 **mặt trước** (chuyện làng); **lật ở gap B6 → B7** (gap 30.94–31.24; collapse 30.88–31.06, **mõ 31.06 = frame 745**, mở 31.08–31.38); B7–B12 **mặt sau** (Engineering, mực chàm); **lật về ở gap B12 → B13** (gap 69.30–69.60; collapse 69.24–69.42, mở 69.44–69.74); B13 mặt trước (câu kết), B14 teaser, rồi wash về giấy trắng (77.40–77.88), B15 = giấy trắng + ấn + plaque. **Tổng 1980 frame (82.50s).** Số thứ tự beat B1–B14 khớp số nhịp trong `vo.json`/script; **B15 = nhịp `outro`** (nhịp 15 trong file).

## Các tờ tranh mặt trước

Quy ước chung: **dải đất vàng hẹp** y 1180–1290 (chỉ khi cảnh ngoài trời, phần khô); đạo cụ chàm + giấy + teal nhạt; viền đỏ son mảnh tiết chế.

| Tờ | Dùng ở | Bố cục |
|---|---|---|
| **Tờ S** (hook: trước đình) | B1 | `roofDinh` (mái teal) cx≈560, w≈700 (x 210–910 → giới hạn x≤900), mái y 470–670, hai cột chàm. **Bác Thiết** (`thietShrug`) cx≈250, s≈0.85 (cao ≈380, chân y≈1230, khăn đỏ ≈ y 850), mặt hướng phải, **hai bàn tay trắng giơ cao** (rõ lòng bàn tay trống). **`bookBoard`** x 450–880, y 760–1180: hai trang mở trên giá chàm, gáy đỏ ở **mép phải** (xa Thiết ≥ 500px); một dòng trống y 900–1010 in `book_owe` hai dòng ("Bác Thiết" / "— còn nợ", Noto Serif 700 44px). **Vòng đỏ** khoanh dòng ấy. Dải đất y 1230–1290. Trang sổ giấy trắng, **không tô vàng**. Không nhân vật khác. |
| **Tờ R2** (hai nhà) | B2 | Nhà ông Lành x 70–400 (`roofHouse`, mái y 470–640) bên trái và đình x 560–900 (`roofDinh`) bên phải, giữa là khoảng giấy trắng x 410–550 cho mũi tên. **Sổ chính** (`thickBook`, bìa teal, ấn đỏ `seal` ở góc) trên bệ nhà ông Lành y 660–820 cao ≥150px; **bản đình** (`thinBook` nhỏ hơn rõ) trên bệ đình y 700–820. Mũi tên chép nét chàm **một chiều** (trái → phải). **Ông Lành** (`noLedger`, áo đỏ, s≈0.55) đứng trước cửa nhà, cx≈170, chân y≈1230 (đầu ≥ y 900, cách sổ ≥150px). Biển bút lông (`signBoard10` + `penIcon`) trước nhà ông Lành y 840–930; biển con mắt (`eyeIcon`) trước đình. `farRoofs10` y 440–500 tuỳ chọn. Dải đất y 1230–1290. |
| **Tờ L** (lụt) | B3 | Xem "Cảnh lụt". Nhà ông Lành `nhaNgap` x 80–420 (chỉ còn mái, giấy trắng + nóc đỏ), `ngoNgap` x 420–880, nước teal khắc xuyên y 820–1290, đò `stuck` cx≈760 dựa trụ cổng ngõ, ✕ đen to trên đường chấm đò → nhà. Hai mái xa nhỏ (`miniHouse`) x 80–300, y 480–560. Không dải đất vàng (cảnh đã ngập). |
| **Tờ P3** (ba khung) | B4 | Ba **`panelFrame`** xếp dọc, x 80–900: khung 1 y 265–585, khung 2 y 610–930, khung 3 y 955–1290. Mỗi khung có **dải nhãn** trên cùng (y +10…+70, Noto Serif 700 44px, nền kem): `day1`, `day2`, `day3`. Hình trong khung: **K1 (chợ chờ):** nhà ngập nhỏ (mái + `flood`, cx≈200) bên trái; bên phải **bà Hai** (thúng gạo, s≈0.5, cao ≈220px) ngồi/đứng cùng hai `danNonLa`, `hourglass` (sand 3) giữa bà Hai và nhà, mặt nước thấp. **K2 (không ai ghi được):** nhà ngập nhỏ cùng vị trí; một `danNonLa` đứng bên bờ nước cầm `penIcon`, trang sổ trắng trước mặt, **✕** nét đen trên đường chấm từ người dân tới nhà. **K3 (đổi sang bản đình):** đình nhỏ (`roofDinh`, x 520–880), **sổ đình** (`thickBook` trên bệ, ấn `seal` đóng lên), bên trái **cụ Bá** (`cuBaPoint`, vuốt râu, s≈0.5, cao ≈230px) chỉ tay vào sổ; nước đã rút khỏi khung (đất vàng hẹp). Khung 1 và 2 nước teal; khung 3 không nước (tách màu). |
| **Tờ N** (Cam & sổ thiếu) | B5 | Hàng trên y 450–800: **trang sổ đình** `thinBook` mở (x 90–470): 4 dòng đã ghi (vạch) + **3 dòng trống nét đứt** (`dashedInk`), **ngoặc đỏ** `dashedBracket` quanh 3 dòng trống; bên phải **`lens`** (x 540–880, y 450–800) chứa `wetSlip` to (2 dòng `slip_paid`). Hàng dưới y 830–1290: **Cam** (`camWet`, s≈0.95, cx≈330, khăn đỏ ≈ y 900, chân y≈1260), túi vải mở ở hông có góc mảnh giấy nhô ra, giọt nước rơi; **đường chấm nét chàm** từ túi Cam lên `lens`, và nét chấm từ mảnh giấy tới 3 dòng trống (chỗ "chưa kịp chép"). Ngoặc đỏ cách đầu Cam ≥ 300px. Không dải vàng ngoài bao Cam. |
| **Tờ R6** (luật) | B6 | Ba nhà ngang: **nhà ông Lành** ngập x 70–300 (`nhaNgap`, `flood` y 760–1290 chỉ cột trái; mái y 460–610; sổ cũ `ghost` mờ trên mái, **không ấn**), **đình** x 340–640 (`roofDinh`, mái y 460–610, **sổ chính `thickBook` có ấn** y 630–760), **nhà cụ Bá** x 670–900 (`roofHouse {tree:true}`, mái y 460–610, `thinBook` y 640–750). Biển luật (tờ giấy dán, vài nét ngang + ấn nhỏ, **không chữ**) y 770–880 ở đình. Chip y 890–1010 (một chỗ, thay nhau). **Hàng người** `queueRow` trước **đình** y 1030–1260, x 340–640 (hướng vào đình). **Cụ Bá** (`cuBa`, s≈0.55, cx≈840, chân y≈1250) trước nhà. **Cam** (s≈0.5) chạy giữa đình (x≈620) và nhà cụ Bá (x≈760) trên đường chấm y≈1215. `tripleSun` ở góc trên-trái trên nhà ông Lành y 380–440 (cách plaque ≥10px; nếu chật thì y 430–490 và dời mái xuống 20px). |
| **Tờ D11** (mặt sau) | B7–B12 | Xem mục "Mặt sau". |
| **Tờ R13** (nước rút) | B13 | Đình giữa x 220–780 (`roofDinh`, mái y 470–640); **sổ đình mở** (`thickBook` mở, ấn `seal`) trên **chiếu** (`matWeave`, x 200–800, y 760–1000) y 720–900, hai vạch trang; bên trái nhà ông Lành mọc lên khỏi nước x 70–230, mái y 560–680; **nước** (`flood` y 1010 → 1070, x 70–900) rút dần ở đáy tranh (y 1010–1080), dải đất vàng hẹp lộ ra y 1180–1290 (nằm dưới tranh; khi cartouche in, che bớt). **Con dấu đỏ** góc trái-trên x≈180, y≈330. Cartouche đỏ son y 1120–1330. |
| **Tờ F11** (teaser) | B14 | Nhà ông Lành x 70–340 (`roofHouse`, mái teal nhưng nước thấp nên không dính), mái y 470–630; đình x 570–900 (`roofDinh`), mái y 470–630. **Ông Lành** (`ongLanhWade`, s≈0.85, cx≈190, chân y≈1240 trong `flood` thấp y 1190–1290 x 70–400) lội về, giũ **sổ cũ** (`thickBook` có ấn, giọt nước), tay phải sau đó giơ `penIcon`. **Cam** (`drawCourier('cam', …, 'stand')`, **s≈0.95**, cx≈500, chân y≈1270, khăn đỏ ≈ y 880, đứng trước giấy trắng), **ngoái nhìn** lần lượt trái–phải, tay cầm `receipt` (≈150×190px, ấn nhỏ). Bên phải: `bookBoard` nhỏ (x 650–890, y 800–980, **ấn `seal`**, gáy đỏ ở mép phải) và **một `danNonLa`** (s≈0.7, cx≈760, chân y≈1240) đang cầm bút ghi. Cách: Cam–ông Lành ≥300px, Cam–gáy đỏ sổ ≥ 400px; nhân vật y 830–1280 cách mái ≥ 200px. |

## Beats

Cột "Thời gian" = mốc VO. "Biến" là khoá trong bảng biến cuối file. Mọi mốc ≈ trong nhịp là ước theo số âm tiết.

### Mặt trước — chuyện làng

| Beat | Thời gian | Visual | Chuyển động / camera | Text overlay (biến) | Vị trí | Âm thanh |
|---|---|---|---|---|---|---|
| **B1 hook** | 0.00–3.36 | **Tờ S.** Tắt tiếng vẫn hiểu: **bác Thiết giơ hai bàn tay trắng** trước sổ ở đình, **dòng "Bác Thiết — còn nợ" khoanh đỏ**. Frame 0 đã có đủ hai vật (Thiết + sổ) để thumbnail đọc được. | Khung 0 có nét đen; khối màu vào 0.0–0.5s. Camera đẩy chậm 100→105% về phía sổ. ≈0.3–0.8 Thiết nhún vai, hai tay giơ lên (2 bước 8 fps); ≈1.4–2.0 (lúc "bác Thiết") dòng `book_owe` in (reveal 0.3s); ≈2.2–2.7 (lúc "đòi nợ lần nữa") **vòng đỏ** vẽ quanh dòng. Ba chuyển động ngắn trong 3.36s: ngoại lệ hook. | Plaque `hook_text` rơi ≈0.15: "CÓ SỔ DỰ PHÒNG" / "vẫn bị đòi nợ lần nữa"; chữ trên sổ `book_owe`; phụ đề `sub_b1a` 0.00–1.35, `sub_b1b` 1.43–3.44. **Điểm đỏ: vòng khoanh dòng nợ (từ ≈2.2).** | Plaque y 260–420; Thiết cx≈250; sổ-giá x 450–880, y 760–1180; phụ đề y 1340–1460 | Mở im lặng 0.0–0.1 rồi một nốt đàn tranh; giấy khi dòng in; bút lông "sột"; vòng đỏ vẽ: tick nhẹ (woodblock, **không mõ**). |
| **B2** | 3.66–7.90 | **Tờ R2.** Hai nhà: sổ chính (dày, có ấn đỏ) ở nhà ông Lành; bản đình (mỏng hơn) ở đình; **mũi tên chép một chiều** từ trái sang phải. Ông Lành đứng trước nhà. | Cắt từ B1 trong gap 3.36–3.66; camera 104→100% rồi đẩy chậm 100→103%. ≈3.80 cartouche `village_head`; ≈4.0–5.5 (lúc "năm ấy có hai nghìn người") `farRoofs10` in dần (không đếm) và cartouche tách chữ; ≈5.65–6.4 (lúc "Sổ chính ở nhà ông Lành") nhà ông Lành + sổ dày + ấn đóng (thump); ≈6.5–7.4 (lúc "bản đình chép theo") đình + bản đình in, mũi tên chép in ≈7.0, chip `chain` in ≈7.1. Giữ tableau ≥0.5s tới 7.90. | Cartouche `village_head` ("LÀNG ĐÌNH SINH" Alfa 64 + "2.000 người" serif 44); chip `chain` ("Sổ chính → Bản đình", mono 44); phụ đề `sub_b2a` 3.66–5.55, `sub_b2b` 5.63–7.98 | Cartouche y 260–420; mái xa y 440–500; mái y 520–680; sổ y 690–850; ông Lành cx≈170; chip y 960–1030 | Gió luỹ tre; đàn tranh ostinato nhẹ; ấn đóng (woodblock thump); giấy khi mũi tên in. |
| **B3** | 8.20–9.96 | **Tờ L (cảnh lụt)**: nước dâng tới sát mái nhà ông Lành; ngõ ngập, **đò dựa vào cổng ngõ không qua được**. | Cắt trong gap 7.90–8.20 (wash 0.25s). Nhịp rất ngắn 1.76s: ≈8.25 plaque; ≈8.40–9.20 nước dâng 3 bước (12 fps: ≈8.5, 8.8, 9.1); ≈9.2–9.6 đò trượt vào và **dựa** trụ cổng (nghiêng 8°), ✕ in ≈9.6. Tối đa 3 chuyển động liền nhau (ngoại lệ). | Plaque `flood_head` ("LỤT" / "không vào được sổ chính"); phụ đề `sub_b3` 8.20–10.04 | Plaque y 260–420; nhà x 80–420, mái y 600–760; đò cx≈760, y 900–1010; ✕ x 460–640, y 820–950 | Nước dâng (foley, trầm); sào chạm gỗ; đàn tranh nốt lạc; không mõ. |
| **B4** | 10.26–15.86 | **Tờ P3.** Ba khung nối nhau theo ba ngày: **K1** chợ chờ (bà Hai + dân đứng ngoài nước, đồng hồ cát), **K2** không ai ghi được (người dân cầm bút bên bờ nước, ✕), **K3** cụ Bá chỉ tay vào bản đình; ấn đóng lên bản đình. | Cắt trong gap 9.96–10.26. **K1 (10.26–11.56):** ≈10.30 khung 1 in + nhãn `day1`; ≈10.7–11.4 đồng hồ cát cát rơi (3 pha). **K2 (11.64–13.30):** ≈11.70 khung 2 in + `day2`; ≈12.3–12.9 người dân đưa bút lên rồi hạ xuống (2 bước), ✕ in ≈12.9. **K3 (13.38–15.86):** ≈13.42 khung 3 in + `day3`; ≈13.8–14.6 (lúc "cụ Bá cho lấy") cụ Bá chỉ tay vào sổ đình (2 bước); ≈14.8 ấn **đóng** lên bản đình (scale 1.35→1) thump; ≈15.0 cụ Bá vuốt râu. Cuối nhịp giữ ba khung cùng lúc ≥0.4s. **Dày** (5.6s, ba khung): xem #6. | Nhãn `day1`, `day2`, `day3` (không plaque lớn); phụ đề `sub_b4a` 10.26–11.56, `sub_b4b` 11.64–13.30, `sub_b4c` 13.38–15.94. **Điểm đỏ: ấn đóng lên bản đình (K3, từ ≈14.8)**; trong K1–K2 không đỏ thêm (bà Hai yếm đỏ là nhân vật). | Khung y 265–585 / 610–930 / 955–1290; nhãn y +10…+70; bà Hai cx≈640 (K1); cụ Bá cx≈250 (K3), sổ đình cx≈650 | Gió; tiếng chợ ồn nhẹ (K1); bút lông sột (K2); chiêng nhỏ nhẹ + ấn đóng thump (K3); đàn tranh nối ba nốt. |
| **B5** | 16.16–20.24 | **Tờ N.** Trang bản đình có **3 dòng trống** nét đứt, khoanh đỏ; **mảnh giấy "Bác Thiết — đã trả"** vẫn nằm trong túi Cam, **ướt nước**, thấy rõ trong `lens`. | Cắt trong gap 15.86–16.16. ≈16.25 plaque; ≈16.4–17.8 (lúc "bản đình thiếu vài dòng chưa kịp chép") trang sổ in, ba dòng trống nét đứt in lần lượt (≈16.9, 17.2, 17.5), ngoặc đỏ ≈17.7; ≈18.4–19.8 (lúc "có dòng bác Thiết trả nợ hôm trước lũ") Cam in, `lens` + `wetSlip` in ≈18.6, nét chấm nối túi → `lens` ≈18.9, nét chấm nối mảnh giấy → ba dòng trống ≈19.4; giọt nước rơi từ túi (3 pha 8 fps) suốt nhịp. Giữ ≥0.3s tới 20.24. | Plaque `gap_head` ("BẢN ĐÌNH THIẾU" / "những dòng chưa kịp chép"); chữ trên giấy `slip_paid`; phụ đề `sub_b5a` 16.16–18.30, `sub_b5b` 18.38–20.32. **Điểm đỏ: ngoặc quanh 3 dòng trống (từ ≈17.7).** (Khăn Cam đỏ là nhân vật.) | Plaque y 255–420; trang sổ x 90–470, y 450–800; `lens` x 540–880, y 450–800; Cam cx≈330, chân y≈1260 (khăn ≈ y 900) | Tiếng nước nhỏ giọt; giấy ướt (foley); đàn tranh một nốt hẫng ở 18.4; ngoặc đỏ: "cộp" trầm. |
| **B6** | 20.54–30.94 | **Tờ R6.** Năm đoạn: **6a** biển luật dán ở đình, ba mặt trời nối nhau, sổ nhà ông Lành ✕ (ba buổi không tin → coi như hỏng); **6b** cụ Bá giơ tay (chỉ cụ được quyết); **6c** người dân ghi dòng vào sổ đình (sổ chính hiện tại); **6d** Cam chạy từ đình sang nhà cụ Bá với trang chép; **6e** Cam mang **biên nhận đóng dấu** về, `checkMark` trên sổ đình ("đã ghi"), rồi **hàng người trước đình dài ra**. | Wash trong gap 20.24–20.54. **6a (20.54–23.30):** ≈20.65 plaque; ≈20.9 biển luật hạ 3 bước (≈21.0, 21.2, 21.4); ≈21.5–22.6 `tripleSun` hiện lần lượt (≈21.6, 22.0, 22.4); ≈22.8 ✕ trên sổ cũ nhà ông Lành; chip `rule_a` không dùng (plaque đã chứa). **6b (23.40–24.95):** ≈23.50 cụ Bá giơ tay (2 bước), chip `rule_b` in. **6c (25.05–26.75):** ≈25.15 chip `rule_c1` thay; người dân bước vào, bút chấm xuống sổ đình, thêm 1 vạch ≈26.0. **6d (26.85–28.55):** ≈26.9 Cam chạy (8 fps) từ đình sang nhà cụ Bá với `pageLeaf10`; trang chép vào `thinBook` cụ Bá ≈28.2. **6e (28.65–30.94):** ≈28.75 chip `rule_c2` thay; Cam chạy ngược về với `receipt` (ấn đóng ≈29.1); ≈29.5 `checkMark` nét chàm trên sổ đình; ≈29.9–30.8 chip `rule_cost` thay; `queueRow` thêm người lần lượt (4 → ~8, 8 fps, cách đều, không đếm) **trước đình**. Giữ khung kết ≥0.2s; làm mờ hình xuyên qua khi lật (từ 30.88). **Dày** (10.4s, năm đoạn): xem #5. | Plaque `rule_head` ("LUẬT MỚI" / "quá 3 buổi → coi như hỏng"); chip `rule_b`, `rule_c1`, `rule_c2`, `rule_cost` (xem bảng biến); phụ đề `sub_b6a` 20.54–23.30, `sub_b6b` 23.38–24.97, `sub_b6c` 25.05–26.77, `sub_b6d` 26.85–28.57, `sub_b6e` 28.65–31.02. **Phụ đề, chip, plaque không chồng nhau.** **Điểm đỏ: ấn trên biên nhận ≤70px + khăn Cam (nhân vật)**; không thêm đỏ nào khác ngoài ấn `seal` trên sổ đình. | Plaque y 255–420; `tripleSun` y 430–490 (x 80–280); mái y 480–630; sổ y 640–770; biển luật y 780–880; chip y 890–1010; hàng người y 1030–1260, x 340–640 (**trước đình**); Cam trên đường chấm y≈1215 giữa x 620–760 (**giữa đình và nhà cụ Bá**); cụ Bá cx≈840 | Gió lá đa; nước nhỏ ở mép trái; bút lông; biển hạ "cộp" (woodblock); bước chân hàng người; đàn tranh chậm lại ở 6e. |

### Mặt sau (Engineering)

B7–B12 là **một tờ mặt sau (Tờ D11)**, sơ đồ đổi dần theo khái niệm. Giấy dó trơn, ấm, sợi dài, không điệp; **tableau B6 (ba mái + sổ chính ở đình)** mờ xuyên qua (~8% multiply, phản chiếu) ở đầu B7 rồi mờ hẳn trước B8 (sau 36.0s) — **chữ biển và chip mặt trước không xuyên qua**. Nét đen + chàm, **một điểm nhấn đỏ duy nhất tại mỗi thời điểm**. Các hình làng (nhà ông Lành, đình, Thiết) thu nhỏ thành biểu tượng cạnh nhãn kỹ thuật, nét chàm không tô màu (không gáy đỏ).

Bố cục chung Tờ D11 (B7–B12), cùng khuôn ds10:

```
y 255-420   [ plaque: FAILOVER / HEARTBEAT / ASYNCHRONOUS REPLICATION / SYNCHRONOUS REPLICATION / GIÁ / KHÁC VỚI LÀNG ]
y 470-650   Ô trên: Primary  x 330-610  (+ miniHouse nhà ông Lành bên trái ô, x 220-310)
y 650-810   mũi tên chép / đường nhịp tim (dọc, x≈470)
y 810-990   Ô dưới: Standby  x 330-610  (+ miniHouse đình, x 220-310)
Phải x 650-880, y 470-990: khu phụ — B8 đồng hồ timeout, B9 vũng nước (flood nhỏ), B12 (không dùng)
Trái x 90-230, y 470-650: client = thietIcon (B9-B11)
y 1030-1290 chip / chú thích (tối đa 3 dòng, 44px)
y 1340-1460 Phụ đề
```

```mermaid
flowchart TB
  subgraph B7["B7 failover"]
    P7["Primary (X) - nhà ông Lành"] ==>|"MŨI TÊN ĐỎ chuyển"| S7["Standby -> Primary mới - đình"]
  end
  subgraph B8["B8 heartbeat"]
    P8["Primary"] -->|"nhịp tim chạy"| S8["Standby (nghe)"]
    D8["đồng hồ timeout: kim -> VẠCH ĐỎ quá hạn"]
  end
  subgraph B9["B9 async"]
    C9["Thiết (client)"] -->|"ghi"| P9["Primary: báo đã ghi trước"]
    P9 -.->|"dòng mực chép sau"| S9["Standby"]
    P9 --- X9["Primary (X): dòng mực đứt, rơi xuống nước (VÒNG ĐỎ)"]
  end
  subgraph B10["B10 sync"]
    C10["Thiết"] --> P10["Primary"]
    P10 -->|"chép"| S10["Standby"]
    S10 ==>|"biên nhận (ấn ĐỎ) ngược về"| P10
    P10 -->|"rồi mới báo"| C10
    P10x["Primary (X)"] ==> S10b["Standby -> Primary mới (dòng còn nguyên)"]
  end
  subgraph B11["B11 giá"]
    C11["Thiết + đồng hồ +1 nấc"] --> P11["Primary"]
    P11 --> S11["Standby (X ĐỎ): mũi tên ghi đứng khựng"]
  end
  subgraph B12["B12 khác với làng"]
    W12["mắt nhắm / nước lụt gạch"] --- H12["nhịp tim phẳng"]
    H12 --> A12["khả năng 1: ô (X)"]
    H12 --> B12b["khả năng 2: dây mạng kéo dài (? ĐỎ)"]
  end
```

Quy tắc vẽ ô máy: dùng `ledgerBox` (hộp có gáy teal, nhãn mono ở dải đầu, vạch ghi). Các "dòng ghi" là vạch, không số. Mọi mũi tên chép **một chiều** từ Primary xuống Standby. Không vẽ nhiều hơn 6 khối mỗi khung; **không** vẽ witness server, quorum, STONITH, "primary cũ vẫn sống" (thuộc tập 12), không vẽ nhiều Standby.

| Beat | Thời gian | Visual | Chuyển động / camera | Text overlay (biến) | Vị trí | Âm thanh |
|---|---|---|---|---|---|---|
| **B7** (failover) | 31.24–36.04 | Tableau B6 **lật** sang mặt sau, mờ xuyên qua. Trên giấy dó: ô **`Primary`** (biểu tượng nhà ông Lành bên trái) ở trên, ô **`Standby`** (biểu tượng đình) ở dưới; `Primary` bị **gạch chéo**, **mũi tên đỏ** cong từ `Primary` sang `Standby`; nhãn `Standby` **đổi** thành `Primary mới`; sổ đình nhỏ cạnh nhãn. | **Mõ ở 31.06** (trong gap 30.94–31.24). Lật 2D: collapse 30.88–31.06, mở mặt sau 31.08–31.38 (mở chồng 0.14s đầu VO nhịp 7, không che chữ vì phụ đề là lớp riêng và plaque rơi ≈31.62). Plaque `fo_head` rơi ≈31.62, ấn đóng ≈31.92. ≈31.40–32.40 (lúc "Trong hệ thống,") ô `Primary` + `Standby` in; ≈32.5–33.6 (lúc "chuyển sang bản dự phòng khi bản chính hỏng") `Primary` gạch chéo (2 nét, 8 fps) ≈33.0, mũi tên đỏ vẽ ≈33.3; ≈34.4–35.0 (lúc "failover") nhãn `Standby` đổi thành `Primary mới` (reveal 0.3s); ≈35.2–36.0 (lúc "chuyển đổi dự phòng") dòng phụ plaque in. Giữ ≥0.2s tới 36.04. | Plaque `fo_head` ("FAILOVER" / "chuyển đổi dự phòng"); nhãn `primary_label`, `standby_label`, `newprimary_label`. Phụ đề `sub_b7a` 31.24–34.20, `sub_b7b` 34.28–36.12. **Điểm đỏ: mũi tên chuyển (từ ≈33.3).** | Plaque y 255–420; `Primary` x 330–610, y 470–650; `Standby` x 330–610, y 810–990; mũi tên đỏ cong x 610–680, y 560–900; biểu tượng nhà/đình x 220–310 | **Mõ (gỗ khô, 1 tiếng)**; giấy lật; ấn đóng; đàn tranh ngừng 0.3s rồi vào nốt nghiêm hơn ("giải thích thẳng"); hai nét gạch: tick nhẹ; mũi tên đỏ: "cộp" trầm. |
| **B8** (heartbeat) | 36.34–41.78 | Giữ `Primary` (hết gạch) và `Standby`. **Nhịp tim nhỏ chạy dọc đường giữa hai ô** (xung lặp đều). Bên phải: **đồng hồ `timeoutDial`**. Khi "quá hạn không thấy": nhịp tim **tắt** (đường phẳng), kim đồng hồ chạy tới **vạch đỏ**; sau cùng `Primary` gạch chéo mờ ("coi như hỏng"). | Wash đổi sơ đồ trong gap 36.04–36.34. ≈36.45 plaque `hb_head`; ≈36.5–38.4 (lúc "Để biết máy chính còn sống, các máy gửi tín hiệu đều đặn") nhịp tim chạy liên tục (3–4 xung trên đường, 8 fps) ≈37.4; ≈38.7–39.6 (lúc "heartbeat") nhãn `hb_label` "heartbeat" in; ≈40.35–41.0 (lúc "Quá hạn không thấy") **nhịp tim tắt** (xung ngừng, đường phẳng); đồng hồ `timeoutDial` in ≈40.4, kim quay 3 bước tới vạch đỏ ≈41.0, nhãn `timeout` in; ≈41.0–41.7 (lúc "coi như hỏng") `Primary` gạch chéo mờ. Giữ ≥0.2s tới 41.78. | Plaque `hb_head` ("HEARTBEAT", 1 dòng Alfa 64); nhãn `hb_label` ("heartbeat", mono), `timeout_label` ("timeout", mono) cạnh đồng hồ; nhãn `primary_label`, `standby_label`. Phụ đề `sub_b8a` 36.34–37.90, `sub_b8b` 37.98–40.20, `sub_b8c` 40.30–41.86. **Điểm đỏ: vạch quá hạn trên đồng hồ (từ ≈41.0).** | Plaque y 255–400; `Primary` x 330–610, y 470–650; `Standby` x 330–610, y 810–990; nhịp tim x≈470, y 650–810; `timeoutDial` cx≈770, y 540–720 (rộng 220); nhãn `timeout_label` y 760–820; nhãn `hb_label` cạnh đường nhịp x 490–640, y 700–750 | Tick nhịp tim (woodblock, đều); đồng hồ: tick đều; nhịp tắt: im 0.2s; vạch đỏ: "cộp" trầm; đàn tranh nốt chọn. |
| **B9** (async) | 42.08–50.40 | `Thiết` (client) ghi vào `Primary`; **`Primary` báo "đã ghi" ngay (✓)** trước khi **dòng mực chép chậm** trên mũi tên xuống `Standby`. Rồi `Primary` **gạch chéo** giữa lúc dòng mực đang đi: **dòng mực đứt đôi, nửa chưa tới rơi xuống vũng nước** (`flood` nhỏ bên phải); `Standby` thiếu dòng ấy. | Wash đổi sơ đồ trong gap 41.78–42.08. ≈42.20 plaque `async_head`. **9a (42.08–44.25):** ≈42.5–43.5 (lúc "Nếu máy chính báo "đã ghi" trước") `thietIcon` + mũi tên ghi + `penIcon` in, `checkMark` ✓ cạnh client ≈43.3 (**trước** khi dòng chép); ≈43.8–44.2 (lúc "chép sau") dòng mực bắt đầu đi trên mũi tên chép (chậm). **9b (44.35–47.25):** ≈44.4 chip `async_a` in; ≈45.0–46.2 (lúc "asynchronous replication") nhãn `asyncname` in; ≈46.5–47.2 (lúc "lúc failover") `Primary` gạch chéo, dòng mực **đứt**, nửa sau rơi (3 pha) xuống `flood` nhỏ (vũng x 650–880, y 740–980) ≈46.8, vòng sóng loang. **9c (47.35–49.15):** ≈47.6–48.6 (lúc "những dòng chưa kịp chép") vạch trong `Standby` **thiếu** so với `Primary` mờ (hiệu ≥3 vạch), vòng đỏ ôm chỗ thiếu ≈48.4; chip `async_b` in ≈48.5. **9d (49.25–50.40):** ≈49.3–50.3 (lúc "Chép càng trễ, mất càng nhiều") dòng mực chậm hơn, nhiều dòng rơi dần (hai dòng nữa ≈49.7, 50.1). Giữ ≥0.2s tới 50.40. **Dày** (8.32s, bốn đoạn): xem #7. | Plaque `async_head` ("ASYNCHRONOUS" / "REPLICATION", 2 dòng 64px, ngoại lệ vì 24 ký tự Alfa rộng >800px); chip `async_a` ("async: báo "xong" → chép sau"), `async_b` ("⚠ failover có thể mất dữ liệu" — dấu ⚠ vẽ bằng hình tam giác nếu font thiếu); nhãn `primary_label`, `standby_label`. Phụ đề `sub_b9a` 42.08–44.25, `sub_b9b` 44.33–47.25, `sub_b9c` 47.33–49.17, `sub_b9d` 49.25–50.48. **Điểm đỏ: vòng quanh dòng mực mất / chỗ thiếu (từ ≈46.8).** | Plaque y 255–400; `Primary` x 330–610, y 470–650; `Standby` x 330–610, y 810–990; client x 90–230, y 470–650; vũng nước x 650–880, y 740–980 (≥200px); chip y 1030–1130 (2 dòng) | Bút sột; tick ✓; dòng mực đi: tick chậm; gạch chéo: tick; mực rơi: "tõm" nhỏ + nước; vòng đỏ: "cộp" trầm; đàn tranh nốt hẫng. |
| **B10** (sync) | 50.70–58.38 | Giữ cây `Thiết` → `Primary` → `Standby`. Lần này **dòng mực chép sang `Standby` trước**, rồi **biên nhận đóng dấu đi ngược từ `Standby` về `Primary`**, **rồi mới** `✓` tới `Thiết`. Cuối nhịp `Primary` gạch chéo, `Standby` thành `Primary mới` mang **dòng mực còn nguyên**. | Wash trong gap 50.40–50.70. ≈50.80 plaque `sync_head`. **10a (50.70–53.45):** ≈51.2–52.3 (lúc "Nếu chờ ít nhất một máy chép xác nhận") dòng mực chép xuống `Standby` ≈51.5; `receipt` (ấn đỏ) đi ngược lên `Primary` ≈52.5 (2 bước); **10b (53.55–56.65):** ≈53.7 chip `sync_a` in; ≈54.0–55.0 (lúc "synchronous replication") nhãn `syncname` in; `✓` tới `Thiết` sau cùng ≈55.2 (**sau** biên nhận); **10c (56.75–58.38):** ≈56.8–57.5 (lúc "chuyển sang đúng máy ấy") `Primary` gạch chéo; `Standby` đổi nhãn `Primary mới` (reveal 0.3s) với **dòng mực còn nguyên**; chip `sync_b` (nghiêng) in ≈57.6. Giữ ≥0.2s tới 58.38. | Plaque `sync_head` ("SYNCHRONOUS" / "REPLICATION", 2 dòng); chip `sync_a` ("sync: chép xong + xác nhận → mới báo "xong""), `sync_b` ("failover sang đúng bản đã xác nhận", serif nghiêng). Phụ đề `sub_b10a` 50.70–53.45, `sub_b10b` 53.53–56.67, `sub_b10c` 56.75–58.46. **Điểm đỏ: ấn đỏ trên biên nhận đi ngược (từ ≈52.5).** | Plaque y 255–400; cây như B9; `receipt` ≈150×190px trên mũi tên x≈520, y 660–800; chip `sync_a` y 1030–1130 (2 dòng), `sync_b` y 1140–1230 | Dòng mực chép: tick; ấn đóng "thump" (woodblock); giấy; ✓: tick nhẹ; đàn tranh giải nốt; sáo kéo ngắn. |
| **B11** (giá) | 58.68–63.64 | Giữ `Thiết` → `Primary` → `Standby` như B10. **Đồng hồ cát cạnh `Thiết` chạy thêm một nấc** (đồng hồ cát `hourglass` sand 3 → 1 → 0). Sau đó `Standby` **gạch chéo** (đỏ) và **mũi tên ghi đứng khựng** (dừng giữa đường, ba chấm "…" nhấp). | Wash nhẹ trong gap 58.38–58.68. ≈58.80 plaque `cost_head`. **11a (58.68–61.50):** ≈59.1–60.4 (lúc "mỗi lần ghi chờ thêm ít nhất một vòng đi về") `hourglass` cạnh client in ≈59.2; cát rơi 3 nấc (≈59.6, 60.0, 60.4); chip `cost_a` in ≈59.8 (nét "vòng đi–về": mũi tên đi xuống rồi quay về vẽ cong, hình). **11b (61.60–63.64):** ≈61.7–62.8 (lúc "bản chép hỏng thì việc ghi có thể treo") `Standby` gạch chéo **đỏ** ≈62.1; mũi tên ghi đứng khựng (dừng, "…" nhấp 2 bước ≈62.6); chip `cost_b` in ≈62.3. Giữ ≥0.4s tới 63.64. | Plaque `cost_head` ("GIÁ"); chip `cost_a` ("chờ thêm ≥ 1 vòng đi–về"), `cost_b` ("bản chép hỏng → ghi có thể treo"). Phụ đề `sub_b11a` 58.68–61.50, `sub_b11b` 61.58–63.72. **Điểm đỏ: ✕ trên `Standby` (từ ≈62.1).** | Plaque y 255–400; cây như B10; `hourglass` cx≈180, y 700–820; chip `cost_a` y 1030–1100, `cost_b` y 1110–1230 | Cát rơi: tick; đàn tranh nốt nặng; ✕ đỏ: "cộp" trầm; mũi tên khựng: tiếng gỗ chặn. |
| **B12** (khác với làng) | 63.94–69.30 | Sơ đồ rút gọn: dải trên là **đường nhịp tim** nối hai ô nhỏ; **mắt nhắm / `eyeIcon` gạch chéo** cạnh mảng nước (máy không thấy nước lụt); nhịp tim **phẳng**; dưới là **hai khả năng** cạnh nhau: (trái) ô `Primary` **gạch chéo**, (phải) ô `Primary` còn nguyên với **sợi dây mạng kéo dài** (`wavyCable`) và một xung đang đi trên dây; giữa hai khả năng là **dấu "?" đỏ**. | Plaque `differs_head` thay ≈64.05. **12a (63.94–66.40):** ≈64.9–65.9 (lúc "máy không thấy nước lụt") `eyeIcon` + mảng nước nhỏ in, nét chéo gạch ≈65.6; **12b (66.50–67.80):** ≈66.6–67.4 (lúc "chỉ thấy heartbeat im lặng") nhịp tim phẳng (xung ngừng); **12c (67.80–69.30):** ≈67.9–69.0 (lúc "mà im lặng có khi chỉ là chậm") hai khả năng in lần lượt (≈68.1 trái, ≈68.6 phải, xung đi chậm trên dây ≈69.0), dấu "?" đỏ ≈68.8. Chip `differs_note` in ≈65.0. Giữ ≥0.2s tới 69.30. **Dày** (5.36s): xem #8. | Plaque `differs_head` ("KHÁC VỚI LÀNG", 1 dòng Alfa 64); chip `differs_note` ("máy chỉ thấy im lặng — không thấy vì sao", 2 dòng). Phụ đề `sub_b12a` 63.94–66.40, `sub_b12b` 66.48–69.38. **Điểm đỏ: dấu "?" (từ ≈68.8).** | Plaque y 255–400; dải nhịp tim y 470–620 (x 100–880); `eyeIcon` + nước x 100–380, y 650–800; hai khả năng x 100–480 / 500–880, y 830–1010; "?" x≈490, y 760–860; chip y 1030–1160 | Nhịp tim im; đàn tranh nốt chưa giải; xung chậm: tick thưa; "?" đỏ: "cộp" nhẹ. |

### Quay lại mặt trước, teaser và đuôi

| Beat | Thời gian | Visual | Chuyển động / camera | Text overlay (biến) | Vị trí | Âm thanh |
|---|---|---|---|---|---|---|
| **B13** (câu kết) | 69.60–73.52 | Mặt trước: **Tờ R13**. Nước rút dần; **sổ đình mở trên chiếu**; **con dấu đỏ** đóng góc trái-trên. | Lật ngược 2D: collapse 69.24–69.42, mở mặt trước 69.44–69.74. Khoá khung. Cartouche đỏ son in dòng 1 "Có bản dự phòng chưa đủ." ≈69.84; dòng 2–3 "Phải biết khi nào, và ai, được chuyển sang nó." hiện thêm trong cùng cartouche ≈70.9 (lúc "Phải biết khi nào"); nước rút 3 bước (≈70.2, 71.2, 72.2); ấn đóng ≈72.6 (scale 1.35→1) ở góc trái-trên. Giữ cartouche tới 73.50, fade ngay trước nhịp 14. | `closing_line` cartouche đỏ son 44px (3 dòng), làm **phụ đề thay thế** cho nhịp này | Cartouche y 1120–1330, x 100–900 (3 dòng; **cách phụ đề y 1340 ≥10px**); tranh y 450–1080; ấn x≈180, y≈330 | Đàn tranh giai điệu đầy; ấn đóng thump + giấy dính; sáo kéo dài; nước rút (foley). |
| **B14 teaser** | 73.82–77.34 | **Tờ F11.** **Nước rút**, **ông Lành lội về**, giũ sổ cũ, cầm bút; ở đình **có người đang ghi**; **Cam đứng giữa tiền cảnh, to, rõ**, ngoái nhìn cả hai bên, tay cầm biên nhận; cả hai cuốn sổ đều có **ấn đỏ**. | Trượt phải→trái 0.25s trong gap 73.52–73.82. ≈73.92 plaque `next_ep`; ≈74.1 nhà + đình + Cam in; ≈74.3–75.4 (lúc "nước rút, ông Lành về") ông Lành lội vào (2 bước, 8 fps), sổ giũ (giọt văng 3 pha); ≈75.5–76.5 (lúc "lại ghi tiếp vào sổ cũ") ông Lành giơ bút `penIcon`; người dân ở đình cũng ghi (bút chấm xuống 2 bước) ≈76.2; Cam ngoái đầu trái–phải (2 bước) ≈76.6. Khung cuối giữ ≥0.5s đến 77.34 (Cam rõ nhất ở khung cuối). Nhịp 3.52s: tối đa 3 chuyển động. | Plaque `next_ep` ("TẬP SAU" / "Hai cuốn sổ cùng làm chủ"); phụ đề `sub_b14` 73.82–77.42 | Plaque y 260–420; ông Lành cx≈190, chân y≈1240; **Cam cx≈500, s≈0.95, chân y≈1270, khăn y≈880–960**; bookBoard x 650–890, y 800–980; dân cx≈760; phụ đề y 1340–1460 | Nhạc hẫng: sáo kết ở nốt chưa giải; nước lội (foley); giấy sột soạt; bút lông; im dần. |
| **Khoảng lặng / wash** | 77.34–77.94 | Tranh B14 **rút về giấy trắng**. | 77.40–77.88 wash (8 fps): mảng màu rút dần, còn nét đen mờ rồi giấy trắng. Phụ đề `sub_b14` tắt 77.42. Nhạc nhỏ dần, nốt sáo tắt. | — | — | Im lặng gần như hoàn toàn 77.70–77.94. |
| **B15 outro + đuôi** | **77.94–80.26** (VO outro) → hình hết **82.50** (frame 1980) | Giấy trắng, **con ấn đỏ** giữa khung kèm **plaque miễn trừ** (2 dòng: `disclaimer_fiction`, `disclaimer_tts`) hiện **cùng lúc câu outro được đọc**; phụ đề cháy hiện nguyên văn câu outro ở vị trí phụ đề chuẩn. | Ấn đóng giữa khung (scale 1.35→1) 0–0.2s sau start outro; plaque reveal 0.35s từ **đúng start outro (77.94)**; giữ tĩnh tới hết đuôi (≥3s). Nhạc: một nốt đàn tranh ngân ≈ +0.36s sau start (thấp hơn VO ~10 dB), tắt dần, **im lặng ~0.7s cuối**. Phụ đề `sub_outro` in tại start outro (reveal 0.2s), giữ tới outro hết + 0.1s (80.36) rồi fade. Sau khi outro đọc xong còn 2.24s (≥0.8s yêu cầu). | `disclaimer_fiction` + `disclaimer_tts` (hai dòng trong một plaque nhỏ, 44px); `sub_outro` (= `outro_line`) | Ấn y≈760 (cao ≈110px); plaque y 950–1130, x 100–900; phụ đề y 1340–1460 (**không chạm plaque**: cách 210px) | Một nốt đàn tranh ngân, VO outro, sau đó im lặng hoàn toàn. |

## Phụ đề: nguyên văn từng mẩu

Nguyên văn lấy từ `text` trong `vo.json` (khớp script v2.1 từng ký tự), chỉ cắt ở dấu câu hoặc ranh giới câu. Mốc ≈ ước theo số âm tiết; chuẩn hoá bằng căn mốc từ audio trước khi khoá. Ghép các mẩu trong một nhịp ra đúng `text` của nhịp đó. **Mọi mẩu ≤ 66 ký tự, ≤ 2 dòng** ở 44px.

| Id | ≈ Bắt đầu–kết thúc (s) | Nội dung |
|---|---|---|
| `sub_b1a` | 0.00–1.35 | Có sẵn sổ dự phòng. |
| `sub_b1b` | 1.43–3.44 | Vậy mà bác Thiết vẫn bị đòi nợ lần nữa. |
| `sub_b2a` | 3.66–5.55 | Làng Đình Sinh, năm ấy có hai nghìn người. |
| `sub_b2b` | 5.63–7.98 | Sổ chính ở nhà ông Lành; bản đình chép theo. |
| `sub_b3` | 8.20–10.04 | Lụt về, ngập ngõ nhà ông Lành. |
| `sub_b4a` | 10.26–11.56 | Ngày đầu: chợ chờ. |
| `sub_b4b` | 11.64–13.30 | Ngày thứ hai: không ai ghi được. |
| `sub_b4c` | 13.38–15.94 | Ngày thứ ba: cụ Bá cho lấy bản đình làm sổ chính. |
| `sub_b5a` | 16.16–18.30 | Nhưng bản đình thiếu vài dòng chưa kịp chép — |
| `sub_b5b` | 18.38–20.32 | có dòng bác Thiết trả nợ hôm trước lũ. |
| `sub_b6a` | 20.54–23.30 | Luật mới: ba buổi không có tin sổ chính thì coi như hỏng; |
| `sub_b6b` | 23.38–24.97 | chỉ cụ Bá được quyết đổi. |
| `sub_b6c` | 25.05–26.77 | Từ nay, ghi dòng nào vào sổ chính, |
| `sub_b6d` | 26.85–28.57 | Cam chép ngay sang một bản khác, |
| `sub_b6e` | 28.65–31.02 | có biên nhận mới báo "đã ghi". Cái giá: ghi chậm hơn. |
| `sub_b7a` | 31.24–34.20 | Trong hệ thống, chuyển sang bản dự phòng khi bản chính hỏng |
| `sub_b7b` | 34.28–36.12 | gọi là failover — chuyển đổi dự phòng. |
| `sub_b8a` | 36.34–37.90 | Để biết máy chính còn sống, |
| `sub_b8b` | 37.98–40.20 | các máy gửi tín hiệu đều đặn — heartbeat. |
| `sub_b8c` | 40.30–41.86 | Quá hạn không thấy, coi như hỏng. |
| `sub_b9a` | 42.08–44.25 | Nếu máy chính báo "đã ghi" trước, chép sau — |
| `sub_b9b` | 44.33–47.25 | asynchronous replication — thì lúc failover, |
| `sub_b9c` | 47.33–49.17 | những dòng chưa kịp chép có thể mất. |
| `sub_b9d` | 49.25–50.48 | Chép càng trễ, mất càng nhiều. |
| `sub_b10a` | 50.70–53.45 | Nếu chờ ít nhất một máy chép xác nhận rồi mới báo — |
| `sub_b10b` | 53.53–56.67 | synchronous replication — thì khi chuyển sang đúng máy ấy, |
| `sub_b10c` | 56.75–58.46 | dòng đã báo không mất chỉ vì máy chính hỏng. |
| `sub_b11a` | 58.68–61.50 | Cái giá: mỗi lần ghi chờ thêm ít nhất một vòng đi về — |
| `sub_b11b` | 61.58–63.72 | và bản chép hỏng thì việc ghi có thể treo. |
| `sub_b12a` | 63.94–66.40 | Khác với làng ở chỗ: máy không thấy nước lụt, |
| `sub_b12b` | 66.48–69.38 | chỉ thấy heartbeat im lặng — mà im lặng có khi chỉ là chậm. |
| B13 | 69.60–73.50 | thay bằng cartouche đỏ son `closing_line` (cùng nguyên văn: "Có bản dự phòng chưa đủ. Phải biết khi nào, và ai, được chuyển sang nó.") |
| `sub_b14` | 73.82–77.42 | Nhưng rồi… nước rút, ông Lành về, lại ghi tiếp vào sổ cũ. |
| `sub_outro` (= `outro_line`) | 77.94–80.36 | Follow kênh và ấn thích để không bỏ lỡ video mới! |

Các mẩu tắt ≥0.08s trước khi mẩu sau in; cột "kết thúc" là mốc giữ lý tưởng, motion-producer thu về `start` mẩu sau − 0.08s khi có chồng. Phụ đề là lớp phủ riêng, không lật cùng tranh. Kiểm ghép: B1 = `b1a`+`b1b`; B2 = `b2a`+`b2b`; B4 = `b4a`…`b4c`; B5 = `b5a`+`b5b`; B6 = `b6a`…`b6e` (`b6e` giữ dấu " ngoặc kép như `text`); B7 = `b7a`+`b7b`; B8 = `b8a`…`b8c`; B9 = `b9a`…`b9d`; B10 = `b10a`…`b10c`; B11 = `b11a`+`b11b`; B12 = `b12a`+`b12b` — ghép đúng `text` trong `vo.json`. Mẩu ngắn hơn quy tắc max(1.8s, nói + 0.6s) (mốc ước): `sub_b4a` (1.3s), `sub_b4b` (1.7s), `sub_b6b` (1.6s), `sub_b6c`, `sub_b6d` (1.7s), `sub_b8a` (1.6s), `sub_b9d` (1.2s), `sub_b10c` (1.7s) — xem #9.

## Bảng biến chữ (tái dùng cho bản EN, tạm dừng)

Thuật ngữ giữ nguyên chính tả gốc trong mọi ngôn ngữ. Chuỗi có " — " tách thành tiêu đề + dòng phụ (tách ở " — " đầu tiên) trừ khi ghi khác. Mũi tên, ✕, ✓, "…", vạch, nhịp tim, đồng hồ vẽ bằng hình (trừ khi ghi "glyph").

| Khoá | Giá trị VI | Ghi chú |
|---|---|---|
| `hook_text` | Có sổ dự phòng — vẫn bị đòi nợ lần nữa | plaque B1, tách ở " — ": "CÓ SỔ DỰ PHÒNG" + "vẫn bị đòi nợ lần nữa"; script on-screen nhịp 1; `ASSUMPTION` |
| `book_owe` | Bác Thiết — còn nợ | chữ in trên trang sổ ở đình (B1), hai dòng ("Bác Thiết" / "— còn nợ"), serif 700 44px; script Visual nhịp 1; `ASSUMPTION` |
| `village_head` | Làng Đình Sinh · 2.000 người | cartouche B2, tách ở " · ": "LÀNG ĐÌNH SINH" + "2.000 người"; dấu chấm ngăn nghìn (EN: 2,000); script on-screen nhịp 2; `ASSUMPTION` |
| `chain` | Sổ chính → Bản đình | chip B2, mono 44; script on-screen nhịp 2 (mũi tên vẽ hình đứng giữa); `ASSUMPTION` |
| `flood_head` | Lụt — không vào được sổ chính | plaque B3, tách ở " — ": "LỤT" + "không vào được sổ chính"; script on-screen nhịp 3; `ASSUMPTION` |
| `day1` | Ngày 1: chờ | nhãn khung K1 (B4), serif 700 44px; script on-screen nhịp 4; `ASSUMPTION` |
| `day2` | Ngày 2: không ghi được | nhãn khung K2; script on-screen nhịp 4 |
| `day3` | Ngày 3: đổi sang bản đình | nhãn khung K3; script on-screen nhịp 4 |
| `gap_head` | Bản đình thiếu những dòng chưa kịp chép | plaque B5: "BẢN ĐÌNH THIẾU" + "những dòng chưa kịp chép" (tách thủ công sau chữ "thiếu"); script on-screen nhịp 5; `ASSUMPTION` |
| `slip_paid` | Bác Thiết — đã trả | chữ trên mảnh giấy ướt (B5), hai dòng, serif 700 44px; script Visual nhịp 5; `ASSUMPTION` |
| `rule_head` | Luật mới: quá 3 buổi → coi như hỏng | plaque B6, tách ở ": ": "LUẬT MỚI" + "quá 3 buổi → coi như hỏng" (mũi tên vẽ hình); script on-screen nhịp 6; `ASSUMPTION` |
| `rule_b` | cụ Bá quyết | chip B6, serif italic 44; script on-screen nhịp 6 |
| `rule_c1` | chép xong, có biên nhận | chip B6 (nửa trước của chuỗi gốc) |
| `rule_c2` | → mới báo "đã ghi" | chip B6 (nửa sau); `rule_c1` + `rule_c2` = chuỗi gốc "chép xong, có biên nhận → mới báo "đã ghi"" (script on-screen nhịp 6); mũi tên vẽ hình |
| `rule_cost` | Giá: ghi chậm hơn | chip B6, serif italic 44; script on-screen nhịp 6 |
| `fo_head` | FAILOVER · chuyển đổi dự phòng | plaque B7, tách ở " · ": "FAILOVER" (Alfa 64) + "chuyển đổi dự phòng"; script on-screen nhịp 7; `FACT [S1][S7]` |
| `primary_label` | Primary | nhãn ô B7–B12, mono 44; script Visual nhịp 7; `FACT [S1]` |
| `standby_label` | Standby | nhãn ô B7–B12, mono 44; script Visual nhịp 7; `FACT [S1]` |
| `newprimary_label` | Primary mới | nhãn thay `Standby` ở B7, B10; script Visual nhịp 7; `FACT [S1]` |
| `hb_head` | HEARTBEAT | plaque B8 (Alfa 64, 1 dòng); script on-screen nhịp 8; `FACT [S5][S1]` |
| `hb_label` | heartbeat | nhãn trên đường nhịp tim, mono 44 |
| `timeout_label` | timeout | nhãn dưới đồng hồ, mono 44; script on-screen nhịp 8 |
| `async_head` | ASYNCHRONOUS REPLICATION | plaque B9, 2 dòng 64px ("ASYNCHRONOUS" / "REPLICATION"); script nhịp 9; `FACT [S2][S3][S4]` |
| `asyncname` | asynchronous replication | nhãn nhỏ cạnh mũi tên chép, mono 44 (bỏ nếu plaque đã đủ rõ) |
| `async_a` | async: báo "xong" → chép sau | chip B9, mono 44 + serif 44 (2 dòng); script on-screen nhịp 9; `FACT [S2][S4]` |
| `async_b` | ⚠ failover có thể mất dữ liệu | chip B9, serif 44; **kiểm font có U+26A0**; nếu không, vẽ tam giác bằng hình; script on-screen nhịp 9; `FACT [S2]` |
| `sync_head` | SYNCHRONOUS REPLICATION | plaque B10, 2 dòng 64px; script nhịp 10; `FACT [S2][S4][S6]` |
| `syncname` | synchronous replication | nhãn nhỏ, mono 44 (bỏ nếu plaque đã đủ rõ) |
| `sync_a` | sync: chép xong + xác nhận → mới báo "xong" | chip B10, mono + serif 44 (2 dòng); script on-screen nhịp 10; `FACT [S2][S4]` |
| `sync_b` | failover sang đúng bản đã xác nhận | chip B10, serif italic 44; script on-screen nhịp 10 (giới hạn có chủ ý của fact-check) |
| `cost_head` | Giá | plaque B11 ("GIÁ"); script on-screen nhịp 11; `FACT [S2]` |
| `cost_a` | chờ thêm ≥ 1 vòng đi–về | chip B11; script on-screen nhịp 11; **kiểm font có U+2265**, nếu không vẽ hình; `FACT [S2]` |
| `cost_b` | bản chép hỏng → ghi có thể treo | chip B11 (mũi tên vẽ hình); script on-screen nhịp 11; `FACT [S2]` |
| `differs_head` | KHÁC VỚI LÀNG | plaque B12, tách ở ":" của `differs_label`; Alfa 64; script on-screen nhịp 12 |
| `differs_label` | Khác với làng: máy chỉ thấy im lặng — không thấy vì sao | chuỗi gốc của script on-screen nhịp 12; tách ở ": " đầu → `differs_head` + `differs_note` |
| `differs_note` | máy chỉ thấy im lặng — không thấy vì sao | chip B12 (2 dòng); `FACT [S1][S5]` |
| `closing_line` | Có bản dự phòng chưa đủ. Phải biết khi nào, và ai, được chuyển sang nó. | cartouche đỏ son 3 dòng (ngắt: "Có bản dự phòng chưa đủ." / "Phải biết khi nào, và ai," / "được chuyển sang nó."); nhãn `OPINION` trong script (câu kết series, đúng về kỹ thuật) |
| `next_ep` | Tập sau: Hai cuốn sổ cùng làm chủ | plaque B14, tách ở ": ": "TẬP SAU" + "Hai cuốn sổ cùng làm chủ"; script on-screen nhịp 14; `ASSUMPTION` (outline tập 12) |
| `outro_line` = `sub_outro` | Follow kênh và ấn thích để không bỏ lỡ video mới! | phụ đề cháy nguyên văn; lấy từ `series/dinh-sinh/outro.vi.txt`, **không sửa** |
| `disclaimer_fiction` | Làng Đình Sinh là làng hư cấu. | theo `publish-notes.md` |
| `disclaimer_tts` | Giọng đọc được tạo bằng TTS. | |
| `sub_*` | xem bảng phụ đề | đồng bộ với `vo.json` (`text`) |

## Nhân vật và prop dùng

**Nhân vật (`cast.js`):** `bacThiet` (B1; `thietShrug`), `ongLanh` `noLedger` (B2, B14; `ongLanhWade`), `cam` / `drawCourier('cam')` (B5 `camWet`, B6 chạy, B14 đứng), `cuBa` (B4 K3, B6; `cuBaPoint`), `baHai` (B4 K1), `danNonLa` (B3 trên đò, B4, B6 hàng người, B14). Không gắn tên chữ lên hình. Đã đối chiếu `series/dinh-sinh/cast.md`; bác Thiết (khăn đỏ) và Cam (khăn đỏ) **không cùng khung**; bà Hai (yếm đỏ) và Cam **không cùng khung**; đội Quýt/Dừa/Mít/Na không xuất hiện.

**Prop có sẵn:** xem "Tái sử dụng" (từ `props10.js`: `receipt`, `bookBoard`, `hourglass`, `penIcon`, `eyeIcon`, `pageHeap`, `queueRow`, `flood`, `miniHouse`, `ledgerBox`, `arrow10`, `redArrow`, `pageLeaf10`, `sun10`, `farRoofs10`, `signBoard10`).

**Prop MỚI cần vẽ:** `dongDo`, `ngoNgap`, `nhaNgap`, `thietShrug`, `camWet`, `wetSlip`, `lens`, `tripleSun`, `seal`, `cuBaPoint`, `ongLanhWade`, `thietIcon`, `heartbeatLine`, `timeoutDial`, `wavyCable`, `inkLine`/`inkDrop`, `matWeave`, `panelFrame`, `crossBox`; tờ tranh S, R2, L, P3, N, R6, D11, R13, F11.

## Ghi chú cho motion-producer

- Mọi `start` lấy từ `vo.json` (đã dùng ở bảng "Lưới thời gian"); frame = round(giây × 24). Đặt VO ở frame 0, không đổi tốc độ. Nhịp 14 hết 77.34s (frame 1856); outro 77.94–80.26s; hình hết 82.50s = **frame 1980**.
- **Đuôi bắt buộc:** ấn đỏ + `disclaimer_fiction` + `disclaimer_tts` **hiện đúng lúc** outro bắt đầu (77.94s), plaque giữ ≥3s, kết thúc hình ≥0.8s sau khi outro đọc xong (2.24s). Phụ đề outro ở vị trí chuẩn (y 1340–1460), plaque ở y 950–1130: **không chồng nhau, không dưới y=1470**. Kiểm trên khung UI TikTok/Reels/Shorts.
- Wash nhịp 14 → giấy trắng nằm trong khoảng lặng 77.34–77.94; không bắt đầu trước khi VO nhịp 14 kết thúc (77.34).
- **Mõ một lần duy nhất** (31.06). Không dùng mõ cho tick, "cộp", biển hạ, ấn đóng.
- **⚠ Mặt sau chỉ được vẽ đúng những gì script nói:**
  - B7: một `Primary`, một `Standby`; `Primary` hỏng → chuyển sang `Standby` (thành `Primary mới`). Không số, không thêm khái niệm.
  - B8: heartbeat chạy giữa **hai ô**; "quá hạn không thấy → coi như hỏng". Đồng hồ không số, không đơn vị thời gian ("giây" cấm); không vẽ "witness", không vẽ nhiều máy hơn hai.
  - B9: **báo "đã ghi" TRƯỚC khi chép** (✓ xuất hiện trước khi dòng mực tới `Standby`); failover làm **mất những dòng chưa kịp chép** ("có thể mất": dùng chip chữ "có thể", và vẽ **một** trường hợp mất, không vẽ "luôn mất"); "chép càng trễ, mất càng nhiều" = nhiều dòng rơi hơn khi dòng mực chậm hơn. Không vẽ `Primary` sống lại.
  - B10: **biên nhận đi ngược từ `Standby` về `Primary` rồi mới ✓ tới người dùng**; khi failover, `Standby` đã xác nhận thành `Primary mới`, **dòng mực còn nguyên**. Chip `sync_b` nhắc đúng bản đã xác nhận. Không vẽ nhiều standby, không vẽ cả hai cùng hỏng.
  - B11: hai cái giá: **chờ thêm ≥ 1 vòng đi–về** (đồng hồ cát thêm một nấc) và **bản chép hỏng → việc ghi có thể treo** (mũi tên đứng khựng). Không vẽ "đồng bộ luôn treo".
  - B12: máy **không thấy nước lụt** (mắt nhắm / gạch), chỉ thấy nhịp tim im lặng; **hai khả năng**: ô hỏng hoặc dây mạng chậm — "có khi chỉ là chậm". Không vẽ cách giải quyết (witness, quorum, STONITH) — thuộc tập sau.
  - Không thêm số liệu (phần trăm, giây, số lượng máy) ngoài các chuỗi trong bảng biến.
- **⚠ Đồng bộ ấn đỏ (seal) theo script:** ấn trên sổ nhà ông Lành (B2) → chuyển sang bản đình (B4 K3, B6, B13) → **cả hai** sổ có ấn ở teaser B14 (người xem thấy hai cuốn đều "tự coi mình là chính"). Chỉ là dấu hình để dẫn dắt; không thêm thông tin mới, không có chữ.
- **Ông Lành (`cast.js`):** `k.opt = { noLedger: true, robe: 'R', sleeve: 'K' }`. Sổ lớn ở B2 trên bệ phía trên đầu ≥150px, nền giấy trắng; ở B14 cầm trước ngực nhưng nền sau là giấy trắng, áo đỏ, **không** áo teal dính bìa teal.
- **Cam / bác Thiết / bà Hai (mảng đỏ):** không cùng khung. B1 chỉ Thiết; B4 K1 chỉ bà Hai; B5, B6, B14 Cam. **Khung teaser B14: Cam phải nổi bật** — tiền cảnh, giấy trắng phía sau, không bị che bởi mái, nước, sổ, người khác; chạy kiểm tra trên khung nhỏ (1 chiều rộng 360px) xem còn nhận ra Cam không.
- **Vàng:** kiểm diện tích vàng từng cảnh <12% (mục tiêu <8%). Nơi dễ vượt: dải đất B2, B6, B13, B14 (giữ y 1180–1290 hẹp); không vàng trên nước, đò, mái, sổ, chiếu.
- **Cảnh nước:** dùng `flood` có sẵn (đã có dải giấy trắng khắc xuyên, không khối teal đặc). Mái nhà ngập (`nhaNgap`) **không teal**. Đò **giấy trắng**.
- **Biển/ tờ luật B6:** không chữ (chữ luật nằm ở plaque và chip).
- **Hiệu ứng "xuyên giấy":** hình mờ xuyên qua chỉ lấy **hình** của tableau B6 (ba mái + sổ), không gồm chữ (biển, chip, plaque). Mờ hẳn trước 36.0s.
- Kiểm thử trên điện thoại: xem preview trong khung UI TikTok/Reels/Shorts (phụ đề không bị che, phải/dưới trống).
- Không thêm lời đọc, thuật ngữ, con số hay nhãn kỹ thuật ngoài bảng biến. Phát hiện ý kỹ thuật cần đổi → ghi vào "Vấn đề cần quyết" và báo quay lại fact-check.

## Điểm chưa chắc / cần user hoặc lead xem

1. **Mốc con (≈) là ước theo số âm tiết.** Cần căn mốc từ audio (silencedetect + onset), nhất là B6 (năm đoạn), B9 (bốn đoạn), B10 (ba đoạn), B8 (heartbeat nằm ở ≈38.7–40.0).
2. **Mốc cố định đã chắc:** mọi mốc đầu/cuối nhịp 1–14 và outro đến từ `vo.json` mới. Đuôi 2.24s do tôi chọn (≥0.8s theo yêu cầu).
3. **Phát âm / nhận dạng.** ASR nghe `failover` → "fileover" (nhịp 7), `heartbeat` → "hạt bịt" (nhịp 8), `lụt về` → "thụt vy", `ngõ` → "ngó". Chưa đối chiếu `pronunciation.tsv`. QA nghe lại toàn bộ VO, nhất là `failover`, `heartbeat`, `asynchronous replication`, `synchronous replication`, "Follow" (outro).
4. **Áo ông Lành.** Tôi dùng `robe:'R'` (đỏ, theo `cast.md` cập nhật tập 9: "các tập sau nên dùng cùng cách") để tách khỏi sổ bìa teal và nước teal. Storyboard ds10 ghi ông Lành "áo `ROBE` teal/chàm" — **cần kiểm bản dựng ds10 thực tế** (video/ ds10); nếu ds10 đã render áo teal và muốn khớp, đổi lại teal và giữ sổ cách thân ≥150px (B14 sẽ khó hơn vì ông giũ sổ trước ngực).
5. **B6 dày:** 10.4s, năm đoạn, hai nhân vật + hàng người + ba mặt trời. Nếu rối: bỏ `tripleSun` (chip plaque đã nói "quá 3 buổi"), hoặc bỏ cụ Bá giơ tay (VO + chip đủ).
6. **B4 dày:** 5.6s, ba khung. Nếu rối: bỏ `hourglass` ở K1, hoặc bỏ ✕ ở K2. Khung cuối phải giữ cả ba khung cùng lúc ≥0.4s.
7. **B9 dày:** 8.32s, bốn đoạn. Nếu rối: bỏ `asyncname` (plaque đã có tên), chỉ giữ hai dòng rơi.
8. **B12 dày:** 5.36s, đủ cảnh "mắt + nhịp tim phẳng + hai khả năng". Nếu rối: bỏ `eyeIcon` + nước, giữ nhịp tim + hai khả năng + chip.
9. **Phụ đề ngắn hơn quy tắc max(1.8s, nói + 0.6s):** `sub_b4a`, `sub_b4b`, `sub_b6b`, `sub_b6c`, `sub_b6d`, `sub_b8a`, `sub_b9d`, `sub_b10c` (1.2–1.7s ước). Mẩu sau thay ngay; QA xác nhận đọc kịp. Có thể ghép `b4a`+`b4b` (50 ký tự, 2 dòng) nếu QA báo chớp.
10. **Cam ở teaser B14** là yêu cầu của user; script Visual nhịp 14 chỉ ghi ông Lành và "có người đang ghi" ở đình. Tôi thêm Cam đứng giữa (ngoái nhìn, cầm biên nhận), không thêm lời, không thêm nghĩa mới. Xin xác nhận Cam không hiểu thành "Cam đang ghi" (người ghi ở đình là `danNonLa`).
11. **Client ở mặt sau = bác Thiết** (`thietIcon`), vì cả tập xoay quanh bác Thiết bị đòi nợ; ds10 dùng bà Hai. Script không nói rõ client là ai. Nếu muốn tránh gắn nhân vật, dùng icon người trung tính (không khăn).
12. **Glyph `≥`, `⚠`, `→`:** kiểm font Noto Serif/Mono (OFL) có U+2265, U+26A0, U+2192; nếu thiếu, vẽ bằng hình.
13. **Bảng màu / chuyên gia:** cast chưa được user xem lại; 24 fps chưa xác nhận trên từng nền tảng; safe zone chưa xác minh; chưa có chuyên gia kiểm tra bảng màu (bible §8). Hai yêu cầu từ phản hồi user (vàng lan, tách màu; Cam rõ ở teaser; nước/đò vẽ thật) đã áp dụng.
14. **Tôi chưa mở** `main.js` / `story.js` / `common.js` / `props.js`–`props9.js` / `cast.js` và `video/` của ds05–09, nên chưa xác nhận API plaque / wash / camera / lật 2D / hàm ngoài `props10.js`; kế thừa theo ds10.

## Vấn đề cần quyết (để quay lại script/fact-check/TTS hoặc người quyết)

Không sửa script/VO/fact-check. Chỉ ghi nhận:

1. **Không có vấn đề kỹ thuật cần quay lại fact-check.** Mọi khẳng định mặt sau bám nhịp 7–12 của script v2.1 và các chuỗi on-screen đã có nguồn.
2. **Màu áo ông Lành (đỏ hay teal)** — xem "Điểm chưa chắc" #4.
3. **Cam ở teaser** — xem #10; **client = bác Thiết** — xem #11.
4. **Kiểu nước:** dùng `flood` (teal khắc xuyên). Storyboard ds10 từng ghi "nước chàm nhạt, không teal đậm" cho teaser cũ; `flood` hiện tại đã đủ nhẹ, nhưng cần user xem mẫu khung B3 (Tờ L) trước khi dựng đại trà.
5. **Cột thời điểm của script (kết ở 90s)** lệch so với VO thật (nhịp 14 hết 77.34s). Đã bỏ; không phải lỗi nội dung.
6. **Thời lượng:** phần kể 77.34s, trong khoảng 70–90s của bible §6; tổng hình 82.50s (frame 1980), trong 30–90s (`docs/04`).

## Metadata đăng bài (nháp)

> `publisher-prep` hoàn thiện thành `publish.md`. Không clickbait; chỉ hứa điều video có (failover, heartbeat, asynchronous replication, synchronous replication, cái giá: chờ thêm một vòng đi về và việc ghi có thể treo; máy chỉ thấy im lặng, không thấy vì sao). Chỉ bản VI (EN tạm dừng). Không nêu công ty / sản phẩm cụ thể. **Không nêu con số thời gian.** Hashtag viết không dấu (theo ds05–ds10).

- **Tiêu đề (≈82 ký tự):** Có sổ dự phòng mà bác Thiết vẫn bị đòi nợ — failover (Chuyện làng Đình Sinh #11)
  - Ngắn hơn nếu cần: `Sổ dự phòng vẫn mất một dòng nợ — failover`
- **Mô tả:**
  ```
  Làng Đình Sinh có hai nghìn người. Sổ chính ở nhà ông Lành, bản đình chép theo. Lụt về, ngập ngõ nhà ông Lành. Ngày đầu chợ chờ, ngày thứ hai không ai ghi được, ngày thứ ba cụ Bá cho lấy bản đình làm sổ chính. Nhưng bản đình thiếu vài dòng chưa kịp chép, trong đó có dòng bác Thiết trả nợ hôm trước lũ. Làng đặt luật mới: ba buổi không có tin sổ chính thì coi như hỏng, chỉ cụ Bá được quyết đổi; từ nay ghi dòng nào vào sổ chính, Cam chép ngay sang một bản khác, có biên nhận mới báo "đã ghi". Cái giá: ghi chậm hơn.
  Trong hệ thống, chuyển sang bản dự phòng khi bản chính hỏng gọi là failover (chuyển đổi dự phòng). Để biết máy chính còn sống, các máy gửi tín hiệu đều đặn (heartbeat); quá hạn không thấy thì coi như hỏng. Nếu máy chính báo "đã ghi" trước, chép sau (asynchronous replication) thì lúc failover những dòng chưa kịp chép có thể mất; chép càng trễ, mất càng nhiều. Nếu chờ ít nhất một máy chép xác nhận rồi mới báo (synchronous replication), thì khi chuyển sang đúng máy ấy, dòng đã báo không mất chỉ vì máy chính hỏng. Cái giá: mỗi lần ghi chờ thêm ít nhất một vòng đi về, và bản chép hỏng thì việc ghi có thể treo. Khác với làng ở chỗ: máy không thấy nước lụt, chỉ thấy heartbeat im lặng, mà im lặng có khi chỉ là chậm.
  Có bản dự phòng chưa đủ. Phải biết khi nào, và ai, được chuyển sang nó.
  Chuyện làng Đình Sinh, tập 11/30.

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
  ```
- **Hashtag:** #chuyenlangdinhsinh #failover #replication #systemdesign #kysuphanmem #hocit
- **Ghi chú nền tảng:** Facebook Reels bật khai báo AI; TikTok bật nhãn AI cho tới khi xác minh; YouTube Shorts không bắt buộc theo tiêu chí hiện tại, trả lời trung thực nếu Studio hỏi về giọng tổng hợp. Con người đăng, agent không tự đăng. Phụ đề/SRT phải có câu outro. Câu chốt kênh đã có trong lời đọc, không lặp lại trong caption.
- **Nguồn (để mô tả/bình luận ghim nếu cần):** S1–S7 (chi tiết ở `research/sources.md`; fact-check v1 đối chiếu nguyên văn, re-check v2 passed). Mô tả không nêu tên nhà cung cấp hay sản phẩm; tên tài liệu chỉ xuất hiện ở dòng "Nguồn" trong `publish.md`, và có thể bỏ nếu kênh không muốn nêu.
- **Ảnh bìa / thumbnail:** khung 0.1s là nét đen (theo thiết kế); chọn bìa thủ công ở khoảng **2.0s** (plaque "CÓ SỔ DỰ PHÒNG / vẫn bị đòi nợ lần nữa", bác Thiết giơ hai tay trắng, sổ "Bác Thiết — còn nợ" khoanh đỏ).
- **Minh hoạ/hư cấu (không phải số liệu thật):** "hai nghìn người", ba ngày, ba buổi, bác Thiết, ông Lành, cụ Bá, Cam, lụt (ASSUMPTION). Câu kết "Có bản dự phòng chưa đủ. Phải biết khi nào, và ai, được chuyển sang nó." là `OPINION` (câu kết series). Trong máy, timeout thường tính bằng giây, không phải "ba buổi" (fact-check #4; đã nêu ở script ghi chú).

## Lịch sử sửa
- **v1 (2026-10-28)** — bản đầu theo `script.vi.md` v2.1 và `vo.json` mới (15 nhịp, có `outro`, total 80.26s): outro 77.94–80.26; hình hết 82.50s = frame 1980; mõ 31.06 (frame 745); lật về mặt trước ở gap 69.30–69.60; nhịp 6 theo fact-check (dân đợi trước đình, Cam chạy giữa đình và nhà cụ Bá); Cam rõ ở teaser; cảnh lụt/đò thiết kế riêng.
