# Storyboard — 2026-007-ds07-hai-con-dao-mot-don

- **Tập:** ds07 "Hai con dao cho một đơn hàng" · `script.vi.md` **v3** (nhịp 7 "Trong hệ thống"). Fact-check `passed`. Chỉ bản **vi** (bản EN tạm dừng), nhưng mọi chữ vẫn là biến để sau này localize.
- **Công cụ chính:** `lemo-opuscar`, style `dong-ho` (`brand/styles/dong-ho/`), 1080×1920, **24 fps**. Lý do: giữ một style cho cả mùa (`docs/06-tooling.md`); series flagship có phong cách nghệ thuật. Dùng lại engine và bộ nhân vật đã dựng, hiệu ứng lật 2D mặt trước ↔ mặt sau, sơ đồ mặt sau kiểu ds02–06 (giấy dó trơn, mực chàm, một điểm nhấn đỏ).
- **⚠ Thời lượng — tạm tính, phải cập nhật sau khi TTS lại.** `assets/audio/vo.vi/vo.json` hiện có là **bản cũ**: 14 nhịp, tổng 78.06s, nhịp 7 còn đọc "Trong phần mềm" (script v3 đã đổi sang "Trong hệ thống", ghi chú "VO cần TTS lại") và **chưa có nhịp `outro`** (`kind: "outro"`, ds≥05 do `scripts/tts/render.py` thêm). Mọi mốc dưới đây dựng từ `vo.json` cũ; sau khi TTS lại, `start`/`duration` từ nhịp 7 trở đi lệch nhẹ (đổi "phần mềm" → "hệ thống" gần như cùng độ dài, nhưng phải đo lại), và outro được nối thêm. **Dự kiến theo ds06:** outro bắt đầu sau nhịp 14 + 0.6s = **≈78.66s**, dài ≈2.32s (hết ≈80.98s), đuôi thêm 2.24s → hình kết thúc **≈83.22s = 1997 frame** (trong khoảng 30–90s). Cột "Thời điểm" của script (~93s) bị bỏ. Đã đối chiếu `vo.json`: `start + duration + 0.3s = start` nhịp sau; tổng 78.06 khớp.
- **Nhạc / SFX:** đàn tranh (mẫu thật, CC0), sáo (flute thay thế, không phải sáo trúc thật), woodblock, chiêng nhỏ, foley giấy/gỗ/nước/mưa/lửa lò/búa/gạo. **Mõ chỉ dùng một lần, lúc lật sang mặt sau (nhịp 7, ≈31.49s, trong gap 31.34–31.64)** (bible §8). Mọi tick/cộp/đóng dấu dùng woodblock hoặc foley, không dùng mõ. Không dùng nhạc có bản quyền; ghi license từng mẫu vào `assets/LICENSES.md` của tập (khuôn lấy từ ds05/ds06). Mix: nhạc thấp hơn VO ~8 dB, ambience ~4 dB, −14 LUFS, true peak ≤ −1 dBTP, `mux.sh` grain 0.
- **Giọng đọc:** TTS VieNeu-TTS v3 Turbo, Thanh Bình. Đặt VO tại 0.00s; **không** cắt hay giãn. Mọi mốc tính từ `start` trong `vo.json`. Script ghi "(tiếng mõ)" ở nhịp 7 nhưng VO **không** đọc, nên mõ là SFX thêm vào ở gap. Nhiều từ tiếng Anh trong lời đọc ("idempotency", "idempotency key", "deduplication", "message", "idempotent", "Follow"): QA phải nghe lại (xem "Điểm chưa chắc" #3).
- **Nhãn bắt buộc:** `disclaimer_fiction` + `disclaimer_tts` hiện ở đuôi **cùng lúc** câu outro. Chân mô tả đầy đủ theo `series/dinh-sinh/publish-notes.md`.
- **Câu outro cố định (bible §5):** "Follow kênh và ấn thích để không bỏ lỡ video mới!" Phụ đề cháy hiện **nguyên văn** (biến `outro_line` = `sub_outro`, nguồn `series/dinh-sinh/outro.vi.txt`). Không sửa chữ, không bỏ. Outro nằm **sau teaser** (B14).
- **Nhãn "minh hoạ" của khoá (script, nhịp 8):** `Idempotency-Key: 7f3a9c…` luôn đi kèm nhãn `key_note` trên màn hình (xem B8). Không có lúc nào hiện khoá mà thiếu nhãn.

## Tái sử dụng và dựng mới

**Tái dùng (file cụ thể):**
- Engine + nhân vật: `brand/styles/dong-ho/demo/print.js`, `kit.js`, `cast.js`, `pages.js` (cùng `scene.js`, `main.js` nếu cần theo bible §8).
- Props ds03: `episodes/2026-003-ds03-dung-cho-o-ngo/video/props.js` (quầy chợ, mái chợ, bến đò, nước 12 fps, lò rèn cỡ nhỏ, kho thóc).
- Props + timeline ds05/ds06: `episodes/2026-005-ds05-cho-den-bao-gio/video/props.js`, `video/story.js`; `episodes/2026-006-ds06-thu-lac-hay-cham/video/` (sân lò cận cảnh Tờ G, con dấu biên nhận tròn đỏ, mảnh biên nhận, lá thư, hiệu ứng lật 2D, mặt sau). Tôi chưa mở hết các `props.js`/`story.js` nên **chưa xác nhận tên hàm**; motion-producer đối chiếu khi dựng.
- Cartouche phụ đề, plaque `X — Y`, cartouche đỏ son, ấn, plaque miễn trừ, wash: lấy từ ds06.
- Biểu tượng server (ds02) cho "máy" ở B12.

**Dựng mới cho ds07:**
- **Cầu tre gãy** (B14, thiết kế đầy đủ ở mục "Thiết kế cầu tre gãy"); sông nước 12 fps cho tờ cầu; tre mới vá mặt cầu.
- **Hai con dao giống hệt** trên đe (B1, B3, B7); **kho lương cận cảnh + hai xe cút kít** (B4); **đống dao/cuốc trùng** theo cặp + mưa hiên (B5); **cuốn sổ số hiệu** (bìa chàm, dòng viết lớn) (B6, B13); **sổ nợ hai dòng** (B10); **sổ có trang cũ mờ dần** (B12).
- Dáng/hình: cụ Bá giơ tờ đơn (`cuBa` có `k.opt.scroll`: dùng cuộn thay tờ đơn nếu tờ đơn không có dáng), bác Thiết dò ngón tay trên sổ, chú Tào khuân bao gạo; `cast.js` chưa có dáng "dò ngón tay" nên dựng bằng prop vẽ thêm (ngón tay + sổ), nếu gượng thì thêm dáng vào `cast.js` + `cast.md` (cộng thêm, không đổi gì đã có).
- Biểu tượng mặt sau: con dao thu nhỏ ×1/×2/×3, khung hai thao tác gộp, ba hàng "bản vào → sổ lọc → kết quả", sổ có dòng mờ dần, ô kết quả thứ hai.

## Quy ước dựng (giữ như ds01–06)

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
- **Chữ thuật ngữ (mặt sau):** thuật ngữ tiếng Anh bằng Noto Sans Mono (OFL), giải nghĩa bằng Noto Serif 44px. Mọi chữ tối thiểu 44px (kể cả nhãn `key_note`).
- **Mốc con (≈)** ước theo số âm tiết (`vo.json` chỉ có mốc theo nhịp) **và** `vo.json` còn là bản cũ. **Trước khi dựng: TTS lại, rồi căn mốc từ audio** (silencedetect + onset từng từ, như ds05/ds06). Mốc đầu/cuối nhịp chỉ chính xác khi dùng `vo.json` mới.
- **Chuyển cảnh nằm trong gap 0.3s** (B14 → outro có gap ≈0.6s dành cho wash về giấy trắng).
- **Nhịp chuyển động:** nhân vật/thiên nhiên 8 fps (bước 3 frame), camera 24 fps, **nước, mưa và lửa 12 fps** (nước sông B14, mưa B5; lửa lò, đèn nhấp 8 fps). Phần lớn khung tĩnh, mỗi cảnh 1–2 chuyển động nhỏ, mỗi chuyển động "đọc" giữ ≥ ~1s (ngoại lệ có ghi chú: B1, B10).
- **Bảng màu (bắt buộc, từ ds04 v2 + memory dự án):**
  - Nền chính là **giấy trắng**; **vàng không bao giờ chiếm quá ~12% diện tích khung**. Vàng chỉ dùng cho: dải đất hẹp (y 1180–1290), lửa lò/lửa đèn, tạp dề da của bác Thiết (nhỏ), vòng ánh sáng nhỏ, rơm/bao gạo nhỏ ở B4. **Không** tô vàng nền, mái, quầy, đe, kho, cầu tre, tre hay mảng lớn (cầu tre vẽ bằng teal nhạt + nét chàm, **không** vàng).
  - Tách màu theo vai: **nhân vật** = màu đã khoá trong `cast.js`; **đạo cụ** (đe, lò, quầy, kho, xe, sổ, cầu, dao, tờ đơn) = chàm + giấy + đỏ son tiết chế; **nền** = giấy trắng + dải đất (+ sông teal). Không để đạo cụ cùng màu với nhân vật đứng sát nó.
  - **Bác Thiết** (khăn đỏ, tạp dề da vàng): trong bán kính ~150px quanh đầu bác không có vật đỏ nào khác (dấu đóng, chấm đỏ tờ đơn, gáy sổ đặt thấp hơn đầu ≥250px; lửa lò đặt xa phía sau); búa/đe/lò vẽ chàm + giấy.
  - **Cam** (khăn đỏ, túi thư chàm): trong bán kính ~150px không có vật đỏ khác (dây tre, cầu, lá thư của người bên cạnh không đỏ); **không cùng cảnh với bác Thiết**; đứng trước **dải teal nhạt** (nước/bờ) để khăn đỏ đọc rõ.
  - **Na** (khăn trắng = giấy để trống, B14): luôn trước nền teal nhạt (mặt sông) hoặc nền chàm nhạt; kiểm trên điện thoại.
  - **Bà Hai** (khăn đen, yếm đỏ): không đứng trước mái đỏ hay mảng đỏ son lớn; ở B13 cartouche đỏ son nằm thấp, không có bà Hai.
  - **Chú Tào** (cast.js: mập tròn, gãi đầu, chìa khoá, bao thóc): bao gạo dây đỏ nhỏ, đặt xa đầu chú.
  - Mặt sau: nét chàm + đen, **một điểm nhấn đỏ duy nhất tại mỗi thời điểm** (liệt kê theo nhịp ở dưới).
- **Nhân vật tập này (đối chiếu `series/dinh-sinh/cast.md`):**
  - **Bà Hai (`baHai`)**: B2, B3 (một ngón tay tính nhẩm là dấu hiệu cố định), thu nhỏ ở B6A (chỉ đứng cạnh tờ đơn, nét chàm không bắt buộc).
  - **Bác Thiết (`bacThiet`)**: B1 (mép phải), B3, B5, B6B–6D; thu nhỏ nét chàm ở B8, B12. Dáng "dò ngón tay trên sổ": xem mục dựng mới.
  - **Chú Tào (`chuTao`)**: B4.
  - **Cụ Bá (`cuBa`)**: B6A (có thể `k.opt = { scroll: true }`).
  - **Cam (`cam`)**: B2 (mang lá thư thứ hai đi) và **B14 teaser (nhân vật chính của khung, ≥380px, dáng `run`/`hold`)**.
  - Teaser B14: thêm đội đưa tin **Quýt, Dừa, Mít, Na** (`drawCourier(id, …)`, mỗi người khăn màu riêng, nhỏ hơn Cam, đứng sau) + người dân không tên `danNonLa` (tối đa 2 mỗi bên bờ). Không dùng: `ongLanh`, `ongCong`, `anhTuan`, `thayPhuc`, `nguoiLa`, `danQuaiThao`, `beHaiBui`. Không gắn tên chữ lên hình.
- **Không lồng chữ vào hình:** mọi chữ là biến (bảng cuối). Mũi tên, ✓, ✗, "…", ⚠ (tam giác + chấm than, **vẽ bằng hình**), dấu tròn đỏ, lá thư (vài nét ngang, **không có chữ thật**), cuốc/dao/xe là **hình vẽ**. Con ấn series chỉ có hình (mái nhà hai cột), khác dấu biên nhận (tròn).
- **Chữ/số được phép trên hình** (chỉ các chuỗi này, đều là biến): `1.000 người`, `1 đơn hàng — 2 con dao`, `Hai-73` (và `Hai-74`, xem #5), `×1 = ×2 = ×3`, `Idempotency-Key: 7f3a9c…` (+ `key_note`), `= 10 ✓`, `+ 10 ✗` cùng dãy `10`/`20`/`30`. **Không** có chữ số nào khác (không đếm bao, không "10 bao"; số lượng bao gạo vẽ bằng hình, không đếm đúng).
- **Lật sang mặt sau / về mặt trước:** lật phẳng 2D (co `scaleX` 1→0 rồi mở mặt sau phản chiếu, không phối cảnh), đúng STYLE §6 ("no 3D flips").
- **Mô-típ xuyên tập:** biên nhận dấu tròn đỏ (tập 6) xuất hiện lại ở B2 và B6C/B8 như hình quen (bible §7.7); cuốn sổ là hình duy nhất lặp xuyên B6 → B8 → B9 → B12 → B13 (người xem thấy "cuốn sổ = nơi nhớ số hiệu").

## Lưới thời gian (theo `vo.json` MỚI sau TTS lại, 15 nhịp gồm outro; frame = round(giây × 24))

| Nhịp | VO bắt đầu | VO kết thúc | Frame bắt đầu | Frame kết thúc | Giấy (script) |
|---|---|---|---|---|---|
| B1 | 0.00 | 1.60 | 0 | 38 | 0–3s |
| B2 | 1.90 | 6.62 | 46 | 159 | 3–10s |
| B3 | 6.92 | 10.52 | 166 | 252 | 10–16s |
| B4 | 10.82 | 14.42 | 260 | 346 | 16–22s |
| B5 | 14.72 | 18.00 | 353 | 432 | 22–28s |
| B6 | 18.30 | 31.34 | 439 | 752 | 28–44s |
| B7 | 31.64 | 36.68 | 759 | 880 | 44–51s |
| B8 | 36.98 | 44.58 | 888 | 1070 | 51–60s |
| B9 | 44.88 | 51.60 | 1077 | 1238 | 60–67s |
| B10 | 51.90 | 57.02 | 1246 | 1368 | 67–73s |
| B11 | 57.32 | 63.32 | 1376 | 1520 | 73–80s |
| B12 | 63.62 | 70.82 | 1527 | 1700 | 80–85s |
| B13 | 71.12 | 74.08 | 1707 | 1778 | 85–89s |
| B14 teaser | 74.38 | 78.54 | 1785 | 1885 | 89–93s |
| **B15 outro** + đuôi | 79.14 | 81.46 (hình hết 83.71) | 1899 | 1955 (hình hết 2009) | outro |

B1–B5 **mặt trước** (chuyện làng: dao, kho gạo, mưa; B6 luật số hiệu cũng ở mặt trước); **lật ở gap B6 → B7**; B7–B12 **mặt sau** (Engineering, mực chàm); **lật về ở gap B12 → B13**; B13 mặt trước (câu kết), B14 teaser, sau đó wash về giấy trắng, B15 là giấy trắng + ấn + plaque. **Tổng 2009 frame (83.71s)** theo `vo.json` mới. Số thứ tự beat khớp số nhịp trong `vo.json`/script (B1–B14), B15 = nhịp VO outro.

## Các tờ tranh mặt trước

Quy ước chung: **dải đất vàng hẹp** y 1180–1290; đạo cụ chàm + giấy; viền đỏ son mảnh tiết chế.

| Tờ | Dùng ở | Bố cục |
|---|---|---|
| **Tờ A** (hook, đe) | B1 | Cận (camera 112%→108%): **đe chàm** x 220–860, y 1000–1120 chiếm giữa; **hai con dao giống hệt nhau** nằm song song trên đe (dao trái x 260–500, dao phải x 540–780, y≈ 960–1010; vẽ từ **cùng một hàm**, cùng nét khắc); **tờ đơn** (giấy, vài nét ngang, một chấm đỏ nhỏ ở giữa, **không chữ**) đặt dựng ở giữa hai dao (x 480–600, y 820–1000). Bác Thiết cx≈800, cao ≈380 (mép phải, nhìn xuống đe), lò xa trái mờ nét, lửa nhỏ x 120–300. Chấm đỏ tờ đơn nằm cách đầu bác Thiết >350px. |
| **Tờ B** (chợ, luật làng) | B2 | Khung đầy: quầy gạo x 330–760, mái chợ x 300–790 (nét chàm, không tô vàng); bà Hai sau quầy cx≈560; ngõ đất x 780–900 dẫn ra phải-dưới; Cam đứng ở ngõ (trước **dải teal nhạt** x 700–900). **Mảnh biên nhận có dấu tròn đỏ** nằm trên quầy bên trái (tập 6 quen). |
| **Tờ G** (sân lò cận) | B3, B5, B6B–D | Lò cận x 120–420 (lửa nhấp 8 fps, xa đầu bác Thiết), đe giữa x 520–760, y 1000–1100; bác Thiết cx≈640. B3 thêm bà Hai từ trái (cx≈330, trước **dải teal nhạt** nếu cần tách khăn đen? không cần, khăn đen đọc trên giấy). |
| **Tờ K** (kho lương) | B4 | Kho thóc (prop ds03, mái **chàm nét, không vàng**) x 120–520, y 560–1100; cửa kho mở; hai **xe cút kít chàm** x 560–880, y 900–1100 (xe 1 và xe 2 nối nhau theo đường chéo); chú Tào cx≈430, trước cửa kho. Bên phải dưới: **sổ kho** x 600–880, y 1130–1280 với **hai dòng bị gạch** (nét chàm), không đỏ. |
| **Tờ R** (mưa) | B5 | Góc lò rèn nhìn ngang: tường chàm, **hiên** có mái nét chàm x 100–900, y 450–640; **mưa** (nét chàm mảnh + vài giọt teal) ngoài hiên x 100–900, y 460–1000, 12 fps; bên trái dưới mái: **đống dao và cuốc xếp theo cặp giống hệt nhau** x 140–560, y 700–1180 (ba tầng, mỗi tầng 2–3 cặp, mỗi cặp buộc dây chàm); bác Thiết nhỏ hơn cx≈740, gãi đầu. |
| **Tờ S** (sân đình, lệ) | B6A | Sân đình, cây đa vẽ nét chàm (không tô vàng), cụ Bá cx≈640 cao ≈380 giơ **tờ đơn lớn** (x 520–800, y 700–1000) có số hiệu `order_no` ("Hai-73", mono 64px, chàm) viết to; bà Hai (cx≈260, cao ≈330) đứng bên trái, tay tính nhẩm một ngón (nối "kèm tên người gửi"). Số hiệu có hai phần tách nhẹ: "Hai" và "73" (nét gạch giữa), để thấy "tên + số". |
| **Tờ L** (kết) | B13 | Bàn lò rèn yên: **một con dao** đặt trên đe, **cuốn sổ số hiệu** mở bên cạnh (đủ lớn, ≥ 220px rộng), lửa lò nhỏ phía sau; **con ấn đỏ đóng ở góc trái-trên** (x≈180, y≈330). Không có nhân vật. |
| **Tờ N** (cầu gãy, teaser) | B14 | Xem "Thiết kế cầu tre gãy". |

## Thiết kế cầu tre gãy (B14, Tờ N)

Mục đích: người xem hiểu ngay "cầu gãy" mà không cần chữ; kể được cả "gãy" lẫn "sửa xong". Cầu tre làng quê Bắc Bộ, **không vàng**; sắc: tre = teal nhạt + nét chàm dày; sông = giấy trắng + nét lượn chàm, mặt nước teal nhạt (12 fps); đỏ chỉ ở khăn Cam và ấn.

```
x 60                                                                        x 900(+)
     bờ trái (đất vàng hẹp y 1180-1290)          sông               bờ phải
y 760            ┌ Mít  Quýt   Cam ┐                                   ┌ Dừa  Na ┐
y 800 ─ tay vịn tre ─┐   hai bờ chen chúc   ┌ tay vịn gãy, lòi mấu ┐  ┌─ tay vịn ─
y 880  ═══╤═══╤═══╤══╗▀▀╲                       ╱▀▀╔══╤═══╤═══╤═══ mặt cầu
          │   │   │  ║  ╲  ← đầu gãy lởm chởm /  ║   │   │   │
y 1010    X   X   X  ║   ╲    ~ mảnh tre ~    ╱  ║   X   X   X   (cọc chữ X)
y 1120 ~~~~ nước 12fps ~~~~ mảnh tre nổi, ngập ~~~~ nước ~~~~
```

- **Kết cấu:** mặt cầu = 6–7 **cây tre ghép song song** (mỗi cây có vòng đốt chàm, đốt cách ~90px; ghép ngang bằng 3 dây buộc chàm), dài từ bờ trái (x≈60) sang bờ phải (x≈900); **tay vịn** một thanh tre cao ≈120px trên mặt cầu, nối cột bằng dây; **cọc đỡ chữ X** (hai tre bắt chéo, buộc dây) mỗi ~180px dưới mặt cầu. Mặt cầu nằm khoảng y≈880 (dưới tầm nhân vật), cọc cắm xuống nước y≈1120.
- **Chỗ gãy** ở giữa x≈450–600: **một nhịp cầu bị gãy**: hai đầu mặt cầu **rơi nghiêng xuống** ~25° về hai phía, **đầu gãy lởm chởm** (đa giác nhọn, sắc cạnh, nét khắc dày; đúng cảnh báo STYLE §9: không bo tròn), vài sợi tre bung xơ; tay vịn gãy đôi, một đầu treo lủng lẳng; **cọc đỡ giữa nghiêng đổ**. 3–4 **mảnh tre** nổi trên nước (nhấp 12 fps), vài vòng gợn quanh chỗ rơi. **Không** vẽ nguyên nhân (không mưa lũ, không người làm gãy): chỉ trạng thái gãy.
- **Khoảng hở** giữa hai đầu gãy ≈ 150px (đủ lớn để thấy nước ở giữa, đủ nhỏ để đọc là "cầu bị cắt").
- **Nhân vật (nhóm hai bờ):**
  - **Cam** ở bờ trái, **tiền cảnh**, cx≈230, cao ≈390, dáng `hold` (một tay giữ lá thư, một tay túi chàm), quay mặt về phía cầu gãy (`dir`), đứng trước dải bờ **teal nhạt** để khăn đỏ nổi; khoảng trống giấy ≥150px quanh khăn.
  - Phía sau Cam trên bờ trái: **Mít** (khăn đen) và **Quýt** (khăn vàng) thấp hơn, cx≈110 và 350 (chen chúc, chồng nhẹ lên nhau); bờ phải: **Dừa** (khăn xanh) và **Na** (khăn trắng, nền mặt nước teal nhạt phía sau) cx≈720 và 860 cao ≈330, thêm 1–2 `danNonLa` nhỏ ở xa. Mỗi người **cầm lá thư giống hệt nhau** (cùng nét); không ai cầm thư đỏ.
  - Nghĩa "chen chúc": đông gần mép cầu, mỗi bờ 3–4 người, chồng lên nhau, mọi người nhìn về chỗ gãy.
- **Vàng:** chỉ dải đất bờ hẹp (y 1180–1290) và khăn Quýt; tổng <8% diện tích.
- **Tiến trình trong nhịp:**
  1. 73.90–76.10 (VO "Nhưng rồi… cầu sang xóm Chợ gãy nửa buổi."): cầu gãy là **hero**, giữ nguyên ≥2.0s. Camera đẩy chậm 100→104% hướng vào khe hở. Nước 12 fps, mảnh tre nhấp.
  2. ≈76.15–76.9 (lúc "Sửa xong"): hai nhịp **tre mới** (trắng giấy, nét chàm đậm hơn, **không đỏ**) trượt vào bắc qua khe hở (8 fps, 3 bước); mặt cầu liền lại, đầu gãy vẫn thấy lờ mờ ở hai bên chỗ vá (vết sửa, bó dây).
  3. ≈77.0–78.0 (lúc "cả làng gửi lại cùng một lúc"): mọi người trên hai bờ **giơ lá thư lên cùng lúc** (8 fps, 2 bước), Cam giơ cao nhất; thêm 2–3 lá thư giống hệt nhau nhỏ bay lên trên đầu nhóm (hình, không số). **Không** vẽ giải pháp.

## Beats

Cột "Thời gian" = mốc VO. "Biến" là khoá trong bảng biến cuối file. Mọi mốc ≈ trong nhịp là ước theo âm tiết.

### Mặt trước — chuyện dao, gạo, mưa, lệ số hiệu

| Beat | Thời gian | Visual | Chuyển động / camera | Text overlay (biến) | Vị trí | Âm thanh |
|---|---|---|---|---|---|---|
| **B1 hook** | 0.00–1.60 | **Tờ A.** Đe, tờ đơn ở giữa; dao thứ nhất đã nằm trên đe ở khung 0; bác Thiết ở mép phải nhìn xuống. Tắt tiếng vẫn hiểu: "một tờ đơn — hai con dao". | Khung 0 đã có nét đen; khối màu vào 0.0–0.5s. Đẩy chậm 112→108%. ≈0.0–0.9 (lúc "Một đơn hàng") chỉ tờ đơn + dao thứ nhất; ≈0.85–1.2 (lúc "Hai con dao") **dao thứ hai (y hệt) in** cạnh dao đầu (reveal 0.3s). Chỉ 1 chuyển động (ngoại lệ ≥1s do nhịp ngắn). Giữ cả hai dao ≥0.4s tới 1.90. | Plaque `hook_text` rơi ≈0.15 ("1 ĐƠN HÀNG" / "2 con dao"), ấn đóng ≈0.45. Phụ đề `sub_b1` 0.00–1.82 | Plaque y 260–420; đe y 1000–1120; dao y 960–1010; tờ đơn x 480–600; bác Thiết cx≈800 | Mở im lặng 0.0–0.1 rồi một nốt đàn tranh; búa/đe nhỏ "cạch" khi dao thứ hai in; ấn đóng thump thấp. |
| **B2** | 1.90–6.62 | **Tờ B.** (1) Cartouche làng + dân số. (2) Luật làng: mảnh biên nhận có dấu tròn đỏ trên quầy trái (hình quen); **trước mặt bà Hai không có biên nhận mới** (đường viền chấm của mảnh giấy = chưa tới); mặt trời qua vạch. (3) Bà Hai đưa **lá thư thứ hai** cho **Cam** ở ngõ; Cam nhận và chạy sang phải. | Lùi 108→100% trong gap 1.60–1.90, rồi đẩy chậm 100→103%. ≈1.95 cartouche; ≈3.0 `village_stats` (lúc "một nghìn người"); ≈4.1–5.0 (lúc "quá giờ không thấy biên nhận") đường viền chấm nhấp 8 fps, chip `rule_resend` in ≈4.4; ≈5.2–6.4 (lúc "thì gửi lại") bà Hai đưa thư cho Cam (`hold`), Cam quay chạy sang phải (`run`), túi chàm. | Cartouche `village_name` (Alfa 64) + `village_stats` (serif); chip `rule_resend` (mono 44, 1 dòng, ≈30 ký tự). Phụ đề `sub_b2a` 1.90–4.07, `sub_b2b` 4.10–6.84 | Cartouche y 260–420; chip y 1235–1320, x 100–900; Cam ở ngõ x 780–900 (trước dải teal x 700–900) | Gió luỹ tre + tiếng chợ lao xao nhỏ; đàn tranh ostinato nhẹ; woodblock tách mỗi mảng chữ in; Cam chạy: bước chân đất. |
| **B3** | 6.92–10.52 | **Tờ G.** Sân lò. Trái: **bà Hai giơ một ngón tay** (tính nhẩm), tờ đơn trên đe. Phải: bác Thiết giơ **hai con dao giống hệt nhau** (cùng hàm vẽ như B1) lên ngang ngực; thư thứ hai (lá thư vẽ nhỏ) nằm cạnh tờ đơn trên đe. | Trượt phải→trái 0.25s ở gap 6.62–6.92. ≈6.95 plaque; ≈7.1–8.5 (lúc "Lần đầu: bà Hai đặt một con dao") bà Hai in, ngón tay in; tờ đơn trên đe; ≈8.55–9.5 (lúc "Thư gửi lại") **lá thư thứ hai** in cạnh tờ đơn (reveal), ≈9.5–10.4 (lúc "bác Thiết rèn hai") bác Thiết nhấc hai dao, đầu nghiêng ±3° 8 fps. Giữ ≥0.4s tới 10.52. | Plaque `head_resend` ("GỬI LẠI MỘT LẦN" / "rèn hai lần"). Phụ đề `sub_b3a` 6.92–8.72, `sub_b3b` 8.75–10.60 | Plaque y 260–420; bà Hai cx≈330, y 760–1130; đe x 520–760, y 1000–1100; bác Thiết cx≈700 | Búa/đe woodblock+chiêng nhỏ ×2 khi hai dao hiện; giấy khi thư thứ hai in; lửa lò bập bùng nhỏ. |
| **B4** | 10.82–14.42 | **Tờ K.** Kho lương. **Hai lá thư giống nhau** trên bàn nhỏ trước kho (vẽ nhỏ, đồng dạng như B3). Chú Tào khuân bao gạo ra: **xe 1** đã chất, rồi **xe 2** chất tiếp; **sổ kho** hiện hai dòng bị gạch (nét chàm). Số bao vẽ bằng hình, không đếm (không "mười" trên hình). | Wash sang Tờ K trong gap 10.52–10.82. ≈10.9 plaque; ≈11.2–12.4 (lúc "Rồi kho lương nhận hai thư") hai thư in cạnh nhau, giữ ≥0.8s; ≈12.6–13.5 (lúc "Chú Tào xuất") chú Tào khuân bao ra xe 1 (`stand` + prop bao), 8 fps; ≈13.4–14.3 (lúc "cả hai") xe 2 in, bao lên xe 2; hai dòng sổ bị gạch ≈13.7 và ≈14.1. Giữ ≥0.1s (nhịp ngắn; B4 tối đa 3 chuyển động). | Plaque `head_store` ("KHO XUẤT GẠO" / "hai lần"). Phụ đề `sub_b4a` 10.82–13.35, `sub_b4b` 13.38–14.50 | Plaque y 260–420; kho x 120–520; chú Tào cx≈430, cách đầu chú >150px khỏi dây đỏ bao; xe x 560–880, y 900–1100; sổ kho x 600–880, y 1130–1280 | Bao gạo đặt xuống: gỗ+vải; xe cút kít kẽo kẹt nhỏ ×2; sổ gạch: bút lông khẽ ×2. |
| **B5** | 14.72–18.00 | **Tờ R.** Mùa mưa: mưa ngoài hiên (12 fps), trong góc lò **đống dao và cuốc theo cặp giống hệt** chất thành ba tầng; bác Thiết nhỏ bên phải, gãi đầu. | Cắt từ B4 trong gap 14.42–14.72. ≈14.8 plaque; ≈14.9–16.0 (lúc "Mùa mưa, thư gửi lại càng nhiều") mưa vào (reveal), vài lá thư giống hệt nhau (hình) bay vào từ phải qua hiên rồi rơi xuống bàn; ≈16.1–17.8 (lúc "đồ làm trùng chất đầy góc lò") ba cặp dao/cuốc lần lượt in ở tầng 1, 2, 3 (≈16.2, 16.9, 17.5); bác Thiết gãi đầu 8 fps. Giữ ≥0.2s. | Plaque `head_rain` ("MÙA MƯA" / "đồ làm trùng chất đống"). Phụ đề `sub_b5` 14.72–18.08 | Plaque y 260–420; hiên y 450–640; mưa x 100–900, y 460–1000; đống x 140–560, y 700–1180; bác Thiết cx≈740 | Mưa nhẹ trên mái tre (12 fps); mỗi cặp đặt xuống: kim loại đục "cộp" nhỏ (woodblock); nhạc thưa dần, đàn tranh một nốt hẫng. |
| **B6** (lệ số hiệu) | 18.30–31.34 | Bốn cảnh nối nhau trong một nhịp (chi tiết dưới): **6A** cụ Bá đặt lệ (Tờ S); **6B** bác Thiết ghi sổ (Tờ G); **6C** thư tới, lật sổ: số mới → làm; số cũ → chỉ gửi biên nhận (Tờ G); **6D** cái giá: thêm một cuốn sổ, lần nào cũng phải lật. Cuối nhịp giữ tableau bác Thiết lật sổ 30.3–31.30, để làm hình xuyên qua khi lật. | Wash sang Tờ S trong gap 18.00–18.30. Plaque `head_key_rule` thay ≈18.4 và giữ cả nhịp; chip `rule_seen` in ≈26.2. Chi tiết 4 phần dưới. | Plaque `head_key_rule` ("MỖI ĐƠN MỘT SỐ HIỆU" / "không trùng"); `order_no` ("Hai-73", mono 64 trên tờ đơn); chip `rule_seen` (serif 44, 1 dòng). Phụ đề `sub_b6a`–`sub_b6f` | Plaque y 260–420; cụ Bá cx≈640; tờ đơn x 520–800, y 700–1000; sổ x 560–880, y 880–1180; chip y 1235–1320, x 100–900 | Gió lá đa nhẹ; giấy khi tờ đơn mở; bút lông trên sổ; dấu biên nhận "cộp" woodblock; trang sổ lật "xào"; búa im ở nhánh số cũ. |

**Chi tiết B6 (mốc ≈, chuẩn hoá bằng căn mốc):**
- **6A, 18.30–22.15** "Cụ Bá đặt lệ: mỗi đơn một số hiệu, kèm tên người gửi, không trùng đơn nào." Tờ S. ≈18.5–19.6 cụ Bá in, giơ tờ đơn; ≈19.6–20.35 số hiệu `order_no` ("Hai-73") **viết ra** (reveal từ trái sang phải, 8 fps); ≈20.4–22.1 (lúc "kèm tên người gửi, không trùng đơn nào") bà Hai in cạnh, ngón tay tính nhẩm, nét gạch chỉ từ chữ "Hai" về bà Hai (hình, không chữ) rồi tắt. Giữ ≥0.8s trên tờ đơn.
- **6B, 22.20–24.10** "Bác Thiết ghi sổ những số đã làm." Cắt sang Tờ G. ≈22.3–23.2 bác Thiết cầm bút lông, **sổ số hiệu** trên bàn lò rèn mở ra (bìa chàm, gáy chàm); ≈23.2–24.0 một dòng `order_no` hiện trong sổ (bút kéo từ trái sang phải), dòng đó **được đánh dấu** bằng chấm đen (8 fps). Dòng đầu tiên là "Hai-73". Giữ ≥0.4s.
- **6C, 24.10–28.10** "Thư tới, bác lật sổ: số mới thì làm, số cũ thì chỉ gửi lại biên nhận." ≈24.1–26.1 **nhánh số mới**: thư tới mang số mới (`order_no_new`, xem #5), bác dò ngón tay hết dòng sổ, **không thấy**, búa đập lên đe ×1, dao nằm trên đe ✓ chàm, một dòng mới được ghi vào sổ; ≈26.2–28.0 **nhánh số cũ**: thư thứ hai mang `order_no` ("Hai-73"), ngón tay dừng đúng dòng "Hai-73" trong sổ (chấm nhấp 8 fps), **búa đặt nằm im**, bác trao **biên nhận có dấu tròn đỏ** (hình tập 6) cho người đưa tin (`hold`, bóng nhỏ ở mép phải), chip `rule_seen` in ≈26.3. Giữ ≥0.5s.
- **6D, 28.10–31.34** "Cái giá: thêm một cuốn sổ, lần nào cũng phải lật." ≈28.2–29.3 một **cuốn sổ nữa** đặt cạnh bàn (hai cuốn, to hơn); ≈29.4–31.2 bác lật sổ ×3 (mỗi lần: trang nghiêng, ngón tay dò, 8 fps), bác hơi nhăn mày (lông mày rậm); giữ tableau cuối 30.3–31.30 (bác Thiết, sổ mở).

### Mặt sau (Engineering)

B7–B12 là **một tờ mặt sau**, sơ đồ đổi dần theo khái niệm. Giấy dó trơn, ấm, sợi dài, không điệp; hình mặt trước (tableau bác Thiết lật sổ ở cuối B6, rồi con dao và cuốn sổ) **mờ xuyên qua** (~8% multiply, phản chiếu); nét đen + chàm, **một điểm nhấn đỏ duy nhất tại mỗi thời điểm**. Dịch vào safe zone, không dùng nguyên `engineering-frame.jpg`.

```
y 260-420   [ plaque đầu nhịp: IDEMPOTENCY / IDEMPOTENCY KEY / DEDUPLICATION / IDEMPOTENT SẴN / ĐÚNG MỘT LẦN / KHÁC VỚI LÀNG ]
y 450-1100  SƠ ĐỒ (chiều ngang: bên gửi x 100-260 → mũi tên x 300-620 → bên nhận x 640-860; B11 xếp dọc)
y 1110-1320 tag / chip (key_repeat, atomic_chip, ...)  tối đa 2 dòng
y 1340-1460 Phụ đề
```

```mermaid
flowchart LR
  subgraph B7[IDEMPOTENCY - làm 1 lần = làm nhiều lần]
    A7["dao x1"] --- E7["x1 = x2 = x3 (dấu = ĐỎ)"] --- C7["dao x3"]
  end
  subgraph B8[IDEMPOTENCY KEY - số hiệu đơn]
    S8["bên gửi: tạo một mã duy nhất"] ==>|"Idempotency-Key: 7f3a9c… (+ nhãn minh hoạ)"| R8["bên nhận: sổ"]
    S8 -.->|"lần 2: CÙNG mã"| R8
    R8 -.->|"→ lần 2: trả kết quả cũ (biên nhận cũ, dấu ĐỎ)"| S8
  end
  subgraph B9[DEDUPLICATION - khử trùng lặp]
    M9["bản trùng"] -->|"sổ lọc: bỏ qua"| X9["dừng"]
    W9["việc làm + ghi số hiệu = MỘT khung (viền ĐỎ)"]
  end
  subgraph B10[IDEMPOTENT sẵn]
    A10["= 10 -> 10 -> 10 -> 10  (chàm) ✓"]
    B10x["+ 10 -> 10 -> 20 -> 30  (✗ ĐỎ)"]
  end
  subgraph B11[ĐÚNG MỘT LẦN không miễn phí]
    I11["2 message (at-least-once)"] --> F11["sổ lọc: bỏ qua bản trùng"] --> O11["1 kết quả (effectively-once, điểm ĐỎ)"]
  end
  subgraph B12[KHÁC VỚI LÀNG]
    V12["làng: sổ dày, giữ mãi"] --- M12["máy: dòng cũ mờ dần -> bản trùng đến muộn lọt qua (ô kết quả 2 ĐỎ)"]
  end
```

Không quá 6 khối mỗi khung. Bà Hai / bác Thiết / máy chủ thu nhỏ vẽ **nét mực chàm (không tô màu)** để điểm đỏ duy nhất là thứ đã ghi ở cột "Điểm đỏ". Không có số nào trên sơ đồ ngoài `×1 ×2 ×3`, `7f3a9c`, `10`, `20`, `30`.

| Beat | Thời gian | Visual | Chuyển động / camera | Text overlay (biến) | Vị trí | Âm thanh |
|---|---|---|---|---|---|---|
| **B7** (idempotency) | 31.64–36.20 | Tờ G (tableau sổ) **lật** sang mặt sau, tableau mờ xuyên qua. Trên giấy dó: **ba con dao thu nhỏ y hệt nhau** xếp hàng ngang, mỗi con có một nhãn nhỏ `×1`, `×2`, `×3` phía trên (mono 44); giữa các cặp là dấu `=` (ba nét chàm, dấu `=` thứ hai và thứ ba **đỏ** nối nhau). | **Mõ ở 31.49** (trong gap 31.34–31.64). Lật 2D: mặt trước co `scaleX` về 0 trong 31.28–31.50, mặt sau mở 31.50–31.90. Plaque `idem_title` rơi ≈32.0, ấn đóng ≈32.3. ≈32.2–33.8 (lúc "Trong hệ thống, việc này gọi là idempotency") ba dao in lần lượt (≈32.5, 33.0, 33.5); ≈34.3–35.2 (lúc "làm một lần hay nhiều lần") nhãn `×1`, `×2`, `×3` in; ≈35.2–36.0 (lúc "tác dụng như nhau") hai dấu `=` in (reveal). Giữ ≥0.3s. | Plaque `idem_title` ("IDEMPOTENCY" / "làm 1 lần = làm nhiều lần"), `idem_eq` (mono "×1 = ×2 = ×3" làm nhãn trên ba dao). Phụ đề `sub_b7a` 31.64–34.30, `sub_b7b` 34.32–36.28. **Điểm đỏ: hai dấu `=`.** | Plaque y 260–420; ba dao x 140–860, y 600–800; nhãn y≈540; dấu `=` giữa các dao | Mõ (gỗ khô, 1 tiếng); giấy lật; ấn đóng; đàn tranh ngừng 0.3s rồi vào nốt nghiêm hơn ("giải thích thẳng"); dấu `=` in: woodblock "cộp". |
| **B8** (idempotency key) | 36.50–44.10 | Sơ đồ đổi: trái **bà Hai thu nhỏ** (`sender_tag`), phải **bác Thiết thu nhỏ trước cuốn sổ** (`receiver_tag`); trên cùng **chip mã** `key_header` ("Idempotency-Key: 7f3a9c…") **và ngay dưới là nhãn `key_note`** ("minh hoạ — thực tế dùng mã ngẫu nhiên, không trùng (vd. UUID)", serif italic 44, hai dòng, viền chấm). Mũi tên thư đi tới (lần 1), rồi mũi tên thư thứ hai (lần 2) **kèm đúng chip mã cũ**; bị chặn ở sổ, **biên nhận cũ** (dấu tròn đỏ) quay về. | Wash đổi sơ đồ trong gap 36.20–36.50. ≈36.6 plaque `key_title` thay. ≈36.8–38.5 (lúc "Số hiệu đơn là idempotency key") chip mã + nhãn `key_note` **in cùng lúc** (một reveal), gạch chân đỏ dưới "7f3a9c…" ≈38.0; ≈38.7–40.3 (lúc "bên gửi tạo một mã duy nhất") bà Hai thu nhỏ in, tờ đơn mang mã đi tới bên nhận (lần 1), sổ ghi mã; ≈40.4–41.5 (lúc "gửi lại dùng đúng mã cũ") **tờ đơn thứ hai** cùng mã đi (nét đứt); ≈41.7–44.0 (lúc "Bên nhận thấy mã đã gặp thì trả lại kết quả lần trước") tờ thứ hai **dừng ở sổ** (ngón tay bác Thiết chạm đúng dòng), `key_repeat` in ≈42.2, **biên nhận cũ** đi ngược về bên gửi, dấu tròn đỏ in ≈43.0; gạch chân đỏ về nét chàm (nhường điểm đỏ). Giữ ≥0.1s (nhịp dày). | Plaque `key_title` ("IDEMPOTENCY KEY" / "số hiệu đơn"), `key_header` (mono 44), `key_note` (serif italic 44, 2 dòng), `sender_tag` / `receiver_tag`, `key_repeat` (serif 44). Phụ đề `sub_b8a` 36.50–38.65, `sub_b8b` 38.68–41.50, `sub_b8c` 41.55–44.20. **Điểm đỏ: gạch chân dưới mã (đến 41.7), sau đó dấu biên nhận cũ.** | Plaque y 260–420; `key_header` x 140–860, y 470–540; `key_note` x 140–860, y 550–680 (ngay dưới mã, cùng khối); bà Hai x 100–260, y 720–960; sổ + bác Thiết x 640–860, y 720–960; mũi tên y≈780 (lần 1) và y≈890 (lần 2); `key_repeat` y 1110–1170 | Woodblock tách mỗi mảng in; sổ ghi: bút lông khẽ; tờ thứ hai bị chặn: gỗ trầm "tạch"; biên nhận đi ngược: giấy; dấu đỏ: "cộp". |
| **B9** (deduplication) | 44.40–51.12 | Cùng tờ, đổi sơ đồ. Nửa trên: **bản trùng bị loại**: hai tờ đơn giống nhau tới, tờ thứ hai dừng ở **cuốn sổ lọc**. Nửa dưới: biểu tượng **cuốn sổ cạnh ô "Bên nhận"**; hai thao tác **"làm việc" (búa nhỏ)** và **"ghi số hiệu" (bút nhỏ)** từ hai ô riêng **gộp vào một khung** (viền đỏ mỏng). Cạnh khung: **ô ma** (nét chấm) cho trường hợp tách rời: búa xong ✓, ô ghi bỏ trống. | Wash trong gap 44.10–44.40. ≈44.5 plaque `dedup_title` thay. ≈44.8–47.6 (lúc "Lật sổ để bỏ bản trùng là deduplication — khử trùng lặp") hai tờ đơn tới, tờ thứ hai dừng ở sổ (chấm nhấp 8 fps), `dedup_title` đã hiện; ≈47.9–49.7 (lúc "Nên ghi số hiệu cùng lúc với làm việc") ô búa và ô bút **trượt gần nhau, khung đỏ ôm lại** ≈49.0, chip `atomic_chip` in ≈49.2; ≈49.9–51.0 (lúc "kẻo làm xong chưa kịp ghi") **ô ma** (nét chấm, 8 fps) hiện bên dưới: búa ✓ chàm, bút ô trống; không có đỏ ở ô ma, không vẽ nguyên nhân gián đoạn. Giữ ≥0.1s. | Plaque `dedup_title` ("DEDUPLICATION" / "khử trùng lặp", term mono 64 nếu cần), `atomic_chip` (mono 44, 1 dòng ≈28 ký tự). Phụ đề `sub_b9a` 44.40–47.80, `sub_b9b` 47.85–51.20. **Điểm đỏ: viền khung gộp hai thao tác (từ ≈49.0).** | Plaque y 260–420; hai tờ + sổ lọc x 140–860, y 480–720; hai ô thao tác x 140–540, y 800–940 → khung gộp x 300–620; ô ma x 140–620, y 960–1090 (nét chấm); `atomic_chip` y 1110–1170 | Woodblock tách khi mũi tên đi; tờ bị chặn: gỗ "tạch"; khung gộp: woodblock "cộp"; đàn tranh nốt chọn. |
| **B10** (idempotent sẵn) | 51.42–56.54 | Hai dòng **sổ nợ**: hàng A "`= 10` ✓" chàm, hàng B "`+ 10` ✗". Mỗi hàng có ba chấm (ba lần gửi) và giá trị sau mỗi lần. Hàng A: 10 → 10 → 10; hàng B: 10 → 20 → 30. | Wash trong gap 51.12–51.42. ≈51.5 plaque `natural_title` thay. ≈52.0–53.4 (lúc "Có việc tự nó đã idempotent") hai hàng in nhãn `set_row` và `add_row` (không có ✓/✗ yet); ≈53.5–55.3 (lúc "ghi nợ là mười đồng gửi mấy lần cũng thế") hàng A: ba chấm tô lần lượt ≈53.9, 54.4, 54.9, giá trị **10** giữ nguyên mỗi lần, ✓ chàm ≈55.2; ≈55.5–56.3 (lúc "Cộng thêm mười đồng thì không") hàng B: 10, 20, 30 in nối tiếp (≈55.6, 55.9, 56.2, nhanh vì nhịp ngắn), ✗ **đỏ** ≈56.25; giữ "30" ≥0.3s. Không dùng chữ "đồng" trên hình. | Plaque `natural_title` ("IDEMPOTENT SẴN" / "có việc tự nó đã vậy"), `set_row` ("= 10", mono 64), `add_row` ("+ 10", mono 64), giá trị 10/20/30 (mono 64). Phụ đề `sub_b10a` 51.42–53.40, `sub_b10b` 53.40–55.40, `sub_b10c` 55.40–56.62. **Điểm đỏ: dấu ✗ của hàng `+ 10` (từ ≈56.25).** | Plaque y 260–420; hàng A x 140–860, y 560–720; hàng B x 140–860, y 800–960; ✓/✗ x 740–860 | Woodblock tách mỗi lần tô chấm; hàng B tăng: ba tick đi lên (tre "cạch" cao dần); ✗ đỏ: gỗ trầm. |
| **B11** (đúng một lần không miễn phí) | 56.84–62.84 | Sơ đồ **xếp dọc**: hàng 1 hai message giống hệt nhau (nhãn `alo_term`); hàng 2 **sổ lọc** (nhãn `dup_skip`), bản thứ hai dừng; hàng 3 **một kết quả** (nhãn `eff_term`). ⚠ vẽ bằng hình ở dòng 2 của plaque. | Wash trong gap 56.54–56.84. ≈57.0 plaque `once_title` thay. ≈57.2–58.4 (lúc "Không có “đúng một lần” miễn phí") ⚠ in cạnh sub-line plaque, giữ yên (không vẽ gì thêm); ≈58.5–60.2 (lúc "Message vẫn có thể tới nhiều lần") hàng 1: hai message in lần lượt (≈58.7, 59.4), `alo_term` in ≈59.5; ≈60.3–62.7 (lúc "bên nhận bỏ qua bản trùng thì kết quả như một lần") hàng 2 sổ lọc in, bản trùng dừng ≈61.0, `dup_skip` in ≈61.2, hàng 3 một kết quả in ≈62.0 (**điểm đỏ**), `eff_term` in ≈62.2. Giữ ≥0.4s. **Không** có chữ "exactly-once" trên hình, không hứa "không bao giờ trùng". | Plaque `once_title` ("“ĐÚNG MỘT LẦN”" / "không có miễn phí", ⚠ vẽ), `alo_term` (mono), `dup_skip` (serif 44), `eff_term` (mono). Phụ đề `sub_b11a` 56.84–58.45, `sub_b11b` 58.45–60.20, `sub_b11c` 60.25–62.90. **Điểm đỏ: kết quả duy nhất (từ ≈62.0).** | Plaque y 260–420; hàng 1 message x 140–380, y 480–600 (nhãn x 400–850); hàng 2 sổ x 140–380, y 700–820 (nhãn x 400–750); hàng 3 kết quả x 140–380, y 920–1040 (nhãn x 400–830) | Woodblock tách khi mỗi bản in; sổ lọc: giấy khẽ; kết quả: "cộp" trầm; đàn tranh nốt chọn. |
| **B12** (khác với làng) | 63.14–70.34 | Hai nửa. **Trái (làng):** bác Thiết thu nhỏ cạnh một cuốn sổ **dày**, các trang cũ rõ nguyên (nét đậm). **Phải (máy):** biểu tượng server (ds02) + một cuốn sổ có **các dòng cũ mờ dần** (giảm độ đậm từng bước 8 fps, **không** làm gradient mượt); một **message đến muộn** (tờ đơn y hệt) đi tới đúng dòng đã mờ → không thấy dấu → **lọt qua** → sinh **ô kết quả thứ hai** (đỏ). Không vẽ con số hay đơn vị thời gian. | Wash trong gap 62.84–63.14. ≈63.2 plaque `differs_label` thay, giữ hết nhịp. ≈63.3–65.5 (lúc "Khác với làng ở chỗ: bác Thiết giữ sổ được mãi") nửa trái in: bác Thiết, sổ dày, trang lật nhẹ một lần; ≈65.7–67.7 (lúc "Máy thường chỉ nhớ số hiệu một thời gian") nửa phải in: server, sổ, các dòng cũ **mờ dần** ≈66.4, 66.9, 67.4; ≈67.9–70.3 (lúc "xoá sớm quá, bản trùng đến muộn lại bị làm lần nữa") message đến muộn đi vào ≈68.4, **lọt qua** ≈69.1 (không bị chặn), ô kết quả thứ hai in ≈69.5 (đỏ). Giữ ≥0.5s tới 70.34. | Plaque `differs_label` ("KHÁC VỚI LÀNG" / "số hiệu chỉ được nhớ một thời gian"). Phụ đề `sub_b12a` 63.14–65.65, `sub_b12b` 65.70–67.75, `sub_b12c` 67.80–70.50. **Điểm đỏ: ô kết quả thứ hai.** | Plaque y 260–420 (sub-line dài: xem #6); nửa trái bác Thiết + sổ x 100–440, y 560–900; nửa phải server x 520–760, y 560–820, sổ x 560–860, y 860–1080; ô kết quả x 780–880 (x>900 trống) | Woodblock tách mỗi mảng in; dòng mờ: giấy khô "xào" nhẹ; message lọt qua: tick đều không có tiếng chặn (khác B8/B9); ô kết quả 2: gỗ trầm; đàn tranh nốt dừng nhạt. |

### Quay lại mặt trước, teaser và đuôi

| Beat | Thời gian | Visual | Chuyển động / camera | Text overlay (biến) | Vị trí | Âm thanh |
|---|---|---|---|---|---|---|
| **B13** | 70.64–73.60 | **Tờ L.** Quay về mặt trước: bàn lò rèn yên, **một con dao** trên đe, **cuốn sổ số hiệu** mở bên cạnh, **con ấn đỏ** đóng ở góc tranh. Không có nhân vật. | Lật ngược 2D: co `scaleX` mặt sau 70.28–70.46, mở mặt trước 70.46–70.80. Khoá khung. Cartouche đỏ son in ≈70.9 (câu 1 "Gửi lại là chuyện thường."), câu 2 hiện thêm dòng dưới trong cùng cartouche ≈72.0 (lúc "Làm lại mới là chuyện nguy hiểm."). Ấn đóng ≈72.7 (scale 1.35→1) ở góc trái-trên. Lửa lò nhấp 8 fps, khói nhỏ. Giữ cartouche tới 73.82. | `closing_line` cartouche đỏ son 44px (2–3 dòng), làm **phụ đề thay thế** cho nhịp này | Cartouche y 1160–1400, x 100–900; ấn x≈180, y≈330; dao + sổ y 800–1100 | Đàn tranh giai điệu đầy; ấn đóng thump + giấy dính; sáo kéo dài. |
| **B14 teaser** | 73.90–78.06 | **Tờ N.** Cầu tre gãy (hero), Cam tiền cảnh, đội đưa tin chen chúc hai bờ (xem "Thiết kế cầu tre gãy"). | Trượt phải→trái 0.25s ở gap 73.60–73.90. Đẩy chậm 100→104% vào khe hở. ≈73.95 plaque `next_ep`. ≈73.95–76.10 (lúc "Nhưng rồi… cầu sang xóm Chợ gãy nửa buổi") cầu gãy giữ nguyên, nước 12 fps, mảnh tre nhấp; ≈76.15–76.9 (lúc "Sửa xong") hai nhịp tre mới trượt vào vá; ≈77.0–78.0 (lúc "cả làng gửi lại cùng một lúc") mọi người giơ thư cùng lúc. Nhịp ngắn 4.16s: tối đa 3 chuyển động như trên. | Plaque `next_ep` ("TẬP SAU" / "Cả làng gửi lại cùng một lúc"). Phụ đề `sub_b14a` 73.90–76.10, `sub_b14b` 76.12–78.28 | Plaque y 260–420; cầu mặt y≈880, x 60–900; Cam cx≈230, cao ≈390; phụ đề y 1340–1460 | Nhạc hẫng: sáo kết ở nốt chưa giải; nước chảy; tre kẽo kẹt; tre mới đặt xuống: gỗ khẽ ×2; tiếng người rì rầm tăng ở "cùng một lúc". |
| **Khoảng lặng / wash** | 78.06–≈78.66 | Tranh B14 **rút về giấy trắng**. | ≈78.12–78.60 wash (8 fps): mảng màu rút dần, còn nét đen mờ rồi giấy trắng. Phụ đề `sub_b14b` tắt ≈78.28–78.40. Nhạc nhỏ dần, nốt sáo tắt. | — | — | Im lặng gần như hoàn toàn 78.45–78.66. |
| **B15 outro + đuôi** | ≈78.66–≈80.98 (VO outro) → **≈83.22** (hết đuôi) | Giấy trắng, **con ấn đỏ** giữa khung kèm **plaque miễn trừ** (2 dòng: làng hư cấu, giọng TTS) hiện **cùng lúc câu outro được đọc**; phụ đề cháy hiện nguyên văn câu outro ở vị trí phụ đề chuẩn. | Ấn đóng giữa khung (scale 1.35→1) 0–0.2s sau start outro; plaque reveal 0.35s từ **đúng start outro**; giữ tĩnh tới hết đuôi (plaque ≈4.56s, ≥3s). Nhạc: một nốt đàn tranh ngân ≈ +0.36s sau start (thấp hơn VO ~10 dB), tắt dần ≈ +3.1…+4.1s, **im lặng ~0.7s cuối**. Phụ đề `sub_outro` in tại start outro (reveal 0.2s), giữ tới start + 2.92s rồi fade. VO xong ≈80.98; sau đó còn ≈2.24s (≥0.8s yêu cầu). | `disclaimer_fiction` + `disclaimer_tts` (hai dòng trong một plaque nhỏ, 44px); `sub_outro` (= `outro_line`) | Ấn y≈760 (cao ≈110px); plaque y 950–1130, x 100–900; phụ đề y 1340–1460 (**không chạm plaque**: cách 210px) | Một nốt đàn tranh ngân, VO outro, sau đó im lặng hoàn toàn. |

## Phụ đề: nguyên văn từng mẩu

Nguyên văn lấy từ `text` trong `vo.json`, chỉ cắt ở dấu câu hoặc ranh giới câu (nhịp 7: "phần mềm" trong `vo.json` cũ sẽ thành "hệ thống" sau TTS lại, **dùng chữ script v3**). Mốc ≈ ước theo âm tiết; chuẩn hoá bằng căn mốc từ audio mới trước khi dựng. Ghép các mẩu trong một nhịp ra đúng `text` của nhịp đó. Mọi mẩu tối đa 2 dòng ở 44px.

| Id | ≈ Bắt đầu–kết thúc (s) | Nội dung |
|---|---|---|
| `sub_b1` | 0.00–1.82 | Một đơn hàng. Hai con dao. |
| `sub_b2a` | 1.90–4.07 | Làng Đình Sinh, năm ấy có một nghìn người. |
| `sub_b2b` | 4.10–6.84 | Luật làng: quá giờ không thấy biên nhận thì gửi lại. |
| `sub_b3a` | 6.92–8.72 | Lần đầu: bà Hai đặt một con dao. |
| `sub_b3b` | 8.75–10.60 | Thư gửi lại, bác Thiết rèn hai. |
| `sub_b4a` | 10.82–13.35 | Rồi kho lương nhận hai thư "xuất mười bao gạo". |
| `sub_b4b` | 13.38–14.50 | Chú Tào xuất cả hai. |
| `sub_b5` | 14.72–18.08 | Mùa mưa, thư gửi lại càng nhiều, đồ làm trùng chất đầy góc lò. |
| `sub_b6a` | 18.30–20.35 | Cụ Bá đặt lệ: mỗi đơn một số hiệu, |
| `sub_b6b` | 20.38–22.15 | kèm tên người gửi, không trùng đơn nào. |
| `sub_b6c` | 22.20–24.10 | Bác Thiết ghi sổ những số đã làm. |
| `sub_b6d` | 24.12–26.15 | Thư tới, bác lật sổ: số mới thì làm, |
| `sub_b6e` | 26.18–28.10 | số cũ thì chỉ gửi lại biên nhận. |
| `sub_b6f` | 28.12–31.42 | Cái giá: thêm một cuốn sổ, lần nào cũng phải lật. |
| `sub_b7a` | 31.64–34.30 | Trong hệ thống, việc này gọi là idempotency: |
| `sub_b7b` | 34.32–36.28 | làm một lần hay nhiều lần, tác dụng như nhau. |
| `sub_b8a` | 36.50–38.65 | Số hiệu đơn là idempotency key: |
| `sub_b8b` | 38.68–41.50 | bên gửi tạo một mã duy nhất, gửi lại dùng đúng mã cũ. |
| `sub_b8c` | 41.55–44.20 | Bên nhận thấy mã đã gặp thì trả lại kết quả lần trước. |
| `sub_b9a` | 44.40–47.80 | Lật sổ để bỏ bản trùng là deduplication — khử trùng lặp. |
| `sub_b9b` | 47.85–51.20 | Nên ghi số hiệu cùng lúc với làm việc, kẻo làm xong chưa kịp ghi. |
| `sub_b10a` | 51.42–53.40 | Có việc tự nó đã idempotent: |
| `sub_b10b` | 53.40–55.40 | "ghi nợ là mười đồng" gửi mấy lần cũng thế. |
| `sub_b10c` | 55.40–56.62 | "Cộng thêm mười đồng" thì không. |
| `sub_b11a` | 56.84–58.45 | Không có "đúng một lần" miễn phí. |
| `sub_b11b` | 58.45–60.20 | Message vẫn có thể tới nhiều lần; |
| `sub_b11c` | 60.25–62.90 | bên nhận bỏ qua bản trùng thì kết quả như một lần. |
| `sub_b12a` | 63.14–65.65 | Khác với làng ở chỗ: bác Thiết giữ sổ được mãi. |
| `sub_b12b` | 65.70–67.75 | Máy thường chỉ nhớ số hiệu một thời gian; |
| `sub_b12c` | 67.80–70.50 | xoá sớm quá, bản trùng đến muộn lại bị làm lần nữa. |
| B13 | 70.64–73.82 | thay bằng cartouche đỏ son `closing_line` (cùng nguyên văn: "Gửi lại là chuyện thường. Làm lại mới là chuyện nguy hiểm.") |
| `sub_b14a` | 73.90–76.10 | Nhưng rồi… cầu sang xóm Chợ gãy nửa buổi. |
| `sub_b14b` | 76.12–78.28 | Sửa xong, cả làng gửi lại cùng một lúc. |
| `sub_outro` (= `outro_line`) | ≈ start outro – start + 2.92 | Follow kênh và ấn thích để không bỏ lỡ video mới! |

Các mẩu tắt ≥0.08s trước khi mẩu sau in; cột "kết thúc" là mốc giữ lý tưởng, motion-producer thu về `start` mẩu sau − 0.08s khi có chồng.

## Bảng biến chữ (tái dùng cho bản EN, tạm dừng)

Thuật ngữ giữ nguyên chính tả gốc trong mọi ngôn ngữ. Chuỗi có " — " tách thành tiêu đề + dòng phụ. Mũi tên, ✓, ✗, ⚠, "…", dấu tròn vẽ bằng hình (trừ khi ghi "glyph").

| Khoá | Giá trị VI | Ghi chú |
|---|---|---|
| `hook_text` | 1 đơn hàng — 2 con dao | plaque B1; script: "1 đơn hàng — 2 con dao"; `ASSUMPTION` |
| `village_name` | Làng Đình Sinh | cartouche B2 dòng 1 |
| `village_stats` | 1.000 người | dấu chấm ngăn nghìn (EN: 1,000); `ASSUMPTION` |
| `rule_resend` | không thấy biên nhận → gửi lại | chip B2, mono 44, 1 dòng (≈30 ký tự); kiểm glyph "→" |
| `head_resend` | Gửi lại một lần — rèn hai lần | plaque B3; script: "Gửi lại một lần — rèn hai lần" |
| `head_store` | Kho xuất gạo — hai lần | plaque B4; script: "Kho xuất gạo hai lần", tách ở "hai lần" theo quy ước plaque, cùng chữ |
| `head_rain` | Mùa mưa — đồ làm trùng chất đống | plaque B5; script: "Mùa mưa — đồ làm trùng chất đống" |
| `head_key_rule` | Mỗi đơn một số hiệu — không trùng | plaque B6; script: "Mỗi đơn một số hiệu — không trùng" |
| `order_no` | Hai-73 | mono 64 trên tờ đơn; **minh hoạ**: tên người gửi + số, ý "duy nhất toàn làng" (script/bible §4); `ASSUMPTION` |
| `order_no_new` | Hai-74 | **không có trong script**: số đơn mới ở nhánh "số mới" của B6C; `ASSUMPTION`; xem #5 |
| `rule_seen` | số đã có → chỉ gửi lại biên nhận | chip B6, serif 44 (≈32 ký tự, quá rộng nếu dùng mono); kiểm glyph "→" |
| `idem_title` | IDEMPOTENCY — làm 1 lần = làm nhiều lần | plaque B7; script: "IDEMPOTENCY · làm 1 lần = làm nhiều lần"; `FACT [S1][S2]` |
| `idem_eq` | ×1 = ×2 = ×3 | mono; nhãn trên ba dao, kiểm glyph "×"; `×` có thể vẽ bằng hình nếu glyph thiếu |
| `key_title` | IDEMPOTENCY KEY — số hiệu đơn | plaque B8; chữ lấy từ VO ("Số hiệu đơn là idempotency key"), không có trong cột on-screen của script |
| `key_header` | Idempotency-Key: 7f3a9c… | mono 44; minh hoạ (script nhịp 8), kiểm glyph "…" |
| `key_note` | minh hoạ — thực tế dùng mã ngẫu nhiên, không trùng (vd. UUID) | **bắt buộc** hiện cùng `key_header` mọi lúc; serif italic 44, 2 dòng |
| `key_repeat` | → lần 2: trả kết quả cũ | serif 44; script: "→ lần 2: trả kết quả cũ" |
| `sender_tag` / `receiver_tag` | bên gửi / bên nhận | tag nhỏ trên sơ đồ B8; có trong VO |
| `dedup_title` | deduplication — khử trùng lặp | plaque B9; chữ từ VO/script (`deduplication` mono) |
| `atomic_chip` | ghi số + làm việc = một bước | mono 44; script: "ghi số + làm việc = một bước" |
| `natural_title` | idempotent sẵn — có việc tự nó đã vậy | plaque B10; chữ lấy từ VO ("Có việc tự nó đã idempotent"), không có trong cột on-screen của script |
| `set_row` / `add_row` | = 10 / + 10 | mono 64; pseudo-code; ✓ chàm, ✗ đỏ vẽ bằng hình |
| `once_title` | “đúng một lần” — không có miễn phí | plaque B11 (⚠ vẽ); chữ lấy từ VO ("Không có “đúng một lần” miễn phí") |
| `alo_term` | at-least-once | mono; nhãn hàng 1 B11 (script: "⚠ at-least-once + bỏ qua bản trùng = effectively-once") |
| `dup_skip` | bỏ qua bản trùng | serif 44; nhãn hàng 2 B11 |
| `eff_term` | effectively-once | mono; nhãn hàng 3 B11; **không** có "exactly-once" trên hình |
| `differs_label` | Khác với làng — số hiệu chỉ được nhớ một thời gian | plaque B12; script: "Khác với làng: số hiệu chỉ được nhớ một thời gian" |
| `closing_line` | Gửi lại là chuyện thường. Làm lại mới là chuyện nguy hiểm. | cartouche đỏ son 2–3 dòng; nhãn `OPINION` trong script (câu kết series, đúng về kỹ thuật) |
| `next_ep` | Tập sau — Cả làng gửi lại cùng một lúc | script: "Tập sau: Cả làng gửi lại cùng một lúc" |
| `outro_line` = `sub_outro` | Follow kênh và ấn thích để không bỏ lỡ video mới! | phụ đề cháy nguyên văn; lấy từ `series/dinh-sinh/outro.vi.txt`, **không sửa** |
| `disclaimer_fiction` | Làng Đình Sinh là làng hư cấu. | theo `publish-notes.md` |
| `disclaimer_tts` | Giọng đọc được tạo bằng TTS. | |
| `sub_*` | xem bảng phụ đề | đồng bộ với `vo.json` (`text`) |

## Nhân vật và prop dùng

**Nhân vật (`cast.js`):** `baHai` (B2, B3, B6A), `bacThiet` (B1, B3, B5, B6B–D; thu nhỏ nét chàm B8, B12), `chuTao` (B4), `cuBa` (B6A), `cam` (B2, **B14**), `drawCourier('quyt'|'dua'|'mit'|'na', …)` (B14), `danNonLa` (B14, tối đa 2 mỗi bên). Không gắn tên chữ lên hình. Đã đối chiếu `series/dinh-sinh/cast.md`; Cam và bác Thiết **không** chung cảnh (khăn đỏ giống nhau).

## Ghi chú cho motion-producer

- Mọi `start` lấy từ `vo.json` **mới (sau TTS lại, có nhịp `outro`)**; frame = round(giây × 24). Đặt VO ở frame 0, không đổi tốc độ. **Ước tính tổng ≈1997 frame** (chưa chốt). Cập nhật bảng "Lưới thời gian" khi có `vo.json` mới.
- **Đuôi bắt buộc:** ấn đỏ + `disclaimer_fiction` + `disclaimer_tts` **hiện đúng lúc** outro bắt đầu, plaque giữ ≥3s, kết thúc hình ≥0.8s sau khi outro đọc xong. Phụ đề outro ở vị trí chuẩn (y 1340–1460), plaque ở y 950–1130: **không chồng nhau, không dưới y=1470**. Kiểm trên khung UI TikTok/Reels/Shorts.
- Wash B14 → giấy trắng nằm trong khoảng lặng sau nhịp 14; không bắt đầu trước khi VO nhịp 14 kết thúc (78.06 theo `vo.json` cũ).
- **⚠ B8 — nhãn "minh hoạ":** `key_header` và `key_note` **luôn in cùng một reveal, nằm cùng khối** (không tách y, không ẩn nhãn sớm hơn mã). Nếu cắt cảnh hay đổi sơ đồ trong nhịp, nhãn đi cùng mã. Kiểm từng khung có `7f3a9c…` đều có `key_note` đọc được (44px, tương phản đủ). Không đổi mã thành số thứ tự nhỏ (script/fact-check: nhiều người tự đánh số sẽ trùng).
- **⚠ B7:** `×1 = ×2 = ×3` ý là "**tác dụng** như nhau" (VO dùng "tác dụng"), không phải "kết quả trả về như nhau". Giữ ba dao **y hệt**; không vẽ ba kết quả khác nhau.
- **⚠ B8/B9:** không khẳng định mọi API đều giống Stripe; không có chữ "Stripe", "24 giờ" hay tên nhà cung cấp trên hình. Trên sơ đồ B9, "ô ma" chỉ là trường hợp cần tránh, không vẽ nguyên nhân (không sét, không sập).
- **⚠ B11:** không có "exactly-once" trên hình; hàng 3 ghi `effectively-once`. Không vẽ "chắc chắn không bao giờ trùng".
- **⚠ B12:** không nêu con số thời gian (24 giờ…), không vẽ đồng hồ có số; "mờ dần" thể hiện bằng độ đậm nét giảm theo bước 8 fps.
- Mõ **một lần** (≈31.49). Không dùng mõ cho tick hay "cộp".
- **Cảnh bác Thiết:** khăn đỏ, tạp dề da vàng, búa; giữ vật đỏ khác ngoài bán kính ~150px quanh đầu. Chấm đỏ tờ đơn (B1), dấu đóng và biên nhận (B6C) nằm thấp hơn đầu ≥250px.
- **Cảnh Cam (B2, B14):** khăn đỏ cần dải teal nhạt phía sau và ≥150px giấy quanh khăn; **không** để bác Thiết, dây đỏ, thư đỏ hay mảng đỏ son cạnh Cam. Kiểm trên điện thoại: Cam đọc ra ngay khi vào cảnh teaser (cao ≥380px, vị trí tiền cảnh, hướng nhìn về chỗ gãy).
- **Cầu gãy:** vẽ theo đúng "Thiết kế cầu tre gãy" (đa giác nhọn, không bo tròn; nhịp gãy thấy rõ khoảng hở và nước). Giữ hero ≥2.0s trước khi vá.
- **Cảnh Na (B14):** khăn trắng phải trước nền mặt sông teal nhạt.
- **Vàng:** kiểm diện tích vàng từng cảnh <12%; kho lương (B4), mái hiên (B5), sân đình (B6A), cầu tre (B14) **không** tô vàng.
- Kiểm thử trên điện thoại: xem preview trong khung UI TikTok/Reels/Shorts (phụ đề không bị che, phải/dưới trống).
- Không thêm lời đọc, thuật ngữ, con số hay nhãn kỹ thuật ngoài bảng biến. Phát hiện ý kỹ thuật cần đổi → ghi vào "Vấn đề cần xử lý" và báo quay lại fact-check.

## Điểm chưa chắc / cần user hoặc lead xem

1. **`vo.json` là bản cũ, chưa có outro.** Phải chạy lại TTS (script v3 yêu cầu), rồi cập nhật "Lưới thời gian", mốc phụ đề và mốc outro. Các mốc outro ở đây (≈78.66, ≈80.98, ≈83.22) chỉ là ngoại suy từ ds06 (gap 0.6s, outro dài 2.32s), chưa kiểm.
2. **Mốc con (≈) là ước theo âm tiết.** Cần căn mốc từ audio mới (silencedetect + onset), đặc biệt: B6 (13s, 6 mẩu phụ đề, 4 cảnh), B8 (3 mẩu trong 7.6s), B10 (hàng B chỉ có ≈0.7s để in 10/20/30), B11, B12.
3. **Phát âm / nhận dạng.** Các từ "idempotency", "idempotency key", "deduplication", "idempotent", "message", "effectively" chưa kiểm trong `series/dinh-sinh/pronunciation.tsv`; sau TTS lại QA phải nghe lại, nhất là "idempotency/idempotent" (hay bị đọc lệch) vì chữ trên hình là `IDEMPOTENCY` và phụ đề giữ nguyên.
4. **Mõ không nằm trong VO.** Script ghi "(tiếng mõ)" ở nhịp 7, VO không đọc. Mõ thêm vào như SFX ≈31.49 (gap 31.34–31.64), lật 2D ôm hai bên (co 31.28–31.50, mở 31.50–31.90; phần co bắt đầu 0.06s trước khi VO nhịp 6 kết thúc, tableau đã giữ yên từ 30.3). Plaque B7 chỉ rơi ≈32.0, sau khi VO nhịp 7 bắt đầu 0.36s (không che chữ vì plaque là hình).
5. **`order_no_new` ("Hai-74") không có trong script.** Nhánh "số mới" của B6C cần một số hiệu khác "Hai-73" để người xem thấy sự khác biệt. Tôi thêm "Hai-74" như minh hoạ (`ASSUMPTION`). Nếu muốn đúng tuyệt đối với script, thay bằng nét gạch giữa thay số (không chữ) cho thư mới; báo lại nếu cần.
6. **Plaque `differs_label` dòng phụ dài** ("số hiệu chỉ được nhớ một thời gian", 34 ký tự, serif 700 44px ≈ 780–880px) có thể vượt cột x 100–900. Đo glyph; nếu vượt, plaque cao thêm (y 250–440, hai dòng phụ) hoặc dùng cỡ chữ 44 nhưng cho phép plaque rộng x 60–1020; không rút gọn chữ.
7. **Phụ đề ngắn hơn quy tắc max(1.8s, nói + 0.6s):** `sub_b4b` (≈1.12s), `sub_b10c` (≈1.2s), `sub_b11a` (≈1.6s). Mẩu sau thay ngay; QA xác nhận đọc kịp. Có thể ghép `sub_b4a` + `sub_b4b` nếu 3 dòng chấp nhận được (hiện không).
8. **B6 dày (13s, 4 cảnh, 6 mẩu phụ đề).** Nếu QA thấy rối, bỏ cảnh 6B (ghép bút ghi sổ vào đầu 6C) hoặc bỏ nhánh "số mới" của 6C, giữ nhánh "số cũ" (ý chính).
9. **B1 chỉ 1.6s** (một chuyển động: dao thứ hai in). Ngoại lệ có chủ ý so với quy tắc "giữ ≥1s" vì hook phải ngắn; kiểm trên điện thoại xem hai dao có đọc ra trong 1.6s.
10. **B14 4.16s với ba chuyển động** (gãy → vá → giơ thư). Nếu quá dày, bỏ bước "vá" (giữ cầu gãy + giơ thư) hoặc ngược lại; cầu gãy là bắt buộc giữ ≥2.0s.
11. **Dáng của bác Thiết** (dò ngón tay trên sổ, lật sổ, gãi đầu) và **cụ Bá giơ tờ đơn** chưa có trong `cast.js`: dựng bằng prop vẽ thêm; nếu gượng thì thêm dáng vào `cast.js` + `cast.md` (cộng thêm).
12. **Cam trong B2 và B14**: bible §3 xếp Cam xuất hiện chính ở tập 1–8, đúng. Script B2 "Cam mang lá thư thứ hai đi" (gợi ý visual). Tôi dùng Cam đúng như script; khác ds06 (dùng Na).
13. **Bảng màu / chuyên gia:** cast chưa được user xem lại; 24 fps chưa xác nhận trên từng nền tảng; safe zone chưa xác minh; chưa có chuyên gia kiểm tra bảng màu/chất liệu (bible §8). Hai điểm từ memory dự án: tránh vàng chiếm diện tích lớn (đã áp dụng, kèm kiểm diện tích), tách màu nhân vật/đạo cụ/nền (đã áp dụng cho bác Thiết, Cam, Na, bà Hai).

## Vấn đề cần xử lý (để quay lại script/fact-check hoặc người quyết)

Không sửa script/VO/fact-check. Chỉ ghi nhận:

1. **`vo.json` lỗi thời so với script v3** (nhịp 7 còn "phần mềm", thiếu `outro`): cần TTS lại trước khi dựng (xem #1 ở trên). Không phải lỗi nội dung kỹ thuật.
2. **Không phát hiện vấn đề kỹ thuật mới** từ việc dựng hình: sơ đồ B7–B12 chỉ vẽ lại các câu đã verified (S1–S4) trong fact-check. Lưu ý duy nhất: `order_no_new` (xem #5) là chi tiết minh hoạ thêm, không phải phát biểu kỹ thuật.
3. **Outro** là lời kêu gọi kênh, không phải phát biểu kỹ thuật; không có nhãn FACT/OPINION (bible §5).
4. Cột "Thời điểm" của script (~93s) lệch ~15s so với `vo.json` (78.06s trước outro); đã bỏ.

## Metadata đăng bài (nháp)

> `publisher-prep` hoàn thiện thành `publish.md`. Không clickbait; chỉ hứa điều video có (làm một lần hay nhiều lần, tác dụng như nhau = idempotency; số hiệu đơn là idempotency key; lật sổ để bỏ bản trùng là deduplication, ghi số hiệu cùng lúc với làm việc; có việc tự nó idempotent; không có "đúng một lần" miễn phí, at-least-once + bỏ qua bản trùng = effectively-once; số hiệu chỉ được nhớ một thời gian). Chỉ bản VI (EN tạm dừng). Không nêu tên nhà cung cấp, không nêu "24 giờ".

- **Tiêu đề:** Hai con dao cho một đơn hàng — idempotency (Chuyện làng Đình Sinh #7)
- **Mô tả:**
  ```
  Bà Hai đặt một con dao, nhưng thư gửi lại khiến bác Thiết rèn hai. Kho lương cũng xuất gạo hai lần. Gửi lại là chuyện thường; làm lại mới nguy hiểm. Cách làng xử lý: mỗi đơn một số hiệu, kèm tên người gửi, không trùng đơn nào; bác Thiết ghi sổ những số đã làm, số cũ thì chỉ gửi lại biên nhận.
  Trong hệ thống, việc này gọi là idempotency: làm một lần hay nhiều lần, tác dụng như nhau. Số hiệu đơn là idempotency key: bên gửi tạo một mã duy nhất (thực tế dùng mã ngẫu nhiên đủ dài, ví dụ UUID), gửi lại dùng đúng mã cũ; bên nhận thấy mã đã gặp thì trả lại kết quả lần trước. Lật sổ để bỏ bản trùng là deduplication, và nên ghi số hiệu cùng lúc với làm việc. Có việc tự nó idempotent (đặt giá trị là 10), có việc thì không (cộng thêm 10). Không có "đúng một lần" miễn phí: message vẫn có thể tới nhiều lần, nhưng nếu bên nhận bỏ qua bản trùng thì kết quả như một lần (effectively-once). Khác với làng, máy thường chỉ nhớ số hiệu một thời gian.
  Chuyện làng Đình Sinh, tập 7/30.

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
  ```
- **Hashtag:** #ChuyệnLàngĐìnhSinh #Idempotency #SystemDesign #LậpTrình #KỹSưPhầnMềm #HọcIT
- **Ghi chú nền tảng:** Facebook Reels bật khai báo AI; TikTok bật nhãn AI cho tới khi xác minh; YouTube Shorts không bắt buộc theo tiêu chí hiện tại, trả lời trung thực nếu Studio hỏi về giọng tổng hợp. Con người đăng, agent không tự đăng. Phụ đề/SRT phải có câu outro.
- **Nguồn (để mô tả/bình luận ghim nếu cần):** S1–S4 (chi tiết ở `research/sources.md`; fact-check đã đối chiếu nguyên văn).

## Lịch sử sửa
- **v1 (2026-10-27)** — bản đầu theo `script.vi.md` v3 ("Trong hệ thống") và `vo.json` **cũ** (78.06s, 14 nhịp, chưa có outro); outro và đuôi ngoại suy từ ds06 (≈83.22s, ≈1997 frame). Cần cập nhật lưới thời gian sau khi TTS lại.
