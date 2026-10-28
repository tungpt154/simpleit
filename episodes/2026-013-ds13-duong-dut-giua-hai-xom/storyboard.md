# Storyboard — 2026-013-ds13-duong-dut-giua-hai-xom

- **Tập:** ds13 "Đường đứt giữa hai xóm" (tập 13/30) · `script.vi.md` **v2.3** (nhịp 7 "Trong hệ thống") · fact-check `passed` (re-check v2.3, 2026-10-28). Chỉ bản **vi** (bản EN tạm dừng), nhưng mọi chữ vẫn là biến để sau này localize.
- **Công cụ chính:** `lemo-opuscar`, style `dong-ho` (`brand/styles/dong-ho/`, bản gốc `~/lemo-my-styles/dong-ho/`), 1080×1920, **24 fps**. Lý do: một style cho cả mùa (`docs/06-tooling.md`); dùng lại engine, bộ nhân vật và props ds01–11. Cấu trúc như ds11: mặt trước (chuyện làng) → **lật 2D sang mặt sau** (Engineering, mực chàm, một điểm đỏ) → lật về mặt trước (câu kết) → teaser → đuôi (disclaimer + outro). Hyperframes/Remotion: không dùng, không có block registry.
- **Thời lượng — dựng từ `vo.json` MỚI** (`assets/audio/vo.vi/vo.json`, voice Thanh Bình, gap 0.3s, `total` 83.62s): **14 nhịp + nhịp `outro` (nhịp 15 trong file).** Nhịp 14 hết **80.70s**; gap 0.6s; outro bắt đầu **81.30s**, dài 2.32s, hết **83.62s = `total`**. Đuôi thêm **2.38s** → hình hết **86.00s = frame 2064** (trong khoảng 30–90s). Đã đối chiếu `start + duration + 0.3 = start nhịp sau` cho nhịp 1–13 (3.28+0.3=3.58; 10.30+0.3=10.60; 12.76+0.3=13.06; 17.78+0.3=18.08; 23.60+0.3=23.90; 32.86+0.3=33.16; 38.60+0.3=38.90; 47.22+0.3=47.52; 51.84+0.3=52.14; 61.98+0.3=62.28; 67.96+0.3=68.26; 74.26+0.3=74.56; 77.20+0.3=77.50) và `80.70 + 0.6 = 81.30` cho outro. Nhịp 1–14 `text` trong `vo.json` khớp từng ký tự với script v2.3. **Cột thời điểm của script (kết ở 90s) bị bỏ** vì lệch VO thật (VO ngắn hơn ~9s).
- **Nhạc / SFX:** đàn tranh (mẫu thật, CC0), sáo (flute thay thế, không phải sáo trúc thật), woodblock, chiêng nhỏ, foley giấy/gỗ/bút lông/bước chân/đám đông/ấn đóng/nước chảy/mưa. **Mõ chỉ dùng một lần, lúc lật sang mặt sau, trong gap nhịp 6→7: 32.98s = frame 792 (gap 32.86–33.16)** (bible §8). Mọi tick/cộp/đóng dấu/biển hạ dùng woodblock hoặc foley, không dùng mõ. Không nhạc có bản quyền; ghi license từng mẫu vào `assets/LICENSES.md` của tập (khuôn ds05–11; file này hiện đang có chỉnh sửa chưa commit, motion-producer đọc lại trước khi ghi thêm). Mix: nhạc thấp hơn VO ~8 dB, ambience ~4 dB, −14 LUFS, true peak ≤ −1 dBTP, `mux.sh` grain 0.
- **Giọng đọc:** TTS VieNeu-TTS v3 Turbo, Thanh Bình. Đặt VO tại 0.00s; **không** cắt hay giãn. Script ghi "(tiếng mõ)" ở nhịp 7 nhưng VO **không** đọc → mõ là SFX thêm ở gap. `tts_text` khác `text` ở nhịp 8 và 10: "CAP" → "xi-ây-pi" (chỉ áp lên lời đọc; **chữ trên màn hình và phụ đề vẫn viết `CAP`**).
- **Nhãn bắt buộc:** `disclaimer_fiction` + `disclaimer_tts` hiện ở đuôi **cùng lúc** câu outro bắt đầu (81.30s). Chân mô tả đầy đủ theo `series/dinh-sinh/publish-notes.md`.
- **Câu outro cố định (bible §5):** "Follow kênh và ấn thích để không bỏ lỡ video mới!" Phụ đề cháy hiện **nguyên văn** (biến `outro_line` = `sub_outro`, nguồn `series/dinh-sinh/outro.vi.txt`, đã đối chiếu: trùng từng ký tự với `text` nhịp 15). Không sửa chữ, không bỏ. Outro nằm **sau teaser** (nhịp 14).
- **Mốc con (≈)** trong mỗi nhịp ước theo số âm tiết (`vo.json` chỉ có mốc theo nhịp). Mốc đầu/cuối nhịp là **chính xác**. Trước khi khoá dựng: căn mốc con từ audio (silencedetect + onset, như ds05–11).
- **Yêu cầu của lead áp dụng ở đây:** (1) **không để vàng phủ khắp**: vàng chỉ ở dải đất hẹp, màu cố định của nhân vật; nhà, kho, quầy, biển, sổ, nước, mặt sau **không vàng**; (2) **Cam nhìn thấy rõ ở khung teaser** (B14: Cam to, tiền cảnh, trước giấy trắng, không bị mái/nước/vật đỏ che hay dính); (3) **chỉ một lần mõ**; (4) **nhịp 8** có chữ nhỏ `C của CAP ≠ C của ACID` (ghi chú fact-check, đã đổi chữ theo re-check storyboard 2026-10-28; xem "Điểm chưa chắc" #4); (5) **nhịp 10** có nhãn `P`; (6) **không gắn CP/AP cho sản phẩm nào**, không tên sản phẩm; (7) **không thêm khẳng định ngoài script**; (8) **chỉ tiếng Việt**.
- **Mặt sau (Engineering):** **không số liệu thời gian** (không "giây", không "ms"), **không tên sản phẩm**; chữ thuật ngữ chỉ: `network partition`, `CAP`, `C`, `A`, `P`, `consistency`, `availability`, `partition tolerance`, `ACID` (chỉ trong chú thích `c_note`). Số duy nhất trên hình: `2` và `3` trong "chọn 2 trong 3", `1` trong "1 đấu/nhà" và `3.000` ở mặt trước (đều từ script). "Dòng ghi" vẽ bằng **vạch**, không số.
- **Bài học QA ds09–ds11 áp dụng sẵn:** (1) chữ mặt trước **không** xuyên qua mặt sau (chỉ hình tableau mờ ở đầu B7, tắt hẳn trước B8); (2) mọi phụ đề ≤ 2 dòng, ≤ 66 ký tự/mẩu; (3) teaser to và nhận ra được (mái ≥ 220px rộng, nhân vật/vật ≥ 150px); (4) chỗ khác nhau giữa hai bản phải **thấy rõ** (hiệu ≥ 3 vạch, khung/vòng đỏ to); (5) chữ trên hình mặt sau tối thiểu 44px.

## Tái sử dụng và dựng mới

**Đã mở và đối chiếu thật:** `brand/styles/dong-ho/demo/cast.js` (toàn bộ), `episodes/2026-011-.../video/props.js`, `props8.js`, `props9.js`, `props10.js`, `props11.js` (toàn bộ), đầu `front.js` và `main.js` của ds11 (để biết hàm nào **không** export), `storyboard.md` ds11, `series/dinh-sinh/cast.md`. **Chưa mở:** `story.js`, `back.js`, `common.js`, `props4.js`–`props7.js` (tên hàm lấy từ `import` trong `front.js`/`props9.js`), storyboard ds10 và ds12 (**ds12 chưa có `storyboard.md`**; không có bản ds12 để đối chiếu), `pronunciation.tsv`. Motion-producer đối chiếu những chỗ này khi dựng.

**Tái dùng — đã thấy chữ ký trong file thật:**
- `cast.js`: `CAST.baHai` (B1, B4, B6; `k.opt = {}` mặc định), `CAST.cuBa` (B6; `k.opt = { stroke }` vuốt râu, **`k.opt = { point: true }` đã có sẵn: tay phải duỗi chỉ**, không cần dựng `cuBaPoint`), `CAST.ongLanh` (B14; `k.opt = { noLedger: true, robe: 'R', sleeve: 'R' }`, dùng như `ongLanhWade` của props11), `CAST.danNonLa`, `drawCourier('cam', k, cx, by, s, dir, pose)` với pose `run|stand|wave|hips|hold`.
- `props.js`: `stall(k,cx,by,s,part,{canopy:'G', wood:null})` (quầy không vàng, mái teal, khung giấy), `checkMark`, `crossMark`, `qMark`, `dots3`, `tally`, `reveal`.
- `props8.js`: `thickBook(k,cx,cy,s,w,h)`, `slimArrow`, `serverBox`, `clientBox`, `miniBridge`, `grain`/`grainPile` (hạt gạo, có thể dùng cho bao gạo), `lampInk` (không dùng).
- `props9.js`: `thinBook`, `roofHouse(k,cx,y0,y1,w,ledgeY,{tree})`, `roofDinh`, `bookAlcove`, `anThu(k,x0,x1,top,ground)`, `bookInk`, `dashedBracket`, `dashedInk`, `dashedGhostArrow`, `redLine`, `ground9(k,top,seed)`, `sunMark`, `moon`, `signBoard`.
- `props10.js`: `hourglass`, `penIcon`, `eyeIcon`, `queueRow(k,x0,by,s,n,gap,dir,P)`, **`flood(k,ySurf,x0,x1,yb,P)`** (nước: teal khắc xuyên dải giấy, sóng nét đen, mặt nước nét dày; không vàng, không khối teal đặc), `miniHouse`/`miniRoof10`, `ledgerBox(k,x0,y0,x1,y1,{state,n})`, `ledgerCard(k,x0,y1,w,n)`, `arrow10`, `redArrow`, `pageLeaf10`, `signBoard10(k,cx,y0,w,h,topY)`, `sun10(k,cx,cy,r)`, `moon10`, `farRoofs10`, `houseTree`.
- `props11.js`: `timeoutDial(k,cx,cy,r,needle,showRed)` (B12), `ripple11`, `dots11` (dấu "…" chờ), `inkBar` (một dòng ghi), `heartbeatLine`/`wavyCable` (**không dùng** ở ds13; wavyCable thuộc câu chuyện failover của ds11).
- `props4.js` (theo `import` ở `front.js`): `thickPoly`, `bigCross`; `props7.js`: `dotRow`; `common.js`: `topBand`, `bottomBands`, `letterBox`.
- **Không export trong `front.js` của ds11 (phải copy sang `props13.js`):** `redRing(k,cx,cy,rx,ry,f,w)`, `xMark(k,x,y,r,w)`, `dotArrow`, `arrowHead`, `panel(k,p)` (khung viền đôi). Tên gốc ds11 `panelFrame` **không có trong `props11.js`**; dựng theo `panel` ở `front.js`.
- Cartouche phụ đề, plaque `X — Y`, cartouche đỏ son, con ấn, plaque miễn trừ, wash, lật 2D mặt trước ↔ mặt sau, ấn đóng: lấy từ ds06–11 (`main.js`/`story.js`).

**Dựng MỚI cho ds13 (`video/props13.js`; vẽ bằng kit, không chữ trong hình trừ chuỗi trong "Chữ được phép trên hình"):**
1. **`khoLuong13(k,cx,by,s)`** — kho lương xóm Đông: thân **giấy trắng** + nét ván đen, mái teal (G) có ngói lưỡi liềm và gờ nóc đen, cửa đôi đen, vài bao gạo **giấy + nét** (không vàng). **Không dùng `granaryHouse`** (thân vàng, mái đỏ: vi phạm quy tắc vàng).
2. **`baoGao13(k,cx,by,s,{ghost})`** — bao gạo: quả trứng giấy + nét đen + dải buộc đen; `ghost:true` = chỉ nét **đứt** (bao "ma", bán vượt kho).
3. **`duongDat13(k,x0,x1,y0,y1,{endL,endR})`** — con đường đất: dải giấy, hai nét viền đen dày, vài nét gạch chéo đất, đường chấm giữa; `endL/endR:'jag'` = mép đứt răng cưa. **Không tô vàng.**
4. **`songNuoc13(k,x0,x1,yTop,yBot,P)`** — dải nước chảy ngang qua đường: bọc `flood` + vài nét sóng chữ V nghiêng nét đen ("xiết"); mặt nước ở đầu xa. **`mua13(k,x0,x1,y0,y1,P)`** — vài nét mưa chéo (8 fps).
5. **`noiKhong13(k,cx,by,s)`** — nồi đất không trên kiềng ba hòn, nắp đặt bên cạnh, **lòng nồi trống**, không lửa (không vàng).
6. **`canCap13(k,cx,by,weightOn)`** — cái cân đòn: trụ, đòn **luôn thẳng, bằng (không nghiêng)**, hai đĩa treo dây; quả cân là **khối đỏ son nhỏ (≤70px)** đặt lên đĩa `'C'` hoặc `'A'` (hoặc `null`). Đĩa có quả cân thì "chùng xuống" một nấc nhỏ và sáng; **đĩa kia là bóng nét đứt trống** ("không đặt được cả hai"). Hai biểu tượng: `iconBanDuLieu13` (cuốn sổ một bản: `bookInk` thu nhỏ) cho C và `iconTraLoi13` (khung thoại nét đen **có mũi tên đi ra khỏi khung** = có hồi đáp; **không dùng ✓**, vì ✓ ở B5 nghĩa là "đúng") cho A.
7. **`cumMay13(k,x0,y0,x1,y1,{n1,n2})`** — cụm máy: khung đứt nét bao hai `ledgerBox` nhỏ (mỗi hộp ≥110×170), `n1/n2` vạch. **`cableDut13(k,xa,xb,y,gap,{redCut})`** — dây mạng có phích ở hai đầu, đứt giữa: hai nửa mép răng cưa; `redCut:true` = hai nét đỏ chéo ở chỗ đứt (**điểm đỏ B7**).
8. **`nuocIcon13(k,x0,y0,x1,y1,P)`** — khối nước nhỏ (bọc `flood`) cho mặt sau: giữa hai cụm máy (B7, B9, B12) và đổi làm ô P (B10).
9. **`celCAP13(k,x0,y0,x1,y1,state)`** — ô chữ nhật viền đôi cho C/A/P; `state`: `normal` | `dashed` (viền đứt: "nới C", B10) | `water` (ô P đổi thành biểu tượng con nước tự đến: nước + mũi tên chấm từ ngoài vào).
10. **`giayRuong13(k,cx,cy,s)`** — giấy ruộng: tờ giấy cuộn mở, lưới ô ruộng chữ nhật nét khắc (không vàng); **`bienDong13(k,cx,y0,w,h)`** — `signBoard10` kèm ✕ đen to (không chữ); **`rao13(k,x0,y,x1)`** — thanh chắn ngang (rect đen) cắt qua hộp B.
11. **`doiChieu13(k,cx,cy,w,r)`** — mũi tên hai chiều ⇄ (hai `slimArrow` ngược nhau), `r` 0..1 = mức vẽ (dùng ở B2 cho chip tuyến và B11 cho "đối chiếu").
12. **`panel13`, `redRing13`, `xMark13`** — bản copy của `panel`, `redRing`, `xMark` ở `front.js` ds11 (xuất ra để dùng).
13. Tờ tranh mới: **Tờ H** (hook), **Tờ M** (bản đồ hai xóm), **Tờ L** (đường đứt, đêm mưa), **Tờ P3** (ba khung), **Tờ D** (chia đôi: bán tiếp / ngừng), **Tờ R6** (cụ Bá quyết), **Tờ K** (câu kết, nước rút), **Tờ T** (teaser), **Tờ B** (mặt sau, một tờ).
14. **Không** cần: `dongDo`, `nhaNgap`, `stakes`, `gatePosts`, `thietShrug`, `camWet`, `seal11`, `lens`, `wetSlip`, `heartbeatLine`, `wavyCable`, `ongLanhWade` (dùng trực tiếp `CAST.ongLanh` với `k.opt`).

## Quy ước dựng (giữ như ds01–11)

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

- **Phụ đề cháy:** cartouche kem `#f4eed9`, viền đôi, ấn đỏ nhỏ bên trái, Noto Serif 600 **44px** (≈33 ký tự/dòng, **tối đa 2 dòng**, ≤66 ký tự/mẩu). Chữ **nguyên văn `text`** trong `vo.json`, chỉ cắt ở dấu câu hoặc ranh giới câu; ghép các mẩu trong nhịp ra đúng `text`. In bằng reveal mask 0.3s, tắt bằng fade; tắt mẩu cũ ≥0.08s trước khi in mẩu mới. Phụ đề là **lớp phủ riêng, không bị lật cùng tờ tranh**. Phụ đề nhịp 8 và 10 viết **`CAP`** (không viết "xi-ây-pi").
- **Plaque đầu nhịp (`X — Y`)**: tên biến lưu cả chuỗi, tách ở " — " **đầu tiên** (hoặc " · " / ": " khi bảng biến ghi); phần đầu Alfa Slab One hoa 64px, phần sau Noto Serif 700 44px. Plaque mới **thay** plaque cũ tại cùng chỗ (y 260–420). Ấn nhỏ "đóng" (scale 1.35→1 trong 0.2s) khi plaque đầu tiên của một cảnh hiện. Tối đa 1 dòng đầu + 1 dòng phụ (≤33 ký tự).
- **Chữ thuật ngữ (mặt sau):** `network partition`, `consistency`, `availability`, `partition tolerance` bằng Noto Sans Mono (OFL), giải nghĩa bằng Noto Serif 44px. Chữ cái `C`, `A`, `P` lớn: Alfa Slab One ≥ 100px. Mọi chữ tối thiểu 44px.
- **Chuyển cảnh nằm trong gap 0.3s** (nhịp 14 → outro dùng gap 0.6s dành cho wash về giấy trắng).
- **Nhịp chuyển động:** nhân vật 8 fps (bước 3 frame), nước 12 fps, camera 24 fps. Phần lớn khung tĩnh, mỗi cảnh 1–2 chuyển động nhỏ, mỗi chuyển động "đọc" giữ ≥ ~1s (ngoại lệ có ghi chú: B4, B6, B8, B10).
- **Hướng địa lý cố định:** **xóm Đông (kho lương) bên TRÁI, xóm Chợ (quầy bà Hai) bên PHẢI**, đường đứt ở giữa (x ≈ 430–630). Dùng nhất quán B2, B3, B5, B13. Cam chạy giữa hai xóm.
- **Bảng màu (bắt buộc):**
  - Nền chính là **giấy trắng**; **vàng không bao giờ chiếm quá ~12% diện tích khung (mục tiêu <8%)**. Vàng chỉ dùng cho: dải đất hẹp (y 1230–1290, `ground9`), bao Cam / yếm-dải-thúng bà Hai / viền áo cụ Bá (do `cast.js` quy định). **Không** tô vàng: nhà, kho, quầy, bao gạo, biển, sổ, đường đất, nước, hình mặt sau. Tập này **không có lửa, không có đèn** → vàng rất ít; kiểm từng cảnh <8%.
  - Tách màu theo vai: **nhân vật** = màu khoá trong `cast.js`; **đạo cụ** (sổ, biển, mái, hộp máy, mũi tên, đồng hồ) = chàm + giấy + teal nhạt + đỏ son tiết chế; **nền** = giấy trắng + dải đất; **nước** = teal khắc xuyên. Nước teal không đặt sát nhân vật áo teal: Cam (áo teal) luôn cách mép nước ≥ 130px.
  - **Cam** (khăn đỏ, áo teal, bao vàng): luôn đứng trước giấy trắng; trong bán kính ~150px quanh đầu không có vật đỏ khác (gáy sổ, ấn, yếm, vòng đỏ); không cùng khung gần với bà Hai (yếm đỏ): ở B2 bà Hai ở xóm Chợ cx≈770, Cam xuất phát cx≈560 chạy sang trái, luôn cách bà Hai ≥ 200px.
  - **Bà Hai** (khăn mỏ quạ đen, yếm đỏ, thúng vàng): B1, B4 K1, B6; **không** cùng khung với Cam trong B1, B4, B6. **Cụ Bá** (áo chàm viền vàng): B6 duy nhất. **Ông Lành** (`robe:'R'`): B14 duy nhất, cách Cam ≥ 300px.
  - Mặt sau: nét chàm + đen, **một điểm nhấn đỏ duy nhất tại mỗi thời điểm** (liệt kê theo nhịp).
- **Không lồng chữ vào hình:** mọi chữ là biến (bảng cuối). Mũi tên, ✕, ✓, "…", ⇄, ≠ (nếu font thiếu), vạch, đồng hồ, ấn là **hình vẽ**. Con ấn series chỉ có hình (mái nhà hai cột).
- **Chữ/số được phép trên hình** (chỉ các chuỗi này, đều có trong script ở on-screen, cột Visual hoặc VO): `Bán tiếp — hay ngừng?`, `Làng Đình Sinh · 3.000 người`, `Quầy bà Hai (xóm Chợ)`, `Sổ kho (xóm Đông)`, `Đường đứt`, `Giờ đầu: chờ`, `Chiều: đông`, `Ngày 2: hết gạo`, `Bán tiếp: có thể bán quá`, `Ngừng: đúng, nhưng chờ`, `Cụ Bá quyết — tuỳ việc` (rút từ VO nhịp 6), `Mỗi nhà 1 đấu`, `Đợi thông đường`, `Gạo cứu đói: bán`, `giới hạn 1 đấu/nhà`, `đối chiếu sau`, `Giấy ruộng: dừng`, `Giá: thiếu và chờ`, `NETWORK PARTITION · phân mảnh mạng`, `CAP · khi có partition: C hay A`, `chỉ khi đường đứt`, `consistency`, `availability`, `C của CAP ≠ C của ACID`, `nhận ghi → lệch`, `giữ đúng → một bên từ chối`, `chọn 2 trong 3`, `partition: không phải lựa chọn`, `bình thường: CAP không ép phải chọn`, `P = chịu được mạng chia cắt (partition tolerance)`, `Chọn theo từng thao tác`, `giới hạn`, `khôi phục & bù`, `Khác với làng: …`, câu kết, `Tập sau: Cuốn sổ dày quá`. **Số duy nhất trên hình:** `3.000`, `2`, `3`, `1`, `2` trong "Ngày 2" (đều từ script). Số bao gạo, số vạch, số người trong hàng **là hình, không đếm bằng chữ số**.
- **Lật sang mặt sau / về mặt trước:** lật phẳng 2D (co `scaleX` 1→0 rồi mở mặt sau phản chiếu, không phối cảnh), đúng STYLE §6.
- **Mô-típ xuyên tập:** Cam chạy thư → chạy sổ (tập 1–8, 9); hàng người trước nhà (tập 6, 10); bao gạo/hạt gạo (tập 8); sổ gáy đỏ (tập 9–12); giờ hẹn/đồng hồ (tập 5).

## Lưới thời gian (theo `vo.json` MỚI; frame = round(giây × 24))

| Nhịp | VO bắt đầu | VO kết thúc | Frame bắt đầu | Frame kết thúc | Giấy (script, bỏ) |
|---|---|---|---|---|---|
| B1 | 0.00 | 3.28 | 0 | 79 | 0–3s |
| B2 | 3.58 | 10.30 | 86 | 247 | 3–11s |
| B3 | 10.60 | 12.76 | 254 | 306 | 11–15s |
| B4 | 13.06 | 17.78 | 313 | 427 | 15–23s |
| B5 | 18.08 | 23.60 | 434 | 566 | 23–29s |
| B6 | 23.90 | 32.86 | 574 | 789 | 29–44s |
| B7 | 33.16 | 38.60 | 796 | 926 | 44–48s |
| B8 | 38.90 | 47.22 | 934 | 1133 | 48–56s |
| B9 | 47.52 | 51.84 | 1140 | 1244 | 56–62s |
| B10 | 52.14 | 61.98 | 1251 | 1488 | 62–70s |
| B11 | 62.28 | 67.96 | 1495 | 1631 | 70–76s |
| B12 | 68.26 | 74.26 | 1638 | 1782 | 76–81s |
| B13 | 74.56 | 77.20 | 1789 | 1853 | 81–86s |
| B14 teaser | 77.50 | 80.70 | 1860 | 1937 | 86–90s |
| *(wash)* | 80.70 | 81.30 | 1937 | 1951 | — |
| **B15 outro** + đuôi | **81.30** | 83.62 (hình hết **86.00**) | **1951** | 2007 (hình hết **2064**) | outro |

B1–B6 **mặt trước** (chuyện làng); **lật ở gap B6 → B7** (gap 32.86–33.16; collapse 32.80–32.98, **mõ 32.98 = frame 792**, mở 33.00–33.30); B7–B12 **mặt sau** (Engineering, mực chàm); **lật về ở gap B12 → B13** (gap 74.26–74.56; collapse 74.20–74.38, mở 74.40–74.70); B13 mặt trước (câu kết); trượt phải→trái 77.20–77.50 sang B14 teaser; wash về giấy trắng (80.76–81.24), B15 = giấy trắng + ấn + plaque. **Tổng 2064 frame (86.00s).** Số thứ tự beat B1–B14 khớp số nhịp trong `vo.json`/script; **B15 = nhịp `outro`** (nhịp 15 trong file).

## Các tờ tranh mặt trước

Quy ước chung: **dải đất vàng hẹp** y 1230–1290 (chỉ phần khô, ngoài trời); đạo cụ chàm + giấy + teal nhạt; viền đỏ son mảnh tiết chế. Hướng: kho xóm Đông bên trái, quầy xóm Chợ bên phải.

| Tờ | Dùng ở | Bố cục |
|---|---|---|
| **Tờ H** (hook) | B1 | Nền sau: con đường đất ngang `duongDat13` x 60–900, y 520–600, **đứt ở giữa** (mép răng cưa x≈380 và x≈600) bởi dải nước `songNuoc13` x 380–600, y 480–680; **vòng đỏ** `redRing13` khoanh chỗ nước cắt (tâm (490, 580), rx 190, ry 100). Trước: quầy `stall(...,{canopy:'G', wood:null})` cx≈480, s≈0.85, **bà Hai** (`CAST.baHai`, s≈0.85) đứng sau quầy cx≈480, chân y≈1240 (đầu ≈ y 920). **Hàng người** hai bên: trái `queueRow(k,100,1240,.45,3,56,+1)` (x 100–212, quay phải), phải `queueRow(k,700,1240,.45,4,50,-1)` (x 700–850, quay trái). Dải đất y 1230–1290. Không Cam. Mái quầy teal nhưng cách nước ≥ 400px. |
| **Tờ M** (hai xóm) | B2 | Trái: `khoLuong13` cx≈200, s≈0.55 (x 70–330, chân y≈960), cạnh đó **sổ kho** `ledgerCard` (n 5→4) đứng trước kho x 90–250, y 830–960. Phải: `stall(...,{canopy:'G', wood:null})` cx≈770, s≈0.55 + **bà Hai** s≈0.5 cx≈770 (x 640–900). Giữa: con đường đất **nguyên vẹn** `duongDat13` x 60–900, y 980–1080. **Cam** `drawCourier('cam',…,'run')` s≈0.7, chân y≈1070, cầm `pageLeaf10`; đi từ cx≈560 sang trái tới cx≈330. Mũi tên hai chiều `doiChieu13` x 440–660, y 880–930. Nhãn dưới hai xóm (y 1110–1210, hai dòng, ngắt trước " ("). Dải đất y 1235–1290. Không nước. |
| **Tờ L** (đường đứt, đêm mưa) | B3 | Trời: `moon10` (200, 520, r 44), `mua13` x 100–900, y 440–900. Trái: kho `khoLuong13` s≈0.55 x 70–330 (chân y≈980). Phải: quầy `stall` s≈0.5 x 700–900. **Con đường đất** y 980–1080 đứt ở giữa: nửa trái x 60–430 (mép răng cưa), nửa phải x 630–900. **Dòng nước** `songNuoc13` x 430–630, y 700–1290 chảy qua đường (nước cắt đứt đường). **Cam** `drawCourier('cam',…,'hold')` s≈0.62, **dir −1** (nhìn sang bờ trái), cx≈820, chân y≈1075 (cách mép nước 630 ≥ 130px ✓). Dải đất vàng y 1235–1290 ở hai bờ (x 60–430, 630–900). |
| **Tờ P3** (ba khung) | B4 | Ba `panel13` xếp dọc x 80–900: khung 1 y 265–585, khung 2 y 610–930, khung 3 y 955–1290. Mỗi khung có dải nhãn trên cùng (y +10…+70, Noto Serif 700 44px, nền kem): `t1`, `t2`, `t3`. **K1 (giờ đầu: chờ):** quầy nhỏ + bà Hai (s≈0.5, cao ≈210; **đứng** — xem #7) cx≈330, `hourglass` (sand 3) cx≈640; đường đứt nhỏ (nước nét ngắn) phía sau. **K2 (chiều: đông):** `queueRow(k,160,by,.34,9,70,-1)` dài hết khung (x 160–720) quay về quầy nhỏ bên trái x 100–200. **K3 (ngày 2: hết gạo):** `noiKhong13` cx≈420, s≈0.9 (cao ≈180), một `danNonLa` s≈0.5 cx≈700 đứng, hai tay buông; `miniHouse` nhỏ phía sau. Cả ba khung không vàng. |
| **Tờ D** (bán tiếp / ngừng) | B5 | Khung chia đôi dọc bởi vạch đứng x≈540 (nét đen đôi), y 450–1290. **Nửa trái (x 70–520):** tiêu đề `dilemma_a` (Alfa 64 "BÁN TIẾP" + dòng phụ 44px) y 450–600; **kho** nhỏ `khoLuong13` s≈0.3 cx≈180 + **chồng 5 bao gạo** (đặc) y 720–1000; **quầy** nhỏ s≈0.3 cx≈400 + chồng **5 bao đặc + 5 bao ma** (`baoGao13 ghost`, nét đứt) vượt lên trên. **Nửa phải (x 560–900):** tiêu đề `dilemma_b` y 450–600 ("NGỪNG" + "đúng, nhưng chờ"); quầy nhỏ **đóng cửa** (`rao13` thanh chắn + `bienDong13` ✕ đen, tâm (730, 800)); dưới quầy `checkMark` trên cuốn sổ nhỏ (sổ luôn đúng) y 960–1060 và `queueRow(k,610,1240,.3,4,56,-1)` (dân chờ) x 610–780. Dải đất y 1235–1290 ở hai nửa. Không nhân vật tên. |
| **Tờ R6** (cụ Bá quyết) | B6 | Trên cùng (y 440–740): hai biển treo — **biển gạo** `signBoard10` x 70–420 (cx 245, w 350, h 92, y 640–732) chứa `sign_rice`; **biển ruộng** x 560–900 (cx 730, w 340, y 640–732) chứa `sign_land` (hiện từ ≈29.5). Giữa (y 760–1240): trái **quầy mở** `stall` s≈0.55 cx≈175 + **bà Hai** s≈0.55 (x 70–300); giữa **cụ Bá** (`CAST.cuBa`, s≈0.5, cao ≈215) cx≈540, chân y≈1240; phải **bàn giấy ruộng** `anThu(k,700,900,1010,1240)` với `giayRuong13` **úp** (nghiêng, mặt sau) và một `thinBook` **úp** (nằm ngang) trên bàn. Chip theo bảng biến, cột trái x 70–500 (y 1010–1200), cột phải x 560–900 (y 1010–1120), chip giá ở y 1230–1290 toàn chiều rộng x 100–900. Dải đất y 1235–1290 chỉ dưới cụ Bá. |
| **Tờ B** (mặt sau) | B7–B12 | Xem mục "Mặt sau". |
| **Tờ K** (câu kết) | B13 | Trái: `khoLuong13` s≈0.5 x 70–300 (chân y≈900), phải: `stall` s≈0.5 x 650–900; **con đường đất liền lại** `duongDat13` x 60–900, y 900–1000, còn **một khe nước hẹp** `songNuoc13` x 470–560, y 920–1030 (rút dần: 3 bước, rộng 90 → 50 → 0, hết ở ≈76.9). **Cam** (`'run'`, s≈0.75, **dir −1**, chân y≈985) chạy qua đường từ phải sang trái cầm `bookInk` nhỏ (s≈0.3, **không gáy đỏ**) ở tay gần; trong 150px quanh đầu Cam không có đỏ nào khác. **Con dấu đỏ** (ấn series, ≤70px) góc trái-trên (180, 330) đóng ≈76.6. Cartouche đỏ son y 1120–1330, x 100–900 (3 dòng). Dải đất y 1235–1290 (cách cartouche; khi cartouche in có thể che bớt). |
| **Tờ T** (teaser) | B14 | Nhà người giữ sổ `roofHouse(k,270,590,720,400,960)` (x 70–470); trên bệ (ledge y 960) cuốn sổ **dày như cái gối** `thickBook` s≈1.15 (w≈310, cao ≈235) cx≈270, cy≈840 (`bookAlcove` lớn hơn thường); **ông Lành** (`CAST.ongLanh`, `k.opt={noLedger:true, robe:'R', sleeve:'R'}`, s≈0.7, cx≈130, chân y≈1240) lật trang sổ (bút lông ở tay xa). **Hàng người chờ trước nhà:** `queueRow(k,170,1245,.5,6,58,-1)` (x 170–460, quay trái về nhà). **Mặt trời đã lên đỉnh đầu:** `sun10(k,540,505,44)`. **Cam** (`drawCourier('cam',…,'stand')`, **s≈0.95**, cx≈700, chân y≈1275, khăn đỏ ≈ y 980–1030, **dir −1** nhìn về hàng người/nhà) đứng **giữa tiền cảnh bên phải, trước giấy trắng**, không bị mái/sổ/người che. Cách: Cam–ông Lành ≥ 500px; Cam–gáy đỏ của sổ ≥ 400px; nhân vật y 830–1280 cách mái ≥ 100px. Dải đất y 1235–1290. |

## Beats

Cột "Thời gian" = mốc VO. "Biến" là khoá trong bảng biến cuối file. Mọi mốc ≈ trong nhịp là ước theo số âm tiết.

### Mặt trước — chuyện làng

| Beat | Thời gian | Visual | Chuyển động / camera | Text overlay (biến) | Vị trí | Âm thanh |
|---|---|---|---|---|---|---|
| **B1 hook** | 0.00–3.28 | **Tờ H.** Tắt tiếng vẫn hiểu: **bà Hai đứng sau quầy giữa hàng người dài; sau lưng bà con đường bị nước cắt, có vòng đỏ khoanh chỗ đứt.** Frame 0 đã có đủ bà Hai + quầy + con đường đứt để thumbnail đọc được. | Khung 0 có nét đen; khối màu vào 0.0–0.5s. Camera đẩy chậm 100→105% về phía bà Hai. ≈0.15 plaque rơi; ≈0.6–1.6 hàng người thêm người hai bên (3 → ngắt quãng, 8 fps, không đếm); ≈1.7–2.4 (lúc "không có" → "Ngừng bán") **vòng đỏ** vẽ quanh chỗ đường đứt. Ba chuyển động ngắn trong 3.28s: ngoại lệ hook. | Plaque `hook_text` ("BÁN TIẾP" Alfa 64 + "hay ngừng?" 44); phụ đề `sub_b1a` 0.00–1.97, `sub_b1b` 2.05–3.36. **Điểm đỏ: vòng khoanh chỗ đường đứt (từ ≈1.7).** (Yếm bà Hai là màu nhân vật.) | Plaque y 260–420; đường đứt y 480–680; bà Hai cx≈480, chân y≈1240; phụ đề y 1340–1460 | Mở im lặng 0.0–0.1 rồi một nốt đàn tranh; gió, tiếng chợ ồn nhẹ; nước chảy xa; vòng đỏ vẽ: tick nhẹ (woodblock, **không mõ**). |
| **B2** | 3.58–10.30 | **Tờ M.** Bản đồ hai xóm: kho lương xóm Đông (trái) có **sổ kho**; quầy bà Hai xóm Chợ (phải); **con đường đất liền** giữa hai xóm; **Cam chạy sang** cầm tờ giấy, **sổ kho bị trừ một vạch**. | Cắt từ B1 trong gap 3.28–3.58. ≈3.70 cartouche `village_head`; ≈5.8–6.9 (lúc "Kho gạo ở xóm Đông") kho + sổ kho in, nhãn `route_b` in ≈6.5; ≈6.95–8.2 (lúc "Quầy bà Hai ở xóm Chợ") quầy + bà Hai in, nhãn `route_a` in ≈7.7, mũi tên hai chiều `doiChieu13` ≈8.1; ≈8.3–9.6 (lúc "Bán bao nào, Cam chạy sang") Cam chạy 8 fps từ cx≈560 sang trái, 4–5 bước; ≈9.7 (lúc "trừ sổ kho") sổ kho mất một vạch (`ledgerCard` n 5→4, nét "gạch bỏ" 2 pha). Giữ tableau ≥0.4s tới 10.30. **Dày** (6.7s, nhiều đoạn): xem #8. | Cartouche `village_head` ("LÀNG ĐÌNH SINH" Alfa 64 + "3.000 người" serif 44); nhãn `route_a`, `route_b` (serif 700 44, hai dòng mỗi nhãn); phụ đề `sub_b2a` 3.58–5.90, `sub_b2b` 5.98–8.32, `sub_b2c` 8.40–10.38 | Cartouche y 260–420; kho x 70–330 chân y≈960; quầy x 640–900; đường y 980–1080; nhãn y 1110–1210; Cam trên đường y≈1070 | Gió luỹ tre; đàn tranh ostinato nhẹ; ấn kho "cộp" (woodblock); bước chân Cam; giấy khi vạch bị gạch. |
| **B3** | 10.60–12.76 | **Tờ L.** Đêm mưa; **dòng nước xiết cắt ngang đường duy nhất**; **Cam đứng bờ phải, nhìn sang bờ trái, bất lực.** | Cắt trong gap 10.30–10.60 (wash 0.25s). Nhịp rất ngắn 2.16s: ≈10.65 plaque; ≈10.7–11.4 mưa rơi (8 fps) + nước **dâng** vào đường (road ends răng cưa lộ ra, 3 pha 12 fps ≈11.0, 11.3, 11.6); ≈11.6–12.5 Cam giơ hai tay xoè (pose `hold` đổi `stand`, 2 bước). Tối đa 3 chuyển động liền nhau (ngoại lệ). | Plaque `cut_head` ("ĐƯỜNG ĐỨT" Alfa 64, 1 dòng); phụ đề `sub_b3` 10.60–12.84 | Plaque y 260–420; nước x 430–630; Cam cx≈820, chân y≈1075; trăng (200, 520) | Mưa (foley); nước xiết (foley, trầm); đàn tranh nốt lạc; không mõ. |
| **B4** | 13.06–17.78 | **Tờ P3.** Ba khung nối nhau: **K1** giờ đầu — bà Hai chờ cạnh đồng hồ cát; **K2** chiều — hàng người dài ra; **K3** ngày 2 — nồi không trên bếp. | Cắt trong gap 12.76–13.06. **K1 (13.06–14.34):** ≈13.10 khung 1 in + nhãn `t1`; ≈13.5–14.2 cát rơi 3 pha. **K2 (14.42–16.00):** ≈14.46 khung 2 in + `t2`; ≈14.8–15.8 hàng người dài thêm (n 3 → 9, 8 fps, đều tay). **K3 (16.08–17.78):** ≈16.12 khung 3 in + `t3`; ≈16.5–17.2 người dân đứng nhìn nồi, nắp nồi nhấc lên (2 bước). Cuối nhịp giữ ba khung cùng lúc ≥0.4s. **Dày** (4.7s, ba khung): xem #8. | Nhãn `t1`, `t2`, `t3` (không plaque lớn); phụ đề `sub_b4a` 13.06–14.34, `sub_b4b` 14.42–16.00, `sub_b4c` 16.08–17.86 | Khung y 265–585 / 610–930 / 955–1290; nhãn y +10…+70; nồi cx≈420 (K3); hàng người y 740–900 (K2) | Gió; tiếng chợ lặng dần; cát rơi: tick; tiếng đám đông tăng (K2); nồi rỗng: "cộc" nhỏ, đàn tranh một nốt hẫng (K3). |
| **B5** | 18.08–23.60 | **Tờ D.** Khung chia đôi. **Trái "Bán tiếp"**: kho còn một chồng bao, quầy có chồng **gấp đôi** — nửa trên là **bao ma nét đứt** vượt kho. **Phải "Ngừng"**: cửa quầy đóng, sổ ✓ đúng, dân đứng chờ. | Cắt trong gap 17.78–18.08. ≈18.15 hai nửa in cùng lúc; **trái (18.08–21.34):** ≈18.5 tiêu đề `dilemma_a` in; ≈19.0–19.9 (lúc "kho chỉ còn mười bao") kho + chồng bao đặc in; ≈20.1–21.2 (lúc "quầy đã bán hai mươi") chồng quầy in, **các bao ma nét đứt** hiện lần lượt (≈20.6, 20.9, 21.2); **phải (21.42–23.60):** ≈21.50 tiêu đề `dilemma_b` in; ≈21.7 quầy đóng, thanh chắn hạ 2 bước; ≈22.5 (lúc "sổ luôn đúng") `checkMark` trên sổ; ≈23.0 (lúc "dân phải chờ") hàng người thêm 2 người. Giữ ≥0.3s tới 23.60. | `dilemma_a`, `dilemma_b` (tách ở ": ": Alfa 64 + serif 44); phụ đề `sub_b5a` 18.08–19.98, `sub_b5b` 20.06–21.34, `sub_b5c` 21.42–23.68. **Điểm đỏ: không có đỏ thêm** (bà Hai không xuất hiện ở khung này; dùng khăn/vòng đỏ nào cũng thừa). | Tiêu đề trái x 70–520, y 450–600; phải x 560–900; chồng bao y 720–1000; quầy đóng cx≈730; hàng người y 1100–1240 | Tiếng bao gạo nhẹ; "cộp" thanh chắn hạ (woodblock); tick ✓; đàn tranh chậm lại ở nửa phải. |
| **B6** | 23.90–32.86 | **Tờ R6.** Bốn đoạn: **6a** cụ Bá vuốt râu, "tuỳ việc"; **6b** quầy bà Hai **mở**, biển "Mỗi nhà 1 đấu", cụ Bá chỉ về phía quầy, "đối chiếu sau"; **6c** bàn giấy ruộng, **sổ úp**, biển "Đợi thông đường", cụ Bá chỉ về phía bàn; **6d** hai cái giá: "Giá: thiếu và chờ". | Wash trong gap 23.60–23.90. **6a (23.90–25.14):** ≈24.0 plaque `rule_head`; cụ Bá vuốt râu (3 pha 8 fps). **6b (25.22–28.20):** ≈25.3 biển gạo `sign_rice` hạ 3 bước (≈25.5, 25.7, 25.9), chip `r_rice` in ≈25.6, cụ Bá quay (dir −1) chỉ tay về quầy ≈26.0; ≈26.6 chip `r_limit` in; ≈27.3–28.1 (lúc "đối chiếu sau") chip `r_after` in, mũi tên `doiChieu13` nhỏ cạnh quầy. **6c (28.28–30.62):** ≈28.4 biển ruộng `sign_land` hạ 3 bước, chip `r_land` in ≈28.9, cụ Bá quay (dir +1) chỉ tay về bàn ≈28.6; sổ úp + giấy ruộng úp in ≈29.0; ≈29.7–30.5 (lúc "đợi thông đường") biển ruộng giữ. **6d (30.70–32.94):** ≈30.8 chip `r_cost` in; hai hình nhỏ cạnh chip: **một bao gạo mỏng hơn** (mua thiếu) và **một đồng hồ cát** (chờ). Giữ khung kết ≥0.2s; làm mờ hình xuyên qua khi lật (từ 32.80). **Dày** (8.96s, bốn đoạn, hai nhân vật, hai biển, sáu chip): xem #8. | Plaque `rule_head` ("CỤ BÁ QUYẾT" Alfa 64 + "tuỳ việc" 44); biển `sign_rice`, `sign_land`; chip `r_rice`, `r_limit`, `r_after`, `r_land`, `r_cost` (xem bảng biến); phụ đề `sub_b6a` 23.90–25.14, `sub_b6b` 25.22–28.20, `sub_b6c` 28.28–30.62, `sub_b6d` 30.70–32.94. **Phụ đề, chip, plaque không chồng nhau.** **Điểm đỏ: không thêm đỏ ngoài yếm bà Hai**; vòng đỏ chỉ dùng ở B1. | Plaque y 255–420; biển y 640–732; quầy x 70–300; cụ Bá cx≈540, chân y≈1240; bàn ruộng x 700–900; chip y 1010–1290 | Gió; bút lông; biển hạ "cộp" (woodblock, **không mõ**); tiếng đám đông nhỏ ở 6b; đàn tranh dịu rồi chậm; giấy úp: sột. |

### Mặt sau (Engineering)

B7–B12 là **một tờ mặt sau (Tờ B)**, sơ đồ đổi dần theo khái niệm. Giấy dó trơn, ấm, sợi dài, không điệp; **tableau B6 (hai biển + quầy + bàn ruộng + cụ Bá, chỉ hình)** mờ xuyên qua (~8% multiply, phản chiếu) ở đầu B7 rồi mờ hẳn trước B8 (sau 38.6s) — **chữ biển và chip mặt trước không xuyên qua**. Nét đen + chàm, **một điểm nhấn đỏ duy nhất tại mỗi thời điểm**. Các hình làng (kho, quầy, bao gạo, giấy ruộng) thu nhỏ thành biểu tượng cạnh nhãn kỹ thuật, nét chàm, không tô vàng.

Bố cục chung Tờ B (B7–B12), cùng khuôn ds11:

```
y 255-420   [ plaque: NETWORK PARTITION / CAP / nhận ghi → lệch / CHỌN 2 TRONG 3 / CHỌN THEO TỪNG THAO TÁC / KHÁC VỚI LÀNG ]
y 450-1290  sơ đồ (≤ 6 khối mỗi khung), chip / chú thích ≥ 44px
y 1340-1460 Phụ đề
```

```
B8: cái cân (ASCII, x 100-900)                 B10: ba ô (x 100-860)
          [  trụ  ]                            ┌ C ──┐  ┌ A ──┐  ┌ P ──┐
   ─────────●─────────     đòn luôn bằng       │  C  │  │  A  │  │ ~~~~ │  ← ô P = nước "tự đến"
 [đĩa C]             [đĩa A]                   └─────┘  └─────┘  └──────┘
 sổ 1 bản            khung thoại + mũi tên ra            P = chịu được mạng chia cắt
 consistency         availability                        (partition tolerance)
 (đĩa kia = bóng nét đứt trống)             partition: không phải lựa chọn
   ── chỉ khi đường đứt ──                     bình thường: CAP không ép phải chọn
   C của CAP ≠ C của ACID
```

```mermaid
flowchart TB
  subgraph B7["B7 network partition"]
    A7["Cụm A: 2 máy + kho (hình)"] -.- W7["con nước"]
    W7 -.- B7c["Cụm B: 2 máy + quầy (hình)"]
    A7 ==x|"dây đứt (2 nét ĐỎ)"| B7c
  end
  subgraph B8["B8 CAP"]
    S8["Cân, đòn luôn bằng: đĩa C (sổ 1 bản) | đĩa A (khung thoại + mũi tên ra); quả cân ĐỎ trên C hoặc A, đĩa kia = bóng nét đứt"]
    N8["nhãn: chỉ khi đường đứt; chú thích: C của CAP ≠ C của ACID"]
  end
  subgraph B9["B9 hai cụm"]
    A9["A: 2 vạch + 4 = 6"] -->|"≠ ĐỎ"| B9c["B: 2 vạch + 1 = 3"]
    B9c --> X9["B: thanh chắn + biển ✕ (từ chối)"]
  end
  subgraph B10["B10 ba ô"]
    C10["C"] --- A10["A"] --- P10["P = nước tự đến"]
    T10["'chọn 2 trong 3' bị gạch ĐỎ"] -.-> C10
  end
  subgraph B11["B11 từng thao tác"]
    R11["bao gạo + vạch giới hạn (A)"] --- L11["giấy ruộng + thanh chắn (C)"]
    K11["sổ lệch ⇄ sổ khớp (đối chiếu)"]
  end
  subgraph B12["B12 khác với làng"]
    M12["máy A: mắt gạch trước con nước"] -->|"yêu cầu"| N12["máy B"]
    N12 -.->|"trả lời không tới (nét đứt)"| M12
    D12["đồng hồ: kim -> VẠCH ĐỎ"]
  end
```

Quy tắc vẽ: mọi "dòng ghi" là vạch, không số. Không vẽ quorum, witness, CP/AP, tên sản phẩm, nhiều hơn hai cụm. Không đo thời gian bằng đơn vị. Không vẽ "tần suất partition".

| Beat | Thời gian | Visual | Chuyển động / camera | Text overlay (biến) | Vị trí | Âm thanh |
|---|---|---|---|---|---|---|
| **B7** (network partition) | 33.16–38.60 | Tableau B6 **lật** sang mặt sau, mờ xuyên qua. Trên giấy dó: **hai cụm máy** (mỗi cụm một khung đứt nét chứa hai `ledgerBox` nhỏ, **n 2 vạch mỗi hộp**, khớp điểm bắt đầu của B9) trái và phải; **dây mạng nối giữa bị đứt**; giữa hai cụm **khối nước nhỏ** (`nuocIcon13`); trên mỗi cụm một biểu tượng nhỏ: kho (trái), quầy (phải). | **Mõ ở 32.98** (trong gap 32.86–33.16). Lật 2D: collapse 32.80–32.98, mở mặt sau 33.00–33.30. Plaque `np_head` rơi ≈33.55, ấn đóng ≈33.85. ≈33.8–34.5 (lúc "Trong hệ thống, đường đứt") cụm A (≈33.9) rồi cụm B (≈34.2) in; dây `cableDut13` vẽ ≈34.4 rồi **đứt** ≈34.7 (răng cưa mở ra 2 pha); khối nước in ≈35.0; ≈35.5–36.4 (lúc "giữa hai nhóm máy gọi là network partition") **hai nét đỏ** chéo ở chỗ đứt vẽ ≈35.9; ≈37.0–38.5 (lúc "phân mảnh mạng: mạng bị chia cắt") nước nhấp (3 pha 12 fps). Giữ ≥0.2s tới 38.60. | Plaque `np_head` ("NETWORK PARTITION" Alfa 64, 1 dòng + "phân mảnh mạng" 44); phụ đề `sub_b7a` 33.16–35.45, `sub_b7b` 35.53–38.68. **Điểm đỏ: hai nét đỏ ở chỗ dây đứt (từ ≈35.9).** | Plaque y 255–420; cụm A x 90–380, y 520–840; cụm B x 640–880, y 520–840; dây y≈650; nước x 440–580, y 600–780; biểu tượng kho/quầy y 440–510 | **Mõ (gỗ khô, 1 tiếng)**; giấy lật; ấn đóng; đàn tranh ngừng 0.3s rồi vào nốt nghiêm hơn ("giải thích thẳng"); dây đứt: "tách" nhỏ (woodblock); nước: foley nhẹ; nét đỏ: "cộp" trầm. |
| **B8** (CAP) | 38.90–47.22 | Wash đổi sơ đồ trong gap 38.60–38.90. **Cái cân** `canCap13`, **đòn luôn thẳng, bằng, không nghiêng**: **đĩa C** (trái) mang biểu tượng cuốn sổ một bản (`iconBanDuLieu13`) và chữ **C**; **đĩa A** (phải) mang khung thoại **có mũi tên đi ra khỏi khung** (= có hồi đáp, **không ✓**) và chữ **A**; một **quả cân đỏ** chỉ nằm được trên **một** đĩa, đĩa kia là **bóng nét đứt trống**. Dải nhãn **"chỉ khi đường đứt"** dưới cân kèm biểu tượng dây đứt nhỏ. Dưới đĩa C: nhãn `consistency`; dưới đĩa A: nhãn `availability`. Chú thích nhỏ `c_note` (hiện sau hoặc cùng lúc `lbl_c`). | ≈39.0 plaque `cap_head`; ≈39.4–40.2 (lúc "Định lý CAP nói") cân in, đòn thẳng; ≈40.3–41.6 (lúc "khi đang có partition") dải `only_cut` + dây đứt nhỏ in ≈41.0; ≈41.6–43.0 (lúc "không thể vừa luôn trả lời") quả cân đỏ **rơi xuống đĩa A**, đĩa A chùng một nấc nhỏ và sáng, mũi tên hồi đáp in, **đĩa C thành bóng nét đứt trống**; ≈42.9–44.2 (lúc "availability") nhãn `lbl_a` in ≈43.0; ≈44.3–46.3 (lúc "vừa luôn đúng như chỉ có một bản dữ liệu") quả cân đỏ **chuyển sang đĩa C** (đĩa C chùng một nấc nhỏ, sổ một bản sáng; **đĩa A thành bóng nét đứt trống**); nhãn `lbl_c` in ≈45.0; `c_note` in ≈45.3 (**không sớm hơn `lbl_c`**, giữ ≥1.9s tới 47.22). Đòn **không bao giờ nghiêng**; không có quả cân thứ hai. Giữ ≥0.2s tới 47.22. **Dày** (8.32s): xem #8. | Plaque `cap_head` ("CAP" Alfa 64 + "khi có partition: C hay A" 44); chữ `C`, `A` (Alfa ≥100); nhãn `only_cut`, `lbl_c`, `lbl_a`, `c_note`; phụ đề `sub_b8a` 38.90–41.62, `sub_b8b` 41.70–44.30, `sub_b8c` 44.38–47.30. **Điểm đỏ: quả cân (nằm một đĩa tại một thời điểm).** | Plaque y 255–420; trụ cân cx 540, y 560–1000; đòn y≈600 (luôn nằm ngang); đĩa y≈760 (C x 180–400, A x 680–900); nhãn y 880–930; `only_cut` y 970–1040; `c_note` y 1080–1160 (1 dòng, rộng ≤ 800) | Tick nhẹ khi đĩa chùng (woodblock); quả cân đỏ rơi: "cộp" trầm; đàn tranh nốt chọn; chiêng nhỏ khẽ khi `c_note` hiện. |
| **B9** (hai bên) | 47.52–51.84 | Wash đổi sơ đồ trong gap 47.22–47.52. Hai máy **A** (trái) và **B** (phải), **cùng bắt đầu 2 vạch** (khớp B7), **khối nước ở giữa**, dây đứt. **Cả hai bên cùng ghi**: bút `penIcon` trên mỗi hộp; **A thêm 4 vạch (thành 6), B thêm 1 vạch (thành 3)**; giữa hai hộp **dấu ≠ đỏ** (hiệu 3 vạch). Sau đó **hộp B bị thanh chắn** (`rao13`) và **biển ✕** (`bienDong13`) treo dưới, mũi tên ghi vào B đứng khựng; hộp A vẫn ghi. | ≈47.6 plaque `cap_a`; ≈47.7–48.6 (lúc "Bên nào vẫn nhận ghi") hai bút chấm xuống, vạch thêm ở hai hộp (A +4 → 6, B +1 → 3, 2 pha 8 fps); ≈48.9–49.7 (lúc "hai bên sẽ lệch nhau") ≠ đỏ vẽ ≈49.2; ≈49.9 chip `cap_b` in; ≈50.2–50.9 (lúc "Muốn không lệch") ≠ đỏ mờ; ≈51.0–51.7 (lúc "một bên phải tạm từ chối") thanh chắn hạ 2 bước ở hộp B, biển ✕ hạ ≈51.4. Giữ ≥0.1s tới 51.84. | Plaque `cap_a` ("NHẬN GHI → LỆCH" Alfa 64, mũi tên vẽ hình); chip `cap_b` ("giữ đúng → một bên từ chối" serif 44); phụ đề `sub_b9a` 47.52–49.72, `sub_b9b` 49.80–51.92. **Điểm đỏ: ≠ (47.7–50.2), rồi ✕ trên biển (từ ≈51.4).** | Plaque y 255–420; A x 100–400, y 480–760; B x 640–880, y 480–760; nước x 450–570; `cap_b` y 880–960; biển ✕ x 650–870, y 790–880 | Bút sột; tick vạch; ≠ đỏ: "cộp" trầm; thanh chắn hạ: gỗ chặn; đàn tranh nốt hẫng. |
| **B10** (chọn 2 trong 3) | 52.14–61.98 | Wash trong gap 51.84–52.14. Trên cùng plaque **"CHỌN 2 TRONG 3"** với ✕; dưới là **ba ô C – A – P**: **ô P** đổi thành **biểu tượng con nước** (nước + mũi tên chấm "tự đến" từ trên vào) kèm **nhãn nhỏ dưới ô P**; hai chip: `p_choice` và `normal_note`. Cuối nhịp **ô C chuyển viền đứt** (nới) kèm 3 nét "nhanh" bên cạnh. | ≈52.3 plaque `two_of_three` rơi + ✕ ≈52.6; ≈52.6–53.4 ba ô in lần lượt (C ≈52.7, A ≈52.9, P ≈53.1); ≈53.6–54.3 (lúc "dễ gây hiểu sai") **nét gạch đỏ** kẻ qua "CHỌN 2 TRONG 3" (reveal 0.4s); ≈54.5–55.5 (lúc "Mạng đứt hay không") ô P đổi sang `water` (nước + mũi tên chấm tới); nhãn `p_label` in ≈55.0; ≈55.5–56.6 (lúc "mình đâu được chọn") chip `p_choice` in ≈55.5; ≈56.8–58.0 (lúc "Và lúc đường thông") nước ở ô P **rút** (khe nhỏ lại, 3 pha) nhưng ô P vẫn hiện; ≈57.9–60.0 (lúc "CAP không bắt mình bỏ C hay A") chip `normal_note` in ≈58.0, ô C và A **sáng** cùng lúc; ≈60.0–61.9 (lúc "dù có hệ thống vẫn nới C cho nhanh") ô C chuyển `dashed` (viền đứt) ≈60.4 và 3 nét tốc độ in ≈60.9. Giữ ≥0.1s tới 61.98. **Dày** (9.84s, nhiều chữ): xem #8. | Plaque `two_of_three` ("CHỌN 2 TRONG 3" Alfa 64 hoa, nghiêng nhẹ; ✕ vẽ hình bên trái, nét gạch đỏ vẽ hình); chữ `C`, `A`, `P` (Alfa ≥100); `p_label` (nhãn nhỏ dưới ô P), `p_choice`, `normal_note`; phụ đề `sub_b10a` 52.14–54.40, `sub_b10b` 54.48–56.66, `sub_b10c` 56.74–59.92, `sub_b10d` 60.00–62.06. **Điểm đỏ: nét gạch trên "chọn 2 trong 3" (từ ≈53.6, giữ tới hết).** | Plaque y 255–400; ô C x 100–320, A x 370–590, P x 640–860, y 450–680; `p_label` y 700–800 (hai dòng, x 100–900, có ngoặc chỉ lên ô P); `p_choice` y 830–890; `normal_note` y 920–1010 (≤ 2 dòng); nét tốc độ cạnh ô C y 540–600 | Tick ba ô; gạch đỏ: "cộp" trầm; nước (foley nhẹ); ô sáng: tick nhẹ; đàn tranh giải nốt; sáo kéo ngắn. |
| **B11** (từng thao tác) | 62.28–67.96 | Wash nhẹ trong gap 61.98–62.28. **Hai biểu tượng**: trái **bao gạo + vạch giới hạn** (kèm chữ **A**), phải **giấy ruộng + thanh chắn** (kèm chữ **C**, dừng hẳn); giữa chúng không có mũi tên. Hàng dưới: **hai cuốn sổ nhỏ lệch nhau** (n 3 và n 5) nối bằng **mũi tên đối chiếu ⇄**; sau khi đối chiếu, **hai cuốn khớp** (cùng n 5), một vạch nhỏ nhô thêm được **khoanh** (bù). | ≈62.4 plaque `perop_head` ("CHỌN THEO" / "TỪNG THAO TÁC", 2 dòng); ≈62.9–64.0 (lúc "Mỗi việc có thể chọn khác nhau") hai biểu tượng in lần lượt (bao gạo ≈63.0, giấy ruộng ≈63.4); ≈64.1–65.1 (lúc "mở có giới hạn") vạch giới hạn trên bao gạo + chip `lim_chip` in ≈64.5; ≈65.1–66.0 (lúc "hoặc dừng hẳn") thanh chắn hạ trên giấy ruộng (2 bước); ≈66.1–67.2 (lúc "Đường thông thì đối chiếu") hai sổ lệch + `doiChieu13` in ≈66.4; ≈67.2–67.9 (lúc "bù sai sót") sổ khớp, vòng khoanh ≈67.5 + chip `recon_chip` in ≈67.3. Giữ ≥0.1s tới 67.96. | Plaque `perop_head`; chữ `A`, `C` (Alfa ≥100) cạnh hai biểu tượng; chip `lim_chip` ("giới hạn"), `recon_chip` ("khôi phục & bù"); phụ đề `sub_b11a` 62.28–66.00, `sub_b11b` 66.08–68.04. **Điểm đỏ: vòng khoanh chỗ "bù" (từ ≈67.5).** | Plaque y 255–420; bao gạo x 100–400, y 470–760; giấy ruộng x 560–880, y 470–760; chip `lim_chip` y 790–840; hai sổ x 100–340 / 560–800, y 900–1030; chip `recon_chip` y 1070–1130 | Tick nhẹ; thanh chắn hạ: gỗ chặn; mũi tên đối chiếu: tick đôi; vòng đỏ: "cộp" trầm; đàn tranh nốt giải một phần. |
| **B12** (khác với làng) | 68.26–74.26 | Wash trong gap 67.96–68.26. Hàng trên: **máy A** (trái) và **máy B** (phải) cách nhau một **khối nước** (nhỏ). Dưới máy A: **con mắt gạch chéo** (`eyeIcon` + `xMark13`), nét chấm tới khối nước (máy **không thấy** con nước). Hàng giữa: **mũi tên yêu cầu** từ A sang B (đặc) và **mũi tên trả lời** từ B về A (`dashedGhostArrow`, **không bao giờ tới**), ba chấm "…" (`dots11`) nhấp. Bên phải **đồng hồ** `timeoutDial` (kim quay tới **vạch đỏ** = hết hạn). | ≈68.4 plaque `differs_head`; ≈68.7–69.5 chip `differs_note` in (giữ tới hết nhịp); ≈69.5–70.8 (lúc "máy không thấy con nước") hai máy + nước in, mắt + ✕ in ≈70.2; ≈70.9–72.2 (lúc "chỉ thấy bên kia chậm trả lời") mũi tên yêu cầu in ≈71.0, mũi tên trả lời nét đứt chạy nửa đường rồi **dừng** ≈71.6, "…" nhấp 2 bước ≈71.9; ≈72.3–74.1 (lúc "và tự định chậm bao lâu thì coi là đứt") đồng hồ in ≈72.4, kim quay 3 bước tới vạch đỏ ≈73.7. Giữ ≥0.2s tới 74.26. | Plaque `differs_head` ("KHÁC VỚI LÀNG" Alfa 64, 1 dòng); chip `differs_note` (2 dòng); phụ đề `sub_b12a` 68.26–70.78, `sub_b12b` 70.86–72.24, `sub_b12c` 72.32–74.34. **Điểm đỏ: vạch quá hạn trên đồng hồ (từ ≈73.7).** | Plaque y 255–400; chip y 420–520 (2 dòng); máy A x 100–300, y 560–760; máy B x 640–840, y 560–760; nước x 430–550; mắt x 170–330, y 790–880; mũi tên y 900–960; đồng hồ cx≈750, y 1000–1120 (r 100) | Nhịp chờ: tick thưa; đồng hồ: tick đều; vạch đỏ: "cộp" trầm; đàn tranh nốt chưa giải. |

### Quay lại mặt trước, teaser và đuôi

| Beat | Thời gian | Visual | Chuyển động / camera | Text overlay (biến) | Vị trí | Âm thanh |
|---|---|---|---|---|---|---|
| **B13** (câu kết) | 74.56–77.20 | Mặt trước: **Tờ K**. Nước rút, **đường liền lại**; **Cam chạy qua đường với cuốn sổ đối chiếu**; **con dấu đỏ** đóng góc trái-trên. | Lật ngược 2D: collapse 74.20–74.38, mở mặt trước 74.40–74.70. Khoá khung. Cartouche đỏ son in từng dòng: dòng 1 "Khi đường đứt," ≈74.65; dòng 2 "không thể vừa luôn đúng" ≈75.35; dòng 3 "vừa luôn mở cửa." ≈76.40. Khe nước rút 3 bước (≈75.2, 75.9, 76.6); Cam chạy qua đường từ ≈74.8 tới ≈76.6 (8 fps); ấn đóng ≈76.6 (scale 1.35→1) ở góc trái-trên. Giữ cartouche tới 77.18. Nhịp 2.64s: tối đa 3 chuyển động. | `closing_line` cartouche đỏ son 44px (3 dòng), làm **phụ đề thay thế** cho nhịp này | Cartouche y 1120–1330, x 100–900 (**cách phụ đề y 1340 ≥10px**); tranh y 450–1080; ấn x≈180, y≈330; Cam y 760–990 | Đàn tranh giai điệu đầy; ấn đóng thump + giấy dính; sáo kéo dài; nước rút (foley). |
| **B14 teaser** | 77.50–80.70 | **Tờ T.** Ở nhà người giữ sổ, **ông Lành lật cuốn sổ dày như cái gối**; **hàng người chờ trước nhà**; **mặt trời ở đỉnh đầu**; **Cam đứng giữa tiền cảnh bên phải, to, rõ**, nhìn về phía hàng người. | Trượt phải→trái 0.25s trong gap 77.20–77.50. ≈77.60 plaque `next_ep`; ≈77.8 nhà + sổ + sun in; ≈78.0 Cam in; ≈78.3–79.2 (lúc "làng năm nghìn người") hàng người thêm (n 3 → 6, 8 fps, đều tay); ≈79.3–80.3 (lúc "ghi một dòng vào sổ") ông Lành lật trang sổ (3 pha 8 fps); ≈80.2 Cam ngoái nhìn trái–phải (2 bước). Khung cuối giữ ≥0.5s tới 80.70 (Cam rõ nhất ở khung cuối). Nhịp 3.2s: tối đa 3 chuyển động. | Plaque `next_ep` ("TẬP SAU" Alfa 64 + "Cuốn sổ dày quá" 44); phụ đề `sub_b14a` 77.50–79.00, `sub_b14b` 79.08–80.78 | Plaque y 260–420; mặt trời (540, 505); sổ cx≈270, cy≈840; ông Lành cx≈130, chân y≈1240; **Cam cx≈700, s≈0.95, chân y≈1275, khăn y≈980–1030**; hàng người x 170–460; phụ đề y 1340–1460 | Nhạc hẫng: sáo kết ở nốt chưa giải; giấy sột soạt; bút lông; tiếng đám đông thưa; im dần. |
| **Khoảng lặng / wash** | 80.70–81.30 | Tranh B14 **rút về giấy trắng**. | 80.76–81.24 wash (8 fps): mảng màu rút dần, còn nét đen mờ rồi giấy trắng. Phụ đề `sub_b14b` tắt 80.78. Nhạc nhỏ dần, nốt sáo tắt. | — | — | Im lặng gần như hoàn toàn 81.10–81.30. |
| **B15 outro + đuôi** | **81.30–83.62** (VO outro) → hình hết **86.00** (frame 2064) | Giấy trắng, **con ấn đỏ** giữa khung kèm **plaque miễn trừ** (2 dòng: `disclaimer_fiction`, `disclaimer_tts`) hiện **cùng lúc câu outro được đọc**; phụ đề cháy hiện nguyên văn câu outro ở vị trí phụ đề chuẩn. | Ấn đóng giữa khung (scale 1.35→1) 0–0.2s sau start outro; plaque reveal 0.35s từ **đúng start outro (81.30)**; giữ tĩnh tới hết đuôi (≥3s). Nhạc: một nốt đàn tranh ngân ≈ +0.36s sau start (thấp hơn VO ~10 dB), tắt dần, **im lặng ~0.7s cuối** (85.30–86.00). Phụ đề `sub_outro` in tại start outro (reveal 0.2s), giữ tới outro hết + 0.1s (83.72) rồi fade. Sau khi outro đọc xong còn 2.38s (≥0.8s yêu cầu). | `disclaimer_fiction` + `disclaimer_tts` (hai dòng trong một plaque nhỏ, 44px); `sub_outro` (= `outro_line`) | Ấn y≈760 (cao ≈110px); plaque y 950–1130, x 100–900; phụ đề y 1340–1460 (**không chạm plaque**: cách 210px) | Một nốt đàn tranh ngân, VO outro, sau đó im lặng hoàn toàn. |

## Phụ đề: nguyên văn từng mẩu

Nguyên văn lấy từ `text` trong `vo.json` (khớp script v2.3 từng ký tự), chỉ cắt ở dấu câu hoặc ranh giới câu. Mốc ≈ ước theo số âm tiết; chuẩn hoá bằng căn mốc từ audio trước khi khoá. Ghép các mẩu trong một nhịp ra đúng `text` của nhịp đó. **Mọi mẩu ≤ 66 ký tự, ≤ 2 dòng** ở 44px. Phụ đề viết **`CAP`**, không viết cách đọc.

| Id | ≈ Bắt đầu–kết thúc (s) | Nội dung |
|---|---|---|
| `sub_b1a` | 0.00–1.97 | Bán tiếp thì có thể bán gạo không có. |
| `sub_b1b` | 2.05–3.36 | Ngừng bán thì cả xóm đói. |
| `sub_b2a` | 3.58–5.90 | Làng Đình Sinh, năm ấy có ba nghìn người. |
| `sub_b2b` | 5.98–8.32 | Kho gạo ở xóm Đông. Quầy bà Hai ở xóm Chợ. |
| `sub_b2c` | 8.40–10.38 | Bán bao nào, Cam chạy sang trừ sổ kho. |
| `sub_b3` | 10.60–12.84 | Một đêm mưa, nước cắt con đường duy nhất. |
| `sub_b4a` | 13.06–14.34 | Giờ đầu: bà Hai chờ. |
| `sub_b4b` | 14.42–16.00 | Buổi chiều: hàng người dài ra. |
| `sub_b4c` | 16.08–17.86 | Ngày thứ hai: có nhà hết gạo nấu. |
| `sub_b5a` | 18.08–19.98 | Bán tiếp, có khi kho chỉ còn mười bao |
| `sub_b5b` | 20.06–21.34 | mà quầy đã bán hai mươi. |
| `sub_b5c` | 21.42–23.68 | Ngừng bán thì sổ luôn đúng — nhưng dân phải chờ. |
| `sub_b6a` | 23.90–25.14 | Cụ Bá quyết: tuỳ việc. |
| `sub_b6b` | 25.22–28.20 | Gạo cứu đói vẫn bán, mỗi nhà một đấu, đối chiếu sau. |
| `sub_b6c` | 28.28–30.62 | Còn giấy mua bán ruộng thì dừng, đợi thông đường. |
| `sub_b6d` | 30.70–32.94 | Cái giá: có nhà mua thiếu, có việc phải chờ. |
| `sub_b7a` | 33.16–35.45 | Trong hệ thống, đường đứt giữa hai nhóm máy |
| `sub_b7b` | 35.53–38.68 | gọi là network partition — phân mảnh mạng: mạng bị chia cắt. |
| `sub_b8a` | 38.90–41.62 | Định lý CAP nói: khi đang có partition, |
| `sub_b8b` | 41.70–44.30 | không thể vừa luôn trả lời — availability — |
| `sub_b8c` | 44.38–47.30 | vừa luôn đúng như chỉ có một bản dữ liệu — consistency. |
| `sub_b9a` | 47.52–49.72 | Bên nào vẫn nhận ghi, hai bên sẽ lệch nhau. |
| `sub_b9b` | 49.80–51.92 | Muốn không lệch, một bên phải tạm từ chối. |
| `sub_b10a` | 52.14–54.40 | Câu "chọn 2 trong 3" dễ gây hiểu sai. |
| `sub_b10b` | 54.48–56.66 | Mạng đứt hay không, mình đâu được chọn. |
| `sub_b10c` | 56.74–59.92 | Và lúc đường thông, CAP không bắt mình bỏ C hay A — |
| `sub_b10d` | 60.00–62.06 | dù có hệ thống vẫn nới C cho nhanh. |
| `sub_b11a` | 62.28–66.00 | Mỗi việc có thể chọn khác nhau: mở có giới hạn, hoặc dừng hẳn. |
| `sub_b11b` | 66.08–68.04 | Đường thông thì đối chiếu, bù sai sót. |
| `sub_b12a` | 68.26–70.78 | Khác với làng ở chỗ: máy không thấy con nước, |
| `sub_b12b` | 70.86–72.24 | chỉ thấy bên kia chậm trả lời — |
| `sub_b12c` | 72.32–74.34 | và tự định chậm bao lâu thì coi là đứt. |
| B13 | 74.56–77.18 | thay bằng cartouche đỏ son `closing_line` (cùng nguyên văn: "Khi đường đứt, không thể vừa luôn đúng vừa luôn mở cửa.") |
| `sub_b14a` | 77.50–79.00 | Nhưng rồi… làng năm nghìn người, |
| `sub_b14b` | 79.08–80.78 | ghi một dòng vào sổ phải chờ nửa buổi. |
| `sub_outro` (= `outro_line`) | 81.30–83.72 | Follow kênh và ấn thích để không bỏ lỡ video mới! |

Các mẩu tắt ≥0.08s trước khi mẩu sau in; cột "kết thúc" là mốc giữ lý tưởng, motion-producer thu về `start` mẩu sau − 0.08s khi có chồng. Phụ đề là lớp phủ riêng, không lật cùng tranh. Kiểm ghép: B1 = `b1a`+`b1b`; B2 = `b2a`…`b2c`; B4 = `b4a`…`b4c`; B5 = `b5a`…`b5c`; B6 = `b6a`…`b6d`; B7 = `b7a`+`b7b`; B8 = `b8a`…`b8c` (ghép: "Định lý CAP nói: khi đang có partition, không thể vừa luôn trả lời — availability — vừa luôn đúng như chỉ có một bản dữ liệu — consistency."); B9 = `b9a`+`b9b`; B10 = `b10a`…`b10d` (giữ dấu " ngoặc kép trong `b10a` như `text`); B11 = `b11a`+`b11b`; B12 = `b12a`…`b12c`; B14 = `b14a`+`b14b` (giữ dấu "…") — ghép đúng `text` trong `vo.json`. Mẩu ngắn hơn quy tắc max(1.8s, nói + 0.6s): `sub_b4a` (1.3s), `sub_b4c` (1.8s ok), `sub_b6a` (1.2s), `sub_b1b` (1.3s), `sub_b7a` ok — xem #9.

## Bảng biến chữ (tái dùng cho bản EN, tạm dừng)

Thuật ngữ giữ nguyên chính tả gốc trong mọi ngôn ngữ. Chuỗi có " — " / " · " / ": " tách thành tiêu đề + dòng phụ (tách ở dấu ngăn **đầu tiên**) trừ khi ghi khác. Mũi tên, ✕, ✓, "…", ⇄, vạch, đồng hồ vẽ bằng hình (trừ khi ghi "glyph").

| Khoá | Giá trị VI | Ghi chú |
|---|---|---|
| `hook_text` | Bán tiếp — hay ngừng? | plaque B1, tách ở " — ": "BÁN TIẾP" + "hay ngừng?"; script on-screen nhịp 1; `ASSUMPTION` |
| `village_head` | Làng Đình Sinh · 3.000 người | cartouche B2, tách ở " · ": "LÀNG ĐÌNH SINH" + "3.000 người"; dấu chấm ngăn nghìn (EN: 3,000); script on-screen nhịp 2; `ASSUMPTION` |
| `route_label` | Quầy bà Hai (xóm Chợ) ⇄ Sổ kho (xóm Đông) | chuỗi gốc script nhịp 2; tách ở " ⇄ " thành `route_a` + `route_b`; ⇄ vẽ hình (`doiChieu13`) |
| `route_a` | Quầy bà Hai (xóm Chợ) | nhãn dưới quầy B2; ngắt dòng trước " (": "Quầy bà Hai" / "(xóm Chợ)"; serif 700 44 |
| `route_b` | Sổ kho (xóm Đông) | nhãn dưới kho B2; "Sổ kho" / "(xóm Đông)" |
| `cut_head` | Đường đứt | plaque B3 (Alfa 64, 1 dòng, hoa); script on-screen nhịp 3; `ASSUMPTION` |
| `t1` | Giờ đầu: chờ | nhãn khung K1 (B4); script on-screen nhịp 4 |
| `t2` | Chiều: đông | nhãn khung K2 |
| `t3` | Ngày 2: hết gạo | nhãn khung K3 |
| `dilemma_a` | Bán tiếp: có thể bán quá | tiêu đề nửa trái B5, tách ở ": ": "BÁN TIẾP" Alfa 64 + "có thể bán quá"; script on-screen nhịp 5 |
| `dilemma_b` | Ngừng: đúng, nhưng chờ | tiêu đề nửa phải B5: "NGỪNG" + "đúng, nhưng chờ" |
| `rule_head` | Cụ Bá quyết — tuỳ việc | plaque B6, tách ở " — ": "CỤ BÁ QUYẾT" + "tuỳ việc"; **không có trong cột on-screen của script**, lấy từ VO nhịp 6 (xem #5) |
| `sign_rice` | Mỗi nhà 1 đấu | chữ trên biển gạo B6, serif 700 44; script Visual nhịp 6; `ASSUMPTION` |
| `sign_land` | Đợi thông đường | chữ trên biển ruộng B6; script Visual nhịp 6; `ASSUMPTION` |
| `r_rice` | Gạo cứu đói: bán | chip B6; script on-screen nhịp 6 |
| `r_limit` | giới hạn 1 đấu/nhà | chip B6 (trùng nghĩa với `sign_rice`; bỏ chip này nếu QA thấy rối — xem #8) |
| `r_after` | đối chiếu sau | chip B6 |
| `r_land` | Giấy ruộng: dừng | chip B6 |
| `r_cost` | Giá: thiếu và chờ | chip B6, serif italic 44 |
| `np_head` | NETWORK PARTITION · phân mảnh mạng | plaque B7, tách ở " · ": "NETWORK PARTITION" (Alfa 64) + "phân mảnh mạng"; script on-screen nhịp 7; `FACT [S1][S2]` |
| `cap_head` | CAP · khi có partition: C hay A | plaque B8, tách ở " · ": "CAP" + "khi có partition: C hay A"; script on-screen nhịp 8; `FACT [S3][S2]` |
| `only_cut` | chỉ khi đường đứt | dải nhãn dưới cân B8; script Visual nhịp 8 |
| `lbl_c` | consistency | nhãn dưới đĩa C, mono 44; thuật ngữ trong VO nhịp 8 |
| `lbl_a` | availability | nhãn dưới đĩa A, mono 44; thuật ngữ trong VO nhịp 8 |
| `c_note` | C của CAP ≠ C của ACID | chú thích nhỏ B8, serif 44, 1 dòng; chữ theo re-check storyboard 2026-10-28 (S2); **hiện sau hoặc cùng lúc `lbl_c`**; `≠` kiểm font (U+2260), nếu thiếu thì vẽ hình; xem #4 |
| `cap_a` | nhận ghi → lệch | plaque B9 (Alfa 64 hoa "NHẬN GHI" + mũi tên hình + "LỆCH"); script on-screen nhịp 9; `FACT [S1]` |
| `cap_b` | giữ đúng → một bên từ chối | chip B9 (mũi tên vẽ hình); script on-screen nhịp 9; `FACT [S1]` |
| `two_of_three` | chọn 2 trong 3 | plaque B10 (Alfa 64 hoa), ✕ và nét gạch đỏ vẽ hình; script on-screen nhịp 10; `FACT [S1][S2]` |
| `p_label` | P = chịu được mạng chia cắt (partition tolerance) | nhãn nhỏ dưới ô P (B10); ngắt: "P = chịu được mạng chia cắt" / "(partition tolerance)"; từ fact-check (#7 vòng 1) |
| `p_choice` | partition: không phải lựa chọn | chip B10; script on-screen nhịp 10; `FACT [S1][S2]` |
| `normal_note` | bình thường: CAP không ép phải chọn | chip B10 (≤ 2 dòng); script on-screen nhịp 10 (v2); `FACT [S1]` |
| `perop_head` | Chọn theo từng thao tác | plaque B11: "CHỌN THEO" / "TỪNG THAO TÁC" (2 dòng Alfa 64, tách thủ công); script on-screen nhịp 11 |
| `lim_chip` | giới hạn | chip B11 (mono 44); script on-screen nhịp 11 |
| `recon_chip` | khôi phục & bù | chip B11; script on-screen nhịp 11; `FACT [S1]` |
| `differs_label` | Khác với làng: không thấy đường đứt — chỉ thấy chậm, rồi tự đặt hạn | chuỗi gốc script on-screen nhịp 12; tách ở ": " → `differs_head` + `differs_note` |
| `differs_head` | KHÁC VỚI LÀNG | plaque B12 (Alfa 64, 1 dòng) |
| `differs_note` | không thấy đường đứt — chỉ thấy chậm, rồi tự đặt hạn | chip B12 (2 dòng: ngắt sau "—"); `FACT [S1]` |
| `closing_line` | Khi đường đứt, không thể vừa luôn đúng vừa luôn mở cửa. | cartouche đỏ son 3 dòng (ngắt: "Khi đường đứt," / "không thể vừa luôn đúng" / "vừa luôn mở cửa."); nhãn `OPINION` trong script (câu kết series, đúng về kỹ thuật) |
| `next_ep` | Tập sau: Cuốn sổ dày quá | plaque B14, tách ở ": ": "TẬP SAU" + "Cuốn sổ dày quá"; script on-screen nhịp 14; `ASSUMPTION` |
| `outro_line` = `sub_outro` | Follow kênh và ấn thích để không bỏ lỡ video mới! | phụ đề cháy nguyên văn; lấy từ `series/dinh-sinh/outro.vi.txt`, **không sửa** |
| `disclaimer_fiction` | Làng Đình Sinh là làng hư cấu. | theo `publish-notes.md` |
| `disclaimer_tts` | Giọng đọc được tạo bằng TTS. | |
| `sub_*` | xem bảng phụ đề | đồng bộ với `vo.json` (`text`) |

## Nhân vật và prop dùng

**Nhân vật (`cast.js`):** `baHai` (B1, B2, B4 K1, B6), `cam` / `drawCourier('cam')` (B2 chạy, B3 `hold`/`stand`, B13 chạy, B14 `stand`), `cuBa` (B6; `k.opt` vuốt râu / `point`), `ongLanh` (B14; `noLedger`, `robe:'R'`, `sleeve:'R'`), `danNonLa` (B1, B4, B5, B6, B14 trong `queueRow`). Không gắn tên chữ lên hình. Đã đối chiếu `series/dinh-sinh/cast.md`: đội Quýt/Dừa/Mít/Na, bác Thiết, chú Tào không xuất hiện (**chú Tào** là thủ kho theo bible, nhưng script ds13 không có; kho chỉ là toà nhà + sổ kho).

**Prop có sẵn:** xem "Tái dùng" (từ `props.js`, `props8`–`props11`).

**Prop MỚI cần vẽ:** `khoLuong13`, `baoGao13`, `duongDat13`, `songNuoc13`, `mua13`, `noiKhong13`, `canCap13` (+ `iconBanDuLieu13`, `iconTraLoi13`), `cumMay13`, `cableDut13`, `nuocIcon13`, `celCAP13`, `giayRuong13`, `bienDong13`, `rao13`, `doiChieu13`, `panel13`, `redRing13`, `xMark13`; tờ tranh H, M, L, P3, D, R6, K, T, B.

## Ghi chú cho motion-producer

- Mọi `start` lấy từ `vo.json` (đã dùng ở bảng "Lưới thời gian"); frame = round(giây × 24). Đặt VO ở frame 0, không đổi tốc độ. Nhịp 14 hết 80.70s (frame 1937); outro 81.30–83.62s; hình hết 86.00s = **frame 2064**.
- **Đuôi bắt buộc:** ấn đỏ + `disclaimer_fiction` + `disclaimer_tts` **hiện đúng lúc** outro bắt đầu (81.30s), plaque giữ ≥3s, kết thúc hình ≥0.8s sau khi outro đọc xong (2.38s). Phụ đề outro ở vị trí chuẩn (y 1340–1460), plaque ở y 950–1130: **không chồng nhau, không dưới y=1470**. Kiểm trên khung UI TikTok/Reels/Shorts.
- Wash nhịp 14 → giấy trắng nằm trong khoảng lặng 80.70–81.30; không bắt đầu trước khi VO nhịp 14 kết thúc (80.70).
- **Mõ một lần duy nhất** (32.98 = frame 792). Không dùng mõ cho tick, "cộp", biển hạ, ấn đóng.
- **⚠ Mặt sau chỉ được vẽ đúng những gì script nói:**
  - B7: hai nhóm máy, **đường nối giữa hai nhóm bị đứt**; không vẽ nhiều hơn hai nhóm. Hình kho/quầy chỉ là biểu tượng cạnh nhóm, không thêm chữ.
  - B8: phạm vi CAP gắn với **"khi đang có partition"** (dải `only_cut` bắt buộc). Luôn trả lời = A (mọi máy không hỏng trả lời không lỗi, S2); luôn đúng như chỉ có một bản dữ liệu = C (linearizability, S2) — **không** vẽ C thành "ACID". Quả cân đỏ chỉ minh hoạ "không vừa C vừa A" lúc đường đứt; đòn luôn bằng, **không** nghiêng, **không** thang điểm liên tục, **không** số, **không** ✓ ở đĩa A.
  - B9: "bên nào vẫn nhận ghi, hai bên sẽ lệch" = **cả hai bên cùng ghi**, cùng bắt đầu 2 vạch, A thành 6, B thành 3 (hiệu 3 vạch); "muốn không lệch, một bên phải tạm từ chối" = **một** bên bị chắn (B), bên kia (A) vẫn ghi. Không vẽ quorum, không vẽ cách giải quyết xung đột.
  - B10: "chọn 2 trong 3" bị gạch (hiểu sai); ô P là **"tự đến"** (không phải lựa chọn): nước + mũi tên đến từ ngoài vào; **không** ghi chữ "CP", "AP" ở đâu cả; nhãn P đầy đủ. "Lúc đường thông, CAP không bắt mình bỏ C hay A — dù có hệ thống vẫn nới C cho nhanh": ô C và A sáng cùng lúc, rồi **chỉ ô C** viền đứt (nới) — không vẽ A bị nới, không nói "hiếm partition", không số.
  - B11: **mỗi việc chọn khác nhau**: bao gạo (A, có giới hạn) và giấy ruộng (C, dừng hẳn); đường thông: **đối chiếu, bù sai sót** (khớp ví dụ ATM của Brewer, S1). Không vẽ con số giới hạn ngoài "1 đấu/nhà" đã có ở B6.
  - B12: máy **không thấy con nước** (mắt gạch), chỉ thấy bên kia chậm trả lời; **tự đặt hạn** (đồng hồ không số, không đơn vị). Không vẽ cách giải quyết (witness, quorum), không vẽ "partition toàn cục".
  - Không thêm số liệu (phần trăm, giây, số lượng máy) ngoài các chuỗi trong bảng biến.
- **Cam / bà Hai (mảng đỏ):** B1, B4 chỉ bà Hai; B3, B13, B14 chỉ Cam; B2 có cả hai nhưng cách ≥200px (xem "Quy ước dựng"). **Khung teaser B14: Cam phải nổi bật** — tiền cảnh, giấy trắng phía sau, không bị che bởi mái, nước, sổ, người khác; chạy kiểm tra trên khung nhỏ (chiều rộng 360px) xem còn nhận ra Cam không.
- **Vàng:** kiểm diện tích vàng từng cảnh <12% (mục tiêu <8%). Nơi dễ vượt: dải đất B2, B3, B5, B6, B13, B14 (giữ y 1235–1290 hẹp); `stall` phải truyền `{canopy:'G', wood:null}` (mặc định có vàng); **không** gọi `granaryHouse`/`mailbox` mặc định; không vàng trên nước, đường đất, mái, bao gạo, sổ, biển, mặt sau.
- **Cảnh nước:** dùng `flood` có sẵn qua `songNuoc13`/`nuocIcon13` (nước 12 fps). Teal của mái kho/quầy cách nước ≥ 100px; Cam cách mép nước ≥ 130px.
- **Hiệu ứng "xuyên giấy":** hình mờ xuyên qua chỉ lấy **hình** của tableau B6, không gồm chữ (biển, chip, plaque). Mờ hẳn trước 38.6s.
- Kiểm thử trên điện thoại: xem preview trong khung UI TikTok/Reels/Shorts (phụ đề không bị che, phải/dưới trống).
- Không thêm lời đọc, thuật ngữ, con số hay nhãn kỹ thuật ngoài bảng biến. Phát hiện ý kỹ thuật cần đổi → ghi vào "Vấn đề cần quyết" và báo quay lại fact-check.

## Từ ASR nghe sai trong `vo.json` (để QA nghe lại)

`asr_diffs` ghi (từ script → ASR nghe). **QA nghe lại toàn bộ VO**, đặc biệt các chỗ in đậm.

| Nhịp | Thời điểm VO | Diff | Ý nghĩa / việc cần làm |
|---|---|---|---|
| 2 | 3.58–10.30 | "làng đình" → "cảm bình"; "trừ" → "chư" | **Nghe tên "Làng Đình Sinh" và "trừ sổ kho"** có rõ không (tên làng là câu mốc của series) |
| 6 | 23.90–32.86 | "gạo" → "gào"; "một" → "mùa" | Nghe "Gạo cứu đói" và "mỗi nhà **một** đấu" |
| 8 | 38.90–47.22 | **"xi ây pi" → "cip"** | **Chỗ then chốt: `tts_text` là "xi-ây-pi" nhưng ASR nghe "cip". Nghe lại "Định lý CAP" (≈39.7–40.2): có đọc đúng "xi-ây-pi" không, hay đọc tiếng Anh "cap"/"kíp"?** |
| 9 | 47.52–51.84 | "bên" → "hết" | Nghe "Bên nào vẫn nhận ghi" |
| 10 | 52.14–61.98 | **"" → "phải phải" (chèn thêm)**; **"xi ây pi" → "cap"** | **Hai điều: (1) ASR nghe thêm "phải phải" không có trong text, có thể là tiếng lặp/lắp ở đâu đó trong nhịp 10 — nghe cả 9.84s; (2) "CAP" nghe là "cap" (khác nhịp 8 nghe là "cip") → hai nhịp có thể đọc không nhất quán; nghe "CAP không bắt mình bỏ C hay A" (≈58.0). Nghe luôn cách đọc chữ cái "C", "A" ("xi", "ây")** |
| 11 | 62.28–67.96 | "có giới" → "con dây"; "hẳn" → "hạn"; "bù" → "mụ" | Nghe "mở có giới hạn", "dừng hẳn", "bù sai sót" |
| 12 | 68.26–74.26 | "khác" → "các" | Nghe "Khác với làng ở chỗ" |
| 13 | 74.56–77.20 | **"khi đường đứt" → "" (ASR bỏ mất ba từ đầu câu)** | **Câu kết: nghe 0.5s đầu — "Khi đường đứt" có bị nuốt/cắt đầu không** |
| 14 | 77.50–80.70 | "vào" → "và" | Nghe "ghi một dòng vào sổ" |
| 15 (outro) | 81.30–83.62 | không diff | Vẫn nghe lại "Follow" (từ tiếng Anh) |

Không có diff cho `network partition`, `partition`, `availability`, `consistency`, nhưng đó là thuật ngữ tiếng Anh hay bị TTS đọc sai: QA vẫn nghe. Chưa đối chiếu `series/dinh-sinh/pronunciation.tsv` (không mở).

## Điểm chưa chắc / cần user hoặc lead xem

1. **Mốc con (≈) là ước theo số âm tiết.** Cần căn mốc từ audio (silencedetect + onset), nhất là B6 (bốn đoạn), B8 (quả cân đổi đĩa ≈42.0 và ≈44.3), B10 (ba câu) và B12 (ba đoạn).
2. **Mốc cố định đã chắc:** mọi mốc đầu/cuối nhịp 1–14 và outro đến từ `vo.json` mới. Đuôi 2.38s do tôi chọn (≥0.8s theo yêu cầu).
3. **Phát âm / nhận dạng:** xem mục ASR ở trên. Nếu nghe ra "CAP" bị đọc thành "cip"/"cap" (kiểu từ tiếng Anh) thay vì "xi-ây-pi", cần tạo lại VO (không phải việc của storyboard).
4. **`c_note` ("C của CAP ≠ C của ACID").** Chữ đã đổi theo re-check storyboard của fact-checker (2026-10-28, minor a): bỏ "= consistency" (đã có `lbl_c`), `lbl_c` hiện trước hoặc cùng lúc. Vẫn là chuỗi **duy nhất ngoài cột on-screen của script** có thuật ngữ mới (`ACID`, VO không giải thích). Vị trí: B8 ≈45.3–47.2 (~1.9s, sát). Nếu QA thấy không đọc kịp: bỏ hẳn, không ảnh hưởng nội dung chính.
5. **`rule_head` ("Cụ Bá quyết — tuỳ việc")** không có trong cột on-screen của script; rút nguyên văn từ VO nhịp 6 để có plaque đầu nhịp. Nếu lead muốn tuyệt đối theo on-screen, thay bằng `r_rice` làm plaque đầu và bỏ plaque `rule_head`.
6. **Quả cân đỏ trên cái cân (B8)** là cách tôi thể hiện "không thể vừa A vừa C lúc đường đứt" (script chỉ ghi "một cái cân: đĩa C và đĩa A"). Đã sửa theo re-check storyboard (minor b): **đòn luôn bằng, không nghiêng**; đĩa có quả cân chỉ chùng một nấc nhỏ, đĩa kia là bóng nét đứt trống; đĩa A dùng khung thoại + mũi tên đi ra thay ✓ (✓ đã nghĩa "đúng" ở B5). B10–B11 vẫn bù bằng "chọn theo từng thao tác" và "không bắt bỏ C hay A lúc đường thông".
7. **Bà Hai "ngồi đợi" (B4 K1 theo script):** `cast.js` **không có dáng ngồi của bà Hai** (`baHai` chỉ đứng, có `k.opt.shade`). Tôi vẽ **đứng chờ** cạnh đồng hồ cát; cần lead xác nhận hoặc yêu cầu thêm dáng ngồi vào `cast.js` + `cast.md`.
8. **Các nhịp dày:** B2 (6.7s, 5 đoạn), B4 (4.7s, ba khung), B6 (8.96s, bốn đoạn, hai nhân vật, hai biển, sáu chip), B8 (8.3s, cân + 5 chữ), B10 (9.84s, ba ô + ba nhãn). Nếu rối: B2 bỏ `doiChieu13`; B4 bỏ `hourglass` ở K1; B6 bỏ chip `r_limit` (biển `sign_rice` đã nói cùng nghĩa) và/hoặc bỏ `rule_head`; B8 bỏ `c_note` hoặc `only_cut`; B10 bỏ 3 nét tốc độ ở ô C và giữ chữ.
9. **Phụ đề ngắn hơn quy tắc max(1.8s, nói + 0.6s):** `sub_b1b` (1.3s), `sub_b4a` (1.3s), `sub_b6a` (1.2s), `sub_b4b` (1.6s). Mẩu sau thay ngay; QA xác nhận đọc kịp. Có thể ghép `b4a`+`b4b` (50 ký tự, 2 dòng) nếu QA báo chớp.
10. **"Người giữ sổ đình" (teaser)** được vẽ bằng **ông Lành** (thủ bạ, cast cố định) vì cast chưa có nhân vật "người giữ sổ ở đình". Script chỉ ghi "người giữ sổ đình"; outline ghi nhân vật chung. Nếu muốn tránh gắn tên, dùng `danNonLa` đứng ở bệ.
11. **Cam ở teaser B14:** script Visual nhịp 14 không nhắc Cam; tôi thêm Cam đứng tiền cảnh, nhìn về phía hàng người (theo yêu cầu "Cam thấy rõ"), không thêm lời, không thêm nghĩa mới. Xin xác nhận.
12. **Glyph `→`, `≠`, `≥`, `&`:** kiểm font Noto Serif/Mono (OFL) có U+2192, U+2260, U+0026; nếu thiếu, vẽ bằng hình. `⇄` luôn vẽ bằng hình.
13. **Hướng trái/phải của hai xóm (Đông trái, Chợ phải)** do tôi chọn để dùng nhất quán trong tập; bible không quy định. Nếu ds12 hoặc ds14 đã dùng bố trí ngược, đổi.
14. **Bảng màu / chuyên gia:** cast chưa được user xem lại; 24 fps chưa xác nhận trên từng nền tảng; safe zone chưa xác minh; chưa có chuyên gia kiểm tra bảng màu (bible §8).
15. **Tôi chưa mở** `story.js` / `back.js` / `common.js` / `props4.js`–`props7.js` / `pronunciation.tsv` / storyboard ds10, nên chưa xác nhận API plaque / wash / camera / lật 2D / hàm ngoài những file đã mở; kế thừa theo ds11. **ds12 chưa có `storyboard.md`** để đối chiếu.

## Vấn đề cần quyết (để quay lại script/fact-check/TTS hoặc người quyết)

Không sửa script/VO/fact-check. Chỉ ghi nhận:

1. **Không có vấn đề kỹ thuật cần quay lại fact-check.** Mọi khẳng định mặt sau bám nhịp 7–12 của script v2.3 và các chuỗi on-screen đã có nguồn; `c_note` xem "Điểm chưa chắc" #4.
2. **VO có thể cần tạo lại** nếu QA xác nhận "CAP" đọc sai hoặc nhịp 10 có lắp/lặp "phải phải" hoặc nhịp 13 bị cắt đầu (xem mục ASR).
3. **Bà Hai ngồi** — xem #7; **người giữ sổ = ông Lành** — #10; **Cam ở teaser** — #11.
4. **Cột thời điểm của script (kết ở 90s)** lệch so với VO thật (nhịp 14 hết 80.70s). Đã bỏ; không phải lỗi nội dung. Script ghi "Số âm tiết (VO): ~328 → ước lượng ~88–90s" nhưng VO thật dài 83.62s gồm outro.
5. **Thời lượng:** phần kể 80.70s, trong khoảng 70–90s của bible §6; tổng hình 86.00s (frame 2064), trong 30–90s (`docs/04`).

## Metadata đăng bài (nháp)

> `publisher-prep` hoàn thiện thành `publish.md`. Không clickbait; chỉ hứa điều video có (network partition, định lý CAP chỉ ép chọn khi đường/mạng đứt, "chọn 2 trong 3" dễ gây hiểu sai, chọn khác nhau cho từng việc: mở có giới hạn hoặc dừng hẳn, đối chiếu rồi bù sai sót khi đường thông; máy chỉ thấy bên kia chậm, tự đặt hạn). Chỉ bản VI (EN tạm dừng). Không nêu công ty / sản phẩm cụ thể, không gắn CP/AP cho hệ nào. **Không nêu con số kỹ thuật.** Hashtag viết không dấu (theo ds05–ds11).

- **Tiêu đề (≈82 ký tự):** Khi mạng bị chia cắt: định lý CAP qua chuyện bà Hai (Chuyện làng Đình Sinh #13)
  - Ngắn hơn nếu cần: `Mạng đứt thì chọn đúng hay mở cửa? — định lý CAP`
- **Mô tả:**
  ```
  Làng Đình Sinh có ba nghìn người. Kho gạo ở xóm Đông, quầy bà Hai ở xóm Chợ; bán bao nào, Cam chạy sang trừ sổ kho. Một đêm mưa, nước cắt con đường duy nhất. Bán tiếp thì có thể bán quá số gạo trong kho; ngừng bán thì sổ luôn đúng nhưng dân phải chờ. Cụ Bá quyết: tuỳ việc. Gạo cứu đói vẫn bán, mỗi nhà một đấu, đối chiếu sau; giấy mua bán ruộng thì dừng, đợi thông đường. Cái giá: có nhà mua thiếu, có việc phải chờ.
  Trong hệ thống, đường đứt giữa hai nhóm máy gọi là network partition (phân mảnh mạng: mạng bị chia cắt). Định lý CAP nói: khi đang có partition, không thể vừa luôn trả lời (availability) vừa luôn đúng như chỉ có một bản dữ liệu (consistency). Bên nào vẫn nhận ghi thì hai bên sẽ lệch nhau; muốn không lệch, một bên phải tạm từ chối. Câu "chọn 2 trong 3" dễ gây hiểu sai: mạng đứt hay không, mình đâu được chọn; và lúc đường thông, CAP không bắt mình bỏ C hay A, dù có hệ thống vẫn nới C cho nhanh. Mỗi việc có thể chọn khác nhau: mở có giới hạn, hoặc dừng hẳn; đường thông thì đối chiếu, bù sai sót. Khác với làng ở chỗ: máy không thấy con nước, chỉ thấy bên kia chậm trả lời, và tự định chậm bao lâu thì coi là đứt.
  Khi đường đứt, không thể vừa luôn đúng vừa luôn mở cửa.
  Chuyện làng Đình Sinh, tập 13/30. Tập sau: Cuốn sổ dày quá.

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
  ```
- **Hashtag:** #chuyenlangdinhsinh #cap #networkpartition #systemdesign #kysuphanmem #hocit
- **Ghi chú nền tảng:** Facebook Reels bật khai báo AI; TikTok bật nhãn AI cho tới khi xác minh; YouTube Shorts không bắt buộc theo tiêu chí hiện tại, trả lời trung thực nếu Studio hỏi về giọng tổng hợp. Con người đăng, agent không tự đăng. Phụ đề/SRT phải có câu outro. Câu chốt kênh đã có trong lời đọc, không lặp lại trong caption.
- **Nguồn (để mô tả/bình luận ghim nếu cần):** S1–S4 (chi tiết ở `research/sources.md`; fact-check v1 đối chiếu nguyên văn, re-check v2 và v2.3 passed). Mô tả không nêu tên nhà cung cấp hay sản phẩm; tên tài liệu chỉ xuất hiện ở dòng "Nguồn" trong `publish.md`, và có thể bỏ nếu kênh không muốn nêu.
- **Ảnh bìa / thumbnail:** khung 0.1s là nét đen (theo thiết kế); chọn bìa thủ công ở khoảng **2.0s** (plaque "BÁN TIẾP / hay ngừng?", bà Hai sau quầy, hàng người dài, con đường bị nước cắt khoanh đỏ).
- **Minh hoạ/hư cấu (không phải số liệu thật):** "ba nghìn người", "mười bao / hai mươi bao", "mỗi nhà một đấu", giờ đầu / buổi chiều / ngày thứ hai, bà Hai, Cam, cụ Bá, ông Lành, nước cắt đường (ASSUMPTION). Câu kết "Khi đường đứt, không thể vừa luôn đúng vừa luôn mở cửa." là `OPINION` (câu kết series). Trong máy, "tự định chậm bao lâu thì coi là đứt" do người thiết kế đặt (S1), không phải con số cố định.

## Lịch sử sửa
- **v1 (2026-10-28)** — bản đầu theo `script.vi.md` v2.3 và `vo.json` mới (15 nhịp, có `outro`, total 83.62s): outro 81.30–83.62; hình hết 86.00s = frame 2064; mõ 32.98 (frame 792); lật về mặt trước ở gap 74.26–74.56; ghi lại từ ASR nghe sai (đặc biệt "CAP" nhịp 8 và 10, "phải phải" nhịp 10, đầu câu nhịp 13); Cam rõ ở teaser; thêm chú thích `C = consistency ≠ C của ACID` ở nhịp 8 và nhãn `P` ở nhịp 10 theo yêu cầu.
