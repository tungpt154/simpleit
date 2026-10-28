# Storyboard — 2026-012-ds12-hai-so-cung-lam-chu

- **Tập:** ds12 "Hai cuốn sổ cùng làm chủ" (tập 12/30) · `script.vi.md` **v2.2** (nhịp 7 "Trong hệ thống") · fact-check `passed` (re-check v2.2, 2026-10-28). Chỉ bản **vi** (bản EN tạm dừng), nhưng mọi chữ là biến để sau này localize.
- **Công cụ chính:** `lemo-opuscar`, style `dong-ho` (`brand/styles/dong-ho/`, bản gốc `~/lemo-my-styles/dong-ho/`), 1080×1920, **24 fps**. Lý do: một style cho cả mùa (`docs/06-tooling.md`); dùng lại engine, bộ nhân vật và props ds01–11. Cấu trúc như ds11: mặt mặt trước (chuyện làng) → **lật 2D sang mặt sau** (Engineering, nét đen + chàm, một điểm đỏ) → **lật về mặt trước ở câu kết nhịp 14** → teaser → đuôi.
- **Thời lượng — dựng từ `vo.json` MỚI** (`assets/audio/vo.vi/vo.json`, Thanh Bình, gap 0.3s, `total` **77.98s**): 15 nhịp + nhịp `outro` (nhịp 16 trong file). Nhịp 15 hết **75.06s**; gap 0.6s; outro bắt đầu **75.66s**, dài 2.32s, hết **77.98s = `total`**. Đuôi thêm **2.24s** → hình hết **80.22s = frame 1925** (30–90s). Đã đối chiếu `start + duration + 0.3 = start nhịp sau` cho nhịp 1–14 (2.80+0.3=3.10; 3.6+0.3 → 7.00; 1.6+0.3 → 8.90; 3.36+0.3 → 12.56; 2.48+0.3 → 15.34; 14.86+0.3 → 30.50; 3.84+0.3 → 34.64; 4.24+0.3 → 39.18; 6.24+0.3 → 45.72; 7.04+0.3 → 53.06; 5.92+0.3 → 59.28; 3.84+0.3 → 63.42; 5.12+0.3 → 68.84; 3.2+0.3 → 72.34) và `75.06 + 0.6 = 75.66` cho outro. Nhịp 1–15 khớp từng ký tự `text` với script v2.2. Cột thời điểm của script (kết ở 90s) **bị bỏ**: VO thật ngắn hơn ~12s. Nhịp 6 trong VO chỉ 14.86s (script dành 20s).
- **Nhạc / SFX:** đàn tranh (mẫu thật, CC0), sáo (flute thay thế, không phải sáo trúc thật), woodblock, chiêng nhỏ, foley giấy/gỗ/bút lông/bước chân/đám đông/ấn đóng/nước. **Mõ chỉ dùng một lần, lúc lật sang mặt sau, trong gap nhịp 6→7: 30.32s = frame 728 (gap 30.20–30.50).** Mọi tick/cộp/đóng dấu/gạt phiếu dùng woodblock hoặc foley, không dùng mõ. Không nhạc có bản quyền; ghi license từng mẫu vào `assets/LICENSES.md` (khuôn ds05–11). Mix: nhạc thấp hơn VO ~8 dB, ambience ~4 dB, −14 LUFS, true peak ≤ −1 dBTP, `mux.sh` grain 0.
- **Giọng đọc:** TTS VieNeu-TTS v3 Turbo, Thanh Bình. VO đặt tại 0.00s, **không** cắt hay giãn. Script ghi "(tiếng mõ)" ở nhịp 7 nhưng VO **không** đọc → mõ là SFX thêm ở gap. VO có từ tiếng Anh `split brain`, `quorum`, `consensus`, `Raft`, `log`, `term`, `fencing`, "Follow" (outro). `asr_diffs` ở `vo.json` cho thấy ASR nghe sai `term` → "thơm" (3 lần, nhịp 11), `log` → "lóc" (nhịp 10), `quorum` → "quán" (nhịp 8), `Ngày thứ ba` → "hai" (nhịp 4); fact-check ghi ASR không nghe ra cụm "Khác với làng ở chỗ" (nhịp 13). QA phải **nghe bằng tai**; chưa đối chiếu `pronunciation.tsv` (xem "Điểm chưa chắc" #3).
- **Nhãn bắt buộc:** `disclaimer_fiction` + `disclaimer_tts` hiện ở đuôi **cùng lúc** câu outro bắt đầu (75.66s). Chân mô tả đầy đủ theo `series/dinh-sinh/publish-notes.md`.
- **Câu outro cố định (bible §5):** "Follow kênh và ấn thích để không bỏ lỡ video mới!" Phụ đề cháy hiện **nguyên văn** (biến `outro_line` = `sub_outro`, nguồn `series/dinh-sinh/outro.vi.txt`). Outro nằm **sau teaser** (nhịp 15).
- **Mốc con (≈)** trong mỗi nhịp ước theo số âm tiết (`vo.json` chỉ có mốc theo nhịp). Mốc đầu/cuối nhịp là **chính xác**. Trước khi khoá dựng: căn mốc con từ audio (silencedetect + onset, như ds05–11), nhất là nhịp 6.
- **Ràng buộc người làm áp dụng ở đây:** (1) **không để vàng phủ khắp** (xem "Quy ước dựng"); (2) **teaser nhìn rõ** xóm Đông, xóm Chợ và con đường bị nước cắt; (3) **mặt sau không số liệu thời gian, không tên sản phẩm**; (4) **chữ trên hình chỉ lấy từ script** (kể cả cột Visual, VO và ghi chú đã qua fact-check — danh sách ở "Chữ được phép trên hình"); (5) **nhịp 6 và 10 vẽ đúng chiều luật bầu Raft** (người bầu từ chối khi sổ/log **của mình** đầy đủ hơn của ứng viên; ứng viên tự bầu mình; nhịp 10 không có ô Leader thứ sáu) — xem "Bảng kiểm lá phiếu"; (6) **năm người giữ sổ** thiết kế ở mục riêng; (7) **không tiếng Anh** ngoài thuật ngữ kỹ thuật trong script.
- **Bài học QA ds09–11 áp dụng sẵn:** (1) chữ mặt trước **không** xuyên qua mặt sau (chỉ hình tableau mờ ở đầu B7, tắt hẳn trước B8); (2) mọi phụ đề ≤ 2 dòng; (3) teaser to và nhận ra được (mái ≥ 220px rộng, nhân vật/vật ≥ 150px); (4) chỗ khác nhau giữa hai bản phải **thấy rõ** (hiệu ≥ 2 vạch ở ô nhỏ, ≥ 3 ở ô lớn; khung/vòng đỏ to); (5) tách các khả năng/nhãn bằng khung hoặc vạch ngăn, đừng nối hai ô cùng nhãn bằng một dây (lỗi major B12 ds11); (6) chuyển cảnh giữa hai sơ đồ không để quá ~0.1s khung gần trống, không chồng hai plaque.

## Tái sử dụng và dựng mới

**Đã mở và đối chiếu thật** (không đoán tên hàm): `brand/styles/dong-ho/demo/cast.js` (toàn bộ), `kit.js` (đầu file: palette `K R Y G`, `ROBE = 'G'`, `face/limb/shape/cut/dot`), `STYLE.md`; `episodes/2026-011-.../video/props11.js`, `props10.js`, `props9.js`, `props8.js` (đầy đủ); `episodes/2026-003-.../video/props.js` (`checkMark`, `crossMark`, `qMark`, `dottedRing`, `stall`, `granaryHouse`, `waterPatch`, `camIcon`…); `series/dinh-sinh/{bible,cast,voice,publish-notes}.md`, `outro.vi.txt`; `storyboard.md`, `qa.md` của ds11; `script.vi.md` của ds13 (để teaser khớp). **Chưa mở:** `main.js`, `story.js`, `common.js`, `print.js`, `props.js` của ds11 (nếu khác bản ds03), `props4`–`props7`; chữ ký các hàm này lấy theo import trong các file đã mở — motion-producer đối chiếu khi dựng.

**Tái dùng (đã thấy mã):**
- `props11.js`: `seal11(k,cx,cy,a,st)` (ấn đỏ ≤70px, mái hai cột), `nhaNgap`, `stakes(k,x0,n,step,topY,footY,W)` (cọc tre), `gatePosts`, `dongDo`, `thietIcon`, `ongLanhWade`, `camWet`, `matWeave(k,x0,y0,x1,y1)`, `pageOpen`, `bookOpen`, `inkBar(k,x,y,len,h,rot)`, `inkBroken`, `ripple11`, `dots11(k,cx,cy,n,gap)`, `warnTri`, `heartbeatLine` (không dùng).
- `props10.js`: `receipt`, `bookBoard`, `hourglass(k,cx,cy,s,sand)`, `penIcon(k,cx,cy,s,ang)`, `eyeIcon(k,cx,cy,s)`, `queueRow`, **`flood(k,ySurf,x0,x1,yb,P)`**, `miniHouse`, `miniRoof10`, `ledgerBox(k,x0,y0,x1,y1,{state,n})`, `ledgerCard`, `arrow10`, `redArrow`, `pageLeaf10(k,cx,cy,rot,s)`, `farRoofs10`, `signBoard10(k,cx,y0,w,h,topY)`, `houseTree`, `sun10`, `moon10`.
- `props9.js`: `roofHouse(k,cx,y0,y1,w,ledgeY,{tree})`, `roofDinh(k,cx,y0,y1,w,ledgeY)`, `thinBook(k,cx,cy,s,w,h)`, `bookInk`, `dashedBracket`, `redLine`, `dashedGhostArrow`, `dashedInk`, `ground9(k,top,seed)` (dải đất vàng hẹp), `plusMark`.
- `props8.js`: `thickBook(k,cx,cy,s,w,h)`, `slimArrow`, `ruleBoard`, `cell(k,cx,cy,r,state)`, `grain`, `lampInk`.
- `props.js` (ds03): `checkMark`, `crossMark`, `qMark`, `dottedRing`, `dots3`, `tally(k,x,y,n,s)`, `stackAt`, `heavyLetter`, `stall(k,cx,by,s,part)`, `granaryHouse` (nhiều vàng/đỏ → chỉ làm gốc cho bản mới, **không dùng nguyên**), `camIcon`, `reveal(k,bbox,r,fn)`.
- `cast.js`: `CAST.ongLanh` (`k.opt = { noLedger, robe, sleeve }`), `CAST.cam` / `drawCourier('cam', k, cx, by, s, dir, pose)` (`run|stand|wave|hips|hold|sit`), `CAST.bacThiet`, `CAST.danNonLa`, `CAST.danQuaiThao`, `CAST.beHaiBui`, `CAST.cuBa` (không dùng ở ds12, trừ nếu chọn phương án trong "Điểm chưa chắc" #5), `CAST.baHai` (không dùng). Cartouche phụ đề, plaque `X — Y`, cartouche đỏ son, con ấn, plaque miễn trừ, wash, lật 2D mặt trước ↔ mặt sau: lấy từ ds06–11.

**Dựng MỚI cho ds12** (mọi thứ vẽ bằng kit, không chữ trong hình trừ chuỗi trong "Chữ được phép trên hình"):
1. **Bốn người giữ sổ mới** (`giuSoDinh`, `giuSoBa`, `giuSoHai`, `giuSoNam`) + hai pose cộng thêm cho ông Lành — thiết kế đầy đủ ở mục "Năm người giữ sổ"; việc cần thêm vào `cast.js`/`cast.md` ở cuối mục đó.
2. **`phieuTre`** — lá phiếu = thẻ tre nhỏ (hình chữ nhật đứng ~28×60px, một nút tre). Hai trạng thái: **ô rỗng** (viền nét đứt) và **đã bầu** (đặc, nét đen dày + một vạch ngang). Dùng làm "ô phiếu" trên đầu ứng viên (B6), có hàm `phieuRow(k, cx, y, n, filled)`.
3. **`soSanh`** — khung so sổ (bóng thoại chữ nhật bo, đuôi trỏ xuống người bầu), rộng ~330 × cao ~170: bên trái **sổ của người bầu** (`thinBook` nhỏ, N vạch), bên phải **sổ ứng viên** (`thinBook` nhỏ, M vạch), giữa là dấu so (hai nét ngang song song `=`‑kiểu, **không chữ số**), cuối cùng là `checkMark` (bầu) hoặc `crossMark` (từ chối). Quy tắc vạch: xem "Bảng kiểm lá phiếu". Có hàm `soSanh(k, cx, y, voterN, candN, verdict)`.
4. **`soKhoa`** — cuốn sổ có **dải bìa dán nhãn** (ô chữ nhật giấy ở giữa bìa teal cho chữ `Khoá 2`) + ấn `seal11`; biến thể **`trangKhoa`**: tờ rời (`pageLeaf10` phóng to ×1.6) có **tab ở mép trên** cho chữ `Khoá 1`, gạch chéo đỏ khi bị trả về.
5. **`thungThoc`** — thúng thóc (thúng tròn nét đen, giấy trắng, các hạt `grain` lên trên) để bác Thiết trả nợ (B4); **không vàng**.
6. **Sơ đồ mặt sau:** `nodeBox` (ô máy nhỏ ~140×200 cho năm ô, gáy teal, N vạch log, không nhãn tay), `voteDot` (chấm tròn bán kính 46: rỗng / tô đen / tô đỏ), `ringBoth` (hai vòng 3/5 chồng nhau, nét chàm), `ballot` (mũi tên + phiếu tre nhỏ), `fenceRow` (bằng `stakes()` có sẵn, hàng rào nhỏ trước ô nhận), `cutLink` (đường nối đứt với hai đầu nét răng cưa), `crown` (vương miện ba chấm nhỏ trên ô Leader — chỉ hình, kèm nhãn `Leader`).
7. **Teaser:** `khoLuong` (kho lương: mái giấy + gờ nóc đỏ, tường ván nét đen, cửa đôi, ba bao thóc **nét đen không tô vàng**), `quayCho` (quầy chợ: mái hiên sọc **đen/giấy** + một dải đỏ mảnh, thúng gạo; **không** tô vàng bàn), `dongChay` (khúc nước cắt dọc: `flood` dựng thành dải dọc rộng ~230px, chevron nét đen chỉ hướng chảy, 12 fps), `bo` (hai bờ đất dính đường, mép vỡ).
8. **Tờ tranh mới:** **Tờ H** (hook), **Tờ M** (hai sổ, sau lụt), **Tờ D3** (hai ngả), **Tờ T4** (trả một nơi, vay một nơi), **Tờ S5** (hai sổ hai số), **Tờ V** (bầu), **Tờ V2** (trả trang), **Tờ D12** (mặt sau, một tờ), **Tờ K14** (câu kết), **Tờ F12** (teaser).
9. **Không** cần: `dongDo`, `ngoNgap`, lội nước (nước chỉ còn ở bùn ngõ B2 và teaser).

## Năm người giữ sổ (thiết kế nhân vật)

Cốt: ông Lành (đã có trong `cast.js`) + **bốn biến thể "người lớn tuổi"** dựng từ cùng khung `elderHead` và thân áo dài của ông Lành/cụ Bá, **khác nhau ở đầu (khăn/tóc), râu, màu áo và dáng**. Mọi người đều **mặt để trống giấy + hai chấm má đỏ** (như cast), cao ≈ người lớn (`h ≈ 430`), vẽ ở `s ≈ 0.58–0.62` trong B6 (cao ≈ 250–270px).

**Luật màu khăn (theo yêu cầu):** màu khăn đội đưa tin là đỏ (Cam), vàng (Quýt), xanh (Dừa), đen (Mít), trắng (Na). Cảnh B6 có **Cam** (khăn đỏ). Vì vậy bốn người mới **không đội khăn tô màu**: phân biệt bằng **hình dạng đầu** (hói / búi tó / tóc bạc cắt ngắn / trọc), không bằng dải khăn. Ông Lành giữ nguyên khăn xếp đen cao đã có trong cast (đây là khăn xếp quấn cao, khác hẳn dải khăn buộc ngang trán của đội đưa tin; Mít — khăn đen — không xuất hiện ở ds12). **Không** có ai đỏ đỉnh đầu trong bán kính 150px quanh đầu Cam.

| # | Người giữ | Vai trong tập | Đầu / tóc | Râu | Áo (thân) | Dáng, dấu nhận biết | Mã dự kiến |
|---|---|---|---|---|---|---|---|
| 1 | **Ông Lành** | giữ sổ nhà mình; **ứng viên bị từ chối** ở B6 | khăn xếp đen cao (đã có) | râu dê + **kính tròn** (đã có) | **đỏ** `robe:'R'`, tay áo đen `sleeve:'K'` (như ds11) | cầm bút lông; ở B6 đứng lên giơ sổ cũ | `ongLanh` + `k.opt.pose` |
| 2 | **Người giữ sổ đình** (= **người thắng cử "Khoá 2"**, nhân vật tái xuất ở ds13–14) | giữ sổ đình; tự bầu mình, được ba phiếu | **hói** đỉnh đầu, **tóc mai bạc** hai bên tai | **râu quai nón ngắn** bạc | **đen** `K`, cổ áo trắng (khoét giấy), nút áo trắng | đậm người vừa, lông mày rậm bạc; cầm sổ bìa teal ở ngực | `giuSoDinh` |
| 3 | **Người giữ sổ nhà cụ Bá** | bầu cho sổ đình | **búi tó nhỏ** (không băng đầu) | **ria mép thưa**, không cằm | **vàng nhạt** `Y` (ít diện tích) | cao, gầy (×1.05), vai hơi gù | `giuSoBa` |
| 4 | **Nhà thứ tư** | người bên cạnh ông Lành: **giở sổ so, lắc đầu** | **tóc bạc cắt ngắn dựng**, không khăn | **râu dài chia hai chòm**, lông mày rậm | **trắng giấy** (không tô), viền cổ và vạt đen | tay áo xắn, đứng thẳng | `giuSoHai` |
| 5 | **Nhà thứ năm** | bầu cho sổ đình | **trọc hẳn**, không râu, **lông mày bạc dài** | không râu | **chàm** `G`, nút đen | **thấp, tròn** (cao ×0.9, ngang ×1.12), **chống gậy tre**; sổ cầm bên hông, **cách thân ≥ 20px** để bìa teal không dính áo teal | `giuSoNam` |

- "Nhà cụ Bá" ở đây là **một người khác cụ Bá** (một người giữ sổ ở nhà cụ). Cụ Bá **không** xuất hiện ở ds12. Nếu muốn người này chính là cụ Bá, đổi #3 thành `CAST.cuBa` (khăn xếp đen + râu bạc dài, áo chàm viền vàng) — xem "Điểm chưa chắc" #5.
- Khác nhau ở **hình bóng** (silhouette) để nhận ra khi thu nhỏ 360px chiều ngang: khăn xếp cao (1), đầu hói bóng (2), búi tó nhô (3), đầu bạc dựng + râu hai chòm (4), đầu tròn trọc, người tròn, có gậy (5).
- **Bảng nhận dạng trên hình:** không gắn tên chữ. Trên đầu mỗi người ở nhịp 6a hiện **một biểu tượng nhà nhỏ ≤ 90px** khi VO nhắc tới: bút lông cho ông Lành (`penIcon`), mái đình (`miniRoof10 'dinh'`) cho người ở đình, cây nhà cụ (`houseTree` thu nhỏ) cho nhà cụ Bá; hai nhà còn lại để trống (VO nói "hai nhà nữa").

**Phải thêm vào `cast.js` và `series/dinh-sinh/cast.md`** (cộng thêm, không đổi gì đã có; ds01–11 render y như cũ, phải so khung hình):
1. `elderHead(k, hx, hy, r, o)` (hiện không export; mở rộng tại chỗ): thêm `o.turban: 'bald'` (hói + hai mảng tóc mai bạc), `'crop'` (tóc bạc cắt ngắn dựng), `'none'` (trọc); `bun` đã có (búi tó) → giữ cho #3 nhưng **bỏ băng đầu** bằng `o.band: false`; `o.beard: 'short'` (quai nón ngắn), `'split'` (dài chia hai chòm), `'none'` (đã có), `'sparse'` (đã có, dùng cho ria #3); `o.brow: 'heavy'` (đã mặc định đậm cho người già; thêm bạc dài cho #5).
2. Hàm thân chung `giuSoBody(k, cx, by, s, dir, o)` với `o = { robe, trim, pose: 'hold'|'raise'|'sit'|'shake', book, stick, w, h }`: dựng từ thân áo dài của `ongLanh` (cùng khung) + `limb` + `hand`, có hai tay: tay gần ôm sổ ở ngực (pose `hold`), tay xa **giơ cao** (pose `raise`: khuỷu vuông, bàn tay mở, ≥ 40% chiều cao thân trên đầu vai). Pose `shake` = đầu lệch ±6px theo pha 8 fps (`P`), tay xa vẫy ngang ("không").
3. Mã nhân vật: `giuSoDinh`, `giuSoBa`, `giuSoHai`, `giuSoNam` trong `CAST` (mỗi cái `def(id, name, role, mark, h, draw)` như các mục khác).
4. `ongLanh` nhận thêm `k.opt.pose: 'raise'|'stand-up'` (tay xa giơ cao, tay gần cầm sổ cũ) và `k.opt.lean` (nghiêng nhẹ khi "đứng lên") — **cộng thêm**, mặc định không đổi.
5. `cast.md`: bảng nhân vật thêm 4 dòng (dấu nhận biết cố định), cập nhật mục "Chưa dựng → Năm người giữ sổ" thành "Đã dựng (ds12)"; ghi **người giữ sổ đình = người thắng cử Khoá 2** (nối ds13–14: người giữ sổ đình "không gánh xuể"); dựng lại hai tờ mẫu `cast-sheet-*.jpg` (chạy `brand/styles/dong-ho/demo/pages.sh`) và thêm tờ mới `cast-sheet-4.jpg` cho năm người giữ sổ.
6. `bible.md` §3 hàng "Năm người giữ sổ": **không sửa**; nếu người dùng muốn gán "nhà cụ Bá" = cụ Bá, ghi quyết định vào đây.

## Bảng kiểm lá phiếu (nhịp 6 và 10) — nguồn sự thật cho hình

Luật (script nhịp 6 + 10, S1 §5.2 và §5.4.1, fact-check re-check v2.1 N1 `resolved`): **ứng viên tự bầu cho mình**; người bầu **từ chối khi sổ/log CỦA MÌNH đầy đủ hơn của ứng viên**; mỗi người chỉ **một phiếu mỗi khoá**; cần **3/5**. "Thiếu dòng hơn" là cách nói gọn (script ghi chú; Raft so term và index của entry cuối) — hình dùng **số vạch** làm "độ đầy đủ", **không chữ số**.

Quy ước vạch: sổ của người bầu và của ứng viên đều vẽ bằng vạch trong `soSanh`. **Người bầu bầu khi vạch ứng viên ≥ vạch của mình; từ chối khi vạch ứng viên < vạch của mình.** Mỗi hiệu ≥ 2 vạch ở ô nhỏ để nhìn thấy.

**Nhịp 6 (năm người giữ sổ; hai ứng viên: người giữ sổ đình = Đ, và ông Lành = L):**

| Người bầu | Ứng viên | Vạch mình / vạch ứng viên | Kết quả | Hình |
|---|---|---|---|---|
| Đ | chính Đ | — (tự bầu) | **bầu** | Đ giơ tay; phiếu 1/3 trên đầu Đ tô đặc |
| Người nhà cụ Bá | Đ | 5 / 5 | **bầu** | `soSanh` ✓; giơ tay; phiếu 2/3 |
| Nhà thứ năm | Đ | 5 / 5 | **bầu** | `soSanh` ✓; giơ tay; phiếu 3/3 = **đủ** |
| L | chính L | — (tự bầu) | **bầu** | L đứng lên, giơ tay; phiếu 1/3 của L tô đặc |
| Nhà thứ tư | L | **5 / 3** | **từ chối** | `soSanh` ✕; lắc đầu; tay **hạ**, phiếu 2/3 và 3/3 của L **vẫn rỗng** |

Sổ người giữ sổ đình = 5 vạch (không thiếu so với sổ hai người bầu); sổ ông Lành = 3 vạch (thiếu hơn sổ nhà thứ tư). Tổng: Đ = 3 phiếu (đủ), L = 1 phiếu (tự bầu). Hai người đã bầu Đ không còn phiếu cho L (một phiếu mỗi khoá), nhà thứ tư **từ chối** L nhưng **không giơ tay cho ai ở nhịp này**. ⚠ Không vẽ nhà thứ tư giơ tay cho Đ, để khỏi thành 4/5 làm lệch chữ "3/5" của script. ⚠ Không vẽ phiếu của Đ bị gạch hay vẽ L thắng.

**Nhịp 10 (năm ô máy; log = vạch trong `nodeBox`; M1…M5 từ trái sang):** log: M1 = 5, M2 = 5, M3 = 5, M4 = 3, M5 = 3.

| Giai đoạn | Ứng viên | Người bầu → kết quả | Hình |
|---|---|---|---|
| **10a** (consensus) | M1 (log 5) | M1 tự bầu **✓**, M2 (log mình 5, ứng viên 5: không thiếu) **✓**, M3 **✓** → **ba ✓ (gồm phiếu của chính M1)** | M1 sáng thành `Leader` (vương miện + nhãn). **Chỉ vẽ ba ✓**, không vẽ ✕ ở M4, M5 (đủ ba thì dừng). **Không có ô thứ sáu.** |
| **10b** (log cũ hơn) | M4 (log 3) — ô **ứng viên**; M1 hết sáng (vòng bầu khác) | M4 tự bầu **✓** (ghi cạnh chính nó); M5 (log 3, bằng) **✓**; M1, M2, M3 (log 5 > 3) **✕** | M4 viền nét đứt đậm "ứng viên", mũi tên xin phiếu tới M1/M2/M3, ba ✕ trả về; M5 trả ✓. Tổng M4 = 2 ✓ + 3 ✕, **không thành Leader**. |

⚠ 10a và 10b là **hai vòng bầu khác nhau**: giữa hai giai đoạn có wash nhẹ 0.2s, vương miện của M1 tắt (đừng để hai ô cùng sáng Leader). ⚠ Ba ✕ ở 10b mang **điểm đỏ** của giai đoạn này; ba ✓ ở 10a không đỏ (chỉ vương miện/nhãn `Leader` đỏ).

## Quy ước dựng (giữ như ds01–11)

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

- **Phụ đề cháy:** cartouche kem `#f4eed9`, viền đôi, ấn đỏ nhỏ bên trái, Noto Serif 600 **44px** (≈33 ký tự/dòng, **tối đa 2 dòng**, ≤66 ký tự/mẩu). Chữ **nguyên văn `text`** trong `vo.json`, chỉ cắt ở dấu câu hoặc ranh giới câu. In bằng reveal mask 0.3s, tắt bằng fade; tắt mẩu cũ ≥0.08s trước khi in mẩu mới. Phụ đề là **lớp phủ riêng, không bị lật cùng tờ tranh**.
- **Plaque đầu nhịp (`X — Y`)**: tên biến lưu cả chuỗi, tách ở " — " **đầu tiên** (hoặc " · " / ": " khi bảng biến ghi); phần đầu Alfa Slab One hoa 64px, phần sau Noto Serif 700 44px. Plaque mới **thay** plaque cũ tại cùng chỗ (y 260–420). Ấn nhỏ "đóng" (scale 1.35→1 trong 0.2s) khi plaque đầu tiên của cảnh hiện.
- **Chữ thuật ngữ (mặt sau):** `split brain`, `Primary`, `quorum`, `consensus`, `Raft`, `Leader`, `log`, `term`, `fencing` bằng Noto Sans Mono (OFL), giải nghĩa bằng Noto Serif 44px. Mọi chữ tối thiểu 44px (ngoại lệ có ghi: nhãn `term 1`/`term 2` ở B11 vẫn 44px).
- **Chuyển cảnh nằm trong gap 0.3s** (nhịp 15 → outro dùng gap 0.6s dành cho wash về giấy trắng). Giữa hai sơ đồ mặt sau: wash 0.2s, **không chồng hai plaque** (plaque cũ tắt trước khi plaque mới rơi).
- **Nhịp chuyển động:** nhân vật 8 fps (bước 3 frame), nước 12 fps, camera 24 fps. Phần lớn khung tĩnh, mỗi cảnh 1–2 chuyển động nhỏ, mỗi chuyển động "đọc" giữ ≥ ~1s (ngoại lệ ghi chú: B1, B3, B6, B10).
- **Bảng màu (bắt buộc, theo yêu cầu):**
  - Nền chính là **giấy trắng**; **vàng không bao giờ chiếm quá ~12% diện tích khung (mục tiêu <8%)**. Vàng chỉ ở: dải đất hẹp (y 1180–1290, qua `ground9`), áo người giữ sổ nhà cụ Bá (≈2% khung), tạp dề bác Thiết, bao Cam. **Không** tô vàng nền, mái, sổ, chiếu, biển, thúng, kho, quầy, nước. Tập này không có lửa/đèn.
  - **Nhân vật** = màu khoá trong `cast.js`; **đạo cụ** (sổ, biển, mái, hộp máy, mũi tên) = chàm + giấy + teal nhạt + đỏ son tiết chế; **nước** = `flood`. Không để đạo cụ cùng màu với nhân vật đứng sát (bìa teal không đặt sát áo chàm — xem nhà thứ năm).
  - **Cam** (khăn đỏ, áo teal, bao vàng): luôn đứng trước giấy trắng; trong ~150px quanh đầu không có vật đỏ khác; Cam cách ông Lành (áo đỏ) **≥ 300px** khi cùng khung (V2). **Bác Thiết** (khăn đỏ, tạp dề vàng): chỉ B4, không cùng khung với Cam.
  - Mặt sau: nét chàm + đen, **một điểm đỏ duy nhất tại mỗi thời điểm** (liệt kê theo nhịp).
- **Không lồng chữ vào hình:** mọi chữ là biến (bảng cuối). Mũi tên, ✕, ✓, "…", vạch, phiếu, vương miện, ấn là **hình vẽ**. Con ấn chỉ có hình (mái nhà hai cột).
- **Lật sang mặt sau / về mặt trước:** lật phẳng 2D (co `scaleX` 1→0 rồi mở mặt sau phản chiếu, không phối cảnh), đúng STYLE §6.
- **Mô-típ xuyên tập:** ấn đỏ (= "sổ chính", ds11) xuất hiện ở hook trên cả **hai** sổ; sổ đình (ds11); Cam chép sổ (ds09); `seal11`.

### Chữ được phép trên hình (và chỉ những chuỗi này)
`Hai sổ chính`; `Sổ chính` (hai biển, hook); `Làng Đình Sinh · 2.000 người`; `Sổ nhà ông Lành: đang ghi`; `Sổ đình: đang ghi`; `Ngày 1 — chẳng ai để ý`; `Ngày 3 — trả một nơi, vay một nơi`; `Ngày 10 — hai sổ, hai con số`; `Bác Thiết` (dòng trên hai trang sổ); các chuỗi nhịp 6 (`5 người giữ sổ · cần 3/5 phiếu`, `sổ thiếu dòng → không bầu`, `Khoá 2`, `Khoá 1`, `trang "Khoá 1" → trả về`, `Giá: chờ đủ phiếu`); `SPLIT BRAIN`, `hai nơi cùng tưởng mình là chính`, `hay xảy ra khi mạng bị chia cắt`, `Primary`; `đa số (quorum) = quá nửa`, `5 → 3`; `Hai vòng 3/5 chồng nhau → luôn chung ≥ 1`, `1 khoá → tối đa 1 chủ`; `consensus`, `đồng thuận`, `Raft`, `Leader`, `log`, `log thiếu hơn → không bầu`; `term ↑`, `Primary cũ (term 1)`, `Leader (term 2)`, `term cũ → từ chối`, `fencing`; `Giá: chờ phiếu`, `mất quá nửa → ngừng ghi`; `KHÁC VỚI LÀNG`, `mỗi lần ghi cũng cần quá nửa`; câu kết; `Tập sau: Đường đứt giữa hai xóm`; `xóm Đông`, `xóm Chợ` (hai bảng nhỏ ở teaser — từ cột Visual script, xem "Điểm chưa chắc" #6); disclaimer. **Số duy nhất trên hình:** `2.000`, `1`, `2`, `3`, `5`, `10` (từ script: "Ngày 1/3/10", "3/5", "5 → 3", "term 1/2", "Khoá 1/2", "≥ 1"). Số vạch/số phiếu/số chấm là **hình**, không đếm bằng chữ số. Không có con số nợ.

## Lưới thời gian (theo `vo.json` MỚI; frame = round(giây × 24))

| Nhịp | VO bắt đầu | VO kết thúc | Frame bắt đầu | Frame kết thúc | Giấy (script, bỏ) |
|---|---|---|---|---|---|
| B1 | 0.00 | 2.80 | 0 | 67 | 0–3s |
| B2 | 3.10 | 6.70 | 74 | 161 | 3–10s |
| B3 | 7.00 | 8.60 | 168 | 206 | 10–15s |
| B4 | 8.90 | 12.26 | 214 | 294 | 15–21s |
| B5 | 12.56 | 15.04 | 301 | 361 | 21–25s |
| B6 | 15.34 | 30.20 | 368 | 725 | 25–45s |
| B7 | 30.50 | 34.34 | 732 | 824 | 45–50s |
| B8 | 34.64 | 38.88 | 831 | 933 | 50–55s |
| B9 | 39.18 | 45.42 | 940 | 1090 | 55–62s |
| B10 | 45.72 | 52.76 | 1097 | 1266 | 62–69s |
| B11 | 53.06 | 58.98 | 1273 | 1416 | 69–76s |
| B12 | 59.28 | 63.12 | 1423 | 1515 | 76–80s |
| B13 | 63.42 | 68.54 | 1522 | 1645 | 80–85s |
| B14 | 68.84 | 72.04 | 1652 | 1729 | 85–88s |
| B15 teaser | 72.34 | 75.06 | 1736 | 1801 | 88–90s |
| *(wash)* | 75.06 | 75.66 | 1801 | 1816 | — |
| **B16 outro** + đuôi | **75.66** | 77.98 (hình hết **80.22**) | **1816** | 1872 (hình hết **1925**) | outro |

B1–B6 **mặt trước** (chuyện làng); **lật ở gap B6 → B7** (gap 30.20–30.50; collapse 30.14–30.32, **mõ 30.32 = frame 728**, mở 30.34–30.64); B7–B13 **mặt sau** (Engineering, mực chàm); **lật về ở gap B13 → B14** (gap 68.54–68.84; collapse 68.48–68.66, mở 68.68–68.98); B14 mặt trước (câu kết), B15 teaser, rồi wash về giấy trắng (75.10–75.60), B16 = giấy trắng + ấn + plaque. **Tổng 1925 frame (80.22s).** Số thứ tự beat B1–B15 khớp số nhịp trong `vo.json`/script; **B16 = nhịp `outro`** (nhịp 16 trong file).

## Các tờ tranh mặt trước

Quy ước chung: **dải đất vàng hẹp** y 1180–1290 (ngoài trời; `ground9`); đạo cụ chàm + giấy + teal nhạt; viền đỏ son mảnh tiết chế.

| Tờ | Dùng ở | Bố cục |
|---|---|---|
| **Tờ H** (hook) | B1 | Hai nhà đối xứng, **cả hai cuốn sổ đều có ấn đỏ** (hai ấn = điểm đỏ). Trái: nhà ông Lành (`roofHouse`, x 60–420, mái y 470–640, `tree:true` không dùng); phải: đình (`roofDinh`, x 560–900, mái y 470–640). Dưới mái mỗi nhà là một **biển gỗ** (`signBoard10`, w≈240, y 660–740, chữ `Sổ chính`). Trên bệ ngay dưới biển: trái `thickBook` (sổ cũ, **giọt nước** đang văng, ấn `seal11`) y 770–880; phải `thickBook` (sổ đình, ấn `seal11`) y 770–880. **Ông Lành** (`ongLanh`, `noLedger`, áo đỏ, s≈0.72, cx≈240, chân y≈1250, đầu ≥ y 940) tay phải giơ `penIcon`, tay trái giũ sổ; **người giữ sổ đình** (`giuSoDinh`, s≈0.72, cx≈730) cầm bút, cúi viết. Ghi chú: Lành và Đ đều **xa** nhau ≥ 400px. Khung 0 phải có đủ hai nhà, hai biển, hai sổ. |
| **Tờ M** (hai sổ, nước rút) | B2 | Bản kéo xa của Tờ H: `farRoofs10` y 440–500; nhà ông Lành trái, đình phải; **bùn và vũng cạn** trên ngõ (`flood` mỏng y 1190–1290, x 70–420, một mảng teal khắc xuyên, cọc tre `stakes` nghiêng vài cái nhô lên); **ông Lành** quay lưng nhìn vào nhà (`dir=1`, mặt ngoảnh vào trong), **người giữ sổ đình** viết ở đình. Giữa hai nhà: **`dashedGhostArrow`** từ đình hướng về nhà ông Lành, **dừng giữa chừng** (không tới) + `qMark` mảnh ở đầu mũi tên (hình; "Không ai báo"). Hai chip dưới sổ: `Sổ nhà ông Lành: đang ghi` (dưới sổ trái), `Sổ đình: đang ghi` (dưới sổ phải), mỗi chip kèm một `penIcon` nhỏ. |
| **Tờ D3** (hai ngả) | B3 | Ở giữa tranh một ngã ba đường đất (hai nhánh nét đen dày chia từ x≈540,y≈1100 lên trái và lên phải), **nhà ông Lành** thu nhỏ trái (x 80–330), **đình** thu nhỏ phải (x 650–900). Dân làng (`danNonLa`, `danQuaiThao`, `beHaiBui`, s≈0.5) đi **thành hai nhóm**: nhóm trái ~3 người, nhóm phải ~3 người, đều thong thả, không ai nhìn sang bên kia. Dải đất vàng y 1230–1290. Không nước, không đỏ thêm ngoài khăn/yếm của dân. |
| **Tờ T4** (trả một nơi, vay một nơi) | B4 | Hai nửa trên một tranh: **nửa phải = đình** (`roofDinh` x 560–900, mái y 470–620), **nửa trái = nhà ông Lành** (`roofHouse` x 60–400). Giữa là con đường nét đứt y≈1215. **Bác Thiết** (`bacThiet`, s≈0.7, khăn đỏ, tạp dề vàng) xuất hiện **hai lần theo thời gian** (không đồng thời): lần 1 ở đình đặt `thungThoc` lên bệ cạnh người giữ sổ đình (cx≈700), lần 2 ở nhà ông Lành (cx≈230) ký vay. Mỗi sổ (`thickBook` trên bệ y 700–820) có vạch: sổ đình **+1 vạch** khi Thiết trả, sổ ông Lành **+1 vạch** khi vay (vạch mới in nét đậm hơn). Mũi tên bước chân (chấm) nối hai chỗ. |
| **Tờ S5** (hai con số) | B5 | Hai trang sổ mở (`pageOpen` thu nhỏ hoặc `bookOpen` hai bìa), cạnh nhau: trái = sổ nhà ông Lành (x 90–470, y 520–1000), phải = sổ đình (x 530–900). Mỗi trang có dòng `Bác Thiết` (serif 700 44px) rồi một ô lớn cho "con số": **ô là bó vạch** (`tally`, trái 4 vạch, phải 7 vạch, vạch nét 7px), **không có chữ số**. Hai ô phồng to dần (scale 0.8 → 1.25, 3 bước 8 fps). **Vòng đỏ** (`dashedBracket` kín) khoanh cả hai ô ở cuối. Không nhân vật. |
| **Tờ V** (bầu) | B6 (a, b, c, e) | Mái đình (`roofDinh`, x 120–880, mái y 440–580, thấp, chỉ trang trí). Chiếu cói `matWeave` x 90–900, y 1120–1200. **Năm người giữ sổ** đứng sau chiếu, hàng ngang, chân y≈1115, s≈0.60, cx: **Lành 150, nhà thứ tư 320, người đình 490, nhà cụ Bá 660, nhà thứ năm 830**. Mỗi người **ôm một `thinBook`** (bìa teal) ở ngực (nhà thứ năm cầm bên hông). Trên đầu **người đình** và **ông Lành**: hàng **ba ô `phieuRow`** (y 640–700, mỗi ô 28×60). Vùng y 640–830 phía trên đầu còn trống cho `soSanh` (một cái hiện tại một thời điểm, w≈330). Chip y 840–930. Dải đất vàng hẹp ở y 1230–1290 (dưới chiếu). Cam không có mặt trong Tờ V. |
| **Tờ V2** (trả trang) | B6 (d) | Cắt sang khung gần hơn: **ông Lành** trái (`ongLanh`, s≈0.85, cx≈200, chân y≈1250); **sổ Khoá 2** lớn ở giữa trên giá (`soKhoa`, `thickBook` phóng 1.2, x 400–700, y 520–780) có ấn đỏ; **người giữ sổ đình** đứng sau sổ (`giuSoDinh`, s≈0.7, cx≈550, đầu y≈800… chân y≈1100); **Cam** (`drawCourier('cam', …, 'run'/'stand')`, s≈0.9) bên phải cx≈780 đẩy một **`trangKhoa`** ("Khoá 1") trên mặt đất về phía ông Lành; trang dừng tại x≈400 (cách Cam ≥ 380, cách Lành ≥ 190). Cam–ông Lành **≥ 300px** ở mọi thời điểm (kiểm đỏ-gần-đỏ). Dải đất y 1230–1290. |
| **Tờ D12** (mặt sau) | B7–B13 | Xem mục "Mặt sau". |
| **Tờ K14** (câu kết) | B14 | Chiếu cói `matWeave` x 100–880, y 1040–1130 trên dải đất. **Năm cuốn sổ** nằm trên chiếu hàng ngang (x 190, 365, 540, 715, 880): bốn cuốn `thinBook` (270→200 rộng) + **cuốn giữa lớn nhất** (`soKhoa`, nhãn `Khoá 2`, ấn đỏ). Sau chiếu **năm người giữ sổ** đứng nhỏ (s≈0.5, chân y≈1030, cx 190/365/540/715/880, khớp sổ của họ); **người giữ sổ đình ở giữa**, tay chỉ vào sổ Khoá 2. Cartouche đỏ son y 1120–1330 (hai dòng). **Con dấu đỏ** đóng góc trái-trên x≈180, y≈330. |
| **Tờ F12** (teaser) | B15 | Xem mục "Teaser" bên dưới. |

### Teaser (Tờ F12) — phải thấy rõ xóm Đông, xóm Chợ và đường bị nước cắt
Bố cục ngang **một con đường đất chạy từ trái sang phải, bị một dải nước chảy xiết cắt ngang ở giữa** (khớp ds13: kho ở xóm Đông, quầy bà Hai ở xóm Chợ, nối bằng một con đường đất).
- **Xóm Đông (trái):** `khoLuong` x 70–390, mái y 520–690 (rộng 320px, **giấy trắng + gờ nóc đỏ**, tường ván nét đen, ba bao thóc nét đen cạnh cửa); bảng gỗ nhỏ `xóm Đông` (`signBoard10`, y 460–530, x 110–340… nếu chật thì dưới mái y 700–770).
- **Xóm Chợ (phải):** `quayCho` x 650–900 (mái hiên sọc đen/giấy + một dải đỏ mảnh, mái y 560–700; thúng gạo trên quầy), bảng `xóm Chợ` cùng cỡ.
- **Đường & nước:** đường đất = dải nét đen dày + dải đất vàng hẹp y 1180–1290 (hai đoạn trái x 70–430 và phải x 660–900, **mép bờ vỡ nhìn thấy**); **dòng nước** `dongChay` dải dọc x 430–660 từ y 760 xuống y 1290 (cao ≥ 500px, rộng 230px), `flood` 12 fps, ba chevron nét đen chỉ hướng chảy (xuống); sóng xô lên hai bờ. **Không** cầu, **không** đò.
- **Cam** (`drawCourier('cam', …, 'stand')`, **s≈0.95**, cx≈270, chân y≈1270, khăn đỏ ≈ y 880–960) đứng **bờ trái, trước giấy trắng**, quay mặt về phía nước, **hai tay dang ra / ngó sang bên kia** (bất lực); tay cầm `receipt`. Không vật đỏ khác trong 150px quanh đầu Cam (mái kho có gờ đỏ cách ≥ 250px; kho đẩy lên cao). **Không** bà Hai và Cam cùng khung (bà Hai không vẽ).
- Cam ở teaser là **thêm so với cột Visual của script** (script chỉ ghi con đường bị nước cắt); không thêm lời hay nghĩa mới, ds13 beat 3 có đúng hình Cam "đứng bên này, bất lực" (xem "Điểm chưa chắc" #7).

## Beats

Cột "Thời gian" = mốc VO. "Biến" là khoá trong bảng biến cuối file. Mọi mốc ≈ trong nhịp là ước theo số âm tiết.

### Mặt trước — chuyện làng

| Beat | Thời gian | Visual | Chuyển động / camera | Text overlay (biến) | Vị trí | Âm thanh |
|---|---|---|---|---|---|---|
| **B1 hook** | 0.00–2.80 | **Tờ H.** Tắt tiếng vẫn hiểu: **hai nhà, hai sổ, hai biển "Sổ chính", hai ấn đỏ**; ông Lành giũ sổ cũ cầm bút lông ở trái; người giữ sổ đình viết ở phải. Khung 0 đã có đủ hai nhà, hai biển, hai sổ để thumbnail đọc được. | Khung 0 có nét đen; khối màu vào 0.0–0.5s (ba cụm: nhà trái, nhà phải, sổ). Camera đẩy chậm 100→104% vào khoảng giữa hai sổ. ≈0.3–1.0 ông Lành giũ sổ (giọt nước văng 3 pha 8 fps); ≈1.0–1.8 (lúc "cầm bút lên") ông giơ `penIcon`; ≈1.6–2.4 (lúc "hai sổ chính") hai ấn **đóng** lần lượt (trái ≈1.7, phải ≈2.0, scale 1.35→1). Ba chuyển động ngắn trong 2.8s: ngoại lệ hook. | Plaque `hook_text` rơi ≈0.15: "HAI SỔ CHÍNH"; hai biển `book_main` ("Sổ chính"); phụ đề `sub_b1` 0.00–2.88. **Điểm đỏ: hai ấn trên hai sổ (từ ≈1.7).** | Plaque y 260–420; hai biển y 660–740; hai sổ y 770–880; Lành cx≈240; người đình cx≈730; phụ đề y 1340–1460 | Mở im lặng 0.0–0.1 rồi một nốt đàn tranh; giũ sổ (foley nước/giấy); bút lông "sột"; ấn đóng: woodblock thump (**không mõ**). |
| **B2** | 3.10–6.70 | **Tờ M.** Sau lụt: bùn ngõ, nước rút; hai cuốn sổ đang **ghi**, mỗi bên một người; **mũi tên báo tin nét đứt** từ đình hướng ngõ ông Lành **dừng giữa chừng**, ông Lành quay lưng với đình. | Cắt từ B1 trong gap 2.80–3.10. ≈3.20 cartouche `village_head`; ≈3.9–5.0 (lúc "hai nghìn người") `farRoofs10` in dần (không đếm); ≈5.0–5.9 (lúc "Không ai báo ông Lành") `dashedGhostArrow` vẽ từ đình, dừng giữa chừng ≈5.6, `qMark` ≈5.8; ≈5.9–6.6 (lúc "sổ chính giờ ở đình") hai chip `ledger_a`, `ledger_b` in lần lượt (≈6.0, ≈6.3), hai bút nhỏ dập 2 bước. Giữ tableau ≥0.4s tới 6.70. | Cartouche `village_head` ("LÀNG ĐÌNH SINH" Alfa 64 + "2.000 người" serif 44); chip `ledger_a` ("Sổ nhà ông Lành: đang ghi"), `ledger_b` ("Sổ đình: đang ghi"); phụ đề `sub_b2a` 3.10–4.95, `sub_b2b` 5.03–6.78. **Điểm đỏ: dấu "?" ở đầu mũi tên đứt (từ ≈5.8)** (hai ấn hook giữ nhưng nhỏ lại, đã nằm ở nền). | Cartouche y 260–420; mái xa y 440–500; sổ y 700–840; mũi tên y≈760 x 420–600; chip y 960–1100 (hai chip xếp dọc nếu chật) | Gió luỹ tre; nước nhỏ giọt (bùn); đàn tranh ostinato nhẹ; giấy khi mũi tên vẽ; "cộp" nhẹ khi "?" hiện. |
| **B3** | 7.00–8.60 | **Tờ D3.** Dân làng chia **hai ngả**: ba người về nhà ông Lành, ba người vào đình; thong thả, không ai để ý nhau. | Cắt trong gap 6.70–7.00 (wash 0.25s). Nhịp rất ngắn 1.6s: ≈7.05 plaque; ≈7.2–8.2 hai nhóm bước ra hai phía (8 fps, 3 bước); giữ ≥0.3s tới 8.60. Một chuyển động. | Plaque `day1_head` ("NGÀY 1" + "chẳng ai để ý"); phụ đề `sub_b3` 7.00–8.68 | Plaque y 260–420; ngã ba y 1100–1230; nhóm trái x 100–360, nhóm phải x 680–900 | Bước chân nhẹ; tiếng chợ xa; đàn tranh nốt lơ lửng. |
| **B4** | 8.90–12.26 | **Tờ T4.** Hai nửa: **ở đình** bác Thiết đặt **thúng thóc** (trả nợ), người giữ sổ đình ghi **thêm một vạch**; **ở nhà ông Lành** bác Thiết **ký vay**, ông Lành ghi **thêm một vạch**. Hai sổ giờ khác nhau (mỗi sổ một dòng riêng). | Cắt trong gap 8.60–8.90. **4a (8.90–10.65, "bác Thiết trả nợ ở đình"):** ≈9.0 plaque `day3_head`; ≈9.1–10.0 Thiết bước tới đình, đặt thúng (2 bước), ≈10.2 vạch mới in vào sổ đình. **4b (10.75–12.26, "vay thêm ở nhà ông Lành"):** ≈10.9–11.5 Thiết (cùng dáng, đã dời sang trái, hoặc cắt bằng wash 0.1s) tới nhà ông Lành; ≈11.8 vạch mới in vào sổ ông Lành. Giữ cả hai sổ cùng lúc ≥0.4s cuối nhịp. **Dày** (3.36s, hai cảnh): xem #8. | Plaque `day3_head` ("NGÀY 3" + "trả một nơi, vay một nơi"); phụ đề `sub_b4a` 8.90–10.65, `sub_b4b` 10.73–12.34. Không điểm đỏ thêm ngoài khăn Thiết (nhân vật) và hai ấn đã nằm nền. | Plaque y 260–420; mái y 470–620; sổ y 700–820; Thiết cx≈700 rồi cx≈230, chân y≈1250 | Thúng đặt (gỗ + thóc xào xạc); bút lông; hai tick vạch (woodblock). |
| **B5** | 12.56–15.04 | **Tờ S5.** Hai trang sổ mở cạnh nhau, **cùng dòng "Bác Thiết"**, mỗi trang một **ô số khác nhau** (bó 4 vạch và bó 7 vạch) **phồng to dần**; vòng đỏ khoanh cả hai. | Cắt trong gap 12.26–12.56. ≈12.65 plaque; ≈12.8–13.6 hai trang in; ≈13.7–14.4 (lúc "mỗi sổ một số") hai ô số phồng 3 bước (scale 0.8→1.25, ≈13.8, 14.1, 14.4); ≈14.5 vòng đỏ vẽ quanh cả hai. Giữ ≥0.4s tới 15.04. | Plaque `day10_head` ("NGÀY 10" + "hai sổ, hai con số"); chữ trên trang `owe_row` ("Bác Thiết"); phụ đề `sub_b5` 12.56–15.12. **Điểm đỏ: vòng khoanh hai ô số (từ ≈14.5).** | Plaque y 260–420; trang trái x 90–470, trang phải x 530–900, y 520–1000; vòng đỏ ôm cả y 700–960 | Giấy; hai tick "cộp" trầm lúc phồng; đàn tranh nốt chưa giải. |
| **B6** | 15.34–30.20 | **Tờ V rồi Tờ V2.** **Năm người giữ sổ** đứng sau chiếu, mỗi người ôm một sổ. **Người giữ sổ đình** tự bầu mình (phiếu 1/3), hai người ở nhà cụ Bá và nhà thứ năm giở sổ so, thấy sổ đình **không thiếu** → giơ tay (3/3, "đủ ba"). **Ông Lành** đứng lên xin với sổ cũ, tự bầu mình (phiếu 1/3 của ông), **nhà thứ tư** giở sổ so, thấy sổ ông Lành **thiếu hơn sổ mình** → **lắc đầu, tay hạ**. Rồi sổ đình đóng ấn, bìa **"Khoá 2"**; **Cam** trả trang **"Khoá 1"** cho ông Lành; cuối nhịp ba ô phiếu chờ + đồng hồ cát. Xem "Bảng kiểm lá phiếu". | Wash trong gap 15.04–15.34. **6a (15.34–20.0):** ≈15.45 plaque; ≈15.5–16.6 năm người in lần lượt từ trái sang phải (mỗi người 0.2s), ≈17.0 / ≈17.9 / ≈18.8 vòng nét chấm (`dottedRing`) + biểu tượng nhà (bút / mái đình / cây) hiện trên Lành / người đình / nhà cụ Bá (lúc VO nhắc "ông Lành, người ở đình, nhà cụ Bá"); ≈19.4 và ≈19.8 hai vòng chấm trống cho "hai nhà nữa". **6b (20.1–22.8):** ≈20.2 chip `rule_a`; ≈20.6 người đình giơ tay (phiếu 1/3 tô đặc, tick); ≈21.0–21.6 `soSanh` hiện trên người nhà cụ Bá (5 vạch / 5 vạch, ✓) rồi người này giơ tay, phiếu 2/3 ≈21.9; ≈22.0–22.5 `soSanh` hiện trên nhà thứ năm (5 / 5, ✓), giơ tay, phiếu 3/3 ≈22.7 → ô phiếu viền đậm "đủ". **6c (22.9–24.95):** ≈22.95 chip `rule_b`; ≈23.0 ông Lành đứng lên (pose `raise`), giơ sổ cũ, tự giơ tay: phiếu 1/3 của ông tô ≈23.3; ≈23.5–24.2 `soSanh` hiện trên nhà thứ tư (**5 vạch / 3 vạch**, ✕); ≈24.3 nhà thứ tư lắc đầu 3 pha, tay hạ; hai ô phiếu còn lại của ông Lành **vẫn rỗng**. **6d (25.05–28.4):** cắt sang **Tờ V2** ≈25.0 (wash 0.15s); ≈25.2 ấn **đóng** lên sổ đình, dải nhãn `Khoá 2` in ≈25.6 (lúc "ghi số khoá mới"); ≈26.4 Cam vào từ phải (chạy 8 fps), đẩy `trangKhoa` (tab `Khoá 1`) ≈26.9 (lúc "trang mang khoá cũ"), trang trượt về phía ông Lành ≈27.4; gạch chéo đỏ trên trang ≈27.8; chip `rule_return` in ≈27.9. **6e (28.5–30.2):** cắt về **Tờ V** (wash 0.15s); ≈28.6 ba ô phiếu trên đầu người đình hiện rỗng một lần, `hourglass` (sand 3→1) cạnh ô phiếu, từng phiếu tô lại chậm (≈29.0, 29.5, 29.9) = chờ đủ ba; chip `rule_cost` ≈29.1. Giữ khung kết ≥0.2s; làm mờ hình xuyên qua khi lật (từ 30.14). **Dày** (14.86s, năm đoạn, hai bố cục, 6 nhân vật): xem #9. | Plaque `rule_head` ("5 NGƯỜI GIỮ SỔ" + "cần 3/5 phiếu"); chip `rule_a` (`5 người giữ sổ · cần 3/5 phiếu` — dùng khi plaque đã nói đủ thì bỏ chip), `rule_b` ("sổ thiếu dòng → không bầu", serif italic 44), nhãn bìa `book_term2` ("Khoá 2"), tab `page_term1` ("Khoá 1"), chip `rule_return` ("trang "Khoá 1" → trả về"), chip `rule_cost` ("Giá: chờ đủ phiếu"); phụ đề `sub_b6a1`…`sub_b6e` (bảng phụ đề). **Phụ đề, chip, plaque không chồng nhau.** **Điểm đỏ:** 6a–6c = bàn tay giơ của người đang bầu **không đỏ** (giấy trắng), điểm đỏ là **ấn trên sổ đình (từ ≈25.2)**; 6d = ấn + gạch chéo đỏ trên trang `Khoá 1` (thay chỗ ấn) — chỉ một điểm đỏ tại mỗi thời điểm ngoài khăn Cam. | Plaque y 255–420; mái y 440–580; ô phiếu y 640–700 (trên đầu người đình x≈490 và ông Lành x≈150); `soSanh` y 650–830 giữa đầu và ô phiếu (tâm theo người bầu, kẹp trong x 100–900); chip y 840–930; năm người chân y≈1115; chiếu y 1120–1200; V2: sổ Khoá 2 y 520–780, Lành cx≈200, Cam cx≈780; phụ đề y 1340–1460 | Gió lá đa; chiếu sột soạt; tick phiếu (woodblock, **không mõ**); bước chân; ấn đóng thump; Cam chạy bước nhỏ; đàn tranh chậm lại ở 6e; nước nhỏ ở mép trái (bùn). |

### Mặt sau (Engineering)

B7–B13 là **một tờ mặt sau (Tờ D12)**, sơ đồ đổi dần theo khái niệm. Giấy dó trơn, ấm, sợi dài, không điệp; **tableau B6 (Tờ V thu nhỏ: mái đình + năm người)** mờ xuyên qua (~8% multiply, phản chiếu) ở đầu B7 rồi mờ hẳn trước B8 (sau 34.3s) — **chữ biển, chip, nhãn mặt trước không xuyên qua**. Nét đen + chàm, **một điểm nhấn đỏ duy nhất tại mỗi thời điểm** (liệt kê theo nhịp). Hình làng (nhà ông Lành, đình) thu nhỏ thành biểu tượng (`miniHouse`) cạnh nhãn kỹ thuật, nét chàm không tô màu. **Không số liệu thời gian ("giây", "ms", "buổi"), không tên sản phẩm.** Mọi "dòng ghi" là **vạch**.

Bố cục chung Tờ D12:

```
y 255-420   [ plaque: SPLIT BRAIN / QUORUM / (giữ) / CONSENSUS / TERM / GIÁ / KHÁC VỚI LÀNG ]
y 440-520   khu biểu tượng nhà (B7) / vương miện (B10) / ✓ ✕ (B10)
y 520-830   sơ đồ chính: B7 hai ô Primary · B8-B9 năm chấm (y≈650) · B10/B13 năm ô máy (y 600-820) · B11 hai ô gửi + hàng rào + ô nhận · B12 năm chấm
y 840-1130  chip / chú thích (tối đa 3 dòng, 44px)
y 1340-1460 Phụ đề
```

```mermaid
flowchart TB
  subgraph B7["B7 split brain"]
    P1["Primary (nhà ông Lành) + mũi tên ghi"] -. "mạng đứt (// ĐỎ)" .- P2["Primary (đình) + mũi tên ghi"]
  end
  subgraph B8["B8 quorum"]
    D["5 chấm: 3 tô đặc (VÒNG ĐỎ) · chip 5 → 3"]
  end
  subgraph B9["B9 giao nhau"]
    R1["vòng A: chấm 1-2-3"] --- S9["chấm 3 (ĐỎ) chung"] --- R2["vòng B: chấm 3-4-5"]
    S9 --> C1["1 phiếu -> chỉ 1 ứng viên (mũi tên 2 bị gạch)"]
  end
  subgraph B10["B10 consensus / Raft"]
    M1["10a: M1 Leader (vương miện ĐỎ), 3 dấu ✓ gồm tự bầu"] --> M10b["10b: M4 ứng viên log ngắn: tự ✓, M5 ✓, M1-M3 ✕ (ĐỎ)"]
  end
  subgraph B11["B11 term / fencing"]
    O["Primary cũ (term 1) -> hàng rào ✕ ĐỎ"] --> R["ô nhận (mắt soi term)"]
    L["Leader (term 2)"] -->|"qua"| R
  end
  subgraph B12["B12 giá"]
    F["5 chấm, 3 tắt, 2 mờ; mũi tên ghi khựng, ✕ ĐỎ"]
  end
  subgraph B13["B13 khác với làng"]
    W["dòng mực: Leader -> ô 2 -> ô 3, ngoặc ĐỎ ôm 3/5, dấu xong; ô 4, 5 chưa có"]
  end
  B7 --> B8 --> B9 --> B10 --> B11 --> B12 --> B13
```

Quy tắc vẽ ô máy: dùng `ledgerBox` cho hai ô `Primary` ở B7 (w≈290), và `nodeBox` (mới, w≈140, h≈220, gáy teal, N vạch) cho năm ô ở B10/B13. Chấm bầu = `voteDot` (rỗng / đặc / đỏ). Mọi mũi tên một chiều (`arrow10`). Không vẽ nhiều hơn 8 khối mỗi khung. **Không** vẽ witness, STONITH, "primary cũ vẫn sống" ngoài đúng chỗ script nói (B11), không vẽ cơ chế hợp nhất dữ liệu đã lệch, không vẽ "CP/AP".

| Beat | Thời gian | Visual | Chuyển động / camera | Text overlay (biến) | Vị trí | Âm thanh |
|---|---|---|---|---|---|---|
| **B7** (split brain) | 30.50–34.34 | Tableau B6 **lật** sang mặt sau, mờ xuyên qua. Trên giấy dó: **hai ô `Primary` cùng "sáng"** (mỗi ô một vương miện ba chấm nhỏ), ô trái có biểu tượng nhà ông Lành, ô phải biểu tượng đình; **mỗi ô có một nhóm mũi tên ghi** (2 mũi tên + bút lông, mỗi ô +1 vạch); **đường nối giữa hai ô đứt** (đầu răng cưa) với hai vạch chéo đỏ `//`. | **Mõ ở 30.32** (trong gap 30.20–30.50). Lật 2D: collapse 30.14–30.32, mở mặt sau 30.34–30.64. Plaque `sb_head` rơi ≈30.95, ấn đóng ≈31.25. ≈31.0–31.9 (lúc "Trong hệ thống, chuyện hai nơi") hai ô in lần lượt (trái ≈31.2, phải ≈31.5); ≈32.1 (lúc "cùng tưởng mình là chính") hai vương miện hiện đồng thời; mũi tên ghi vào hai ô ≈32.5, vạch +1 mỗi ô ≈32.9; ≈33.2 đường nối **đứt**, `//` đỏ vẽ ≈33.4; ≈33.7–34.2 (lúc "split brain") chip `sb_b` in. Giữ ≥0.1s tới 34.34. | Plaque `sb_head` ("SPLIT BRAIN"); chip `sb_a` ("hai nơi cùng tưởng mình là chính"); chip `sb_b` ("hay xảy ra khi mạng bị chia cắt", serif italic); nhãn `primary_label` ×2. Phụ đề `sub_b7a` 30.50–33.30, `sub_b7b` 33.38–34.42. **Điểm đỏ: `//` trên đường nối đứt (từ ≈33.4).** | Plaque y 255–400; biểu tượng nhà y 440–510 (cx 255, 745); ô trái x 110–400, ô phải x 600–890, y 520–760; đường nối y≈640, x 400–600; mũi tên ghi + bút y 780–900; chip y 930–1120 | **Mõ (gỗ khô, 1 tiếng)**; giấy lật; ấn đóng; đàn tranh ngừng 0.3s rồi vào nốt nghiêm hơn ("giải thích thẳng"); vương miện hiện: tick nhẹ; `//` đỏ: "cộp" trầm. |
| **B8** (quorum) | 34.64–38.88 | Wash đổi sơ đồ trong gap 34.34–34.64. **Năm chấm bầu** hàng ngang (`voteDot`, r 46). Khi VO nói "Năm thì cần ba": **ba chấm tô đặc**, vòng đỏ ôm ba chấm đó. | ≈34.75 plaque `quorum_head`; ≈34.9–36.2 (lúc "Cách chống: đa số") năm chấm in lần lượt (mỗi 0.2s); ≈36.3–37.6 (lúc "quorum — ở đây là quá nửa số phiếu") chip `quorum_a` in ≈36.4; ≈37.9 / 38.2 / 38.5 (lúc "Năm thì cần ba") ba chấm đầu tô đặc lần lượt (tick); ≈38.6 vòng đỏ vẽ, chip `quorum_b` in. Giữ ≥0.25s tới 38.88. | Plaque `quorum_head` ("QUORUM" Alfa 64); chip `quorum_a` ("đa số (quorum) = quá nửa", mono + serif 44); chip `quorum_b` ("5 → 3", mono 64 to); phụ đề `sub_b8a` 34.64–37.9, `sub_b8b` 37.98–38.96. **Điểm đỏ: vòng khoanh ba chấm đặc (từ ≈38.6).** | Plaque y 255–400; năm chấm cx 160/320/480/640/800, y≈650; chip `quorum_a` y 780–870; `quorum_b` y 900–1010 | Từng chấm in: tick woodblock; vòng đỏ: "cộp" trầm; đàn tranh nốt chọn. |
| **B9** (giao nhau) | 39.18–45.42 | Giữ năm chấm. **Hai vòng** (chàm) mỗi vòng ôm 3 chấm, **chồng lên nhau ở chấm giữa** (chấm 3 chuyển **đỏ**). Rồi chấm đỏ đó giữ **một phiếu tre**; hai mũi tên đi từ phiếu tới hai ô ứng viên nhỏ bên dưới: mũi tên 1 ✓, mũi tên 2 **bị gạch** (một phiếu chỉ cho một nơi). | Wash nhẹ trong gap 38.88–39.18 (giữ năm chấm, chỉ đổi plaque). plaque `quorum_head` giữ nguyên. **9a (39.18–42.3, "Hai nhóm quá nửa luôn có ít nhất một người chung."):** ≈39.7 vòng A in, ≈40.4 vòng B in, ≈41.2 chấm 3 chuyển đỏ, chip `overlap` in ≈41.4. **9b (42.4–45.42, "Mỗi người chỉ bầu một lần mỗi khoá — nên mỗi khoá có nhiều nhất một chủ."):** ≈42.5 hai ô ứng viên nhỏ in (x 200–340, 620–760, y 900–1020); ≈42.9 phiếu hiện trên chấm 3; ≈43.3 mũi tên 1 tới ô trái (✓); ≈43.9 mũi tên 2 tới ô phải vẽ rồi **gạch ✕** ≈44.3; chip `one_per_term` in ≈44.4. Giữ ≥0.5s tới 45.42. **Dày** (6.24s, hai đoạn): xem #10. | Plaque giữ nguyên `quorum_head` ("QUORUM", không đổi plaque, không thêm chữ ngoài script); chip `overlap` ("Hai vòng 3/5 chồng nhau → luôn chung ≥ 1", 2 dòng); chip `one_per_term` ("1 khoá → tối đa 1 chủ", mono + serif); phụ đề `sub_b9a` 39.18–42.3, `sub_b9b` 42.38–44.0, `sub_b9c` 44.08–45.5. **Điểm đỏ: chấm chung ở giữa (từ ≈41.2, giữ tới hết nhịp).** | Plaque y 255–400; chấm y≈650; vòng A x 90–560, vòng B x 400–870, y 560–740; ô ứng viên y 900–1020; chip `overlap` y 780–880, `one_per_term` y 1040–1130 | Vòng in: nét sột; chấm đỏ: "cộp" trầm; phiếu: tick; ✕: tiếng gỗ chặn nhẹ. |
| **B10** (consensus, Raft) | 45.72–52.76 | **10a:** năm ô máy `nodeBox` (log 5/5/5/3/3 vạch); **M1 sáng thành `Leader`** (vương miện đỏ + nhãn), **ba dấu ✓** (một ✓ của chính M1, hai ✓ từ M2 và M3) — **không có ô thứ sáu**. **10b** (vòng bầu khác): M4 (log 3 vạch) viền nét đứt đậm, **tự ✓ cho mình**, xin phiếu từ M1, M2, M3, M5: M5 (log 3) ✓, **M1, M2, M3 (log 5 dài hơn) trả ✕** (ba ✕ đỏ); M4 không thành Leader. Xem "Bảng kiểm lá phiếu". | Wash đổi sơ đồ trong gap 45.42–45.72. ≈45.85 plaque `cons_head`. **10a (45.72–48.9):** ≈46.0–46.8 năm ô in; ≈47.0 / 47.4 / 47.8 ba ✓ hiện lần lượt (tự bầu → M2 → M3); ≈48.1 vương miện + nhãn `Leader` hiện trên M1 (lúc "consensus"); ≈48.4 dòng phụ plaque "đồng thuận". **10b (49.0–52.76):** wash 0.2s ≈48.9–49.1 (✓ và vương miện tắt); ≈49.2 M4 viền đứt đậm; ≈49.4 chip `raft_a`; ≈49.7 M4 tự ✓; ≈50.1–51.0 bốn mũi tên xin phiếu từ M4 cong lên đầu M1, M2, M3, M5; ≈51.1 M5 ✓; ≈51.3 / 51.6 / 51.9 ✕ lần lượt trên M1, M2, M3; chip `raft_b` ≈51.6. Giữ ≥0.8s tới 52.76. **Dày** (7.04s, hai vòng bầu): xem #11. | Plaque `cons_head` ("CONSENSUS" + "đồng thuận"); chip `raft_a` ("ví dụ: Raft"); chip `raft_b` ("log thiếu hơn → không bầu", serif italic); nhãn `leader_label` ("Leader"); nhãn `log_label` ("log", mono) trong mỗi ô; phụ đề `sub_b10a` 45.72–48.9, `sub_b10b` 49.0–52.84. **Điểm đỏ:** 10a = vương miện + nhãn `Leader` (từ ≈48.1); 10b = ba ✕ (từ ≈51.3). | Plaque y 255–400; năm ô x 110/270/430/590/750 (w 140), y 600–820; ✓/✕ y 520–580; vương miện y 470–520; nhãn `Leader` y 840–890; chip `raft_a` y 920–990, `raft_b` y 1000–1100 | Ô in: tick; mỗi ✓: tick nhẹ; vương miện: nốt đàn tranh; ✕: "cộp" trầm ×3; wash: giấy. |
| **B11** (term, fencing) | 53.06–58.98 | **Hai ô gửi bên trái:** `Primary cũ` (nhãn `term 1`) và `Leader` (nhãn `term 2`); **ô nhận bên phải** có con mắt `eyeIcon` ở trên ("soi term"). Giữa hai bên là **hàng rào cọc tre** (`stakes`) cao, có một **khe hở** ngang tầm mũi tên của Leader. Mũi tên của Primary cũ **đập vào hàng rào, ✕ đỏ**; mũi tên của Leader **đi qua khe** tới ô nhận. Số `term` trên bìa mini tăng 1 → 2 (mũi tên lên ↑). | Wash đổi sơ đồ trong gap 52.76–53.06. ≈53.2 plaque `term_head`. **11a (53.06–55.9):** ≈53.5–55.3 (lúc "Số khoá chính là term, tăng sau mỗi lần bầu") hai bìa mini `term 1` → `term 2` với mũi tên ↑ giữa (vẽ ≈54.2), `term_up` chip ≈55.0. **11b (56.0–58.98):** ≈56.1 ba ô và hàng rào in; ≈56.3–56.9 (lúc "Nơi nhận soi term") mắt mở, soi số `term 2` trong ô nhận; ≈57.0–57.7 (lúc "lệnh mang term cũ bị từ chối") mũi tên cũ chạy tới hàng rào, **dội lại**, ✕ đỏ ≈57.5; mũi tên Leader chạy qua khe ≈57.7–58.2; ≈58.3–58.9 (lúc "fencing") chip `fencing` in, hàng rào nét dày lên. Giữ ≥0.1s tới 58.98. **Dày** (5.92s): xem #12. | Plaque `term_head` ("TERM" + "số khoá"); nhãn `old_primary` ("Primary cũ (term 1)", 2 dòng), `leader_term` ("Leader (term 2)", 2 dòng); chip `term_up` ("term ↑"); chip `fence_a` ("term cũ → từ chối"); chip `fencing` ("= fencing"); phụ đề `sub_b11a` 53.06–55.9, `sub_b11b` 55.98–59.06. **Điểm đỏ: ✕ trên mũi tên cũ (từ ≈57.5).** | Plaque y 255–400; ô gửi x 110–380, y 520–700 (cũ) và 820–1000 (Leader); hàng rào x≈520 y 500–1010, khe y 880–960; ô nhận x 620–890, y 620–900; mắt y 520–590; chip y 1040–1130 | Mắt mở: tick; mũi tên cũ đập gỗ (woodblock "cộp"); ✕ đỏ: "cộp" trầm; mũi tên qua khe: sột; đàn tranh nốt nặng. |
| **B12** (giá) | 59.28–63.12 | Năm chấm bầu như B8. **Ba chấm tắt** (viền nét đứt, gạch chéo nhỏ ✕ đen); **hai chấm còn lại mờ** (viền mảnh nét đứt). Một mũi tên ghi (bút lông) tới nhóm rồi **dừng khựng**: ba chấm "…" nhấp, ✕ đỏ trên mũi tên. | Wash đổi sơ đồ trong gap 58.98–59.28 (plaque `term_head` tắt trước khi plaque `cost2_head` rơi). ≈59.4 plaque `cost2_head`. **12a (59.4–61.0):** ≈59.5 năm chấm đặc in; ≈60.0 / 60.4 / 60.8 (lúc "mất quá nửa") ba chấm tắt lần lượt; chip `cost2_a` in ≈59.8. **12b (61.1–63.12):** ≈61.3 hai chấm còn lại mờ; ≈61.6–62.4 (lúc "ngừng nhận ghi") mũi tên ghi tới rồi dừng, "…" nhấp 2 bước ≈62.2; ✕ đỏ ≈62.3; chip `cost2_b` in ≈62.4. Giữ ≥0.5s tới 63.12. | Plaque `cost2_head` ("GIÁ"); chip `cost2_a` ("chờ phiếu"); chip `cost2_b` ("mất quá nửa → ngừng ghi"); phụ đề `sub_b12a` 59.28–61.2, `sub_b12b` 61.28–63.2. **Điểm đỏ: ✕ trên mũi tên ghi (từ ≈62.3).** | Plaque y 255–400; chấm cx 160…800, y≈640; mũi tên ghi + bút y 780–920 (x 480); chip y 960–1130 | Từng chấm tắt: tick giảm dần; mũi tên khựng: tiếng gỗ chặn; ✕ đỏ: "cộp" trầm. |
| **B13** (khác với làng) | 63.42–68.54 | Năm ô máy như B10 (log 5/5/5/3/3 → ở đây cho trống vạch, vì đang nói về **một dòng ghi mới**). M1 có vương miện `Leader` (nét chàm, không đỏ). Một **dòng mực** (`inkBar`) xuất hiện trong M1, **chép sang M2** rồi **M3**; ngay khi **đủ ba ô (M1–M3) có dòng ấy**, dấu ✓ hiện (nghĩa "xong"). **M4 và M5 vẫn chưa có dòng** (ô rỗng nét đứt). | Wash đổi sơ đồ trong gap 63.12–63.42. ≈63.55 plaque `differs_head`; ≈63.9 năm ô in (M1 có vương miện); ≈64.6 (lúc "mỗi dòng ghi") dòng mực hiện trong M1 (thump); ≈65.3 (lúc "chép tới") dòng mực đi qua cung nét chàm sang M2 (hiện trong M2 ≈65.6); ≈66.1 sang M3 (hiện ≈66.4); ≈66.7 (lúc "quá nửa số máy") **ngoặc đỏ** `dashedBracket` ôm M1–M3 vẽ; ≈67.4 (lúc "mới tính là xong") ✓ hiện cạnh ngoặc; chip `differs_note` in ≈65.0. Giữ ≥1.0s tới 68.54 (khung cuối: ba ô có dòng, hai ô không). Chuẩn bị lật về: mờ nhẹ hình ≥68.40. **Dày** (5.12s): xem #13. | Plaque `differs_head` ("KHÁC VỚI LÀNG", Alfa 64); chip `differs_note` ("mỗi lần ghi cũng cần quá nửa", 2 dòng); nhãn `leader_label`; phụ đề `sub_b13a` 63.42–65.7, `sub_b13b` 65.78–68.62. **Điểm đỏ: ngoặc quanh M1–M3 (từ ≈66.7).** | Plaque y 255–400; năm ô y 600–820 (như B10); cung nét chàm y 540–600; vương miện y 470–520; ngoặc đỏ x 95–560, y 480–850; ✓ x≈600, y 530; chip y 920–1060 | Dòng mực: thump nhẹ ×3; cung vẽ: giấy; ngoặc đỏ: "cộp" trầm; ✓: tick; đàn tranh nốt chưa giải. |

### Quay lại mặt trước, teaser và đuôi

| Beat | Thời gian | Visual | Chuyển động / camera | Text overlay (biến) | Vị trí | Âm thanh |
|---|---|---|---|---|---|---|
| **B14** (câu kết) | 68.84–72.04 | Mặt trước: **Tờ K14.** **Năm cuốn sổ** trên chiếu, **cuốn giữa bìa "Khoá 2"** lớn nhất có ấn đỏ; sau mỗi cuốn là người giữ sổ của nó, **người giữ sổ đình ở giữa chỉ vào sổ Khoá 2**; **con dấu đỏ** đóng góc trái-trên. | Lật ngược 2D: collapse 68.48–68.66, mở mặt trước 68.68–68.98. Khoá khung. Cartouche đỏ son in dòng 1 "Hai người cùng làm chủ một cuốn sổ" ≈69.05, dòng 2 "thì cuốn sổ không còn chủ." ≈70.55 trong cùng cartouche; năm sổ in lần lượt từ ngoài vào giữa (≈69.1–69.9), sổ giữa sáng nhất ≈70.0; ấn đóng góc ≈71.2 (scale 1.35→1). Giữ cartouche tới 72.00, fade ngay trước nhịp 15. | `closing_line` cartouche đỏ son 44px (2 dòng), làm **phụ đề thay thế** cho nhịp này; nhãn `book_term2` ("Khoá 2") trên bìa sổ giữa | Cartouche y 1120–1330, x 100–900 (**cách phụ đề y 1340 ≥10px**); tranh y 450–1080; ấn x≈180, y≈330 | Đàn tranh giai điệu đầy; ấn đóng thump + giấy dính; sáo kéo dài; wash giấy. |
| **B15 teaser** | 72.34–75.06 | **Tờ F12.** Ngang một con đường đất: **xóm Đông bên trái (kho lương), xóm Chợ bên phải (quầy chợ), dòng nước xiết cắt ngang đường ở giữa**; Cam đứng bờ trái, to, nhìn sang bên kia. | Trượt phải→trái 0.25s trong gap 72.04–72.34. ≈72.45 plaque `next_ep`; ≈72.6 kho + quầy + đường **liền** + Cam in; ≈73.8–74.6 (lúc "bị nước cắt") nước trào từ đáy, cắt đường 3 bước (12 fps ≈73.9, 74.2, 74.5), bờ vỡ; ≈74.6 Cam dang tay, ngoái nhìn sang bên kia (2 bước). Khung cuối giữ ≥0.5s đến 75.06 (Cam rõ nhất ở khung cuối). Tối đa 3 chuyển động. | Plaque `next_ep` ("TẬP SAU" + "Đường đứt giữa hai xóm"); bảng `hamlet_east` ("xóm Đông"), `hamlet_market` ("xóm Chợ"); phụ đề `sub_b15` 72.34–75.14 | Plaque y 260–420; kho x 70–390 (mái y 520–690); quầy x 650–900 (mái y 560–700); nước x 430–660, y 760–1290; Cam cx≈270, chân y≈1270, khăn y≈880–960; phụ đề y 1340–1460 | Nhạc hẫng: sáo kết ở nốt chưa giải; nước xiết (foley, tăng dần); giấy; im dần. |
| **Khoảng lặng / wash** | 75.06–75.66 | Tranh B15 **rút về giấy trắng**. | 75.10–75.60 wash (8 fps): mảng màu rút dần, còn nét đen mờ rồi giấy trắng. Phụ đề `sub_b15` tắt 75.14. Nhạc nhỏ dần, nốt sáo tắt. | — | — | Im lặng gần như hoàn toàn 75.45–75.66. |
| **B16 outro + đuôi** | **75.66–77.98** (VO outro) → hình hết **80.22** (frame 1925) | Giấy trắng, **con ấn đỏ** giữa khung kèm **plaque miễn trừ** (2 dòng: `disclaimer_fiction`, `disclaimer_tts`) hiện **cùng lúc câu outro được đọc**; phụ đề cháy hiện nguyên văn câu outro ở vị trí phụ đề chuẩn. | Ấn đóng giữa khung (scale 1.35→1) 0–0.2s sau start outro; plaque reveal 0.35s từ **đúng start outro (75.66)**; giữ tĩnh tới hết đuôi (≥3s). Nhạc: một nốt đàn tranh ngân ≈ +0.36s sau start (thấp hơn VO ~10 dB), tắt dần, **im lặng ~0.7s cuối**. Phụ đề `sub_outro` in tại start outro (reveal 0.2s), giữ tới outro hết + 0.1s (78.08) rồi fade. Sau khi outro đọc xong còn 2.24s (≥0.8s yêu cầu). | `disclaimer_fiction` + `disclaimer_tts` (hai dòng trong một plaque nhỏ, 44px); `sub_outro` (= `outro_line`) | Ấn y≈760 (cao ≈110px); plaque y 950–1130, x 100–900; phụ đề y 1340–1460 (**không chạm plaque**) | Một nốt đàn tranh ngân, VO outro, sau đó im lặng hoàn toàn. |

## Phụ đề: nguyên văn từng mẩu

Nguyên văn lấy từ `text` trong `vo.json` (khớp script v2.2 từng ký tự), chỉ cắt ở dấu câu hoặc ranh giới câu. Mốc ≈ ước theo số âm tiết; chuẩn hoá bằng căn mốc từ audio trước khi khoá. **Mọi mẩu ≤ 66 ký tự, ≤ 2 dòng** ở 44px.

| Id | ≈ Bắt đầu–kết thúc (s) | Nội dung |
|---|---|---|
| `sub_b1` | 0.00–2.88 | Ông Lành về nhà, cầm bút lên — và làng có hai sổ chính. |
| `sub_b2a` | 3.10–4.95 | Làng Đình Sinh, hai nghìn người. |
| `sub_b2b` | 5.03–6.78 | Không ai báo ông Lành: sổ chính giờ ở đình. |
| `sub_b3` | 7.00–8.68 | Ngày đầu: chẳng ai để ý. |
| `sub_b4a` | 8.90–10.65 | Ngày thứ ba: bác Thiết trả nợ ở đình, |
| `sub_b4b` | 10.73–12.34 | vay thêm ở nhà ông Lành. |
| `sub_b5` | 12.56–15.12 | Ngày thứ mười: nợ bác Thiết, mỗi sổ một số. |
| `sub_b6a1` | 15.34–17.65 | Làng giữ năm bản sổ, năm người giữ — |
| `sub_b6a2` | 17.73–20.05 | ông Lành, người ở đình, nhà cụ Bá, và hai nhà nữa. |
| `sub_b6b` | 20.13–22.85 | Muốn làm sổ chính, phải được ba trong năm người bầu. |
| `sub_b6c` | 22.93–24.98 | Sổ ai thiếu dòng hơn sổ mình thì không bầu. |
| `sub_b6d1` | 25.06–26.95 | Mỗi lần bầu, bìa sổ ghi số khoá mới; |
| `sub_b6d2` | 27.03–28.45 | trang mang khoá cũ bị trả về. |
| `sub_b6e` | 28.53–30.28 | Cái giá: phải chờ đủ ba phiếu. |
| `sub_b7a` | 30.50–33.30 | Trong hệ thống, chuyện hai nơi cùng tưởng mình là chính |
| `sub_b7b` | 33.38–34.42 | gọi là split brain. |
| `sub_b8a` | 34.64–37.85 | Cách chống: đa số — quorum — ở đây là quá nửa số phiếu. |
| `sub_b8b` | 37.93–38.96 | Năm thì cần ba. |
| `sub_b9a` | 39.18–42.30 | Hai nhóm quá nửa luôn có ít nhất một người chung. |
| `sub_b9b` | 42.38–44.00 | Mỗi người chỉ bầu một lần mỗi khoá — |
| `sub_b9c` | 44.08–45.50 | nên mỗi khoá có nhiều nhất một chủ. |
| `sub_b10a1` | 45.72–47.70 | Nhiều máy cùng đi tới một quyết định như thế |
| `sub_b10a2` | 47.78–48.96 | gọi là consensus — đồng thuận. |
| `sub_b10b` | 49.04–52.84 | Ở Raft, máy không bầu cho máy có log cũ hơn mình. |
| `sub_b11a` | 53.06–55.90 | Số khoá chính là term, tăng sau mỗi lần bầu. |
| `sub_b11b` | 55.98–59.06 | Nơi nhận soi term: lệnh mang term cũ bị từ chối — đó là fencing. |
| `sub_b12a` | 59.28–61.20 | Cái giá: mất quá nửa thì không bầu được ai — |
| `sub_b12b` | 61.28–63.20 | phần còn lại phải ngừng nhận ghi. |
| `sub_b13a` | 63.42–65.70 | Khác với làng ở chỗ: trong Raft, |
| `sub_b13b` | 65.78–68.62 | mỗi dòng ghi cũng phải chép tới quá nửa số máy mới tính là xong. |
| B14 | 68.84–72.00 | thay bằng cartouche đỏ son `closing_line` (cùng nguyên văn: "Hai người cùng làm chủ một cuốn sổ thì cuốn sổ không còn chủ.") |
| `sub_b15` | 72.34–75.14 | Nhưng rồi… con đường duy nhất giữa hai xóm bị nước cắt. |
| `sub_outro` (= `outro_line`) | 75.66–78.08 | Follow kênh và ấn thích để không bỏ lỡ video mới! |

Các mẩu tắt ≥0.08s trước khi mẩu sau in. Kiểm ghép: B2 = `b2a`+`b2b`; B4 = `b4a`+`b4b`; B6 = `b6a1`+`b6a2`+`b6b`+`b6c`+`b6d1`+`b6d2`+`b6e`; B7 = `b7a`+`b7b`; B8 = `b8a`+`b8b`; B9 = `b9a`+`b9b`+`b9c`; B10 = `b10a1`+`b10a2`+`b10b` (các hàng B10 ở bảng Beats gọi gộp `sub_b10a` = `a1`+`a2`); B11, B12, B13 = a+b — ghép đúng `text` trong `vo.json`. Mẩu ngắn hơn quy tắc max(1.8s, nói + 0.6s): `sub_b3` (1.7s), `sub_b8b` (1.0s), `sub_b4b`, `sub_b6d2` (1.4s) — xem #14.

## Bảng biến chữ (tái dùng cho bản EN, tạm dừng)

Thuật ngữ giữ nguyên chính tả gốc trong mọi ngôn ngữ. Chuỗi có " — " / " · " / ": " tách thành tiêu đề + dòng phụ (tách ở dấu đầu tiên) trừ khi ghi khác. Mũi tên, ✕, ✓, "…", vạch, phiếu, vương miện vẽ bằng hình (trừ ghi "glyph").

| Khoá | Giá trị VI | Ghi chú |
|---|---|---|
| `hook_text` | Hai sổ chính | plaque B1 (Alfa 64, 1 dòng); script on-screen nhịp 1; `ASSUMPTION` |
| `book_main` | Sổ chính | chữ trên hai biển gỗ B1, serif 700 44px; script Visual nhịp 1 ("hai biển 'Sổ chính'") |
| `village_head` | Làng Đình Sinh · 2.000 người | cartouche B2, tách ở " · ": "LÀNG ĐÌNH SINH" + "2.000 người"; dấu chấm ngăn nghìn (EN: 2,000); script on-screen nhịp 2 |
| `ledger_a` | Sổ nhà ông Lành: đang ghi | chip B2, serif 44 (2 dòng); script on-screen nhịp 2 |
| `ledger_b` | Sổ đình: đang ghi | chip B2, serif 44; script on-screen nhịp 2 |
| `day1_head` | Ngày 1 — chẳng ai để ý | plaque B3: "NGÀY 1" + "chẳng ai để ý"; script on-screen nhịp 3 |
| `day3_head` | Ngày 3 — trả một nơi, vay một nơi | plaque B4: "NGÀY 3" + "trả một nơi, vay một nơi" (dòng phụ 24 ký tự); script on-screen nhịp 4 |
| `day10_head` | Ngày 10 — hai sổ, hai con số | plaque B5: "NGÀY 10" + "hai sổ, hai con số"; script on-screen nhịp 5 |
| `owe_row` | Bác Thiết | dòng trên hai trang sổ B5, serif 700 44px; script nhịp 5 ("nợ bác Thiết"); **không có số** trên hình |
| `rule_head` | 5 người giữ sổ · cần 3/5 phiếu | plaque B6, tách ở " · ": "5 NGƯỜI GIỮ SỔ" + "cần 3/5 phiếu"; script on-screen nhịp 6 |
| `rule_b` | sổ thiếu dòng → không bầu | chip B6, serif italic 44; mũi tên vẽ hình; script on-screen nhịp 6 |
| `book_term2` | Khoá 2 | nhãn dán trên bìa sổ đình (B6 d, B14), serif 700 44px; script on-screen nhịp 6 |
| `page_term1` | Khoá 1 | tab trên trang bị trả về (B6 d), serif 700 44px; script on-screen nhịp 6 |
| `rule_return` | trang "Khoá 1" → trả về | chip B6, serif italic 44; mũi tên vẽ hình; script on-screen nhịp 6 |
| `rule_cost` | Giá: chờ đủ phiếu | chip B6; script on-screen nhịp 6 |
| `sb_head` | SPLIT BRAIN | plaque B7 (Alfa 64, 1 dòng); script on-screen nhịp 7; `FACT [S6][S5]` |
| `primary_label` | Primary | nhãn ô B7, mono 44; script Visual nhịp 7 |
| `sb_a` | hai nơi cùng tưởng mình là chính | chip B7, serif 44 (2 dòng); script on-screen nhịp 7 |
| `sb_b` | hay xảy ra khi mạng bị chia cắt | chip B7, serif italic 44 (2 dòng); script on-screen nhịp 7 |
| `quorum_head` | QUORUM | plaque B8–B9 (Alfa 64); thuật ngữ trong script nhịp 8; `FACT [S2][S1]` |
| `quorum_a` | đa số (quorum) = quá nửa | chip B8, mono "quorum" + serif 44; script on-screen nhịp 8 |
| `quorum_b` | 5 → 3 | chip B8, mono 64; script on-screen nhịp 8; mũi tên vẽ hình |
| `overlap` | Hai vòng 3/5 chồng nhau → luôn chung ≥ 1 | chip B9 (2 dòng); kiểm font U+2265; script on-screen nhịp 9; `FACT [S1]` |
| `one_per_term` | 1 khoá → tối đa 1 chủ | chip B9; script on-screen nhịp 9; `FACT [S1]` |
| `cons_head` | consensus — đồng thuận | plaque B10: "CONSENSUS" + "đồng thuận" (VO nhịp 10); `FACT [S1]` |
| `raft_a` | ví dụ: Raft | chip B10, mono "Raft" + serif; script on-screen nhịp 10 |
| `raft_b` | log thiếu hơn → không bầu | chip B10, serif italic 44; mũi tên vẽ hình; script on-screen nhịp 10 |
| `leader_label` | Leader | nhãn vương miện B10, B13, mono 44; script Visual nhịp 10 |
| `log_label` | log | nhãn nhỏ trong mỗi `nodeBox` B10, B13, mono 44; script nhịp 10 |
| `term_head` | TERM — số khoá | plaque B11: "TERM" + "số khoá" (VO nhịp 11) |
| `term_up` | term ↑ | chip B11, mono; mũi tên vẽ hình; script on-screen nhịp 11 |
| `old_primary` | Primary cũ (term 1) | nhãn B11 (2 dòng: "Primary cũ" / "(term 1)"); script Visual nhịp 11 |
| `leader_term` | Leader (term 2) | nhãn B11 (2 dòng); script Visual nhịp 11 |
| `fence_a` | term cũ → từ chối | chip B11, serif; script on-screen nhịp 11 |
| `fencing` | = fencing | chip B11, mono; script on-screen nhịp 11; `FACT [S1][S3][S4]` |
| `cost2_head` | GIÁ | plaque B12; script on-screen nhịp 12 |
| `cost2_a` | chờ phiếu | chip B12; script on-screen nhịp 12 |
| `cost2_b` | mất quá nửa → ngừng ghi | chip B12; mũi tên vẽ hình; script on-screen nhịp 12; `FACT [S1][S6]` |
| `differs_head` | KHÁC VỚI LÀNG | plaque B13, tách ở ":" của `differs_label`; Alfa 64 |
| `differs_label` | Khác với làng: mỗi lần ghi cũng cần quá nửa | chuỗi gốc script on-screen nhịp 13; tách ở ": " → `differs_head` + `differs_note` |
| `differs_note` | mỗi lần ghi cũng cần quá nửa | chip B13 (2 dòng); `FACT [S1]` |
| `closing_line` | Hai người cùng làm chủ một cuốn sổ thì cuốn sổ không còn chủ. | cartouche đỏ son 2 dòng (ngắt: "Hai người cùng làm chủ một cuốn sổ" / "thì cuốn sổ không còn chủ."); nhãn `OPINION` trong script (câu kết series, đúng về kỹ thuật) |
| `next_ep` | Tập sau: Đường đứt giữa hai xóm | plaque B15, tách ở ": ": "TẬP SAU" + "Đường đứt giữa hai xóm"; script on-screen nhịp 15; `ASSUMPTION` (outline tập 13) |
| `hamlet_east` | xóm Đông | bảng nhỏ trên kho lương (B15), serif 700 44px; script Visual nhịp 15 |
| `hamlet_market` | xóm Chợ | bảng nhỏ trên quầy chợ (B15); script Visual nhịp 15 |
| `outro_line` = `sub_outro` | Follow kênh và ấn thích để không bỏ lỡ video mới! | phụ đề cháy nguyên văn; từ `series/dinh-sinh/outro.vi.txt`, **không sửa** |
| `disclaimer_fiction` | Làng Đình Sinh là làng hư cấu. | theo `publish-notes.md` |
| `disclaimer_tts` | Giọng đọc được tạo bằng TTS. | |
| `sub_*` | xem bảng phụ đề | đồng bộ với `vo.json` (`text`) |

## Nhân vật và prop dùng

**Nhân vật:** `ongLanh` (B1, B2, B6, B6 V2; `noLedger`, `robe:'R'`, `sleeve:'K'`, thêm pose `raise`), `giuSoDinh` (B1, B2, B4, B6, B14; người thắng cử Khoá 2), `giuSoBa` / `giuSoHai` / `giuSoNam` (B6, B14), `bacThiet` (B4), `cam` / `drawCourier('cam', …)` (B6 V2 chạy/đẩy, B15 đứng), `danNonLa` / `danQuaiThao` / `beHaiBui` (B3). Không gắn tên chữ lên hình. Đã đối chiếu `cast.md`: bác Thiết (khăn đỏ) và Cam (khăn đỏ) **không cùng khung**; Cam và ông Lành (áo đỏ) cách ≥300px; đội Quýt/Dừa/Mít/Na, bà Hai, cụ Bá, chú Tào không xuất hiện.

**Prop có sẵn:** xem "Tái dùng". **Prop MỚI:** `giuSo*` ×4 + pose `ongLanh`, `phieuTre`/`phieuRow`, `soSanh`, `soKhoa`/`trangKhoa`, `thungThoc`, `nodeBox`, `voteDot`, `ringBoth`, `ballot`, `cutLink`, `crown`, `fenceRow`, `khoLuong`, `quayCho`, `dongChay`, `bo`; tờ tranh H, M, D3, T4, S5, V, V2, D12, K14, F12.

## Ghi chú cho motion-producer

- Mọi `start` lấy từ `vo.json` (bảng "Lưới thời gian"); frame = round(giây × 24). Đặt VO ở frame 0, không đổi tốc độ. Nhịp 15 hết 75.06s (frame 1801); outro 75.66–77.98s; hình hết 80.22s = **frame 1925**.
- **Đuôi bắt buộc:** ấn đỏ + `disclaimer_fiction` + `disclaimer_tts` **hiện đúng lúc** outro bắt đầu (75.66s), plaque giữ ≥3s, kết thúc hình ≥0.8s sau khi outro đọc xong (2.24s). Phụ đề outro y 1340–1460, plaque y 950–1130: không chồng nhau, không dưới y=1470.
- **Mõ một lần duy nhất** (30.32 = frame 728). Không dùng mõ cho tick, "cộp", ấn đóng, gạt phiếu.
- **⚠ Lá phiếu (nhịp 6, 10):** làm theo đúng "Bảng kiểm lá phiếu". Kiểm từng khung: (a) ứng viên **tự bầu mình**; (b) **người bầu từ chối ⇔ vạch sổ của mình > vạch sổ ứng viên** (ông Lành 3 vạch bị nhà thứ tư 5 vạch từ chối; người đình 5 vạch được 5 vạch bầu); (c) đủ ba phiếu cho người đình, **ông Lành chỉ 1**; (d) nhịp 10a **không có ô thứ sáu** và chỉ **một** Leader; (e) 10b: ba ✕ ở các ô log **dài hơn**, không phải ở ô log ngắn; (f) không vẽ phiếu từ nhà thứ tư cho ai.
- **⚠ Mặt sau chỉ được vẽ đúng những gì script nói:** không số liệu thời gian, không tên sản phẩm; không `witness`, `STONITH`, `CP/AP`; không cách hợp nhất dữ liệu đã lệch; B11 đúng: nơi nhận **tự soi** term (mắt trên ô nhận); B13 đúng: chép tới **quá nửa số máy** mới tính xong (3/5), M4–M5 chưa cần có dòng.
- **Người giữ sổ:** dựng theo mục "Năm người giữ sổ", thêm vào `cast.js` trước khi dựng, dựng lại tờ mẫu và cập nhật `cast.md`. Kiểm silhouette ở 360px chiều ngang.
- **Màu:** vàng <12% mỗi khung (mục tiêu <8%): nơi dễ vượt là dải đất B2/B3/B6/B14/B15, áo vàng của người nhà cụ Bá, thóc/bao thóc ở teaser (vẽ **nét đen không tô**). Không vàng trên nước, mái, sổ, chiếu, biển, quầy, kho.
- **Teaser:** chạy kiểm tra khung cuối ở chiều rộng 360px: còn nhận ra kho, quầy, dòng nước cắt đường và Cam? Mái kho/quầy cao ≥220px rộng; nước rộng ≥ 230px; Cam ≥ 150px.
- Kiểm font có U+2265 `≥`, U+2192 `→`, U+2191 `↑`; nếu thiếu, vẽ bằng hình.
- Kiểm thử trên điện thoại: xem preview trong khung UI TikTok/Reels/Shorts.
- Không thêm lời đọc, thuật ngữ, con số hay nhãn kỹ thuật ngoài bảng biến. Phát hiện ý kỹ thuật cần đổi → ghi vào "Vấn đề cần quyết" và báo quay lại fact-check.

## Điểm chưa chắc / cần user hoặc lead xem

1. **Mốc con (≈) là ước theo số âm tiết.** Cần căn từ audio (silencedetect + onset), nhất là B6 (năm đoạn, ba lần `soSanh`), B10 (hai vòng bầu) và B13.
2. **Mốc cố định đã chắc:** mọi mốc đầu/cuối nhịp 1–15 và outro đến từ `vo.json` mới. Đuôi 2.24s do tôi chọn (≥0.8s theo yêu cầu).
3. **Phát âm / nhận dạng.** `asr_diffs` ghi `term` → "thơm" (3/3 lần, nhịp 11), `log` → "lóc" (nhịp 10), `quorum` → "quán" (nhịp 8), "Ngày thứ ba" → "hai" (nhịp 4), "ngày" → "cảnh" (nhịp 5); fact-check ghi ASR không nghe ra "Khác với làng ở chỗ" (nhịp 13). Chưa đối chiếu `pronunciation.tsv`. **QA nghe tai** `term`, `log`, `quorum`, `split brain`, `consensus`, `Raft`, `fencing`, "Follow".
4. **Hình đơn giản hoá "thiếu dòng hơn" (nit của fact-check).** Hình dùng số vạch để thể hiện "đầy đủ hơn" (Raft thực ra so term và index của entry cuối). Hệ quả: sổ ông Lành vẽ **3 vạch** còn sổ đình **5 vạch**, trong khi ở ds11 sổ ông Lành là bản có thêm dòng sau lụt. Script v2.1 đã chốt cách nói này và fact-check cho qua; tôi không đổi. Nếu người dùng thấy lệch với ds11 → quay lại script/fact-check, không sửa ở storyboard.
5. **"Nhà cụ Bá" = ai?** Bible/outline ghi "nhà cụ Bá" nhưng không nói cụ Bá có phải người giữ sổ không. Tôi vẽ **một người khác cụ Bá** (`giuSoBa`). Nếu muốn là chính cụ Bá: đổi sang `CAST.cuBa` (không cần dựng mới người #3), vẫn đủ năm người.
6. **Hai bảng `xóm Đông` / `xóm Chợ` ở teaser.** Hai chuỗi này nằm trong cột Visual của script (và trong fact-check), nhưng **không** nằm ở cột on-screen. Tôi thêm chúng để teaser đọc được khi tắt tiếng (yêu cầu "phải thấy rõ"). Nếu bị coi là chữ ngoài script → xoá, hình vẫn đọc được nhờ kho lương (xóm Đông, khớp ds13 beat 2) và quầy chợ (xóm Chợ).
7. **Cam trong teaser.** Script Visual nhịp 15 chỉ ghi con đường bị nước cắt. Tôi thêm Cam đứng bờ trái bất lực (khớp ds13 beat 3), không thêm lời hay nghĩa mới. Cam ở B6 (trả trang) là theo script nhịp 6.
8. **B4 dày:** 3.36s, hai cảnh (trả ở đình, vay ở nhà ông Lành). Nếu rối: bỏ thúng thóc, chỉ giữ hai vạch mới, hoặc dùng một khung chia đôi và wash 0.1s giữa hai nửa.
9. **B6 dày:** 14.86s, năm đoạn, hai bố cục (V, V2), 6 nhân vật. VO của nhịp chỉ 14.86s (script dự kiến 20s) nên các mẩu `soSanh` chỉ ~0.7s. Nếu QA báo không đọc kịp: bỏ vòng chấm nhận dạng ở 6a (giữ hai biểu tượng), bỏ `hourglass` ở 6e, hoặc giữ chỉ `soSanh` của ông Lành (✕) và của một người bầu Đ (✓).
10. **B9 dày:** 6.24s, hai đoạn (hai vòng chồng + một phiếu chỉ cho một ứng viên). Nếu rối: bỏ đoạn mũi tên ứng viên, giữ chip `one_per_term`.
11. **B10 dày:** 7.04s, hai vòng bầu khác nhau trên cùng năm ô. Nguy cơ hiểu M1 và M4 cùng ứng cử một khoá; wash + tắt vương miện giữa hai giai đoạn là bắt buộc. Nếu QA báo khó hiểu: bỏ chi tiết "M5 ✓" và chỉ giữ tự ✓ + ba ✕.
12. **B11 dày:** 5.92s, đồng hồ term + hai mũi tên + hàng rào + mắt. Nếu rối: bỏ bìa mini `term 1 → term 2`, giữ nhãn trên hai ô gửi.
13. **B13 dày:** 5.12s; M4–M5 "chưa có dòng" dễ đọc thành "hỏng". Dùng nét đứt (chưa tới), không ✕.
14. **Phụ đề ngắn hơn quy tắc max(1.8s, nói + 0.6s):** `sub_b3` (1.7s), `sub_b8b` (1.0s), `sub_b4b`, `sub_b6d2` (1.4s) — mẩu sau thay ngay; QA xác nhận đọc kịp.
15. **Áo ông Lành đỏ** (`robe:'R'`) theo ds11 và `cast.md` cập nhật tập 9; ở B6 ông đứng cuối hàng bên trái, cách Cam trong V2 ≥300px. Nếu ds10–11 đã render teal, cần so lại bản dựng thực tế.
16. **Người giữ sổ đứng, không ngồi.** Script ghi "ngồi chiếu ở đình"; tôi vẽ **đứng sau chiếu** vì cast.md chưa có dáng ngồi cho người lớn tuổi (chỉ `cuBaSeated`). Nếu muốn ngồi: thêm pose `sit` vào `giuSoBody` (tốn thêm ~1 ngày dựng).
17. **Chưa mở** `main.js`/`story.js`/`common.js`/`print.js` và `props4`–`props7`: API plaque, wash, camera, lật 2D, `thickPoly` lấy theo import trong các file đã mở và theo khuôn ds11.
18. **Bảng màu / chuyên gia:** cast chưa được người dùng xem lại; 24 fps chưa xác nhận trên từng nền tảng; safe zone chưa xác minh; chưa có chuyên gia kiểm tra bảng màu (bible §8).

## Vấn đề cần quyết (để quay lại script/fact-check/TTS hoặc người quyết)

Không sửa script/VO/fact-check. Chỉ ghi nhận:

1. **Không có vấn đề kỹ thuật cần quay lại fact-check.** Mọi khẳng định mặt sau bám nhịp 7–13 của script v2.2 và các chuỗi on-screen đã có nguồn. Hai điều đã ghi: nit "thiếu dòng" (#4 trên) và hình ông Lành 3 vạch vs ds11.
2. **Nhà cụ Bá = ai** (#5), **bảng xóm ở teaser** (#6), **Cam ở teaser** (#7) — người dùng quyết.
3. **Cột thời điểm của script (kết ở 90s)** lệch VO thật (nhịp 15 hết 75.06s). Đã bỏ; không phải lỗi nội dung. Dòng đầu script ghi VO "~321 âm tiết"; fact-check v2.1 ghi 322 — không ảnh hưởng.
4. **Thời lượng:** phần kể 75.06s, trong khoảng 70–90s của bible §6; tổng hình 80.22s (frame 1925), trong 30–90s (`docs/04`).

## Metadata đăng bài (nháp)

> `publisher-prep` hoàn thiện thành `publish.md`. Không clickbait; chỉ hứa điều video có (split brain, quorum, consensus, Raft, term, fencing, cái giá: chờ đủ phiếu, mất quá nửa thì ngừng ghi; trong Raft mỗi lần ghi cũng cần quá nửa). Chỉ bản VI (EN tạm dừng). Không nêu công ty / sản phẩm. **Không nêu con số thời gian.** Hashtag viết không dấu (theo ds05–ds11).

- **Tiêu đề (≈75 ký tự):** Hai cuốn sổ cùng làm chủ — split brain và quorum (Chuyện làng Đình Sinh #12)
  - Ngắn hơn nếu cần: `Hai sổ chính, một chủ — split brain và quorum`
- **Mô tả:**
  ```
  Làng Đình Sinh có hai nghìn người. Nước rút, ông Lành về nhà cầm bút lên ghi tiếp sổ cũ, trong khi ở đình đã có người ghi sổ chính. Không ai báo ông Lành. Mười ngày sau, nợ bác Thiết mỗi sổ một số. Làng giữ năm bản sổ, năm người giữ; muốn làm sổ chính phải được ba trong năm người bầu, sổ ai thiếu dòng hơn sổ mình thì không bầu; mỗi lần bầu, bìa sổ ghi số khoá mới và trang mang khoá cũ bị trả về. Cái giá: phải chờ đủ ba phiếu.
  Trong hệ thống, chuyện hai nơi cùng tưởng mình là chính gọi là split brain. Cách chống là đa số (quorum), ở đây là quá nửa số phiếu: năm thì cần ba. Hai nhóm quá nửa luôn có ít nhất một người chung, và mỗi người chỉ bầu một lần mỗi khoá, nên mỗi khoá có nhiều nhất một chủ. Nhiều máy cùng đi tới một quyết định như thế gọi là consensus (đồng thuận); ở Raft, máy không bầu cho máy có log cũ hơn mình. Số khoá chính là term, tăng sau mỗi lần bầu; nơi nhận soi term và từ chối lệnh mang term cũ, đó là fencing. Cái giá: mất quá nửa thì không bầu được ai, phần còn lại phải ngừng nhận ghi. Khác với làng ở chỗ: trong Raft, mỗi dòng ghi cũng phải chép tới quá nửa số máy mới tính là xong.
  Hai người cùng làm chủ một cuốn sổ thì cuốn sổ không còn chủ.
  Chuyện làng Đình Sinh, tập 12/30.

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
  ```
- **Hashtag:** #chuyenlangdinhsinh #splitbrain #quorum #consensus #raft #systemdesign #kysuphanmem #hocit
- **Ghi chú nền tảng:** Facebook Reels bật khai báo AI; TikTok bật nhãn AI cho tới khi xác minh; YouTube Shorts không bắt buộc theo tiêu chí hiện tại, trả lời trung thực nếu Studio hỏi về giọng tổng hợp. Con người đăng, agent không tự đăng. Phụ đề/SRT phải có câu outro. Câu chốt kênh đã có trong lời đọc, không lặp lại trong caption.
- **Nguồn (để mô tả/bình luận ghim nếu cần):** S1–S6 (chi tiết ở `research/sources.md`; fact-check v1 đối chiếu nguyên văn, re-check v2.2 passed). Mô tả không nêu tên nhà cung cấp hay sản phẩm; tên tài liệu chỉ xuất hiện ở dòng "Nguồn" trong `publish.md`.
- **Ảnh bìa / thumbnail:** khung 0.1s là nét đen (theo thiết kế); chọn bìa thủ công ở khoảng **2.0s** (plaque "HAI SỔ CHÍNH", hai biển "Sổ chính", hai ấn đỏ, ông Lành giơ bút).
- **Minh hoạ/hư cấu (không phải số liệu thật):** "hai nghìn người", ngày 1/3/10, năm người giữ sổ, ông Lành, bác Thiết, Cam, nợ (ASSUMPTION). Câu kết "Hai người cùng làm chủ một cuốn sổ thì cuốn sổ không còn chủ." là `OPINION` (câu kết series, đúng về kỹ thuật). Số "ba trong năm" là ví dụ minh hoạ của quorum (quá nửa).

## Lịch sử sửa
- **v1 (2026-10-28)** — bản đầu theo `script.vi.md` v2.2 và `vo.json` mới (15 nhịp + `outro`, total 77.98s): outro 75.66–77.98; hình hết 80.22s = frame 1925; mõ 30.32 (frame 728); lật về mặt trước ở gap 68.54–68.84 (trước câu kết nhịp 14); bảng kiểm lá phiếu theo fact-check N1; thiết kế năm người giữ sổ; teaser xóm Đông – xóm Chợ, đường bị nước cắt.
