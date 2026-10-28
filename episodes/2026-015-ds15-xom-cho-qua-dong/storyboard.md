# Storyboard — 2026-015-ds15-xom-cho-qua-dong

- **Tập:** ds15 "Xóm Chợ quá đông" (tập 15/30) · `script.vi.md` **v2.2** (header file ghi "v2", lịch sử sửa ghi v2.1; nội dung dựng là bản hiện tại) · fact-check `gates.fact_check: passed`. Chỉ bản **vi** (bản EN tạm dừng), nhưng mọi chữ vẫn là biến để sau này localize.
- **Công cụ chính:** `lemo-opuscar`, style `dong-ho` (`brand/styles/dong-ho/`, bản gốc `~/lemo-my-styles/dong-ho/`), 1080×1920, **24 fps**. Lý do: một style cho cả mùa (`docs/06-tooling.md`); dùng lại engine, bộ nhân vật và props ds01–13. Cấu trúc như ds11/ds13: mặt trước (chuyện làng) → **lật 2D sang mặt sau** (Engineering, mực chàm, một điểm đỏ) → lật về mặt trước (câu kết) → teaser → đuôi (disclaimer + outro). Hyperframes/Remotion: không dùng, không có block registry.
- **Không sao chép tranh Đông Hồ cụ thể** (bible §8): chỉ mượn ngữ pháp (giấy điệp, khối màu phẳng, nét khắc, ấn). Không dựng lại bố cục hay nhân vật của bất kỳ tranh nổi tiếng nào; "gốc đa + người ngồi quạt" ở B1 là cảnh tự dựng từ `cast.js` + props.

## ⚠ Hai sai lệch phải xử lý TRƯỚC khi dựng (xem "Vấn đề cần quyết")

1. **`vo.json` hiện tại KHÔNG có nhịp `outro`.** File có đúng **14 nhịp** (nhịp 14 hết **79.74s = `total`**), không có phần tử `kind:"outro"`. Yêu cầu giao việc nói "14 nhịp gồm nhịp outro", nhưng đối chiếu file thật thì 14 nhịp này chính là 14 nhịp script. Vì vậy mốc outro dưới đây là **tạm tính** (theo quy ước ds13: gap 0.6s sau nhịp 14; outro dài 2.32s vì cùng giọng Thanh Bình, cùng câu): bắt đầu **80.34s**, hết **82.66s**. Cần chạy lại `scripts/tts/render.py` (bible §5: tự thêm nhịp `outro` cho ds≥05) rồi cập nhật bảng "Lưới thời gian" trước khi khoá dựng. Không đọc outro bằng cách khác, không sửa câu.
2. **Nhịp 7 trong script/VO nói "Trong phần mềm, …"**, còn bible §5 quy định câu dẫn cố định là **"Trong hệ thống, …"** (áp dụng mọi tập từ 2026-10-26). Storyboard giữ nguyên chữ VO/phụ đề theo yêu cầu; **không tự sửa**, báo lại để lead quyết (nếu đổi thì phải tạo lại VO nhịp 7 và sửa script + phụ đề `sub_b7a`).

## Thời lượng — dựng từ `vo.json` (`assets/audio/vo.vi/vo.json`, voice Thanh Bình, gap 0.3s, `total` 79.74s)

- 14 nhịp. Đã đối chiếu `start + duration + 0.3 = start nhịp sau` cho nhịp 1–13: 0+3.04+0.3=3.34 ✓; 3.34+4.16+0.3=7.80 ✓; 7.80+2.56+0.3=10.66 ✓; 10.66+4.64+0.3=15.60 ✓; 15.60+1.84+0.3=17.74 ✓; 17.74+9.12+0.3=27.16 ✓; 27.16+4.80+0.3=32.26 ✓; 32.26+6.08+0.3=38.64 ✓; 38.64+11.20+0.3=50.14 ✓; 50.14+8.64+0.3=59.08 ✓; 59.08+7.28+0.3=66.66 ✓; 66.66+6.40+0.3=73.36 ✓; 73.36+2.80+0.3=76.46 ✓; 76.46+3.28=**79.74** ✓ (= `total`).
- Nhịp 1–14 `text` trong `vo.json` **khớp từng ký tự** với cột VO của script. `tts_text` khác `text` ở nhịp 8: "data skew" → "data skiu" (chỉ áp lên lời đọc; **chữ trên màn hình và phụ đề vẫn viết `data skew`**).
- **Cột thời điểm của script (0–90s) bị bỏ** vì lệch VO thật (VO phần kể ngắn hơn ~10s: 79.74s thay vì 90s).
- **Tổng hình (tạm, theo outro tạm tính):** nhịp 14 hết 79.74s; wash 0.60s; outro 80.34–82.66s; đuôi thêm 2.34s → hình hết **85.00s = frame 2040** (trong khoảng 30–90s). Nếu `vo.json` mới cho outro khác 2.32s, giữ đuôi ≥ 0.8s sau khi đọc xong và tính lại.
- **Mốc con (≈)** trong mỗi nhịp là ước theo số âm tiết (`vo.json` chỉ có mốc theo nhịp). Mốc đầu/cuối nhịp là **chính xác**. Trước khi khoá: căn mốc con từ audio (silencedetect + onset).

## Nhạc / SFX / giọng

- Nhạc: đàn tranh (mẫu thật, CC0), sáo (flute thay thế, không phải sáo trúc thật), woodblock, chiêng nhỏ, foley giấy/gỗ/bút lông/đám đông/ấn đóng/bàn tính/hạt gạo. **Mõ chỉ dùng một lần, lúc lật sang mặt sau, trong gap nhịp 6→7: collapse 26.80–26.98, mõ tại 26.98s ≈ frame 648, mở 27.00–27.30** (bible §8). Mọi tick/cộp/ấn/vạch dùng woodblock hoặc foley, không dùng mõ. Không nhạc có bản quyền; ghi license từng mẫu vào `assets/LICENSES.md` của tập. Mix: nhạc thấp hơn VO ~8 dB, ambience ~4 dB, −14 LUFS, true peak ≤ −1 dBTP, `mux.sh` grain 0.
- Giọng đọc: TTS VieNeu-TTS v3 Turbo, Thanh Bình. Đặt VO tại 0.00s; **không** cắt hay giãn. Script ghi "(tiếng mõ)" ở nhịp 7 nhưng VO **không** đọc → mõ là SFX thêm ở gap.
- **Nhãn bắt buộc:** `disclaimer_fiction` + `disclaimer_tts` hiện ở đuôi **cùng lúc** câu outro bắt đầu. Chân mô tả đầy đủ theo `series/dinh-sinh/publish-notes.md`.
- **Câu outro cố định (bible §5):** "Follow kênh và ấn thích để không bỏ lỡ video mới!" Biến `outro_line` = `sub_outro`, nguồn `series/dinh-sinh/outro.vi.txt`. Phụ đề cháy hiện **nguyên văn**, không sửa, không bỏ. Outro nằm **sau teaser** (nhịp 14).

## Ràng buộc nội dung áp dụng (từ yêu cầu giao việc + bible)

