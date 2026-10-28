# Storyboard — 2026-014-ds14-cuon-so-day-qua

- **Tập:** ds14 "Cuốn sổ dày quá" (tập 14/30) · `script.vi.md` **v2.3** · fact-check `passed` (re-check v2.3, 2026-10-28). Chỉ bản **vi** (bản EN tạm dừng), nhưng mọi chữ vẫn là biến để sau này localize.
- **Công cụ chính:** `lemo-opuscar`, style `dong-ho` (`brand/styles/dong-ho/`), 1080×1920, **24 fps**. Lý do: một style cho cả mùa (`docs/06-tooling.md`); dùng lại engine, bộ nhân vật và props ds01–13. Cấu trúc như ds13: mặt trước (chuyện làng, B1–B6) → **lật 2D sang mặt sau Engineering** (B7–B12, mực chàm, một điểm đỏ) → lật về mặt trước (B13, câu kết) → teaser (B14) → đuôi (B15: disclaimer + outro). Hyperframes/Remotion: không dùng, không có block registry.
- **Thời lượng — dựng từ `vo.json`** (voice Thanh Bình, gap 0.3s, `total` 81.38s): 14 nhịp + nhịp `outro` (nhịp 15 trong file). Nhịp 14 hết **78.46s**; gap 0.6s; outro bắt đầu **79.06s**, dài 2.32s, hết **81.38s = `total`**. Đuôi thêm **2.38s** → hình hết **83.76s = frame 2010**. Đã đối chiếu `start + duration + 0.3 = start nhịp sau` cho nhịp 1–13 (2.64→2.94; 10.06→10.36; 13.48→13.78; 16.50→16.80; 22.40→22.70; 34.62→34.92; 42.28→42.58; 45.86→46.16; 51.92→52.22; 57.90→58.20; 65.00→65.30; 71.14→71.44; 75.52→75.82) và `78.46 + 0.6 = 79.06` cho outro. Nhịp 1–14 `text` trong `vo.json` khớp từng ký tự với script v2.3. **Cột thời điểm của script (kết ở 90s) bị bỏ** vì lệch VO thật (VO ngắn hơn ~8s).
- **Mõ chỉ một lần**, lúc lật sang mặt sau, trong gap nhịp 6→7 (34.62–34.92): **34.74s = frame 834** (bible §8). Mọi tick/cộp/đóng dấu dùng woodblock/foley, không dùng mõ. Script ghi "(tiếng mõ)" ở nhịp 7 nhưng VO không đọc → mõ là SFX thêm ở gap.
- **Nhạc / SFX:** đàn tranh (mẫu thật, CC0), sáo (flute thay thế, không phải sáo trúc thật), woodblock, chiêng nhỏ, foley giấy/gỗ/bút lông/bước chân/đám đông/ấn đóng/quạt. Không nhạc có bản quyền; ghi license từng mẫu vào `assets/LICENSES.md` của tập (khuôn ds05–13). Mix: nhạc thấp hơn VO ~8 dB, ambience ~4 dB, −14 LUFS, true peak ≤ −1 dBTP.
- **Giọng đọc:** TTS VieNeu-TTS v3 Turbo, Thanh Bình. Đặt VO tại 0.00s; không cắt, không giãn. `tts_text` = `text` ở cả 15 nhịp (không có cách đọc thay thế).
- **Nhãn bắt buộc:** `disclaimer_fiction` + `disclaimer_tts` hiện **cùng lúc** câu outro bắt đầu (79.06s). Chân mô tả đầy đủ theo `series/dinh-sinh/publish-notes.md`.
- **Câu outro cố định (bible §5):** "Follow kênh và ấn thích để không bỏ lỡ video mới!" Phụ đề cháy hiện **nguyên văn** (biến `outro_line` = `sub_outro`), khớp từng ký tự với `text` nhịp 15 trong `vo.json`. Outro nằm **sau teaser**.
- **Ràng buộc đã áp dụng (từ phản hồi của user):**
  1. **Không để vàng phủ khắp.** Vàng chỉ ở: dải đất hẹp y 1235–1295 (`ground9`), nón lá của người dân (`danNonLa`), áo `giuSoBa`, túi Cam, ngọn lửa đèn nhỏ (`lampInk` tắt halo). **Không vàng:** nhà, đình, bàn, sổ, biển, quạt, bao, mặt sau. Ước tính <4% diện tích khung mỗi cảnh; motion-producer đo từng cảnh (mục tiêu <8%).
  2. **Tách màu theo vai:** nhân vật = màu khoá `cast.js`; đạo cụ = chàm + giấy + teal nhạt + đỏ son tiết chế; nền = giấy trắng + dải đất.
  3. **Cam** chỉ xuất hiện ở **B6** (người đưa tin chạy năm ngả). **Cam không có trong teaser B14** (script không nhắc). Ở B6, Cam đứng trước giấy trắng, s≥0.5, không có vật đỏ nào trong bán kính 150px quanh đầu (gáy sổ, ấn, vòng đỏ).
  4. **Teaser B14:** người giữ sổ xóm Chợ bị vây kín (đầu và vai nhô lên trên đám đông, áo đen–cổ trắng, đầu hói: nhận ra ngay), **bốn người giữ sổ kia ngồi quạt** (mỗi người một màu áo/kiểu đầu khác nhau, mỗi người ≥ 200px cao).
  5. **Người giữ sổ chính (B1–B2, B3–B5) là người giữ sổ ở đình (`giuSoDinh`), không phải ông Lành.** Ông Lành (`ongLanh`, áo đỏ) **đứng cạnh** ở B1; ở B6 là người "tách sổ".
  6. **Chỉ tiếng Việt.** 7. **Không thêm khẳng định ngoài script:** mọi chữ trên hình lấy từ cột on-screen/Visual/VO của script (bảng biến cuối file).

## Tái dùng và dựng mới

**Đã mở và đối chiếu thật (phiên này):** `brand/styles/dong-ho/demo/cast.js` (toàn bộ), `brand/styles/dong-ho/cast-sheet-4.jpg` (năm người giữ sổ), `episodes/2026-013-ds13-duong-dut-giua-hai-xom/video/props13.js`, `props8.js`, `props9.js`, `props10.js`, `props11.js` (toàn bộ), 140 dòng đầu `video/main.js` ds13, `storyboard.md` ds13, `series/dinh-sinh/cast.md`, `bible.md`, `outline.md`, `publish-notes.md`, `research/sources.md`. **Chưa mở:** `print.js`, `kit.js`, `common.js`, `front.js`, `back.js`, `story.js`, `props.js`, `props4.js`, `props7.js` (tên `thickPoly`, `dotRow` lấy từ `import` trong `props13.js`, chữ ký lấy từ chỗ gọi), `pronunciation.tsv`. Không có `storyboard.md` của ds12 để đối chiếu cách ds12 vẽ năm người giữ sổ.

