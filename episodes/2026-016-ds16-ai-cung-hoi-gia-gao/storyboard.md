# Storyboard — 2026-016-ds16-ai-cung-hoi-gia-gao

- **Tập:** ds16 "Ai cũng hỏi giá gạo" (tập 16/30) · `script.vi.md` **v2.1** (nhịp 7 "Trong hệ thống"; nhịp 12 đã sửa theo fact-check) · fact-check `passed` (v2, 2026-10-26). Chỉ bản **vi** (bản EN tạm dừng), nhưng mọi chữ vẫn là biến để sau này localize.
- **Công cụ chính:** `lemo-opuscar`, style `dong-ho` (`brand/styles/dong-ho/`, bản gốc `~/lemo-my-styles/dong-ho/`), 1080×1920, **24 fps**. Lý do: một style cho cả mùa (`docs/06-tooling.md`); dùng lại engine, bộ nhân vật và props ds01–13. Cấu trúc như ds11/ds13: mặt trước (chuyện làng) → **lật 2D sang mặt sau** (Engineering, mực chàm, một điểm đỏ) → lật về mặt trước (câu kết) → teaser → đuôi (disclaimer + outro). Hyperframes/Remotion: không dùng, không có block registry.
- **Thời lượng — dựng từ `vo.json` MỚI** (`assets/audio/vo.vi/vo.json`, voice Thanh Bình, gap 0.3s, `total` 78.42s): **14 nhịp + nhịp `outro` (nhịp 15 trong file).** Nhịp 14 hết **75.50s**; gap 0.6s; outro bắt đầu **76.10s**, dài 2.32s, hết **78.42s = `total`**. Đuôi thêm **2.58s** → hình hết **81.00s = frame 1944** (trong khoảng 30–90s; phần kể 75.50s nằm trong 70–90s của bible §6). Đã đối chiếu `start + duration + 0.3 = start nhịp sau` cho nhịp 1–13 (0+2.48+0.3=2.78; 2.78+5.52+0.3=8.60; 8.60+3.44+0.3=12.34; 12.34+6.32+0.3=18.96; 18.96+5.44+0.3=24.70; 24.70+10.88+0.3=35.88; 35.88+2.88+0.3=39.06; 39.06+7.60+0.3=46.96; 46.96+5.44+0.3=52.70; 52.70+6.48+0.3=59.48; 59.48+3.28+0.3=63.06; 63.06+6.40+0.3=69.76; 69.76+2.72+0.3=72.78) và `75.50 + 0.6 = 76.10` cho outro; `76.10 + 2.32 = 78.42 = total`. Nhịp 1–14 `text` trong `vo.json` khớp **từng ký tự** với cột VO của script v2.1 (đã so cả dấu "—", "…", dấu ngoặc kép thẳng ở nhịp 4); `tts_text` = `text` ở mọi nhịp (không có cách đọc thay thế); nhịp 15 khớp từng ký tự với `series/dinh-sinh/outro.vi.txt`. **Cột thời điểm của script (kết ở 93s) bị bỏ** vì lệch VO thật (VO ngắn hơn ~17s).
- **Nhạc / SFX:** đàn tranh (mẫu thật, CC0), sáo (flute thay thế, không phải sáo trúc thật), woodblock, chiêng nhỏ, foley giấy/gỗ/phấn (viết lên bảng)/hạt gạo rơi/bao gạo/đám đông chợ/bước chân/ấn đóng. **Mõ chỉ dùng một lần, lúc lật sang mặt sau, trong gap nhịp 6→7: 35.70s = frame 857 (gap 35.58–35.88)** (bible §8). Mọi tick/cộp/đóng dấu/bong bóng hiện dùng woodblock hoặc foley, không dùng mõ. Không nhạc có bản quyền; ghi license từng mẫu vào `assets/LICENSES.md` của tập (khuôn ds05–13). Mix: nhạc thấp hơn VO ~8 dB, ambience ~4 dB, −14 LUFS, true peak ≤ −1 dBTP, `mux.sh` grain 0.
- **Giọng đọc:** TTS VieNeu-TTS v3 Turbo, Thanh Bình. Đặt VO tại 0.00s; **không** cắt hay giãn. Script ghi "(tiếng mõ)" ở nhịp 7 nhưng VO **không** đọc → mõ là SFX thêm ở gap. `cache`, `cache hit`, `cache miss`, `latency`, `read-heavy`, `database` đều có trong `series/dinh-sinh/pronunciation.tsv` (ok/ear-ok, giữ nguyên chính tả); nhịp này không có `CAP` hay cách đọc thay thế.
- **Nhãn bắt buộc:** `disclaimer_fiction` + `disclaimer_tts` hiện ở đuôi **cùng lúc** câu outro bắt đầu (76.10s). Chân mô tả đầy đủ theo `series/dinh-sinh/publish-notes.md`.
- **Câu outro cố định (bible §5):** "Follow kênh và ấn thích để không bỏ lỡ video mới!" Phụ đề cháy hiện **nguyên văn** (biến `outro_line` = `sub_outro`, nguồn `series/dinh-sinh/outro.vi.txt`). Không sửa chữ, không bỏ. Outro nằm **sau teaser** (nhịp 14).
- **Mốc con (≈)** trong mỗi nhịp ước theo số âm tiết (≈0.19–0.23s/âm tiết + nghỉ 0.15 ở dấu phẩy/gạch, 0.2 ở dấu hai chấm, 0.25 ở dấu chấm), sai số ±0.2s; `vo.json` chỉ có mốc theo nhịp. Mốc đầu/cuối nhịp là **chính xác**. Trước khi khoá dựng: căn mốc con từ audio (silencedetect + onset, như ds05–13).
- **Yêu cầu của lead áp dụng ở đây:** (1) **không để vàng phủ khắp**: vàng chỉ ở dải đất hẹp và màu cố định của nhân vật (áo chú Tào, thúng bà Hai, nón dân); **nhà, kho, quầy, bảng giá, bàn, bao gạo, đấu, mặt sau không vàng**; (2) **chữ mặt trước không xuyên qua mặt sau**; (3) **chỉ một lần mõ**; (4) **nhịp 12 "Khác với làng"**: cache **có chỗ hạn chế**, đầy thì xoá bớt **thường** là thứ lâu không ai hỏi (chip có chữ "thường", hình không vẽ thành chính sách tuyệt đối); (5) **teaser B14** to, rõ: bảng giá cũ vs số mới trong kho, chú Tào sửa số; Cam **không** có trong tập này, không thêm; (6) **phụ đề ≤ 2 dòng, ≤ 66 ký tự/mẩu**; (7) **chữ mặt sau ≥ 44px**; (8) **không thêm khẳng định ngoài script**; (9) **chỉ tiếng Việt**.
- **Mặt sau (Engineering):** chữ thuật ngữ chỉ: `cache`, `latency`, `cache hit`, `cache miss`, `read-heavy`, `App`, `Cache`, `Database` và các chuỗi on-screen có trong script (xem "Chữ được phép trên hình"). **Không số liệu thời gian/phần trăm/số lượng** (không "ms", "%", "x lần", không tỷ lệ hit), **không tên sản phẩm** (không Redis, Memcached…), **không tên pattern** (không "cache-aside", "lazy loading", "LRU", "eviction", "TTL", "invalidation" — S2/S4 chỉ là nguồn, không lên hình), **không giải thích cách làm mới cache** (để tập 17). Số duy nhất trên hình cả tập: `5.000` (từ script, minh hoạ). Giá gạo, "dòng", "số lần hỏi" vẽ bằng **vạch** (hình), không chữ số.
- **Bài học QA ds09–ds13 áp dụng sẵn:** (1) chữ mặt trước **không** xuyên qua mặt sau (chỉ hình tableau mờ ở đầu B7, tắt hẳn trước 38.76s); (2) mọi phụ đề ≤ 2 dòng, ≤ 66 ký tự/mẩu; (3) teaser to và nhận ra được (kho mái ≥ 360px rộng, chú Tào ≥ 280px cao, bảng ≥ 330px rộng); (4) chỗ khác nhau giữa hai bản phải **thấy rõ** (số vạch hiệu **≥ 3**: bảng 4 vạch, kho 7 vạch; vòng đỏ to); (5) chữ trên hình mặt sau tối thiểu 44px.

## Tái sử dụng và dựng mới

**Đã mở và đối chiếu thật:** `brand/styles/dong-ho/demo/cast.js` (toàn bộ), `episodes/2026-013-.../video/props13.js` (toàn bộ), `props8.js`, `props9.js`, `props10.js`, `props.js` (toàn bộ, bản trong thư mục `video/` của ds13), 80 dòng đầu `story.js` của ds13, `storyboard.md` ds13, `series/dinh-sinh/cast.md`, `pronunciation.tsv`. **Chưa mở:** `main.js`, `front.js`, `back.js`, `common.js`, `print.js`, `kit.js`, `props4.js`–`props7.js`, `props11.js` (tên hàm lấy từ `import` trong các file đã mở và từ storyboard ds13); motion-producer đối chiếu những chỗ này khi dựng, nhất là API plaque / wash / lật 2D / camera / in chữ.

**Tái dùng — đã thấy chữ ký trong file thật:**
- `cast.js`: `CAST.chuTao` (**một dáng duy nhất**: đứng, tay gần gãi đầu, chìa khoá ở thắt lưng, bao thóc cạnh chân phải; không có `k.opt`; thân áo vàng, thắt lưng đỏ là **màu nhân vật**), `CAST.baHai` (B5; `k.opt = {}` mặc định), `CAST.danNonLa` (khách/dân; không `k.opt`). Gọi `k.opt = {}` trước khi vẽ nhân vật (như `queueRow` trong `props10`) để không dính `k.opt` của cảnh trước. **Không dùng:** Cam, cụ Bá, ông Lành (không có trong script).
- `props.js`: `stall(k,cx,by,s,part,{canopy:'G', wood:null})` (quầy không vàng, mái teal), `checkMark(k,cx,cy,r)`, `crossMark`, `qMark(k,cx,cy,s)`, `dots3`, **`tally(k,x,y,n,s)`** (n vạch dọc, cách nhau 15·s, cao 48·s, dùng làm "giá = vạch"), `reveal(k,bbox,r,fn)`.
- `props8.js`: `thickBook`, `slimArrow(k,x0,y0,x1,y1,w)`, `grain(k,x,y,rot,s)`/`grainPile` (hạt gạo), `clientBox`, `serverBox` (không dùng).
- `props9.js`: `bookInk(k,cx,cy,s,w,h)` (sổ mực chàm, không gáy đỏ), `thinBook`, `dashedInk`, `dashedGhostArrow`, `dashedBracket`, `redLine`, `ground9(k,top,seed)` (dải đất vàng hẹp, cao 100px), `moon`, `sunMark`, `anThu`.
- `props10.js`: **`queueRow(k,x0,by,s,n,gap,dir,P)`** (hàng `danNonLa`), `hourglass(k,cx,cy,s,sand)`, `penIcon(k,cx,cy,s,ang)`, `eyeIcon` (không dùng), `ledgerBox`/`ledgerCard` (không dùng cho cache), `arrow10(k,x0,y0,x1,y1,w)` (mũi tên đặc), `redArrow`, `signBoard10` (không dùng cho bảng giá vì nắp teal chiếm 48px mỗi bên), `miniRoof10(k,cx,y0,w,kind)` (mái teal nhỏ), `flood` (không dùng), `sun10`/`moon10` (không dùng), `farRoofs10` (không dùng).
- `props13.js` (ds13): `khoLuong13(k,cx,by,s)` (kho **không vàng**: thân giấy, mái teal; bao gạo giấy), `baoGao13(k,cx,by,s,{ghost})`, `panel13(k,p)`, `redRing13(k,cx,cy,rx,ry,f,w)`, `xMark13`, `dashedRect13`, `doiChieu13(k,cx,cy,w,r)` (mũi tên hai chiều ⇄), `tallyBars13` (không dùng; tập này dùng `tally`), `bigX13`. Phụ thuộc `props4.thickPoly(k,pts,w,col)` (chưa mở file, chữ ký lấy từ cách `props13.js` gọi). **Không dùng** `canCap13` (đòn luôn bằng; tập này cần cân nghiêng), `songNuoc13`, `duongDat13`, `noiKhong13`…
- Cartouche phụ đề, plaque `X — Y`, cartouche đỏ son, con ấn, plaque miễn trừ, wash, lật 2D mặt trước ↔ mặt sau, ấn đóng: lấy từ ds06–13 (`main.js`/`story.js`).

