# Storyboard — 2026-010-ds10-hai-cuon-so-hai-con-so

- **Cập nhật v2 (2026-10-27):** theo `vo.json` MỚI (15 nhịp, có `outro`, `total` 78.98s; script v2.1 đổi nhịp 7 thành "Trong hệ thống"). Tất cả mốc dưới đây là số thật từ `vo.json`; đã bỏ mọi mốc "tạm" và các vấn đề cũ #1 (thiếu outro) và #2 (câu dẫn). Nhịp 1–6 giữ nguyên mốc; nhịp 7 dài 4.64s (trước 5.12s) nên nhịp 8–15 dịch sớm 0.48s. **Chữ trên biển gỗ đã bỏ** (dùng ký hiệu không chữ, xem B6).
- **Cập nhật v2.2 (2026-10-27) — dân số 1.000 người:** theo script **v2.2** (nhịp 2 "…năm ấy có một nghìn người", nhịp 4 "Lúc một nghìn người: …"; on-screen `village_head` "Làng Đình Sinh · 1.000 người", `head_busy` "1.000 người — bản đình chậm nửa ngày") và `vo.json` render lại: nhịp 2 dài 5.44s (trước 5.76s) nên **mọi nhịp từ 3 trở đi sớm đúng 0.32s** (cùng độ dài; mốc con đo lại bằng `tools/align.py`/`words.json`: dịch đúng −0.32s; nhịp 2 và câu đầu nhịp 4 đo lại bằng silencedetect). Outro 76.34–78.66 = `total` 78.66s; đuôi 2.24s → hình hết 80.92s = **frame 1942**. Mọi mốc trong file này là số v2.2 (hai mục lịch sử "v2" ở đầu và cuối file giữ nguyên số cũ). Không đổi câu chữ nào khác.
- **Tập:** ds10 "Hai cuốn sổ, hai con số" (tập 10/30) · `script.vi.md` **v2.1** · fact-check `passed`. (Nhịp 7 đổi "Trong phần mềm" → "Trong hệ thống" sau lần kiểm v2; chỉ đổi câu dẫn.) Chỉ bản **vi** (bản EN tạm dừng), nhưng mọi chữ vẫn là biến để sau này localize.
- **Công cụ chính:** `lemo-opuscar`, style `dong-ho` (`brand/styles/dong-ho/`, bản gốc `~/lemo-my-styles/dong-ho/`), 1080×1920, **24 fps**. Lý do: giữ một style cho cả mùa (`docs/06-tooling.md`); series flagship; dùng lại engine, bộ nhân vật và props đã dựng ở ds01–09 (nhất là `video/props9.js` của ds09: ba mái nhà, ba cuốn sổ, sơ đồ mực chàm). Cấu trúc như ds09: mặt trước (chuyện làng) → **lật 2D sang mặt sau** (Engineering, mực chàm, một điểm đỏ) → lật về mặt trước (câu kết) → teaser → đuôi.
- **Thời lượng — dựng từ `vo.json` THẬT** (`assets/audio/vo.vi/vo.json`, voice Thanh Bình, gap 0.3s): **14 nhịp + nhịp `outro` (nhịp 15 trong file).** Nhịp 14 hết **75.74s**; gap 0.6s; outro bắt đầu **76.34s**, dài 2.32s, hết **78.66s = `total`**. Đuôi thêm **2.24s** → hình hết **80.92s = frame 1942** (trong khoảng 30–90s). Đã đối chiếu `start + duration + 0.3 = start nhịp sau` cho nhịp 1–13 (ví dụ 24.94+8.24+0.3 = 33.80; 33.80+4.64+0.3 = 38.74; 69.76+3.52+0.3 = 73.58) và `75.74 + 0.6 = 76.34` cho outro. Nhịp 1–14 khớp từng ký tự `text` với script v2.1. Cột thời điểm của script (~87–90s) bị bỏ vì lệch so với VO thật.
- **Nhạc / SFX:** đàn tranh (mẫu thật, CC0), sáo (flute thay thế, không phải sáo trúc thật), woodblock, chiêng nhỏ, foley giấy/gỗ/bút lông/bước chân/đám đông/ấn đóng. **Mõ chỉ dùng một lần, lúc lật sang mặt sau, trong gap nhịp 6→7: 33.62s (gap 33.50–33.80)** (bible §8). Mọi tick/cộp/đóng dấu/biển hạ dùng woodblock hoặc foley, không dùng mõ. Không dùng nhạc có bản quyền; ghi license từng mẫu vào `assets/LICENSES.md` của tập (khuôn lấy từ ds05–09). Mix: nhạc thấp hơn VO ~8 dB, ambience ~4 dB, −14 LUFS, true peak ≤ −1 dBTP, `mux.sh` grain 0.
- **Giọng đọc:** TTS VieNeu-TTS v3 Turbo, Thanh Bình. Đặt VO tại 0.00s; **không** cắt hay giãn. Script ghi "(tiếng mõ)" ở nhịp 7 nhưng VO **không** đọc → mõ là SFX thêm ở gap. VO có các từ tiếng Anh `replication lag`, `leader–follower`, `eventual consistency`, `read-your-writes` và "Follow" (outro): QA nghe lại (xem "Điểm chưa chắc" #3). Các thuật ngữ này chưa được tôi đối chiếu với `pronunciation.tsv`.
- **Nhãn bắt buộc:** `disclaimer_fiction` + `disclaimer_tts` hiện ở đuôi **cùng lúc** câu outro bắt đầu. Chân mô tả đầy đủ theo `series/dinh-sinh/publish-notes.md`.
- **Câu outro cố định (bible §5):** "Follow kênh và ấn thích để không bỏ lỡ video mới!" Phụ đề cháy hiện **nguyên văn** (biến `outro_line` = `sub_outro`, nguồn `series/dinh-sinh/outro.vi.txt`). Không sửa chữ, không bỏ. Outro nằm **sau teaser** (nhịp 14).
- **Mốc con (≈)** trong mỗi nhịp ước theo số ký tự (`vo.json` chỉ có mốc theo nhịp). Mốc đầu/cuối nhịp là **chính xác**. Trước khi khoá dựng: căn mốc con từ audio (silencedetect + onset, như ds05–09).
- **Yêu cầu của user áp dụng ở đây (giữ từ ds09):** không để vàng/đỏ lan tràn; nhân vật / đồ vật / nền tách màu rõ. Mặt sau (Engineering): **không có con số** (không "< 1 giây", không đơn vị thời gian), **không tên sản phẩm**; on-screen `leader (= primary)`, `follower (= replica)`. Nhịp 12 "Khác với làng" có. "Con số" của tập (hai cuốn sổ, hai con số) vẽ bằng **vạch đếm** (hình), không bằng chữ số.
- **Bài học từ `qa.md` của ds09, áp dụng sẵn:** (1) chữ mặt trước **không** xuyên qua mặt sau (chỉ hình tableau mờ ở đầu B7, tắt hẳn trước B8); (2) mọi phụ đề ≤ 2 dòng (đã chia mẩu); (3) teaser to và nhận ra được (mái nhà ≥ 220px rộng, nhân vật/vật ≥ 150px); (4) chỗ lệch giữa hai bản phải **thấy rõ** (hiệu ≥ 3 vạch, khung đỏ to); (5) nét đứt "failover" của ds09 B11 **không** dùng ở ds10 (ngoài phạm vi, tập 11).

## Tái sử dụng và dựng mới

Tôi đã mở và đối chiếu: `episodes/2026-009-ds09-mot-cuon-so/video/props9.js` (toàn bộ hàm, kể cả chữ ký), `series/dinh-sinh/cast.md`, `storyboard.md` của ds09. **Chưa** mở `cast.js`, `props.js`, `props8.js`, `main.js`, `story.js`, `common.js` và `video/` của ds05–08, nên tên hàm lấy từ ds09/`cast.md` (nơi đã trích) và phần còn lại là "theo ds09 storyboard"; motion-producer đối chiếu khi dựng.

**Tái dùng (đã thấy tên hàm trong `props9.js`):**
- `roofHouse` (nhà ông Lành, nhà cụ Bá `{tree:true}`), `roofDinh` (đình), `bookAlcove`, `pageLeaf`, `moon`, `sunMark`, `headDot`, `miniRoof`, `nhaThuBa`, `anThu`, `farRoofs`, `signBoard`, `thinBook`, `chongInk`/`ongLanhLie` (không cần), `ground9` (dải đất vàng hẹp).
- Mặt sau: `bookInk`, `dbBox` (state `normal|lit|ghost`, `n` vạch), `ledgerLines` (tối đa 7 vạch), `coinStack` (không cần), `plusMark` (không cần), `dashedBracket` (khung/ngoặc đỏ), `dashedInk` (mũi tên "tắt"), `redLine`.
- Từ ds08/ds09 (theo storyboard ds09; chưa mở): `thickBook`, `serverBox`, `clientBox`, `slimArrow`, `lampInk` (đèn dầu, B3), `camIcon`, `thoughtBubble`, `qMark`, `checkMark`, `crossMark`, `dottedRing`, `letterPile`, `stackAt`, `tally`, `waterPatch` (nước ngập, B14), `reveal`.
- Nhân vật (`cast.js`, theo `cast.md`): `baHai` (B1, B5, B6), `ongLanh` với `k.opt = { noLedger: true }` (đã thêm ở ds09, `cast.md` ghi rõ; B5, B6), `cam` / `drawCourier('cam', …, 'sit'|'hold'|'run')` (B2, B3, B4; `camIcon` B7), `danNonLa` (B5, B6). Cartouche phụ đề, plaque `X — Y`, cartouche đỏ son, con ấn, plaque miễn trừ, wash, lật 2D mặt trước ↔ mặt sau: lấy từ ds06–09.

**Dựng MỚI cho ds10 (prop / pose chưa có):**
1. `receipt` — **biên nhận đóng dấu** (tờ giấy trắng chữ nhật, vài nét ngang **không chữ**, ấn đỏ vuông ≤ 70×70px). Tập 6 có biên nhận (script ghi "hình ảnh tiến hoá"); **chưa kiểm** tên hàm ở ds06. Nếu có: dùng lại, thu/phóng; nếu không: dựng mới.
2. `bookBoard` — **sổ mở dựng trên giá gỗ chàm** đặt ở đình (B1): hai trang, gáy đỏ ở **phía xa bà Hai** (lật gương nếu cần), một dòng trống để motion-producer in chữ `book_owe`. Nền trang giấy trắng, **không tô vàng**.
3. `baHaiIcon` — biểu tượng bà Hai nét chàm (khăn mỏ quạ + ngón tay giơ), dùng ở B5d (cạnh ba sổ), B10 (khách) và B8–B9 (khách). **Ds09 B15 dùng biểu tượng này; chưa kiểm** có hàm sẵn không (nếu có: dùng lại, phóng ≥ 150px; QA ds09 báo bản 40px quá nhỏ).
4. `hourglass(k, cx, cy, s, sand)` — **đồng hồ cát** nét chàm, `sand` 0..3 (lượng cát ở nửa trên, vẽ bằng nét/đa giác chàm), + biến thể `hourglassTick` (nhỏ, chỉ **một hạt cát** rơi, 3 pha 8 fps). Không số, không chữ.
5. `penIcon` — **bút lông** nét chàm (biểu tượng "ghi"), 90–110px, đặt trên/cạnh mũi tên ghi; dùng ở B8, B9, B10, B11.
6. `tallyBox` — **không phải hàm mới**: dùng `dbBox(..., { n })` / `ledgerLines(..., n)` làm "con số" (n vạch). Tiêu chuẩn: vạch dài ngắn khác nhau theo `LL`, không bao giờ có chữ số.
7. `pageHeap` — chồng `pageLeaf` (4–7 trang, nghiêng nhẹ) đặt trên tay Cam (B4) hoặc trên mũi tên (B12, "quá tải") và hàng chờ trước `Leader` (B11). Ghép từ `pageLeaf`/`stackAt`; chỉ là hàm gom.
8. `signBoard` **không chữ** (hàm có sẵn, chỉ khác cỡ w≈200/170, h≈110) mang biểu tượng: `penIcon` (ghi) cho nhà ông Lành, `eyeIcon` — **mới**, con mắt nét chàm — (chỉ tra) cho đình và nhà cụ Bá.
9. `queueRow` — **hàng người** `danNonLa` ×N (s≈0.5, N tăng 3→8, **không đếm trên màn hình**), khoảng cách đều, hướng về nhà ông Lành (B6). Ghép từ `danNonLa` có sẵn.
10. `flood` (B14) — dùng `waterPatch` có sẵn nếu màu phù hợp (**chưa kiểm màu**: nước phải là chàm nhạt + giấy, không teal đậm dính mái teal nhà ông Lành); nếu không: dựng mới sóng nét chàm + nền chàm rất nhạt.
11. `chanCao` — **chạn cao** (kệ gỗ nét chàm, ván + hai trụ, không vàng) đặt sổ chính lên trên nước (B14); ghép từ `anThu`/`bookAlcove`.
12. Tờ tranh mới: **Tờ S** (hook), **Tờ T** (đêm/sáng), **Tờ U** (chồng trang), **Tờ F** (lụt); **Tờ R** dùng lại từ ds09 (ba mái nhà) với các biến thể R-B2, R-B5, R-B6, R-B13; **Tờ D** mặt sau (một tờ, sơ đồ đổi dần).
13. **Không** cần: `lampTipped`, `oilSpill`, `fireOnBook`, `burntBook`, `ongLanhLie`, `coinStack` (ds10 không có lửa, không ốm).

## Quy ước dựng (giữ như ds01–09)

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
- **Plaque đầu nhịp (`X — Y`)**: tên biến lưu cả chuỗi, tách ở " — " **đầu tiên** (hoặc " · " / ": " / " → " khi bảng biến ghi); phần đầu Alfa Slab One hoa 64px, phần sau Noto Serif 700 44px. Plaque mới **thay** plaque cũ tại cùng chỗ (y 260–420). Ấn nhỏ "đóng" (scale 1.35→1 trong 0.2s) khi plaque đầu tiên của một cảnh hiện. Plaque tối đa 1 dòng đầu + 1 dòng phụ (≤ 33 ký tự); chuỗi dài hơn thì **chuyển phần sau xuống chip** (y 1030–1290 ở mặt sau).
- **Chữ thuật ngữ (mặt sau):** thuật ngữ tiếng Anh (`Primary`, `Replica`, `Leader`, `Follower`, `leader`, `follower`, `primary`, `replica`, `eventual consistency`, `read-your-writes`) bằng Noto Sans Mono (OFL), giải nghĩa bằng Noto Serif 44px. Mọi chữ tối thiểu 44px.
- **Chuyển cảnh nằm trong gap 0.3s** (nhịp 14 → outro dùng gap 0.6s dành cho wash về giấy trắng).
- **Nhịp chuyển động:** nhân vật 8 fps (bước 3 frame), camera 24 fps. Phần lớn khung tĩnh, mỗi cảnh 1–2 chuyển động nhỏ, mỗi chuyển động "đọc" giữ ≥ ~1s (ngoại lệ có ghi chú: B1, B5, B6, B11, B14).
- **Bảng màu (bắt buộc, từ ds04 v2 + memory dự án):**
  - Nền chính là **giấy trắng**; **vàng không bao giờ chiếm quá ~12% diện tích khung (mục tiêu <8%)**. Vàng chỉ dùng cho: dải đất hẹp (y 1180–1290), halo/ngọn đèn B3 (≤200px), khăn Quýt / áo Mít / bao Cam (nhân vật), dải trang trí nhỏ ở áo cụ Bá / ông Lành. **Không** tô vàng nền, mái, nhà, án thư, chạn, biển, sổ-giá, nước. Tập này **không có lửa**, nên vàng chỉ còn dải đất + đèn B3 + bao Cam.
  - Tách màu theo vai: **nhân vật** = màu đã khoá trong `cast.js`; **đạo cụ** (sổ, biển, mái, hộp máy, mũi tên, đồng hồ cát) = chàm + giấy + teal nhạt + đỏ son tiết chế; **nền** = giấy trắng + dải đất. Không để đạo cụ cùng màu với nhân vật đứng sát nó.
  - **Ông Lành** (áo `ROBE` teal/chàm): đứng trước giấy trắng; **sổ lớn bìa teal không đặt sát thân/áo ông** (≥150px, nền sau sổ là giấy trắng). Trong tập này ông Lành chỉ ở B5 và B6 (dùng `noLedger`), sổ ở bệ dưới mái **phía trên đầu ông ≥150px**.
  - **Bà Hai** (yếm đỏ): không đứng cạnh Cam (khăn đỏ) trong cùng khung; B1, B5, B6 không có Cam. **Gáy đỏ sổ cách bà Hai ≥300px** ở B1 (sổ-giá bên phải, gáy đỏ về phía phải); ở B5, B6 sổ nằm trên bệ cao, bà Hai ở dưới (cách ≥200px theo chiều dọc). Ấn đỏ nhỏ trên `receipt` (≤70px) là chấp nhận được; kiểm trên điện thoại.
  - **Cam** (khăn đỏ, áo `ROBE` teal, bao vàng): trong bán kính ~150px quanh đầu không có vật đỏ khác (gáy sổ, yếm); luôn đứng trước giấy trắng. B3: đèn dầu và Cam không dính nhau (đèn cách Cam ≥150px).
  - **`danNonLa`** nón lá + áo chàm: dùng làm hàng người (B6) và người ghi bút (B5), không dùng `danQuaiThao` (yếm đỏ).
  - Mặt sau: nét chàm + đen, **một điểm nhấn đỏ duy nhất tại mỗi thời điểm** (liệt kê theo nhịp ở dưới). Chấm đỏ nhỏ trên khăn `camIcon` là dấu nhận diện, chấp nhận (như ds09 B10).
- **Nhân vật tập này (đối chiếu `series/dinh-sinh/cast.md`):**
  - **Bà Hai (`baHai`)**: B1, B5, B6 (ngón tay tính nhẩm giữ làm dấu hiệu); B5d và B8–B10: `baHaiIcon` nét chàm.
  - **Ông Lành (`ongLanh`, `noLedger`)**: B5 (nhận trả nợ, đóng dấu biên nhận), B6 (ra luật; bút lông). Kính tròn, râu dê.
  - **Cam (`cam`)**: B2 (chạy giữa ba nhà), B3 (ngồi chép, thổi đèn), B4 (ôm chồng trang), `camIcon` B7 (mang trang giấy trên mũi tên). Không có ở B5–B6, B8–B14 (B12 "máy chép tự động": không còn Cam).
  - **Người dân không tên (`danNonLa`)**: B5c (người cầm bút ghi vào sổ đình), B6 (hàng người). Cụ Bá chỉ **nhắc tên** nhà (script nhịp 2), **không** xuất hiện ở ds10; không cần `cuBa`. Không dùng đội Quýt/Dừa/Mít/Na, bác Thiết, chú Tào. Không gắn tên chữ lên hình.
- **Không lồng chữ vào hình:** mọi chữ là biến (bảng cuối). Mũi tên, ✕, ✓, "…", vạch, trang giấy (vài nét ngang), bút, đồng hồ cát, hạt cát là **hình vẽ**. Con ấn series chỉ có hình (mái nhà hai cột).
- **Chữ/số được phép trên hình** (chỉ các chuỗi này, đều là biến; đều có trong script on-screen, cột Visual của script hoặc VO): `Sáng: đã trả · Chiều: "còn nợ"`, `còn nợ` (trên sổ), `Làng Đình Sinh · 1.000 người`, `3 bản sổ`, `Ít việc — ba bản như một`, `1.000 người — bản đình chậm nửa ngày`, `Ghi ở nhiều nơi → ba sổ lệch nhau`, `Chỉ sổ chính được ghi`, `2 bản kia: chỉ để tra`, `Giá: sổ chính gánh nhiều việc`, `REPLICATION LAG · độ trễ sao chép`, `Primary`, `Replica`, `leader–follower`, `Leader`, `Follower`, `leader (= primary): nhận ghi`, `follower (= replica): chép theo, phục vụ đọc`, `eventual consistency`, `nhất quán sau cùng = rồi sẽ khớp`, `read-your-writes`, `ghi xong → đọc ở Leader`, `Giá: leader gánh mọi lệnh ghi`, `Khác với làng: thường rất nhanh — nhưng không bằng 0, và có thể tụt xa khi quá tải`, cartouche đỏ son câu kết, `Tập sau: Sổ chính ngập nước`. **Số duy nhất trên hình**: `1.000`, `3`, `2` và `0` trong các chuỗi trên (đều từ script); số vạch / số trang / số người trong hàng đều là **hình, không đếm bằng chữ số**.
- **Lật sang mặt sau / về mặt trước:** lật phẳng 2D (co `scaleX` 1→0 rồi mở mặt sau phản chiếu, không phối cảnh), đúng STYLE §6 ("no 3D flips").
- **Mô-típ xuyên tập:** ba mái nhà + ba cuốn sổ (ds09); Cam chép sổ (ds09 B6); biên nhận đóng dấu (tập 6, `receipt`); hàng người dài trước nhà (tập 1) ở B6; bà Hai "người dùng" (tập 5+); "hai cuốn sổ ghi khác nhau" (teaser ds09 B15 → hook ds10).

## Lưới thời gian (theo `vo.json`; frame = round(giây × 24))

| Nhịp | VO bắt đầu | VO kết thúc | Frame bắt đầu | Frame kết thúc | Giấy (script, bỏ) |
|---|---|---|---|---|---|
| B1 | 0.00 | 2.48 | 0 | 60 | 0–3s |
| B2 | 2.78 | 8.22 | 67 | 197 | 3–10s |
| B3 | 8.52 | 12.36 | 204 | 297 | 10–16s |
| B4 | 12.66 | 17.38 | 304 | 417 | 16–24s |
| B5 | 17.68 | 24.64 | 424 | 591 | 24–34s |
| B6 | 24.94 | 33.50 | 599 | 804 | 34–48s |
| B7 | 33.80 | 38.44 | 811 | 923 | 48–54s |
| B8 | 38.74 | 45.38 | 930 | 1089 | 54–60s |
| B9 | 45.68 | 53.36 | 1096 | 1281 | 60–67s |
| B10 | 53.66 | 58.86 | 1288 | 1413 | 67–74s |
| B11 | 59.16 | 61.56 | 1420 | 1477 | 74–78s |
| B12 | 61.86 | 69.46 | 1485 | 1667 | 78–82s |
| B13 | 69.76 | 73.28 | 1674 | 1759 | 82–87s |
| B14 teaser | 73.58 | 75.74 | 1766 | 1818 | 87–90s |
| *(wash)* | 75.74 | 76.34 | 1818 | 1832 | — |
| **B15 outro** + đuôi | **76.34** | 78.66 (hình hết **80.92**) | **1832** | 1888 (hình hết **1942**) | outro |

B1–B6 **mặt trước** (chuyện làng); **lật ở gap B6 → B7** (gap 33.50–33.80; collapse 33.44–33.62, **mõ 33.62 = frame 807**, mở 33.64–33.94); B7–B12 **mặt sau** (Engineering, mực chàm); **lật về ở gap B12 → B13** (gap 69.46–69.76; collapse 69.40–69.58, mở 69.60–69.90); B13 mặt trước (câu kết), B14 teaser, rồi wash về giấy trắng (75.80–76.28), B15 = giấy trắng + ấn + plaque. **Tổng 1942 frame (80.92s).** Số thứ tự beat B1–B14 khớp số nhịp trong `vo.json`/script; **B15 = nhịp `outro`** (nhịp 15 trong file).

## Các tờ tranh mặt trước

Quy ước chung: **dải đất vàng hẹp** y 1180–1290 (chỉ khi cảnh ngoài trời); đạo cụ chàm + giấy + teal nhạt; viền đỏ son mảnh tiết chế.

| Tờ | Dùng ở | Bố cục |
|---|---|---|
| **Tờ S** (hook: trước đình) | B1 | `roofDinh` (mái teal) x 120–960? → giới hạn **x 100–900**, cx≈500, w≈700, mái y 470–690, hai cột chàm. Bà Hai cx≈280, s≈0.85 (cao ≈380, chân y≈1230, đầu ≈ y 850), **mặt hướng phải**, tay cao cầm `receipt` (≈150×190px) tại ≈(420, 930) có ấn đỏ nhỏ; tay kia (ngón tay tính nhẩm) chỉ về `bookBoard`. **`bookBoard`** cx≈690, x 540–880, y 780–1150: hai trang mở trên giá chàm, gáy đỏ ở **mép phải** (xa bà Hai ≥ 300px); trên trang trái có vài vạch và **một dòng trống** để in `book_owe` ("còn nợ", Noto Serif 700 44px). Mũi tên chấm nét chàm từ ngón tay bà Hai tới dòng "còn nợ". Dải đất vàng y 1230–1290. Không nhân vật khác. |
| **Tờ R** (ba mái nhà, từ ds09) | B2, B5, B6, B13 | Ba mái hàng ngang: nhà ông Lành x 70–330 (`roofHouse`), đình x 360–640 (`roofDinh`), nhà cụ Bá x 670–900 (`roofHouse {tree:true}`). Biến thể theo nhịp: **R-B2** mái y 500–700, sổ y 710–850 (như ds09), đường chấm y≈1190, Cam chạy; **R-B5** mái thu lên y 460–620, sổ bệ y 630–760, **dải nhân vật y 800–1250** (s≈0.6); **R-B6** như R-B5 nhưng thêm biển (y 770–900), chip (y 920–980), hàng người (y 1010–1260); **R-B13** như R-B2 nhưng ba sổ **bằng nhau** (`ledgerLines` cùng n), không nhân vật, con dấu đỏ góc trái-trên. Dải đất vàng y 1230–1290. |
| **Tờ T** (hai ô đêm/sáng) | B3 | Hai ô viền chàm đôi: **ô trên** x 80–900, y 450–860 = **đêm**: `moon` x 740–860, y 470–550; án nhỏ + **Cam ngồi chép** (`drawCourier('cam', …, 'sit')`, s≈0.75, cx≈300) trước một cuốn sổ bìa teal; **đèn dầu `lampInk`** cx≈640, y 640–840 (cao ≈190, halo vàng ≤200px; **cách Cam ≥150px**, không đỏ nào khác trong 150px quanh đầu Cam). **Ô dưới** x 80–900, y 890–1310 = **sáng**: `sunMark` x 720–860, y 920–1010; **ba cuốn sổ nhỏ** (`bookAlcove` s≈0.42) ở ba bệ x≈210 / 490 / 770, mỗi sổ có `ledgerLines` **cùng n** (cùng một dòng mực); đường chấm y≈1230 nối ba sổ. Đèn (ô trên) tắt ở cuối đoạn đêm. |
| **Tờ U** (chồng trang) | B4 | **Cam** (`drawCourier('cam', …, 'hold')`, s≈0.8, cx≈250, chân y≈1180) ôm `pageHeap` cao dần (3 bước: ≈180 → 330 → 480px, đỉnh chồng ≤ y 520). Phải: hai sổ nhỏ trên bệ: **nhà ông Lành** (x 520–700, y 880–1050, `ledgerLines` n≈6) và **đình** (x 720–890, y 880–1050, `ledgerLines` n≈3 — **ít hơn rõ rệt**, chênh ≥3 vạch), `miniRoof` phía trên mỗi sổ (đình cong x 720–890, nhà ông Lành x 520–700, mái ≥ 220px rộng sau khi gộp). Một **ngoặc nét chàm** nối hai sổ ở chỗ chênh vạch. `sunMark` r≈50 đi dọc cạnh phải từ (800, 500) xuống (800, 740) trong 3 bước (**mặt trời lặn**). Dải đất vàng y 1190–1290 hẹp. |
| **Tờ F** (lụt) | B14 | `nhaThuBa` x 90–620, mái y 470–620, hai cột chàm, ground 1220. Bên trong nhà: **chạn cao** (`chanCao`) cx≈360, ván y≈700, **sổ chính** (`thickBook` s≈0.8) đặt trên chạn (gáy đỏ về trái, không sát cột), nền sau sổ là giấy trắng. Nước (`flood`) từ đáy khung dâng lên **bậc cửa** y≈1180 → 1230 trong 3 bước; sóng nét chàm, nền chàm rất nhạt, **không vàng, không teal đậm**. Phải: hai mái nhỏ xa (nhà cụ Bá, đình) x 660–900, y 500–620 và `ground9` y 1230. Không nhân vật. |

## Beats

Cột "Thời gian" = mốc VO. "Biến" là khoá trong bảng biến cuối file. Mọi mốc ≈ trong nhịp là ước theo số ký tự.

### Mặt trước — chuyện làng

| Beat | Thời gian | Visual | Chuyển động / camera | Text overlay (biến) | Vị trí | Âm thanh |
|---|---|---|---|---|---|---|
| **B1 hook** | 0.00–2.48 | **Tờ S.** Tắt tiếng vẫn hiểu: **bà Hai giơ tờ biên nhận có dấu đỏ**, tay kia chỉ vào **dòng "còn nợ"** trên sổ ở đình. Frame 0 đã có đủ hai vật (biên nhận + sổ) để thumbnail đọc được. | Khung 0 có nét đen; khối màu vào 0.0–0.5s. Camera đẩy chậm 100→105% về phía sổ. ≈0.5–0.7 ấn **đóng** lên biên nhận (scale 1.35→1, "thump"); ≈1.3–1.9 (lúc "sổ vẫn bảo còn nợ") ngón tay bà Hai chỉ về sổ (2 bước 8 fps) và dòng `book_owe` in vào trang (reveal 0.3s) ≈1.6. Hai chuyển động ngắn trong 2.48s: ngoại lệ hook. | Plaque `hook_text` rơi ≈0.15 ("SÁNG: ĐÃ TRẢ" / "Chiều: \"còn nợ\""), ấn đóng ≈0.45; chữ trên sổ `book_owe`; phụ đề `sub_b1a` 0.00–1.20, `sub_b1b` 1.28–2.62 | Plaque y 260–420; bà Hai cx≈280; biên nhận ≈(420, 930); sổ-giá x 540–880, y 780–1150; phụ đề y 1340–1460 | Mở im lặng 0.0–0.1 rồi một nốt đàn tranh; ấn đóng thump thấp (woodblock, **không mõ**); giấy khi biên nhận in; bút lông "sột" nhẹ khi `book_owe` in. |
| **B2** | 2.78–8.22 | **Tờ R (R-B2).** Ba mái nhà, **ba cuốn sổ** hiện lần lượt theo lời; **Cam chạy giữa ba nơi** với trang giấy mới. | Cắt từ B1 trong gap 2.48–2.78, camera 104→100% rồi đẩy chậm 100→103%. ≈2.9 cartouche; ≈3.7–4.1 (lúc "một nghìn người") `farRoofs` (dải mái xa nét chàm, không đếm) in dần y 470–520 (reveal 0.4s) — cần chỗ: cartouche tại y 260–420, mái xa y 440–500, mái chính dời xuống y 520–700; ≈5.4 chip `book_tag3` ("3 bản sổ") in; ≈6.3 (lúc "nhà ông Lành") nhà + sổ trái in; ≈6.74 (lúc "ở đình") đình + sổ giữa in; ≈7.3 (lúc "nhà cụ Bá") nhà cụ Bá + sổ phải in; ≈7.62–8.18 Cam chạy dọc đường chấm với `pageLeaf` (8 fps). Giữ tableau ≥0.3s tới 8.22. | Cartouche `village_head` ("LÀNG ĐÌNH SINH" Alfa 64 + "1.000 người" serif 44); chip `book_tag3`; phụ đề `sub_b2a` 2.78–5.20, `sub_b2b` 5.28–8.30 | Cartouche y 260–420; mái xa y 440–500; mái y 520–700, sổ y 710–850; chip y 880–940; Cam s≈0.6 chân y≈1190, đầu ≥150px dưới gáy đỏ gần nhất; đường chấm y≈1190 | Gió luỹ tre; đàn tranh ostinato nhẹ; woodblock tách mỗi sổ in; giấy khi Cam chạy. |
| **B3** | 8.52–12.36 | **Tờ T.** Ô trên: **đêm**, trăng, Cam ngồi chép bên ngọn đèn; xong, **Cam thổi đèn** (ngọn tắt, khói nét chàm). Ô dưới: **sáng**, mặt trời, **ba cuốn sổ cùng một dòng mực** (cùng n vạch). | Cắt trong gap 8.22–8.52 (cuối B2 → B3: wash 0.25s). ≈8.63 plaque; ≈8.68–9.88 (lúc "tối nào Cam cũng chép kịp") Cam chép: bút lông chấm xuống sổ (2 bước 8 fps) và một dòng mới in vào sổ ≈9.58; ≈9.98–10.38 Cam cúi thổi (ngọn đèn nhỏ dần 3 bước → tắt, khói chàm); ≈10.48–10.88 wipe sang ô dưới; ≈10.88–12.08 (lúc "Sáng ra, ba bản như một") `sunMark` in, ba sổ in lần lượt (≈11.08, 11.38, 11.68) và `ledgerLines` **bằng nhau**; đường chấm sáng lên (nét đậm) ≈11.88. Giữ khung kết ≥0.3s. | Plaque `head_idle` ("ÍT VIỆC" / "ba bản như một"); phụ đề `sub_b3a` 8.52–10.78, `sub_b3b` 10.86–12.44 | Plaque y 260–420; ô trên y 450–860, ô dưới y 890–1310; Cam cx≈300; đèn cx≈640; ba sổ x≈210/490/770 | Đàn tranh nốt thưa; foley bút sột soạt; thổi đèn (hơi + "tắt"); gà gáy nhẹ xa ở ô sáng (ambience); woodblock tách mỗi sổ. |
| **B4** | 12.66–17.38 | **Tờ U.** Cam ôm **chồng trang giấy cao dần**; mặt trời **lặn** mà chồng giấy chưa vơi; bên phải, sổ **nhà ông Lành nhiều dòng**, sổ **đình ít dòng hơn** (chậm). | Cắt trong gap 12.36–12.66. ≈12.78 plaque; ≈12.98–14.88 (lúc "trang mới chất thành chồng") `pageHeap` cao dần 3 bước (≈13.18, 13.88, 14.58), Cam thở nặng (vai nhấp 2 bước); ≈14.98 hai sổ + mái nhỏ in; ≈15.38–16.88 (lúc "Bản ở đình chậm nửa ngày, có hôm cả ngày") `ledgerLines` đình dừng ở ít vạch, nhà ông Lành thêm vạch (≈15.58, 15.98, 16.38), ngoặc nét chàm nối hai sổ ≈16.58; `sunMark` hạ 3 bước (≈15.48, 16.08, 16.68) xuống ≈ y 740. Giữ khung kín ≥0.5s đến 17.38. | Plaque `head_busy` ("1.000 NGƯỜI" / "bản đình chậm nửa ngày"); phụ đề `sub_b4a` 12.66–15.28, `sub_b4b` 15.36–17.46 | Plaque y 260–420; Cam cx≈250; chồng trang đỉnh ≤ y 520; sổ y 880–1050; `sunMark` x≈800 | Đàn tranh nhịp dồn hơn (cảm giác chật); giấy chồng lên (foley); woodblock mỗi vạch thêm; sáo trầm khi mặt trời hạ. |
| **B5** | 17.68–24.64 | **Tờ R (R-B5).** Kể bốn đoạn bằng một tờ: **5a** bà Hai trả nợ ở nhà ông Lành (ông Lành đóng dấu biên nhận); **5b** chiều bà Hai ra đình, chỉ sổ: vẫn "còn nợ" (cau mày); **5c** một người dân cầm bút ghi thẳng vào sổ đình; **5d** ba cuốn sổ cùng một dòng "bà Hai" (`baHaiIcon`) nhưng **ba số vạch khác nhau**. | Wash trong gap 17.38–17.68. **5a (17.68–19.18):** ≈17.78 plaque; bà Hai (s≈0.6) bên ông Lành dưới nhà trái; ≈18.08–18.88 ông Lành đóng dấu lên `receipt` (ấn đỏ nhỏ thump ≈18.58, 2 bước). **5b (19.26–20.80):** bà Hai đi sang đình (2 bước tịnh tiến, 8 fps) ≈19.38–19.98; ≈20.08–20.68 bà Hai cau mày, tay chỉ vào sổ đình, mũi tên chấm ngắn tới sổ. **5c (20.88–23.23):** ≈20.98 một `danNonLa` bước vào, ≈21.48–22.48 (lúc "ghi luôn vào bản ở đình") bút lông chấm xuống, sổ đình thêm 1 vạch (in ≈22.08). **5d (23.30–24.64):** ≈23.38 ba `baHaiIcon` in cạnh ba sổ; ≈23.68–24.38 (lúc "ba cuốn lệch nhau thật") `ledgerLines` của ba sổ **n = 4 / 2 / 6** hiện lần lượt (≈23.78, 24.08, 24.38) rồi `dashedBracket` đỏ ôm cả ba ≈24.48. Khung kết giữ ≥0.2s tới 24.64. **Dày** (6.96s, 4 đoạn): xem "Điểm chưa chắc" #5. | Plaque `head_conflict` ("GHI Ở NHIỀU NƠI" / "ba sổ lệch nhau"); phụ đề `sub_b5a` 17.68–19.18, `sub_b5b` 19.26–20.80, `sub_b5c` 20.88–23.23, `sub_b5d` 23.30–24.72. **Điểm đỏ: ngoặc quanh ba sổ (từ ≈24.48)** (ấn nhỏ trên biên nhận ≤70px là đạo cụ, không tính). | Plaque y 260–420; mái y 460–620; sổ y 630–760; nhân vật y 800–1250 (s≈0.6; bà Hai dưới nhà trái x≈190 → sang đình x≈500); `baHaiIcon` y 780–900 dưới mỗi sổ (≥150px); phụ đề y 1340–1460 | Chợ/ làng ồn nhẹ; đàn tranh một nốt hẫng ở 5b; bút lông sột; ấn đóng "thump"; 5d: woodblock tách mỗi vạch, nốt lệch pha; ngoặc đỏ: "cộp" trầm. |
| **B6** | 24.94–33.50 | **Tờ R (R-B6).** **Biển gỗ không chữ có hình bút lông (`penIcon`)** trước nhà ông Lành (= ghi); hai biển **không chữ có hình con mắt (`eyeIcon`)** ở đình và nhà cụ Bá (= chỉ tra); mũi tên chép **một chiều** từ sổ nhà ông Lành sang hai sổ kia; **hàng người** trước nhà ông Lành dài ra. | Wash trong gap 24.64–24.94. **6a (24.94–27.23):** ≈25.08 plaque; ≈25.28–26.68 (lúc "Ông Lành ra luật") ông Lành (bên trái, bút lông, s≈0.6) giơ bút, biển bút lông hạ 3 bước (≈25.88), sổ trái viền đậm. **6b (27.33–28.93):** ≈27.48 hai biển con mắt hạ; ≈27.88–28.68 (lúc "Hai bản kia chép theo") hai mũi tên chép một chiều in (≈27.98, 28.38), chip `rule_read` in ≈28.28. **6c (29.03–30.78):** ≈29.18 bà Hai (s≈0.6) đứng trước sổ trái, `checkMark` nét chàm ≈30.08 (lúc "tra ngay ở sổ chính"); mũi tên chấm từ bà Hai vào sổ trái. **6d (30.88–33.50):** ≈30.98 chip `rule_cost` thay `rule_read`; ≈31.18–33.08 (lúc "hàng người lại dài ra") `queueRow` thêm người lần lượt (3 → ~8 bước, 8 fps; cách đều, không đếm), hướng về ông Lành; giữ khung kết ≥0.3s tới 33.44 (làm hình mờ xuyên qua khi lật). **Dày** (8.24s, bốn đoạn): xem #6. | Plaque `rule_head` ("CHỈ SỔ CHÍNH" / "ĐƯỢC GHI", 2 dòng 64px, ngoại lệ vì 21 ký tự Alfa rộng >800px); biển **không chữ** (bút lông / con mắt); chip `rule_read`, `rule_cost`; phụ đề `sub_b6a` 24.94–27.23, `sub_b6b` 27.33–28.93, `sub_b6c` 29.03–30.78, `sub_b6d` 30.88–33.58. **Phụ đề, chip và plaque không chồng nhau.** | Plaque y 255–400; mái y 460–620; sổ y 630–760; biển y 770–880 (w 200 / 170 / 170, chỉ hình); chip y 920–980 (cùng chỗ, thay nhau); hàng người y 1010–1260, x 260–880; ông Lành cx≈150, s≈0.6, chân y≈1250 (đầu ≥ y 1000); bà Hai trong hàng đầu | Gió lá đa; bút lông; biển hạ "cộp" (woodblock); bước chân hàng người; đàn tranh chậm lại ở 6d. |

### Mặt sau (Engineering)

B7–B12 là **một tờ mặt sau (Tờ D)**, sơ đồ đổi dần theo khái niệm. Giấy dó trơn, ấm, sợi dài, không điệp; **tableau B6 (ba mái + ba sổ)** mờ xuyên qua (~8% multiply, phản chiếu) ở đầu B7 rồi mờ hẳn trước B8 (sau 37.68s) — **chữ biển và chip mặt trước không xuyên qua** (bài học QA ds09 lỗi #2). Nét đen + chàm, **một điểm nhấn đỏ duy nhất tại mỗi thời điểm**. Dịch vào safe zone, không dùng nguyên `engineering-frame.jpg`. Các hình làng (sổ, mái, Cam, bà Hai) thu nhỏ thành biểu tượng cạnh nhãn kỹ thuật, nét chàm không tô màu (không gáy đỏ).

Bố cục chung Tờ D (tất cả nhịp B7–B12):

```
y 255-420   [ plaque: REPLICATION LAG / LEADER–FOLLOWER / EVENTUAL CONSISTENCY / READ-YOUR-WRITES / GIÁ / KHÁC VỚI LÀNG ]
y 470-650   Ô trên (Primary → Leader)  x 340-620
y 650-810   mũi tên chép (Cam / chấm chạy) x 340-620 (B7: một ô dưới); B8 trở đi: hai mũi tên chéo xuống Follower
y 810-990   Ô dưới: B7 một Replica x 340-620; B8-B12 hai Follower x 100-340 và x 580-820
y 1030-1290 chip / chú thích (tối đa 3 dòng, 44px)
y 1340-1460 Phụ đề
Khách hàng (client): x 90-230, y 470-650  (B8-B10)
```

```mermaid
flowchart TB
  subgraph B7["B7 replication lag"]
    P7["Primary (bản nhà ông Lành)"] -->|"Cam cầm trang giấy + đồng hồ cát (VÒNG ĐỎ)"| R7["Replica (bản đình)"]
  end
  subgraph B8["B8 leader–follower"]
    C8["client (bà Hai, bút)"] ==>|"ghi"| L8["Leader (KHUNG ĐỎ)"]
    L8 --> F8a["Follower"]
    L8 --> F8b["Follower"]
    F8a -.->|"đọc"| C8
  end
  subgraph B9["B9 eventual consistency"]
    L9["Leader: nhiều vạch"] --> F9a["Follower trái: ít vạch (VÒNG ĐỎ) -> cùng số vạch (NGOẶC ĐỎ)"]
    L9 --> F9b["Follower phải: cùng Leader"]
  end
  subgraph B10["B10 read-your-writes"]
    C10["bà Hai"] ==>|"ghi"| L10["Leader"]
    L10 ==>|"đọc lại (MŨI TÊN ĐỎ)"| C10
    F10["2 Follower mờ"]
  end
  subgraph B11["B11 giá"]
    Q11["hàng trang giấy dài dần"] ==> L11["Leader (KHUNG ĐỎ)"]
  end
  subgraph B12["B12 khác với làng"]
    L12["Leader"] -->|"chấm chạy liên tục"| F12a["Follower: hạt cát tích tắc"]
    L12 -->|"chồng trang chất"| F12b["Follower quá tải: đồng hồ cát to (VÒNG ĐỎ)"]
  end
```

Không quá 6 khối mỗi khung. Quy tắc vẽ ô máy: một **ô máy** (`dbBox`) = hộp có ngăn kéo + đèn + đế, biểu tượng sổ nét chàm trên mặt; nhãn mono ở trên hộp. Các "con số" là `ledgerLines` (vạch, không số). Mọi mũi tên chép **một chiều** từ Leader/Primary xuống; không vẽ ghi vào Follower/Replica; không chữ failover/promote/cluster/đồng bộ/bất đồng bộ.

| Beat | Thời gian | Visual | Chuyển động / camera | Text overlay (biến) | Vị trí | Âm thanh |
|---|---|---|---|---|---|---|
| **B7** (replication lag) | 33.80–38.44 | Tableau B6 **lật** sang mặt sau, mờ xuyên qua. Trên giấy dó: ô **`Primary`** (có `miniRoof` nhà ông Lành nét chàm cạnh nhãn) ở trên; **mũi tên chép** xuống ô **`Replica`** (cạnh `miniRoof` đình); trên mũi tên có **`camIcon` cầm `pageHeap`** (3–4 trang) và bên phải mũi tên **đồng hồ cát** (`hourglass`); **vòng đỏ** quanh đồng hồ cát. | **Mõ ở 33.62** (trong gap 33.50–33.80). Lật 2D: collapse 33.44–33.62, mở mặt sau 33.64–33.94 (mở chồng 0.14s đầu VO nhịp 7, không che chữ vì phụ đề là lớp riêng và plaque rơi ≈34.18). Plaque `lag_head` rơi ≈34.18, ấn đóng ≈34.48. ≈34.08–34.98 (lúc "Trong hệ thống") ô `Primary` + `Replica` in, mũi tên in ≈34.68; ≈35.08–35.98 (lúc "khoảng chậm của bản ở đình") Cam dịch dọc mũi tên (3 bước) mang trang giấy; `hourglass` in ≈35.48, cát rơi 3 pha; ≈36.08–37.38 (lúc "replication lag") vòng đỏ vẽ quanh đồng hồ cát; ≈37.38–38.38 (lúc "độ trễ sao chép") chip `lag_sub` in. Giữ ≥0.2s tới 38.44. | Plaque `lag_head` ("REPLICATION LAG" / "độ trễ sao chép"); nhãn `primary_label`, `replica_label`. Phụ đề `sub_b7a` 33.80–35.78, `sub_b7b` 35.86–38.52. **Điểm đỏ: vòng quanh đồng hồ cát (từ ≈36.08).** | Plaque y 255–420; `Primary` x 340–620, y 470–650 (nhãn mono y 430–470, bỏ qua plaque 420 → nhãn đặt **trong** ô nếu thiếu chỗ); mũi tên x≈480, y 650–810; `camIcon` cx≈400, y 680–800 (cao ≈120); `hourglass` cx≈600, y 670–790; `Replica` x 340–620, y 810–990; chip y 1030–1100 | **Mõ (gỗ khô, 1 tiếng)**; giấy lật; ấn đóng; đàn tranh ngừng 0.3s rồi vào nốt nghiêm hơn ("giải thích thẳng"); hạt cát rơi: tick nhỏ; vòng đỏ vẽ: tick nhẹ. |
| **B8** (leader–follower) | 38.74–45.38 | Từ B7, ô `Replica` **tách thành hai `Follower`** (x 100–340 và x 580–820), `Primary` đổi nhãn thành **`Leader`**; `miniRoof` nhà ông Lành bên Leader, đình và nhà cụ Bá bên hai Follower. Bên trái: **client** (`baHaiIcon`) với **mũi tên ghi** (có `penIcon`) **vào `Leader`**; hai mũi tên **chép** xuống hai `Follower` (một chiều); mũi tên **đọc** từ `Follower` trái lên client (có `qMark`). **Khung đỏ** quanh `Leader`. | Wash đổi sơ đồ trong gap 38.44–38.74. ≈38.88 plaque `lf_head` ("LEADER–FOLLOWER") thay; ≈39.48–40.78 (lúc "Luật của ông Lành có tên") hai `Follower` tách ra khỏi ô `Replica` cũ (3 bước), nhãn `Leader`/`Follower` thay `Primary`/`Replica` (reveal 0.3s); ≈41.18–42.68 (lúc "Một máy chính nhận mọi lệnh ghi") client + mũi tên ghi in ≈41.38, `penIcon` ≈41.78, khung đỏ ôm `Leader` vẽ ≈42.08, chip `leader_def` in ≈42.18; ≈42.88–45.18 (lúc "Các máy theo chép lại, và trả lời câu hỏi đọc") hai mũi tên chép in (≈43.08, 43.48), chip `follower_def` in ≈43.68 (**cách chip 1 ≥ 10px**), mũi tên đọc từ `Follower` trái lên client in ≈44.38 + `qMark`. Giữ ≥0.2s tới 45.38. | Plaque `lf_head` ("LEADER–FOLLOWER", 1 dòng); nhãn `leader_label`, `follower_label`; chip `leader_def` ("leader (= primary): nhận ghi"), `follower_def` ("follower (= replica): chép theo, phục vụ đọc"). Phụ đề `sub_b8a` 38.74–41.00, `sub_b8b` 41.08–42.80, `sub_b8c` 42.88–45.46. **Điểm đỏ: khung quanh `Leader` (từ ≈42.08).** | Plaque y 255–400; `Leader` x 340–620, y 470–650; `Follower` x 100–340 và 580–820, y 810–990; client x 90–230, y 470–650 (mũi tên ghi x 235–335, y≈560; mũi tên đọc x≈160, y 650–810); chip `leader_def` y 1030–1090; chip `follower_def` y 1100–1220 (2 dòng) | Woodblock tách mỗi lần tách ô; bút lông "sột" ở mũi tên ghi; khung đỏ: gỗ trầm "cộp"; mỗi mũi tên chép: tick; đàn tranh nốt chọn. |
| **B9** (eventual consistency) | 45.68–53.36 | Giữ cây `Leader` → hai `Follower`. **Hai "con số" bằng vạch**: `Leader` có **nhiều vạch**, `Follower` trái có **ít vạch hơn ≥3** (số cũ), `Follower` phải **bằng `Leader`**. Client đọc ở `Follower` trái ra số cũ. Khi "thôi ghi mới": bút lông **đặt xuống**, mũi tên ghi thành nét đứt; `Follower` trái nhận từng vạch cho tới khi **cả ba bằng nhau**; ngoặc đỏ ôm ba nhóm vạch. | Plaque `ec_head` thay ≈45.88. **9a (45.68–47.63):** ≈45.98–46.98 (lúc "Đọc ở máy theo") mũi tên đọc từ `Follower` trái lên client nhấp 2 bước; `Follower` trái ít vạch hơn, **vòng đỏ** quanh nhóm vạch cũ ≈46.58 (lúc "có thể ra số cũ"). **9b (47.68–50.70):** ≈47.78 vòng đỏ tắt (fade); ≈48.08–49.08 (lúc "Nhưng nếu thôi ghi mới") `penIcon` đặt xuống (3 bước), mũi tên ghi → `dashedInk`; ≈49.38–50.58 (lúc "sớm muộn mọi bản sẽ khớp") `Follower` trái nhận vạch lần lượt (≈49.58, 49.98, 50.38); mũi tên chép nhấp theo. **9c (50.78–53.36):** ≈50.88 ngoặc đỏ nét đứt `dashedBracket` vẽ ôm ba nhóm vạch ≈51.18; ≈51.68–53.18 (lúc "nhất quán sau cùng — eventual consistency") chip `ec_vi` in ≈51.78. Giữ ≥0.4s tới 53.36. | Plaque `ec_head` ("EVENTUAL" / "CONSISTENCY", 2 dòng 64px, ngoại lệ vì 20 ký tự Alfa rộng >800px); chip `ec_vi` ("nhất quán sau cùng = rồi sẽ khớp"); nhãn `Leader`, `Follower`. Phụ đề `sub_b9a` 45.68–47.63, `sub_b9b` 47.68–50.70, `sub_b9c` 50.78–53.44. **Điểm đỏ: 9a vòng quanh vạch cũ (46.58–47.78) → 9b/9c ngoặc quanh ba nhóm vạch (từ ≈51.18).** | Plaque y 255–400; `Leader` x 340–620, y 470–650; `Follower` x 100–340 và 580–820, y 810–990; vạch trong hộp (`dbBox n`); client x 90–230, y 470–650; chip y 1030–1100 | Woodblock tách mỗi vạch thêm; tick lệch pha ở 9a, đều ở 9c; bút đặt xuống: gỗ nhẹ; ngoặc đỏ: "cộp" trầm; đàn tranh giải nốt (đóng khúc). |
| **B10** (read-your-writes) | 53.66–58.86 | Giữ cây. Hai `Follower` **mờ** (opacity ~35%). **Bà Hai (`baHaiIcon`)**: **mũi tên ghi vào `Leader`** (có `penIcon`), rồi **mũi tên đọc cũng quay về `Leader`** (song song, ngược chiều). Mũi tên đọc tô **đỏ**. | Plaque `ryw_head` thay ≈53.88. ≈54.08–55.58 (lúc "Còn ai vừa ghi thì phải thấy ngay điều mình ghi") hai `Follower` mờ dần (≈54.38); client lớn lên (s×1.2); mũi tên ghi in ≈54.68 + `penIcon`; ≈56.18–57.78 (lúc "read-your-writes. Cách đơn giản") chip `ryw_note` in ≈56.38; ≈57.18–58.58 (lúc "đọc lại ở máy chính") mũi tên đọc từ `Leader` về client in, **đỏ**, nhấp 2 bước ≈57.48 và `checkMark` nét chàm cạnh client ≈58.18. Giữ ≥0.2s tới 58.86. | Plaque `ryw_head` ("READ-YOUR-WRITES", 1 dòng); chip `ryw_note` ("ghi xong → đọc ở Leader"); nhãn `Leader`. Phụ đề `sub_b10a` 53.66–56.05, `sub_b10b` 56.13–58.94. **Điểm đỏ: mũi tên đọc quay lại `Leader` (từ ≈57.18).** | Plaque y 255–400; `Leader` x 340–620, y 470–650; client x 90–230, y 470–650 (mũi tên ghi y≈520, mũi tên đọc y≈600, cùng x 235–335); `Follower` mờ như B9; chip y 1030–1100 | Bút sột; woodblock tick mỗi mũi tên; mũi tên đỏ: "cộp" nhẹ; đàn tranh nốt chọn; sáo kéo ngắn. |
| **B11** (giá) | 59.16–61.56 | Giữ `Leader`; hai `Follower` vẫn mờ. Mũi tên ghi vào `Leader` **có hàng trang giấy dài dần** (`pageLeaf` ×3 → ×7 xếp thành hàng chờ); **khung đỏ** ôm `Leader`. | Plaque `cost_head` thay ≈59.28. ≈59.48–61.08 (lúc "mọi lệnh ghi vẫn dồn vào một máy") hàng trang giấy dài dần 3 bước (≈59.68, 60.18, 60.68); khung đỏ vẽ ≈59.98; chip `cost_note` in ≈60.28. Nhịp ngắn 2.4s: tối đa ba chuyển động như trên (ngoại lệ). | Plaque `cost_head` ("GIÁ"); chip `cost_note` ("leader gánh mọi lệnh ghi"). Phụ đề `sub_b11` 59.16–61.64. **Điểm đỏ: khung quanh `Leader` (từ ≈59.98).** | Plaque y 255–400; `Leader` x 340–620, y 470–650; hàng trang x 100–330, y 500–620 (tiếp nối mũi tên ghi); chip y 1030–1100 | Woodblock tách mỗi trang thêm; giấy chồng; khung đỏ: gỗ trầm "cộp"; đàn tranh nốt nặng. |
| **B12** (khác với làng) | 61.86–69.46 | Cây `Leader` → hai `Follower`. **Mũi tên chép chạy liên tục** (chấm di chuyển 8 fps, **không có Cam**). `Follower` trái: **đồng hồ cát thu nhỏ thành tích tắc**, vẫn **một hạt cát rơi**. `Follower` phải: **quá tải** — chồng `pageHeap` chất trên mũi tên, **đồng hồ cát to trở lại**, **vòng đỏ** quanh nó. | Plaque `differs_head` thay ≈61.98 ("KHÁC VỚI LÀNG"). **12a (61.86–64.60):** ≈62.18–63.98 (lúc "máy chép tự động, thường rất nhanh") chấm chạy liên tục trên hai mũi tên; đồng hồ cát trái thu nhỏ 3 bước (≈62.58, 62.98, 63.38) thành `hourglassTick`; chip `differs_a` ("thường rất nhanh —") in ≈62.78. **12b (64.68–67.30):** ≈64.98–66.58 (lúc "máy theo mà yếu hay quá tải") chồng `pageHeap` chất lên mũi tên phải 3 bước (≈65.18, 65.68, 66.18), chấm chậm lại; đồng hồ cát phải to lên (3 bước); chip `differs_b` ("nhưng không bằng 0,") in ≈65.48; vòng đỏ vẽ ≈66.18. **12c (67.38–69.46):** ≈67.58–69.18 (lúc "nhanh đến mấy cũng chưa phải ngay lập tức") hạt cát ở `Follower` trái nhấp (vòng pulse nét chàm ≈68.18, 68.78); chip `differs_c` ("và có thể tụt xa khi quá tải") in ≈67.98. Giữ ≥0.4s tới 69.46 (kết ở trạng thái chưa khớp, dẫn tới tập sau). | Plaque `differs_head` ("KHÁC VỚI LÀNG", 1 dòng Alfa 64) + chip 3 đoạn `differs_a`, `differs_b`, `differs_c` (serif 44, 2–3 dòng, ghép lại = `differs_note`). Phụ đề `sub_b12a` 61.86–64.60, `sub_b12b` 64.68–67.30, `sub_b12c` 67.38–69.54. **Điểm đỏ: vòng quanh đồng hồ cát lớn của `Follower` quá tải (từ ≈66.18).** | Plaque y 255–400; `Leader` x 340–620, y 470–650; `Follower` x 100–340 / 580–820, y 810–990; đồng hồ cát trái cx≈220, y 700–790 (nhỏ), phải cx≈700, y 680–800 (to); chip y 1030–1250 (3 dòng, in từng đoạn, cùng khối) | Chấm chạy: woodblock tick đều nhanh rồi chậm; chồng giấy: giấy foley; vòng đỏ "cộp" nhẹ; hạt cát: tick nhỏ; đàn tranh nốt chưa giải. |

### Quay lại mặt trước, teaser và đuôi

| Beat | Thời gian | Visual | Chuyển động / camera | Text overlay (biến) | Vị trí | Âm thanh |
|---|---|---|---|---|---|---|
| **B13** (câu kết) | 69.76–73.28 | Mặt trước: **Tờ R (R-B13)**. Ba mái nhà, **ba cuốn sổ cùng một dòng mực** (`ledgerLines` cùng n). **Con dấu đỏ** đóng góc trái-trên. | Lật ngược 2D: collapse 69.40–69.58, mở mặt trước 69.60–69.90. Khoá khung. Cartouche đỏ son in dòng 1 "Chép nhiều bản thì dễ." ≈69.98; dòng 2–3 "Làm cho mọi bản nói cùng một điều mới khó." hiện thêm trong cùng cartouche ≈71.18 (lúc "Làm cho mọi bản nói cùng một điều"); ấn đóng ≈72.38 (scale 1.35→1) ở góc trái-trên. Giữ cartouche tới 73.40, fade ngay trước nhịp 14. | `closing_line` cartouche đỏ son 44px (3 dòng), làm **phụ đề thay thế** cho nhịp này | Cartouche y 1120–1330, x 100–900 (3 dòng; **cách phụ đề y 1340 ≥10px**); tranh ba mái y 450–1080 (thu nhỏ về phía trên); ấn x≈180, y≈330 | Đàn tranh giai điệu đầy; ấn đóng thump + giấy dính; sáo kéo dài; chợ ồn nhẹ trở lại. |
| **B14 teaser** | 73.58–75.74 | **Tờ F.** **Nước dâng tới bậc cửa nhà ông Lành**; **cuốn sổ chính đặt trên chạn cao**. | Trượt phải→trái 0.25s trong gap 73.28–73.58. ≈73.68 plaque `next_ep`; ≈73.88 nhà + chạn + sổ in; ≈74.48–75.58 (lúc "lụt về, nhà ông Lành ngập") nước dâng 3 bước (≈74.58, 74.98, 75.38) tới bậc cửa. Nhịp ngắn 2.16s: tối đa 2 chuyển động. | Plaque `next_ep` ("TẬP SAU" / "Sổ chính ngập nước"); phụ đề `sub_b14` 73.58–75.82 | Plaque y 260–420; nhà x 90–620, y 470–1220; chạn y≈700; sổ ≈ x 280–440, y 560–700 (≥150px, giấy trắng phía sau); nước y 1180–1230; phụ đề y 1340–1460 | Nhạc hẫng: sáo kết ở nốt chưa giải; nước dâng (foley); giấy sột soạt; im dần. |
| **Khoảng lặng / wash** | 75.74–76.34 | Tranh B14 **rút về giấy trắng**. | 75.80–76.28 wash (8 fps): mảng màu rút dần, còn nét đen mờ rồi giấy trắng. Phụ đề `sub_b14` tắt 75.82. Nhạc nhỏ dần, nốt sáo tắt. | — | — | Im lặng gần như hoàn toàn 76.10–76.34. |
| **B15 outro + đuôi** | **76.34–78.66** (VO outro) → hình hết **80.92** (frame 1942) | Giấy trắng, **con ấn đỏ** giữa khung kèm **plaque miễn trừ** (2 dòng: làng hư cấu, giọng TTS) hiện **cùng lúc câu outro được đọc**; phụ đề cháy hiện nguyên văn câu outro ở vị trí phụ đề chuẩn. | Ấn đóng giữa khung (scale 1.35→1) 0–0.2s sau start outro; plaque reveal 0.35s từ **đúng start outro**; giữ tĩnh tới hết đuôi (≥3s). Nhạc: một nốt đàn tranh ngân ≈ +0.36s sau start (thấp hơn VO ~10 dB), tắt dần, **im lặng ~0.7s cuối**. Phụ đề `sub_outro` in tại start outro (reveal 0.2s), giữ tới outro hết + 0.1s rồi fade. Sau khi outro đọc xong còn 2.24s (≥0.8s yêu cầu). | `disclaimer_fiction` + `disclaimer_tts` (hai dòng trong một plaque nhỏ, 44px); `sub_outro` (= `outro_line`) | Ấn y≈760 (cao ≈110px); plaque y 950–1130, x 100–900; phụ đề y 1340–1460 (**không chạm plaque**: cách 210px) | Một nốt đàn tranh ngân, VO outro, sau đó im lặng hoàn toàn. |

## Phụ đề: nguyên văn từng mẩu

Nguyên văn lấy từ `text` trong `vo.json` (khớp script v2 từng ký tự), chỉ cắt ở dấu câu hoặc ranh giới câu. Mốc ≈ ước theo số ký tự; chuẩn hoá bằng căn mốc từ audio trước khi khoá. Ghép các mẩu trong một nhịp ra đúng `text` của nhịp đó. **Mọi mẩu ≤ 66 ký tự, ≤ 2 dòng** ở 44px.

| Id | ≈ Bắt đầu–kết thúc (s) | Nội dung |
|---|---|---|
| `sub_b1a` | 0.00–1.20 | Sáng trả nợ rồi. |
| `sub_b1b` | 1.28–2.62 | Chiều, sổ vẫn bảo còn nợ. |
| `sub_b2a` | 2.78–5.20 | Làng Đình Sinh, năm ấy có một nghìn người. |
| `sub_b2b` | 5.28–8.30 | Sổ nợ giờ có ba bản: nhà ông Lành, ở đình, và nhà cụ Bá. |
| `sub_b3a` | 8.52–10.78 | Lúc ít việc: tối nào Cam cũng chép kịp. |
| `sub_b3b` | 10.86–12.44 | Sáng ra, ba bản như một. |
| `sub_b4a` | 12.66–15.28 | Lúc một nghìn người: trang mới chất thành chồng. |
| `sub_b4b` | 15.36–17.46 | Bản ở đình chậm nửa ngày, có hôm cả ngày. |
| `sub_b5a` | 17.68–19.18 | Bà Hai trả nợ ở nhà ông Lành. |
| `sub_b5b` | 19.26–20.80 | Chiều ra đình tra: vẫn còn nợ. |
| `sub_b5c` | 20.88–23.23 | Người khác thấy thế, ghi luôn vào bản ở đình. |
| `sub_b5d` | 23.30–24.72 | Thế là ba cuốn lệch nhau thật. |
| `sub_b6a` | 24.94–27.23 | Ông Lành ra luật: chỉ sổ chính nhà ông được ghi. |
| `sub_b6b` | 27.33–28.93 | Hai bản kia chép theo, chỉ để tra. |
| `sub_b6c` | 29.03–30.78 | Ai vừa trả nợ thì tra ngay ở sổ chính. |
| `sub_b6d` | 30.88–33.58 | Cái giá: trước nhà ông Lành, hàng người lại dài ra. |
| `sub_b7a` | 33.80–35.78 | Trong hệ thống, khoảng chậm của bản ở đình gọi là |
| `sub_b7b` | 35.86–38.52 | replication lag — độ trễ sao chép. |
| `sub_b8a` | 38.74–41.00 | Luật của ông Lành có tên: leader–follower. |
| `sub_b8b` | 41.08–42.80 | Một máy chính nhận mọi lệnh ghi. |
| `sub_b8c` | 42.88–45.46 | Các máy theo chép lại, và trả lời câu hỏi đọc. |
| `sub_b9a` | 45.68–47.63 | Đọc ở máy theo có thể ra số cũ. |
| `sub_b9b` | 47.68–50.70 | Nhưng nếu thôi ghi mới, sớm muộn mọi bản sẽ khớp: |
| `sub_b9c` | 50.78–53.44 | nhất quán sau cùng — eventual consistency. |
| `sub_b10a` | 53.66–56.05 | Còn ai vừa ghi thì phải thấy ngay điều mình ghi: |
| `sub_b10b` | 56.13–58.94 | read-your-writes. Cách đơn giản: đọc lại ở máy chính. |
| `sub_b11` | 59.16–61.64 | Cái giá: mọi lệnh ghi vẫn dồn vào một máy. |
| `sub_b12a` | 61.86–64.60 | Khác với làng ở chỗ: máy chép tự động, thường rất nhanh. |
| `sub_b12b` | 64.68–67.30 | Nhưng máy theo mà yếu hay quá tải thì vẫn tụt lại xa — |
| `sub_b12c` | 67.38–69.54 | và nhanh đến mấy cũng chưa phải ngay lập tức. |
| B13 | 69.76–73.40 | thay bằng cartouche đỏ son `closing_line` (cùng nguyên văn: "Chép nhiều bản thì dễ. Làm cho mọi bản nói cùng một điều mới khó.") |
| `sub_b14` | 73.58–75.82 | Nhưng rồi… lụt về, nhà ông Lành ngập. |
| `sub_outro` (= `outro_line`) | 76.34–78.76 | Follow kênh và ấn thích để không bỏ lỡ video mới! |

Các mẩu tắt ≥0.08s trước khi mẩu sau in; cột "kết thúc" là mốc giữ lý tưởng, motion-producer thu về `start` mẩu sau − 0.08s khi có chồng. Phụ đề là lớp phủ riêng, không lật cùng tranh. Kiểm ghép: B1 = `b1a`+`b1b`, B2 = `b2a`+`b2b`, B5 = `b5a`…`b5d`, B6 = `b6a`…`b6d`, B7 = `b7a`+`b7b`, v.v. đúng `text` trong `vo.json`. Mẩu ngắn nhất (<1.8s, mốc ước): `sub_b1a` (1.2s, "Sáng trả nợ rồi."), `sub_b3b` (1.6s), `sub_b4b` ok, `sub_b5a` (1.5s), `sub_b6b` (1.6s) — xem #7.

## Bảng biến chữ (tái dùng cho bản EN, tạm dừng)

Thuật ngữ giữ nguyên chính tả gốc trong mọi ngôn ngữ. Chuỗi có " — " tách thành tiêu đề + dòng phụ (tách ở " — " đầu tiên) trừ khi ghi khác. Mũi tên, ✕, ✓, "…", vạch, bút, đồng hồ cát vẽ bằng hình (trừ khi ghi "glyph").

| Khoá | Giá trị VI | Ghi chú |
|---|---|---|
| `hook_text` | Sáng: đã trả · Chiều: "còn nợ" | plaque B1, tách ở " · ": "SÁNG: ĐÃ TRẢ" + `Chiều: "còn nợ"`; script on-screen nhịp 1; `ASSUMPTION` |
| `book_owe` | còn nợ | chữ in trên trang sổ ở đình (B1), serif 700 44px; script nhịp 1 (Visual + on-screen) |
| `village_head` | Làng Đình Sinh · 1.000 người | cartouche B2, tách ở " · ": "LÀNG ĐÌNH SINH" + "1.000 người"; dấu chấm ngăn nghìn (EN: 1,000); script on-screen nhịp 2; `ASSUMPTION` |
| `book_tag3` | 3 bản sổ | chip nhỏ B2; script on-screen nhịp 2; `ASSUMPTION` |
| `head_idle` | Ít việc — ba bản như một | plaque B3; script nhịp 3; `ASSUMPTION` |
| `head_busy` | 1.000 người — bản đình chậm nửa ngày | plaque B4; script nhịp 4; "nửa ngày" là minh hoạ; `ASSUMPTION` |
| `head_conflict` | Ghi ở nhiều nơi → ba sổ lệch nhau | plaque B5, tách ở " → ": "GHI Ở NHIỀU NƠI" + "ba sổ lệch nhau" (mũi tên vẽ hình đứng đầu dòng phụ, không phải glyph); script nhịp 5; `ASSUMPTION` |
| `rule_head` | Chỉ sổ chính được ghi | plaque B6, 2 dòng 64px ("CHỈ SỔ CHÍNH" / "ĐƯỢC GHI"); script nhịp 6; `ASSUMPTION` |
| `rule_read` | 2 bản kia: chỉ để tra | chip B6, serif italic 44; script nhịp 6; `ASSUMPTION` |
| `rule_cost` | Giá: sổ chính gánh nhiều việc | chip B6, serif italic 44; script nhịp 6; `ASSUMPTION` |
| *(biển B6)* | — | **không chữ**: biển nhà ông Lành có hình bút lông, biển đình/nhà cụ Bá có hình con mắt; không có biến chữ |
| `lag_head` | REPLICATION LAG · độ trễ sao chép | plaque B7, tách ở " · ": "REPLICATION LAG" (mono hoa? **Alfa Slab One hoa 64**) + "độ trễ sao chép"; script nhịp 7; `FACT [S2][S1]` |
| `lag_sub` | độ trễ sao chép | chip B7 (nhắc lại dòng phụ khi plaque đã chỉ còn head; bỏ nếu plaque dòng phụ đã hiện); `FACT [S2][S1]` |
| `primary_label` | Primary | nhãn ô B7, mono 44; script nhịp 7 (Visual); `FACT [S2]` |
| `replica_label` | Replica | nhãn ô B7, mono 44; script nhịp 7 (Visual); `FACT [S2]` |
| `lf_head` | leader–follower | plaque B8 ("LEADER–FOLLOWER", Alfa 64, 1 dòng); script nhịp 8; `FACT [S1][S4][S6][S7]` |
| `leader_label` | Leader | nhãn ô B8–B12, mono 44; script nhịp 8, 10 |
| `follower_label` | Follower | nhãn ô B8–B12, mono 44; script nhịp 8 |
| `leader_def` | leader (= primary): nhận ghi | chip B8, mono 44 (1 dòng ≤ 800px); script on-screen nhịp 8; `FACT [S1][S4][S6][S7]` |
| `follower_def` | follower (= replica): chép theo, phục vụ đọc | chip B8, mono 44 + serif 44 (2 dòng); script on-screen nhịp 8; `FACT [S1][S4][S6][S7]` |
| `ec_head` | eventual consistency | plaque B9, 2 dòng 64px ("EVENTUAL" / "CONSISTENCY"); script nhịp 9; `FACT [S5][S8][S3]` |
| `ec_vi` | nhất quán sau cùng = rồi sẽ khớp | chip B9, serif 44; script on-screen nhịp 9 (glossary); `FACT [S5][S8][S3]` |
| `ryw_head` | read-your-writes | plaque B10 ("READ-YOUR-WRITES", Alfa 64, 1 dòng); script nhịp 10; `FACT [S3][S9][S8][S5]` |
| `ryw_note` | ghi xong → đọc ở Leader | chip B10, tách ở " → " (mũi tên glyph hoặc vẽ hình; **kiểm font có U+2192**; nếu không, vẽ hình); script on-screen nhịp 10; "cách đơn giản" = suy luận có nguồn S9, S5 |
| `cost_head` | Giá | plaque B11 ("GIÁ"); script nhịp 11; `FACT [S4][S7]` |
| `cost_note` | leader gánh mọi lệnh ghi | chip B11, mono/serif 44; script on-screen nhịp 11; `FACT [S4][S7]` |
| `differs_head` | Khác với làng | plaque B12, tách ở ":" của `differs_label`; "KHÁC VỚI LÀNG" Alfa 64; script on-screen nhịp 12; `FACT [S2][S1]` |
| `differs_label` | Khác với làng: thường rất nhanh — nhưng không bằng 0, và có thể tụt xa khi quá tải | chuỗi gốc của script on-screen nhịp 12; tách ở ": " đầu → `differs_head` + `differs_note`; **không có tên sản phẩm, không "< 1 giây"** |
| `differs_note` | thường rất nhanh — nhưng không bằng 0, và có thể tụt xa khi quá tải | chip B12, chia 3 đoạn in lần lượt: `differs_a` "thường rất nhanh —", `differs_b` "nhưng không bằng 0,", `differs_c` "và có thể tụt xa khi quá tải" (66 ký tự tổng, ≤3 dòng) |
| `closing_line` | Chép nhiều bản thì dễ. Làm cho mọi bản nói cùng một điều mới khó. | cartouche đỏ son 3 dòng (ngắt: "Chép nhiều bản thì dễ." / "Làm cho mọi bản nói" / "cùng một điều mới khó."); nhãn `OPINION` trong script (câu kết series, đúng về kỹ thuật) |
| `next_ep` | Tập sau: Sổ chính ngập nước | plaque B14, tách ở ": ": "TẬP SAU" + "Sổ chính ngập nước"; script on-screen nhịp 14; `ASSUMPTION` (outline tập 11) |
| `outro_line` = `sub_outro` | Follow kênh và ấn thích để không bỏ lỡ video mới! | phụ đề cháy nguyên văn; lấy từ `series/dinh-sinh/outro.vi.txt`, **không sửa** |
| `disclaimer_fiction` | Làng Đình Sinh là làng hư cấu. | theo `publish-notes.md` |
| `disclaimer_tts` | Giọng đọc được tạo bằng TTS. | |
| `sub_*` | xem bảng phụ đề | đồng bộ với `vo.json` (`text`) |

## Nhân vật và prop dùng

**Nhân vật (`cast.js`):** `baHai` (B1, B5, B6; `baHaiIcon` B5d, B8–B10), `ongLanh` `noLedger` (B5, B6), `cam` / `drawCourier('cam')` (B2 chạy, B3 ngồi, B4 ôm chồng trang; `camIcon` B7), `danNonLa` (B5c, B6). Không gắn tên chữ lên hình. Đã đối chiếu `series/dinh-sinh/cast.md`; bà Hai (yếm đỏ) và Cam (khăn đỏ) không cùng khung; cụ Bá, đội đưa tin Quýt/Dừa/Mít/Na, bác Thiết, chú Tào không xuất hiện.

**Prop có sẵn:** `roofHouse`, `roofDinh`, `bookAlcove`, `pageLeaf`, `moon`, `sunMark`, `miniRoof`, `farRoofs`, `nhaThuBa`, `anThu`, `signBoard`, `thinBook`, `ground9`, `bookInk`, `dbBox`, `ledgerLines`, `dashedBracket`, `dashedInk`, `redLine`, `thickBook`, `slimArrow`, `camIcon`, `qMark`, `checkMark`, `lampInk`, `waterPatch` (nếu màu hợp), `reveal`.

**Prop MỚI cần vẽ:** `receipt` (nếu ds06 không có), `bookBoard`, `baHaiIcon` (nếu ds09 không có), `hourglass` + `hourglassTick`, `penIcon`, `eyeIcon`, `pageHeap`, `queueRow`, `chanCao`, `flood` (nếu `waterPatch` không hợp); tờ tranh S, T, U, F và biến thể R-B2/R-B5/R-B6/R-B13, Tờ D.

## Ghi chú cho motion-producer

- Mọi `start` lấy từ `vo.json` (đã dùng ở bảng "Lưới thời gian"); frame = round(giây × 24). Đặt VO ở frame 0, không đổi tốc độ. Nhịp 14 hết 75.74s (frame 1818); outro 76.34–78.66s; hình hết 80.92s = **frame 1942**.
- **Đuôi bắt buộc:** ấn đỏ + `disclaimer_fiction` + `disclaimer_tts` **hiện đúng lúc** outro bắt đầu, plaque giữ ≥3s, kết thúc hình ≥0.8s sau khi outro đọc xong (2.24s). Phụ đề outro ở vị trí chuẩn (y 1340–1460), plaque ở y 950–1130: **không chồng nhau, không dưới y=1470**. Kiểm trên khung UI TikTok/Reels/Shorts.
- Wash nhịp 14 → giấy trắng nằm trong khoảng lặng 75.74–76.34; không bắt đầu trước khi VO nhịp 14 kết thúc (75.74).
- **Mõ một lần duy nhất** (33.62). Không dùng mõ cho tick, "cộp", biển hạ, ấn đóng.
- **⚠ Sơ đồ mặt sau chỉ được vẽ đúng những gì script nói:**
  - B7: một `Primary`, một `Replica` (bản đình), một mũi tên chép **một chiều**; đồng hồ cát = khoảng chậm. Không đơn vị thời gian, không số.
  - B8: `Leader` nhận ghi (mũi tên ghi duy nhất, chỉ vào `Leader`); hai `Follower` chép một chiều và phục vụ đọc (mũi tên đọc ra từ `Follower`). **Không** mũi tên ghi vào `Follower`, không multi-leader, không "xung đột". Nhãn đổi từ `Primary/Replica` sang `Leader/Follower` **kèm chip `(= primary)`, `(= replica)`** để người xem không tưởng là bốn khái niệm.
  - B9: hiểu "số" bằng vạch. Điều kiện **"nếu thôi ghi mới"** phải thấy trước khi các bản khớp (bút đặt xuống → mũi tên ghi nét đứt → vạch bằng nhau). Không vẽ cảnh "khớp ngay".
  - B10: ghi và đọc cùng đi vào `Leader`. Không nói "cách duy nhất"; chỉ "Cách đơn giản" (VO). Không vẽ ngoại lệ đổi primary (thuộc tập 11–12). Không causal consistency / session.
  - B11: chỉ "mọi lệnh ghi dồn vào một máy" (hàng chờ vào `Leader`). Không vẽ `Leader` hỏng, không failover, không multi-leader.
  - B12: không con số thời gian, không tên sản phẩm, không "bất đồng bộ/đồng bộ" bằng chữ. `Follower` trái nhanh (tích tắc, nhưng **vẫn một hạt cát**); `Follower` phải quá tải (chồng trang + đồng hồ cát to). "Không bằng 0" và "tụt xa khi quá tải" chỉ ở chip.
  - Không thêm số liệu (phần trăm, giây, số lượng máy) ngoài các chuỗi trong bảng biến.
- **⚠ Ý "Cam là điểm lỗi duy nhất"** không có trong script; không hiển thị. Cam chỉ chép trang (B2–B4, B7).
- **Ông Lành (`cast.js`):** dùng `k.opt = { noLedger: true }` để không vẽ cuốn sổ nhỏ vàng trong tay. Sổ chính trên bệ cao phía trên đầu ≥150px, nền giấy trắng.
- **Cam / bà Hai (mảng đỏ):** không cùng khung; B1, B5, B6 chỉ có bà Hai; B2–B4 chỉ có Cam. Gáy đỏ sổ ≥300px cách bà Hai ở B1.
- **Vàng:** kiểm diện tích vàng từng cảnh <12% (mục tiêu <8%). Tập này **không có lửa**, nơi dễ vượt: B3 (halo đèn + dải đất ô dưới), B14 (dải đất + nước nếu tô sai). Nước **không** tô vàng.
- **Biển gỗ B6:** không chữ; chỉ hình bút lông / con mắt (nền giấy trắng, viền chàm, viền đỏ son mảnh, cùng `signBoard`).
- **Hiệu ứng "xuyên giấy" (bài học ds09):** hình mờ xuyên qua chỉ lấy **hình** của tableau B6, không gồm chữ (biển, chip, plaque). Mờ hẳn trước 37.68s.
- Kiểm thử trên điện thoại: xem preview trong khung UI TikTok/Reels/Shorts (phụ đề không bị che, phải/dưới trống).
- Không thêm lời đọc, thuật ngữ, con số hay nhãn kỹ thuật ngoài bảng biến. Phát hiện ý kỹ thuật cần đổi → ghi vào "Vấn đề cần quyết" và báo quay lại fact-check.

## Điểm chưa chắc / cần user hoặc lead xem

1. **Mốc con (≈) là ước theo số ký tự.** Cần căn mốc từ audio (silencedetect + onset), đặc biệt: B5 (6.96s, bốn đoạn, bốn mẩu), B6 (8.24s, bốn đoạn, bốn mẩu), B9 (3 mẩu), B12 (3 mẩu).
2. **Mốc cố định đã chắc:** mọi mốc đầu/cuối nhịp 1–14 và outro đến từ `vo.json`. Đuôi 2.24s do tôi chọn (≥0.8s theo yêu cầu).
3. **Phát âm / nhận dạng.** Chưa đối chiếu `pronunciation.tsv`. QA nghe lại toàn bộ VO, nhất là `replication lag`, `leader–follower` (dấu gạch ngang), `eventual consistency`, `read-your-writes`, "Follow" (outro), nhịp ngắt ở "—" và ":".
4. **Mõ không nằm trong VO.** Script ghi "(tiếng mõ)" ở nhịp 7, VO không đọc. Mõ thêm như SFX 33.62 trong gap 33.50–33.80; lật 2D collapse 33.44–33.62 và mở 33.64–33.94 (phần mở chồng 0.14s đầu VO nhịp 7, không che chữ vì phụ đề là lớp riêng và plaque rơi ≈34.18).
5. **B5 dày:** 6.96s với 4 đoạn (trả nợ → chỉ sổ "còn nợ" → người khác ghi → ba sổ lệch). Mỗi đoạn ngắn (~1.4–2.3s), có wipe. Nếu QA thấy rối: bỏ đoạn 5a (đã có hook B1), hoặc bỏ `baHaiIcon` ở 5d.
6. **B6 dày (8.24s, bốn đoạn, một tờ):** hai nhân vật + hai biển + hàng người. Nếu rối: bỏ `checkMark` 6c, hoặc bỏ chip `rule_read` (VO đã nói "chỉ để tra" và biển con mắt đã hiện).
7. **Phụ đề ngắn hơn quy tắc max(1.8s, nói + 0.6s):** `sub_b1a` (≈1.2s), `sub_b3b` (≈1.6s), `sub_b5a` (≈1.5s), `sub_b6b` (≈1.6s). Mẩu sau thay ngay; QA xác nhận đọc kịp. Ghép `b1a`+`b1b` thành một mẩu 41 ký tự (1 dòng đầy + 1 dòng) **được** nếu muốn: tôi tách vì hai câu thở rời nhau trong VO.
8. **B11 chỉ 2.4s** (hàng chờ dài dần, khung đỏ, chip): ba chuyển động ngắn, ngoại lệ chủ ý. Nếu rối: bỏ khung đỏ, chỉ hàng chờ. **B14 chỉ 2.16s:** 2 chuyển động.
9. **Bố cục B2:** `farRoofs` (dải mái xa) + ba mái + cartouche + chip + Cam trong 5.76s, chật. Nếu rối, bỏ `farRoofs` (ý "một nghìn người" đã ở cartouche).
10. **"Hai con số" bằng vạch:** script visual nhịp 9 nói "hai con số khác nhau"; tôi vẽ bằng vạch (hình), không bằng chữ số, để không đưa số liệu thật nào lên hình. Nếu user muốn chữ số thật trong ô, phải thêm vào script on-screen (quay lại scriptwriter/fact-checker).
11. **`receipt`, `baHaiIcon`, `waterPatch`:** chưa xác nhận có sẵn / màu phù hợp (tôi chưa mở ds06 `video/`, ds09 `main.js`).
12. **Glyph "→"** ở `head_conflict`, `ryw_note`: nếu Noto Serif/Mono OFL thiếu U+2192, vẽ mũi tên bằng hình.
13. **Bảng màu / chuyên gia:** cast chưa được user xem lại; 24 fps chưa xác nhận trên từng nền tảng; safe zone chưa xác minh; chưa có chuyên gia kiểm tra bảng màu (bible §8). Hai điểm từ memory dự án (vàng lan, tách màu) đã áp dụng ở "Quy ước dựng".
14. **Tôi chưa mở `main.js` / `story.js` / `common.js` / `props.js` / `props8.js` / `cast.js` và `video/` của ds05–08**, nên chưa xác nhận API plaque / wash / camera / lật 2D / vài hàm; kế thừa theo ds09.

## Vấn đề cần quyết (để quay lại script/fact-check/TTS hoặc người quyết)

Không sửa script/VO/fact-check. Chỉ ghi nhận:

1. **Biển gỗ B6 không chữ** (quyết định của coordinator): bút lông = ghi, con mắt = chỉ tra. Không còn rủi ro chữ ngoài on-screen.
2. **Nhãn `Primary` / `Replica` ở B7** lấy từ cột Visual nhịp 7 (`Primary` → `Replica`); on-screen nhịp 7 chỉ có `REPLICATION LAG` · độ trễ sao chép. Chữ `Leader` / `Follower` ở B8 dùng on-screen nhịp 8. Chấp nhận như ds09 #6.
3. **"Hai con số" bằng vạch (hình), không chữ số.** Xem "Điểm chưa chắc" #10.
4. **Nhịp 10 là suy luận có nguồn** (fact-check #5): "Cách đơn giản" (không "duy nhất"). Hình B10 chỉ vẽ ghi và đọc cùng vào `Leader`; không vẽ ngoại lệ đổi primary hay session.
5. **Cột thời điểm của script (~87–90s)** lệch so với VO thật (nhịp 14 hết 75.74s). Đã bỏ; không phải lỗi nội dung.
6. **Thời lượng:** phần kể 75.74s, trong khoảng 70–90s của bible §6; tổng hình 80.92s (frame 1942), trong 30–90s (`docs/04`).

## Metadata đăng bài (nháp)

> `publisher-prep` hoàn thiện thành `publish.md`. Không clickbait; chỉ hứa điều video có (replication lag; leader–follower; eventual consistency; read-your-writes; cái giá leader gánh mọi lệnh ghi; thường rất nhanh nhưng không bằng 0 và có thể tụt xa khi quá tải). Chỉ bản VI (EN tạm dừng). Không nêu công ty / sản phẩm cụ thể. **Không nêu con số thời gian.** Hashtag viết không dấu (theo ds05–ds09).

- **Tiêu đề (≈84 ký tự):** Bà Hai trả nợ rồi, sổ vẫn bảo còn nợ — replication lag (Chuyện làng Đình Sinh #10)
  - Ngắn hơn nếu cần: `Trả nợ rồi mà sổ vẫn bảo còn nợ — replication lag`
- **Mô tả:**
  ```
  Bà Hai trả nợ ở nhà ông Lành. Chiều ra đình tra sổ: vẫn còn nợ. Làng Đình Sinh có một nghìn người, sổ nợ có ba bản (nhà ông Lành, ở đình, nhà cụ Bá). Lúc ít việc, tối nào Cam cũng chép kịp. Lúc đông việc, trang mới chất thành chồng, bản ở đình chậm nửa ngày, có hôm cả ngày. Rồi có người ghi thẳng vào bản ở đình, và ba cuốn lệch nhau thật. Ông Lành ra luật: chỉ sổ chính nhà ông được ghi, hai bản kia chép theo, chỉ để tra. Cái giá: hàng người trước nhà ông Lành dài ra.
  Trong hệ thống, khoảng chậm của bản chép gọi là replication lag (độ trễ sao chép). Luật của ông Lành gọi là leader–follower: leader (= primary) nhận mọi lệnh ghi; follower (= replica) chép lại và trả lời câu hỏi đọc. Đọc ở máy theo có thể ra số cũ; nhưng nếu thôi ghi mới, sớm muộn mọi bản sẽ khớp: nhất quán sau cùng (eventual consistency). Còn ai vừa ghi thì phải thấy ngay điều mình ghi: read-your-writes; cách đơn giản là đọc lại ở máy chính. Cái giá: mọi lệnh ghi vẫn dồn vào một máy. Khác với làng: máy chép tự động, thường rất nhanh, nhưng máy theo mà yếu hay quá tải thì vẫn tụt lại xa, và nhanh đến mấy cũng chưa phải ngay lập tức.
  Chuyện làng Đình Sinh, tập 10/30.

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
  ```
- **Hashtag:** #chuyenlangdinhsinh #replicationlag #leaderfollower #systemdesign #kysuphanmem #hocit
- **Ghi chú nền tảng:** Facebook Reels bật khai báo AI; TikTok bật nhãn AI cho tới khi xác minh; YouTube Shorts không bắt buộc theo tiêu chí hiện tại, trả lời trung thực nếu Studio hỏi về giọng tổng hợp. Con người đăng, agent không tự đăng. Phụ đề/SRT phải có câu outro. Câu chốt kênh đã có trong lời đọc, không lặp lại trong caption.
- **Nguồn (để mô tả/bình luận ghim nếu cần):** S1–S9 (chi tiết ở `research/sources.md`; fact-check v1 đã đối chiếu nguyên văn, re-check v2 bổ sung S9 Brewer 2012). Mô tả không nêu tên nhà cung cấp hay sản phẩm; tên nhà xuất bản tài liệu chỉ xuất hiện ở dòng "Nguồn" trong `publish.md`, và có thể bỏ nếu kênh không muốn nêu.
- **Ảnh bìa / thumbnail:** khung 0.1s là nét đen (theo thiết kế); chọn bìa thủ công ở khoảng **1.5s** (plaque "SÁNG: ĐÃ TRẢ / Chiều: \"còn nợ\"", bà Hai giơ biên nhận, sổ "còn nợ").
- **Minh hoạ/hư cấu (không phải số liệu thật):** "một nghìn người", "nửa ngày", "cả ngày", ba bản sổ, ông Lành, cụ Bá, Cam, bà Hai (ASSUMPTION). Câu kết "Chép nhiều bản thì dễ. Làm cho mọi bản nói cùng một điều mới khó." là `OPINION` (câu kết series).

## Lịch sử sửa
- **v1 (2026-10-27)** — bản đầu theo `script.vi.md` v2 và `vo.json` cũ (14 nhịp, chưa có outro, mốc outro tạm).
- **v2 (2026-10-27)** — theo `script.vi.md` v2.1 ("Trong hệ thống") và `vo.json` mới (15 nhịp, có outro, total 78.98s): nhịp 8–15 dịch sớm 0.48s; outro 76.66–78.98; hình hết 81.22s = frame 1949; mõ vẫn 33.94 (frame 815); lật về mặt trước ở gap 69.78–70.08; bỏ mốc tạm; biển B6 không chữ (bút lông / con mắt).