**Tái dùng — đã thấy chữ ký trong file thật:**
- `cast.js`: `CAST.giuSoDinh` (người giữ sổ đình; B1–B5, B14), `CAST.giuSoBa`, `CAST.giuSoHai`, `CAST.giuSoNam`, `CAST.ongLanh` (`k.opt = { noLedger:true, robe:'R', sleeve:'R' }` hoặc `{ robe:'R', sleeve:'R', book:'teal', pose:'raise' }`), `CAST.danNonLa` (qua `queueRow`), `drawCourier('cam', k, cx, by, s, dir, 'run')`. Người giữ sổ nhận `k.opt = { pose: 'hold'|'raise'|'shake'|'point', noBook }`.
- `props8.js`: `thickBook(k,cx,cy,s,w,h)` (cho phép w, h tuỳ ý: dùng bản **dẹt dày** 300×190 ở B1), `slimArrow`, `serverBox`, `lampInk(k,cx,by,s,P,halo)` (đặt `halo=false`: chỉ còn ngọn lửa nhỏ).
- `props9.js`: `thinBook`, `roofHouse(k,cx,y0,y1,w,ledgeY,{tree})`, `roofDinh`, `bookAlcove`, `anThu`, `bookInk`, `dbBox(k,x0,y0,x1,y1,{state,n,icon})`, `dashedBracket` (khung đỏ), `dashedGhostArrow`, `dashedInk`, `redLine`, `ground9(k,top,seed)`, `sunMark`, `pageLeaf`, `miniRoof`.
- `props10.js`: `queueRow(k,x0,by,s,n,gap,dir,P)`, `hourglass(k,cx,cy,s,sand)`, `penIcon`, `eyeIcon`, `pageHeap(k,cx,yBot,h,w)`, `ledgerBox(k,x0,y0,x1,y1,{state,n})`, `miniHouse`, `arrow10`, `redArrow`, `pageLeaf10`, `signBoard10`, `sun10`, `moon10`, `farRoofs10`.
- `props11.js`: `stakes(k,x0,n,step,topY,footY,W)` (luỹ tre), `gatePosts(k,cx,gap,topY,footY)` (cổng làng gạch), `inkBar`, `dots11`, `timeoutDial` (không dùng).
- `props13.js`: `dashedRect13`, `panel13`, `redRing13(k,cx,cy,rx,ry,f,w)`, `xMark13`, `doiChieu13`, `tallyBars13`, `iconBanDuLieu13`, `celCAP13(...,'lit')`.
- Cartouche phụ đề, plaque `X — Y`, cartouche đỏ son, con ấn (`drawStamp`), plaque miễn trừ, wash, lật 2D mặt trước ↔ mặt sau: lấy từ `main.js`/`story.js` của ds13 (chưa đọc hết, xem "Điểm chưa chắc" #12).

**Dựng MỚI cho ds14 (`video/props14.js`; vẽ bằng kit, không chữ trong hình):**
1. **`banNgoi14(k,x0,x1,top,ground)`** — bàn có **mặt trước kín** (`shape` không tô, vài nét ván) để người giữ sổ đứng sau bàn che nửa thân dưới → đọc là "ngồi" (xem #3). Không vàng.
2. **`quat14(k,cx,cy,s,ph)`** — quạt nan tròn có cán, 2 pha (8 fps) lắc trái–phải. Vị trí tay (pose `raise`): thế giới = `cx + dir·104·wx·s·tall`, `by − 344·s·tall` (`giuSoBa`: wx .92, tall 1.05; `giuSoNam`: wx 1.12, tall .9; còn lại 1).
3. **`chenTra14(k,cx,by,s,P)`** — chén trà + ba nét hơi (8 fps), dùng ở B3.
4. **`dongNguoi14(k,list)`** — đám đông vây: nhận danh sách `(x, by, s, dir)`, vẽ **lùi từ sau ra trước** bằng `CAST.danNonLa.draw` với `k.opt = {}` (cách `queueRow` đã làm). Dùng ở B14.
5. Tờ tranh mới: **Tờ H** (hook), **Tờ S2** (sổ chính + bản chép), **Tờ N3/N4/N5** (ba mốc 1.000/3.000/5.000), **Tờ S1/S2'** (tách sổ, năm xóm), **Tờ K** (câu kết), **Tờ T** (teaser), **Tờ B** (mặt sau). Mặt sau chỉ ghép từ prop có sẵn.

## Quy ước dựng (giữ như ds01–13)

**Safe zone:** trên 250px, dưới 450px (chữ/khung chính không xuống dưới y=1470), phải 180px (không đặt gì quan trọng ở x>900), trái 60px. Cột chữ an toàn **x 100–900**.

```
y=0    ┌──────────────────────────────┐
       │ (UI nền tảng, bỏ trống)      │
y=250  ├──────────────────────────────┤
       │ PLAQUE TIÊU ĐỀ  y 260–420    │
y=450  │ TRANH / SƠ ĐỒ   y 450–1320   │
y=1320 │                              │
y=1340 │ PHỤ ĐỀ cartouche y 1340–1460 │  tâm ≤ y 1400, rộng ≤ 800
y=1470 ├──────────────────────────────┤
       │ (UI nền tảng, bỏ trống)      │
y=1920 └──────────────────────────────┘
```

- **Phụ đề cháy:** cartouche kem `#f4eed9`, viền đôi, ấn đỏ nhỏ bên trái, Noto Serif 600 **44px** (≈33 ký tự/dòng, tối đa 2 dòng, ≤66 ký tự/mẩu). Chữ **nguyên văn `text`** trong `vo.json`, chỉ cắt ở dấu câu. Reveal mask 0.3s; tắt mẩu cũ ≥0.08s trước khi in mẩu mới. Phụ đề là lớp phủ riêng, không lật cùng tờ tranh.
- **Plaque đầu nhịp (`X — Y`)**: tách ở dấu ngăn **đầu tiên** (" — ", " · ", ": ", " → "); phần đầu Alfa Slab One hoa 64px, phần sau Noto Serif 700 44px; 1 dòng đầu + 1 dòng phụ (≤33 ký tự). Plaque mới thay plaque cũ tại y 260–420. Ấn nhỏ "đóng" (1.35→1 trong 0.2s) khi plaque đầu tiên của một cảnh hiện.
- **Chữ thuật ngữ (mặt sau):** `sharding`, `partitioning`, `shard`, `partition key`, `scale out`, `cross-shard query`, `replica`, `Database` bằng Noto Sans Mono (OFL), giải nghĩa bằng Noto Serif 44px. Mọi chữ tối thiểu 44px.
- **Chuyển cảnh nằm trong gap 0.3s** (nhịp 14 → outro: gap 0.6s dành cho wash về giấy trắng).
- **Nhịp chuyển động:** nhân vật 8 fps (bước 3 frame), camera 24 fps. Phần lớn khung tĩnh, mỗi cảnh 1–2 chuyển động nhỏ.
- **Thứ tự năm xóm cố định, trái → phải** (khớp VO nhịp 6): **Đông, Đoài, Chợ, Bến, Thượng**. Tâm cột: 175, 335, 495, 655, 815 (mặt trước); 130, 270, 410, 550, 690 (mặt sau, ô thứ sáu ở 830).
- **Người giữ sổ của năm xóm** (lựa chọn của storyboarder, xem #1): **Đông = `giuSoNam`, Đoài = `giuSoHai`, Chợ = `giuSoDinh`, Bến = `giuSoBa`, Thượng = `ongLanh`.** Chợ = áo đen để nổi trước đám đông nón lá và áo chàm; không dùng `giuSoBa` (áo vàng lẫn nón vàng) hay `giuSoNam` (áo chàm lẫn người dân).
- **Không lồng chữ vào hình:** mọi chữ là biến. Mũi tên, ✕, ≠, =, vạch, đồng hồ, ấn là **hình vẽ**.
- **Chữ/số được phép trên hình** (đều có trong script ở on-screen/Visual/VO): `5.000 người`, `1 cuốn sổ`, `1 người ghi`, `Làng Đình Sinh · 5.000 người`, `bản chép: tra`, `1 sổ chính: mọi việc ghi`, `1.000 người — xong trước trưa`, `3.000 người — làm tới tối`, `5.000 người — chờ nửa buổi`, `không phải vì sổ dày — vì một người phải ghi việc của cả làng`, `5 xóm → 5 cuốn sổ, 5 người giữ`, tên năm xóm, `biết xóm → biết sổ`, `Giá: hỏi cả làng = hỏi cả 5`, `SHARDING`, `chia mảnh dữ liệu`, `(còn gọi: partitioning)`, `Database`, `SHARD`, `cùng cấu trúc, khác dữ liệu`, `PARTITION KEY`, `tên xóm`, `Xóm Bến`, `khoá → đúng shard`, `mỗi shard gánh một phần việc`, `thêm shard = scale out`, `(khoá phải đủ nhiều giá trị để chia)`, `CROSS-SHARD QUERY`, `phải chờ shard chậm nhất`, `KHÁC VỚI LÀNG`, `shard ≠ bản sao (replica)`, `mỗi shard cần bản sao riêng`, câu kết, `Tập sau: Xóm Chợ quá đông`. Số bao, số vạch, số người trong hàng là **hình**, không đếm bằng chữ số.
- **Lật sang mặt sau / về mặt trước:** lật phẳng 2D (co `scaleX` 1→0 rồi mở mặt sau phản chiếu), đúng STYLE §6.

## Lưới thời gian (theo `vo.json`; frame = round(giây × 24))

| Nhịp | VO bắt đầu | VO kết thúc | Frame bắt đầu | Frame kết thúc |
|---|---|---|---|---|
| B1 | 0.00 | 2.64 | 0 | 63 |
| B2 | 2.94 | 10.06 | 71 | 241 |
| B3 | 10.36 | 13.48 | 249 | 324 |
| B4 | 13.78 | 16.50 | 331 | 396 |
| B5 | 16.80 | 22.40 | 403 | 538 |
| B6 | 22.70 | 34.62 | 545 | 831 |
| B7 | 34.92 | 42.28 | 838 | 1015 |
| B8 | 42.58 | 45.86 | 1022 | 1101 |
| B9 | 46.16 | 51.92 | 1108 | 1246 |
| B10 | 52.22 | 57.90 | 1253 | 1390 |
| B11 | 58.20 | 65.00 | 1397 | 1560 |
| B12 | 65.30 | 71.14 | 1567 | 1707 |
| B13 | 71.44 | 75.52 | 1715 | 1812 |
| B14 teaser | 75.82 | 78.46 | 1820 | 1883 |
| *(wash)* | 78.46 | 79.06 | 1883 | 1897 |
| **B15 outro** + đuôi | **79.06** | 81.38 (hình hết **83.76**) | **1897** | 1953 (hình hết **2010**) |

B1–B6 **mặt trước**; **lật ở gap B6 → B7** (gap 34.62–34.92; collapse 34.56–34.74, **mõ 34.74 = frame 834**, mở 34.76–35.06); B7–B12 **mặt sau**; **lật về ở gap B12 → B13** (gap 71.14–71.44; collapse 71.08–71.26, mở 71.28–71.58); B13 mặt trước; trượt phải→trái 75.52–75.82 sang B14; wash về giấy trắng 78.52–79.00; B15 = giấy trắng + ấn + plaque. **Tổng 2010 frame (83.76s).** B1–B14 khớp số nhịp trong `vo.json`/script; B15 = nhịp `outro`.

## Các tờ tranh mặt trước

Quy ước chung: dải đất vàng hẹp y 1235–1295 (`ground9`); đạo cụ chàm + giấy + teal nhạt; viền đỏ son mảnh tiết chế. Giả định kỹ thuật: `shape` không tô che được nét phía sau (suy từ `queueRow` vẽ lùi từ sau ra trước).

| Tờ | Dùng ở | Bố cục |
|---|---|---|
| **Tờ H** (hook) | B1 | Sau: `roofDinh(k,330,480,570,520,960)` (x ≈ 70–590, trụ xuống bậc y 960–986). Trên bậc: sổ chính **dẹt dày** `thickBook(k,350,858,1,300,190)` (cao ≈190, rộng 300) cao hơn đầu người. **Người giữ sổ đình** `giuSoDinh` s≈0.6 cx≈160, chân y≈1020, quay phải, đứng **sau bậc**, nhỏ bé cạnh cuốn sổ. **Ông Lành** (`k.opt={noLedger:true,robe:'R',sleeve:'R'}`) s≈0.7 cx≈650, chân y≈1020, cách người giữ sổ ≥ 400px, quay trái. **Hàng người ngoài cửa:** `queueRow(k,90,1245,.5,8,100,-1)` phía trước (x 90–790). Dải đất y 1235–1295. Không Cam. |
| **Tờ S2** (sổ chính + bản chép) | B2 | Trái x 70–330: ba `thinBook` s≈0.85 xếp dọc (cy 560/690/820), cạnh mỗi cuốn một `eyeIcon` s≈0.35 (chỉ để xem). Phải x 400–880: sổ chính `thickBook` s≈1.0 (cx 640, cy 760, gáy đỏ) + `penIcon` s≈1.0 phía trên (640, 590). Phía dưới 5 `pageLeaf10` (y≈1080, x 440–840) và 5 `slimArrow` từ lá giấy lên đáy sổ chính. `giuSoDinh` s≈0.5 cx≈840, chân y≈1000. Chip y 920–1010 (trái) và 1130–1230 (phải). |
| **Tờ N3** (hồi tưởng) | B3 | Khung đứt `dashedRect13` x 70–900, y 450–1290 (hồi tưởng). Bàn `anThu(k,200,620,1000,1240)`; sổ mỏng `thinBook` s≈0.9 trên bàn; `penIcon` nằm ngang cạnh sổ (ang 0, gác bút); `chenTra14` cạnh tay; `giuSoDinh` s≈0.75 cx≈410, chân y≈1160 (bàn che nửa thân dưới), `k.opt={pose:'hold'}`. `sun10(k,200,560,46)` ở cao (trước trưa). Chồng giấy thấp `pageHeap(k,760,1230,44)`. |
| **Tờ N4** | B4 | Như N3, không khung đứt. `thickBook` s≈0.7 (cuốn dày vừa) trên bàn; `pageHeap(k,760,1230,154)` cao dần (3 bước); `lampInk(k,500,1000,.7,P,false)` đèn dầu thắp (ngọn lửa nhỏ, không halo); `sun10` vẫn ở trời (thắp sớm). |
| **Tờ N5** | B5 | Sau: cổng làng `gatePosts(k,800,150,700,940)` (x 725–875), luỹ tre `stakes(k,380,10,50,880,1000,14)`. Trái: `roofDinh` nhỏ + `giuSoDinh` + sổ dày như Tờ H (thu 0.7). Hàng người **uốn**: hàng gần `queueRow(k,340,1245,.5,7,80,-1)` (x 340–820) và hàng xa `queueRow(k,500,1085,.36,5,66,-1)` nối tới cổng. `hourglass(k,200,540,.8,1)` cạnh sổ (chờ). `sun10(k,540,520,44)` ở đỉnh (nửa buổi). |
| **Tờ S1** (tách sổ) | B6a | Trái: **ông Lành** `k.opt={robe:'R',sleeve:'R',book:'teal',pose:'raise'}` s≈0.75 cx≈220, chân y≈1000. Giữa–phải: sổ lớn `thickBook` s≈1.4 (cx 600, cy 760). Bốn nét đứt dọc `dashedInk` cắt qua sổ; sổ rã thành **năm `thinBook`** trượt xuống hàng y≈1000. |
| **Tờ S2'** (năm xóm) | B6b–e | **Hàng R:** năm `roofHouse(k,cx,470,545,150,690)` tại 175/335/495/655/815; `banNgoi14` mặt trước kín y 690–860; sau bàn người giữ sổ (mục "Người giữ sổ của năm xóm") s≈0.55, chân y≈860; `thinBook` s≈0.6 trên mặt bàn. Dưới hàng R (y 880–1300): hàng chip tên xóm y 890–940; `dotRow` đường chạy y≈1085; chỗ cho chip `route_chip` và `cost_chip` (y 1190–1290). Cam `drawCourier('cam',…,'run')` s≈0.5, chân y≈1085, trước giấy trắng. Dải đất y 1235–1295. |
| **Tờ K** (câu kết) | B13 | **Hàng R** như S2' (cùng toạ độ), mỗi bàn có **1–2 dân** `queueRow(k,cx+45,960,.3,2,40,-1)` (hàng ngắn). Con ấn series ≤70px ở góc trái–trên (180, 330). Cartouche đỏ son y 1070–1330 (4 dòng). |
| **Tờ T** (teaser) | B14 | **Bốn người giữ sổ ngồi quạt** ở bốn nhà trong hàng R (cx 175, 335, 655, 815; bỏ nhà giữa): `Đông` giuSoNam, `Đoài` giuSoHai (hướng phải), `Bến` giuSoBa, `Thượng` ongLanh (hướng trái), s≈0.55, `k.opt={pose:'raise'}`, quạt `quat14` ở tay giơ, bàn `banNgoi14` che nửa thân. **Giữa dưới:** người giữ sổ xóm Chợ `giuSoDinh` s≈0.85 cx≈495, chân y≈1170, ôm sổ; **đám đông vây** `dongNguoi14`: ≥12 người s≈0.5 ở ba lớp chân y≈1130/1190/1250, chặn từ hông trở xuống, đầu + vai + sổ của người giữ sổ nhô lên trên. Dải đất y 1235–1295. Không Cam. |
| **Tờ B** (mặt sau) | B7–B12 | Xem mục "Mặt sau". |

## Beats

Cột "Thời gian" = mốc VO. "Biến" là khoá trong bảng biến cuối file. Mọi mốc ≈ trong nhịp là ước theo số âm tiết (`vo.json` chỉ có mốc theo nhịp; mốc đầu/cuối nhịp là **chính xác**).

### Mặt trước — chuyện làng

| Beat | Thời gian | Visual | Chuyển động / camera | Text overlay (biến) | Vị trí | Âm thanh |
|---|---|---|---|---|---|---|
| **B1 hook** | 0.00–2.64 | **Tờ H.** Tắt tiếng vẫn hiểu: **người giữ sổ đình nhỏ bé cạnh cuốn sổ chính dày như cái gối, ông Lành đứng cạnh, hàng người chờ ngoài cửa.** Khung 0 đã đủ ba thứ để thumbnail đọc được. | Khối màu vào 0.0–0.5s. Camera đẩy chậm 100→104%. ≈0.1 plaque rơi; ≈0.3–1.4 hàng người thêm người (3 → 8, 8 fps, không đếm). Hook: chuyển động ngắn. | Plaque `hook_head` ("5.000 NGƯỜI" Alfa 64 + "1 cuốn sổ · 1 người ghi" 44); phụ đề `sub_b1` 0.00–2.72. | Plaque y 260–420; sổ cx≈350, cy≈858; `giuSoDinh` cx≈160; ông Lành cx≈650; hàng người y≈1245; phụ đề y 1340–1460 | Mở im lặng 0.0–0.1 rồi một nốt đàn tranh; gió, tiếng người xôn xao; tick nhẹ (woodblock, **không mõ**). |
| **B2** | 2.94–10.06 | **Tờ S2.** Sổ chính (gáy đỏ, dày cộp) bên phải, **ba bản chép** mỏng bên trái, mỗi bản có **con mắt** (chỉ để xem). Từ dưới, năm lá giấy gửi lên sổ chính (**mọi việc ghi dồn về đây**), `penIcon` phía trên; một người giữ sổ nhỏ cạnh. | Cắt từ B1 trong gap. ≈3.0 cartouche `village_head`; ≈5.3–6.9 (lúc "Các bản chép đỡ được việc tra") ba bản chép in lần lượt, mắt in sau, chip `chip_replica` ≈6.6; ≈7.1–9.9 (lúc "mọi việc ghi vẫn dồn về một sổ chính") năm mũi tên in lần lượt (≈7.3, 7.6, 7.9, 8.2, 8.5) rồi sổ chính "nặng" xuống một nấc nhỏ ≈8.8; chip `chip_main` ≈8.9. Giữ tableau ≥0.4s. **Dày** (7.1s): xem #8. | Cartouche `village_head` ("LÀNG ĐÌNH SINH" Alfa 64 + "5.000 người"); chip `chip_replica`, `chip_main`; phụ đề `sub_b2a` 2.94–5.20, `sub_b2b` 5.28–6.94, `sub_b2c` 7.02–10.14. | Cartouche y 260–420; bản chép x 70–330; sổ chính x 505–775; chip y 920–1010 và 1130–1230 | Gió luỹ tre; đàn tranh ostinato nhẹ; mũi tên vào sổ: tick đều (woodblock); sổ nặng xuống: "cộp" trầm. |
| **B3** | 10.36–13.48 | **Tờ N3** (hồi tưởng, khung đứt). Người giữ sổ gác bút, bưng chén trà bên bàn; sổ **mỏng**; chồng giấy thấp; mặt trời cao. Tông ấm, chậm. | Cắt trong gap 10.06–10.36 (wash 0.25s). ≈10.45 plaque `m1_head`; ≈10.7–11.8 hơi trà bay (3 pha, 8 fps); ≈12.0–13.2 (lúc "xong trước trưa") bút lăn nhẹ ra mép bàn (2 bước). | Plaque `m1_head` ("1.000 NGƯỜI" Alfa 64 + "xong trước trưa" 44); phụ đề `sub_b3` 10.36–13.56. | Plaque y 260–420; bàn x 200–620; mặt trời (200, 560); giấy x 700–820 | Nhạc chậm hơn; chén đặt xuống: "cộc" nhỏ; bút lông. |
| **B4** | 13.78–16.50 | **Tờ N4.** Sổ dày lên; **chồng giấy chờ ghi cao dần**; đèn dầu đã thắp, trời vẫn chưa tối. | Cắt trong gap. ≈13.85 plaque; ≈14.2–15.6 chồng giấy cao thêm 3 bước (44 → 88 → 154, đều tay); ≈15.0 ngọn đèn bật (2 pha). | Plaque `m3_head` ("3.000 NGƯỜI" + "làm tới tối"); phụ đề `sub_b4` 13.78–16.58. | Như B3; đèn cx≈500 | Tiếng giấy chồng; đèn: "tsss" nhỏ; nhạc hơi gấp. |
| **B5** | 16.80–22.40 | **Tờ N5.** Hàng người **uốn quanh luỹ tre tới cổng làng**; người giữ sổ đình bên sổ lớn; đồng hồ cát; mặt trời đỉnh đầu (gợi hàng người tập 1). | Cắt trong gap. ≈16.9 plaque `m5_head`; ≈17.2–18.9 (lúc "ghi một dòng phải chờ nửa buổi") hàng gần dài thêm (5 → 7, 8 fps), cát rơi 3 pha; ≈19.3 chip `m5_note` in (lúc "Không phải vì sổ dày"); ≈20.8 `giuSoDinh` nhìn quanh trái–phải (2 bước, lúc "một người phải ghi việc của cả làng"). Giữ ≥0.4s. | Plaque `m5_head` ("5.000 NGƯỜI" + "chờ nửa buổi"); chip `m5_note` (italic 44, 2 dòng); phụ đề `sub_b5a` 16.80–19.20, `sub_b5b` 19.28–22.48. | Plaque y 260–420; chip y 440–560; hàng gần y≈1245; hàng xa y≈1085; cổng x 725–875 | Tiếng đám đông tăng dần; cát rơi tick; đàn tranh một nốt kéo dài. |
| **B6** | 22.70–34.62 | **6a Tờ S1 (22.70–25.40):** ông Lành giơ tay, **sổ lớn bị cắt bốn nét đứt, rã thành năm sổ mỏng**. **6b Tờ S2' (25.5–27.9):** năm nhà, mỗi nhà một người giữ sổ (mục "Người giữ sổ của năm xóm") và một sổ mỏng; tên xóm hiện lần lượt. **6c (27.98–30.62):** từ một hộ (nhà nhỏ) có **một mũi tên đi thẳng xuống chip "Bến"**, các xóm khác không có mũi tên. **6d–e (30.70–34.62):** **Cam chạy dọc đường chấm qua đủ năm nhà** rồi về lại; chip giá. | Wash trong gap 22.40–22.70. **6a:** ≈22.80 plaque `split_head`; ≈23.2 ông Lành giơ tay (pose `raise`); ≈23.5–24.0 bốn nét đứt vẽ, ≈24.3–25.2 năm sổ mỏng trượt xuống. **Wash ngắn trong beat 25.36–25.60** sang S2'. **6b:** ≈25.6 năm nhà + người giữ sổ in (cách nhau 0.1s), tên xóm in lần lượt theo VO (Đông ≈25.65, Đoài ≈26.1, Chợ ≈26.6, Bến ≈27.0, Thượng ≈27.45). **6c:** ≈28.1 hộ in, ≈28.8 mũi tên xuống "Bến" (đỏ), chip `route_chip` ≈29.2; hộ và mũi tên tắt ≈30.55. **6d:** ≈30.8 đường chấm vẽ; chip `cost_chip` ≈31.0; **6e:** Cam chạy từ trái sang phải qua năm nhà (≈31.8–34.0, mỗi nhà dừng 1 pha 8 fps), quay lại ≈34.0–34.5; làm mờ hình xuyên qua khi lật (từ 34.56). **Rất dày** (11.9s, 5 đoạn): xem #8. | Plaque `split_head` ("5 XÓM" + "5 cuốn sổ, 5 người giữ"); tên xóm `xom_1`…`xom_5`; chip `route_chip`, `cost_chip`; phụ đề `sub_b6a` 22.70–25.40, `sub_b6b` 25.48–27.90, `sub_b6c` 27.98–30.62, `sub_b6d` 30.70–32.80, `sub_b6e` 32.88–34.70. **Điểm đỏ:** mũi tên hộ → "Bến" (6c); không có đỏ nào khác trong 150px quanh đầu Cam (6e). | Plaque y 255–420; hàng R y 470–860; tên xóm y 890–940; đường chạy y≈1085; chip y 1190–1290 | Gió; bút lông; sổ cắt: "xẹt" giấy; năm sổ rơi: tick ×5; bước chân Cam; **không mõ**. |

### Mặt sau (Engineering)

B7–B12 là **một tờ mặt sau (Tờ B)**, sơ đồ đổi dần. Giấy dó trơn; **hình tableau B6 (năm nhà + người giữ sổ, chỉ hình, không chữ)** mờ xuyên qua (~8% multiply, phản chiếu) ở đầu B7, mờ hẳn trước 42.58s. Nét đen + chàm, **một điểm nhấn đỏ tại mỗi thời điểm**. Hình làng thu nhỏ thành biểu tượng (sổ xóm = `bookInk` nhỏ). **Hàng năm ô** là `ledgerBox` w 110, y 640–830, tâm 130/270/410/550/690; tên xóm dưới ô y 870–930 ở B9.

```
B7: [Database] ──quá sức──▶ ┌─┐┌─┐┌─┐┌─┐┌─┐   5 ô, mỗi ô 1 sổ xóm
B8: 5 ô cùng khung (header), khác số dòng
B9: [Xóm Bến] ──đỏ──▶ ô thứ tư (Đông Đoài Chợ [Bến] Thượng)
B10: ↓ ↓ ↓ ↓ ↓ (mỗi ô một việc)   + ô thứ sáu (thêm shard)
B11: lá "câu hỏi" ──5 mũi tên──▶ 5 ô ──về──▶ (ô cuối về muộn, đồng hồ cát)
B12: mỗi ô có một ô "bản sao" nét đứt phía sau
```

```mermaid
flowchart TB
  subgraph B7["B7 sharding"]
    D7["1 ô Database quá tải (vòng đỏ)"] --> S7["5 ô nhỏ, mỗi ô 1 sổ xóm; khung đứt đỏ quanh năm ô"]
  end
  subgraph B8["B8 shard"]
    S8["5 ô cùng header, số dòng khác nhau (3,5,2,6,4)"]
  end
  subgraph B9["B9 partition key"]
    K9["tag 'Xóm Bến'"] -->|"mũi tên đỏ"| O9["ô thứ tư; 4 ô còn lại không có mũi tên"]
  end
  subgraph B10["B10 scale out"]
    W10["5 ô, mỗi ô 1 mũi tên + 1 vạch việc"] --> N10["ô thứ sáu (thêm shard); ô khoá bên dưới = nét đứt trống"]
  end
  subgraph B11["B11 cross-shard"]
    Q11["lá câu hỏi"] --> F11["5 mũi tên toả ra"]
    F11 --> R11["4 mũi tên về sớm, 1 về muộn (đỏ) + đồng hồ cát"]
  end
  subgraph B12["B12 khác với làng"]
    A12["5 ô shard khác nhau: ≠ (đỏ)"] --> C12["mỗi ô có ô bản sao nét đứt phía sau; khoanh đỏ một cặp"]
  end
```

Quy tắc vẽ: mọi "dòng ghi" là vạch, không số. Không vẽ routing/hash/range, không vẽ nhiều hơn sáu ô, không đo thời gian bằng đơn vị, không tên sản phẩm.

| Beat | Thời gian | Visual | Chuyển động / camera | Text overlay (biến) | Vị trí | Âm thanh |
|---|---|---|---|---|---|---|
| **B7** (sharding) | 34.92–42.28 | Tableau B6 **lật** sang mặt sau, mờ xuyên qua. Giữa giấy dó: một ô máy lớn `dbBox` (n 6, đầy) nhãn `Database`; nhiều mũi tên "việc" dồn vào; vòng đỏ khoanh ô khi "quá sức một máy"; rồi ô lớn **tách thành năm ô nhỏ** (`ledgerBox`), mỗi ô một sổ xóm `bookInk` nhỏ bên cạnh; **khung đỏ nét đứt** quanh cả năm ô. | **Mõ 34.74 (f834).** Lật 2D: collapse 34.56–34.74, mở 34.76–35.06. ≈35.15 plaque `sharding_head` rơi, ấn đóng ≈35.45; chip `partitioning_note` ≈36.4. ≈36.0–37.6 (lúc "chia mảnh dữ liệu") ô lớn in; ≈37.8–39.8 (lúc "quá sức một máy") bốn mũi tên in lần lượt, **vòng đỏ** (`redRing13`) vẽ ≈38.8; ≈40.2–41.2 (lúc "chia ra nhiều phần") ô lớn tách 3 bước; ≈41.3–42.1 (lúc "mỗi phần một máy giữ") năm sổ xóm in, **khung đỏ** `dashedBracket` ≈41.6. Giữ ≥0.2s. | Plaque `sharding_head` ("SHARDING" Alfa 64 + "chia mảnh dữ liệu"); chip `partitioning_note`; nhãn `db_label`; phụ đề `sub_b7a` 34.92–37.60, `sub_b7b` 37.68–40.00, `sub_b7c` 40.08–42.36. **Điểm đỏ: vòng khoanh ô (≈38.8–40.2), rồi khung đứt quanh năm ô (từ ≈41.6).** | Plaque y 255–420; ô lớn x 390–690, y 560–900; năm ô y 640–830; sổ xóm y 850–930 | **Mõ (gỗ khô, 1 tiếng)**; giấy lật; ấn đóng; đàn tranh ngừng 0.3s rồi nốt nghiêm hơn; vòng đỏ: "cộp" trầm. |
| **B8** (shard) | 42.58–45.86 | Giữ năm ô của B7, **bỏ sổ xóm**, đổi plaque. Cả năm ô **cùng khung và header** nhưng **số dòng bên trong khác nhau** (3, 5, 2, 6, 4 vạch; hiệu ≥ 2 vạch giữa hai ô kề nhau). | Đổi plaque trong gap 42.28–42.58. ≈42.7 plaque `shard_head`; ≈43.3–44.4 (lúc "cùng kiểu sổ") khung đỏ chuyển xuống **chỉ bao dải header** của năm ô; ≈44.5–45.6 (lúc "giữ những dòng khác nhau") các dòng in lần lượt từ trái sang phải. Nhịp 3.28s: tối đa 2 chuyển động. | Plaque `shard_head` ("SHARD" + "cùng cấu trúc, khác dữ liệu"); phụ đề `sub_b8a` 42.58–44.45, `sub_b8b` 44.50–46.00. **Điểm đỏ: khung đứt quanh header (≈43.3–44.5), rồi tắt.** | Plaque y 255–420; năm ô y 640–830 | Tick nhẹ từng ô; giấy sột. |
| **B9** (partition key) | 46.16–51.92 | Giữ năm ô; **tên xóm** dưới ô (Đông, Đoài, Chợ, Bến, Thượng). Ở trên, tag **"Xóm Bến"**; **một mũi tên đỏ** đi thẳng từ tag xuống **ô thứ tư**; bốn ô khác không có mũi tên; ô thứ tư được tô teal nhạt. | Đổi plaque trong gap 45.86–46.16. ≈46.3 plaque `pk_head`; ≈46.8–48.0 tên xóm in lần lượt; ≈48.4–49.0 (lúc "partition key") chip `pk_in` (tag) in; ≈49.4–50.2 (lúc "ở làng, đó là tên xóm") mũi tên đỏ vẽ xuống ô thứ tư, ô tô teal ≈50.0; ≈50.4–51.8 (lúc "Biết khoá là biết hỏi máy nào") chip `pk_route` in. | Plaque `pk_head` ("PARTITION KEY" + "tên xóm"); tag `pk_in` ("Xóm Bến"); chip `pk_route` ("khoá → đúng shard", mũi tên vẽ hình); phụ đề `sub_b9a` 46.16–49.10, `sub_b9b` 49.18–52.00. **Điểm đỏ: mũi tên xuống ô thứ tư (từ ≈49.6).** | Plaque y 255–420; tag y 460–520; ô y 640–830; tên xóm y 870–930; chip y 960–1040 | Mũi tên đỏ: "cộp" trầm; ô sáng: tick; đàn tranh nốt hẫng. |
| **B10** (scale out) | 52.22–57.90 | Năm ô, **mỗi ô một mũi tên nhỏ trên đầu mang một vạch việc** (mỗi ô một phần). Bên phải hiện **ô thứ sáu** từ nét đứt thành nét đặc (thêm shard, thêm máy) cùng mũi tên + vạch việc; dưới ô thứ sáu một **ô khoá nét đứt trống** (khi chip khoá hiện). | Wash nhẹ trong gap 51.92–52.22. ≈52.35 plaque `part_head`; ≈52.8–54.0 (lúc "chỉ gánh một phần việc") năm mũi tên + vạch in lần lượt; ≈54.2–55.6 (lúc "thêm shard, thêm máy") ô thứ sáu in từ nét đứt sang đặc, chip `scale_chip` ≈55.0; ≈56.2–57.7 (lúc "khoá còn chia nhỏ được") chip `key_note` in, ô khoá trống nét đứt vẽ ≈56.6. | Plaque `part_head` ("MỖI SHARD" + "gánh một phần việc"); chip `scale_chip`, `key_note`; phụ đề `sub_b10a` 52.22–53.98, `sub_b10b` 54.06–56.02, `sub_b10c` 56.10–57.98. **Điểm đỏ: vòng khoanh ô thứ sáu (từ ≈55.0).** | Plaque y 255–420; mũi tên y 470–620; sáu ô y 640–830 (ô thứ sáu cx 830); ô khoá y 870–930; chip y 960–1120 | Tick năm ô; ô thứ sáu vào: gỗ nhẹ; đàn tranh nốt chọn; sáo kéo ngắn. |
| **B11** (cross-shard query) | 58.20–65.00 | Trên cùng lá giấy "câu hỏi" `pageLeaf10`; **năm mũi tên toả ra** tới năm ô (y 760–950); **bốn mũi tên quay về sớm**, **một mũi tên (ô cuối) về muộn** (đỏ); cạnh ô cuối **đồng hồ cát** chờ. | Wash trong gap 57.90–58.20. ≈58.3 plaque `xq_head`; ≈59.0–60.0 (lúc "câu hỏi cho cả làng") lá giấy in; ≈60.0–61.0 (lúc "cross-shard query") năm mũi tên đi toả ra; ≈61.2–62.6 (lúc "phải hỏi mọi shard rồi gộp lại") bốn mũi tên về (≈61.4, 61.7, 62.0, 62.3); ≈63.2–64.9 (lúc "chậm nhất") mũi tên cuối về muộn (đỏ) ≈64.4, cát rơi 3 pha. Giữ ≥0.1s. | Plaque `xq_head` ("CROSS-SHARD QUERY" + "phải chờ shard chậm nhất"); phụ đề `sub_b11a` 58.20–61.05, `sub_b11b` 61.13–62.75, `sub_b11c` 62.83–65.08. **Điểm đỏ: mũi tên về muộn (từ ≈63.2).** | Plaque y 255–420; lá giấy (410, 520); năm ô y 760–950; đồng hồ cát (830, 870) | Mũi tên: tick; cát rơi: tick thưa; mũi tên muộn: "cộp" trầm; đàn tranh nốt chưa giải. |
| **B12** (khác với làng) | 65.30–71.14 | Hàng năm ô như B8 (số dòng khác nhau). **Giai đoạn 1:** dấu **≠ đỏ** giữa hai ô đầu (shard không phải bản sao). **Giai đoạn 2:** phía sau mỗi ô hiện **một ô "bản sao" nét đứt** (`ledgerBox` state `ghost`, lệch +16px/+18px); vòng đỏ khoanh một cặp (ô giữa và bản sao). | Wash trong gap 65.00–65.30. ≈65.45 plaque `diff_head`; ≈66.0–67.5 (lúc "shard không phải bản sao") năm ô in lần lượt, ≠ đỏ vẽ ≈66.8; ≈67.7–68.8 (lúc "Mỗi shard giữ phần riêng") ≠ mờ đi; ≈69.0–70.8 (lúc "mỗi shard vẫn cần bản sao của chính nó") năm ô bản sao nét đứt in lần lượt (≈69.0, 69.3, 69.6, 69.9, 70.2), chip `diff_chip` ≈69.2, vòng đỏ ≈70.4. Giữ ≥0.2s. | Plaque `diff_head` ("KHÁC VỚI LÀNG" + "shard ≠ bản sao (replica)"); chip `diff_chip` ("mỗi shard cần bản sao riêng"); phụ đề `sub_b12a` 65.30–67.56, `sub_b12b` 67.66–68.89, `sub_b12c` 68.97–71.22. **Điểm đỏ: ≠ (66.8–68.5), rồi vòng khoanh một cặp (từ ≈70.4).** | Plaque y 255–420; năm ô y 640–830; chip y 960–1050 | Tick ≠; ô bản sao vào: giấy sột nhẹ; vòng đỏ: "cộp" trầm; đàn tranh nốt gần giải. |

### Quay lại mặt trước, teaser và đuôi

| Beat | Thời gian | Visual | Chuyển động / camera | Text overlay (biến) | Vị trí | Âm thanh |
|---|---|---|---|---|---|---|
| **B13** (câu kết) | 71.44–75.52 | **Tờ K.** Năm người giữ sổ ở năm xóm, **hàng người ngắn lại** (mỗi bàn 1–2 người), sổ mỏng trên từng bàn; **con dấu đỏ** đóng góc trái–trên. | Lật ngược 2D: collapse 71.08–71.26, mở mặt trước 71.28–71.58. Khoá khung. Hàng người rút 4 → 2 → 1 mỗi bàn (≈71.8, 72.8, 73.6). Cartouche đỏ son in từng dòng: dòng 1 ≈71.5, dòng 2 ≈72.45, dòng 3 ≈73.85, dòng 4 ≈74.75; ấn đóng ≈74.9 (scale 1.35→1). Giữ cartouche tới 75.50. Nhịp 4.08s: tối đa 3 chuyển động. | `closing_line` cartouche đỏ son 44px (4 dòng), làm **phụ đề thay thế** cho nhịp này (cùng nguyên văn). | Cartouche y 1070–1330, x 100–900; tranh y 450–1050; ấn (180, 330) | Đàn tranh giai điệu đầy; ấn đóng thump + giấy dính; sáo kéo dài. |
| **B14 teaser** | 75.82–78.46 | **Tờ T.** Bốn người giữ sổ **ngồi quạt** ở bốn nhà phía trên (mỗi người một màu áo/kiểu đầu); ở giữa dưới, **người giữ sổ xóm Chợ (áo đen, đầu hói) bị đám đông nón lá vây kín**, đầu và vai nhô lên. | Trượt phải→trái 0.3s trong gap 75.52–75.82. ≈75.9 plaque `next_ep`; ≈76.1 bốn người giữ sổ + nhà in; quạt lắc 8 fps từ ≈76.4; ≈76.5–77.7 (lúc "xóm Chợ đông gấp mười") đám đông thêm người (4 → 12, 8 fps); khung cuối giữ ≥0.5s tới 78.46. Nhịp 2.64s: tối đa 3 chuyển động. | Plaque `next_ep` ("TẬP SAU" + "Xóm Chợ quá đông"); phụ đề `sub_b14` 75.82–78.54. | Plaque y 260–420; nhà y 470–860; người giữ sổ xóm Chợ cx≈495, chân y≈1170; đám đông y 1040–1250; phụ đề y 1340–1460 | Nhạc hẫng: sáo kết ở nốt chưa giải; tiếng đám đông tăng; quạt phật phẳng (foley); im dần. |
| **Khoảng lặng / wash** | 78.46–79.06 | Tranh B14 **rút về giấy trắng**. | 78.52–79.00 wash (8 fps). Phụ đề `sub_b14` tắt 78.54. Nhạc nhỏ dần. | — | — | Im lặng gần như hoàn toàn 78.90–79.06. |
| **B15 outro + đuôi** | **79.06–81.38** (VO outro) → hình hết **83.76** (frame 2010) | Giấy trắng, **con ấn đỏ** giữa khung kèm **plaque miễn trừ** (2 dòng: `disclaimer_fiction`, `disclaimer_tts`) hiện **cùng lúc câu outro được đọc**; phụ đề cháy hiện nguyên văn câu outro ở vị trí chuẩn. | Ấn đóng giữa khung (1.35→1) 0–0.2s sau start outro; plaque reveal 0.35s từ **đúng 79.06**; giữ tĩnh tới hết đuôi. Nhạc: một nốt đàn tranh ngân ≈ +0.36s sau start, tắt dần, **im lặng ~0.7s cuối** (83.06–83.76). Phụ đề `sub_outro` in tại start outro (reveal 0.2s), giữ tới 81.48 rồi fade. Sau khi outro đọc xong còn 2.38s (≥0.8s). | `disclaimer_fiction` + `disclaimer_tts` (hai dòng trong một plaque nhỏ, 44px); `sub_outro` (= `outro_line`) | Ấn y≈760; plaque y 950–1130, x 100–900; phụ đề y 1340–1460 (không chạm plaque) | Một nốt đàn tranh ngân, VO outro, sau đó im lặng. |

## Phụ đề: nguyên văn từng mẩu

Nguyên văn lấy từ `text` trong `vo.json`, chỉ cắt ở dấu câu. Mốc ≈ ước theo số âm tiết; chuẩn hoá bằng căn mốc từ audio trước khi khoá. Mọi mẩu ≤ 66 ký tự, ≤ 2 dòng ở 44px.

| Id | ≈ Bắt đầu–kết thúc (s) | Nội dung |
|---|---|---|
| `sub_b1` | 0.00–2.72 | Năm nghìn người. Một cuốn sổ. Một người ghi. |
| `sub_b2a` | 2.94–5.20 | Làng Đình Sinh, năm ấy đã có năm nghìn người. |
| `sub_b2b` | 5.28–6.94 | Các bản chép đỡ được việc tra, |
| `sub_b2c` | 7.02–10.14 | nhưng mọi việc ghi vẫn dồn về một sổ chính, một người giữ. |
| `sub_b3` | 10.36–13.56 | Lúc một nghìn người: dăm chục việc mỗi ngày, xong trước trưa. |
| `sub_b4` | 13.78–16.58 | Lúc ba nghìn người: việc ghi, việc tra nối nhau tới tối. |
| `sub_b5a` | 16.80–19.20 | Lúc năm nghìn người: ghi một dòng phải chờ nửa buổi. |
| `sub_b5b` | 19.28–22.48 | Không phải vì sổ dày — mà vì một người phải ghi việc của cả làng. |
| `sub_b6a` | 22.70–25.40 | Ông Lành tách sổ: mỗi xóm một cuốn, một người giữ. |
| `sub_b6b` | 25.48–27.90 | Xóm Đông, xóm Đoài, xóm Chợ, xóm Bến, xóm Thượng. |
| `sub_b6c` | 27.98–30.62 | Biết hộ ấy ở xóm nào là biết tìm sổ nào. |
| `sub_b6d` | 30.70–32.80 | Cái giá: hỏi "cả làng còn nợ bao nhiêu?" |
| `sub_b6e` | 32.88–34.70 | thì phải chạy hỏi đủ năm xóm. |
| `sub_b7a` | 34.92–37.60 | Trong hệ thống, đó là sharding — chia mảnh dữ liệu: |
| `sub_b7b` | 37.68–40.00 | khi dữ liệu và việc đã quá sức một máy, |
| `sub_b7c` | 40.08–42.36 | chia ra nhiều phần, mỗi phần một máy giữ. |
| `sub_b8a` | 42.58–44.45 | Mỗi phần là một shard: cùng kiểu sổ, |
| `sub_b8b` | 44.50–46.00 | nhưng giữ những dòng khác nhau. |
| `sub_b9a` | 46.16–49.10 | Thứ quyết định dòng nào vào shard nào gọi là partition key — |
| `sub_b9b` | 49.18–52.00 | ở làng, đó là tên xóm. Biết khoá là biết hỏi máy nào. |
| `sub_b10a` | 52.22–53.98 | Mỗi shard chỉ gánh một phần việc. |
| `sub_b10b` | 54.06–56.02 | Cần thêm sức thì thêm shard, thêm máy — |
| `sub_b10c` | 56.10–57.98 | miễn là khoá còn chia nhỏ được. |
| `sub_b11a` | 58.20–61.05 | Cái giá: câu hỏi cho cả làng là cross-shard query — |
| `sub_b11b` | 61.13–62.75 | phải hỏi mọi shard rồi gộp lại. |
| `sub_b11c` | 62.83–65.08 | Và nhanh nhất cũng chỉ bằng shard chậm nhất. |
| `sub_b12a` | 65.30–67.56 | Khác với làng ở chỗ: shard không phải bản sao. |
| `sub_b12b` | 67.66–68.89 | Mỗi shard giữ phần riêng — |
| `sub_b12c` | 68.97–71.22 | nên mỗi shard vẫn cần bản sao của chính nó. |
| B13 | 71.50–75.50 | thay bằng cartouche đỏ son `closing_line` (cùng nguyên văn) |
| `sub_b14` | 75.82–78.54 | Nhưng rồi… xóm Chợ đông gấp mười các xóm khác. |
| `sub_outro` (= `outro_line`) | 79.06–81.48 | Follow kênh và ấn thích để không bỏ lỡ video mới! |

Kiểm ghép: B2 = `b2a`+`b2b`+`b2c`; B5 = `b5a`+`b5b`; B6 = `b6a`…`b6e` (giữ dấu `"`); B7 = `b7a`…`b7c`; B8 = `b8a`+`b8b`; B9 = `b9a`+`b9b`; B10 = `b10a`…`b10c`; B11 = `b11a`…`b11c`; B12 = `b12a`…`b12c`; B14 giữ dấu "…". Ghép đúng `text` trong `vo.json`. Mẩu ngắn hơn quy tắc max(1.8s, nói + 0.6s): `sub_b8b` (1.5s), `sub_b12b` (1.2s), `sub_b2b` (1.7s), `sub_b6e` (1.8s) — xem #9.

## Bảng biến chữ (tái dùng cho bản EN, tạm dừng)

Thuật ngữ giữ nguyên chính tả gốc trong mọi ngôn ngữ. Chuỗi có " — " / " · " / ": " / " → " tách thành tiêu đề + dòng phụ ở dấu ngăn đầu tiên, trừ khi ghi khác.

| Khoá | Giá trị VI | Ghi chú |
|---|---|---|
| `hook_head` | 5.000 người · 1 cuốn sổ · 1 người ghi | plaque B1, tách ở " · " đầu: "5.000 NGƯỜI" + "1 cuốn sổ · 1 người ghi"; dấu chấm ngăn nghìn (EN: 5,000); script on-screen nhịp 1; `ASSUMPTION` |
| `village_head` | Làng Đình Sinh · 5.000 người | cartouche B2; "LÀNG ĐÌNH SINH" + "5.000 người"; script on-screen nhịp 2 |
| `chip_replica` | bản chép: tra | chip B2 (2 dòng); script on-screen nhịp 2 |
| `chip_main` | 1 sổ chính: mọi việc ghi | chip B2; script on-screen nhịp 2 |
| `m1_head` | 1.000 người — xong trước trưa | plaque B3; "1.000 NGƯỜI" + "xong trước trưa"; script on-screen nhịp 3 |
| `m3_head` | 3.000 người — làm tới tối | plaque B4; script on-screen nhịp 4 |
| `m5_head` | 5.000 người — chờ nửa buổi | plaque B5; script on-screen nhịp 5 |
| `m5_note` | không phải vì sổ dày — vì một người phải ghi việc của cả làng | chip italic B5 (2 dòng, ngắt trước "—"); script on-screen nhịp 5 |
| `split_head` | 5 xóm → 5 cuốn sổ, 5 người giữ | plaque B6; tách ở " → ": "5 XÓM" + "5 cuốn sổ, 5 người giữ"; mũi tên vẽ hình; script on-screen nhịp 6 |
| `xom_1`…`xom_5` | Đông · Đoài · Chợ · Bến · Thượng | chip tên xóm B6 (serif 700 44); chỉ tên (từ "xóm" nằm trong plaque `split_head`); thuộc VO nhịp 6 |
| `route_chip` | biết xóm → biết sổ | chip italic B6; script on-screen nhịp 6 |
| `cost_chip` | Giá: hỏi cả làng = hỏi cả 5 | chip B6; "GIÁ" Alfa nhỏ + phần sau serif; script on-screen nhịp 6; `=` kiểm font hoặc vẽ hình |
| `sharding_head` | SHARDING · chia mảnh dữ liệu | plaque B7; script on-screen nhịp 7; `FACT [S1][S2]` |
| `partitioning_note` | (còn gọi: partitioning) | chip B7 (italic 44); script on-screen nhịp 7 |
| `db_label` | Database | nhãn mono trên ô lớn B7; script Visual nhịp 7 |
| `shard_head` | SHARD · cùng cấu trúc, khác dữ liệu | plaque B8; script on-screen nhịp 8; `FACT [S1][S2]` |
| `pk_head` | PARTITION KEY · tên xóm | plaque B9; script on-screen nhịp 9; `FACT [S1]` |
| `pk_in` | Xóm Bến | tag trên mũi tên B9; script Visual nhịp 9 |
| `pk_route` | khoá → đúng shard | chip B9; mũi tên vẽ hình; script on-screen nhịp 9 |
| `part_head` | MỖI SHARD · gánh một phần việc | plaque B10 (script on-screen: "mỗi shard gánh một phần việc"); `FACT [S1][S3]` |
| `scale_chip` | thêm shard = scale out | chip B10 (mono cho `scale out`); script on-screen nhịp 10 |
| `key_note` | (khoá phải đủ nhiều giá trị để chia) | chip italic B10 (2 dòng); script on-screen nhịp 10; `FACT [S3]` |
| `xq_head` | CROSS-SHARD QUERY · phải chờ shard chậm nhất | plaque B11; script on-screen nhịp 11; `FACT [S1][S2]` |
| `diff_head` | KHÁC VỚI LÀNG · shard ≠ bản sao (replica) | plaque B12; "KHÁC VỚI LÀNG" + "shard ≠ bản sao (replica)"; `≠` kiểm font (U+2260) hoặc vẽ hình; script on-screen nhịp 12; `FACT [S4][S2]` |
| `diff_chip` | mỗi shard cần bản sao riêng | chip B12; script on-screen nhịp 12 |
| `closing_line` | Không ai đọc nhanh được một cuốn sổ quá dày. Nhưng năm người đọc được năm cuốn mỏng. | cartouche đỏ son 4 dòng (ngắt: "Không ai đọc nhanh được" / "một cuốn sổ quá dày." / "Nhưng năm người đọc được" / "năm cuốn mỏng."); nhãn `OPINION` trong script (câu kết series, đúng về kỹ thuật) |
| `next_ep` | Tập sau: Xóm Chợ quá đông | plaque B14; "TẬP SAU" + "Xóm Chợ quá đông"; script on-screen nhịp 14; `ASSUMPTION` |
| `outro_line` = `sub_outro` | Follow kênh và ấn thích để không bỏ lỡ video mới! | phụ đề cháy nguyên văn; nguồn `series/dinh-sinh/outro.vi.txt`, không sửa |
| `disclaimer_fiction` | Làng Đình Sinh là làng hư cấu. | theo `publish-notes.md` |
| `disclaimer_tts` | Giọng đọc được tạo bằng TTS. | |
| `sub_*` | xem bảng phụ đề | đồng bộ với `vo.json` (`text`) |

## Nhân vật và prop dùng

**Nhân vật (`cast.js`):** `giuSoDinh` (B1–B5, Chợ ở B6/B13/B14), `ongLanh` (B1, B6a, Thượng ở B6/B13/B14), `giuSoNam` (Đông), `giuSoHai` (Đoài), `giuSoBa` (Bến), `cam` (chỉ B6), `danNonLa` (B1, B5, B13, B14, qua `queueRow`/`dongNguoi14`). Không gắn tên chữ lên hình. Không dùng: cụ Bá, bà Hai, bác Thiết, chú Tào, đội đưa tin khác ngoài Cam.

**Prop MỚI cần vẽ:** `banNgoi14`, `quat14`, `chenTra14`, `dongNguoi14`; tờ tranh H, S2, N3, N4, N5, S1, S2', K, T, B.

## Ghi chú cho motion-producer

- Mọi `start` lấy từ `vo.json`; frame = round(giây × 24). Đặt VO ở frame 0, không đổi tốc độ. Nhịp 14 hết 78.46s (frame 1883); outro 79.06–81.38s; hình hết 83.76s = **frame 2010**.
- **Đuôi bắt buộc:** ấn đỏ + `disclaimer_fiction` + `disclaimer_tts` hiện đúng lúc outro bắt đầu (79.06s), plaque giữ ≥3s, kết thúc hình ≥0.8s sau outro (2.38s). Phụ đề outro y 1340–1460, plaque y 950–1130: không chồng nhau, không dưới y=1470. Kiểm trên khung UI TikTok/Reels/Shorts.
- Wash nhịp 14 → giấy trắng nằm trong khoảng lặng 78.46–79.06; không bắt đầu trước khi VO nhịp 14 kết thúc.
- **Mõ một lần duy nhất** (34.74 = frame 834).
- **⚠ Mặt sau chỉ được vẽ đúng những gì script nói:**
  - B7: khi dữ liệu và việc đã quá sức **một máy**, chia thành nhiều phần, **mỗi phần một máy giữ**. Không vẽ dữ liệu "to lên làm tra chậm": mũi tên "việc" dồn vào ô là hình thể hiện **tải**, không phải kích thước dữ liệu (fact-check v2).
  - B8: các ô **cùng cấu trúc, khác dữ liệu** — header giống nhau, số dòng khác nhau.
  - B9: partition key = tên xóm; **chỉ một** ô được hỏi; không vẽ hash/range.
  - B10: không vẽ ô thứ sáu như thể "cứ thêm là xong"; chip `key_note` bắt buộc đi kèm.
  - B11: bốn về sớm, một về muộn; đồng hồ cát chỉ để chờ, không số, không đơn vị.
  - B12: shard **không phải** bản sao; mỗi shard vẫn cần bản sao riêng; không vẽ cách bản sao được đồng bộ.
- Không thêm số liệu (phần trăm, giây, số máy) ngoài các chuỗi trong bảng biến.
- **Vàng:** kiểm diện tích từng cảnh <8%. Nơi dễ vượt: B1/B5/B14 (nhiều nón lá vàng) — giữ số người đúng thiết kế, dải đất y 1235–1295. `lampInk` truyền `halo=false`.
- **Cam (B6):** không đỏ nào khác trong 150px quanh đầu; kiểm khung nhỏ (rộng 360px) xem còn nhận ra Cam không.
- **Teaser B14:** chạy kiểm tra khung nhỏ 360px: người giữ sổ xóm Chợ (đen) phải nhận ra giữa đám đông; bốn người ngồi quạt phải phân biệt được bằng hình đầu/màu áo.
- Hiệu ứng "xuyên giấy": chỉ **hình** của tableau B6 (S2'), không gồm chữ.
- Không thêm lời đọc, thuật ngữ, con số hay nhãn ngoài bảng biến. Phát hiện ý kỹ thuật cần đổi → ghi vào "Vấn đề cần quyết" và báo quay lại fact-check.

## Điểm chưa chắc / cần user hoặc lead xem

1. **Phân vai năm người giữ sổ ở năm xóm** (Đông = giuSoNam, Đoài = giuSoHai, **Chợ = giuSoDinh**, Bến = giuSoBa, Thượng = ongLanh) là lựa chọn của tôi; script chỉ nói "một người giữ". Hệ quả: người giữ sổ xóm Chợ ở teaser **cùng một người** với người giữ sổ đình ở B1–B5. Nếu không muốn, đổi Chợ sang ongLanh (áo đỏ; cần xem lại màu đỏ gần đám đông) hoặc dựng người giữ sổ mới.
2. **Cam chỉ ở B6, không ở teaser.** Script không nhắc Cam ở nhịp 14; nếu user muốn Cam trong teaser, cần thêm chỗ (Cam đứng ngoài vòng vây, tiền cảnh, ≥ 300px cách người giữ sổ xóm Chợ).
3. **"Ngồi quạt":** `cast.js` **không có** dáng ngồi cho năm người giữ sổ. Tôi vẽ **đứng sau bàn kín** (`banNgoi14`) để đọc là ngồi, tay giơ quạt (`pose:'raise'`). Muốn ngồi thật: thêm `k.opt.sit` vào `cast.js` (cộng thêm, như ds12), cần user duyệt.
4. **Người giữ sổ nhỏ bé "sau" cuốn sổ (B1):** để cả người lẫn sổ nhìn rõ, người đứng **cạnh–sau bậc** bên trái cuốn sổ (sổ cao hơn đầu), không đứng khuất sau sổ.
5. **B6a/B6b dùng hai tờ tranh** với một wash ngắn giữa nhịp (25.36–25.60), khác ds13 (một tờ cho cả nhịp). Nếu rối, gộp: bỏ tờ S1, để sổ lớn rã ngay trên hàng nhà.
6. **B6: Cam chạy năm ngả** — tôi dùng **một** người đưa tin (Cam) chạy lần lượt qua năm nhà, không dựng cả đội năm khăn (tránh năm màu đỏ/vàng lẫn nhau).
7. **B11: shard chậm nhất = ô cuối bên phải** (chọn trung tính, không phải ô Chợ) để tránh ngầm nói xóm Chợ chậm trước tập sau.
8. **Nhịp dày:** B2 (7.1s, 2 nhóm + 5 mũi tên), B6 (11.9s, 5 đoạn), B7 (7.4s), B10 (5.7s). Nếu rối: B2 bỏ `penIcon`; B6 bỏ đoạn 6c (mũi tên hộ) hoặc bỏ `cost_chip`; B7 bỏ `partitioning_note`; B10 bỏ ô khoá nét đứt (giữ chip `key_note`).
9. **Phụ đề ngắn hơn quy tắc max(1.8s, nói + 0.6s):** `sub_b8b` (≈1.5s), `sub_b12b` (≈1.2s), `sub_b2b` (≈1.7s). Cắt thêm sẽ phá quy tắc "chỉ cắt ở dấu câu"; QA xác nhận đọc kịp.
10. **Mốc con (≈)** là ước theo số âm tiết. Cần căn mốc từ audio (silencedetect + onset) nhất là B6 (5 đoạn), B7 (bốn mốc), B11 (bốn mũi tên về), B13 (cartouche 4 dòng).
11. **Phát âm:** `vo.json` chưa có `asr_diffs`; QA nghe lại toàn bộ VO, đặc biệt "sharding", "shard", "partition key", "cross-shard query", "Follow" (thuật ngữ tiếng Anh hay bị TTS đọc sai). Chưa đối chiếu `pronunciation.tsv` (không mở).
12. **Chưa mở** `front.js`, `back.js`, `story.js`, `common.js`, `kit.js`, `print.js`, `props.js`, `props4.js`, `props7.js` nên chưa xác nhận API plaque / wash / camera / lật 2D / `drawStamp`; kế thừa theo ds13. Giả định `shape` không tô che được nét phía sau (suy từ `queueRow`). Không tìm thấy `storyboard.md` ds12 để đối chiếu.
13. **Glyph `→`, `≠`, `=`, `…`:** kiểm font Noto Serif/Mono có U+2192, U+2260; nếu thiếu, vẽ bằng hình.
14. **Bảng màu / chuyên gia:** cast chưa được chuyên gia kiểm tra; 24 fps chưa xác nhận trên từng nền tảng; safe zone chưa xác minh (bible §8).

## Vấn đề cần quyết (để quay lại script/fact-check/TTS hoặc người quyết)

1. **Không có vấn đề kỹ thuật cần quay lại fact-check.** Mọi khẳng định mặt sau bám nhịp 7–12 của script v2.3; không thêm khẳng định mới (cái "ô khoá nét đứt" ở B10 chỉ minh hoạ chip `key_note` đã có trong script).
2. **Cột thời điểm của script (kết ở 90s)** lệch so với VO thật (nhịp 14 hết 78.46s). Đã bỏ; không phải lỗi nội dung. Script ghi "~330 âm tiết → ~88–90s" nhưng VO thật dài 81.38s gồm outro.
3. **Thời lượng:** phần kể 78.46s, trong khoảng 70–90s của bible §6; tổng hình 83.76s (frame 2010), trong 30–90s (`docs/04`).
4. Quyết định cần user: #1 (phân vai), #2 (Cam teaser), #3 (dáng ngồi).

## Metadata đăng bài (nháp)

> `publisher-prep` hoàn thiện thành `publish.md`. Không clickbait; chỉ hứa điều video có (một người giữ sổ không gánh xuể việc ghi của cả làng; sharding = chia mảnh dữ liệu, mỗi phần một máy giữ; shard, partition key; thêm shard để tăng sức, miễn là khoá còn chia nhỏ được; cái giá: cross-shard query phải chờ shard chậm nhất; shard không phải bản sao nên vẫn cần bản sao riêng). Chỉ bản VI (EN tạm dừng). Không nêu công ty / sản phẩm cụ thể, **không nêu con số kỹ thuật**. Hashtag viết không dấu (theo ds05–ds13).

- **Tiêu đề (≈80 ký tự):** Khi một cuốn sổ không gánh nổi cả làng: sharding là gì? (Chuyện làng Đình Sinh #14)
  - Ngắn hơn nếu cần: `Sharding: chia sổ cho năm người giữ — Chuyện làng Đình Sinh #14`
- **Mô tả:**
  ```
  Làng Đình Sinh có năm nghìn người. Các bản chép đỡ được việc tra, nhưng mọi việc ghi vẫn dồn về một sổ chính, một người giữ: ghi một dòng phải chờ nửa buổi. Không phải vì sổ dày, mà vì một người phải ghi việc của cả làng. Ông Lành tách sổ: mỗi xóm một cuốn, một người giữ; biết hộ ấy ở xóm nào là biết tìm sổ nào. Cái giá: hỏi cả làng còn nợ bao nhiêu thì phải chạy hỏi đủ năm xóm.
  Trong hệ thống, đó là sharding (chia mảnh dữ liệu): khi dữ liệu và việc đã quá sức một máy, chia ra nhiều phần, mỗi phần một máy giữ. Mỗi phần là một shard: cùng kiểu sổ, nhưng giữ những dòng khác nhau. Thứ quyết định dòng nào vào shard nào gọi là partition key. Cần thêm sức thì thêm shard, miễn là khoá còn chia nhỏ được. Cái giá: câu hỏi cho cả làng là cross-shard query, phải hỏi mọi shard rồi gộp lại, và nhanh nhất cũng chỉ bằng shard chậm nhất. Khác với làng ở chỗ: shard không phải bản sao, nên mỗi shard vẫn cần bản sao của chính nó.
  Không ai đọc nhanh được một cuốn sổ quá dày. Nhưng năm người đọc được năm cuốn mỏng.
  Chuyện làng Đình Sinh, tập 14/30. Tập sau: Xóm Chợ quá đông.

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
  ```
- **Hashtag:** #chuyenlangdinhsinh #sharding #systemdesign #database #kysuphanmem #hocit
- **Ghi chú nền tảng:** Facebook Reels bật khai báo AI; TikTok bật nhãn AI cho tới khi xác minh; YouTube Shorts không bắt buộc theo tiêu chí hiện tại, trả lời trung thực nếu Studio hỏi về giọng tổng hợp. Con người đăng, agent không tự đăng. Phụ đề/SRT phải có câu outro. Câu chốt kênh đã có trong lời đọc, không lặp lại trong caption.
- **Nguồn (để mô tả/bình luận ghim nếu cần):** S1–S4 (chi tiết ở `research/sources.md`). Mô tả không nêu tên nhà cung cấp hay sản phẩm.
- **Ảnh bìa / thumbnail:** khung 0.1s là nét đen (theo thiết kế); chọn bìa thủ công ở khoảng **1.8s** (plaque "5.000 NGƯỜI", người giữ sổ nhỏ cạnh cuốn sổ dày, ông Lành đứng cạnh, hàng người chờ).
- **Minh hoạ/hư cấu (không phải số liệu thật):** "năm nghìn người", "một nghìn / ba nghìn người", "dăm chục việc", "nửa buổi", năm xóm, người giữ sổ, ông Lành, Cam (ASSUMPTION). Câu kết "Không ai đọc nhanh được một cuốn sổ quá dày. Nhưng năm người đọc được năm cuốn mỏng." là `OPINION` (câu kết series).

## Lịch sử sửa
- **v1 (2026-10-28)** — bản đầu theo `script.vi.md` v2.3 và `vo.json` (15 nhịp, có `outro`, total 81.38s): outro 79.06–81.38; hình hết 83.76s = frame 2010; mõ 34.74 (frame 834); lật về mặt trước ở gap 71.14–71.44; người giữ sổ chính = `giuSoDinh`, ông Lành đứng cạnh; teaser: người giữ sổ xóm Chợ bị vây, bốn người ngồi quạt; Cam chỉ ở B6.