**Dựng MỚI cho ds16 (`video/props16.js`; vẽ bằng kit, không chữ trong hình trừ chuỗi trong "Chữ được phép trên hình"):**
1. **`bongThoai16(k,cx,cy,w,h,tx,ty,{pic})`** — bong bóng thoại: elip/chữ nhật bo, viền đen dày, nền giấy, đuôi chỉ về `(tx,ty)` (đầu người). `pic:true` = bong bóng **không chữ** (hai vạch ngang thay dòng chữ) dùng cho đám đông ở B4. Chữ `bubble_q` do main.js in, serif 700 44px, bong bóng có chữ rộng ≥ 215, cao ≥ 84.
2. **`banSo16(k,cx,by,s)`** — bàn sổ xóm: mặt bàn chữ nhật viền đôi, hai chân đen, trên bàn một `bookInk` nhỏ (s≈.34). **Không vàng.**
3. **`dauDong16(k,cx,by,s,level,P)`** — đấu đong gạo: hộp gỗ hình thang (giấy + nét ván), gò hạt gạo (`grain`) cao theo `level` 0..1, `P` = 3 pha hạt rơi. **Không vàng.**
4. **`bangGia16(k,cx,y0,w,h,{rows,tallies,newRow,qm,P})`** — bảng giá ở cổng chợ: khung chữ nhật viền đôi, giấy trắng, lề teal mảnh; mỗi dòng có chỗ cho chữ (`row_tea`, `row_nep`) và một nhóm `tally` (giá bằng vạch); trả về hộp từng dòng để main.js in chữ. `newRow` = dòng được "chép thêm" (reveal), `qm` = dấu `qMark` cạnh vạch. **Không vàng.**
5. **`congCho16(k,cx,ground,topY,w)`** — cổng chợ: hai cột đen, thanh ngang, mái nhỏ `miniRoof10`; bảng giá treo giữa. **Không vàng.**
6. **`bangCon16(k,cx,y0,w,h,{n,erase,P})`** — bảng con ghi giá ở kho (B2, B14): giấy + khung, `n` vạch `tally` (không chữ); `erase` 0..1 = gạch bỏ các vạch cũ trước khi viết số mới (2 pha).
7. **`cotDem16(k,cx,y0,ground,rows)`** — cột đếm cạnh kho (B4): cột gỗ + tấm ván nhỏ, nhóm vạch kiểu `tally` xếp thành `rows` hàng (0..8). Là hình, không số.
8. **`hopSoDo16(k,x0,y0,x1,y1,{kind,state,n,P})`** — ô sơ đồ mặt sau: `kind:'app'|'cache'|'db'`; viền đôi chàm; biểu tượng thu nhỏ bên trái ô (app: `stall` s≈.22; cache: bảng giá nhỏ; db: `khoLuong13` s≈.2); `n` vạch `tally` bên trong (0 = rỗng); `state:'normal'|'red'` (khung đỏ) `|'ghost'`. Nhãn `App`/`Cache`/`Database` do main.js in mono 44px.
9. **`lan16(k,x,y0,y1,dir,{w,thin})`** — làn mũi tên dọc: `w` độ dày, `thin` 0..3 = mảnh dần (ba đoạn: dày → mảnh → nét đứt, ghép từ `slimArrow`/`dashedGhostArrow`). Dùng cho làn giữa App⇄Cache (ngắn) và làn vòng App⇄Database (dài).
10. **`canDocGhi16(k,cx,by,tilt,{redOn})`** — cái cân đòn **nghiêng**: trụ, đòn nghiêng về đĩa "đọc" (trái), đĩa trái chất năm bong bóng thoại nhỏ (không chữ), đĩa phải một `penIcon`; khối đỏ ≤ 70px đặt lên đĩa "đọc" khi `redOn`. Nhãn `đọc`/`ghi` do main.js in.
11. **`vongMiss16(k,cx,cy,s,kind)`** — biểu tượng nhỏ cho B10b: bảng giá mini + mũi tên cong đi vòng vào kho mini rồi quay về (`kind:'miss'`, vòng **đỏ**) hoặc `checkMark` mini (`kind:'hit'`, ink). Dùng lặp thành hàng dài tràn khung (B10).
12. **`checkRed16(k,cx,cy,r)`** — dấu ✓ đỏ (`thickPoly` 'R'), vì `checkMark` của `props.js` chỉ vẽ ink.
13. **`slotBang16(k,x0,y0,x1,y1,{n,fade,erase})`** — ô nhớ có hạn của cache (B12): khung nhỏ với `n` dòng (tối đa 5), mỗi dòng một nhóm vạch; dòng thứ 5 có `fade` (nét mảnh/đứt = "nhạt"); `erase` 0..1 = xoá (gạch rồi mất, để lại khung nét đứt). **`slotDb16(k,x0,y0,x1,y1)`** — ô lớn của Database: khung to hơn vừa phải, ≈8 dòng nhạt tĩnh (chỉ để thấy "to hơn", không gấp đôi).
14. **Không cần:** `songNuoc13`, `duongDat13`, `noiKhong13`, `canCap13`, `cumMay13`, `cableDut13`, `celCAP13`, `giayRuong13`, `bienDong13`, `rao13` (ds13), `ledgerBox`.
15. Tờ tranh mới: **Tờ H** (hook), **Tờ S** (sổ xóm), **Tờ V** (chợ vắng), **Tờ N** (chợ đông), **Tờ C** (chia đôi), **Tờ G** (bảng giá), **Tờ K** (câu kết), **Tờ T** (teaser), **Tờ B** (mặt sau, một tờ).

## Quy ước dựng (giữ như ds01–13)

**Safe zone:** trên 250px, dưới 450px (chữ/khung chính không xuống dưới y=1470), phải 180px (không đặt gì quan trọng ở x>900), trái 60px. Cột chữ an toàn **x 100–900**.

```
y=0    ┌──────────────────────────────┐
       │ (UI nền tảng, bỏ trống)      │
y=250  ├──────────────────────────────┤
       │ PLAQUE TIÊU ĐỀ  y 260–420    │  1 chỗ cố định cho plaque đầu nhịp
y=450  │ TRANH / SƠ ĐỒ   y 450–1320   │  nhân vật, ô tranh, chip, cartouche đỏ
y=1320 │                              │
y=1340 │ PHỤ ĐỀ cartouche y 1340–1460 │  tâm ≤ y 1400, rộng ≤ 800
y=1470 ├──────────────────────────────┤
       │ (UI nền tảng, bỏ trống)      │
y=1920 └──────────────────────────────┘
```

- **Phụ đề cháy:** cartouche kem `#f4eed9`, viền đôi, ấn đỏ nhỏ bên trái, Noto Serif 600 **44px** (≈33 ký tự/dòng, **tối đa 2 dòng**, ≤66 ký tự/mẩu). Chữ **nguyên văn `text`** trong `vo.json`, chỉ cắt ở dấu câu hoặc ranh giới câu; ghép các mẩu trong nhịp ra đúng `text`. In bằng reveal mask 0.3s, tắt bằng fade; tắt mẩu cũ ≥0.08s trước khi in mẩu mới. Phụ đề là **lớp phủ riêng, không bị lật cùng tờ tranh**.
- **Plaque đầu nhịp (`X — Y`)**: tên biến lưu cả chuỗi, tách ở " — " **đầu tiên** (hoặc " · " / ": " khi bảng biến ghi); phần đầu Alfa Slab One hoa 64px, phần sau Noto Serif 700 44px (thuật ngữ tiếng Anh `read-heavy`, `cache` giữ chính tả gốc). Plaque mới **thay** plaque cũ tại cùng chỗ (y 260–420). Ấn nhỏ "đóng" (scale 1.35→1 trong 0.2s) khi plaque đầu tiên của một cảnh hiện. Tối đa 1 dòng đầu + 1 dòng phụ (≤33 ký tự).
- **Chữ thuật ngữ (mặt sau):** `cache`, `latency`, `cache hit`, `cache miss`, `read-heavy`, `App`, `Cache`, `Database`, `database` bằng Noto Sans Mono (OFL) 44px; giải nghĩa bằng Noto Serif 44px. Mọi chữ mặt sau tối thiểu 44px.
- **Chuyển cảnh nằm trong gap 0.3s** (nhịp 14 → outro dùng gap 0.6s dành cho wash về giấy trắng).
- **Nhịp chuyển động:** nhân vật 8 fps (bước 3 frame), camera 24 fps. Phần lớn khung tĩnh, mỗi cảnh 1–2 chuyển động nhỏ, mỗi chuyển động "đọc" giữ ≥ ~1s (ngoại lệ có ghi chú: B1, B2, B4, B6, B12).
- **Hướng địa lý cố định (như ds13):** **kho lương (chú Tào) bên TRÁI, chợ/quầy/bảng giá bên PHẢI.** Dùng nhất quán B1–B6, B13, B14.
- **Bảng màu (bắt buộc):**
  - Nền chính là **giấy trắng**; **vàng không bao giờ chiếm quá ~12% diện tích khung (mục tiêu <8%)**. Vàng chỉ dùng cho: dải đất hẹp (`ground9`, y 1230–1290; ở B13 là y 1030–1130, xem Tờ K), áo chú Tào, thúng bà Hai, nón dân (do `cast.js` quy định, vẽ nhỏ). **Không** tô vàng: kho, quầy, bảng giá, cổng chợ, bàn, đấu, bao gạo, bong bóng, hình mặt sau. Ghi chú: bao thóc **đi kèm** `chuTao.draw` là vàng cố định trong `cast.js` (≈70×80 local), chấp nhận vì là màu nhân vật.
  - Tách màu theo vai: **nhân vật** = màu khoá trong `cast.js`; **đạo cụ** (bảng, bàn, kho, sổ, mũi tên, hộp sơ đồ) = chàm + giấy + teal nhạt + đỏ son tiết chế; **nền** = giấy trắng + dải đất.
  - Mặt trước: **không thêm đỏ** ngoài màu nhân vật (thắt lưng chú Tào, yếm bà Hai), con ấn ở B13/đuôi và vòng đỏ ở B14.
  - Mặt sau: nét chàm + đen, **một điểm nhấn đỏ duy nhất tại mỗi thời điểm** (liệt kê theo nhịp).
- **Không lồng chữ vào hình:** mọi chữ là biến (bảng cuối). Mũi tên, ✕, ✓, ↓, →, "…", ≫, ≠, vạch, ấn là **hình vẽ**. Con ấn series chỉ có hình (mái nhà hai cột).
- **Chữ/số được phép trên hình** (chỉ các chuỗi này, đều có trong script ở on-screen, cột Visual hoặc VO): `Một câu hỏi — trả lời cả ngày`, `Giá gạo?`, `Làng Đình Sinh · 5.000 người`, `Chợ vắng — không sao`, `Chợ đông — một câu, trăm lần`, `Ai cũng chờ — kho đứng việc`, `Bảng giá ở cổng chợ`, `cái giá: bảng có thể sai`, `Gạo tẻ:`, `Gạo nếp:`, `CACHE · bộ nhớ đệm`, `App`, `Cache`, `Database`, `latency` (+ ↓ vẽ), `tải lên database` (+ ↓ vẽ), `cache hit` (+ ✓ vẽ), `cache miss`, `database` (+ → vẽ), `ghi vào cache` (+ → vẽ), `read-heavy`, `đọc`, `ghi` (+ ≫ vẽ), `Bản sao có thể cũ`, `KHÁC VỚI LÀNG`, `cache có chỗ hạn chế —`, `đầy thì xoá bớt —`, `thường là thứ lâu không ai hỏi`, câu kết, `Tập sau: Bảng giá nói dối`. **Số duy nhất trên hình:** `5.000` (minh hoạ). Số người trong hàng, số bao gạo, số vạch giá, số dòng của bảng **là hình, không đếm bằng chữ số**; "trăm lần" và 5.000 là **minh hoạ**, không phải số liệu đo.
- **Lật sang mặt sau / về mặt trước:** lật phẳng 2D (co `scaleX` 1→0 rồi mở mặt sau phản chiếu, không phối cảnh), đúng STYLE §6.
- **Mô-típ xuyên tập:** bà Hai ở quầy chợ (tập 5–7, 10, 13); chú Tào ở kho lương (tập 4); hàng người trước nhà/kho (tập 6, 10, 13); bao gạo/hạt gạo (tập 8, 13); sổ (tập 9–12); bảng giá ở cổng chợ (bible §2) — lần đầu thành nhân vật chính ở tập này và là tựa của tập 17.

## Lưới thời gian (theo `vo.json` MỚI; frame = round(giây × 24))

| Nhịp | VO bắt đầu | VO kết thúc | Frame bắt đầu | Frame kết thúc | Giấy (script, bỏ) |
|---|---|---|---|---|---|
| B1 | 0.00 | 2.48 | 0 | 60 | 0–3s |
| B2 | 2.78 | 8.30 | 67 | 199 | 3–11s |
| B3 | 8.60 | 12.04 | 206 | 289 | 11–17s |
| B4 | 12.34 | 18.66 | 296 | 448 | 17–26s |
| B5 | 18.96 | 24.40 | 455 | 586 | 26–36s |
| B6 | 24.70 | 35.58 | 593 | 854 | 36–48s |
| B7 | 35.88 | 38.76 | 861 | 930 | 48–53s |
| B8 | 39.06 | 46.66 | 937 | 1120 | 53–61s |
| B9 | 46.96 | 52.40 | 1127 | 1258 | 61–69s |
| B10 | 52.70 | 59.18 | 1265 | 1420 | 69–77s |
| B11 | 59.48 | 62.76 | 1428 | 1506 | 77–81s |
| B12 | 63.06 | 69.46 | 1513 | 1667 | 81–86s |
| B13 | 69.76 | 72.48 | 1674 | 1740 | 86–90s |
| B14 teaser | 72.78 | 75.50 | 1747 | 1812 | 90–93s |
| *(wash)* | 75.50 | 76.10 | 1812 | 1826 | — |
| **B15 outro** + đuôi | **76.10** | 78.42 (hình hết **81.00**) | **1826** | 1882 (hình hết **1944**) | outro |

B1–B6 **mặt trước** (chuyện làng); **lật ở gap B6 → B7** (gap 35.58–35.88; collapse 35.52–35.70, **mõ 35.70 = frame 857**, mở 35.72–36.02); B7–B12 **mặt sau** (Engineering, mực chàm); **lật về ở gap B12 → B13** (gap 69.46–69.76; collapse 69.40–69.58, mở 69.60–69.90); B13 mặt trước (câu kết); trượt phải→trái 72.50–72.76 sang B14 teaser; wash về giấy trắng (75.56–76.04), B15 = giấy trắng + ấn + plaque. **Tổng 1944 frame (81.00s).** Số thứ tự beat B1–B14 khớp số nhịp trong `vo.json`/script; **B15 = nhịp `outro`** (nhịp 15 trong file).

## Các tờ tranh mặt trước

Quy ước chung: **dải đất vàng hẹp** `ground9(k,1230,seed)` (y 1230–1290, chỉ phần khô, ngoài trời); đạo cụ chàm + giấy + teal nhạt. Hướng: kho bên trái, chợ bên phải. Giá gạo = nhóm vạch `tally`: bảng giá cũ **4 vạch**, kho khi giá mới **7 vạch** (hiệu 3).