1. **Giữ nguyên chữ VO/on-screen từ script**; mọi khẳng định kỹ thuật chỉ là những gì script nói. Không thêm số liệu, tên sản phẩm, "CP/AP", consistent hashing, cách xử lý khoá nóng (thêm hậu tố…) — script cố ý không đi vào (ghi chú fact-check).
2. **Làm rõ bằng hình ba cách chia** (B6 bàn tính/hash ở tầng làng; B9 danh sách giá trị vs range; B10 hash): chia theo xóm = **danh sách giá trị rời** (mỗi xóm một mũi tên vào một sổ), range = **dải khoá liền nhau cắt khúc** (A–E, F–K…), hash = **cối xay rải khoá**. Không gộp nhãn "xóm" với "range" (đây là lỗi major v1).
3. **⚠ Nhịp 11:** một khoá quá nóng **vẫn dồn vào đúng một sổ** — phải thấy rõ hàng trăm vạch cùng một khoá chui qua `hash`, **cùng rơi vào một ô**, các ô khác trống.
4. **Nhịp 12 "Khác với làng":** `hash(key) mod N` là **pseudo-code** — có nhãn nhỏ `pseudo-code` ở B10 và B12 (xem "Điểm chưa chắc" #3: chữ này ngoài cột on-screen của script, cần lead duyệt).
5. **Không đo/ghi số ngoài script.** Số trên hình chỉ: `5.000+`, `5` (5 xóm → 5 sổ), `10` (đông gấp 10), `4`, `1` (4 sổ rảnh · 1 sổ nghẹt, "1 người ngập việc"), `1–5` (sổ số 1–5; nhãn ô 1..5), `5` (lật cả 5 cuốn), `14` (tập 14), "A–E, F–K…" (ví dụ khoảng). Số vạch/số người trong hàng **là hình, không đếm bằng chữ số**.
6. **Chỉ tiếng Việt.** Thuật ngữ giữ chính tả gốc: `hot partition`, `data skew`, `shard key`, `partition key`, `range partitioning`, `hash partitioning`, `shard`, `hash`.
7. Mặt sau: **không tên sản phẩm**, không số liệu thời gian; "dòng ghi" vẽ bằng **vạch**.

## Tái dùng và dựng mới

**Nguồn tham chiếu thật đã mở:** `storyboard.md` ds13 (danh sách hàm/prop và quy ước), `cast.md`, `bible.md`, `STYLE.md`. **Chưa mở lại** các file mã (`cast.js`, `props*.js`, `story.js`, `common.js`): tên hàm và chữ ký dưới đây **lấy từ storyboard ds13**, motion-producer đối chiếu khi dựng. **`episodes/2026-014-*/storyboard.md` không tồn tại** (không có bản ds14 để đối chiếu năm xóm/nhãn xóm; thứ tự xóm dưới đây là quyết định của tôi, xem #6).

**Tái dùng (theo ds13):**
- `cast.js`: `CAST.ongLanh` (`k.opt={robe:'R', sleeve:'R'}`; `noLedger:true` khi tay buông), `CAST.giuSoDinh`, `CAST.giuSoBa`, `CAST.giuSoHai`, `CAST.giuSoNam` (bốn người giữ sổ còn lại, dựng ở ds12; `k.opt.pose: hold|raise|shake|down|point`, `k.opt.noBook`), `CAST.chuTao` (B14), `CAST.baHai` (B11 biểu tượng nhỏ), `CAST.danNonLa`, `CAST.danQuaiThao`, `drawCourier` không dùng (**Cam không xuất hiện ở tập này**).
- `props.js`: `stall`, `checkMark`, `crossMark`, `qMark`, `dots3`, `tally`, `reveal`.
- `props8.js`: `thickBook(k,cx,cy,s,w,h)`, `slimArrow`, `grain`/`grainPile`.
- `props9.js`: `thinBook`, `roofHouse(k,cx,y0,y1,w,ledgeY,{tree})`, `bookAlcove`, `anThu`, `bookInk`, `dashedBracket`, `dashedGhostArrow`, `redLine`, `ground9(k,top,seed)`, `signBoard`.
- `props10.js`: `queueRow(k,x0,by,s,n,gap,dir,P)`, `ledgerBox(k,x0,y0,x1,y1,{state,n})`, `ledgerCard`, `miniHouse`, `arrow10`, `redArrow`, `pageLeaf10`, `sun10`, `eyeIcon`, `houseTree`, `signBoard10`.
- `props11.js`: `inkBar` (một dòng ghi), `dots11`.
- `props13.js` (ds13): `khoLuong13` (B14), `baoGao13`, `panel13`, `redRing13`, `xMark13`, `doiChieu13` — **chỉ dùng nếu file đã được dựng và có trong repo**; nếu chưa, dựng lại theo mô tả ở storyboard ds13.
- Cartouche phụ đề, plaque `X — Y`, cartouche đỏ son, con ấn, plaque miễn trừ, wash, lật 2D mặt trước ↔ mặt sau, ấn đóng: lấy từ ds06–13 (`main.js`/`story.js`).

**Dựng MỚI cho ds15 (`video/props15.js`; vẽ bằng kit, không chữ trong hình trừ chuỗi ở "Chữ được phép trên hình"):**
1. **`gocDa15(k,cx,by,s)`** — gốc đa lớn (thân + tán scalloped, teal), chỗ bốn người giữ sổ ngồi (B1). **`quat15(k,x,y,s)`** — quạt nan cầm tay (đen + giấy).
2. **`vayNguoi15(k,cx,by,s,nHalf)`** — vòng người vây chặt quanh một điểm (danNonLa, chồng lấn, hướng vào tâm) dùng cho "bị vây kín" (B1) và biến thể hàng dài (B5).
3. **`xomRow15(k,x0,x1,by,opts)`** — năm mái nhà năm xóm trên một hàng, mỗi nhà một `thinBook`; `opts.heights` điều chỉnh độ phồng sổ (xóm Chợ phồng ở B4). Năm nhãn xóm qua biến `xom_*`.
4. **`soPhong15(k,cx,cy,s)`** — cuốn sổ **phồng dày** (thickBook cỡ lớn) + giọt mồ hôi `giot15` trên người giữ sổ.
5. **`nhaGapMuoi15(k,x0,y0,x1,y1)`** — so sánh "đông gấp mười": một cụm nhà nhỏ nét đứt (xóm thường) cạnh một khối **mười** cụm nhà (tượng hình, không viết số).
6. **`coHo15(k,x,y,s)`** — **cờ hiệu xóm Chợ**: tam giác nhỏ nét đen, nền giấy, cắm trên nóc nhà; đánh dấu "hộ thuộc xóm Chợ" ở B6 (và B10 trên khoá), **không tô vàng/đỏ**.
7. **`banTinh15(k,cx,by,s)`** — bàn tính khung gỗ + hạt (ông Lành gảy). **`theTen15(k,cx,cy,w,h)`** — thẻ tre ghi tên chủ hộ (chữ qua biến `n_name`).
8. **`coiXay15(k,cx,cy,s,{speed})`** — **cối xay `hash`**: phễu trên, miệng ra dưới, chữ mono `hash` trên thân (thuật ngữ), 3 nét tốc độ khi `speed:true` (B12).
9. **`oShard15(k,x0,y0,x1,y1,{state,n,label})`** — ô shard (bọc `ledgerBox`): `state` = `normal` | `hot` (**đỏ son đặc**, nét trắng khắc, vài nét "nóng" bốc lên) | `empty` (ô trống nhẹ) | `dashed` (ô ma, B12 ô thứ sáu); `label` = số 1..5 hoặc biểu tượng xóm.
10. **`cotTai15(k,x0,yBase,w,h,{icon})`** — cột tải (B8): thân chàm, đỉnh có vạch; năm cột cao thấp khác nhau, một cột vượt khung.
11. **`dsGiaTri15(k,x0,y0,x1,y1)`** — sơ đồ **danh sách giá trị** (B9 trên): năm nhãn xóm (tượng hình mái nhà nhỏ) mỗi nhãn một mũi tên thẳng vào một sổ; **`dai15(k,x0,y0,x1,y1,cuts)`** — **dải khoá A–Z** cắt thành các khúc liền nhau (A–E, F–K…), một khúc **dày đặc** (nhiều vạch), các khúc khác thưa.
12. **`vachNong15(k,x0,y0,x1,y1)`** — **hàng trăm vạch** (chồng vạch xếp lớp, không đếm) bay từ một thẻ khoá qua `coiXay15` (B11). **`warn15(k,cx,cy,s)`** — biểu tượng ⚠ **vẽ hình** (tam giác nét đen đôi + dấu chấm than), nền giấy.
13. **`keys12_15(k,...)`** — 12 chấm khoá (không số), mỗi chấm một mũi tên tới ô (cho B12); hai bộ mũi tên `mod5` và `mod6` (xem "Sơ đồ B12" để vẽ đúng).
14. **`chuTaoHoi15`** — dùng `CAST.chuTao` đứng cửa kho + 3 `qMark` trên đầu đám đông (B14). Tờ tranh mới: **Tờ H** (hook), **Tờ S** (năm xóm), **Tờ V** (Thượng/Bến), **Tờ C** (xóm Chợ), **Tờ Q** (cả làng chờ), **Tờ R6** (ông Lành đổi cách chia), **Tờ B** (mặt sau), **Tờ K** (câu kết), **Tờ T** (teaser).
15. **Không** cần: `drawCourier('cam')`, `stall` mặc định, `granaryHouse`, `flood`, `wavyCable`, `canCap13`.

## Quy ước dựng (giữ như ds01–13)

**Safe zone:** trên 250px, dưới 450px (chữ/khung chính không xuống dưới y=1470), phải 180px (không đặt gì quan trọng ở x>900), trái 60px. Cột chữ an toàn **x 100–900**.

```
y=0    ┌──────────────────────────────┐
       │ (UI nền tảng, bỏ trống)      │
y=250  ├──────────────────────────────┤
       │ PLAQUE TIÊU ĐỀ  y 260–420    │  1 chỗ cố định cho plaque đầu nhịp
y=450  │ TRANH / SƠ ĐỒ   y 450–1320   │
y=1320 │                              │
y=1340 │ PHỤ ĐỀ cartouche y 1340–1460 │  tâm ≤ y 1400, rộng ≤ 800
y=1470 ├──────────────────────────────┤
       │ (UI nền tảng, bỏ trống)      │
y=1920 └──────────────────────────────┘
```

- **Phụ đề cháy:** cartouche kem `#f4eed9`, viền đôi, ấn đỏ nhỏ bên trái, Noto Serif 600 **44px** (≈33 ký tự/dòng, **tối đa 2 dòng**, ≤66 ký tự/mẩu). Chữ **nguyên văn `text`** trong `vo.json`, chỉ cắt ở dấu câu. In bằng reveal mask 0.3s, tắt bằng fade; tắt mẩu cũ ≥0.08s trước khi in mẩu mới. Phụ đề là **lớp phủ riêng, không bị lật cùng tờ tranh**.
- **Plaque đầu nhịp (`X — Y`):** biến lưu cả chuỗi, tách ở dấu ngăn **đầu tiên**; phần đầu Alfa Slab One hoa 64px (≤20 ký tự/dòng ở x 100–900), phần sau Noto Serif 700 44px (≤33 ký tự). Plaque mới **thay** plaque cũ tại cùng chỗ (y 260–420). Ấn nhỏ "đóng" (scale 1.35→1 trong 0.2s) khi plaque đầu tiên của một cảnh hiện.
- **Chữ thuật ngữ (mặt sau):** `hot partition`, `data skew`, `shard key`, `partition key`, `range partitioning`, `hash partitioning`, `hash(key)` bằng Noto Sans Mono (OFL), giải nghĩa Noto Serif 44px. Mọi chữ tối thiểu 44px.
- **Chuyển cảnh nằm trong gap 0.3s** (nhịp 14 → outro dùng gap 0.6s dành cho wash về giấy trắng).
- **Nhịp chuyển động:** nhân vật 8 fps, cám/nước không có; camera 24 fps. Phần lớn khung tĩnh; mỗi chuyển động "đọc" giữ ≥ ~1s (ngoại lệ có ghi chú: B1, B5, B9).
- **Hướng/sắp xếp cố định:** năm xóm trái→phải: **Thượng, Bến, Chợ, Đông, Đoài** (xóm Chợ ở **giữa**, cx≈540). Năm ô shard mặt sau cũng năm cột cố định, cx = 145, 315, 485, 655, 825 (mỗi ô rộng 150, khe 20).
- **Bảng màu (bắt buộc):**
  - Nền chính **giấy trắng**; **vàng không quá ~12% diện tích (mục tiêu <8%)**: chỉ dải đất hẹp (y 1235–1290, `ground9`) + màu do `cast.js` quy định (yếm/thúng bà Hai, áo giữ sổ Ba, viền áo). **Không** tô vàng: nhà, sổ, cối xay, ô shard, cột tải, biển, mặt sau.
  - **Ông Lành** (`robe:'R'`, áo đỏ) là mảng đỏ lớn của mặt trước: ở B1/B6/B13 không đặt vật đỏ khác trong ~150px quanh đầu ông. Bà Hai (B11) chỉ là biểu tượng nhỏ nét chàm trên mặt sau, **không** áo đỏ (mặt sau một điểm đỏ).
  - Mặt sau: nét chàm + đen, **một điểm nhấn đỏ duy nhất tại mỗi thời điểm** (liệt kê theo nhịp). **Ô `hot` luôn là màu đỏ son** (B7, B11 ô nghẹt). Dấu ⚠ ở B11 vẽ **nét đen** để không thêm điểm đỏ.
- **Không lồng chữ vào hình:** mọi chữ là biến (bảng cuối). Mũi tên, ⚠, ✕, vạch, bàn tính, đồng hồ là **hình vẽ**. Con ấn series chỉ có hình (mái nhà hai cột).
- **Chữ/số được phép trên hình** (chỉ các chuỗi này): `5 cuốn sổ — 1 người ngập việc`, `Làng Đình Sinh · 5.000+ người`, `5 xóm → 5 sổ`, năm tên xóm (`Thượng`, `Bến`, `Chợ`, `Đông`, `Đoài`; từ VO nhịp 2–4 và bảng ẩn dụ bible), `Xóm Thượng: dăm người`, `Xóm Bến: vài chục`, `Xóm Chợ: hàng trăm — đông gấp 10`, `4 sổ rảnh · 1 sổ nghẹt`, `Tên chủ hộ`, `quy tắc cố định`, `sổ số 1–5`, `Giá: tra "cả xóm Chợ" = lật cả 5 cuốn`, `HOT PARTITION · mảnh nóng`, `DATA SKEW · phân bố lệch`, `data skew = dữ liệu hoặc lượt hỏi dồn về một chỗ`, `shard key (= partition key, tập 14) = tên xóm → lệch`, `theo danh sách giá trị (xóm → sổ)`, `range partitioning = theo khoảng (A–E, F–K…)`, `+ hỏi theo khoảng nhanh`, `− cả hai dễ lệch`, `HASH PARTITIONING`, `hash(key) → shard`, `+ tải đều hơn`, `− hỏi theo nhóm/khoảng phải hỏi mọi shard`, `⚠ 1 khoá quá nóng → vẫn 1 shard`, `KHÁC VỚI LÀNG`, `hash(key) mod N → thêm shard, phần lớn khoá phải chuyển`, `pseudo-code` (**ngoài script, chờ duyệt**, #3), câu kết, `Tập sau: Ai cũng hỏi giá gạo`.
- **Lật sang mặt sau / về mặt trước:** lật phẳng 2D (co `scaleX` 1→0 rồi mở mặt sau phản chiếu, không phối cảnh), đúng STYLE §6/§8.
- **Mô-típ xuyên tập:** hàng người chờ trước một nhà (tập 1, 6, 10); Cam ngập việc / bốn người ngồi chơi (tập 2) — gợi lại ở B1 nhưng bằng năm người giữ sổ; năm sổ xóm (tập 14); người giữ sổ ngập việc.

## Lưới thời gian (theo `vo.json` mới, có nhịp outro; frame = round(giây × 24); cập nhật khi dựng)

| Nhịp | VO bắt đầu | VO kết thúc | Frame bắt đầu | Frame kết thúc |
|---|---|---|---|---|
| B1 | 0.00 | 3.04 | 0 | 73 |
| B2 | 3.34 | 7.50 | 80 | 180 |
| B3 | 7.80 | 10.36 | 187 | 249 |
| B4 | 10.66 | 15.30 | 256 | 367 |
| B5 | 15.60 | 17.44 | 374 | 419 |
| B6 | 17.74 | 26.86 | 426 | 645 |
| B7 | 27.16 | 31.80 | 652 | 763 |
| B8 | 32.10 | 38.18 | 770 | 916 |
| B9 | 38.48 | 49.68 | 924 | 1192 |
| B10 | 49.98 | 58.62 | 1200 | 1407 |
| B11 | 58.92 | 66.20 | 1414 | 1589 |
| B12 | 66.50 | 72.90 | 1596 | 1750 |
| B13 | 73.20 | 76.00 | 1757 | 1824 |
| B14 teaser | 76.30 | 79.58 | 1831 | 1910 |
| *(wash)* | 79.58 | 80.18 | 1910 | 1924 |
| **B15 outro** + đuôi | 80.18 | 82.50 (hình hết **85.00**) | 1924 | 1980 (hình hết **2040**) |

Mõ 26.98s (frame 648); lật về mặt trước 72.84–73.34. Mốc con lấy từ silencedetect + faster-whisper (`video/story.js`). Dựng thực tế đổi nhẹ so với bảng beat: mặt sau B12 vẽ 12 khoá thành chồng chấm theo ô (mod 5 → mod 6, 10 chấm đỏ đổi ô) thay vì 12 mũi tên chéo; B6 chuỗi ba nút xếp dọc; nhãn xóm B3 đặt phía trên nhà.

B1–B6 **mặt trước** (chuyện làng); **lật ở gap B6 → B7** (gap 26.86–27.16; collapse 26.80–26.98, **mõ 26.98 ≈ frame 648**, mở 27.00–27.30); B7–B12 **mặt sau** (Engineering, mực chàm); **lật về ở gap B12 → B13** (gap 73.06–73.36; collapse 73.00–73.18, mở 73.20–73.50); B13 mặt trước (câu kết); trượt phải→trái 76.16–76.41 sang B14 teaser; wash về giấy trắng (79.80–80.28); B15 = giấy trắng + ấn + plaque. **Tổng 2040 frame (85.00s)**. Số thứ tự B1–B14 khớp nhịp 1–14 trong `vo.json`/script; **B15 = nhịp `outro`** (chưa có trong file, xem đầu tài liệu).

## Các tờ tranh mặt trước

Quy ước chung: **dải đất vàng hẹp** y 1235–1290 (chỉ phần khô, ngoài trời); đạo cụ chàm + giấy + teal nhạt; viền đỏ son mảnh tiết chế.

| Tờ | Dùng ở | Bố cục |
|---|---|---|
| **Tờ H** (hook) | B1 | Hai nửa. **Trái (x 60–420):** `gocDa15` (tán đa teal y 470–800, thân y 800–1240); **bốn người giữ sổ ngồi/dựa ở gốc đa** (`giuSoDinh`, `giuSoBa`, `giuSoHai`, `giuSoNam`, s≈0.5, chân y≈1240, `pose:'down'`, cách nhau ≈85px, ngồi trên `chieu15` thấp che chân — xem #5) cầm `quat15`, mỗi người một `thinBook` mỏng đặt cạnh. **Phải (x 520–900):** **ông Lành** (`CAST.ongLanh`, s≈0.85, cx≈710, chân y≈1240, `noLedger:true`) đứng giữa; **`vayNguoi15` ≈ 8–10 người dân** (danNonLa) vây quanh, tay giơ ra; trước ông một `soPhong15` (sổ dày) trên án thư. Dải đất y 1235–1290. Không vòng đỏ (ông Lành áo đỏ là điểm nhấn). Ngăn cách hai nửa: khoảng trống giấy x 420–520 để thấy tương phản. |
| **Tờ S** (năm xóm) | B2 | `xomRow15` cả hàng: 5 mái nhà x 60–900, mái y 560–720, chân y≈900; mỗi nhà một `thinBook` mỏng đặt trên bệ (y 900–980). Nhãn xóm dưới mỗi nhà (so le hai độ cao y 1000/1060 vì rộng 168px mỗi nhà): Thượng, Bến, **Chợ** (giữa), Đông, Đoài. Cartouche `village_head` ở plaque. Chip `map_chip` "5 xóm → 5 sổ" y 1130–1220. Mỗi nhà một người giữ sổ nhỏ (s≈0.3) đứng bên sổ: ông Lành ở nhà Chợ (cx 540). |
| **Tờ V** (Thượng & Bến) | B3 | Tờ S **thu cận** (camera đẩy 100→110% về trái): hai nhà trái. **Thượng** (cx≈230): người giữ sổ **ngủ gật** (đầu gục, `Zz` vẽ hình), 4–5 người dân đứng lác đác. **Bến** (cx≈640): vài chục người xếp **hai hàng** ngắn trước nhà (hình ≈ 12–16 người, không đếm bằng chữ), người giữ sổ bận vừa phải. Nhãn `x_a`, `x_b` dưới mỗi nhà. |
| **Tờ C** (xóm Chợ) | B4 | Camera trượt sang nhà giữa. **Nhà cửa mọc dày** quanh `nhaGapMuoi15`: bên trái nhỏ **một cụm nhà nét đứt** (xóm thường), bên phải **khối mười cụm** đặc (x 380–900, y 560–900). Giữa tranh: nhà Chợ với `soPhong15` **phồng** (w≈320, cao ≈240), ông Lành bên cạnh, mồ hôi `giot15` (3 giọt). Dải đất y 1235–1290. |
| **Tờ Q** (cả làng chờ) | B5 | Hàng ngang năm nhà (như Tờ S, thu nhỏ s≈0.7, y 760–940). **Bốn nhà trống** (người giữ sổ ngáp/ngồi không), **nhà giữa dồn** `queueRow` rất dài (x 70–900) từ mọi hướng, **mũi tên dân đổ về** một nhà. Chip `wait_head` ở plaque. |
| **Tờ R6** (ông Lành đổi cách chia) | B6 | Ba vùng dọc. **Trên (y 450–720):** ông Lành (`robe:'R'`, s≈0.7, cx≈220) đứng cạnh `banTinh15` (cx≈430, y≈650–720); `theTen15` (thẻ tên chủ hộ) ở tay ông. **Giữa (y 740–1010):** chuỗi ba nút `n_name → n_rule → n_book` (ba hộp x 90–330 / 390–630 / 690–900, mũi tên hình) — nút giữa có hình `banTinh15` nhỏ; nút cuối là số **3** (ví dụ minh hoạ) trong vòng. **Dưới (y 1030–1290):** năm sổ `thinBook` xếp ngang đánh số 1–5, **hộ của xóm Chợ** (năm–bảy nhà nhỏ có `coHo15`) toả đều vào cả năm sổ (mũi tên nét mảnh), mỗi sổ vài nhà cắm cờ. Khi tới "Cái giá": một **bàn tay/mũi tên hỏi** "cả xóm Chợ" (cờ) toả ra cả năm sổ, sổ lật trang lần lượt. Chip `cost_chip` y 1230–1300 (trên phụ đề). |
| **Tờ B** (mặt sau) | B7–B12 | Xem mục "Mặt sau". |
| **Tờ K** (câu kết) | B13 | Năm người giữ sổ (ông Lành `robe:'R'` + `giuSo*`) đứng thẳng hàng ngang (s≈0.42, chân y≈1050, mỗi người một `anThu` nhỏ + `thinBook`), **hàng người trước mỗi bàn dài ngang nhau (≈3 người)**; cân bằng, không ai nghẹt. **Con dấu đỏ** (ấn series, ≤70px) góc trái-trên (180, 330) đóng ≈74.5. Cartouche đỏ son y 1120–1330, x 100–900 (2 dòng). Dải đất y 1235–1290. |
| **Tờ T** (teaser) | B14 | Kho lương `khoLuong13` (thân giấy, mái teal) x 70–420 (chân y≈1000), **chú Tào** (`CAST.chuTao`, s≈0.8, cx≈250, chân y≈1240) đứng ở cửa, gãi đầu, mồ hôi; **đám đông** `queueRow(k,430,1245,.5,8,56,-1)` quay về kho, trên đầu **3 `qMark`** + một bao gạo icon (hình, không chữ). Plaque `next_ep`. Dải đất y 1235–1290. |

## Beats

Cột "Thời gian" = mốc VO. "Biến" là khoá trong bảng biến cuối file. Mọi mốc ≈ trong nhịp là ước theo số âm tiết.

### Mặt trước — chuyện làng

| Beat | Thời gian | Visual | Chuyển động / camera | Text overlay (biến) | Vị trí | Âm thanh |
|---|---|---|---|---|---|---|
| **B1 hook** | 0.00–3.04 | **Tờ H.** Tắt tiếng vẫn hiểu: **ông Lành bị vây kín giữa đám đông; bốn người giữ sổ ngồi quạt dưới gốc đa.** Frame 0 đã có đủ hai nửa (thumbnail đọc được). | Khung 0 có nét đen; khối màu vào 0.0–0.5s. Camera đẩy chậm 100→104% về phía ông Lành. ≈0.15 plaque rơi; ≈0.6–1.6 (lúc "Một người ngập việc") đám đông dồn vào ông Lành (n tăng, 8 fps) + giọt mồ hôi; ≈1.7–2.5 (lúc "Bốn người ngồi chơi") bốn cây quạt phe phẩy (2 pha 8 fps). Ba chuyển động ngắn trong 3.04s: ngoại lệ hook. | Plaque `hook_text` ("5 CUỐN SỔ" Alfa 64 + "1 người ngập việc" 44); phụ đề `sub_b1a` 0.00–1.85, `sub_b1b` 1.93–3.12. **Điểm đỏ: áo đỏ ông Lành (màu nhân vật).** | Plaque y 260–420; ông Lành cx≈710, chân y≈1240; gốc đa x 60–420; phụ đề y 1340–1460 | Mở im lặng 0.0–0.1 rồi một nốt đàn tranh; tiếng đám đông ồn; quạt: foley nhẹ (giấy/tre); không mõ. |
| **B2** | 3.34–7.50 | **Tờ S.** Làng Đình Sinh: **năm mái nhà năm xóm**, mỗi xóm một cuốn sổ mỏng và một người giữ sổ; chip "5 xóm → 5 sổ". | Cắt từ B1 trong gap 3.04–3.34. ≈3.45 cartouche `village_head`; ≈4.5–5.3 (lúc "hơn năm nghìn người") thêm vài dân đi lại; ≈5.5–7.3 (lúc "Sổ chia theo xóm") năm nhà in lần lượt từ trái sang phải (≈5.6, 5.9, 6.2, 6.5, 6.8, 0.3s mỗi nhà) + sổ in theo; chip `map_chip` in ≈7.0 (mũi tên vẽ hình). Giữ tableau ≥0.4s tới 7.50. | Cartouche `village_head` ("LÀNG ĐÌNH SINH" Alfa 64 + "5.000+ người" 44); nhãn `xom_a`…`xom_e`; chip `map_chip`; phụ đề `sub_b2a` 3.34–5.30, `sub_b2b` 5.40–7.58 | Cartouche y 260–420; nhà y 560–900; nhãn y 1000–1100; chip y 1130–1220 | Gió luỹ tre; đàn tranh ostinato nhẹ; mỗi sổ in: woodblock nhẹ. |
| **B3** | 7.80–10.36 | **Tờ V.** Hai xóm nhỏ: **xóm Thượng** người giữ sổ **ngủ gật**, vài người; **xóm Bến** vài chục người xếp hàng. | Cắt trong gap 7.50–7.80 (camera đẩy 100→110%). ≈7.9 `x_a` in ở dưới nhà Thượng; ≈8.1–9.0 (lúc "dăm người") người dân lác đác ở Thượng, giữ sổ gật đầu (2 pha); ≈9.1 `x_b` in; ≈9.2–10.2 (lúc "vài chục") hai hàng ở Bến dài thêm (n 6 → ≈14, 8 fps). Nhịp 2.56s: tối đa 3 chuyển động. | Nhãn `x_a`, `x_b` (serif 700 44, mỗi nhãn 1–2 dòng); phụ đề `sub_b3` 7.80–10.44 | Thượng cx≈230, Bến cx≈640; nhãn y 1000–1100 | Gió; tiếng ngáy rất nhẹ; tiếng người thưa. |
| **B4** | 10.66–15.30 | **Tờ C.** Xóm Chợ: **nhà cửa mọc dày quanh chợ**; **sổ phồng**; **người giữ sổ đổ mồ hôi**; cạnh đó **so sánh một cụm nhà nhỏ với mười cụm** ("đông gấp 10"). | Camera trượt từ xóm Bến sang xóm Chợ trong gap 10.36–10.66 (trượt 0.25s). ≈10.75 plaque `cho_head`; ≈11.0–12.2 (lúc "hàng trăm") nhà mọc dày quanh chợ (nhà in lần lượt, 8 fps, đều tay); ≈12.4–13.6 (lúc "Ai buôn bán cũng dọn về gần chợ") thêm người chuyển nhà (2–3 dân đi vào), sổ phồng dần (3 pha); ≈13.9–15.2 (lúc "xóm ấy đông gấp mười các xóm khác") `nhaGapMuoi15` in: **cụm nét đứt trước, khối mười cụm sau**; mồ hôi `giot15` rơi. **Dày** (4.64s): xem #7. | Plaque `cho_head` ("XÓM CHỢ: HÀNG TRĂM" Alfa 64 — 18 ký tự, vừa — + "đông gấp 10" 44); phụ đề `sub_b4a` 10.66–13.44, `sub_b4b` 13.52–15.38 | Plaque y 260–420; so sánh nhà y 480–780; sổ phồng cx≈540, cy≈900; ông Lành cx≈250 | Tiếng chợ ồn tăng; đàn tranh dồn nhịp; mồ hôi: tick. |
| **B5** | 15.60–17.44 | **Tờ Q.** Năm nhà: **bốn nhà trống**, **nhà xóm Chợ dồn một hàng dài từ mọi hướng**. Gợi lại hàng người tập 1. | Cắt trong gap 15.30–15.60. ≈15.7 plaque `wait_head`; ≈15.9–16.7 (lúc "Cả làng lại chờ") bốn nhà trống in (người giữ sổ ngáp); ≈16.7–17.3 (lúc "chờ đúng một người") hàng người dồn vào nhà giữa, mũi tên dân đổ về (3 pha). Nhịp 1.84s rất ngắn: một chuyển động chính + hai nhỏ (ngoại lệ). | Plaque `wait_head` ("4 SỔ RẢNH" Alfa 64 + "1 sổ nghẹt" 44); phụ đề `sub_b5` 15.60–17.52 | Plaque y 260–420; nhà y 760–940; hàng người y 1000–1240 | Đám đông dồn; đàn tranh nốt hẫng. |
| **B6** | 17.74–26.86 | **Tờ R6.** Bốn đoạn: **6a** ông Lành đổi cách chia; **6b** tên chủ hộ → bàn tính (quy tắc cố định) → ra một số 1–5; **6c** số nào vào sổ ấy, **hộ xóm Chợ toả đều ra năm cuốn**; **6d** cái giá: tra "cả xóm Chợ" phải lật đủ năm cuốn. | Wash trong gap 17.44–17.74. **6a (17.74–18.95):** ≈17.8 plaque `rule_head`; ông Lành gật, gảy bàn tính (3 pha). **6b (19.03–21.65):** ≈19.1 thẻ `theTen15` in; ≈19.8–20.5 (lúc "tính theo một quy tắc cố định") hạt bàn tính chạy (4 pha), nút `n_rule` sáng; ≈21.0–21.6 (lúc "ra một số, từ một đến năm" ) số 3 in trong vòng nút `n_book`. **6c (21.73–24.15):** ≈21.9 (lúc "Số nào vào sổ ấy") năm sổ 1–5 in; ≈22.4–23.8 hộ xóm Chợ (nhà `coHo15`) toả ra năm sổ, mỗi sổ nhận vài nhà (đều tay, 8 fps). **6d (24.23–26.94):** ≈24.3 chip `cost_chip` in; ≈24.8–26.4 (lúc "phải lật đủ năm cuốn") mũi tên "cả xóm Chợ" toả cả năm sổ, năm sổ lật trang lần lượt (5 pha, ≈0.35s mỗi trang). Làm mờ hình xuyên qua khi lật (từ 26.80). **Dày** (9.12s, bốn đoạn): xem #7. | Plaque `rule_head` ("ÔNG LÀNH ĐỔI CÁCH CHIA" — Alfa 64 vượt 20 ký tự → ngắt 2 dòng "ÔNG LÀNH" / "ĐỔI CÁCH CHIA", 1 dòng sau 44); nút `n_name`, `n_rule`, `n_book`; chip `cost_chip`; phụ đề `sub_b6a` 17.74–18.95, `sub_b6b` 19.03–21.65, `sub_b6c` 21.73–24.15, `sub_b6d` 24.23–26.94. **Điểm đỏ: áo ông Lành (màu nhân vật); không thêm đỏ.** | Plaque y 255–420; ông Lành x 100–340, y 450–720; chuỗi nút y 740–1010; năm sổ y 1030–1190; chip y 1230–1300 | Bàn tính: hạt gỗ lách cách; giấy lật; đàn tranh dịu rồi chậm; không mõ ở đây (mõ nằm ở gap tiếp). |

### Mặt sau (Engineering)

B7–B12 là **một tờ mặt sau (Tờ B)**, sơ đồ đổi dần theo khái niệm. Giấy dó trơn, ấm, sợi dài, không điệp; **tableau B6 (chỉ hình: ông Lành, bàn tính, năm sổ)** mờ xuyên qua (~8% multiply, phản chiếu) ở đầu B7 rồi mờ hẳn trước B8 (sau 32.26s) — **chữ chip/plaque mặt trước không xuyên qua**. Nét đen + chàm, **một điểm nhấn đỏ duy nhất tại mỗi thời điểm**. Hình làng (nhà, sổ, bao gạo) thu nhỏ thành biểu tượng cạnh nhãn kỹ thuật, nét chàm, không vàng.

Bố cục chung Tờ B:

```
y 255-420   [ plaque: HOT PARTITION / DATA SKEW / HASH PARTITIONING / KHÁC VỚI LÀNG ... ]
y 450-1290  sơ đồ (≤ 6 khối mỗi khung), chip / chú thích ≥ 44px
y 1340-1460 Phụ đề
```

**B7 — năm ô, một ô nóng (x 70–900):**

```
 [Thượng] [Bến]   [Chợ]    [Đông]  [Đoài]        ô = oShard15
 ┌─────┐ ┌─────┐ ┌█████┐ ┌─────┐ ┌─────┐
 │  ▁  │ │  ▂  │ │█████│ │  ▁  │ │  ▁  │   ô Chợ: state 'hot' = ĐỎ SON đặc
 └─────┘ └─────┘ └█████┘ └─────┘ └─────┘   mũi tên dồn vào ô đỏ (≥ 4 mũi tên), các ô khác 1 mũi tên
                   ▲▲▲▲   + biểu tượng sổ phồng xóm Chợ cạnh ô (nhỏ)
```

**B8 — năm cột tải + khoá = tên xóm (x 70–900):**

```
 │      ┃                        cột: cotTai15, icon nhà xóm ở chân cột
 │      ┃  (vượt khung)        ┌─ chip data skew
 │ ┃    ┃    ┃    ┃    ┃       │   data skew = dữ liệu hoặc lượt hỏi dồn về một chỗ
 └─┴────┴────┴────┴────┴──    └─ chip shard key (= partition key, tập 14) = tên xóm → lệch
  Thượng Bến  Chợ  Đông Đoài   (nhãn xóm cuối cột; cột Chợ vượt hẳn, các cột khác thấp/vừa)
```

**B9 — hai cách chia (x 70–900), dùng thang đỏ cho khúc đông nhất:**

```
 [ theo danh sách giá trị (xóm → sổ) ]                  y 270-340  thanh tiêu đề trên
   Thượng ──▶ [sổ]   Bến ──▶ [sổ]   Chợ ──▶ [sổ]   Đông ──▶ [sổ]   Đoài ──▶ [sổ]   y 350-700
   (mỗi nhãn xóm một mũi tên thẳng vào MỘT sổ)

 [ range partitioning = theo khoảng (A–E, F–K…) ]       y 730-850  thanh tiêu đề dưới (2 dòng)
   A───E │ F───K │ L───P │ Q───T │ U───Z                y 860-1130  dải khoá liền nhau cắt khúc
   thưa    ĐẶC     thưa    thưa    thưa                 (một khúc dày đặc vạch = "dễ lệch")
 + hỏi theo khoảng nhanh                                y 1160-1220  chip +
 − cả hai dễ lệch                                       y 1230-1290  chip −
```

**B10 — cối xay `hash` (x 100–880):**

```
 [thẻ khoá]─┐                                           y 470-620  vài thẻ khoá (tên chủ hộ, cờ xóm Chợ)
 [thẻ khoá]─┼──▶ ( cối xay: hash ) ──▶ rơi đều vào 5 ô   y 650-880
 [thẻ khoá]─┘          hash(key) → shard   pseudo-code
   [1]   [2]   [3]   [4]   [5]       ô 1..5 xấp xỉ bằng nhau (khác với B7)
 + tải đều hơn                                          chip +
 ── câu hỏi "cả xóm Chợ" (thẻ có cờ) ──▶ ToẢ ĐỎ vào cả 5 ô   (mũi tên đỏ x5)  ← điểm đỏ
 − hỏi theo nhóm/khoảng phải hỏi mọi shard              chip −
```

**B11 — một khoá nóng (x 100–880):**

```
 [hộ bà Hai: thẻ khoá + icon bà Hai nhỏ (nét chàm)]
      ||||||||||||| (hàng trăm vạch xếp lớp)  ── vachNong15 ──┐
                                                              ▼
                                                    ( cối xay: hash )
                                                              │ cùng một khoá luôn ra cùng một số
   [1]    [2]    [3]    [4 ÷ ĐỎ ĐẶC, tràn]    [5]            ← chỉ ô 4 nhận hết vạch, các ô khác TRỐNG nhẹ ('empty')
              ⚠ 1 khoá quá nóng → vẫn 1 shard                 (⚠ vẽ hình nét đen)
```

**B12 — `hash(key) mod N` (x 80–900), dùng 12 khoá, mũi tên tính ĐÚNG:**

```
 Phần 1 (66.66–69.6):  [bàn tính nhỏ, ông Lành] ≠ → ( cối xay 'hash', 3 nét tốc độ ) + 👁 nháy → "trong nháy mắt"
 Phần 2 (69.7–73.06):
   12 khoá  ──mod 5──▶ 5 ô  ──thêm ô thứ sáu (nét đứt)──▶ cùng 12 khoá ──mod 6──▶ 6 ô
   khoá n (n = 0,1,5,6,7,8,9,10,11,12,13,14):  trước ô = n mod 5, sau ô = n mod 6
   Chỉ khoá 0 và 1 giữ nguyên ô; 10 khoá còn lại đổi ô (mũi tên đổi hướng, ĐỎ) ← điểm đỏ
   chip: hash(key) mod N → thêm shard, phần lớn khoá phải chuyển      + nhãn pseudo-code
```

```mermaid
flowchart TB
  subgraph B7["B7 hot partition"]
    C7["5 ô shard; ô giữa ĐỎ (mũi tên dồn vào)"]
  end
  subgraph B8["B8 data skew"]
    S8["5 cột tải lệch; cột Chợ vượt"]
    K8["shard key (= partition key, tập 14) = tên xóm"] -.-> S8
  end
  subgraph B9["B9 hai cách chia"]
    L9["danh sách giá trị: xóm → sổ"]
    R9["range: dải A–Z cắt khúc"]
    L9 -.-> X9["cả hai dễ lệch"]
    R9 -.-> X9
  end
  subgraph B10["B10 hash"]
    K10["khoá"] --> H10(("hash")) --> E10["5 ô đều"]
    Q10["hỏi cả xóm"] ==>|"đỏ: hỏi mọi shard"| E10
  end
  subgraph B11["B11 khoá nóng"]
    V11["hàng trăm vạch cùng 1 khoá"] --> H11(("hash")) --> O11["ô 4 ĐỎ (cả 5 ô, chỉ 1 nhận)"]
  end
  subgraph B12["B12 mod N"]
    M5["12 khoá mod 5"] -->|"thêm ô 6"| M6["12 khoá mod 6: 10 khoá đổi ô (ĐỎ)"]
  end
```

Quy tắc vẽ: mọi "dòng ghi" là vạch, không số. Không vẽ consistent hashing, hậu tố khoá, tên sản phẩm, CP/AP, replica, quorum. Không dùng đơn vị thời gian. Ô `hot` chỉ đỏ ở B7 và B11.

| Beat | Thời gian | Visual | Chuyển động / camera | Text overlay (biến) | Vị trí | Âm thanh |
|---|---|---|---|---|---|---|
| **B7** (hot partition) | 27.16–31.96 | Tableau B6 **lật** sang mặt sau, mờ xuyên qua. Trên giấy dó: **năm ô shard** (nhãn xóm), **ô giữa (Chợ) đỏ son đặc**, mũi tên dồn vào ô đỏ, vài nét "nóng"; biểu tượng sổ phồng xóm Chợ cạnh ô. | **Mõ ở 26.98 (≈ frame 648)** (gap 26.86–27.16). Lật 2D: collapse 26.80–26.98, mở mặt sau 27.00–27.30. Plaque `hot_head` rơi ≈27.45, ấn đóng ≈27.75. ≈27.6–29.4 (lúc "Trong phần mềm, một shard bị dồn việc hơn hẳn") năm ô in lần lượt (≈27.8, 28.0, 28.2, 28.4, 28.6), mũi tên dồn vào ô giữa (4 mũi tên in lần lượt ≈28.9–29.4); ≈29.6–31.9 (lúc "các shard khác gọi là hot partition — mảnh nóng") ô giữa **đổi sang đỏ đặc** ≈29.9 (2 pha), vài nét nóng bốc lên (3 pha 8 fps). Giữ ≥0.2s tới 31.96. | Plaque `hot_head` ("HOT PARTITION" Alfa 64 + "mảnh nóng" 44); nhãn `xom_a`…`xom_e` dưới ô; phụ đề `sub_b7a` 27.16–29.55, `sub_b7b` 29.63–32.04. **Điểm đỏ: ô nóng (từ ≈29.9).** | Plaque y 255–420; ô y 520–860, cx = 145/315/485/655/825; sổ phồng icon y 880–1000 (cạnh ô giữa); nhãn y 870–930 | **Mõ (gỗ khô, 1 tiếng)**; giấy lật; ấn đóng; đàn tranh ngừng 0.3s rồi nốt nghiêm hơn ("giải thích thẳng"); ô đỏ: "cộp" trầm. |
| **B8** (data skew) | 32.26–38.34 | Wash đổi sơ đồ trong gap 31.96–32.26. **Năm cột tải** (nhãn xóm ở chân), độ cao khác nhau, **cột Chợ vượt hẳn** (ra ngoài khung dọc). Hai chip giải nghĩa. | ≈32.4 plaque `skew_head`; ≈32.6–34.4 (lúc "Gốc rễ là phân bố lệch — data skew") năm cột mọc lần lượt (≈32.7, 32.95, 33.2, 33.45, 33.7), cột Chợ **vọt cao** ≈34.0 (2 pha); chip `skew_note` in ≈34.2; ≈34.6–36.1 (lúc "vì shard key chia không đều") chip `key_note` in ≈34.8, mũi tên chấm từ nhãn xóm → cột; ≈36.3–38.3 (lúc "xóm thì đông người, đông việc; xóm thì vắng") cột Chợ nhấp (2 pha), hai cột thấp nhất **nhấp mờ** (vắng). Giữ ≥0.1s tới 38.34. | Plaque `skew_head` ("DATA SKEW" Alfa 64 + "phân bố lệch" 44); chip `skew_note` (2 dòng), `key_note` (3 dòng: "shard key" mono / "(= partition key, tập 14)" / "= tên xóm → lệch"); phụ đề `sub_b8a` 32.26–34.45, `sub_b8b` 34.53–36.15, `sub_b8c` 36.23–38.42. **Điểm đỏ: không dùng ô đỏ nóng ở cảnh này; đỏ = đỉnh cột Chợ (vạch đỏ nhỏ) từ ≈34.0**. | Plaque y 255–420; cột y 480–880, cx như B7; nhãn xóm y 890–950; chip `skew_note` y 980–1080; chip `key_note` y 1100–1260 | Tick nhẹ khi cột mọc; cột vọt: "cộp" trầm; đàn tranh nốt chọn. |
| **B9** (danh sách giá trị vs range) | 38.64–49.84 | Wash đổi sơ đồ trong gap 38.34–38.64. **Hai panel xếp dọc.** Trên: **năm nhãn xóm, mỗi nhãn một mũi tên thẳng vào một sổ** (danh sách giá trị). Dưới: **dải khoá A–Z cắt khúc liền nhau**, một khúc dày đặc vạch. Cuối nhịp: chip `+` và `−` ở dưới. | Không plaque (hai thanh tiêu đề thay). ≈38.7 thanh `list_label` in; ≈39.0–42.1 (lúc "Chia theo xóm là chia theo một danh sách giá trị: xóm nào sổ nấy") năm nhãn xóm + năm mũi tên in lần lượt (≈39.2, 39.8, 40.4, 41.0, 41.6); ≈42.3 thanh `range_label` in; ≈42.5–45.0 (lúc "chia theo khoảng khoá liền nhau") dải A–Z vẽ ra rồi **cắt khúc** (4 nhát, ≈43.0–44.6); ≈45.1–46.8 (lúc "như tên vần A đến E một sổ") khúc A–E sáng; ≈46.9–48.3 (lúc "hỏi theo khoảng thì nhanh") chip `plus_range` in ≈47.0; ≈48.5–49.8 (lúc "Cả hai đều dễ lệch") chip `minus_both` in ≈48.6, **khúc dày** nhấp, mũi tên nặng ở một sổ (list) nhấp. **Dày** (11.2s, hai panel, hai chip): xem #7. | Thanh `list_label` ("theo danh sách giá trị (xóm → sổ)"); thanh `range_label` (`range partitioning` mono + "= theo khoảng (A–E, F–K…)", 2 dòng); chip `plus_range`, `minus_both`; phụ đề `sub_b9a` 38.64–42.10, `sub_b9b` 42.20–45.00, `sub_b9c` 45.08–48.40, `sub_b9d` 48.48–50.00. **Điểm đỏ: vạch đỏ nhỏ ở khúc dày đặc của dải range (từ ≈48.6) — một điểm đỏ.** | Thanh trên y 270–340; panel trên y 350–700; thanh dưới y 730–850; dải y 860–1130; chip + y 1160–1220; chip − y 1230–1290 | Tick từng mũi tên; nhát cắt: gỗ chặn (woodblock); đàn tranh nốt chờ; chip −: "cộp" trầm. |
| **B10** (hash partitioning) | 50.14–58.78 | Wash trong gap 49.84–50.14. **Cối xay `hash`**: ba–bốn thẻ khoá đi qua, **rơi đều vào năm ô 1..5** (số vạch xấp xỉ bằng nhau). Dưới: câu hỏi "cả xóm Chợ" (thẻ có cờ) **toả đỏ** vào cả năm ô. Chip `+`, `−`; nhãn nhỏ `pseudo-code`. | ≈50.3 plaque `hash_head`; ≈50.6–52.0 (lúc "tính một con số từ khoá") thẻ khoá vào phễu cối xay, hạt rơi ra miệng (4 pha); ≈52.1–53.3 (lúc "rồi chia theo số đó") năm ô 1..5 in, hạt rơi vào từng ô (đều); `hash(key) → shard` + nhãn `pseudo-code` in ≈52.5; ≈53.6–55.4 (lúc "Tải rải đều hơn") chip `plus_hash` in ≈53.8, năm ô sáng nhẹ cùng lúc; ≈55.8–58.7 (lúc "Nhưng hộ cùng xóm nằm rải rác — hỏi cả xóm phải hỏi mọi shard") thẻ `coHo15` rải rác trong năm ô (≈56.0–56.8), **mũi tên đỏ** từ câu hỏi toả vào cả năm ô (≈57.0–57.8, 5 mũi tên), chip `minus_hash` in ≈57.6. Giữ ≥0.1s tới 58.78. **Dày** (8.64s): xem #7. | Plaque `hash_head` ("HASH PARTITIONING" Alfa 64 — 17 ký tự, vừa — + `hash(key) → shard` mono 44); nhãn `pseudo_tag`; chip `plus_hash`, `minus_hash` (2 dòng); phụ đề `sub_b10a` 50.14–53.30, `sub_b10b` 53.38–55.52, `sub_b10c` 55.60–58.86. **Điểm đỏ: mũi tên hỏi toả vào cả năm ô (từ ≈57.0).** | Plaque y 255–420; thẻ khoá y 470–640; cối xay cx≈540, y 650–860; ô 1..5 y 880–1010; chip + y 1040–1100; mũi tên đỏ/ câu hỏi y 1110–1220; chip − y 1230–1290 | Hạt rơi: tick đều; cối xay: lách cách nhẹ; mũi tên đỏ: "cộp" trầm; đàn tranh giải nốt. |
| **B11** (⚠ khoá quá nóng) | 59.08–66.36 | Wash nhẹ trong gap 58.78–59.08. **Cối xay**, bên trên **một thẻ khoá hộ bà Hai** (kèm biểu tượng bà Hai nhỏ, nét chàm) với **hàng trăm vạch xếp lớp** chui qua `hash`; dưới là năm ô, **chỉ ô 4 nhận hết** (đỏ đặc, tràn), bốn ô còn lại gần như trống. ⚠ chip. | ≈59.2 plaque `hot_key_head`; ≈59.4–61.1 (lúc "Và hash không cứu được một khoá quá nóng") cối xay + năm ô in, thẻ khoá hộ bà Hai in; ≈61.3–62.9 (lúc "cùng một khoá luôn ra cùng một số") **mũi tên từ cối xay thẳng một đường tới ô 4** (vẽ ≈61.6, chỉ một đường); ≈63.1–65.0 (lúc "Hộ bà Hai buôn gạo, ngày ghi cả trăm dòng") `vachNong15` bay xuống qua cối xay (4 pha, đều tay, không đếm); ≈65.1–66.3 (lúc "vẫn dồn vào đúng một cuốn") ô 4 **đỏ đặc, tràn** ≈65.3; `warn15` + chip `hot_chip` in ≈65.2. Giữ ≥0.1s tới 66.36. | Plaque `hot_key_head` ("MỘT KHOÁ QUÁ NÓNG" — 17 ký tự — Alfa 64 + "hộ bà Hai" 44; **chữ plaque suy từ VO nhịp 11, ngoài cột on-screen**, xem #3); chip `hot_chip`; phụ đề `sub_b11a` 59.08–61.10, `sub_b11b` 61.18–62.90, `sub_b11c` 62.98–65.00, `sub_b11d` 65.08–66.44. **Điểm đỏ: ô 4 (từ ≈65.3); ⚠ vẽ nét đen.** | Plaque y 255–420; thẻ khoá y 470–600; vạch y 620–760; cối xay y 780–940; ô y 980–1130; chip ⚠ y 1170–1290 | Hạt/vạch rơi nhanh dần; ô đầy: tick đôi; cuối: "cộp" trầm + đàn tranh nốt hẫng. |
| **B12** (khác với làng) | 66.66–73.06 | Wash trong gap 66.36–66.66. **Phần 1:** bàn tính nhỏ (làng) cạnh **cối xay `hash`** có nét tốc độ; **mắt nháy** (`eyeIcon`, 2 pha) = "trong nháy mắt". **Phần 2:** 12 khoá → 5 ô (`mod 5`), rồi **thêm ô thứ sáu (nét đứt)**, 12 khoá → 6 ô (`mod 6`), **10 mũi tên đổi hướng (đỏ)**; chip `mod_note`, nhãn `pseudo-code`. | ≈66.8 plaque `differs_head`; ≈67.0–68.6 (lúc "Khác với làng ở chỗ: máy tính hash") bàn tính chậm vs cối xay `speed:true` nhanh; ≈68.7–69.6 (lúc "trong nháy mắt") mắt nháy (2 pha); ≈69.8–71.0 (lúc "Nhưng nếu chỉ chia lấy dư") 12 khoá + mũi tên `mod 5` in (≈70.0–70.8); ≈71.2–73.0 (lúc "thêm shard là phần lớn khoá đổi chỗ") **ô thứ sáu (nét đứt) hiện ≈71.3**, mũi tên đổi hướng (10 mũi tên **đỏ** xoay ≈71.8–72.6, 3 pha), 2 mũi tên giữ nguyên (chàm); chip `mod_note` in ≈71.5. Giữ ≥0.1s tới 73.06. | Plaque `differs_head` ("KHÁC VỚI LÀNG" Alfa 64, 1 dòng); chip `mod_note` (2 dòng: "hash(key) mod N → thêm shard," / "phần lớn khoá phải chuyển"); nhãn `pseudo_tag`; phụ đề `sub_b12a` 66.66–69.62, `sub_b12b` 69.70–73.14. **Điểm đỏ: các mũi tên đổi hướng (từ ≈71.8).** | Plaque y 255–400; bàn tính/cối xay y 440–600; khoá + 5→6 ô y 640–1120; chip y 1150–1260 | Bàn tính chậm vs cối xay nhanh; mắt nháy: tick; mũi tên xoay: woodblock đôi; đàn tranh nốt chưa giải. |

### Quay lại mặt trước, teaser và đuôi

| Beat | Thời gian | Visual | Chuyển động / camera | Text overlay (biến) | Vị trí | Âm thanh |
|---|---|---|---|---|---|---|
| **B13** (câu kết) | 73.36–76.16 | **Tờ K.** Mặt trước: **năm người giữ sổ cùng bận vừa phải, hàng chờ ngang nhau**; **con dấu đỏ** đóng góc trái-trên. | Lật ngược 2D: collapse 73.00–73.18, mở mặt trước 73.20–73.50. Khoá khung. Cartouche đỏ son in từng dòng: dòng 1 "Chia đều số cuốn sổ chưa đủ." ≈73.45; dòng 2 "Phải chia đều công việc." ≈74.95. Năm hàng người vào vị trí (3 pha ≈73.6–74.4); ấn đóng ≈74.9 (scale 1.35→1) ở góc trái-trên. Giữ cartouche tới 76.14. Nhịp 2.8s: tối đa 3 chuyển động. | `closing_line` cartouche đỏ son 44px (2 dòng), làm **phụ đề thay thế** cho nhịp này | Cartouche y 1120–1330, x 100–900 (**cách phụ đề y 1340 ≥10px**); tranh y 450–1080; ấn x≈180, y≈330 | Đàn tranh giai điệu đầy; ấn đóng thump + giấy dính; sáo kéo dài. |
| **B14 teaser** | 76.46–79.74 | **Tờ T.** **Kho lương, chú Tào đứng cửa; đám đông hỏi, ba dấu hỏi trên đầu**; mặt trời lên cao (`sun10`). | Trượt phải→trái 0.25s trong gap 76.16–76.46. ≈76.55 plaque `next_ep`; ≈76.8 kho + chú Tào in; ≈77.0–78.2 (lúc "cả chợ ngày nào cũng hỏi kho") đám đông tăng (n 3 → 8, 8 fps, đều tay), `qMark` hiện lần lượt (≈77.5, 77.8, 78.1); ≈78.5–79.6 (lúc "Giá gạo hôm nay bao nhiêu?") chú Tào gãi đầu (2 pha), mồ hôi `giot15`, một bao gạo icon nhô ở cửa kho. Khung cuối giữ ≥0.5s tới 79.74. Nhịp 3.28s: tối đa 3 chuyển động. | Plaque `next_ep` ("TẬP SAU" Alfa 64 + "Ai cũng hỏi giá gạo" 44); phụ đề `sub_b14a` 76.46–78.40, `sub_b14b` 78.48–79.90 | Plaque y 260–420; kho x 70–420; chú Tào cx≈250, chân y≈1240; đám đông x 430–900, y 1000–1245; phụ đề y 1340–1460 | Nhạc hẫng: sáo kết ở nốt chưa giải; tiếng đám đông thưa; im dần. |
| **Khoảng lặng / wash** | 79.74–80.34 | Tranh B14 **rút về giấy trắng**. | 79.80–80.28 wash (8 fps): mảng màu rút dần, còn nét đen mờ rồi giấy trắng. Phụ đề `sub_b14b` tắt 79.90. Nhạc nhỏ dần. | — | — | Im lặng gần như hoàn toàn 80.20–80.34. |
| **B15 outro + đuôi** | **80.34 (tạm)–82.66 (tạm)** → hình hết **85.00** (frame 2040) | Giấy trắng, **con ấn đỏ** giữa khung kèm **plaque miễn trừ** (2 dòng: `disclaimer_fiction`, `disclaimer_tts`) hiện **cùng lúc câu outro được đọc**; phụ đề cháy hiện nguyên văn câu outro ở vị trí phụ đề chuẩn. | Ấn đóng giữa khung (scale 1.35→1) 0–0.2s sau start outro; plaque reveal 0.35s từ **đúng start outro**; giữ tĩnh tới hết đuôi (≥3s). Nhạc: một nốt đàn tranh ngân ≈ +0.36s sau start, tắt dần, **im lặng ~0.7s cuối**. Phụ đề `sub_outro` in tại start outro (reveal 0.2s), giữ tới outro hết + 0.1s rồi fade. Đuôi sau khi outro đọc xong: 2.34s (≥0.8s yêu cầu). | `disclaimer_fiction` + `disclaimer_tts` (hai dòng trong một plaque nhỏ, 44px); `sub_outro` (= `outro_line`) | Ấn y≈760 (cao ≈110px); plaque y 950–1130, x 100–900; phụ đề y 1340–1460 (**không chạm plaque**: cách 210px) | Một nốt đàn tranh ngân, VO outro, sau đó im lặng hoàn toàn. |

## Phụ đề: nguyên văn từng mẩu

Nguyên văn lấy từ `text` trong `vo.json` (khớp script từng ký tự), chỉ cắt ở dấu câu hoặc ranh giới câu. Mốc ≈ ước theo số âm tiết; căn mốc từ audio trước khi khoá. **Mọi mẩu ≤ 66 ký tự, ≤ 2 dòng** ở 44px. Phụ đề viết **`data skew`**, không viết cách đọc "data skiu".

| Id | ≈ Bắt đầu–kết thúc (s) | Nội dung |
|---|---|---|
| `sub_b1a` | 0.00–1.85 | Năm cuốn sổ. Một người ngập việc. |
| `sub_b1b` | 1.93–3.12 | Bốn người ngồi chơi. |
| `sub_b2a` | 3.34–5.30 | Làng Đình Sinh, hơn năm nghìn người. |
| `sub_b2b` | 5.40–7.58 | Sổ chia theo xóm, mỗi xóm một người giữ. |
| `sub_b3` | 7.80–10.44 | Xóm Thượng: dăm người. Xóm Bến: vài chục. |
| `sub_b4a` | 10.66–13.44 | Xóm Chợ: hàng trăm. Ai buôn bán cũng dọn về gần chợ — |
| `sub_b4b` | 13.52–15.38 | xóm ấy đông gấp mười các xóm khác. |
| `sub_b5` | 15.60–17.52 | Cả làng lại chờ — chờ đúng một người. |
| `sub_b6a` | 17.74–18.95 | Ông Lành đổi cách chia: |
| `sub_b6b` | 19.03–21.65 | lấy tên chủ hộ, tính theo một quy tắc cố định |
| `sub_b6c` | 21.73–24.15 | ra một số, từ một đến năm. Số nào vào sổ ấy. |
| `sub_b6d` | 24.23–26.94 | Cái giá: muốn tra "cả xóm Chợ" phải lật đủ năm cuốn. |
| `sub_b7a` | 27.16–29.55 | Trong hệ thống, một shard bị dồn việc hơn hẳn |
| `sub_b7b` | 29.63–32.04 | các shard khác gọi là hot partition — mảnh nóng. |
| `sub_b8a` | 32.26–34.45 | Gốc rễ là phân bố lệch — data skew — |
| `sub_b8b` | 34.53–36.15 | vì shard key chia không đều: |
| `sub_b8c` | 36.23–38.42 | xóm thì đông người, đông việc; xóm thì vắng. |
| `sub_b9a` | 38.64–42.10 | Chia theo xóm là chia theo một danh sách giá trị: xóm nào sổ nấy. |
| `sub_b9b` | 42.20–45.00 | Còn range partitioning chia theo khoảng khoá liền nhau, |
| `sub_b9c` | 45.08–48.40 | như tên vần A đến E một sổ: hỏi theo khoảng thì nhanh. |
| `sub_b9d` | 48.48–50.00 | Cả hai đều dễ lệch. |
| `sub_b10a` | 50.14–53.30 | Cách mới là hash partitioning: tính một con số từ khoá, |
| `sub_b10b` | 53.38–55.52 | rồi chia theo số đó. Tải rải đều hơn. |
| `sub_b10c` | 55.60–58.86 | Nhưng hộ cùng xóm nằm rải rác — hỏi cả xóm phải hỏi mọi shard. |
| `sub_b11a` | 59.08–61.10 | Và hash không cứu được một khoá quá nóng: |
| `sub_b11b` | 61.18–62.90 | cùng một khoá luôn ra cùng một số. |
| `sub_b11c` | 62.98–65.00 | Hộ bà Hai buôn gạo, ngày ghi cả trăm dòng — |
| `sub_b11d` | 65.08–66.44 | vẫn dồn vào đúng một cuốn. |
| `sub_b12a` | 66.66–69.62 | Khác với làng ở chỗ: máy tính hash trong nháy mắt. |
| `sub_b12b` | 69.70–73.14 | Nhưng nếu chỉ chia lấy dư, thêm shard là phần lớn khoá đổi chỗ. |
| B13 | 73.36–76.14 | thay bằng cartouche đỏ son `closing_line` (cùng nguyên văn: "Chia đều số cuốn sổ chưa đủ. Phải chia đều công việc.") |
| `sub_b14a` | 76.46–78.40 | Nhưng rồi… cả chợ ngày nào cũng hỏi kho: |
| `sub_b14b` | 78.48–79.90 | "Giá gạo hôm nay bao nhiêu?" |
| `sub_outro` (= `outro_line`) | 80.34–82.76 (tạm) | Follow kênh và ấn thích để không bỏ lỡ video mới! |

Các mẩu tắt ≥0.08s trước khi mẩu sau in. Phụ đề là lớp phủ riêng, không lật cùng tranh. Kiểm ghép: B1 = `b1a`+`b1b`; B2 = `b2a`+`b2b`; B4 = `b4a`+`b4b`; B6 = `b6a`…`b6d`; B7 = `b7a`+`b7b`; B8 = `b8a`…`b8c`; B9 = `b9a`…`b9d`; B10 = `b10a`…`b10c`; B11 = `b11a`…`b11d`; B12 = `b12a`+`b12b`; B14 = `b14a`+`b14b` (giữ dấu "…" và dấu ngoặc kép) — ghép đúng `text` trong `vo.json`. Mẩu ngắn hơn quy tắc max(1.8s, nói + 0.6s): `sub_b1b` (1.19s), `sub_b9d` (~1.5s), `sub_b11d` (1.36s), `sub_b6a` (1.2s) — mẩu ngắn là cuối câu/đoạn, thay ngay; QA xác nhận đọc kịp (#8).

## Bảng biến chữ (tái dùng cho bản EN, tạm dừng)

Thuật ngữ giữ nguyên chính tả gốc trong mọi ngôn ngữ. Chuỗi có " — " / " · " / ": " tách thành tiêu đề + dòng phụ (tách ở dấu ngăn **đầu tiên**) trừ khi ghi khác. Mũi tên, ⚠, ✕, vạch vẽ bằng hình.

| Khoá | Giá trị VI | Ghi chú |
|---|---|---|
| `hook_text` | 5 cuốn sổ — 1 người ngập việc | plaque B1, tách ở " — ": "5 CUỐN SỔ" + "1 người ngập việc"; script on-screen nhịp 1; `ASSUMPTION` |
| `village_head` | Làng Đình Sinh · 5.000+ người | cartouche B2, tách ở " · "; dấu chấm ngăn nghìn (EN: 5,000+); `ASSUMPTION` |
| `map_chip` | 5 xóm → 5 sổ | chip B2 (mono 44; mũi tên vẽ hình); script Visual/on-screen nhịp 2 |
| `xom_a`…`xom_e` | Thượng · Bến · Chợ · Đông · Đoài | nhãn dưới năm nhà (serif 700 44); tên xóm theo bible §2 bản đồ làng; Thượng/Bến/Chợ có trong VO, **Đông/Đoài chỉ trong bible/ds14** (xem #6) |
| `x_a` | Xóm Thượng: dăm người | nhãn B3; `ASSUMPTION` |
| `x_b` | Xóm Bến: vài chục | nhãn B3; `ASSUMPTION` |
| `cho_head` | Xóm Chợ: hàng trăm — đông gấp 10 | plaque B4, tách ở " — ": "XÓM CHỢ: HÀNG TRĂM" + "đông gấp 10"; `ASSUMPTION` |
| `wait_head` | 4 sổ rảnh · 1 sổ nghẹt | plaque B5, tách ở " · ": "4 SỔ RẢNH" + "1 sổ nghẹt"; `ASSUMPTION` |
| `rule_head` | Ông Lành đổi cách chia | plaque B6 (2 dòng Alfa: "ÔNG LÀNH" / "ĐỔI CÁCH CHIA"); **không có trong cột on-screen của script**, rút nguyên văn từ VO nhịp 6 (xem #3) |
| `n_name` | Tên chủ hộ | nút 1 B6 (serif 700 44) |
| `n_rule` | quy tắc cố định | nút 2 B6 |
| `n_book` | sổ số 1–5 | nút 3 B6 (chuỗi gốc: "Tên chủ hộ → quy tắc cố định → sổ số 1–5"; tách ở " → " thành ba nút, mũi tên vẽ hình); `ASSUMPTION` |
| `cost_chip` | Giá: tra "cả xóm Chợ" = lật cả 5 cuốn | chip B6 (2 dòng); script on-screen nhịp 6; `ASSUMPTION` |
| `hot_head` | HOT PARTITION · mảnh nóng | plaque B7, tách ở " · ": "HOT PARTITION" + "mảnh nóng"; `FACT [S2]` |
| `skew_head` | DATA SKEW · phân bố lệch | plaque B8 (tiêu đề suy từ on-screen/VO nhịp 8; xem #3); `FACT [S1][S2]` |
| `skew_note` | data skew = dữ liệu hoặc lượt hỏi dồn về một chỗ | chip B8 (`data skew` mono + giải nghĩa serif; 2 dòng); script on-screen nhịp 8; `FACT [S1][S2]` |
| `key_note` | shard key (= partition key, tập 14) = tên xóm → lệch | chip B8 (3 dòng: "shard key" / "(= partition key, tập 14)" / "= tên xóm → lệch"); script on-screen nhịp 8; `FACT [S1][S2]` |
| `list_label` | theo danh sách giá trị (xóm → sổ) | thanh tiêu đề B9 trên; script on-screen nhịp 9; `FACT [S1]` |
| `range_label` | range partitioning = theo khoảng (A–E, F–K…) | thanh tiêu đề B9 dưới (`range partitioning` mono + "= theo khoảng (A–E, F–K…)"; 2 dòng); script on-screen nhịp 9; `FACT [S1]` |
| `plus_range` | + hỏi theo khoảng nhanh | chip B9; script on-screen nhịp 9; `FACT [S1]` |
| `minus_both` | − cả hai dễ lệch | chip B9; script on-screen nhịp 9; `FACT [S1]` |
| `hash_head` | HASH PARTITIONING · hash(key) → shard | plaque B10, tách ở " · ": "HASH PARTITIONING" + `hash(key) → shard` (mono 44, pseudo-code); script on-screen nhịp 10; `FACT [S1][S3]` |
| `plus_hash` | + tải đều hơn | chip B10; `FACT [S1]` |
| `minus_hash` | − hỏi theo nhóm/khoảng phải hỏi mọi shard | chip B10 (2 dòng); `FACT [S1][S3]` |
| `hot_key_head` | MỘT KHOÁ QUÁ NÓNG · hộ bà Hai | plaque B11, tách ở " · "; **suy từ VO nhịp 11, ngoài cột on-screen** (xem #3); `FACT [S4][S6]` |
| `hot_chip` | ⚠ 1 khoá quá nóng → vẫn 1 shard | chip B11 (⚠ vẽ hình; mũi tên vẽ hình); script on-screen nhịp 11; `FACT [S4][S6]` |
| `differs_head` | KHÁC VỚI LÀNG | plaque B12 (Alfa 64, 1 dòng) |
| `mod_note` | hash(key) mod N → thêm shard, phần lớn khoá phải chuyển | chip B12 (2 dòng: "hash(key) mod N → thêm shard," / "phần lớn khoá phải chuyển"); chuỗi gốc script on-screen nhịp 12 là "Khác với làng: `hash(key) mod N` → thêm shard, phần lớn khoá phải chuyển"; `FACT [S1]` |
| `pseudo_tag` | pseudo-code | nhãn nhỏ mono 44 cạnh `hash(key) → shard` (B10) và `hash(key) mod N` (B12); **ngoài on-screen của script**, đúng tinh thần mục "Code trên màn hình" của script (xem #3) |
| `closing_line` | Chia đều số cuốn sổ chưa đủ. Phải chia đều công việc. | cartouche đỏ son 2 dòng (ngắt sau "đủ."); nhãn `OPINION` trong script (câu kết series, đúng về kỹ thuật) |
| `next_ep` | Tập sau: Ai cũng hỏi giá gạo | plaque B14, tách ở ": ": "TẬP SAU" + "Ai cũng hỏi giá gạo"; script on-screen nhịp 14; `ASSUMPTION` |
| `outro_line` = `sub_outro` | Follow kênh và ấn thích để không bỏ lỡ video mới! | phụ đề cháy nguyên văn; lấy từ `series/dinh-sinh/outro.vi.txt`, **không sửa** |
| `disclaimer_fiction` | Làng Đình Sinh là làng hư cấu. | theo `publish-notes.md` |
| `disclaimer_tts` | Giọng đọc được tạo bằng TTS. | |
| `sub_*` | xem bảng phụ đề | đồng bộ với `vo.json` (`text`) |

## Nhân vật và prop dùng

**Nhân vật (`cast.js`):** `ongLanh` (B1, B2, B3 giữ sổ nhỏ, B4, B5, B6, B13; `robe:'R'`), `giuSoDinh`/`giuSoBa`/`giuSoHai`/`giuSoNam` (B1 bốn người ngồi quạt; B2–B5 người giữ sổ nhỏ ở bốn xóm còn lại; B13), `chuTao` (B14), `danNonLa` (đám đông B1, B3–B5, B14; `danQuaiThao` chỉ cỡ nhỏ, không cạnh ông Lành), `baHai` (B11 biểu tượng nhỏ, nét chàm trên mặt sau, không áo đỏ). **Cam, cụ Bá, bà Hai trên mặt trước: không xuất hiện** (script không có). Không gắn tên chữ lên hình. Đã đối chiếu `series/dinh-sinh/cast.md`: `giuSo*` là bộ năm người giữ sổ ds12 (ông Lành + bốn người); tuân cast cố định, không tạo nhân vật mới.

**Prop có sẵn:** xem "Tái dùng". **Prop MỚI cần vẽ:** `gocDa15`, `quat15`, `vayNguoi15`, `xomRow15`, `soPhong15`, `giot15`, `nhaGapMuoi15`, `coHo15`, `banTinh15`, `theTen15`, `coiXay15`, `oShard15`, `cotTai15`, `dsGiaTri15`, `dai15`, `vachNong15`, `warn15`, `keys12_15`, `chieu15`; tờ tranh H, S, V, C, Q, R6, K, T, B.

## Ghi chú cho motion-producer

- Mọi `start` lấy từ `vo.json`; frame = round(giây × 24). Đặt VO ở frame 0, không đổi tốc độ. Nhịp 14 hết 79.74s (frame 1914). **Outro chưa có trong file:** sau khi tạo lại VO, lấy `start`/`duration` thật của nhịp `outro` (kiểm `text` = "Follow kênh và ấn thích để không bỏ lỡ video mới!"), cập nhật "Lưới thời gian" và `sub_outro`.
- **Đuôi bắt buộc:** ấn đỏ + `disclaimer_fiction` + `disclaimer_tts` **hiện đúng lúc** outro bắt đầu, plaque giữ ≥3s, hình kết thúc ≥0.8s sau khi outro đọc xong. Phụ đề outro ở y 1340–1460, plaque ở y 950–1130: **không chồng nhau, không dưới y=1470**. Kiểm trên khung UI TikTok/Reels/Shorts.
- Wash nhịp 14 → giấy trắng nằm trong khoảng lặng 79.74–80.34; không bắt đầu trước khi VO nhịp 14 kết thúc.
- **Mõ một lần duy nhất** (26.98 ≈ frame 648). Không dùng mõ cho tick, "cộp", ấn đóng.
- **⚠ Mặt sau chỉ được vẽ đúng những gì script nói:**
  - B7: hot partition = **một shard bị dồn việc hơn hẳn các shard khác**; ô đỏ + mũi tên dồn vào; không số liệu.
  - B8: `data skew` bao gồm cả **lượt hỏi** lệch (không chỉ dữ liệu): cột cao = tải (việc), không vẽ "kích thước dữ liệu" riêng. `shard key` = tên xóm; ghi liên hệ `partition key` (tập 14).
  - B9: **danh sách giá trị ≠ range.** Panel trên: mỗi **nhãn xóm** một mũi tên vào một sổ (tập giá trị rời). Panel dưới: **dải khoá liền nhau cắt khúc** (A–E…); ưu điểm đúng là **hỏi theo khoảng**, không viết "hỏi theo nhóm" cho range. Cả hai "dễ lệch" (một khúc dày/một sổ nặng). Không vẽ danh sách thành dải liền, không vẽ range thành nhãn xóm.
  - B10: hash = tính **một con số từ khoá** rồi chia theo số đó → "rải đều hơn" (xấp xỉ bằng nhau, **không** vẽ đều tuyệt đối). Cái giá: **hộ cùng xóm nằm rải rác**, hỏi cả xóm phải hỏi **mọi** shard (mũi tên toả vào cả năm ô). Không vẽ "hash luôn đều", không "khoá gần nhau cùng ô".
  - B11 (⚠): **cùng một khoá luôn ra cùng một số**; hàng trăm vạch của **một** thẻ khoá đi qua `hash` và rơi vào **đúng một** ô; các ô khác (gần như) trống. Không vẽ cách xử lý (hậu tố, chia nhỏ khoá, cache).
  - B12: `hash(key) mod N` = **chia lấy dư**; thêm shard thì **phần lớn** khoá đổi ô. Dùng bộ khoá 0,1,5,6,7,8,9,10,11,12,13,14 (không hiện số): mũi tên đúng `n mod 5` rồi `n mod 6`; 10/12 đổi ô. Không vẽ consistent hashing. "Hash trong nháy mắt" = khác với ông Lành gảy bàn tính (làng).
  - Không thêm số liệu (phần trăm, thời gian, số máy) ngoài các chuỗi trong bảng biến.
- **Đỏ/vàng:** kiểm vàng từng cảnh <12% (mục tiêu <8%): dải đất B1–B5, B13, B14 giữ y 1235–1290; áo `giuSoBa` (vàng nhạt) chỉ cỡ nhỏ; không vàng trên nhà, sổ, ô, cối xay, cột, mặt sau. Ông Lành (áo đỏ) là điểm đỏ chính mặt trước; không đặt thêm vật đỏ lớn trong ~150px quanh đầu ông.
- **Hiệu ứng "xuyên giấy":** hình mờ xuyên qua chỉ lấy **hình** của tableau B6 (ông Lành, bàn tính, năm sổ), không gồm chữ. Mờ hẳn trước 32.26s.
- Kiểm thử trên điện thoại: xem preview trong khung UI TikTok/Reels/Shorts (phụ đề không bị che, phải/dưới trống). Kiểm font Noto Serif/Mono có `→ ≠ − + ⚠ …` (U+2192, U+2260, U+2212, U+2026); nếu thiếu, vẽ hình. ⚠ luôn vẽ hình.
- Không thêm lời đọc, thuật ngữ, con số hay nhãn kỹ thuật ngoài bảng biến. Phát hiện ý kỹ thuật cần đổi → ghi vào "Vấn đề cần quyết" và báo quay lại fact-check.

## Từ cần nghe lại (TTS)

`vo.json` ở lần này **không có** `asr_diffs`/`asr` (không có số liệu ASR để đối chiếu như ds13). **QA nghe lại toàn bộ VO**, đặc biệt:

| Nhịp | Thời điểm VO | Điều cần nghe |
|---|---|---|
| 7 | 27.16–31.96 | "hot partition" đọc có rõ; câu dẫn "Trong phần mềm" (xem vấn đề đầu tài liệu) |
| 8 | 32.26–38.34 | `tts_text` "data skiu": nghe có đúng "đa-ta xkiu" tự nhiên, không đọc thành từ khác |
| 9 | 38.64–49.84 | "range partitioning" và "A đến E" (đọc chữ cái); nhịp dài 11.2s, nghe ngắt/nối câu |
| 10 | 50.14–58.78 | "hash partitioning", "shard" |
| 11 | 59.08–66.36 | "hash", "Hộ bà Hai" |
| 12 | 66.66–73.06 | "hash", "shard"; "chia lấy dư" |
| 13 | 73.36–76.16 | đầu câu "Chia đều số cuốn sổ chưa đủ" không bị nuốt/cắt |
| outro | (tạm) 80.34–82.66 | "Follow" (từ tiếng Anh) |

Chưa đối chiếu `series/dinh-sinh/pronunciation.tsv` (không mở).

## Điểm chưa chắc / cần user hoặc lead xem

1. **`vo.json` thiếu nhịp `outro` (14 nhịp, total 79.74 = hết nhịp 14).** Mốc outro trong storyboard là tạm tính (xem đầu tài liệu). Cần tạo lại VO bằng `scripts/tts/render.py` hoặc xác nhận lại với người giao việc (yêu cầu nói đã có outro trong 14 nhịp, file thật thì không).
2. **"Trong phần mềm" (nhịp 7) trái với bible §5 ("Trong hệ thống")** — script và VO đã chốt; storyboard không sửa. Lead quyết có quay lại script/VO không.
3. **Chữ trên hình nằm ngoài cột on-screen của script** (chỉ chờ duyệt; bỏ được mà không ảnh hưởng nội dung): (a) `pseudo_tag` "pseudo-code" cạnh `hash(key) → shard` và `hash(key) mod N` (đúng yêu cầu làm rõ pseudo-code, nhưng chữ này không có ở cột on-screen; script ghi ở mục "Code trên màn hình"); (b) plaque `rule_head` (rút từ VO nhịp 6), `skew_head` ("DATA SKEW · phân bố lệch", rút từ VO nhịp 8), `hot_key_head` ("MỘT KHOÁ QUÁ NÓNG · hộ bà Hai", rút từ VO nhịp 11); (c) năm nhãn xóm `xom_a`…`xom_e` (script ghi "nhãn năm xóm" ở Visual nhịp 2, nhưng không liệt kê tên). Nếu lead muốn tuyệt đối theo on-screen: bỏ (a)–(b), dùng chip `hot_chip` làm plaque ở B11, `map_chip` ở B2, chip `cost_chip` ở B6.
4. **Mốc con (≈) là ước theo số âm tiết.** Cần căn mốc từ audio, nhất là B6 (bốn đoạn), B9 (hai panel, 11.2s), B10 (ba đoạn), B12 (hai phần).
5. **Dáng "ngồi quạt" của bốn người giữ sổ (B1):** `cast.js` không có dáng ngồi cho `giuSo*` (chỉ `pose: hold|raise|shake|down|point`). Tôi dùng đứng/dựa `pose:'down'` trên chiếu thấp che chân + quạt `quat15`; hoặc yêu cầu thêm dáng ngồi vào `cast.js` + `cast.md` (cộng thêm, không đổi gì đã có). Lead xác nhận.
6. **Thứ tự năm xóm** (Thượng, Bến, **Chợ giữa**, Đông, Đoài) và việc **ông Lành là người giữ sổ xóm Chợ** (script ghi "người giữ sổ xóm Chợ", không nêu tên) là quyết định của tôi. Không có `storyboard.md` ds14 để đối chiếu cách gán người giữ sổ cho từng xóm; nếu ds14 gán khác, đổi cho khớp. Bốn người còn lại là cast cố định ds12.
7. **Các nhịp dày:** B4 (4.64s: nhà mọc + sổ phồng + so sánh mười), B6 (9.12s, bốn đoạn), B9 (11.2s, hai panel + hai chip), B10 (8.64s, cối xay + ô + mũi tên đỏ + hai chip). Nếu rối: B4 bỏ `nhaGapMuoi15` (giữ chữ "đông gấp 10"); B6 bỏ `theTen15` hoặc `keys` bàn tính; B9 bỏ cắt khúc chậm (4 nhát → hiện cùng lúc); B10 bỏ thẻ khoá thứ ba.
8. **Phụ đề ngắn hơn quy tắc max(1.8s, nói + 0.6s):** `sub_b1b` (1.19s), `sub_b6a` (1.2s), `sub_b9d` (~1.5s), `sub_b11d` (1.36s). Đều là mẩu cuối câu; QA xác nhận đọc kịp.
9. **Nhịp 5 chỉ 1.84s** cho chip + hình "4 sổ rảnh · 1 sổ nghẹt": đã giữ phụ đề tới 17.52 và chip tới hết nhịp.
10. **Teaser không có Cam:** script không nhắc Cam (khác ds13); chú Tào được chọn vì VO/outline nhắc kho lương (theo bible: thủ kho). Xác nhận.
11. **Bảng màu / chuyên gia:** cast chưa được user xem lại; 24 fps chưa xác nhận trên từng nền tảng; safe zone chưa xác minh; chưa có chuyên gia kiểm tra bảng màu (bible §8).
12. **Tôi chưa mở lại** `cast.js`, `props*.js`, `story.js`, `common.js`, `pronunciation.tsv`: tên hàm/chữ ký lấy từ storyboard ds13; chưa xác nhận API plaque/wash/camera/lật 2D ngoài những gì ds13 mô tả.

## Vấn đề cần quyết (để quay lại script/fact-check/TTS hoặc người quyết)

Không sửa script/VO/fact-check. Chỉ ghi nhận:

1. **Không có vấn đề kỹ thuật cần quay lại fact-check.** Mọi khẳng định mặt sau bám nhịp 7–12 của script v2.1; các chuỗi on-screen đã có nguồn (fact-check passed). Hình B12 dùng bộ khoá cụ thể cho `mod 5`/`mod 6` — chỉ là minh hoạ pseudo-code, phép tính đúng.
2. **VO cần tạo lại để có nhịp `outro`** (hoặc người giao việc xác nhận file khác) — điểm #1 ở trên.
3. **"Trong phần mềm" vs "Trong hệ thống"** — điểm #2 ở trên (script/VO nhịp 7).
4. **Chữ trên hình ngoài on-screen của script** (#3 ở trên) — cần duyệt.
5. **Dáng ngồi bốn người giữ sổ** (#5), **gán ông Lành cho xóm Chợ** (#6).
6. **Cột thời điểm của script (kết ở 90s)** lệch so với VO thật (nhịp 14 hết 79.74s). Đã bỏ; không phải lỗi nội dung. Script ghi "~328 âm tiết → ~88–90s"; VO thật 79.74s (phần kể) + outro ≈ 82.7s.
7. **Thời lượng:** phần kể 79.74s, trong khoảng 70–90s của bible §6; tổng hình 85.00s (frame 2040, tạm), trong 30–90s (`docs/04`).

## Metadata đăng bài (nháp)

> `publisher-prep` hoàn thiện thành `publish.md`. Không clickbait; chỉ hứa điều video có (chia đều số sổ chưa chắc chia đều việc; hot partition; data skew; danh sách giá trị vs range partitioning vs hash partitioning; hash rải đều hơn nhưng hỏi theo nhóm phải hỏi mọi shard; một khoá quá nóng vẫn dồn vào một shard; `hash(key) mod N` thêm shard thì phần lớn khoá đổi chỗ). Chỉ bản VI (EN tạm dừng). Không nêu công ty/sản phẩm cụ thể. **Không nêu con số kỹ thuật** ngoài ví dụ hư cấu. Hashtag viết không dấu (theo ds05–ds13).

- **Tiêu đề (≈84 ký tự):** Sharding: vì sao chia đều số sổ vẫn có một shard quá tải (Chuyện làng Đình Sinh #15)
  - Ngắn hơn nếu cần: `Hot partition là gì? Chia sổ theo hash có đủ không?`
- **Mô tả:**
  ```
  Làng Đình Sinh có hơn năm nghìn người, sổ chia theo xóm, mỗi xóm một người giữ. Xóm Thượng chỉ dăm người, xóm Bến vài chục, xóm Chợ hàng trăm — đông gấp mười các xóm khác. Năm cuốn sổ, nhưng một người ngập việc, bốn người ngồi chơi. Ông Lành đổi cách chia: lấy tên chủ hộ, tính theo một quy tắc cố định ra một số từ một đến năm, số nào vào sổ ấy. Cái giá: muốn tra "cả xóm Chợ" phải lật đủ năm cuốn.
  Trong hệ thống, một shard bị dồn việc hơn hẳn các shard khác gọi là hot partition (mảnh nóng). Gốc rễ là phân bố lệch (data skew) vì shard key chia không đều. Chia theo xóm là chia theo một danh sách giá trị; range partitioning chia theo khoảng khoá liền nhau, hỏi theo khoảng thì nhanh; cả hai đều dễ lệch. Hash partitioning tính một con số từ khoá rồi chia theo số đó, tải rải đều hơn, nhưng hỏi theo nhóm hay khoảng phải hỏi mọi shard. Hash không cứu được một khoá quá nóng: cùng một khoá luôn ra cùng một số. Khác với làng ở chỗ máy tính hash trong nháy mắt; nhưng nếu chỉ chia lấy dư (hash(key) mod N, ký hiệu minh hoạ), thêm shard là phần lớn khoá đổi chỗ.
  Chia đều số cuốn sổ chưa đủ. Phải chia đều công việc.
  Chuyện làng Đình Sinh, tập 15/30. Tập sau: Ai cũng hỏi giá gạo.

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
  ```
  (Nếu lead đổi câu dẫn nhịp 7 thành "Trong hệ thống", sửa câu "Trong phần mềm" trong mô tả cho khớp.)
- **Hashtag:** #chuyenlangdinhsinh #sharding #hashpartitioning #systemdesign #kysuphanmem #hocit
- **Ghi chú nền tảng:** Facebook Reels bật khai báo AI; TikTok bật nhãn AI cho tới khi xác minh; YouTube Shorts không bắt buộc theo tiêu chí hiện tại, trả lời trung thực nếu Studio hỏi về giọng tổng hợp. Con người đăng, agent không tự đăng. Phụ đề/SRT phải có câu outro. Câu chốt kênh đã có trong lời đọc, không lặp lại trong caption.
- **Nguồn (để mô tả/bình luận ghim nếu cần):** S1–S6 (chi tiết ở `research/sources.md`; fact-check passed). Mô tả không nêu tên nhà cung cấp hay sản phẩm; tên tài liệu chỉ xuất hiện ở dòng "Nguồn" trong `publish.md`, và có thể bỏ nếu kênh không muốn nêu.
- **Ảnh bìa / thumbnail:** khung 0.1s là nét đen (theo thiết kế); chọn bìa thủ công ở khoảng **1.5–2.0s** (plaque "5 CUỐN SỔ / 1 người ngập việc", ông Lành bị vây giữa đám đông, bốn người ngồi quạt dưới gốc đa).
- **Minh hoạ/hư cấu (không phải số liệu thật):** "hơn năm nghìn người", "dăm người / vài chục / hàng trăm", "đông gấp mười", ông Lành, bà Hai, chú Tào, hộ bà Hai ghi cả trăm dòng mỗi ngày (ASSUMPTION). Câu kết "Chia đều số cuốn sổ chưa đủ. Phải chia đều công việc." là `OPINION` (câu kết series, đúng về kỹ thuật). `hash(key) → shard` và `hash(key) mod N` là ký hiệu minh hoạ (pseudo-code).

## Lịch sử sửa
- **v1 (2026-10-28)** — bản đầu theo `script.vi.md` v2.1 và `vo.json` (14 nhịp, total 79.74s): mõ tại 26.98 (≈ frame 648); lật về mặt trước ở gap 73.06–73.36; outro tạm tính 80.34–82.66, hình hết 85.00 (frame 2040); ghi rõ vo.json chưa có nhịp `outro`, "Trong phần mềm" trái bible §5; làm rõ hình danh sách giá trị vs range vs hash, ⚠ một khoá quá nóng vẫn một ô, `hash(key) mod N` có nhãn pseudo-code.
