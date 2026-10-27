# Storyboard — 2026-006-ds06-thu-lac-hay-cham

- **Tập:** ds06 "Thư lạc hay chỉ đến chậm?" · `script.vi.md` (nội dung = **v3**: nhịp 6 "Trong hệ thống"; tiêu đề file còn ghi "v2", xem "Điểm chưa chắc" #4). Fact-check `passed` (re-check v3, 2026-10-27). Chỉ bản **vi** (bản EN tạm dừng), nhưng mọi chữ vẫn là biến để sau này localize.
- **Công cụ chính:** `lemo-opuscar`, style `dong-ho` (`brand/styles/dong-ho/`), 1080×1920, **24 fps**. Lý do: giữ một style cho cả mùa (`docs/06-tooling.md`); series flagship có phong cách nghệ thuật. Dùng lại engine và bộ nhân vật đã dựng, hiệu ứng lật 2D mặt trước ↔ mặt sau, sơ đồ mặt sau kiểu ds02–05 (giấy dó trơn, mực chàm, một điểm nhấn đỏ).
- **Thời lượng:** VO thật **77.26s** (`assets/audio/vo.vi/vo.json`, Thanh Bình, gap 0.3s, 12 nhịp nội dung + nhịp 13 `outro` bắt đầu 74.94s, cách nhịp 12 là 0.6s) + đuôi kéo dài tới **79.50s → 1908 frame** (trong khoảng 30–90s). Đuôi (ấn đỏ + plaque miễn trừ) bắt đầu **cùng lúc câu outro được đọc** (74.94s), kết thúc 2.24s sau khi outro đọc xong (77.26s). Cột "Thời điểm" của script (~91s) bị bỏ. Đã đối chiếu: `start + duration` từng nhịp + 0.3s = `start` nhịp sau (nhịp 12 → outro: +0.6s); tổng 77.26 khớp `total`.
- **Nhạc / SFX:** đàn tranh (mẫu thật, CC0), sáo (flute thay thế, không phải sáo trúc thật), woodblock, chiêng nhỏ, foley giấy/gỗ/nước/lửa lò/búa. **Mõ chỉ dùng một lần, lúc lật sang mặt sau (nhịp 6, 31.14s, trong gap 31.04–31.34)** (bible §8). Mọi tick/cộp/đóng dấu dùng woodblock hoặc foley, không dùng mõ. Không dùng nhạc có bản quyền; ghi license từng mẫu vào `assets/LICENSES.md` của tập (khuôn lấy từ ds05). Mix: nhạc thấp hơn VO ~8 dB, ambience ~4 dB, −14 LUFS, true peak ≤ −1 dBTP, `mux.sh` grain 0.
- **Giọng đọc:** TTS VieNeu-TTS v3 Turbo, Thanh Bình. Đặt VO tại 0.00s; **không** cắt hay giãn. Mọi mốc tính từ `start` trong `vo.json`. Script ghi "(tiếng mõ)" ở nhịp 6 nhưng VO **không** đọc, nên mõ là SFX thêm vào ở gap. Ở ds06 `tts_text` = `text` cho mọi nhịp. Nhiều từ tiếng Anh trong lời đọc ("ack", "retry", "message", "at-least-once delivery", "request", "Follow") và `asr_diffs` trong `vo.json` ghi nhiều chỗ nhận dạng lệch (xem "Điểm chưa chắc" #3): QA phải nghe lại.
- **Nhãn bắt buộc:** `disclaimer_fiction` + `disclaimer_tts` hiện ở đuôi **cùng lúc** câu outro. Chân mô tả đầy đủ theo `series/dinh-sinh/publish-notes.md`.
- **Câu outro cố định (bible §5):** "Follow kênh và ấn thích để không bỏ lỡ video mới!" Phụ đề cháy hiện **nguyên văn** (biến `outro_line` = `sub_outro`, nguồn `series/dinh-sinh/outro.vi.txt`). Không sửa chữ, không bỏ.

## Tái sử dụng và dựng mới

**Tái dùng (file cụ thể):**
- Engine + nhân vật: `brand/styles/dong-ho/demo/print.js`, `kit.js`, `cast.js`, `pages.js` (cùng `scene.js`, `main.js` nếu cần theo bible §8).
- Props ds03: `episodes/2026-003-ds03-dung-cho-o-ngo/video/props.js` (quầy chợ, mái chợ, bến đò, nước 12 fps, lò rèn cỡ nhỏ; dáng `shade:true` của bà Hai).
- Props + timeline ds05: `episodes/2026-005-ds05-cho-den-bao-gio/video/props.js`, `video/story.js` (cấu trúc timeline một nguồn; quy trình căn mốc: `ffmpeg silencedetect` + faster-whisper lấy onset, xem đầu `story.js`). Tôi chưa mở hết `props.js` nên **chưa xác nhận tên hàm**; motion-producer đối chiếu khi dựng. Dự kiến lấy lại: cung mặt trời + vạch đỏ giờ hẹn, bóng suy nghĩ, tờ đơn, bao gạo dây đỏ + thúng, đồng hồ mặt trơn + quạt đỏ, bà Hai thu nhỏ / lò rèn thu nhỏ (nét chàm), mũi tên request/treo/vòng, ✓ ✗, nét chấm đứt.
- Cartouche phụ đề, plaque `X — Y`, cartouche đỏ son, ấn, plaque miễn trừ, hiệu ứng lật 2D, wash: lấy từ ds05 (`story.js` + engine).

**Dựng mới cho ds06:**
- Lò rèn **cận cảnh** (đe, bác Thiết đứng cạnh) để chứa B5A/B5C; lò rèn cỡ nhỏ của ds03 chỉ là prop xa.
- **Con dấu biên nhận** (dấu tròn đỏ, khác con ấn series hình mái nhà), mảnh giấy biên nhận có/không dấu; nét viền chấm của "biên nhận chưa tới".
- Ba **ô tranh** xếp dọc (B3): thư rơi xuống sông; lò xong + người mang tin trả lời còn ở bến; bác Thiết đập búa.
- Dáng/hình **bác Thiết cầm hai lá thư giống nhau, gãi đầu** (B5C, B12 đặt thư trên đe). `cast.js` chưa có dáng tay trống/ cầm thư (xem #5); dựng bằng prop vẽ thêm, hoặc thêm dáng vào `cast.js` + `cast.md`.
- Sơ đồ mặt sau B6–B10: biên nhận (dấu đỏ) trên mũi tên đi ngược; bộ đếm ba chấm + vạch chặn đỏ + cờ "!" đỏ; bong bóng suy nghĩ lớn chứa lò "xong" + mũi tên trả lời đứt; hàng đợi hai bản message giống nhau; máy chủ (biểu tượng server của ds02) xử lý hai lần ra hai ô kết quả.
- Dấu hỏi lớn trên đầu bà Hai; ba ô mờ giống hệt nhau trong sương (B4).

## Quy ước dựng (giữ như ds01–05)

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

- **Phụ đề cháy:** cartouche kem `#f4eed9`, viền đôi, ấn đỏ nhỏ bên trái, Noto Serif 600 **44px** (≈33 ký tự/dòng, tối đa 2 dòng). Chữ **nguyên văn `text`** trong `vo.json`, chỉ cắt ở dấu câu hoặc ranh giới câu; ghép các mẩu trong nhịp phải ra đúng `text`. In bằng reveal mask 0.3s, tắt bằng fade; tắt mẩu cũ ≥0.08s trước khi in mẩu mới. Giữ ≥ max(1.8s, nói + 0.6s) khi đứng một mình; mẩu ngắn hơn: "Điểm chưa chắc" #10.
- **Plaque đầu nhịp (`X — Y`)**: tên biến lưu cả chuỗi, tách ở " — ": phần đầu Alfa Slab One hoa 64px, phần sau Noto Serif 700 44px. Plaque mới **thay** plaque cũ tại cùng chỗ (y 260–420). Ấn nhỏ "đóng" (scale 1.35→1 trong 0.2s) khi plaque đầu tiên của một cảnh hiện.
- **Chữ thuật ngữ (mặt sau):** thuật ngữ tiếng Anh bằng Noto Sans Mono (OFL), giải nghĩa bằng Noto Serif 44px. Mọi chữ tối thiểu 44px.
- **Mốc con ("≈")** ước theo số âm tiết (`vo.json` chỉ có mốc theo nhịp). **Trước khi dựng: căn mốc từ audio** (silencedetect + onset từng từ, như ds05) hoặc nghe và chỉnh tay. Mốc đầu/cuối nhịp là chính xác. Kém chắc nhất: ranh giới câu trong B2, B3, B5 (5 mẩu), B7, B10 và vị trí đọc "ack", "retry", "at-least-once".
- **Chuyển cảnh nằm trong gap 0.3s** (B12 → outro có gap 0.6s dành cho wash về giấy trắng).
- **Nhịp chuyển động:** nhân vật/thiên nhiên 8 fps (bước 3 frame), camera 24 fps, **nước và lửa 12 fps** (nước sông/bến ở B3; lửa lò, đèn nhấp 8 fps). Phần lớn khung tĩnh, mỗi cảnh 1–2 chuyển động nhỏ, mỗi chuyển động "đọc" giữ ≥ ~1s.
- **Bảng màu (bắt buộc, từ ds04 v2 + memory dự án):**
  - Nền chính là **giấy trắng**; **vàng không bao giờ chiếm quá ~12% diện tích khung**. Vàng chỉ dùng cho: dải đất hẹp (y 1180–1290), mặt trời, lửa lò/lửa đèn, tạp dề da của bác Thiết (nhỏ), vòng ánh sáng nhỏ. **Không** tô vàng nền, mái, quầy, đe hay mảng lớn.
  - Tách màu theo vai: **nhân vật** = màu đã khoá trong `cast.js`; **đạo cụ** (quầy, mái, đe, lò, bao gạo, thúng, ô tranh) = chàm + giấy + đỏ son tiết chế; **nền** = giấy trắng + dải đất. Không để đạo cụ cùng màu với nhân vật đứng sát nó.
  - **Bác Thiết** (khăn đỏ buộc đầu, tạp dề da vàng): trong bán kính ~150px quanh đầu bác không có vật đỏ nào khác (lửa lò đặt xa phía sau, dấu đóng ở tay bác nằm dưới tầm đầu); búa/đe/lò vẽ chàm + giấy, lửa nhỏ.
  - **Na** (khăn trắng = giấy để trống): luôn đứng trước **dải xanh teal nhạt** hoặc nền chàm nhạt để khăn đọc ra; túi thư chàm; cao ≥300px ở B5.
  - **Bà Hai** (khăn đen, yếm đỏ): không đứng trước mái đỏ hay mảng đỏ son lớn; ở B11 cartouche đỏ son nằm thấp (y ≥1160), bà ở y 800–1180, chừa 1 khoảng giấy.
  - Mặt sau: nét chàm + đen, **một điểm nhấn đỏ duy nhất tại mỗi thời điểm** (liệt kê theo nhịp ở dưới).
- **Nhân vật tập này (đối chiếu `series/dinh-sinh/cast.md`):**
  - **Bà Hai (`baHai`)**: dáng sẵn có; `k.opt = { shade: true }` cho dáng nhìn xa (B1). Khi quay sang phục vụ khách thì lật `dir`.
  - **Na (`na`)**: người đưa thư (script nhịp 5 ghi "Na mang về"); dáng `run`, `hold`, `stand`, `sit` qua `drawCourier('na', …, pose)`.
  - **Bác Thiết (`bacThiet`)**: B3 ô 3 (đập búa), B5A/B5C, B12; thu nhỏ nét chàm ở B6, B10. Dáng cầm thư/gãi đầu: xem #5.
  - Không dùng: `cam` (không có trong script ds06; khăn đỏ lẫn khăn bác Thiết), `danQuaiThao`, `chuTao`, `quyt`, `dua`, `mit`, `cuBa`, `ongLanh`, `ongCong`, `anhTuan`, `thayPhuc`, `nguoiLa`. Người dân không tên chỉ dùng nếu cần ở nền (`danNonLa`, không đặt cạnh bà Hai quá 1 người). Không gắn tên chữ lên hình.
- **Không lồng chữ vào hình:** mọi chữ là biến (bảng cuối). Mũi tên, ✓, "…", dấu hỏi lớn, đồng hồ (mặt trơn, không số), quạt đỏ, ⚠ (tam giác + chấm than, **vẽ bằng hình**), cờ "!", dấu đóng tròn đỏ, lá thư (vài nét ngang, **không có chữ thật**) là **hình vẽ**. Con ấn series chỉ có hình (mái nhà hai cột), khác dấu biên nhận (tròn).
- **Số liệu:** chỉ **1.000 người** (`ASSUMPTION`, từ script). **Không có chữ số nào khác trên hình.** Bộ đếm retry ở B7 = **ba chấm, không số**, không hàm ý "ba lần là chuẩn" (script ghi "lần 1, 2, 3 — dừng" như minh hoạ; xem #7).
- **Lật sang mặt sau / về mặt trước:** lật phẳng 2D (co `scaleX` 1→0 rồi mở mặt sau phản chiếu, không phối cảnh), đúng STYLE §6 ("no 3D flips").
- **Mô-típ xuyên tập: "giờ hẹn" (từ ds05).** Mặt trước có **cung mặt trời** với **vạch đỏ** giờ hẹn; B1–B2 mặt trời đứng bóng rồi qua vạch ("quá giờ Ngọ"). Mặt sau dùng lại **quạt đỏ trên đồng hồ** = timeout ở B8 (kim chạm quạt khi hết giờ). Người xem tập 5 nhận ra ngay mà tập 6 vẫn tự đứng được.

## Lưới thời gian (theo `vo.json`, frame = round(giây × 24))

| Nhịp | VO bắt đầu | VO kết thúc | Frame bắt đầu | Frame kết thúc | Giấy (script) |
|---|---|---|---|---|---|
| B1 | 0.00 | 2.80 | 0 | 67 | 0–3s |
| B2 | 3.10 | 10.22 | 74 | 245 | 3–11s |
| B3 | 10.52 | 16.76 | 252 | 402 | 11–23s |
| B4 | 17.06 | 20.34 | 409 | 488 | 23–29s |
| B5 | 20.64 | 31.04 | 495 | 745 | 29–45s |
| B6 | 31.34 | 36.94 | 752 | 887 | 45–51s |
| B7 | 37.24 | 45.32 | 894 | 1088 | 51–58s |
| B8 | 45.62 | 51.70 | 1095 | 1241 | 58–66s |
| B9 | 52.00 | 59.68 | 1248 | 1432 | 66–74s |
| B10 | 59.98 | 67.18 | 1440 | 1612 | 74–82s |
| B11 | 67.48 | 71.48 | 1620 | 1716 | 82–87s |
| B12 | 71.78 | 74.34 | 1723 | 1784 | 87–91s |
| **B13 outro** (VO `kind: "outro"`) + đuôi (hết hình 79.50s = frame 1908) | 74.94 | 77.26 | 1799 | 1854 | outro |

B1–B5 **mặt trước** (tranh chợ + lò rèn); B6–B10 **mặt sau** (Engineering, mực chàm); B11 lại là mặt trước (câu kết); B12 teaser; sau đó wash về giấy trắng, B13 là giấy trắng + ấn + plaque. **Tổng 1908 frame** (79.50s). Số thứ tự beat khớp số nhịp trong `vo.json`/script (B1–B12), B13 = nhịp VO outro.

## Các tờ tranh mặt trước

Cố định ở các tờ chợ ban ngày (Tờ A, B, E, L): **dải đất vàng hẹp** y 1180–1290; **quầy gạo** x 330–760 (mặt quầy y≈1000; chàm + giấy, viền đỏ son mảnh) dưới **mái chợ** x 300–790, y 640–760 (nét chàm, **không tô vàng**); **bà Hai ngồi sau quầy**, cx≈560, cao ≈380px; **thúng gạo** x 400–520 và **bao gạo dây đỏ** x 640–740 trên quầy; **ngõ đất** x 780–900 dẫn ra phải-dưới (về phía bến đò / lò rèn xóm Bến); **cung mặt trời** y 450–600 (vạch đỏ ở đỉnh).

| Tờ | Dùng ở | Bố cục |
|---|---|---|
| **Tờ A** (hook) | B1 | Cận (camera 112%→108%): bà Hai (`shade:true`) nhìn ra ngõ phải; **tờ đơn** để trên quầy trước mặt; mặt trời **đứng bóng**, ngay đúng vạch đỏ ở đỉnh cung. **Bóng suy nghĩ** lớn (x 640–890, y 620–810): lá thư. |
| **Tờ B** (giờ hẹn) | B2 | Khung đầy (100%). Mặt trời **qua vạch đỏ** (nhích sang phải). Lò rèn xóm Bến cỡ nhỏ ở xa x 770–890, y 760–880, lửa nhấp 8 fps, đường đất chạy tới. **Dấu hỏi lớn** (hình, chàm, cao ≈200px) trên đầu bà Hai. Chip `overdue_chip` ở y 1235–1320. |
| **Tờ C** (ba chuyện) | B3 | **Ba ô xếp dọc**, mỗi ô x 100–900 cao ≈260px (y 450–710, 730–990, 1010–1270), viền đôi, nền giấy; mỗi ô có chấm khắc 1/2/3 (hình, không chữ số). Chi tiết ở sơ đồ dưới. |
| **Tờ D** (im lặng) | B4 | Quay về Tờ B không có dấu hỏi: bà Hai sau quầy, **con đường vắng** chạy sang phải tới sương (hai nét lượn chàm). Ba ô của B3 mờ dần rồi thu thành **ba ô giống hệt nhau** (khung nét chấm, mỗi ô một dấu hỏi nhỏ) lơ lửng trong sương cuối đường. |
| **Tờ G** (lò rèn cận cảnh) | B5A, B5C | Cảnh trong sân lò: **lò rèn cận** x 120–420 (lửa nhấp 8 fps, đặt xa đầu bác Thiết), **đe chàm** giữa x 520–760, y 1000–1100; bác Thiết cx≈640 (cao ≈380px). B5A thêm Na vào từ trái, trước **dải xanh teal nhạt** x 100–400. |
| **Tờ E** (chợ, quá giờ không biên nhận) | B5B | Như Tờ B nhưng "hôm khác": mặt trời ngay trên vạch đỏ, bà Hai nhìn ngõ phải; **tay không** (trên mặt quầy chỉ có đường viền chấm của một mảnh giấy = biên nhận chưa tới); Na đứng ở ngõ phải. |
| **Tờ L** (kết) | B11 | Chợ ban ngày yên: bà Hai ngồi sau quầy, **mảnh biên nhận có dấu tròn đỏ** trong tay (giơ ngang ngực, nền giấy trắng sau), mặt trời ở đỉnh cung, **con ấn đỏ đóng ở góc trái-trên** (x≈180, y≈330). |
| **Tờ M** (teaser) | B12 | Sân lò (như Tờ G): bác Thiết (cx≈640) đặt **hai lá thư giống hệt nhau** cạnh nhau trên đe, hai lá đặt thẳng hàng; **hai con dao đang nguội** nằm trên giá chàm bên trái đe, khói nguội nhỏ (nét chàm, 8 fps). Không có Na, bà Hai. |

### Tờ C — sơ đồ ba ô (B3)

```
x 100                                                      x 900
┌────────────────────────────────────────────────────────────┐ y 450
│ •  [sông: nước giấy trắng gợn chàm 12 fps]  lá thư rơi →~  │
│    (cầu ván, bờ cỏ lau; thư nghiêng, chạm nước)            │ y 710
├────────────────────────────────────────────────────────────┤ y 730
│ ••  [lò: con dao ĐÃ XONG trên đe + ✓]  ····· đường chấm ·· │
│                                   Na ngồi ở bến, lá thư ⌐  │
│                                   trả lời cầm tay (xanh nhạt)│ y 990
├────────────────────────────────────────────────────────────┤ y 1010
│ ••• [lò xa-trái, lửa nhấp]   bác Thiết đập búa lên đe,     │
│                              tia lửa nhỏ, thư còn trên đe  │ y 1270
└────────────────────────────────────────────────────────────┘
```

Ba ô trông **bằng nhau về trọng lượng**: không ô nào nổi hơn, không ô nào dán nhãn "đúng". Đỏ trong mỗi ô ≤ 1 chỗ nhỏ (ô 2: ✓ chàm, không đỏ; ô 3: lửa nhỏ + khăn bác Thiết).

## Beats

Cột "Thời gian" = mốc VO thật. "Biến" là khoá trong bảng biến cuối file.

### Mặt trước — chuyện thư

| Beat | Thời gian | Visual | Chuyển động / camera | Text overlay (biến) | Vị trí | Âm thanh |
|---|---|---|---|---|---|---|
| **B1 hook** | 0.00–2.80 | **Tờ A.** Mặt trời đứng bóng ngay trên vạch đỏ; bà Hai tay che nắng, nhìn ra ngõ về phía bến đò, tờ đơn trên quầy. Bóng suy nghĩ: thư. | Khung 0 đã có nét đen; khối màu vào 0.0–0.6s. Đẩy chậm 112→108%. ≈0.4–1.5 (lúc "Thư đã tới…") bóng suy nghĩ in: lá thư cạnh lò rèn nhỏ, "…" nhấp 8 fps. ≈1.6–2.6 (lúc "hay đã lạc?") lá thư trong bóng trôi sang nước gợn (8 fps) rồi dấu hỏi nhỏ in; mặt trời nhích qua vạch 1 nấc (8 fps). | Plaque `hook_text` rơi ≈0.25 ("THƯ TỚI" / "hay thư lạc?"), ấn đóng ≈0.55. Phụ đề `sub_b1` 0.00–3.02 | Plaque y 260–420; bà Hai cx≈560, y 800–1180; bóng suy nghĩ x 640–890, y 620–810 | Mở im lặng 0.0–0.15 rồi một nốt đàn tranh; tiếng chợ lao xao nhỏ + gà xa; giấy quét khi khối màu vào; ấn đóng thump thấp. |
| **B2** | 3.10–10.22 | **Tờ B.** (1) Cartouche làng + dân số. (2) "Giờ hẹn": mặt trời qua vạch; bà Hai quay sang đưa thúng gạo cho một khách (thôi chờ, làm việc khác). (3) Bà quay nhìn ngõ, **dấu hỏi lớn** in trên đầu; lò xóm Bến xa hiện, lửa nhấp. | Lùi 108→100% trong gap 2.80–3.10, rồi đẩy chậm 100→103%. ≈3.15 cartouche; ≈4.0 `village_stats` (lúc "một nghìn người"); ≈5.5–6.6 (lúc "giờ hẹn: quá giờ") mặt trời trôi qua vạch (8 fps); ≈6.6–7.7 (lúc "thì thôi chờ") bà đưa thúng cho khách, khách nhận; ≈8.2–9.0 (lúc "vẫn không biết") bà quay nhìn ngõ, dấu hỏi lớn in (reveal); ≈9.0–9.8 (lúc "bác Thiết đã nhận thư chưa") lò rèn xa in, lửa nhấp; chip `overdue_chip` in ≈6.0. Giữ ≥0.4s cuối. | Cartouche `village_name` (Alfa 64) + `village_stats` (serif); chip `overdue_chip` (mono 44). Phụ đề `sub_b2a` 3.10–5.45, `sub_b2b` 5.45–8.05, `sub_b2c` 8.05–10.45 | Cartouche y 260–420; chip y 1235–1320, x 300–780; dấu hỏi trên đầu bà Hai y 600–800; lò x 770–890 | Gió luỹ tre + gà xa; đàn tranh ostinato nhẹ; woodblock tách mỗi mảng chữ in; thúng gạo: gỗ khẽ; nốt đàn lơ lửng khi dấu hỏi in. |
| **B3** | 10.52–16.76 | **Tờ C.** Ba ô tranh xếp dọc, in lần lượt: (1) thư lạc dọc đường rơi xuống sông; (2) lò đã xong việc, người mang tin trả lời còn ở bến; (3) bác Thiết đang đập búa. Ba ô cùng trọng lượng. | Trượt phải→trái 0.25s ở gap 10.22–10.52. ≈10.6 plaque; ô 1 in ≈10.65 (lúc "thư lạc dọc đường"), thư rơi chạm nước ≈11.4, nước gợn 12 fps; ô 2 in ≈12.25 (lúc "thư tới, bác đã rèn xong"), ✓ chàm ≈13.2, Na ngồi ở bến in ≈14.0 (lúc "tin trả lời về chậm"), đường chấm giữa lò và bến nhấp 8 fps; ô 3 in ≈15.45 (lúc "bác đang rèn dở"), búa đập 2 nhịp ≈15.9, 16.2 (tia lửa nhỏ). Giữ cả ba ô ≥0.5s tới 16.76. | Plaque `head_three` ("BA CHUYỆN" / "có thể đã xảy ra"). Phụ đề `sub_b3a` 10.52–12.20, `sub_b3b` 12.20–15.45, `sub_b3c` 15.45–16.98 | Plaque y 260–420; ô 1 y 450–710, ô 2 y 730–990, ô 3 y 1010–1270; phụ đề y 1340–1460 | Giấy quét mỗi ô in; ô 1: thư rơi "phụt" nhẹ + nước; ô 2: gỗ "cạch" nhỏ; ô 3: búa đe bằng woodblock+chiêng nhỏ ×2; đàn tranh ba nốt đi xuống. |
| **B4** | 17.06–20.34 | **Tờ D.** Từ ô tranh về "nhìn từ quầy gạo": ba ô mờ đi, thu thành ba ô khung chấm giống hệt nhau cuối con đường vắng trong sương; chỉ còn bà Hai sau quầy. | Ba ô mờ 17.10–17.8 (8 fps, giảm độ đậm), thu nhỏ và trượt về cuối đường 17.8–18.8; camera về quầy: lùi 100→102%. ≈18.0 (lúc "cả ba chuyện") ba ô khung chấm hiện cạnh nhau, giống hệt (dấu hỏi nhỏ như nhau) ≈18.6; ≈19.2–20.2 (lúc "im lặng") nền im: **không** có gì chuyển động ngoài bà Hai nghiêng đầu ±3° 8 fps; sương lượn chậm. Giữ ≥1.0s. | Plaque `head_silence` ("NHÌN TỪ CHỢ" / "chỉ thấy im lặng"). Phụ đề `sub_b4` 17.06–20.55 | Plaque y 260–420; bà Hai cx≈560; ba ô x 640–890, y 760–880 | Nhạc thưa dần; gió rất khẽ; ở "im lặng" ≈19.4 nhạc ngừng 0.6s (khoảng lặng thật, không phải mõ). |
| **B5** | 20.64–31.04 | Ba cảnh cắt nhanh (mỗi cảnh ≈3s): **5A (Tờ G)** lệ biên nhận chạy trơn tru: Na đưa thư, bác Thiết đóng dấu đỏ lên mảnh giấy, Na mang biên nhận về. **5B (Tờ E, "hôm khác")** quá giờ không thấy biên nhận: bà Hai tay không; bà đưa lá thư thứ hai cho Na. **5C (Tờ G)** cái giá: bác Thiết cầm hai lá thư giống nhau, gãi đầu. | Chi tiết 3 phần dưới. Cuối nhịp giữ tableau 30.3–30.9 (bác Thiết cầm hai thư) để làm hình xuyên qua khi lật. | Plaque `head_receipt` ("BIÊN NHẬN" / "đóng dấu") thay ≈20.74 và giữ cả nhịp; chip `rule_resend` in ≈25.5 (giữ tới hết). Phụ đề `sub_b5a` 20.64–22.55, `sub_b5b` 22.55–24.85, `sub_b5c` 24.85–27.65, `sub_b5d` 27.65–29.65, `sub_b5e` 29.65–31.20 | Plaque y 260–420; Na ≥300px; bác Thiết cx≈640; chip y 1235–1320, x 100–900 (mono 44, 1 dòng); phụ đề y 1340–1460 | Lò: lửa bập bùng nhỏ; Na chạy: bước chân đất; **đóng dấu: woodblock "cộp" + giấy** (không mõ); giấy khi Na nhận; ở 5B nhạc thưa; ở 5C búa im, chỉ lửa lò; đàn tranh một nốt hẫng. |

**Chi tiết B5 (mốc ≈, chuẩn hoá bằng căn mốc):**
- **5A, 20.64–24.85** "Làng đặt lệ biên nhận: thư tới nơi, người nhận đóng dấu, gửi biên nhận về." Wash sang Tờ G trong gap 20.34–20.64. ≈21.8–22.6 (lúc "thư tới nơi") Na chạy vào từ trái (`run`) rồi `hold`, đưa lá thư cho bác Thiết (nhận bằng tay trái, búa đặt xuống). ≈22.7–23.7 (lúc "người nhận đóng dấu") bác Thiết ấn con dấu: **dấu tròn đỏ** in lên mảnh giấy trên đe (scale 1.2→1, 0.2s; "cộp" tại ≈23.1). ≈23.8–24.8 (lúc "gửi biên nhận về") Na cầm mảnh giấy có dấu, quay `dir`, chạy ra trái.
- **5B, 24.85–27.65** "Quá giờ không thấy biên nhận, người gửi gửi lại." Cắt sang Tờ E (chợ), mặt trời **trên vạch**, "hôm khác" (nền khác nhẹ: sương mỏng góc phải). ≈25.0–26.2 bà Hai nhìn ngõ phải, **tay không**, đường viền chấm của mảnh giấy trên quầy nhấp 8 fps (biên nhận chưa tới); chip `rule_resend` in ≈25.5. ≈26.3–27.5 (lúc "người gửi gửi lại") bà Hai đưa lá thư thứ hai cho Na (đứng ở ngõ, trước dải teal nhạt), Na nhận (`hold`) rồi quay chạy sang phải.
- **5C, 27.65–31.04** "Cái giá: có hôm lá thư đầu vẫn tới — bác Thiết cầm hai lá thư giống hệt nhau." Cắt về Tờ G. ≈27.8–29.6 (lúc "có hôm lá thư đầu vẫn tới") một lá thư thứ nhất đã nằm trên đe; Na (cảnh nhỏ, ngoài rìa phải) vừa đưa lá thứ hai: bác Thiết nhận, hai thư đặt cạnh nhau. ≈29.7–30.9 (lúc "cầm hai lá thư giống hệt nhau") bác Thiết nhấc cả hai lên ngang ngực, hai lá **vẽ y hệt nhau** (cùng nét ngang, cùng vị trí chấm đỏ nhỏ), đầu nghiêng ±3° 8 fps, "…" in trên đầu; không có chữ.

### Mặt sau (Engineering)

B6–B10 là **một tờ mặt sau**, sơ đồ đổi dần theo khái niệm. Giấy dó trơn, ấm, sợi dài, không điệp; hình mặt trước (tableau bác Thiết cầm hai thư ở cuối B5) **mờ xuyên qua** (~8% multiply, phản chiếu); nét đen + chàm, **một điểm nhấn đỏ duy nhất tại mỗi thời điểm**. Dịch vào safe zone, không dùng nguyên `engineering-frame.jpg`.

```
y 260-420   [ plaque đầu nhịp: ACK / RETRY / ⚠ timeout ≠ thất bại / AT-LEAST-ONCE / KHÁC VỚI LÀNG ]
y 450-1100  SƠ ĐỒ: bên gửi (x 100-260)   mũi tên (x 300-620)   bên nhận (x 640-860)
y 1110-1320 tag / chú giải (ack_full, ack_gloss, retry_limit, ...)  tối đa 2 dòng
y 1340-1460 Phụ đề
```

```mermaid
flowchart LR
  subgraph B6[ACK - biên nhận]
    S6["bên gửi (bà Hai thu nhỏ, nét chàm)"] ==>|"lá thư"| R6["bên nhận (bác Thiết thu nhỏ trước lò)"]
    R6 -.->|"DẤU TRÒN ĐỎ trên mũi tên đi ngược (đã nhận / hoặc / đã xử lý xong)"| S6
  end
  subgraph B7[RETRY - thử lại, có giới hạn]
    S7["bên gửi"] ==>|"lần đầu"| R7["bên nhận"]
    S7 -.->|"lần hai, nét đứt, nối tiếp"| R7
    S7 --- C7["bộ đếm 3 chấm, VẠCH CHẶN ĐỎ + cờ ! khi hết"]
  end
  subgraph B8["⚠ timeout ≠ thất bại"]
    S8["bên gửi: đồng hồ hết giờ (quạt đỏ), dấu ?"] ==>|"request"| R8["lò: chuyển màu XONG (teal) + ✓"]
    R8 -.->|"câu trả lời ĐỨT giữa đường (điểm đỏ)"| S8
  end
  subgraph B9[AT-LEAST-ONCE]
    S9["bên gửi: vòng gửi lại tới khi có ack (dấu đỏ)"] ==> Q9["hàng: 2 bản message giống nhau"] ==> R9["Bên nhận"]
  end
  subgraph B10[KHÁC VỚI LÀNG]
    T10["bác Thiết nhíu mày: hai thư GIỐNG NHAU"] --- M10["máy chủ: 2 bản vào -> làm 2 lần -> 2 ô kết quả"]
  end
```

Không quá 6 khối mỗi khung. Không có số trên sơ đồ. Bà Hai / lò / bác Thiết thu nhỏ vẽ **nét mực chàm (không tô màu)** để điểm đỏ duy nhất là dấu / quạt / điểm đứt / vạch chặn / ô kết quả thứ hai.

| Beat | Thời gian | Visual | Chuyển động / camera | Text overlay (biến) | Vị trí | Âm thanh |
|---|---|---|---|---|---|---|
| **B6** (ack) | 31.34–36.94 | Tờ G **lật** sang mặt sau (tableau bác Thiết mờ xuyên qua). Trái: **bà Hai thu nhỏ** (nét chàm, `sender_tag` "bên gửi"); phải: **bác Thiết thu nhỏ trước lò** (`receiver_tag` "bên nhận"). Mũi tên thư đi tới; **mũi tên ngược** mang **biên nhận có dấu tròn đỏ** thu nhỏ thành biểu tượng. | **Mõ ở 31.14** (trong gap 31.04–31.34). Lật 2D: mặt trước co `scaleX` về 0 trong 30.92–31.16, mặt sau mở 31.16–31.60. Plaque `ack_title` rơi ≈31.65, ấn đóng ≈31.95. ≈31.7–32.6 (lúc "Trong hệ thống, biên nhận là") bà Hai và bác Thiết thu nhỏ in, mũi tên thư vẽ ≈32.4. ≈32.7–33.6 (lúc "acknowledgement") tag `ack_full` in. ≈33.6–34.4 (lúc "ack") dấu tròn đỏ in trên mũi tên ngược, mũi tên ngược vẽ từ bác Thiết về bà Hai, tag `ack_term` in cạnh dấu. ≈34.5–35.7 (lúc "báo đã nhận") `ack_gloss_a` in. ≈35.8–36.8 (lúc "hoặc đã xử lý xong") `ack_gloss_or` + `ack_gloss_b` in. **Hai mức "đã nhận" và "đã xử lý xong" dùng cùng một dấu, không xếp hơn kém** (fact-check #2). Giữ ≥0.6s. | `ack_title`, `sender_tag`, `receiver_tag`, `ack_full`, `ack_term` (mono), `ack_gloss_a` / `ack_gloss_or` / `ack_gloss_b`. Phụ đề `sub_b6a` 31.34–33.50, `sub_b6b` 33.50–37.16. **Điểm đỏ: dấu biên nhận.** | Plaque y 260–420; bà Hai x 100–260, y 640–900; bác Thiết x 640–860, y 640–900; mũi tên thư y≈720, mũi tên ngược y≈840, dấu đỏ x≈460; tag y≈920; `ack_full` y 1010–1060; gloss y 1110–1170 (1 dòng, x 140–860) | Mõ (gỗ khô, 1 tiếng); giấy lật; ấn đóng; đàn tranh ngừng 0.3s rồi vào nốt nghiêm hơn ("giải thích thẳng"); dấu đỏ in: woodblock "cộp". |
| **B7** (retry) | 37.24–45.32 | Cùng sơ đồ. Thêm **mũi tên thứ hai nét đứt** nối tiếp mũi tên thư đầu (cùng đích). Bên dưới: **bộ đếm ba chấm**. Khi hết chấm: **vạch chặn đỏ** và **cờ "!" đỏ** bên bà Hai. | Wash đổi sơ đồ trong gap 36.94–37.24 (dấu ack mờ về nét chàm). ≈37.3 plaque `retry_title` thay. ≈37.4–38.4 (lúc "Gửi lại khi chưa thấy ack") mũi tên đầu đi, **không có dấu quay về**; ≈38.4–39.1 (lúc "là retry") mũi tên thứ hai nét đứt vẽ nối tiếp, tag `retry_term` in. ≈39.3–40.5 (lúc "Nhiều lỗi chỉ thoáng qua") một tia lóe nhỏ (hình) trên đường mũi tên rồi tắt (8 fps). ≈40.9–42.3 (lúc "thử lại sau một lúc thường được") mũi tên nét đứt tới đích, đích nhấp ✓ chàm một lần (không đỏ). ≈42.5–43.9 (lúc "giới hạn số lần") ba chấm tô dần từng chấm ≈42.8, 43.2, 43.6; `retry_limit` in ≈42.6. ≈44.1–45.2 (lúc "hết lượt thì báo lỗi") vạch chặn đỏ chặn mũi tên ≈44.2, cờ "!" đỏ giương bên bà Hai ≈44.5 (8 fps); **không có mũi tên nào mờ dần** (tức không "âm thầm bỏ"). Giữ ≥0.6s tới 45.32. | `retry_title` ("RETRY" / "thử lại"), `retry_limit` ("có giới hạn"), `retry_term` (mono "retry"). Phụ đề `sub_b7a` 37.24–39.15, `sub_b7b` 39.15–42.45, `sub_b7c` 42.45–44.05, `sub_b7d` 44.05–45.54. **Điểm đỏ: vạch chặn + cờ "!" (chỉ ở cuối nhịp).** | Plaque y 260–420; mũi tên y≈720 và y≈800 (nét đứt); bộ đếm x 380–620, y≈980; vạch chặn x≈680; cờ "!" x 100–220, y 560–700; `retry_limit` nối vào plaque (cùng dòng 2) | Woodblock tách mỗi mảng in; chấm đếm: tre "cạch" ×3 (cao dần); vạch chặn: gỗ trầm; cờ: giấy phất; nhạc ổn định. |
| **B8** (timeout ≠ thất bại) | 45.62–51.70 | Sơ đồ đổi trong **bong bóng suy nghĩ lớn** (viền đôi, đuôi bóng trỏ về bên gửi) = "chuyện có thể đã xảy ra". Ngoài bóng: bên gửi với **đồng hồ hết giờ (quạt đỏ)** và **dấu ?**. Trong bóng: request tới đích, **lò chuyển màu teal "xong" + ✓**; **mũi tên trả lời đứt giữa đường**. **Không có ✗ ở request hay ở lò.** | Wash trong gap 45.32–45.62 (cờ, vạch chặn, ba chấm tắt). ≈45.7 plaque `timeout_neq` thay: tam giác ⚠ (vẽ) + "TIMEOUT ≠ thất bại". ≈46.6–47.6 (lúc "hết giờ") kim đồng hồ chạm quạt đỏ, dấu ? in trên đầu bà Hai; **không chữ "thất bại" nào có ✗/đỏ/rung**. ≈47.7–48.5 (lúc "không có nghĩa là thất bại") **giữ yên**: chỉ dấu ? và đồng hồ, bong bóng suy nghĩ mở (viền nét đôi vẽ ra) để người xem hiểu đây là "có thể". ≈48.7–49.6 (lúc "Request có thể đã xử lý xong") mũi tên request chạy trong bóng tới lò (8 fps), ≈49.6 lò chuyển teal + ✓ chàm; quạt đỏ về nét chàm (nhường điểm đỏ). ≈50.45–51.3 (lúc "chỉ là câu trả lời bị mất") mũi tên trả lời đi từ lò về, **đứt giữa đường**: hai đầu mũi tên có khoảng hở, hai nét ngắn đỏ ở điểm đứt (không phải ✗), nhấp 8 fps. Giữ ≥0.4s tới 51.70. | `timeout_neq` (term mono + "≠" + "thất bại"; ⚠ vẽ). Phụ đề `sub_b8a` 45.62–48.55, `sub_b8b` 48.55–51.92. **Điểm đỏ: quạt (46.6–49.6), sau đó điểm đứt của câu trả lời.** | Plaque y 260–420; bên gửi x 100–260, y 640–900; bong bóng x 300–880, y 560–1000; lò x 640–860; đồng hồ trên đầu bà Hai x 120–240, y 520–620 | Woodblock tick nhẹ khi kim chạm quạt rồi **im 0.4s**; lò chuyển màu: chiêng nhỏ một tiếng trong; mũi tên đứt: giấy rách nhẹ; đàn tranh nốt hẫng. |
| **B9** (at-least-once) | 52.00–59.68 | Wash đổi sơ đồ (gap 51.70–52.00; bóng suy nghĩ tắt). **Vòng gửi lại** từ bên gửi sang bên nhận, lặp tới khi **dấu biên nhận đỏ** quay về thì vòng dừng. Sau đó: **hàng chờ** trước ô "Bên nhận" có **hai bản message giống hệt nhau** xếp nối đuôi nhau. | ≈52.1–53.2 (lúc "Cứ gửi lại") mũi tên thư đi, mũi tên nét đứt thứ hai đi theo (8 fps, vòng chàm về bên gửi). ≈53.3–54.0 (lúc "tới khi có ack") dấu tròn đỏ in trên mũi tên ngược, vòng dừng. ≈54.4–55.9 (lúc "message tới nơi ít nhất một lần") **một** lá thư chạm bên nhận, ✓ chàm; `alo_gloss_a` in ≈55.0. ≈56.1–57.7 (lúc "at-least-once delivery") plaque `alo_term` thay. ≈57.9–59.3 (lúc "Đổi lại, nó có thể tới hai lần") **bản thứ hai** (vẽ y hệt) hiện sau bản đầu trong hàng, `alo_gloss_b` in, khung đỏ mỏng ôm cả hai bản. Giữ ≥0.4s. | `alo_term` (mono), `alo_gloss_a` "ít nhất một lần", `alo_gloss_b` "có thể trùng". Phụ đề `sub_b9a` 52.00–56.05, `sub_b9b` 56.05–59.90. **Điểm đỏ: dấu ack (đến 55.9), sau đó khung ôm hai bản.** | Plaque y 260–420 (`alo_term` ≈ 460px); vòng gửi lại x 300–620, y 560–840; hàng chờ x 400–640, y 880–960; `alo_gloss_a`/`b` một dòng y 1110–1170 | Woodblock tách khi mũi tên đi; ack: "cộp"; bản thứ hai hiện: giấy đặt khẽ; đàn tranh nốt chọn. |
| **B10** (khác với làng) | 59.98–67.18 | Sơ đồ đổi (gap 59.68–59.98). Nửa trái: **bác Thiết thu nhỏ** (nét chàm) nhìn hai lá thư giống nhau, **nhíu mày** (lông mày rậm), dấu "=" giữa hai thư (nét chàm). Nửa phải: **máy chủ** (biểu tượng server ds02) nhận **hai bản vào hàng**, xử lý từng bản, ra **hai ô kết quả**. | ≈60.0–61.1 (lúc "Khác với làng ở chỗ") plaque `differs_label` thay, giữ hết nhịp. ≈61.3–63.2 (lúc "bác Thiết nhìn là biết hai lá thư giống nhau") bác Thiết thu nhỏ in, hai thư in, "=" in, lông mày nhíu (8 fps). ≈63.5–64.3 (lúc "Máy thì không") bác Thiết mờ về nền (nhường), máy chủ in. ≈64.5–66.0 (lúc "Không được thiết kế để nhận ra bản trùng") hai bản vào hàng trước máy chủ, **máy chủ không có nét "nhìn"/bộ lọc** (cố ý trống). ≈66.0–67.0 (lúc "nó sẽ làm cả hai lần") bản 1 qua máy → ô kết quả 1 ≈66.2; bản 2 qua máy → ô kết quả 2 (đỏ) ≈66.7. Giữ ≥0.2s tới 67.18 (lật về ngay sau). | `differs_label` ("KHÁC VỚI LÀNG" / "máy không tự nhận ra bản trùng"). Phụ đề `sub_b10a` 59.98–63.35, `sub_b10b` 63.35–66.05, `sub_b10c` 66.05–67.30. **Điểm đỏ: ô kết quả thứ hai.** | Plaque y 260–420; bác Thiết x 100–330, y 560–880; hai thư x 140–300, y 900–980; máy chủ x 520–760, y 560–860; hai ô kết quả x 760–880, y 650/760 (x>900 trống) | Woodblock tách mỗi mảng in; máy xử lý: tick đều ×2 (gỗ, không điện tử); ô kết quả 2: gỗ trầm; đàn tranh nốt dừng nhạt. |

### Quay lại mặt trước, teaser và đuôi

| Beat | Thời gian | Visual | Chuyển động / camera | Text overlay (biến) | Vị trí | Âm thanh |
|---|---|---|---|---|---|---|
| **B11** | 67.48–71.48 | **Tờ L.** Quay về mặt trước: bà Hai ngồi sau quầy, **biên nhận có dấu tròn đỏ** giơ trong tay, mặt trời ở đỉnh cung đúng vạch đỏ, **con ấn đỏ** đóng ở góc tranh. | Lật ngược 2D: co `scaleX` mặt sau 67.18–67.42, mở mặt trước 67.42–67.80. Khoá khung. Cartouche đỏ son in ≈67.65 (câu 1: "Im lặng không có nghĩa là thất bại."), câu 2 hiện thêm dòng dưới trong cùng cartouche ≈69.65 (lúc "Nó chỉ có nghĩa là mình chưa biết."). Ấn đóng ≈70.4 (scale 1.35→1) ở góc trái-trên. Bà Hai nhìn biên nhận rồi nhìn ngõ (đầu nghiêng 8 fps). Giữ cartouche tới 71.70. | `closing_line` cartouche đỏ son 44px (3 dòng), làm **phụ đề thay thế** cho nhịp này | Cartouche y 1160–1400, x 100–900; ấn x≈180, y≈330; bà Hai y 800–1150 | Đàn tranh giai điệu đầy; ấn đóng thump + giấy dính; sáo kéo dài. |
| **B12 teaser** | 71.78–74.34 | **Tờ M.** Sân lò: bác Thiết đặt **hai lá thư giống hệt nhau** cạnh nhau trên đe; bên cạnh **hai con dao đang nguội** trên giá chàm. | Trượt phải→trái 0.25s ở gap 71.48–71.78. Đẩy chậm 100→103%. ≈71.85 plaque `next_ep`. ≈72.1–73.0 (lúc "Nhưng rồi…") bác Thiết đặt lá thứ nhất xuống đe, lá thứ hai ≈72.9 (8 fps); ≈73.2–74.2 (lúc "bác Thiết nhận hai lá thư giống hệt nhau") camera đẩy nhẹ vào đe; khói nguội trên hai con dao; lửa lò nhấp. Nhịp 2.56s ngắn nên chỉ 2 chuyển động (đặt thư, đẩy máy). | Plaque `next_ep` ("TẬP SAU" / "Hai con dao cho một đơn hàng"). Phụ đề `sub_b12` 71.78–74.62 | Plaque y 260–420; đe x 520–760, y 1000–1100; giá dao x 380–500 | Nhạc hẫng: sáo kết ở nốt chưa giải; lửa lò bập bùng; thư đặt xuống: giấy khẽ ×2. |
| **Khoảng lặng / wash** | 74.34–74.94 | Tranh B12 **rút về giấy trắng**. | 74.40–74.90 wash (8 fps): mảng màu rút dần, còn nét đen mờ rồi giấy trắng. Phụ đề `sub_b12` tắt 74.62–74.78. Nhạc nhỏ dần, nốt sáo tắt. | — | — | Im lặng gần như hoàn toàn 74.7–74.94. |
| **B13 outro + đuôi** | 74.94–77.26 (VO outro) → **79.50** (hết đuôi) | Giấy trắng, **con ấn đỏ** giữa khung kèm **plaque miễn trừ** (2 dòng: làng hư cấu, giọng TTS) hiện **cùng lúc câu outro được đọc**; phụ đề cháy hiện nguyên văn câu outro ở vị trí phụ đề chuẩn. | 74.94–75.14 ấn đóng giữa khung (scale 1.35→1); 74.94–75.29 plaque reveal (bắt đầu ngay ở start của outro); giữ tĩnh tới 79.50 (plaque **4.56s**, ≥3s). Nhạc: một nốt đàn tranh ngân ≈75.30 (thấp hơn VO ~10 dB), tắt dần 77.8–78.8, **im lặng 78.8–79.5**. Phụ đề `sub_outro` in 74.94 (reveal 0.2s), giữ tới 77.86 rồi fade. VO xong 77.26; sau đó còn 2.24s (≥0.8s yêu cầu). | `disclaimer_fiction` + `disclaimer_tts` (hai dòng trong một plaque nhỏ, 44px); `sub_outro` (= `outro_line`) | Ấn y≈760 (cao ≈110px); plaque y 950–1130, x 100–900; phụ đề y 1340–1460 (**không chạm plaque**: cách 210px) | Một nốt đàn tranh ngân, VO outro, sau đó im lặng hoàn toàn. |

## Phụ đề: nguyên văn từng mẩu

Nguyên văn lấy từ `text` trong `vo.json`, chỉ cắt ở dấu câu hoặc ranh giới câu. Mốc ≈ ước theo âm tiết; chuẩn hoá bằng căn mốc từ audio trước khi dựng. Ghép các mẩu trong một nhịp ra đúng `text` của nhịp đó. Mọi mẩu tối đa 2 dòng ở 44px.

| Id | ≈ Bắt đầu–kết thúc (s) | Nội dung |
|---|---|---|
| `sub_b1` | 0.00–3.02 | Quá giờ Ngọ. Thư đã tới… hay đã lạc? |
| `sub_b2a` | 3.10–5.45 | Làng Đình Sinh, năm ấy có một nghìn người. |
| `sub_b2b` | 5.45–8.05 | Bà Hai đã có giờ hẹn: quá giờ thì thôi chờ. |
| `sub_b2c` | 8.05–10.45 | Nhưng bà vẫn không biết bác Thiết đã nhận thư chưa. |
| `sub_b3a` | 10.52–12.20 | Có khi thư lạc dọc đường. |
| `sub_b3b` | 12.20–15.45 | Có khi thư tới, bác đã rèn xong, chỉ là tin trả lời về chậm. |
| `sub_b3c` | 15.45–16.98 | Có khi bác đang rèn dở. |
| `sub_b4` | 17.06–20.55 | Nhìn từ quầy gạo, cả ba chuyện trông giống hệt nhau: im lặng. |
| `sub_b5a` | 20.64–22.55 | Làng đặt lệ biên nhận: thư tới nơi, |
| `sub_b5b` | 22.55–24.85 | người nhận đóng dấu, gửi biên nhận về. |
| `sub_b5c` | 24.85–27.65 | Quá giờ không thấy biên nhận, người gửi gửi lại. |
| `sub_b5d` | 27.65–29.65 | Cái giá: có hôm lá thư đầu vẫn tới — |
| `sub_b5e` | 29.65–31.20 | bác Thiết cầm hai lá thư giống hệt nhau. |
| `sub_b6a` | 31.34–33.50 | Trong hệ thống, biên nhận là acknowledgement — |
| `sub_b6b` | 33.50–37.16 | gọi tắt là ack: bên nhận báo đã nhận, hoặc đã xử lý xong. |
| `sub_b7a` | 37.24–39.15 | Gửi lại khi chưa thấy ack là retry. |
| `sub_b7b` | 39.15–42.45 | Nhiều lỗi chỉ thoáng qua: thử lại sau một lúc thường được. |
| `sub_b7c` | 42.45–44.05 | Nhưng phải có giới hạn số lần — |
| `sub_b7d` | 44.05–45.54 | hết lượt thì báo lỗi, không âm thầm bỏ. |
| `sub_b8a` | 45.62–48.55 | Điều quan trọng: hết giờ không có nghĩa là thất bại. |
| `sub_b8b` | 48.55–51.92 | Request có thể đã xử lý xong, chỉ là câu trả lời bị mất. |
| `sub_b9a` | 52.00–56.05 | Cứ gửi lại tới khi có ack thì message tới nơi ít nhất một lần — |
| `sub_b9b` | 56.05–59.90 | at-least-once delivery. Đổi lại, nó có thể tới hai lần. |
| `sub_b10a` | 59.98–63.35 | Khác với làng ở chỗ: bác Thiết nhìn là biết hai lá thư giống nhau. |
| `sub_b10b` | 63.35–66.05 | Máy thì không. Không được thiết kế để nhận ra bản trùng, |
| `sub_b10c` | 66.05–67.30 | nó sẽ làm cả hai lần. |
| B11 | 67.65–71.70 | thay bằng cartouche đỏ son `closing_line` (cùng nguyên văn: "Im lặng không có nghĩa là thất bại. Nó chỉ có nghĩa là mình chưa biết.") |
| `sub_b12` | 71.78–74.62 | Nhưng rồi… bác Thiết nhận hai lá thư giống hệt nhau. |
| `sub_outro` (= `outro_line`) | 74.94–77.86 | Follow kênh và ấn thích để không bỏ lỡ video mới! |

Các mẩu tắt ≥0.08s trước khi mẩu sau in; cột "kết thúc" là mốc giữ lý tưởng, motion-producer thu về `start` mẩu sau − 0.08s khi có chồng.

## Bảng biến chữ (tái dùng cho bản EN, tạm dừng)

Thuật ngữ giữ nguyên chính tả gốc trong mọi ngôn ngữ. Chuỗi có " — " tách thành tiêu đề + dòng phụ. Mũi tên, ✓, ⚠, "…", dấu hỏi, đồng hồ, quạt đỏ, cờ "!", dấu tròn vẽ bằng hình.

| Khoá | Giá trị VI | Ghi chú |
|---|---|---|
| `hook_text` | Thư tới — hay thư lạc? | plaque B1; script: "Thư tới — hay thư lạc?"; `ASSUMPTION` |
| `village_name` | Làng Đình Sinh | cartouche B2 dòng 1 |
| `village_stats` | 1.000 người | dấu chấm ngăn nghìn (EN: 1,000); `ASSUMPTION` |
| `overdue_chip` | Quá giờ → ? | mono 44; mũi tên "→" kiểm glyph |
| `head_three` | Ba chuyện — có thể đã xảy ra | plaque B3 |
| `head_silence` | Nhìn từ chợ — chỉ thấy im lặng | plaque B4; script dùng ":" ("Nhìn từ chợ: chỉ thấy im lặng"), đổi thành " — " theo quy ước plaque, cùng chữ |
| `head_receipt` | Biên nhận — đóng dấu | plaque B5; script: "Biên nhận đóng dấu", tách thành 2 phần theo quy ước |
| `rule_resend` | Không thấy biên nhận → gửi lại | chip B5, mono 44, 1 dòng (≈31 ký tự) |
| `ack_title` | ACK — biên nhận | plaque B6; script: "ACK · acknowledgement · biên nhận" |
| `ack_full` / `ack_term` | acknowledgement / ack | mono; tag trên sơ đồ B6 |
| `sender_tag` / `receiver_tag` | bên gửi / bên nhận | tag nhỏ trên sơ đồ B6; "bên nhận" có trong VO, "bên gửi" gần với "người gửi" nhịp 5 (xem #8) |
| `ack_gloss_a` / `ack_gloss_or` / `ack_gloss_b` | đã nhận / hoặc / đã xử lý xong | một dòng dưới sơ đồ B6, cùng một dấu |
| `retry_title` | RETRY — thử lại | plaque B7 |
| `retry_limit` | có giới hạn | nối vào dòng 2 plaque B7 ≈42.6 |
| `retry_term` | retry | mono; tag trên mũi tên nét đứt B7 |
| `timeout_neq` | TIMEOUT ≠ thất bại | plaque B8 (có ⚠ vẽ bằng hình, term mono); kiểm glyph `≠`; script: "⚠ `timeout` ≠ thất bại" |
| `alo_term` | at-least-once | mono, plaque B9 |
| `alo_gloss_a` / `alo_gloss_b` | ít nhất một lần / có thể trùng | script: "= ít nhất một lần — có thể trùng"; hiện tách hai lần (≈55.0 và ≈58.0) |
| `differs_label` | Khác với làng — máy không tự nhận ra bản trùng | plaque B10; script: "Khác với làng: máy không tự nhận ra bản trùng" |
| `closing_line` | Im lặng không có nghĩa là thất bại. Nó chỉ có nghĩa là mình chưa biết. | cartouche đỏ son 3 dòng; nhãn `OPINION` trong script (câu kết series, đúng về kỹ thuật) |
| `next_ep` | Tập sau — Hai con dao cho một đơn hàng | "Tập sau" là phần đầu; script: "Tập sau: Hai con dao cho một đơn hàng" |
| `outro_line` = `sub_outro` | Follow kênh và ấn thích để không bỏ lỡ video mới! | phụ đề cháy nguyên văn; lấy từ `series/dinh-sinh/outro.vi.txt`, **không sửa** |
| `disclaimer_fiction` | Làng Đình Sinh là làng hư cấu. | theo `publish-notes.md` |
| `disclaimer_tts` | Giọng đọc được tạo bằng TTS. | |
| `sub_*` | xem bảng phụ đề | đồng bộ với `vo.json` (`text`) |

## Nhân vật và prop dùng

**Nhân vật (`cast.js`):** `baHai` (B1–B5, B6 và B8 thu nhỏ nét chàm, B11; dáng thường, `shade:true` ở B1), `bacThiet` (B3 ô 3, B5A/B5C, B6/B10 thu nhỏ nét chàm, B12), `na` (B3 ô 2, B5; dáng `run`/`hold`/`stand`/`sit`). Không dùng: `cam`, `danQuaiThao`, `chuTao`, `quyt`, `dua`, `mit`, `cuBa`, `ongLanh`, `ongCong`, `anhTuan`, `thayPhuc`, `nguoiLa`. Không gắn tên chữ lên hình. Đã đối chiếu `series/dinh-sinh/cast.md`.

## Ghi chú cho motion-producer

- Mọi `start` lấy từ `vo.json`; frame = round(giây × 24). Đặt VO ở frame 0, không đổi tốc độ. Tổng **1908 frame**. Nhịp outro (`kind: "outro"`) bắt đầu ở frame **1799**, VO kết thúc ở frame **1854**; hình kết thúc ở frame **1908**.
- **Đuôi bắt buộc:** ấn đỏ + `disclaimer_fiction` + `disclaimer_tts` **hiện đúng lúc** outro bắt đầu (74.94), plaque giữ ≥3s (thực tế 4.56s), kết thúc hình ≥0.8s sau khi outro đọc xong (thực tế 2.24s). Phụ đề outro ở vị trí chuẩn (y 1340–1460), plaque ở y 950–1130: **không chồng nhau, không dưới y=1470**. Kiểm trên khung UI TikTok/Reels/Shorts.
- Wash B12 → giấy trắng nằm trong khoảng lặng 74.34–74.94; không bắt đầu trước khi VO nhịp 12 kết thúc (74.34).
- **⚠ B8 (timeout ≠ thất bại) — kiểm lại từng khung:** (1) không ✗, không màu đỏ, không rung/giật trên request, trên lò hay trên chữ "thất bại"; (2) lò chỉ chuyển "xong" **trong bong bóng suy nghĩ** (đây là một khả năng, đúng với "có thể đã xử lý xong"), bên ngoài bóng chỉ có đồng hồ hết giờ và dấu ?; (3) điểm hỏng duy nhất là **câu trả lời đứt**, vẽ bằng khoảng hở + hai nét ngắn, không phải ✗; (4) không vẽ nguyên nhân vì sao mất (không sét, không đứt cầu), không thêm thuật ngữ; (5) giữ yên khoảng 47.7–48.5, không hoạt hoá thêm gì trong lúc VO nói "không có nghĩa là thất bại".
- **⚠ B10 (máy không tự nhận ra bản trùng):** hai bản vào máy chủ và ra hai kết quả; **không** vẽ máy "biết" hay "cố tình" làm hai lần, không vẽ bộ lọc, không gợi ý cách chữa (dành cho tập 7). Chữ trên hình "máy không tự nhận ra bản trùng" ngắn hơn lời đọc (có điều kiện "không được thiết kế để…"): giữ điều kiện bằng phụ đề nguyên văn, không rút gọn phụ đề.
- B6: hai mức "đã nhận" / "đã xử lý xong" dùng **cùng một dấu**, nối bằng "hoặc"; không vẽ cái nào hơn cái nào (fact-check #2: hai mức khác nhau tuỳ hệ thống, video không đi vào).
- B7: bộ đếm là ba chấm **không số**; cờ "!" chỉ hiện ở cuối nhịp (lúc "báo lỗi"); không có mũi tên nào mờ dần. Không nói/vẽ chờ bao lâu giữa các lần (backoff, jitter dành tập 8).
- B9: chỉ vẽ tới "hai bản"; không vẽ thêm bản thứ ba hay đường "khử trùng". Hai bản **giống hệt nhau**, cả nét lẫn vị trí chấm đỏ nhỏ.
- Mõ **một lần** (31.14). Không dùng mõ cho tick hay "cộp".
- **Cảnh bác Thiết:** khăn đỏ, tạp dề da vàng, búa; giữ vật đỏ khác ngoài bán kính ~150px quanh đầu. Dấu đóng ở B5A nằm trên đe, thấp hơn đầu ≥250px.
- **Cảnh Na:** khăn trắng cần dải teal nhạt phía sau (B5A, B5B) hoặc nền chàm nhạt; kiểm trên điện thoại xem khăn có biến mất không.
- Kiểm thử trên điện thoại: xem preview trong khung UI TikTok/Reels/Shorts (phụ đề không bị che, phải/dưới trống).
- Không thêm lời đọc, thuật ngữ, con số hay nhãn kỹ thuật ngoài bảng biến. Phát hiện ý kỹ thuật cần đổi → ghi vào "Vấn đề cần xử lý" và báo quay lại fact-check.

## Điểm chưa chắc / cần user hoặc lead xem

1. **Mốc con (≈) là ước theo âm tiết.** Cần căn mốc từ audio trước khi dựng (phương pháp ds05: silencedetect + onset từng từ), đặc biệt: B2 (3 câu), B3 (3 câu), B5 (5 mẩu trong 10.4s), B7 (4 mẩu), B10, và vị trí đọc "ack", "retry", "at-least-once".
2. **Mõ không nằm trong VO.** Script ghi "(tiếng mõ)" ở nhịp 6, VO không đọc. Mõ thêm vào như SFX ở 31.14 (gap 31.04–31.34), lật 2D ôm hai bên (co 30.92–31.16, mở 31.16–31.60; phần co bắt đầu 0.12s trước khi VO nhịp 5 kết thúc, tableau đã giữ yên từ 30.3).
3. **Phát âm / nhận dạng.** `asr_diffs` trong `vo.json`: nhịp 1 "giờ Ngọ" → "dở ngọt"; nhịp 3 "dở" → "giờ"; nhịp 4 "nhìn từ quầy" → "niên tôi quay"; nhịp 5 "làng" → "lăng"; nhịp 6 "ack bên" → "act biên"; nhịp 7 "ack" → "act", "âm" → "ngâm"; nhịp 9 "ack" → "ác"; nhịp 12 "nhưng rồi bác Thiết" → "và kiếp". Đây là kiểm tra sơ bộ bằng máy, không phải nghe; **QA phải nghe lại**, nhất là "ack" (đọc thành "ác"/"act" thì chữ trên hình "ACK" và phụ đề không khớp tai), "retry", "message", "at-least-once delivery", "request", "Ngọ". Tôi chưa kiểm `series/dinh-sinh/pronunciation.tsv` có đủ các thuật ngữ này; nếu phải làm lại nhịp TTS, mọi mốc sau nhịp đó dịch và phải cập nhật lưới.
4. **Phiên bản script.** `script.vi.md` vẫn ghi "Phiên bản: v2" và "Lịch sử sửa" chỉ có v2, trong khi nội dung nhịp 6 đã là "Trong hệ thống" (v3 theo `fact-check.md`). Storyboard dựng theo nội dung hiện tại (khớp `vo.json`). Gợi ý cập nhật tiêu đề phiên bản.
5. **Na thay Cam, và dáng bác Thiết.** Script ghi "Na mang về" nên ds06 dùng Na (khăn trắng; cần dải teal nhạt). Cam không xuất hiện. Nếu muốn nhất quán với ds05 (Cam đưa thư), đó là đổi script, báo lại. `cast.js` chưa có dáng "bác Thiết cầm hai lá thư và gãi đầu" hay "đặt búa, tay trống nhận thư": dựng bằng prop vẽ thêm (thư ở tay, "…" trên đầu, nghiêng đầu ±3°); nếu nhìn gượng thì thêm dáng vào `cast.js` + `cast.md` (cộng thêm, không đổi gì đã có).
6. **Tờ đơn của bà Hai (B1).** Script ghi "bà Hai cầm tờ đơn"; storyboard để tờ đơn trên quầy trước mặt vì dáng `shade:true` dùng tay che nắng. Nếu muốn đúng chữ, cần dáng cầm đơn mới.
7. **Bộ đếm "lần 1, 2, 3 — dừng" (B7).** Script ghi số; storyboard dùng ba chấm không số để không hàm ý "ba lần" là chuẩn (fact-check nhịp 7: chỉ nói "có giới hạn số lần", chi tiết dành tập 8). Nếu người duyệt muốn đúng số theo script, ghi rõ là minh hoạ (`ASSUMPTION`).
8. **Sơ đồ ack: "consumer → producer" trong gợi ý visual của script** được thay bằng "bên nhận → bên gửi" vì VO nói "bên nhận" và hai từ producer/consumer không nằm trong lời đọc hay on-screen của tập này. Nếu muốn thêm chú thích producer/consumer, đó là thuật ngữ mới (cần quay lại script/fact-check).
9. **Đồng hồ + quạt đỏ ở mặt sau (B8)** là mặt tròn hiện đại, ngoài thế giới làng; lấy từ mô-típ ds05, nối bằng cung mặt trời ở B1–B2. Nếu QA muốn thuần làng, thay bằng bình đồng hồ nước.
10. **Phụ đề giữ ngắn hơn quy tắc max(1.8s, nói + 0.6s):** `sub_b3a` (1.68s), `sub_b3c` (1.53s), `sub_b7d` (1.49s), `sub_b10c` (1.25s, chồng ranh giới lật), `closing_line` ở B11 (4.05s < nói + 0.6 = 4.6s; nhịp sau bắt đầu 0.3s sau khi VO nhịp 11 kết thúc). Mẩu sau thay ngay; QA xác nhận đọc kịp.
11. **Đổi dấu trong plaque:** `head_silence`, `head_receipt`, `differs_label`, `next_ep` (":"/"·" → " — ") để khớp quy ước plaque; chữ không đổi. `timeout_neq` dùng "≠" trong chữ (kiểm glyph trong Noto Sans Mono); ⚠ vẽ bằng hình (không phụ thuộc font).
12. **B5 dày (10.4s, ba cảnh, năm mẩu phụ đề).** Mỗi cảnh ≈3s, chip `rule_resend` in giữa nhịp. Nếu QA thấy rối, bỏ cảnh trung gian của 5B bằng cách ghép chip vào 5A, hoặc kéo dài tableau 5C.
13. **B12 chỉ 2.56s.** Chỉ có plaque + hai chuyển động; hai con dao nguội là chi tiết nhỏ, nếu không đọc ra thì bỏ bớt, giữ hai lá thư.
14. **Chung với ds01–05:** cast chưa được user xem lại; 24 fps chưa xác nhận trên từng nền tảng; safe zone chưa xác minh; chưa có chuyên gia kiểm tra bảng màu/chất liệu (bible §8). Hai điểm từ memory dự án: tránh vàng chiếm diện tích lớn (đã áp dụng), tách màu nhân vật/đạo cụ/nền (đã áp dụng cho bác Thiết, Na, bà Hai).

## Vấn đề cần xử lý (để quay lại script/fact-check hoặc người quyết)

Không sửa script/VO/fact-check. Chỉ ghi nhận:

1. **Không phát hiện mâu thuẫn thời gian** giữa `vo.json` và script: `start`/`duration` nối đúng (gap 0.3s; nhịp 12 → outro 0.6s), tổng 77.26s, 13 nhịp (12 + outro); cột thời điểm của script (~91s) lệch ~14s so với VO thật, đã bỏ.
2. **Không phát hiện vấn đề kỹ thuật mới** từ việc dựng hình: sơ đồ B6–B10 chỉ vẽ lại các câu đã verified (S1–S6) trong fact-check; "Trong hệ thống" đã dùng ở nhịp 6. Lưu ý fact-check: sơ đồ ack ở mức khái niệm (ack có thể đi về broker thay vì về producer); không tính lỗi.
3. **Outro** là lời kêu gọi kênh, không phải phát biểu kỹ thuật; không có nhãn FACT/OPINION (bible §5).
4. Số phiên bản trong tiêu đề script chưa cập nhật (xem #4 ở trên); không ảnh hưởng nội dung.

## Metadata đăng bài (nháp)

> `publisher-prep` hoàn thiện thành `publish.md`. Không clickbait; chỉ hứa điều video có (ack là biên nhận; retry là thử lại, có giới hạn; hết giờ không có nghĩa là thất bại, request có thể đã xử lý xong chỉ là câu trả lời mất; gửi lại tới khi có ack thì message tới ít nhất một lần nhưng có thể trùng; máy không tự nhận ra bản trùng nếu không được thiết kế). Chỉ bản VI (EN tạm dừng).

- **Tiêu đề:** Thư lạc hay chỉ đến chậm? — ack và retry (Chuyện làng Đình Sinh #6)
- **Mô tả:**
  ```
  Quá giờ Ngọ mà chưa có tin, bà Hai không biết thư đã tới lò rèn hay đã lạc. Nhìn từ chợ, ba chuyện có thể xảy ra trông giống hệt nhau: im lặng. Trong hệ thống, biên nhận là acknowledgement, gọi tắt là ack: bên nhận báo đã nhận, hoặc đã xử lý xong. Gửi lại khi chưa thấy ack là retry; nhiều lỗi chỉ thoáng qua nên thử lại thường được, nhưng phải có giới hạn số lần. Hết giờ không có nghĩa là thất bại: request có thể đã xử lý xong, chỉ là câu trả lời bị mất. Cứ gửi lại tới khi có ack thì message tới nơi ít nhất một lần (at-least-once delivery), đổi lại nó có thể tới hai lần, và máy không tự nhận ra bản trùng nếu không được thiết kế để làm vậy.
  Chuyện làng Đình Sinh, tập 6/30.

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
  ```
- **Hashtag:** #ChuyệnLàngĐìnhSinh #Retry #SystemDesign #LậpTrình #KỹSưPhầnMềm #HọcIT
- **Ghi chú nền tảng:** Facebook Reels bật khai báo AI; TikTok bật nhãn AI cho tới khi xác minh; YouTube Shorts không bắt buộc theo tiêu chí hiện tại, trả lời trung thực nếu Studio hỏi về giọng tổng hợp. Con người đăng, agent không tự đăng. Phụ đề/SRT phải có câu outro.
- **Nguồn (để mô tả/bình luận ghim nếu cần):** S1–S6 (chi tiết ở `research/sources.md`; fact-check đã đối chiếu nguyên văn).

## Lịch sử sửa
- **v1 (2026-10-27)** — bản đầu theo `script.vi.md` (nội dung v3, "Trong hệ thống") và `vo.json` mới (77.26s, 12 nhịp + outro 74.94s), đuôi kéo dài tới 79.50s, tổng 1908 frame.