| Tờ | Dùng ở | Bố cục |
|---|---|---|
| **Tờ H** (hook) | B1 | `khoLuong13(k,285,1235,.95)` (x 70–500, đỉnh mái y≈930). **Chú Tào** `CAST.chuTao` s≈.8, cx≈380, chân y≈1240, dir +1 (quay mặt về phía hàng người), đứng ngay cửa kho. **Hàng người:** `queueRow(k,590,1240,.5,4,90,-1)` (x 590–860, quay trái về chú Tào, đầu ≈ y 1030). **Bốn `bongThoai16` có chữ `bubble_q`** xếp bậc thang chéo lên-phải, mỗi cái lệch ≈95px dọc, cho phép chồng một phần: tâm ≈(560,975), (655,880), (750,785), (790,690); rộng 215, cao 84; đuôi chỉ xuống đầu người tương ứng (hiện lần lượt, xem B1). Dải đất y 1230–1290. Không đỏ thêm. |
| **Tờ S** (sổ xóm) | B2 | Hàng trên: **năm `banSo16`** s≈1, cx = 130, 290, 450, 610, 770, chân y≈720 (mặt bàn ≈ y 640, sổ trên bàn; x 60–840). Từ chân mỗi bàn một nét dọc xuống y≈790, **một thanh ngang** y≈790 x 130–770, từ giữa thanh (x 400) một **mũi tên `arrow10`** xuống đỉnh mái kho. Hàng dưới: `khoLuong13(k,400,1235,.78)` (x 224–576, đỉnh mái y≈984) — **mũi tên từ (400,790) xuống (400,965)**; chú Tào `CAST.chuTao` s≈.66, cx≈650, dir +1, chân y≈1240; **`bangCon16`** cx≈830 (x 765–895), y 1000–1130, 4 vạch (giá hôm nay, chỉ kho biết). Cartouche `village_head` y 260–420. Dải đất y 1235–1290. |
| **Tờ V** (chợ vắng) | B3 | Trái `khoLuong13(k,250,1235,.8)` (x 69–431). **Chú Tào** s≈.7, cx≈520, dir +1, chân y≈1240; **`dauDong16`** cx≈640, s≈.8 (x 580–700), gò gạo đầy. Phải: **hai khách** `danNonLa` s≈.5, cx≈780 và cx≈880 (chân y≈1240, dir −1): khách 1 vào từ ≈9.6, khách 2 vào ≈11.2; **một `bongThoai16`** có chữ `bubble_q`, tâm ≈(780,930). Phần giữa trống, thoáng (chợ vắng). Dải đất y 1230–1290. |
| **Tờ N** (chợ đông) | B4 | Trái `khoLuong13(k,215,1235,.62)` (x 76–354). **`cotDem16`** cx≈415, ván x 360–470, y 760–1100, chân y 1240 (0 → 8 hàng vạch). **Chú Tào** s≈.55, cx≈540, dir +1, chân y≈1240. **Hàng dài:** `queueRow(k,660,1240,.36,7,36,-1)` (x 660–876, quay trái). **Bong bóng:** 3 cái có chữ `bubble_q` (người đứng đầu hàng, bậc thang y 780–960), các cái còn lại là `bongThoai16 {pic:true}` (không chữ, nhỏ 110×60) trên đầu từng người, nhân dần 3 → 7. Không đỏ thêm. Dải đất y 1230–1290. |
| **Tờ C** (chia đôi) | B5 | Hai `panel13`: **trái** x 70–500 (trong kho), **phải** x 540–900 (quầy), cùng y 450–1290. Giữa hai khung, **`doiChieu13`** (x 400–640, y≈690). **Trái:** tường ván (nét đen), **sáu `baoGao13`** s≈.7 xếp hai hàng (cx 110–260, chân y≈1240), **chú Tào** s≈.66, cx≈400, dir +1 (mặt quay ra ngoài, **lưng về phía bao gạo**), một `bongThoai16` có chữ `bubble_q` ở (440,820) đuôi chỉ vào chú Tào. **Phải:** `stall(k,720,1130,.5,'all',{canopy:'G',wood:null})`, **bà Hai** `CAST.baHai` s≈.5, cx≈720, chân y≈1130, **ba khách** `queueRow(k,580,1245,.38,3,62,-1)`; `hourglass(k,830,760,.5,2)`. Tiêu đề plaque ở y 260–420 (một plaque chung). Dải đất y 1235–1290 ở hai nửa. |
| **Tờ G** (bảng giá) | B6 | Trái `khoLuong13(k,215,1240,.66)` (x 66–364). **Chú Tào** s≈.66, cx≈400, dir +1, chân y≈1240 (dáng gãi đầu = "nghĩ ra một cách"). Phải: **`congCho16`** cột đen x 575–597 và 883–905, mái nhỏ y 640–760, chân y 1240; **`bangGia16`** treo giữa x 600–880, y 790–1120: dòng 1 `row_tea` + 4 vạch (y 830–910), dòng 2 `row_nep` + 3 vạch (y 930–1010, chép thêm ≈32.3), dòng 3 trống. Khách `danNonLa` s≈.5, cx≈560 (khách A từ ≈27.9; khách B cũng cx≈560, đi sang cx≈480 rồi về). Plaque `board_head` + `board_cost`. Dải đất y 1230–1290. Mái cổng cách mái kho ≥ 100px. |
| **Tờ K** (câu kết) | B13 | `ground9(k,1030)` (dải đất y 1030–1130; cartouche đỏ son nằm **dưới** dải). Trái `khoLuong13(k,230,1050,.6)`; **chú Tào** s≈.6, cx≈390, chân y≈1050; **ba `baoGao13`** s≈.6 xếp thẳng hàng cx 470/520/570 (đang xuất, chân y≈1050). Phải: `congCho16` + `bangGia16` (1 dòng `row_tea`, 4 vạch) x 640–890, **một khách** `danNonLa` s≈.45, cx≈660, quay phải xem bảng; **một khách** s≈.45, cx≈520, dir −1, đứng cạnh chú Tào ở kho (không thành hàng); **đường giữa kho và cổng thông thoáng**. **Con dấu đỏ** (ấn series ≤70px) tại (180,330) đóng ≈71.6. Cartouche đỏ son **2 dòng** y 1150–1310, x 100–900. |
| **Tờ T** (teaser) | B14 | Trái `khoLuong13(k,250,1235,.85)` (x 58–442, đỉnh mái y≈961); **`bangCon16`** trước cửa kho, cx≈250, y 1000–1130, w≈200, ban đầu 4 vạch → 7 vạch. **Chú Tào** s≈.8, cx≈500, dir −1 (nhìn về bảng con), chân y≈1240 (cao ≈290px). Phải: `congCho16` + **`bangGia16` to** x 560–890, y 700–1100, **1 dòng `row_tea` + 4 vạch (giá cũ)**, trong dòng chữ `row_tea` cỡ 44; sau ≈74.6 **`redRing13`** đỏ khoanh 4 vạch. Không Cam (script không có), không nhân vật thứ ba. Dải đất y 1230–1290. |
| **Tờ B** (mặt sau) | B7–B12 | Xem mục "Mặt sau". |

## Beats

Cột "Thời gian" = mốc VO. "Biến" là khoá trong bảng biến cuối file. Mọi mốc ≈ trong nhịp là ước theo số âm tiết.

### Mặt trước — chuyện làng

| Beat | Thời gian | Visual | Chuyển động / camera | Text overlay (biến) | Vị trí | Âm thanh |
|---|---|---|---|---|---|---|
| **B1 hook** | 0.00–2.48 | **Tờ H.** Tắt tiếng vẫn hiểu: **chú Tào đứng ở cửa kho, trước mặt một hàng người, trên đầu ai cũng một bong bóng "Giá gạo?" giống hệt.** Frame 0 đã có chú Tào + kho + hàng người (thumbnail đọc được). | Khung 0 có nét đen; khối màu vào 0.0–0.5s. Camera đẩy chậm 100→105% về phía chú Tào. ≈0.15 plaque rơi; bong bóng hiện lần lượt (8 fps): ≈0.50, 0.75, 1.00, 1.25 (**bong bóng cuối hiện trước khi VO hết "từ sáng đến tối"**). Ba chuyển động ngắn trong 2.48s: ngoại lệ hook. | Plaque `hook_text` ("MỘT CÂU HỎI" Alfa 64 + "trả lời cả ngày" 44); bong bóng `bubble_q` ×4; phụ đề `sub_b1` 0.00–2.70. **Không điểm đỏ thêm.** | Plaque y 260–420; chú Tào cx≈380, chân y≈1240; hàng người x 590–860; bong bóng y 650–1030; phụ đề y 1340–1460 | Mở im lặng 0.0–0.1 rồi một nốt đàn tranh; tiếng chợ ồn nhẹ; mỗi bong bóng hiện: tick woodblock nhỏ (**không mõ**). |
| **B2** | 2.78–8.30 | **Tờ S.** Sổ đã chia về **năm xóm** (năm bàn, mỗi bàn một cuốn sổ), nhưng **giá gạo hôm nay chỉ kho lương biết**: nhánh nối năm bàn về một mũi tên chỉ xuống kho; chú Tào đứng cạnh **bảng con ghi giá** (4 vạch). | Cắt từ B1 trong gap 2.48–2.78. ≈2.90 cartouche `village_head`; ≈3.30–4.60 (lúc "Làng Đình Sinh… năm nghìn người") kho + chú Tào + bảng con in (bảng con còn **trống**); ≈4.95–6.20 (lúc "Sổ đã chia về từng xóm") **năm bàn sổ in lần lượt**: ≈4.95, 5.20, 5.45, 5.70, 5.95 (8 fps); ≈6.40–7.20 (lúc "Nhưng giá gạo hôm nay") thanh ngang + mũi tên xuống kho vẽ; ≈7.20–7.90 (lúc "chỉ kho lương biết") 4 vạch hiện trên bảng con (reveal 0.3s). Giữ tableau ≥0.4s tới 8.30. **Dày** (5.5s, 4 đoạn): xem #8. | Cartouche `village_head` ("LÀNG ĐÌNH SINH" Alfa 64 + "5.000 người" serif 44); phụ đề `sub_b2a` 2.78–4.82, `sub_b2b` 4.90–6.30, `sub_b2c` 6.38–8.52. **Không điểm đỏ thêm.** | Cartouche y 260–420; bàn y 520–720; thanh ngang y≈790; kho x 224–576 chân y≈1235; chú Tào cx≈650; bảng con x 765–895 | Gió luỹ tre; đàn tranh ostinato nhẹ; mỗi bàn sổ "cộp" woodblock; phấn/vạch: foley nhẹ. |
| **B3** | 8.60–12.04 | **Tờ V.** Chợ vắng: vài khách ghé; **chú Tào vừa đong gạo vừa trả lời**. | Cắt trong gap 8.30–8.60. ≈8.70 plaque `quiet_head`; ≈9.55–10.30 (lúc "vài người ghé hỏi") khách 1 vào (cx 880 → 780, 2 bước) ≈9.6, bong bóng `bubble_q` ≈10.0; ≈10.55–12.05 (lúc "Chú Tào vừa đong gạo vừa trả lời") hạt gạo rơi vào đấu (3 pha 8 fps) ≈10.7–11.7, gò gạo hạ một nấc; khách 2 vào ≈11.2; bong bóng tắt ≈11.6 (đã đáp). Tối đa 3 chuyển động. | Plaque `quiet_head` ("CHỢ VẮNG" Alfa 64 + "không sao" 44); bong bóng `bubble_q`; phụ đề `sub_b3a` 8.60–10.38, `sub_b3b` 10.46–12.12 | Plaque y 260–420; kho x 69–431; chú Tào cx≈520; đấu cx≈640; khách x 780, 880; bong bóng tâm (780,930) | Tiếng chợ thưa; gạo rơi (foley hạt); đàn tranh một nốt đều. |
| **B4** | 12.34–18.66 | **Tờ N.** Chợ đông: hàng người dài, **bong bóng thoại nhân lên**, **vạch đếm trên cột cạnh kho dày đặc**. | Cắt trong gap 12.04–12.34. ≈12.45 plaque `busy_head`; **hàng người dài thêm** 3 → 7 trong ≈13.1–14.5 (lúc "ai mua bán cũng chạy vào kho"), mỗi người mới kèm một bong bóng (8 fps); ≈14.8–15.9 (lúc "Giá gạo hôm nay bao nhiêu?") ba bong bóng có chữ nhấp (đổi pha 2 bước); ≈16.2–18.5 (lúc "Cùng một câu, cùng một con số, trả lời trăm lần") **cột đếm** thêm vạch từ 2 → 8 hàng (mỗi ≈0.3s). Giữ tableau ≥0.3s tới 18.66. **Dày** (6.3s): xem #8. | Plaque `busy_head` ("CHỢ ĐÔNG" Alfa 64 + "một câu, trăm lần" 44); bong bóng `bubble_q` ×3; phụ đề `sub_b4a` 12.34–14.68, `sub_b4b` 14.76–16.10, `sub_b4c` 16.18–18.74. **Không điểm đỏ thêm.** | Plaque y 260–420; cột đếm x 360–470, y 760–1100; chú Tào cx≈540; hàng người x 660–876; bong bóng y 780–960 | Tiếng đám đông tăng dần; vạch: foley phấn nhẹ; đàn tranh nhịp nhanh hơn. |
| **B5** | 18.96–24.40 | **Tờ C.** Khung chia đôi: **phải** quầy bà Hai, khách đứng chờ, đồng hồ cát; **trái** trong kho, **bao gạo xếp chờ xuất**, **chú Tào quay lưng với chúng** (mặt hướng ra ngoài, bong bóng đang hỏi). | Cắt trong gap 18.66–18.96. ≈19.05 plaque `wait_head`; ≈19.10 hai khung in; ≈19.3–20.4 (lúc "Bà Hai chạy đi chạy về") `doiChieu13` vẽ (r 0→1) và bà Hai đổi chỗ cx 720 → 650 → 720 (3 bước 8 fps); ≈20.5–21.2 (lúc "khách đứng chờ ở quầy") ba khách in lần lượt (≈20.6, 20.8, 21.0), đồng hồ cát in ≈21.0 (cát rơi 3 pha); ≈21.5–23.0 (lúc "Trong kho, gạo cần xuất thì nằm đó") sáu bao gạo in lần lượt, chú Tào in ≈22.0; ≈23.3–24.3 (lúc "chú Tào còn bận trả lời") bong bóng `bubble_q` hiện 2 lần (≈23.3, 23.8). Giữ ≥0.3s tới 24.40. | Plaque `wait_head` ("AI CŨNG CHỜ" Alfa 64 + "kho đứng việc" 44); bong bóng `bubble_q`; phụ đề `sub_b5a` 18.96–21.30, `sub_b5b` 21.38–23.20, `sub_b5c` 23.28–24.48. **Không điểm đỏ thêm** (yếm bà Hai là màu nhân vật). | Plaque y 260–420; khung trái x 70–500, phải x 540–900, y 450–1290; `doiChieu13` y≈690; bao gạo cx 110–260; bà Hai cx 720 | Tiếng chợ; "cộp" woodblock khi bao gạo hạ; cát rơi: tick; đàn tranh chậm lại. |
| **B6** | 24.70–35.58 | **Tờ G.** Năm đoạn: **6a** chú Tào (gãi đầu = nghĩ ra cách), cổng chợ + bảng hạ xuống, **dòng "Gạo tẻ:" với 4 vạch** được viết; **6b** khách A đứng nhìn bảng rồi quay đi; **6c** khách B nhìn bảng, **thấy chưa có thứ mình cần** (dấu hỏi), đi sang kho hỏi; **6d** khách B quay lại, **chép thêm dòng "Gạo nếp:"** cho người sau; **6e** cái giá: bảng có thể sai. | Wash trong gap 24.40–24.70. **6a (24.70–27.70):** ≈24.80 plaque `board_head`; ≈25.0 kho + chú Tào in; ≈25.6–26.2 cổng chợ + bảng trống hạ 3 bước (≈25.6, 25.9, 26.2); ≈26.4–27.5 (lúc "viết giá lên tấm bảng") dòng `row_tea` + 4 vạch reveal. **6b (27.86–29.00):** khách A vào cx≈560 ≈27.9, nhìn bảng (dir +1), ≈28.9 quay đi (dir −1). **6c (29.08–31.45):** khách B tới bảng ≈29.1, `qMark` ≈29.5, đi sang trái cx≈480 (2 bước 30.0–30.6), bong bóng `bubble_q` ≈30.8. **6d (31.52–32.90):** khách B về cx≈560 ≈31.7; dòng `row_nep` + 3 vạch reveal ≈32.3–32.8. **6e (32.97–35.50):** dòng phụ plaque đổi sang `board_cost` ≈33.0 (italic); `qMark` nhỏ cạnh 4 vạch ≈34.0; giữ khung ≥0.8s. Làm mờ hình xuyên qua khi lật (từ 35.52). **Dày** (10.9s, năm đoạn): xem #8. | Plaque `board_head` (dòng đầu "BẢNG GIÁ Ở CỔNG CHỢ" Alfa 64, xem #7) + dòng phụ `board_cost`; chữ `row_tea`, `row_nep`, `bubble_q`; phụ đề `sub_b6a` 24.70–27.70, `sub_b6b` 27.86–29.00, `sub_b6c` 29.08–31.45, `sub_b6d` 31.52–32.90, `sub_b6e` 32.97–35.50. **Phụ đề, chip, plaque không chồng nhau.** **Không điểm đỏ thêm.** | Plaque y 255–420; bảng x 600–880, y 790–1120; chú Tào cx≈400; khách cx 480–560; phụ đề y 1340–1460 | Gió; phấn viết (foley) lúc vạch/dòng hiện; bảng hạ "cộp" (woodblock, **không mõ**); bước chân dân; đàn tranh dịu rồi chậm. |

### Mặt sau (Engineering)

B7–B12 là **một tờ mặt sau (Tờ B)**, sơ đồ đổi dần theo khái niệm. Giấy dó trơn, ấm, sợi dài, không điệp; **tableau B6 (cổng chợ + bảng + kho, chỉ hình)** mờ xuyên qua (~8% multiply, phản chiếu) ở đầu B7 rồi mờ hẳn trước 38.76s — **chữ trên bảng, plaque và bong bóng mặt trước không xuyên qua**. Nét đen + chàm, **một điểm nhấn đỏ duy nhất tại mỗi thời điểm**. Các hình làng (quầy, bảng giá, kho) thu nhỏ thành biểu tượng cạnh nhãn kỹ thuật, nét chàm, không tô vàng.

Bố cục chung Tờ B:

```
y 255-420   [ plaque: CACHE / read-heavy / Bản sao / KHÁC VỚI LÀNG ]
y 450-1290  sơ đồ (≤ 6 khối mỗi khung), chip / chú thích ≥ 44px
y 1340-1460 Phụ đề
```

```
B7–B9: ba ô dọc + hai làn (x 95–900)
x 95 / 140   x 190 ─────── 530   x 570 ──────── 900
(làn vòng)   ┌───────────────┐
  ↓ App→DB   │ [quầy] App    │ y 470-640
  ↑ DB→App   └───┬────▲──────┘
  (dài,          ↓    ↑          làn giữa x 300 (xuống) / x 420 (lên), y 650-730: NGẮN = "gần"
  mảnh dần       ┌────┴────┴─────┐ 
  ở B8)          │ [bảng] Cache  │ y 740-910   chip: latency ↓ (B8), cache hit ✓ (B9)
                 │  ||||  4 vạch │
                 └───────────────┘
                        (khoảng trống lớn: y 910-1110)
                 ┌───────────────┐
  ──────────────▶│ [kho] Database│ y 1110-1290  chip: tải lên database ↓ (B8)
                 │  ||||  4 vạch │
                 └───────────────┘

B10: cân nghiêng (x 100–900)                B12: hai ô (x 100–880)
          ▲ trụ                              cache có chỗ hạn chế —
   ───────●───────  đòn NGHIÊNG              đầy thì xoá bớt —
  [đọc]\        /[ghi]                       thường là thứ lâu không ai hỏi
  5 bóng thoại   penIcon                      ┌──Cache──┐   ┌─────Database────┐
  (nặng)         (nhẹ)                        │ ▬▬▬▬▬▬  │   │ ▭▭▭▭▭▭▭▭▭▭▭▭   │
  đọc ≫ ghi                                   │ ▬▬▬▬▬▬  │   │ ▭▭▭▭▭▭▭▭▭▭▭▭   │ (to hơn)
  hàng dưới (tràn khung): ⟲miss ⟲miss ⟲miss ✓hit ⟲miss ⟲miss… │ ▬▬▬▬▬▬  │   │ ... 8 dòng      │
                                              │ ▬▬▬▬▬▬  │   └─────────────────┘
                                              │ ┄┄┄┄┄┄  │ ← dòng 5 nhạt, bị xoá
                                              └─────────┘
```

```mermaid
flowchart TB
  subgraph B7["B7 gọi tên"]
    A7["App (quầy)"] <-->|"làn giữa, ngắn"| C7["Cache (bảng giá) — khung ĐỎ"]
    A7 <-.->|"làn vòng, dài"| D7["Database (kho)"]
  end
  subgraph B8["B8 gần hơn · latency giảm · nơi gốc đỡ gánh"]
    A8["App"] ==>|"ngắn, dày (ĐỎ)"| C8["Cache: 4 vạch (bản sao)"]
    A8 -.->|"dài, mảnh dần: dày→mảnh→đứt"| D8["Database: 4 vạch"]
  end
  subgraph B9["B9 hit / miss"]
    H1["App hỏi Cache trước: dòng gạo tẻ có sẵn"] --> H2["thấy ngay: ✓ cache hit — mũi tên trả lời ĐỎ"]
    M1["App hỏi Cache trước: dòng gạo nếp CHƯA CÓ (dòng trống nét đứt + ?) — dòng tẻ vẫn nguyên"] --> M2["rồi mới hỏi Database: làn vòng, nhận lại 3 vạch nếp"] --> M3["App ghi vào Cache (mũi tên ĐỎ): dòng nếp hiện 3 vạch"]
  end
  subgraph B10["B10 read-heavy"]
    S10["cân nghiêng: đọc nặng, ghi nhẹ (ĐỎ = bút lông ở đĩa ghi)"] --> R10["hàng dưới: hàng vòng miss ĐỎ dài tràn khung + '…', một hit lẫn trong đó — 'chỉ thêm việc'"]
  end
  subgraph B11["B11 bản sao có thể cũ"]
    C11["Cache: dòng gạo tẻ 4 vạch nét đứt"] -.->|"bản sao"| D11["Database: CÙNG dòng gạo tẻ, 4 → 7 vạch"]
    C11 -. "≠ ĐỎ" .- D11
  end
  subgraph B12["B12 khác với làng"]
    X12["Cache: 5 dòng (đầy), dòng 5 nhạt"] -->|"vòng ĐỎ → xoá"| E12["ô trống nét đứt"]
    Y12["Database: ô to hơn vừa phải (≈8 dòng nhạt so với 5)"]
  end
```

Quy tắc vẽ: mọi "giá/dòng" là vạch, không số. **Không** vẽ tỷ lệ hit/miss, thời gian, tên sản phẩm/pattern, TTL, cách làm mới cache, bộ nhớ RAM/đĩa, nhiều hơn một cache và một database. **Không** vẽ mũi tên Cache → Database ở B9 (xem #4: người hỏi là App, cache không tự đi lấy). Thứ tự hỏi là **App hỏi Cache trước, rồi mới hỏi Database** (B7, B9). **Miss luôn xảy ra với một mục khác chưa có** (dòng trống), **không bao giờ xoá/gạch vạch đang có trong Cache** (M1); giá đổi là **cùng một dòng** 4 → 7 vạch (M2); hàng miss ở B10 **không đếm được** (M3); Database chỉ **to hơn vừa phải** Cache (M4).

| Beat | Thời gian | Visual | Chuyển động / camera | Text overlay (biến) | Vị trí | Âm thanh |
|---|---|---|---|---|---|---|
| **B7** (cache) | 35.88–38.76 | Tableau B6 **lật** sang mặt sau, hình mờ xuyên qua. Trên giấy dó: **ba ô dọc** `hopSoDo16` — `App` (biểu tượng quầy), `Cache` (biểu tượng **bảng giá**, 4 vạch), `Database` (biểu tượng **kho lương**, 4 vạch) — nối bằng **làn giữa** App⇄Cache và **làn vòng** App⇄Database (cả hai mảnh, trung tính). Thứ tự đọc: **App hỏi Cache trước, rồi mới hỏi Database** (làn giữa vẽ trước, làn vòng vẽ sau). Khung ô `Cache` **đỏ**. | **Mõ ở 35.70** (trong gap 35.58–35.88). Lật 2D: collapse 35.52–35.70, mở mặt sau 35.72–36.02. Plaque `cache_head` rơi ≈36.20, ấn đóng ≈36.50. ≈36.35 ô App in; ≈36.80 (lúc "tấm bảng ấy") ô Cache in; ≈37.05 ô Database in; ≈37.2–37.6 hai làn vẽ; ≈37.72 (lúc "cache") **khung Cache chuyển đỏ** (reveal 0.3s); hình tableau mờ tắt hẳn ≈38.5. Giữ ≥0.2s tới 38.76. | Plaque `cache_head` ("CACHE" Alfa 64 + "bộ nhớ đệm" 44); nhãn `App`, `Cache`, `Database` (mono 44); phụ đề `sub_b7` 35.88–38.84. **Điểm đỏ: khung ô Cache (từ ≈37.72, giữ tới hết B7).** | Plaque y 255–420; App x 190–530, y 470–640; Cache x 190–530, y 740–910; Database x 190–530, y 1110–1290; làn giữa x 300/420, y 650–730; làn vòng x 95/140, y 555–1200 | **Mõ (gỗ khô, 1 tiếng)**; giấy lật; ấn đóng; đàn tranh ngừng 0.3s rồi vào nốt nghiêm hơn ("giải thích thẳng"); ô in: tick woodblock; khung đỏ: "cộp" trầm. |
| **B8** (gần hơn · latency · gánh) | 39.06–46.66 | Giữ sơ đồ B7 (không wash). Khung Cache về chàm. **Cache và Database cùng 4 vạch** (bản sao = giống nhau). **Làn giữa** App⇄Cache **ngắn, dày, đỏ**; **làn vòng** App⇄Database **dài, mảnh dần**: dày → mảnh → nét đứt **ngắn, vẫn nối liền tới ô Database, không để mất làn** (ba đoạn; miss ở B9 còn phải đi vòng). Chip `latency ↓` cạnh làn giữa; chip `tải lên database ↓` cạnh ô Database. | ≈39.2–41.3 (lúc "Cache giữ tạm bản sao của dữ liệu hay được hỏi") **4 vạch hiện trong ô Cache** (reveal 0.3s, ≈39.9), nét đứt ngắn từ vạch ô Database sang vạch ô Cache (bản sao, ≈40.4); ≈41.6–42.8 (lúc "ở chỗ gần hơn nơi gốc") làn giữa vẽ **ngắn, đỏ** ≈41.7, làn vòng vẽ **dài** ≈42.2; ≈43.0–44.3 (lúc "trả lời nhanh hơn") mũi tên đỏ nhấp 2 pha; ≈44.5–45.3 (lúc "latency giảm") chip `latency` in ≈44.5, mũi tên ↓ vẽ ≈44.9; ≈45.5–46.5 (lúc "nơi gốc đỡ phải gánh") làn vòng **mảnh dần** 3 bước (≈45.55, 45.90, 46.25), chip `tải lên database` in ≈45.6, ↓ vẽ ≈46.1. Giữ ≥0.15s tới 46.66. **Dày** (7.6s): xem #8. | Chip `latency` + ↓ (hình); chip `tải lên database` + ↓ (hình), 2 dòng "tải lên" / "database"; nhãn `App`, `Cache`, `Database`; phụ đề `sub_b8a` 39.06–41.44, `sub_b8b` 41.52–43.00, `sub_b8c` 43.03–45.34, `sub_b8d` 45.40–46.74. **Điểm đỏ: làn giữa App⇄Cache (từ ≈41.7).** | Chip `latency` x 570–900, y 650–720; chip `tải lên database` x 570–900, y 1130–1250; làn vòng x 95/140 | Tick nhẹ khi vạch hiện; mũi tên đỏ nhấp: tick nhanh; nốt đàn tranh "đi xuống" theo làn vòng mảnh dần. |
| **B9** (hit / miss) | 46.96–52.40 | Giữ sơ đồ; vạch trong các ô thu nhỏ (`tally` s≈.7) để mỗi ô chứa **hai dòng**: ô Cache có dòng gạo tẻ (4 vạch) + **một dòng trống nét đứt**; ô Database có dòng gạo tẻ (4 vạch) + dòng gạo nếp (3 vạch). **Thứ tự: App hỏi Cache trước, rồi mới hỏi Database.** **Hit:** App hỏi Cache về **gạo tẻ**, **thấy ngay**, mũi tên trả lời **đỏ** về App, dấu ✓ cạnh ô Cache. **Miss:** App hỏi Cache về **gạo nếp, mục khác chưa có**: dòng trống nét đứt + dấu `qMark` (ink); **vạch gạo tẻ giữ nguyên, không bị xoá hay gạch**; rồi App **hỏi Database và nhận lại** qua làn vòng (3 vạch nếp); sau đó **App ghi vào Cache** (mũi tên đỏ App→Cache), dòng nếp hiện 3 vạch. | ≈47.2 mũi tên xuống App→Cache vẽ; ≈47.9–48.5 (lúc "thấy ngay") mũi tên lên Cache→App **đỏ** vẽ, ✓ ≈48.2 + chip `cache hit` ≈48.2; ≈48.7 ✓ và mũi tên đỏ tắt (dòng tẻ **giữ nguyên**); ≈48.9 (lúc "Bảng chưa có") mũi tên hỏi mới App→Cache; ≈49.2 dấu `qMark` in cạnh dòng trống; ≈49.7 chip `cache miss` in; ≈50.2–50.8 (lúc "phải vào kho") làn vòng: mũi tên xuống rồi lên (mang 3 vạch nếp về App); chip dòng `database` (+→) ≈50.3; ≈51.1–51.5 (lúc "ghi lên bảng") mũi tên **đỏ** App→Cache vẽ dày, chip `ghi vào cache` (+→) ≈51.2; ≈51.6 **dòng nếp 3 vạch hiện** trong Cache (reveal 0.3s), `qMark` tắt. Giữ ≥0.5s tới 52.40. | Chip `cache hit` + ✓ (hình); chip `cache miss` + hai dòng `database`, `ghi vào cache` (mũi tên → vẽ trước mỗi dòng); phụ đề `sub_b9a` 46.96–48.76, `sub_b9b` 48.84–50.90, `sub_b9c` 50.97–52.48. **Điểm đỏ: mũi tên trả lời Cache→App (47.9–48.7), rồi mũi tên ghi App→Cache (từ ≈51.1).** | Chip `cache hit` x 570–900, y 740–830 (✓ r 28 tại (590,785)); chip `cache miss` x 570–900, y 940–1010; dòng `database` y 1020–1070; `ghi vào cache` y 1080–1130 (có thể xuống 2 dòng nếu quá rộng, xem #7) | Tick ✓; tick nhỏ khi dòng nếp hiện (woodblock); bước chân/foley giấy ở làn vòng; mũi tên đỏ: "cộp" trầm; đàn tranh nốt giải một phần. |
| **B10** (read-heavy) | 52.70–59.18 | Wash đổi sơ đồ trong gap 52.40–52.70. **Cái cân đòn nghiêng:** đĩa trái `đọc` chất **năm bong bóng thoại nhỏ** (nặng, đòn nghiêng về trái), đĩa phải `ghi` chỉ **một bút lông** (nhẹ). Nhãn `đọc`, `ghi` dưới hai đĩa. Hàng dưới: **hàng biểu tượng `vongMiss16` dài tràn khung** — mỗi biểu tượng là một **vòng miss** (bảng nhỏ + mũi tên cong đi vòng vào kho nhỏ, **đỏ**), thu nhỏ (s≈.6, cách ≈95px), hàng chạy từ **ngoài mép trái** ra **ngoài mép phải** của khung (bị viền cắt), kết thúc bằng **"…" vẽ hình** (`dots3`), **một hit** (✓ ink mini) lẫn ở vị trí không đều; **không đếm được, không chữ số, không ngưỡng** (M3). | ≈52.9–53.6 cân in, đòn **nằm ngang**; ≈54.0–54.4 (lúc "đọc nhiều") đòn **nghiêng về đĩa đọc** 3 bước (8 fps); ≈54.6 (lúc "ít đổi") bút lông in ở đĩa phải **bằng nét đỏ** (đỏ ở đĩa **ghi nhẹ**, không đặt khối đỏ lên đĩa đọc để khỏi đọc thành "cache nặng/tốn"); ≈54.95 plaque `rh_head` rơi (lúc "read-heavy" 55.09); ≈55.9 (lúc "như giá gạo") bảng giá mini 4 vạch in cạnh cân; ≈56.9–58.3 (lúc "hầu như lần nào cũng miss") **hàng vòng miss** chạy dài ra từ trái sang phải (in từng cụm 2–3 biểu tượng mỗi ≈0.2s, ≈57.0–58.3, hàng vượt hai mép khung, "…" ở cuối), hit lẫn ở giữa hàng; bút lông ở đĩa ghi **về ink** ≈57.0 (điểm đỏ chuyển sang hàng vòng miss); ≈58.5–59.1 (lúc "cái bảng chỉ thêm việc") hàng nhấp 2 pha. Giữ ≥0.1s tới 59.18. **Dày** (6.5s, nhiều chuyển động): xem #8. | Plaque `rh_head` ("read-heavy" Alfa 64, giữ chữ thường + "đọc ≫ ghi" 44, ≫ vẽ hình); nhãn `đọc`, `ghi`; phụ đề `sub_b10a` 52.70–55.00, `sub_b10b` 55.05–56.58, `sub_b10c` 56.65–59.26. **Điểm đỏ: bút lông ở đĩa ghi (≈54.6–57.0), rồi hàng vòng miss (≈57.0 tới hết).** | Plaque y 255–420 (rơi muộn, xem #8); cân x 100–900, y 470–920 (đòn nghiêng ≈8–10°); nhãn y 900–950; hàng vòng y 1010–1210, từ x≈−20 tới x≈1100 (tràn viền), biểu tượng ≈80 rộng | Tick đòn nghiêng (woodblock); khối đỏ đặt: "cộp" trầm; vòng in: tick nhẹ lặp; sáo kéo ngắn. |
| **B11** (bản sao có thể cũ) | 59.48–62.76 | Wash nhẹ trong gap 59.18–59.48. Hai ô lớn cạnh nhau, **mỗi ô một dòng giá gạo tẻ** (cùng hàng, cùng biểu tượng `baoGao13` nhỏ): **Cache** (trái) 4 vạch, **Database** (phải) lúc đầu cũng 4 vạch; nét đứt từ Database sang Cache (bản sao). Rồi **trong cùng dòng giá ấy, Database đổi 4 → 7 vạch** (4 vạch cũ gạch rồi viết lại 7; hiệu **3**; không vẽ như kho có thêm mục mới), Cache giữ 4 vạch **nét đứt/mảnh (nhạt)**, giữa hai ô **dấu ≠ đỏ** vẽ hình. | ≈59.6 plaque `copy_a`/`copy_b` rơi; ≈59.9–60.8 (lúc "Và vì là bản sao") hai ô in, vạch 4+4, nét đứt sao chép vẽ ≈60.3; ≈61.75–62.2 (lúc "có thể cũ") **dòng giá trong Database đổi 4 → 7 vạch** (3 pha: gạch 4 vạch cũ ≈61.8, viết lại 7 vạch ≈62.0 và ≈62.15; cùng hàng, cùng biểu tượng); ≈62.2 **≠ đỏ** vẽ (reveal 0.3s); ≈62.4 vạch trong Cache chuyển nét đứt/mảnh. Giữ ≥0.3s tới 62.76. | Plaque `copy_a` ("BẢN SAO" Alfa 64) + `copy_b` ("có thể cũ" 44) (ghép lại = "Bản sao có thể cũ"); nhãn `Cache`, `Database`; phụ đề `sub_b11` 59.48–62.84. **Điểm đỏ: ≠ (từ ≈62.2).** | Plaque y 255–420; Cache x 100–430, y 520–800; Database x 530–860, y 520–800; nét đứt sao chép y≈660, x 430–530; ≠ tâm (480,760) r≈40 | Tick; vạch mới hiện: tick ba nhịp; ≠ đỏ: "cộp" trầm; đàn tranh nốt chưa giải. |
| **B12** (khác với làng) | 63.06–69.46 | Wash trong gap 62.76–63.06. Trên cùng **chip** ba dòng. Dưới: **ô Cache nhỏ** (năm dòng vạch, đầy) cạnh **ô Database to hơn vừa phải** (≈8 dòng nhạt so với 5 dòng của Cache; không gấp đôi). **Dòng 5 của Cache nhạt** (nét mảnh/đứt); **vòng đỏ khoanh dòng 5**, rồi dòng bị **xoá** (gạch, mờ, mất), còn khung nét đứt. Hình **không** vẽ thêm cơ chế nào khác, không số. | ≈63.15 plaque `differs_head`; ≈64.3 (lúc "chỗ trong cache có hạn") chip dòng 1 `differs_a` in; ≈64.3–65.3 năm dòng của Cache in lần lượt (≈64.4, 64.6, 64.8, 65.0, 65.2), dòng 5 nhạt; ≈65.4–66.3 (lúc "thường nhỏ hơn nơi gốc") ô Database (≈8 dòng nhạt) in ≈65.5; ≈66.6 (lúc "Đầy rồi thì phải xoá bớt") chip dòng 2 `differs_b` in, **vòng đỏ** khoanh dòng 5 ≈66.7, dòng 5 xoá 3 pha (≈67.3, 67.5, 67.7); ≈67.95 (lúc "thường là thứ lâu rồi không ai hỏi") chip dòng 3 `differs_c` in; khung nét đứt trống giữ tới hết. Giữ ≥0.2s tới 69.46. **Dày** (6.4s): xem #8. | Plaque `differs_head` ("KHÁC VỚI LÀNG" Alfa 64, 1 dòng); chip `differs_a`, `differs_b`, `differs_c` (3 dòng, serif 44, **dòng 3 có chữ "thường"**); nhãn `Cache`, `Database` (mono 44); phụ đề `sub_b12a` 63.06–65.30, `sub_b12b` 65.37–66.45, `sub_b12c` 66.52–67.86, `sub_b12d` 67.92–69.52. **Điểm đỏ: vòng đỏ quanh dòng 5 (từ ≈66.7), tắt khi dòng mất (≈67.9).** | Plaque y 255–400; chip y 420–590 (3 dòng); Cache x 100–400, y 760–1060 (5 dòng); Database x 460–860, y 700–1140 (≈8 dòng); nhãn dưới ô y 1090–1150 / 1170–1230 | Tick năm dòng; vòng đỏ: "cộp" trầm; xoá: foley phấn lướt; đàn tranh nốt chưa giải. |

### Quay lại mặt trước, teaser và đuôi

| Beat | Thời gian | Visual | Chuyển động / camera | Text overlay (biến) | Vị trí | Âm thanh |
|---|---|---|---|---|---|---|
| **B13** (câu kết) | 69.76–72.48 | Mặt trước: **Tờ K.** Cổng chợ **thông thoáng**: một khách xem bảng, **một khách đứng ở kho hỏi chú Tào (ít người, không thành hàng; miss vẫn vào kho)**; **chú Tào yên tâm xuất gạo** (ba bao gạo xếp thẳng hàng cạnh kho); **con dấu đỏ** đóng góc trái-trên. | Lật ngược 2D: collapse 69.40–69.58, mở mặt trước 69.60–69.90. Khoá khung. Cartouche đỏ son in từng dòng: dòng 1 "Câu hỏi giống nhau không cần" ≈69.80; dòng 2 "đi tận kho để trả lời." ≈71.05; khách ở bảng quay về bảng ≈70.3 (2 bước), khách ở kho đứng yên; ba bao gạo hiện lần lượt ≈70.6, 70.9, 71.2; ấn đóng ≈71.6 (scale 1.35→1) ở góc trái-trên. Giữ cartouche tới 72.46. Nhịp 2.72s: tối đa 3 chuyển động. | `closing_line` cartouche đỏ son 44px (**2 dòng**), làm **phụ đề thay thế** cho nhịp này | Cartouche y 1150–1310, x 100–900 (**cách phụ đề y 1340 ≥ 30px; phụ đề không hiện**); tranh y 450–1130; ấn x≈180, y≈330 | Đàn tranh giai điệu đầy; ấn đóng thump + giấy dính; sáo kéo dài; bao gạo đặt xuống: "cộp" woodblock nhẹ. |
| **B14 teaser** | 72.78–75.50 | **Tờ T.** **Trong kho, chú Tào sửa con số trên bảng con (4 vạch → 7 vạch); ngoài cổng, bảng giá vẫn con số cũ (4 vạch).** To và rõ: kho mái ≥ 360px, chú Tào ≈290px cao, bảng giá ≥ 330px rộng. | Trượt phải→trái 0.26s trong gap 72.48–72.78. ≈72.95 plaque `next_ep`; ≈73.0 kho + bảng con + chú Tào in, bảng giá in ≈73.2; ≈73.5–74.4 (lúc "giá gạo tăng sáng nay") **bảng con: 4 vạch gạch bỏ rồi 7 vạch viết lại** (3 pha, ≈73.6, 73.9, 74.2); ≈74.6 (lúc "bảng vẫn ghi giá cũ") **vòng đỏ khoanh 4 vạch trên bảng giá** (reveal 0.3s). Khung cuối giữ ≥0.9s tới 75.50 (hiệu 3 vạch rõ). Nhịp 2.72s: tối đa 3 chuyển động. | Plaque `next_ep` ("TẬP SAU" Alfa 64 + "Bảng giá nói dối" 44); chữ `row_tea` trên bảng giá; phụ đề `sub_b14` 72.78–75.58. **Điểm đỏ: vòng khoanh 4 vạch giá cũ (từ ≈74.6).** | Plaque y 260–420; kho x 58–442; bảng con x 150–350, y 1000–1130; chú Tào cx≈500; bảng giá x 560–890, y 700–1100; phụ đề y 1340–1460 | Nhạc hẫng: sáo kết ở nốt chưa giải; phấn viết/gạch (foley); bước chân; im dần. |
| **Khoảng lặng / wash** | 75.50–76.10 | Tranh B14 **rút về giấy trắng**. | 75.56–76.04 wash (8 fps): mảng màu rút dần, còn nét đen mờ rồi giấy trắng. Phụ đề `sub_b14` tắt 75.58. Nhạc nhỏ dần, nốt sáo tắt. | — | — | Im lặng gần như hoàn toàn 75.90–76.10. |
| **B15 outro + đuôi** | **76.10–78.42** (VO outro) → hình hết **81.00** (frame 1944) | Giấy trắng, **con ấn đỏ** giữa khung kèm **plaque miễn trừ** (2 dòng: `disclaimer_fiction`, `disclaimer_tts`) hiện **cùng lúc câu outro được đọc**; phụ đề cháy hiện nguyên văn câu outro ở vị trí phụ đề chuẩn. | Ấn đóng giữa khung (scale 1.35→1) 0–0.2s sau start outro; plaque reveal 0.35s từ **đúng start outro (76.10)**; giữ tĩnh tới hết đuôi (≥3s: 76.10 → 81.00 = 4.9s). Nhạc: một nốt đàn tranh ngân ≈ +0.36s sau start (thấp hơn VO ~10 dB), tắt dần, **im lặng ~0.7s cuối** (80.30–81.00). Phụ đề `sub_outro` in tại start outro (reveal 0.2s), giữ tới outro hết + 0.1s (78.52) rồi fade. Sau khi outro đọc xong còn 2.58s (≥0.8s yêu cầu). | `disclaimer_fiction` + `disclaimer_tts` (hai dòng trong một plaque nhỏ, 44px); `sub_outro` (= `outro_line`) | Ấn y≈760 (cao ≈110px); plaque y 950–1130, x 100–900; phụ đề y 1340–1460 (**không chạm plaque**: cách 210px) | Một nốt đàn tranh ngân, VO outro, sau đó im lặng hoàn toàn. |

## Phụ đề: nguyên văn từng mẩu

Nguyên văn lấy từ `text` trong `vo.json` (khớp script v2.1 từng ký tự), chỉ cắt ở dấu câu hoặc ranh giới câu. Mốc ≈ ước theo số âm tiết (±0.2s); chuẩn hoá bằng căn mốc từ audio trước khi khoá. Ghép các mẩu trong một nhịp ra đúng `text` của nhịp đó. **Mọi mẩu ≤ 66 ký tự, ≤ 2 dòng** ở 44px (số ký tự đã đếm, ghi ở cột cuối). Chuỗi thuật ngữ trong phụ đề viết nguyên (`cache`, `latency`, `read-heavy`).

| Id | ≈ Bắt đầu–kết thúc (s) | Nội dung | Ký tự |
|---|---|---|---|
| `sub_b1` | 0.00–2.70 | Một câu hỏi. Chú Tào trả lời từ sáng đến tối. | 45 |
| `sub_b2a` | 2.78–4.82 | Làng Đình Sinh, năm ấy có năm nghìn người. | 42 |
| `sub_b2b` | 4.90–6.30 | Sổ đã chia về từng xóm. | 23 |
| `sub_b2c` | 6.38–8.52 | Nhưng giá gạo hôm nay thì chỉ kho lương biết. | 45 |
| `sub_b3a` | 8.60–10.38 | Lúc chợ vắng: vài người ghé hỏi. | 32 |
| `sub_b3b` | 10.46–12.12 | Chú Tào vừa đong gạo vừa trả lời. | 33 |
| `sub_b4a` | 12.34–14.68 | Lúc chợ đông: ai mua bán cũng chạy vào kho. | 43 |
| `sub_b4b` | 14.76–16.10 | "Giá gạo hôm nay bao nhiêu?" | 28 |
| `sub_b4c` | 16.18–18.74 | Cùng một câu, cùng một con số, trả lời trăm lần. | 48 |
| `sub_b5a` | 18.96–21.30 | Bà Hai chạy đi chạy về, khách đứng chờ ở quầy. | 46 |
| `sub_b5b` | 21.38–23.20 | Trong kho, gạo cần xuất thì nằm đó — | 36 |
| `sub_b5c` | 23.28–24.48 | chú Tào còn bận trả lời. | 24 |
| `sub_b6a` | 24.70–27.70 | Chú Tào nghĩ ra một cách: viết giá lên tấm bảng ở cổng chợ. | 60 |
| `sub_b6b` | 27.86–29.00 | Ai cần thì nhìn bảng. | 21 |
| `sub_b6c` | 29.08–31.45 | Bảng chưa có thứ mình cần thì mới vào kho hỏi, | 47 |
| `sub_b6d` | 31.52–32.90 | rồi chép lên cho người sau. | 27 |
| `sub_b6e` | 32.97–35.50 | Cái giá phải trả: bảng chỉ đúng khi giá chưa đổi. | 50 |
| `sub_b7` | 35.88–38.84 | Trong hệ thống, tấm bảng ấy gọi là cache — bộ nhớ đệm. | 54 |
| `sub_b8a` | 39.06–41.44 | Cache giữ tạm bản sao của dữ liệu hay được hỏi, | 47 |
| `sub_b8b` | 41.52–43.00 | ở chỗ gần hơn nơi gốc. | 22 |
| `sub_b8c` | 43.03–45.34 | Nhờ vậy trả lời nhanh hơn — latency giảm — | 42 |
| `sub_b8d` | 45.40–46.74 | và nơi gốc đỡ phải gánh. | 24 |
| `sub_b9a` | 46.96–48.76 | Nhìn bảng thấy ngay: cache hit. | 31 |
| `sub_b9b` | 48.84–50.90 | Bảng chưa có: cache miss — phải vào kho, | 40 |
| `sub_b9c` | 50.97–52.48 | rồi ghi lên bảng cho lần sau. | 29 |
| `sub_b10a` | 52.70–55.00 | Cache hợp với dữ liệu đọc nhiều, ít đổi — | 41 |
| `sub_b10b` | 55.05–56.58 | read-heavy — như giá gạo. | 25 |
| `sub_b10c` | 56.65–59.26 | Nếu hầu như lần nào cũng miss, cái bảng chỉ thêm việc. | 54 |
| `sub_b11` | 59.48–62.84 | Và vì là bản sao, dữ liệu trong cache có thể cũ hơn nơi gốc. | 60 |
| `sub_b12a` | 63.06–65.30 | Khác với làng ở chỗ: chỗ trong cache có hạn, | 44 |
| `sub_b12b` | 65.37–66.45 | thường nhỏ hơn nơi gốc. | 23 |
| `sub_b12c` | 66.52–67.86 | Đầy rồi thì phải xoá bớt — | 26 |
| `sub_b12d` | 67.92–69.52 | thường là thứ lâu rồi không ai hỏi. | 35 |
| B13 | 69.80–72.46 | thay bằng cartouche đỏ son `closing_line` (cùng nguyên văn: "Câu hỏi giống nhau không cần đi tận kho để trả lời.") | 51 |
| `sub_b14` | 72.78–75.58 | Nhưng rồi… giá gạo tăng sáng nay, bảng vẫn ghi giá cũ. | 56 |
| `sub_outro` (= `outro_line`) | 76.10–78.52 | Follow kênh và ấn thích để không bỏ lỡ video mới! | 49 |

Các mẩu tắt ≥0.08s trước khi mẩu sau in; cột "kết thúc" là mốc giữ lý tưởng, motion-producer thu về `start` mẩu sau − 0.08s khi có chồng. Phụ đề là lớp phủ riêng, không lật cùng tranh. **Kiểm ghép:** B1 = `sub_b1`; B2 = `b2a`+`b2b`+`b2c`; B3 = `b3a`+`b3b`; B4 = `b4a`+`b4b`+`b4c` (giữ dấu " ngoặc kép thẳng trong `b4b`); B5 = `b5a`+`b5b`+`b5c` (giữ "—" cuối `b5b`); B6 = `b6a`…`b6e`; B7 = `sub_b7`; B8 = `b8a`+`b8b` rồi `b8c`+`b8d`; B9 = `b9a`+`b9b`+`b9c`; B10 = `b10a`+`b10b`+`b10c`; B11 = `sub_b11`; B12 = `b12a`…`b12d`; B14 = `sub_b14` (giữ dấu "…") — ghép đúng `text` trong `vo.json`. **Mẩu ngắn hơn quy tắc max(1.8s, nói + 0.6s)** (mẩu sau thay ngay): `sub_b2b` (1.4s), `sub_b5c` (1.2s), `sub_b6b` (1.14s), `sub_b8b` (1.48s), `sub_b12b` (1.08s), `sub_b12c` (1.34s) — xem #9.

## Bảng biến chữ (tái dùng cho bản EN, tạm dừng)

Thuật ngữ giữ nguyên chính tả gốc trong mọi ngôn ngữ. Chuỗi có " — " / " · " / ": " tách thành tiêu đề + dòng phụ (tách ở dấu ngăn **đầu tiên**) trừ khi ghi khác. Mũi tên, ✕, ✓, ↓, →, ≫, ≠, "…", vạch vẽ bằng hình (trừ khi ghi "glyph").

| Khoá | Giá trị VI | Ghi chú |
|---|---|---|
| `hook_text` | Một câu hỏi — trả lời cả ngày | plaque B1, tách ở " — ": "MỘT CÂU HỎI" + "trả lời cả ngày"; script on-screen nhịp 1; `ASSUMPTION` |
| `bubble_q` | Giá gạo? | chữ trong bong bóng thoại (B1, B3, B4, B5, B6), serif 700 44; script Visual nhịp 1; `ASSUMPTION` |
| `village_head` | Làng Đình Sinh · 5.000 người | cartouche B2, tách ở " · ": "LÀNG ĐÌNH SINH" + "5.000 người"; dấu chấm ngăn nghìn (EN: 5,000); script on-screen nhịp 2; `ASSUMPTION` (minh hoạ) |
| `quiet_head` | Chợ vắng — không sao | plaque B3: "CHỢ VẮNG" + "không sao"; script on-screen nhịp 3 |
| `busy_head` | Chợ đông — một câu, trăm lần | plaque B4: "CHỢ ĐÔNG" + "một câu, trăm lần"; script on-screen nhịp 4 ("trăm lần" là minh hoạ) |
| `wait_head` | Ai cũng chờ — kho đứng việc | plaque B5: "AI CŨNG CHỜ" + "kho đứng việc"; script on-screen nhịp 5 |
| `board_head` | Bảng giá ở cổng chợ | plaque B6 dòng đầu (Alfa 64 hoa; xem #7 nếu quá rộng); script on-screen nhịp 6 |
| `board_cost` | cái giá: bảng có thể sai | plaque B6 dòng phụ (serif italic 44), đổi vào lúc VO "Cái giá phải trả" (≈33.0); script on-screen nhịp 6 |
| `row_tea` | Gạo tẻ: | chữ dòng 1 trên bảng giá (serif 700 44; B6, B13, B14); script Visual nhịp 6 ("Gạo tẻ: …", phần "…" là nhóm vạch giá vẽ hình) |
| `row_nep` | Gạo nếp: | chữ dòng 2 (B6); script Visual nhịp 6 ("Gạo nếp"; thêm dấu ":" cho đồng bộ với `row_tea`, xem #7) |
| `cache_head` | CACHE · bộ nhớ đệm | plaque B7, tách ở " · ": "CACHE" + "bộ nhớ đệm"; script on-screen nhịp 7; `FACT [S1]` |
| `lbl_app` | App | nhãn ô sơ đồ, mono 44; script Visual nhịp 7 |
| `lbl_cache` | Cache | nhãn ô sơ đồ, mono 44 |
| `lbl_db` | Database | nhãn ô sơ đồ, mono 44 |
| `chip_latency` | latency | chip B8 (mono 44) + ↓ vẽ hình; script on-screen nhịp 8; `FACT [S1][S3]` |
| `chip_load` | tải lên database | chip B8 (serif 44, 2 dòng "tải lên" / "database") + ↓ vẽ hình; script on-screen nhịp 8; `FACT [S1][S3]` |
| `chip_hit` | cache hit | chip B9 (mono 44) + ✓ vẽ hình; script on-screen nhịp 9; `FACT [S2][S4]` |
| `chip_miss` | cache miss | chip B9 (mono 44); script on-screen nhịp 9 |
| `chip_miss_db` | database | dòng 2 chip miss, mũi tên → vẽ trước; script on-screen nhịp 9 |
| `chip_miss_write` | ghi vào cache | dòng 3 chip miss, mũi tên → vẽ trước; script on-screen nhịp 9 |
| `rh_head` | read-heavy · đọc ≫ ghi | plaque B10, tách ở " · ": "read-heavy" (Alfa 64, giữ chữ thường) + "đọc ≫ ghi" (≫ vẽ hình); script on-screen nhịp 10; `FACT [S1][S2]` |
| `lbl_read` | đọc | nhãn đĩa cân (serif 700 44) |
| `lbl_write` | ghi | nhãn đĩa cân |
| `copy_a` | Bản sao | plaque B11 dòng đầu (Alfa 64 hoa) |
| `copy_b` | có thể cũ | plaque B11 dòng phụ (44); `copy_a` + " " + `copy_b` = "Bản sao có thể cũ" (script on-screen nhịp 11); `FACT [S2][S3]` |
| `differs_head` | KHÁC VỚI LÀNG | plaque B12 (Alfa 64, 1 dòng); từ script on-screen nhịp 12 ("**Khác với làng:** …") |
| `differs_a` | cache có chỗ hạn chế — | chip B12 dòng 1 (serif 44); script on-screen nhịp 12; `FACT [S2]` |
| `differs_b` | đầy thì xoá bớt — | chip B12 dòng 2 |
| `differs_c` | thường là thứ lâu không ai hỏi | chip B12 dòng 3. **"thường là" lấy từ VO nhịp 12** (script on-screen ghi "đầy thì xoá bớt thứ lâu không ai hỏi"); xem #3 |
| `closing_line` | Câu hỏi giống nhau không cần đi tận kho để trả lời. | cartouche đỏ son 2 dòng (ngắt: "Câu hỏi giống nhau không cần" / "đi tận kho để trả lời."); nhãn `OPINION` trong script (câu kết series, đúng về kỹ thuật) |
| `next_ep` | Tập sau: Bảng giá nói dối | plaque B14, tách ở ": ": "TẬP SAU" + "Bảng giá nói dối"; script on-screen nhịp 14; `ASSUMPTION` |
| `outro_line` = `sub_outro` | Follow kênh và ấn thích để không bỏ lỡ video mới! | phụ đề cháy nguyên văn; lấy từ `series/dinh-sinh/outro.vi.txt`, **không sửa** |
| `disclaimer_fiction` | Làng Đình Sinh là làng hư cấu. | theo `publish-notes.md` |
| `disclaimer_tts` | Giọng đọc được tạo bằng TTS. | |
| `sub_*` | xem bảng phụ đề | đồng bộ với `vo.json` (`text`) |

## Nhân vật và prop dùng

**Nhân vật (`cast.js`):** `chuTao` (B1–B6, B13, B14; một dáng duy nhất, gãi đầu), `baHai` (B5), `danNonLa` (khách/dân: B1, B3, B4, B5, B6, B13). Không gắn tên chữ lên hình. Đã đối chiếu `series/dinh-sinh/cast.md`: Cam, cụ Bá, ông Lành, bác Thiết và đội đưa tin **không** xuất hiện (script không có); bà Hai và chú Tào xuất hiện đúng vai (bible §3: bà Hai 16–18; chú Tào 16–19).

**Prop có sẵn:** xem "Tái dùng" (từ `props.js`, `props8`–`props10`, `props13`).

**Prop MỚI cần vẽ:** `bongThoai16`, `banSo16`, `dauDong16`, `bangGia16`, `congCho16`, `bangCon16`, `cotDem16`, `hopSoDo16`, `lan16`, `canDocGhi16`, `vongMiss16`, `checkRed16`, `slotBang16`/`slotDb16`; tờ tranh H, S, V, N, C, G, K, T, B.

## Ghi chú cho motion-producer

- Mọi `start` lấy từ `vo.json` (đã dùng ở bảng "Lưới thời gian"); frame = round(giây × 24). Đặt VO ở frame 0, không đổi tốc độ. Nhịp 14 hết 75.50s (frame 1812); outro 76.10–78.42s; hình hết 81.00s = **frame 1944**.
- **Đuôi bắt buộc:** ấn đỏ + `disclaimer_fiction` + `disclaimer_tts` **hiện đúng lúc** outro bắt đầu (76.10s), plaque giữ ≥3s, kết thúc hình ≥0.8s sau khi outro đọc xong (2.58s). Phụ đề outro ở vị trí chuẩn (y 1340–1460), plaque ở y 950–1130: **không chồng nhau, không dưới y=1470**. Kiểm trên khung UI TikTok/Reels/Shorts.
- Wash nhịp 14 → giấy trắng nằm trong khoảng lặng 75.50–76.10; không bắt đầu trước khi VO nhịp 14 kết thúc (75.50).
- **Mõ một lần duy nhất** (35.70 = frame 857). Không dùng mõ cho tick, "cộp", ấn đóng, bong bóng hiện.
- **⚠ Mặt sau chỉ được vẽ đúng những gì script nói:**
  - B7: ba ô App / Cache / Database, Cache = bảng giá, Database = kho lương; khung đỏ ở Cache. Không thêm ô thứ tư.
  - B8: Cache giữ **bản sao** (cùng 4 vạch với Database), ở chỗ **gần hơn** (làn giữa ngắn so với làn vòng dài). "Latency giảm" và "nơi gốc đỡ gánh" chỉ là chip + mũi tên (↓, làn mảnh dần). **Không** đồng hồ, **không** số, **không** vẽ tỷ lệ giảm.
  - B9: App hỏi Cache **trước**; hit = thấy ngay trong Cache (dòng gạo tẻ); miss = **mục khác chưa có** (dòng gạo nếp: dòng trống + `qMark`) → App hỏi Database → ghi lên Cache cho lần sau. **Không bao giờ gạch/xoá vạch đang có trong Cache** (sẽ đọc thành cache tự xoá). **Người đi hỏi kho và ghi lên bảng là App** (nguồn S2: "the application retrieves the item from the data store… adds the item to the cache"); **không** vẽ Cache tự gọi Database. Không tên pattern.
  - B10: cache hợp với dữ liệu **đọc nhiều, ít đổi**; "nếu hầu như lần nào cũng miss, cái bảng chỉ thêm việc". Cân nghiêng và hàng vòng miss dài tràn khung (có "…", một hit lẫn trong đó, **không đếm được**) là **minh hoạ định tính**, không phải tỷ lệ; không đặt khối đỏ lên đĩa đọc (đỏ ở bút lông đĩa ghi); **không** số hit/miss, **không** ngưỡng "bao nhiêu % thì không nên cache".
  - B11: bản sao **có thể** cũ hơn nơi gốc: **cùng một dòng giá gạo tẻ**, Database đổi 4 → 7 vạch, Cache giữ 4 (hiệu 3); **không** vẽ như kho có mục mới. **Không** vẽ cách làm mới/xoá (tập 17).
  - B12: Database chỉ **to hơn vừa phải** (≈8 dòng so với 5), không dùng chữ "nhiều" ở mô tả hình. Chỉ ba ý của VO: chỗ trong cache **có hạn**, **thường** nhỏ hơn nơi gốc; đầy thì **phải xoá bớt**; **thường** là thứ lâu rồi không ai hỏi (S2: nhiều cache dùng chính sách này, một số cho cấu hình khác). **Không** vẽ thành quy tắc tuyệt đối, **không** tên LRU/eviction, **không** đồng hồ hay số.
  - Không thêm số liệu (phần trăm, giây, số lượng máy) ngoài các chuỗi trong bảng biến.
- **Vàng:** kiểm diện tích vàng từng cảnh <12% (mục tiêu <8%). Nơi dễ vượt: dải đất (giữ y 1230–1290; B13 dải 1030–1130 cao 100px), áo chú Tào ở cảnh gần (B2, B5, B14: s≤.8 nên nhỏ), nón dân trong hàng dài B4. `stall` phải truyền `{canopy:'G', wood:null}`; **không** gọi `granaryHouse`; không vàng trên kho, quầy, bảng giá, cổng chợ, bàn, đấu, bao gạo, bong bóng, mặt sau.
- **Chú Tào:** `chuTao.draw` luôn vẽ thân áo vàng + thắt lưng đỏ + bao thóc bên phải (khi `dir −1` bao thóc sang trái). Khi bố cục cạnh `dauDong16` hoặc `bangCon16`, chừa ≥ 60px bên bao thóc để không chồng. Nhân vật có đúng một dáng (xem #2).
- **Bảng giá:** chữ trên bảng là **mực đen trên giấy trắng** (không in chữ trắng trên nền đen; xem #5). Dòng chữ `row_tea`, `row_nep` ở serif 700 44px; vạch giá vẽ bằng `tally` (s≈1 cho B6/B13, s≈1.3 cho B14).
- **Hiệu ứng "xuyên giấy":** hình mờ xuyên qua chỉ lấy **hình** của tableau B6 (kho, cổng chợ, bảng, chú Tào), không gồm chữ (`row_tea`, `row_nep`, bong bóng, plaque). Mờ hẳn trước 38.76s.
- Kiểm thử trên điện thoại: xem preview trong khung UI TikTok/Reels/Shorts (phụ đề không bị che, phải/dưới trống); chạy kiểm tra teaser trên khung nhỏ (chiều rộng 360px): còn nhận ra hiệu 4 vạch / 7 vạch không.
- Không thêm lời đọc, thuật ngữ, con số hay nhãn kỹ thuật ngoài bảng biến. Phát hiện ý kỹ thuật cần đổi → ghi vào "Vấn đề cần quyết" và báo quay lại fact-check.

## Về VO / nghe lại

`vo.json` mới **không có** trường `asr_diffs` (không có danh sách từ nhận dạng sai để đối chiếu). QA nghe lại toàn bộ VO, đặc biệt: `cache` / `cache hit` / `cache miss` / `latency` / `read-heavy` / `database` (đều là từ tiếng Anh trong giọng Việt; `pronunciation.tsv` đang ghi ok hoặc ear-ok), "Follow" (outro), và hai chỗ có em dash ("nằm đó — chú Tào…", "latency giảm —"). Mốc nghỉ ở dấu "—", ":" và "…" ảnh hưởng mốc con (xem "Mốc con").

## Điểm chưa chắc / cần user hoặc lead xem

1. **Mốc con (≈) là ước theo số âm tiết (±0.2s).** Cần căn mốc từ audio (silencedetect + onset), nhất là B6 (năm đoạn), B8 ("latency giảm" ≈44.5–45.3), B9 ("cache hit" ≈48.2, "cache miss" ≈49.7), B10 (điểm đỏ chuyển từ bút lông sang hàng vòng miss ≈57.0) và B12 (ba chip + xoá dòng). **Mốc cố định đã chắc:** mọi mốc đầu/cuối nhịp 1–14 và outro đến từ `vo.json`. Đuôi 2.58s do tôi chọn (≥0.8s theo yêu cầu; chọn để tổng là số nguyên frame 1944).
2. **Chú Tào chỉ có một dáng** (`cast.js`: đứng, gãi đầu, bao thóc bên chân, **không có `k.opt`**). Hệ quả: không có dáng "đong gạo", "ngẩng lên đáp", "cầm phấn viết", "sửa số". Tôi dùng: B3 đong gạo = `dauDong16` + hạt rơi, chú Tào đứng cạnh; B6 gãi đầu = "nghĩ ra một cách"; B14 "sửa số" thể hiện bằng **`bangCon16`** (4 vạch gạch bỏ → 7 vạch) bên cạnh chú Tào, không phải tay chú Tào viết. Nếu muốn tay chú Tào cầm phấn/bút: thêm `k.opt` vào `cast.js` (cộng thêm, như ds09/ds12) và dựng lại tờ mẫu. Cần người quyết.
3. **Chip B12 `differs_c` có thêm "thường là"** (script on-screen ghi "đầy thì xoá bớt thứ lâu không ai hỏi"; VO nói "thường là thứ lâu rồi không ai hỏi" sau fact-check v2, và lead yêu cầu ghi "thường"). Tôi chia ba dòng: "cache có chỗ hạn chế —" / "đầy thì xoá bớt —" / "thường là thứ lâu không ai hỏi". Fact-checker (re-check 2026-10-28, điểm #3) đã xác nhận ok, đề nghị cập nhật cột on-screen nhịp 12 của script thành "…thường là thứ lâu không ai hỏi" (đồng bộ, không bắt buộc; **việc của scriptwriter/lead**, tôi không sửa script). Nếu lead muốn giữ nguyên chuỗi gốc, bỏ "thường là" khỏi chip (phụ đề `sub_b12b/d` vẫn có "thường").
4. **Sơ đồ B7–B9 khác chữ của script.** Script ghi "ô App → ô Cache → ô Database" và "nhánh miss đi vòng vào kho rồi quay về bảng". Tôi vẽ **App⇄Cache (làn giữa, ngắn) và App⇄Database (làn vòng, dài)**, và ở B9 miss: App hỏi Cache (chưa có) → App vào Database rồi nhận lại → **App ghi vào Cache**. Lý do: nguồn S2 (và fact-check #2) mô tả **ứng dụng** làm cả hai việc; chuỗi App→Cache→Database dễ khiến người xem hiểu cache tự đi lấy dữ liệu (một cách làm khác, ngoài script). Nếu lead muốn đúng nguyên chuỗi mũi tên của script, B9 sẽ ngụ ý cache tự gọi database. **Fact-checker đã xác nhận cách vẽ này đúng với S2** và đề nghị cột Visual nhịp 7 và 9 của script đổi thành "App hỏi Cache trước, rồi mới hỏi Database" (việc của scriptwriter/lead); storyboard B7 và B9 đã ghi đúng câu này.
5. **Bảng "phấn trắng" của script** (nhịp 6) tôi đổi thành **mực đen trên giấy trắng** (chữ `Gạo tẻ:` + vạch), vì chưa kiểm chứng engine in chữ trắng trên khối đen. Nếu lead muốn đúng "phấn trắng": bảng khối đen + chữ màu giấy; cần motion-producer thử trước. **Giá = vạch** (4 vạch cũ, 7 vạch mới) thay cho "…" và thay số cụ thể (không bịa giá).
6. **B10b (đã sửa theo M3):** bỏ cặp 5 miss + 1 hit đếm được. Thay bằng **hàng vòng miss dài tràn khung kèm "…" vẽ hình, một hit lẫn trong đó, không đếm được**; khối đỏ không còn đặt lên đĩa "đọc" (tránh đọc là "cache nặng/tốn"), điểm đỏ ở bút lông đĩa "ghi" rồi chuyển sang hàng miss. Phương án dự phòng nếu vẫn bị đọc thành tỷ lệ: toàn miss, không hit (VO đã nói "hầu như").
16. **Các sửa theo re-check fact-check 2026-10-28 (M1, M2, M4 và thêm):** M1 (B9) miss xảy ra với dòng gạo nếp chưa có, vạch gạo tẻ giữ nguyên; ô Cache/Database có hai dòng trong B9 (cần `tally` nhỏ s≈.7, ô vẫn 340×170, nếu chật thì tăng chiều cao ô 20px). M2 (B11) giá đổi 4 → 7 trong cùng một dòng, cùng biểu tượng bao gạo, giữ ≠ đỏ. M4 (B12) Database ≈8 dòng so với 5, bỏ chữ "nhiều". Thêm: Visual B7/B9 ghi "App hỏi Cache trước, rồi mới hỏi Database"; B13 có một khách đứng ở kho (miss vẫn vào kho); nét đứt cuối của làn vòng ở B8 giữ nối (không để mất làn). Chưa dựng thử nên chưa kiểm chứng mật độ hình trong ô Cache hai dòng.
7. **Chữ rộng:** (a) `board_head` "BẢNG GIÁ Ở CỔNG CHỢ" (19 ký tự) ở Alfa 64 có thể vượt x 100–900 (ds13 chứa được "NETWORK PARTITION", 17 ký tự); nếu vượt: co cỡ (≥52px) hoặc ngắt hai dòng "BẢNG GIÁ" / "Ở CỔNG CHỢ" và dời `board_cost` thành chip dưới plaque. (b) `chip_miss_write` ("→ ghi vào cache" ≈350px) sát cột phải x 570–900; có thể xuống hai dòng. (c) `row_nep` "Gạo nếp:" tôi thêm dấu ":" so với script ("Gạo nếp") cho đồng bộ với "Gạo tẻ:". (d) Kiểm font Noto Serif/Mono có U+2014 (—), U+2026 (…); nếu thiếu thì vẽ.
8. **Các nhịp dày:** B2 (5.5s, bốn đoạn), B4 (6.3s, hàng người + bong bóng + cột đếm), B6 (10.9s, năm đoạn, hai khách, bảng, plaque đổi dòng phụ), B8 (7.6s, bốn chip/mũi tên), B10 (6.5s, cân + bút đỏ + hàng vòng miss; plaque `rh_head` rơi muộn ≈54.95 nên khoảng 52.7–54.9 không có plaque), B12 (6.4s, chip ba dòng + hai ô + xoá). Nếu rối: B2 bỏ thanh ngang, chỉ giữ mũi tên; B4 bỏ `cotDem16` hoặc bong bóng `pic`; B6 bỏ khách B (giữ khách A, mất ý "chép thêm" nên **không khuyến nghị**, thay vào đó bỏ `qMark`); B8 bỏ chip `tải lên database` (giữ làn mảnh dần); B10 bỏ bảng giá mini ở "như giá gạo"; B12 gộp chip thành 2 dòng.
9. **Phụ đề ngắn hơn quy tắc max(1.8s, nói + 0.6s):** `sub_b2b`, `sub_b5c`, `sub_b6b`, `sub_b8b`, `sub_b12b`, `sub_b12c` (xem cuối bảng phụ đề). Mẩu sau thay ngay; QA xác nhận đọc kịp. Có thể ghép `b5b`+`b5c` (60 ký tự, 2 dòng) hoặc `b12c`+`b12d` (61 ký tự, 2 dòng) nếu QA báo chớp.
10. **Biểu tượng App = quầy chợ (`stall` thu nhỏ):** bible §2 ghi "Chợ: quầy bà Hai, bảng giá ở cổng chợ → client, cache"; script chỉ ghi "ô App". Nếu lead muốn App là người dân (`danNonLa`), đổi biểu tượng (nón vàng nhỏ ở mặt sau, vi phạm tinh thần "không vàng" nhẹ nên tôi tránh).
11. **B8 và B9 không có plaque riêng**: plaque `cache_head` **giữ từ B7 qua B8 và B9** (cùng một tờ sơ đồ, cùng một khái niệm), tắt ở wash 52.40–52.70; chữ của B8/B9 nằm ở chip cạnh sơ đồ (`chip_latency`, `chip_load`, `chip_hit`, `chip_miss`…). Nếu lead muốn mỗi nhịp một plaque như ds13, đưa các chuỗi script đó lên plaque (B8: "latency ↓ · tải lên database ↓"; B9: "cache hit ✓ · cache miss") và bỏ chip bên cạnh.
12. **Hướng trái/phải (kho trái, chợ phải)** theo ds13; không kiểm ds14/15 (ds12 vẫn chưa có storyboard theo ghi chú ds13).
13. **Teaser:** bảng giá chỉ 1 dòng (`row_tea`) dù B6 kết thúc với 2 dòng; để ba vạch hiệu đủ to và chữ đủ lớn. Không Cam. Không "mặt trời sáng nay" (không thêm khẳng định ngoài script).
14. **Bảng màu / chuyên gia:** cast chưa được user xem lại; 24 fps chưa xác nhận trên từng nền tảng; safe zone chưa xác minh; chưa có chuyên gia kiểm tra bảng màu (bible §8).
15. **Chưa kiểm chứng trong code thật:** `main.js`/`front.js`/`back.js`/`common.js`/`print.js`/`kit.js`/`props4`–`props7`/`props11` chưa mở → chưa xác nhận API plaque / wash / lật 2D / camera / in chữ mono, hay `thickPoly`; chưa xác nhận bbox thật của `khoLuong13` (tôi ước từ toạ độ nội bộ: nửa rộng 226·s, cao ≈332·s), `tally` (rộng ≈ (n−1)·15·s), `queueRow` (đầu ≈ 420·s phía trên chân) và `chuTao` (đầu ≈ 364·s) — toàn bộ vị trí trong bảng tờ tranh là ước, cần dựng thử và chỉnh. Chưa có `props16.js` nào (mọi hàm "MỚI" là thiết kế, chưa chạy).

## Vấn đề cần quyết (để quay lại script/fact-check/TTS hoặc người quyết)

Không sửa script/VO/fact-check. Chỉ ghi nhận:

1. **Không có vấn đề kỹ thuật cần quay lại fact-check.** Mọi khẳng định mặt sau bám nhịp 7–12 của script v2.1 và các chuỗi on-screen đã có nguồn (S1–S4). Hai chỗ cần lead xác nhận vì khác chữ script: #3 (chip "thường là") và #4 (sơ đồ App⇄Cache / App⇄Database).
2. **Cột thời điểm của script (kết ở 93s)** lệch so với VO thật (nhịp 14 hết 75.50s). Đã bỏ; không phải lỗi nội dung. Header script ghi "~328 âm tiết → 85–90s" nhưng VO thật 78.42s gồm outro (phần kể 75.50s). Fact-check N1 (minor, thời lượng) coi như đã được bấm giờ: không cần rút nhịp 5.
3. **Dáng chú Tào** (#2), **bảng phấn trắng** (#5), **biểu tượng App** (#10): quyết định thiết kế, không ảnh hưởng nội dung.
4. **Thời lượng:** phần kể 75.50s, trong khoảng 70–90s của bible §6; tổng hình 81.00s (frame 1944), trong 30–90s (`docs/04`).

## Metadata đăng bài (nháp)

> `publisher-prep` hoàn thiện thành `publish.md`. Không clickbait; chỉ hứa điều video có (cache = bộ nhớ đệm giữ tạm bản sao ở chỗ gần hơn nơi gốc, trả lời nhanh hơn / latency giảm / nơi gốc đỡ gánh, cache hit và cache miss, hợp với dữ liệu đọc nhiều ít đổi, nếu hầu như luôn miss thì chỉ thêm việc, bản sao có thể cũ, cache có chỗ hạn chế nên đầy thì xoá bớt, thường là thứ lâu không ai hỏi). Chỉ bản VI (EN tạm dừng). Không nêu công ty / sản phẩm cụ thể, không nêu tên pattern, **không nêu con số kỹ thuật**. Hashtag viết không dấu (theo ds05–ds13).

- **Tiêu đề (≈78 ký tự):** Cache là gì? Chuyện bảng giá ở cổng chợ (Chuyện làng Đình Sinh #16)
  - Ngắn hơn nếu cần: `Cache: giữ sẵn câu trả lời ở chỗ gần — chuyện bảng giá gạo`
- **Mô tả:**
  ```
  Làng Đình Sinh có năm nghìn người, nhưng giá gạo hôm nay thì chỉ kho lương biết. Lúc chợ vắng thì không sao; lúc chợ đông, ai cũng chạy vào kho hỏi cùng một câu, trả lời trăm lần. Bà Hai chạy đi chạy về, khách đứng chờ ở quầy; trong kho, gạo cần xuất thì nằm đó vì chú Tào còn bận trả lời. Chú Tào nghĩ ra một cách: viết giá lên tấm bảng ở cổng chợ. Ai cần thì nhìn bảng; bảng chưa có thứ mình cần thì mới vào kho hỏi, rồi chép lên cho người sau. Cái giá phải trả: bảng chỉ đúng khi giá chưa đổi.
  Trong hệ thống, tấm bảng ấy gọi là cache (bộ nhớ đệm): giữ tạm bản sao của dữ liệu hay được hỏi, ở chỗ gần hơn nơi gốc. Nhờ vậy trả lời nhanh hơn (latency giảm) và nơi gốc đỡ phải gánh. Nhìn bảng thấy ngay là cache hit; bảng chưa có là cache miss: phải vào kho, rồi ghi lên bảng cho lần sau. Cache hợp với dữ liệu đọc nhiều, ít đổi (read-heavy), như giá gạo; nếu hầu như lần nào cũng miss, cái bảng chỉ thêm việc. Và vì là bản sao, dữ liệu trong cache có thể cũ hơn nơi gốc. Khác với làng ở chỗ: chỗ trong cache có hạn, thường nhỏ hơn nơi gốc; đầy rồi thì phải xoá bớt, thường là thứ lâu rồi không ai hỏi.
  Câu hỏi giống nhau không cần đi tận kho để trả lời.
  Chuyện làng Đình Sinh, tập 16/30. Tập sau: Bảng giá nói dối.

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
  ```
- **Hashtag:** #chuyenlangdinhsinh #cache #caching #systemdesign #kysuphanmem #hocit
- **Ghi chú nền tảng:** Facebook Reels bật khai báo AI; TikTok bật nhãn AI cho tới khi xác minh; YouTube Shorts không bắt buộc theo tiêu chí hiện tại, trả lời trung thực nếu Studio hỏi về giọng tổng hợp. Con người đăng, agent không tự đăng. Phụ đề/SRT phải có câu outro. Câu chốt kênh đã có trong lời đọc, không lặp lại trong caption.
- **Nguồn (để mô tả/bình luận ghim nếu cần):** S1–S4 (chi tiết ở `research/sources.md`; fact-check v1 đối chiếu nguyên văn, re-check v2 passed). Mô tả không nêu tên nhà cung cấp hay sản phẩm; tên tài liệu chỉ xuất hiện ở dòng "Nguồn" trong `publish.md`, và có thể bỏ nếu kênh không muốn nêu.
- **Ảnh bìa / thumbnail:** khung 0.1s là nét đen (theo thiết kế); chọn bìa thủ công ở khoảng **1.6s** (plaque "MỘT CÂU HỎI / trả lời cả ngày", chú Tào ở cửa kho, hàng người, bốn bong bóng "Giá gạo?").
- **Minh hoạ/hư cấu (không phải số liệu thật):** "năm nghìn người", "trăm lần", chú Tào, bà Hai, hàng người, bảng giá ở cổng chợ, số vạch giá (ASSUMPTION). Câu kết "Câu hỏi giống nhau không cần đi tận kho để trả lời." là `OPINION` (câu kết series, đúng về kỹ thuật). Chính sách xoá bớt khi cache đầy chỉ là mô tả phổ biến ("thường"), một số cache cho cấu hình chính sách khác (S2).

## Đối chiếu khi dựng (motion-producer, v1.2, 2026-10-28)

Đã mở và đối chiếu code thật: `main.js`, `front.js`, `back.js`, `common.js`, `print.js`, `kit.js`, `props.js`, `props4/7/8/9/10/11/13.js`, `cast.js`, `mix.py`, `build.sh`, `tools/*` của ds13. Những chỗ **lệch so với storyboard v1.1** (mã nguồn nằm ở `video/`):

**API thật (khác chữ ký đã đoán):**
- `tally(k, x, y, n, s)`: `x` = mép trái vạch đầu, `y` = tâm dọc (không phải tâm nhóm). `queueRow(k, x0, by, s, n, gap, dir, P)`: `x0` = người đầu hàng, người i ở `x0 + i*gap`. `thickPoly(k, pts, w, fill)` nhận `fill = null/'K'/'R'`. `stall(k, cx, by, s, part, o)` đúng như đoán.
- Engine `k.rect(...)` **không vẽ cạnh trái** (cạnh đóng) của khung: mọi khung đôi trong `props16.js` đi qua `frame16()` vẽ bù cạnh trái.
- Plaque (`titlePlaque`) tự co cỡ chữ cho vừa 650px: "BẢNG GIÁ Ở CỔNG CHỢ" một dòng chỉ còn 50px (< 52px) nên **ngắt hai dòng** "BẢNG GIÁ" / "Ở CỔNG CHỢ" (Alfa 66); dòng phụ `board_cost` hiện ≈33.04 làm plaque cao thêm (không chừa chỗ trống từ đầu). Chữ `read-heavy · đọc ≫ ghi`: ≫ vẽ hình (thêm glyph `dbl` vào `drawRow`), `↓` cũng vẽ hình (glyph `down`).
- Lật 2D, camera, wash, ấn đóng, cartouche đỏ son: dùng lại nguyên cơ chế ds13 (`flipA/flipB`, `place`, `closing2` = bản 2 dòng của `closing3`).

**Hàm `props16.js` khác thiết kế:**
- `lan16(k, pts, {w, thin, red})` nhận **đường gấp khúc** (không phải `(x, y0, y1, dir)`): làn vòng App⇄Database là hai đường gấp khúc (x=140 xuống, x=95 lên) vào cạnh trái hai ô; làn giữa là hai mũi tên x=300 (xuống), x=420 (lên). `thin` 0..3 = dày → mảnh → nét đứt theo ba phần, vẫn nối liền.
- `hopSoDo16(k, x0, y0, x1, y1, {kind, state, rows:[{n|dashed}]})` (thay `n`), `bangGia16(k, x0, y0, x1, y1, {rows})` (hộp tuyệt đối, không `cx/w/h`), `congCho16` trả `{beamY}`, `bangCon16(.., {n, strike, s})`, `dauDong16(k,cx,by,s,level,ph)`, `canDocGhi16(k,cx,by,tilt,{redPen})` + `penIcon16` (bút đỏ), `vongMiss16(k,cx,cy,s,kind)`, `slotBang16/slotDb16`, thêm `copyArrow16`, `tallyFaint16`, `groundIn16`, `frame16`.

**Bố cục đã chỉnh sau khi nhìn ảnh thật:**
- Chuyển tờ B1→B6 là **trượt phải→trái trong gap** (như ds13), không phải cắt/wash; lật 2D đúng mốc: collapse 35.52–35.70, **mõ 35.70 (frame 857)**, mở 35.72–36.02; lật về 69.40–69.90.
- B2: kho cx 445 (mũi tên x 445, giữa thanh ngang là x 450), chú Tào cx 685, bảng con cx 852 rộng 96 (storyboard: kho 400, chú 650, bảng con 830).
- B5: hai khung thu thấp lại y 600–1290 (storyboard 450–1290: nửa trên trống), nhân vật to hơn (bao gạo s .85, chú Tào s .78 cx 365, quầy s .6, khách s .45); đồng hồ cát ở (840,780); bong bóng ở (330,830).
- B6: bảng treo 598–882 × 850–1150, 3 dòng (dòng 3 trống); khách A/B **hiện bằng reveal** tại cx 560 (không đi vào từ ngoài khung), A đi sang trái rồi tan bằng reveal ngược; dấu `?` nhỏ cạnh 4 vạch dòng 1 (≈34.2).
- B7: ô Cache **trống** (chỉ biểu tượng bảng) tới B8, 4 vạch trong Cache hiện ở ≈39.9 (cùng ý B8; chữ B7 "4 vạch" chỉ biểu tượng). Khung đỏ Cache 37.55 → 39.06. Ô sơ đồ x 190–560 (rộng 370).
- B9: chip miss xếp dọc ở y 975 / 1087 / 1227 (storyboard 975/1045/1105 bị chồng); `ghi vào cache` xuống hai dòng; ✓ ở (584,785). Ô App có 3 vạch nếp khi "mang về" (≈50.75) rồi App ghi lên Cache.
- B10: cân L=290 (đòn ±286px), nhãn `đọc`/`ghi` đặt ngay dưới hai đĩa; hàng vòng miss gồm **7 biểu tượng, tràn mép trái khung, kết thúc bằng "…" ở x≈975** (không tràn cả hai mép, vì còn cần chỗ cho "…"); bảng giá mini ở (410,850).
- B11: hai ô 90–410 và 570–890 (rộng hơn); mũi tên đứt ←, ≠ đỏ ở khoảng giữa.
- B13: cổng cx 760 rộng 300, khách ở bảng cx 580, khách ở kho cx 415, ba bao cx 470/505/540; cartouche đỏ son y 1140–1310, x 100–900.
- B14: cổng cx 725 rộng 370, bảng giá 566–884 × 830–1050 (rộng ≈318, cổng ≈370), bảng con cx 215 rộng 180, chú Tào cx 445.
- Phụ đề `sub_b14` thực tế 54 ký tự (không phải 56). Mốc phụ đề/hình lấy từ `silencedetect` + `tools/align.py` (xem `video/story.js`): ví dụ `sub_b2b` bắt đầu 5.02, `sub_b6b` 28.24 (VO "Ai cần thì nhìn bảng." bắt đầu 28.35, khác ước 27.86), `sub_b10b` 54.90.
- Vàng đo trên bản render: ≤ 7.3% diện tích khung in (cảnh B13), các cảnh khác 4–5.5%.

## Lịch sử sửa
- **v1.1 (2026-10-28)** — theo re-check fact-check (M1–M4): B9 miss với dòng chưa có, không xoá vạch hit; B11 giá đổi trong cùng một dòng; B10 hàng miss tràn khung, đỏ chuyển sang đĩa ghi; B12 Database ≈8 dòng vs 5; thêm "App hỏi Cache trước, rồi mới hỏi Database" ở B7/B9; B13 một khách ở kho; cập nhật "Điểm chưa chắc" (#3, #4, #6, #16).
- **v1 (2026-10-28)** — bản đầu theo `script.vi.md` v2.1 và `vo.json` mới (15 nhịp, có `outro`, total 78.42s): outro 76.10–78.42; hình hết 81.00s = frame 1944; mõ 35.70 (frame 857); lật về mặt trước ở gap 69.46–69.76; nhịp 12 thể hiện "có hạn / thường / xoá bớt" (không tuyệt đối); teaser = bảng giá cũ vs số mới trong kho; sơ đồ App⇄Cache / App⇄Database để không ngụ ý cache tự lấy dữ liệu (xem #4).
- **v1.2 (2026-10-28)** — motion-producer: đối chiếu code thật, ghi các chỗ lệch ở mục "Đối chiếu khi dựng" (API, bố cục, chuyển cảnh, ngắt plaque B6); không đổi chữ, không đổi nội dung kỹ thuật.
