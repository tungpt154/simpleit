# Storyboard — 2026-005-ds05-cho-den-bao-gio

- **Tập:** ds05 "Chờ đến bao giờ?" · `script.vi.md` **v2** + sửa v3 (fact-check `passed`, re-check v3: nhịp 7 "Trong hệ thống" + nhịp outro cố định). Chỉ bản **vi** (bản EN tạm dừng), nhưng mọi chữ vẫn là biến để sau này localize.
- **Công cụ chính:** `lemo-opuscar`, style `dong-ho` (`brand/styles/dong-ho/`), 1080×1920, **24 fps**. Lý do: giữ một style cho cả mùa (`docs/06-tooling.md`); series flagship có phong cách nghệ thuật. Dùng lại engine và bộ nhân vật đã dựng (`demo/print.js`, `kit.js`, `cast.js`, `pages.js`), props của ds03 (`episodes/2026-003-ds03-dung-cho-o-ngo/video/props.js`: quầy chợ, bến đò, lò rèn cỡ nhỏ), hiệu ứng lật 2D mặt trước ↔ mặt sau của ds01–04, sơ đồ mặt sau kiểu ds02–04 (giấy dó trơn, mực chàm, một điểm nhấn đỏ), ✗ và mũi tên của ds03/ds04.
- **Thời lượng:** VO thật **78.44s** (take TTS lần 2, 2026-10-26) (`assets/audio/vo.vi/vo.json`, Thanh Bình, gap 0.3s, 13 nhịp nội dung + nhịp 14 `outro` cách nhịp 13 là 0.6s) + đuôi kéo dài tới **80.67s → 1936 frame** (trong khoảng 30–90s). Đuôi (ấn đỏ + plaque miễn trừ) bắt đầu **cùng lúc câu outro được đọc** (76.12s) và kết thúc 2.23s sau khi outro đọc xong (78.44s). Cột "Thời điểm" của script (~91s) bị bỏ. Đã đối chiếu: `start + duration` từng nhịp + 0.3s = `start` nhịp sau (nhịp 13 → 14: +0.6s); tổng 78.44 khớp `total`.
- **Nhạc / SFX:** đàn tranh (mẫu thật, CC0), sáo (flute thay thế, không phải sáo trúc thật), woodblock, chiêng nhỏ, foley giấy/gỗ/nước/lửa lò. **Mõ chỉ dùng một lần, lúc lật sang mặt sau (B7, 33.84s, trong gap 33.74–34.04)** (bible §8). Mọi tick/cộp dùng woodblock hoặc foley, không dùng mõ. Không dùng nhạc có bản quyền; ghi license từng mẫu vào `assets/LICENSES.md` (khuôn lấy từ ds03/ds04). Mix: nhạc thấp hơn VO ~8 dB, ambience ~4 dB, −14 LUFS, true peak ≤ −1 dBTP, `mux.sh` grain 0.
- **Giọng đọc:** TTS VieNeu-TTS v3 Turbo, Thanh Bình. Đặt VO tại 0.00s; **không** cắt hay giãn. Mọi mốc tính từ `start` trong `vo.json`. Script ghi "(tiếng mõ)" ở nhịp 7 nhưng VO **không** đọc, nên mõ là SFX thêm vào ở gap. Ở ds05 `tts_text` = `text` cho mọi nhịp (không có chỗ đọc khác chữ), nhưng "timeout", "request", "Follow" là từ tiếng Anh: QA phải nghe lại (xem "Điểm chưa chắc" #3).
- **Nhãn bắt buộc:** dòng "làng hư cấu" + ghi chú TTS hiện ở đuôi (B15) **cùng lúc** câu outro. Chân mô tả đầy đủ theo `series/dinh-sinh/publish-notes.md`; xác nhận 2026-10-26: được phép dùng licence TTS, ba nền tảng cho phép nội dung AI, vẫn bật khai báo AI và giữ dòng TTS.
- **Câu outro cố định (bible §5, từ ds05):** "Follow kênh và ấn thích để không bỏ lỡ video mới!" Phụ đề cháy hiện **nguyên văn** (biến `outro_line` = `sub_outro`). Không sửa chữ, không bỏ.

## Quy ước dựng (giữ như ds01–04)

**Safe zone:** trên 250px, dưới 450px (chữ/khung chính không xuống dưới y=1470), phải 180px (không đặt gì quan trọng ở x>900), trái 60px. Cột chữ an toàn **x 100–900**.

```
y=0    ┌──────────────────────────────┐
       │ (UI nền tảng, bỏ trống)      │
y=250  ├──────────────────────────────┤
       │ PLAQUE TIÊU ĐỀ  y 260–420    │  1 chỗ cố định cho plaque đầu nhịp
y=450  │ TRANH / SƠ ĐỒ   y 450–1320   │  nhân vật, quầy, nhãn, cartouche đỏ
y=1320 │                              │
y=1340 │ PHỤ ĐỀ cartouche y 1340–1460 │  tâm ≤ y 1400, rộng ≤ 800
y=1470 ├──────────────────────────────┤
       │ (UI nền tảng, bỏ trống)      │
y=1920 └──────────────────────────────┘
```

- **Phụ đề cháy:** cartouche kem `#f4eed9`, viền đôi, ấn đỏ nhỏ bên trái, Noto Serif 600 **44px** (≈33 ký tự/dòng, tối đa 2 dòng). Chữ **nguyên văn `text`** trong `vo.json`, chỉ cắt ở dấu câu hoặc ranh giới câu. In bằng reveal mask 0.3s, tắt bằng fade; khi đổi mẩu, tắt mẩu cũ ≥0.08s trước khi in mẩu mới (không chồng). Giữ ≥ max(1.8s, nói + 0.6s) khi đứng một mình; mẩu ngắn hơn liệt kê ở "Điểm chưa chắc" #6.
- **Plaque đầu nhịp (`X — Y`)**: tên biến lưu cả chuỗi, tách ở " — ": phần đầu Alfa Slab One hoa 64px, phần sau Noto Serif 700 44px. Mỗi nhịp có plaque mới **thay** plaque cũ tại cùng chỗ (y 260–420). Ấn nhỏ "đóng" (scale 1.35→1 trong 0.2s) khi plaque đầu tiên của một cảnh hiện.
- **Chữ thuật ngữ (mặt sau):** thuật ngữ tiếng Anh bằng Noto Sans Mono (OFL), giải nghĩa bằng Noto Serif 44px. Mọi chữ tối thiểu 44px, kể cả chú thích nguồn.
- **Mốc con ("≈")** ước theo số âm tiết (`vo.json` chỉ có mốc theo nhịp). **Trước khi dựng: chạy forced alignment lên VO**, hoặc nghe và chỉnh tay. Mốc đầu/cuối nhịp là chính xác. Chỗ ước kém chắc: ranh giới câu trong B2, B6, B8, B9, B10, B11 và vị trí đọc "timeout / request / 0,1%".
- **Chuyển cảnh nằm trong gap 0.3s** khi có thể (B13 → outro có gap 0.6s dành cho wash về giấy trắng).
- **Nhịp chuyển động:** nhân vật/thiên nhiên 8 fps (bước 3 frame), camera 24 fps, **nước và lửa 12 fps** (nước ở bến đò, giọt đồng hồ nước; lửa lò/đèn dầu nhấp 8 fps). Phần lớn khung tĩnh, mỗi cảnh 1–2 chuyển động nhỏ, mỗi chuyển động "đọc" giữ ≥ ~1s.
- **Bảng màu (đúc kết từ ds04 v2 + memory dự án — bắt buộc):**
  - Nền chính là **giấy trắng**; **vàng không bao giờ chiếm quá ~12% diện tích khung**. Vàng chỉ dùng cho: dải đất hẹp (y 1180–1290), mặt trời, lửa đèn dầu/lửa lò, vòng ánh sáng nhỏ. **Không** tô vàng cả nền, mái, quầy hay mảng lớn.
  - Tách màu theo vai: **nhân vật** = màu đã khoá trong `cast.js` (bà Hai: khăn đen, yếm đỏ; Cam: khăn đỏ); **đạo cụ** (quầy, mái chợ, bao gạo, thúng) = chàm + giấy + đỏ son tiết chế; **nền** = giấy trắng + dải đất. Không để đạo cụ cùng màu với nhân vật đứng sát nó (không đặt Cam khăn đỏ trước mảng đỏ son; không đặt bà Hai yếm đỏ trước mái đỏ).
  - **Cam phải đọc rõ ở mọi cảnh có Cam** (B2, B3, B4-bóng suy nghĩ, B5, B6): Cam cao ≥ **300px** (người lớn ≈380px), luôn đứng trên **khoảng giấy trắng/giấy nền trống** (không đè lên vật nhiều nét), khăn đỏ là điểm đỏ lớn nhất khu vực của cậu; không có hai vật đỏ khác trong bán kính ~150px quanh đầu Cam. Ở B5 (nền chàm đêm) thêm quầng giấy trắng tròn sau Cam.
  - Hệ quả: **không dùng `danQuaiThao`** (nón quai thao + yếm đỏ) trong tập này, vì yếm đỏ trùng yếm bà Hai (khách xếp hàng dùng `danNonLa` và `beHaiBui`).
- **Nhân vật tập này (đối chiếu `series/dinh-sinh/cast.md`):**
  - **Bà Hai (`baHai`):** khăn mỏ quạ đen, yếm đỏ, váy đen, thúng gạo, một ngón tay tính nhẩm. Dùng dáng sẵn có; dáng "nhìn ra xa" dùng `k.opt = { shade: true }` (tay che nắng, đã thêm ở ds03). Khi "quay lưng đi" (B6) lật `dir` (không thêm dáng). Khi "gạch đơn" không đổi dáng: nét gạch đỏ là hình quét lên tờ đơn (xem "Điểm chưa chắc" #5).
  - **Cam (`cam`):** khăn đỏ, túi vải chàm, chân đất. Dáng dùng: `run`, `hold`, `stand`, `sit` qua `drawCourier('cam', …, pose)`. "Thở dốc" (B6) là hình vẽ thêm (hai nét hơi thở, giọt mồ hôi), không đổi `cast.js`.
  - **Bác Thiết: không xuất hiện.** Script nhắc "lò rèn" nhưng không có thoại/hành động của bác; lò rèn xóm Bến chỉ là prop xa với lửa đỏ. Không gắn tên chữ lên hình.
  - Người dân không tên: `danNonLa` (khách xếp hàng, dùng 2–3 lần với dáng/hướng khác nhau), `beHaiBui` (em bé, khách). Không dùng `danQuaiThao`, chú Tào, Quýt, Dừa, Mít, Na, cụ Bá, ông Lành.
- **Không lồng chữ vào hình:** mọi chữ là biến (bảng cuối). Mũi tên, ✓ ✗, "…", đồng hồ (mặt trơn, không số), hình quạt đỏ trên đồng hồ, vạch mực/vạch giờ hẹn (không số), nét gạch đỏ, lá thư (vài nét ngang, **không có chữ thật**) là **hình vẽ**. Con ấn chỉ có hình (mái nhà hai cột).
- **Số liệu:** 1.000 người, "một khắc", "nửa buổi" là minh hoạ (`ASSUMPTION`). **0,1%** và **`p99.9`** chỉ xuất hiện ở B10 như **ví dụ**, kèm nguồn trên hình "Nguồn: AWS Builders' Library" (`[S1]` trong `research/sources.md`) và chú thích `p99.9` = mốc mà 99,9% request xong trước đó. Không thêm số liệu, tên sản phẩm, ngưỡng nào khác. Biểu đồ phân bố ở B10 là hình minh hoạ, **không phải dữ liệu thật**, không có trục số.
- **Lật sang mặt sau / về mặt trước:** lật phẳng 2D (co `scaleX` 1→0 rồi mở mặt sau phản chiếu, không phối cảnh), đúng STYLE §6 ("no 3D flips").
- **Mô-típ hình xuyên tập: "giờ hẹn".** Trên mặt trước, **cung đường mặt trời** (dải cung y 450–600, x 160–880) có một **vạch đỏ** = giờ hẹn của bà Hai; mặt trời chạy dọc cung. Ở B6, vạch đỏ ở đỉnh cung (giờ Ngọ) rồi bị dời sớm sang trái (đặt sớm quá). Mặt sau (B7) mặt trời giờ Ngọ **thu nhỏ thành mặt đồng hồ**, vạch đỏ thành **hình quạt đỏ** trên mặt đồng hồ = timeout; B9 quạt phình/co theo thanh trượt; B10 vạch đỏ ở đuôi biểu đồ. Cùng một ngôn ngữ hình từ làng đến sơ đồ.

## Lưới thời gian (theo `vo.json`, frame = round(giây × 24))

| Nhịp | VO bắt đầu | VO kết thúc | Frame bắt đầu | Frame kết thúc | Giấy (script) |
|---|---|---|---|---|---|
| B1 | 0.00 | 2.64 | 0 | 63 | 0–3s |
| B2 | 2.94 | 11.66 | 71 | 280 | 3–12s |
| B3 | 11.96 | 14.36 | 287 | 345 | 12–17s |
| B4 | 14.66 | 19.94 | 352 | 479 | 17–26s |
| B5 | 20.24 | 25.52 | 486 | 612 | 26–33s |
| B6 | 25.82 | 34.94 | 620 | 839 | 33–47s |
| B7 | 35.24 | 39.96 | 846 | 959 | 47–53s |
| B8 | 40.26 | 46.58 | 966 | 1118 | 53–61s |
| B9 | 46.88 | 53.20 | 1125 | 1277 | 61–69s |
| B10 | 53.50 | 60.46 | 1284 | 1451 | 69–77s |
| B11 | 60.76 | 69.16 | 1458 | 1660 | 77–83s |
| B12 | 69.46 | 72.18 | 1667 | 1732 | 83–87s |
| B13 | 72.48 | 75.52 | 1740 | 1812 | 87–91s |
| **B14 outro** (VO `kind: "outro"`) + đuôi **B15** (hết hình 80.67s = frame 1936) | 76.12 | 78.44 | 1827 | 1883 | outro |

B1–B6 **mặt trước** (tranh chợ, bà Hai và Cam); B7–B11 **mặt sau** (Engineering, mực chàm); B12–B13 lại là mặt trước (B13 là teaser chiều tà); sau đó wash về giấy trắng, B14/B15 là giấy trắng + ấn + plaque. **Tổng 1936 frame** (80.67s; đuôi 2.23s sau khi outro đọc xong). Từ nay B14 (không phải B15) là nhịp VO outro; "B15 đuôi" chỉ phần hình, cùng khoảng thời gian.

## Các tờ tranh mặt trước (dùng lại giữa các nhịp)

Cố định ở mọi tờ chợ ban ngày (Tờ A, B, C, D, F, L, M): **dải đất vàng hẹp** y 1180–1290; **quầy gạo gỗ** x 330–760 (mặt quầy y≈1000, chân quầy tới y 1190; chàm + giấy, viền đỏ son mảnh) dưới **mái chợ** x 300–790, y 640–760 (mái tranh nét chàm, **không tô vàng**); **bà Hai ngồi sau quầy**, cx≈560, cao ≈380px, nhìn sang phải; **thúng gạo** (nan chàm, gạo = giấy trắng chấm đen) x 400–520 và **bao gạo buộc dây đỏ** x 640–740 trên mặt quầy; **hàng khách bên trái quầy** x 90–330 (`danNonLa` ×2 + `beHaiBui`, nhìn sang phải, xếp chéo chồng nhẹ); **ngõ đất** x 780–900 dẫn ra phải-dưới (về phía bến đò); **cung mặt trời** y 450–600.

| Tờ | Dùng ở | Bố cục |
|---|---|---|
| **Tờ A** (hook) | B1 | Cận hơn (camera 112%→108%): bà Hai (`shade:true`) nhìn ra ngõ phải trống; sau lưng bà (bên trái) 3 khách xếp hàng nhìn bà. **Bóng suy nghĩ** (khung tròn, nét đôi, x 740–890, y 600–740) hiện lá thư vẽ + "…" (hình vẽ). Mặt trời thấp trên cung (≈20%), chưa có vạch đỏ. Buổi sáng, khô. |
| **Tờ B** (gửi thư) | B2 | Lùi về khung đầy (100%). Cam đứng ở ngõ x 770–880 (nền giấy trắng, **không đè lên bao gạo/mái**). Khách đầu hàng giơ tay chỉ + bóng suy nghĩ nhỏ vẽ con dao. Bà Hai đưa lá thư qua đầu quầy cho Cam; Cam chạy khỏi khung sang phải. **Dải lộ trình** (route strip) y 1235–1320: ba chip nối bằng hai mũi tên vẽ. |
| **Tờ C** (một khắc) | B3 | Như Tờ B, thêm **đồng hồ nước nhỏ** trên đầu quầy bên phải (x 700–770, y 900–1000: bình trên, bình dưới, giọt nhỏ 12 fps; vạch khắc, **không số**). Cam quay về từ phải với thư. |
| **Tờ D** (nửa buổi) | B4 | Cùng bố cục: đồng hồ nước vơi gần hết (nhiều vạch), mặt trời đã lên giữa cung (≈50%). Hàng khách thưa dần (ba → không còn), bà Hai ngồi nguyên, bao gạo dây đỏ buộc nguyên, thúng đầy. Bóng suy nghĩ (x 740–890, y 600–740) hiện **Cam chạy** (cao ≥160px, khăn đỏ trên nền giấy trắng của bóng). |
| **Tờ E** (đêm, hai ô) | B5 | **Một tờ chia hai ô xếp dọc** (khung đôi), nền chàm/xanh teal phẳng (bản in thứ hai), trăng khuyết nhỏ ở góc phải-trên. **Ô trên (chợ)** x 100–900, y 450–830: quầy gạo, bà Hai ngồi, **đèn dầu** (lửa vàng nhỏ nhấp 8 fps) cạnh bà, bao gạo dây đỏ còn nguyên. **Ô dưới (bến đò, vẽ riêng)** x 100–900, y 860–1300: xem sơ đồ "Cảnh bến đò" bên dưới. Giữa hai ô một **đường chấm** (hình vẽ) từ bến lên chợ, **bị đứt** ở giữa. |
| **Tờ F** (lệ giờ Ngọ → đặt sớm → bỏ cuộc oan) | B6 | Cùng bố cục chợ ban ngày. Cung mặt trời có **vạch đỏ giờ hẹn**. 6A: vạch ở đỉnh, mặt trời tới đỉnh, tờ đơn (một tờ giấy vài nét ngang) trên quầy bị gạch đỏ. 6B/6C: vạch dời sớm sang trái (≈30%), mặt trời chạm vạch, bà Hai gạch đơn rồi quay lưng; Cam chạy vào từ phải, thở dốc, chìa thư. |
| **Tờ L** (kết) | B12 | Chợ ban ngày yên: bà Hai bán gạo (tay đưa thúng cho một khách), hàng chỉ còn 1–2 khách; mặt trời ở đỉnh cung đúng vạch đỏ ("giờ Ngọ trên mái chợ"); tờ đơn đã gạch gấp để cạnh quầy; **con ấn đỏ đóng ở góc trái-trên** (x≈180, y≈330). |
| **Tờ M** (teaser, quá giờ) | B13 | Cùng khung chợ, **chiều tà**: mặt trời đã **qua vạch đỏ** (≈75% cung, thấp về phải), nền giấy trắng + dải đất; bà Hai (`shade:true`, nhìn sang phải) sau quầy, **tờ đơn đã gạch đỏ to** nằm trên mặt quầy (x 380–600, y 950–1000, hơi nghiêng); **lò rèn xóm Bến** cỡ nhỏ ở xa x 700–880, y 800–960 với lửa đỏ nhấp 8 fps và con đường đất chạy tới. Không có Cam (cố ý, đang "chưa về"). |

### Cảnh bến đò (Tờ E, ô dưới — thiết kế vẽ thật)

Dựa trên khung "Na ở bến đò" của ds03 B5 (cầu ván trên 3 cọc, nước, đò nhỏ) nhưng **vẽ lại cho ds05**, dựng thành một ô khung đôi riêng với cận cảnh Cam và con đò hỏng. Nền ô: chàm/teal phẳng; **nước = giấy trắng gợn mực chàm** (vệt gợn ngang, 12 fps); **không có mảng vàng** ngoài vòng sáng đèn lồng.

```
x 100                     ô dưới: y 860–1300 (x 100–900)                  x 900
┌────────────────────────────────────────────────────────────────────────────┐ y 860
│ [bờ trái: cỏ lau, nét chàm]                    ( trăng khuyết ở ô trên )   │
│                                         đèn lồng ĐỎ trên cột cuối cầu      │ y 900
│                                                    ◖ (vòng sáng nhỏ, vàng) │
│ ═══════ cầu ván (3 cọc) ════════════════╗          ┃                       │ y 1040
│       (Cam ngồi, quay về TRÁI,           ║ cọc     ┃                       │
│        khăn ĐỎ trên quầng giấy trắng)   ║ ║ ║       ┃                       │
│                                          ╚═╩═╩═══════                       │ y 1110
│ ~~ nước giấy trắng gợn chàm (12 fps) ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ │ y 1130
│ ~~~~~~~~~~~~    ĐÒ NGHIÊNG (-14°), thân đỏ son, 1 mái chèo GÃY làm đôi, ~~~ │
│ ~~~~~~~~~~~~    một mảng ván bật khỏi mạn, nước gợn quanh               ~~~ │ y 1280
└────────────────────────────────────────────────────────────────────────────┘
```

- Cam (`cam`, dáng `sit`, thu về cao ≥300px) ngồi mép cầu ván phía trái, quay mặt về **phía chợ (trái)**, túi thư vải chàm đặt cạnh; **quầng giấy trắng** tròn (bán kính ≈190px) sau Cam để khăn đỏ nổi trên nền chàm.
- Đò: thân cong, nghiêng −14°, mạn bên phải chìm nước; một mái chèo gãy làm hai nửa nằm trên mặt nước (hình, không chữ). Đây là "đò hỏng".
- Cầu ván: 3 cọc, 4–5 tấm ván nét khắc; đèn lồng đỏ ở cọc ngoài cùng (nhấp sáng 8 fps).
- Màu đỏ trong ô này: khăn Cam, thân đò, đèn lồng. Để Cam vẫn là điểm đỏ lớn nhất: khăn Cam + quầng trắng đặt ở phía **trái-trên** (x 200–420), đò ở dưới giữa, đèn lồng ở xa phải (nhỏ).

## Beats

Cột "Thời gian" = mốc VO thật. "Biến" là khoá trong bảng biến cuối file.

### Mặt trước — câu chuyện chờ

| Beat | Thời gian | Visual | Chuyển động / camera | Text overlay (biến) | Vị trí | Âm thanh |
|---|---|---|---|---|---|---|
| **B1 hook** | 0.00–2.56 | **Tờ A.** Bà Hai nhìn ra ngõ trống, tay che nắng; bóng suy nghĩ có lá thư; sau lưng bà 3 khách xếp hàng nhìn bà. Hai tầng chờ đọc được ngay: bà chờ thư, khách chờ bà. | Khung 0 đã có nét đen; khối màu vào khớp 0.0–0.7s. Đẩy chậm 112→108%. ≈0.8–1.6 (lúc "chờ một lá thư") bóng suy nghĩ in, "…" nhấp 8 fps. ≈1.4–2.4 (lúc "Khách của bà chờ bà") mũi tên nhỏ vẽ từ hàng khách tới bà Hai in; khách nhấp chân 8 fps. Bà Hai tay che nắng, đầu hơi nghiêng ±3° 8 fps. | Plaque `hook_text` rơi ≈0.30 (2 dòng: "BÀ HAI CHỜ THƯ" / "khách chờ bà"), ấn đóng ≈0.60. Phụ đề `sub_b1` 0.00–2.78 | Plaque y 260–420; bà Hai cx≈560, y 800–1180; khách x 90–330; bóng suy nghĩ x 740–890, y 600–740 | Mở im lặng 0.0–0.15s rồi một nốt đàn tranh; tiếng chợ lao xao rất nhỏ + gà xa; giấy quét khi khối màu vào; ấn đóng thump thấp. |
| **B2** | 2.86–10.86 | **Tờ B.** (1) Cartouche làng + dân số. (2) Khách đầu hàng chỉ vào con dao; bà Hai đưa thư cho Cam, Cam chạy ra bến. (3) Bà Hai quay nhìn ngõ, bóng suy nghĩ có lá thư trả lời; mũi tên từ bà tới khách. Cam rõ trên nền giấy trắng ở ngõ. | Camera lùi 108→100% trong gap 2.56–2.86. Khoá khung, đẩy chậm 100→103%. ≈2.95 cartouche; ≈5.0–6.0 (lúc "Khách hỏi mua dao") khách giơ tay, bóng dao in (8 fps); ≈6.0–7.0 bà Hai đưa thư, Cam nhận (`hold`); ≈7.1–8.5 Cam chạy (`run`, 8 fps) ra khỏi khung phải (x 780→1080); ≈8.6–9.6 (lúc "Phải có trả lời") bà Hai quay nhìn ngõ, bóng lá thư trả lời in; ≈10.0–10.7 (lúc "báo được cho khách") mũi tên bà → khách in. Giữ 0.4s cuối. | Cartouche: dòng 1 `village_name` in ≈2.95 (Alfa 64), dòng 2 `village_stats` in ≈3.7 (lúc "một nghìn người"). Dải lộ trình `route_a` → `route_b` → `route_c` in từng chip ≈6.2, 6.9, 7.6, giữ hết nhịp. Phụ đề `sub_b2a` 2.86–5.00, `sub_b2b` 5.00–8.60, `sub_b2c` 8.60–11.08 | Cartouche y 260–420 (≤ 800 rộng); Cam x 770–880, y 840–1180; dải lộ trình y 1235–1320, x 100–900 (3 chip 44px); phụ đề y 1340–1460 | Gió luỹ tre + gà xa; đàn tranh ostinato nhẹ; woodblock tách mỗi mảng chữ in; thư đặt lên quầy: giấy khẽ + gỗ "cộp" nhẹ; Cam chạy: bước chân đất 8 nhịp, xa dần. |
| **B3** | 11.16–13.40 | **Tờ C.** Đồng hồ nước nhỏ ở đầu quầy: giọt nhỏ, nước dâng đúng một vạch. Cam từ phải chạy về, chìa lá thư trả lời; bà Hai nhận. Không khí bình thường. | Trượt phải→trái 0.25s ở gap 10.86–11.16 (mặt trời ≈35%). ≈11.2–12.4 (lúc "Chờ một khắc: bình thường") giọt 12 fps, nước dâng một vạch ≈12.2. ≈12.45–13.05 (lúc "Cam đi rồi về") Cam chạy vào (`run`) từ x 1000→790; ≈13.05–13.7 Cam `hold` giơ thư, bà Hai đưa tay nhận. Giữ tới 13.70. | Plaque `head_quick` rơi ≈11.25. Phụ đề `sub_b3` 11.16–13.62 (2 dòng) | Plaque y 260–420; đồng hồ nước x 700–770, y 900–1000; Cam x 770–880 | Nhịp nhẹ ấm; giọt nước "tách" ×2; bước chân đất; giấy nhận thư. |
| **B4** | 13.70–18.98 | **Tờ D.** Hàng khách thưa dần (ba → ba bỏ đi hết), bà Hai ngồi nguyên nhìn ngõ, bóng suy nghĩ có Cam chạy ("biết đâu sắp về"), đồng hồ nước vơi, bao gạo dây đỏ buộc nguyên, thúng đầy. | Trượt phải→trái 0.25s ở gap 13.40–13.70. Đẩy chậm 100→104%. ≈14.3–15.4 (lúc "khách bỏ đi") hai khách quay lưng đi sang trái, ra khỏi khung (8 fps), khách thứ ba ≈15.0–15.5. ≈15.5–17.5 (lúc "Bà vẫn ngồi") bóng suy nghĩ có Cam in ≈16.1, Cam chạy tại chỗ 8 fps trong bóng. ≈17.5–18.9 (lúc "Gạo không bán, quầy không dọn") camera nghiêng nhẹ xuống bao gạo + thúng, giữ ≥1.0s; bóng suy nghĩ tắt dần ≈18.6. | Plaque `head_half` thay ≈13.80. Phụ đề `sub_b4a` 13.70–15.50, `sub_b4b` 15.50–17.55, `sub_b4c` 17.55–19.20 | Plaque y 260–420; bóng suy nghĩ x 740–890, y 600–740 (Cam ≥160px); bao gạo x 640–740 | Woodblock tách mỗi khách đi; nhạc thấp hơn, thưa; bước chân đi xa; gió. |
| **B5** | 19.28–24.56 | **Tờ E (đêm, hai ô).** Ô dưới: bến đò, Cam ngồi kẹt, đò nghiêng gãy chèo. Ô trên: chợ, bà Hai và đèn dầu. Đường chấm nối hai ô bị đứt ("không ai báo về"). | Wash chàm đêm trong gap 18.98–19.28 (mặt trời → trăng khuyết). Ô dưới in trước ≈19.35 (lúc "Trời tối: Cam kẹt ở bến đò"), nước 12 fps từ 19.4; ≈20.4–21.4 (lúc "đò hỏng") đò nghiêng thêm 4° (8 fps), mái chèo gãy rơi nổi. Ô trên in ≈21.5 (lúc "Không ai báo về"); đường chấm vẽ từ bến lên ≈21.8, **đứt** ở giữa ≈22.4 (✗ nhỏ chàm hoặc khoảng hở, 8 fps). ≈22.7–24.4 (lúc "Bà Hai không biết nên chờ tiếp hay thôi") bà Hai nghiêng đầu ±3°, ngón tay tính nhẩm gõ, bóng suy nghĩ "…" in. Giữ ≥0.8s. | Plaque `head_dark` rơi ≈19.40. Phụ đề `sub_b5a` 19.28–21.42, `sub_b5b` 21.42–24.78 | Plaque y 260–420; ô trên y 450–830; ô dưới y 860–1300 (Cam x 200–420, ≥300px, quầng trắng); phụ đề y 1340–1460 | Đêm: dế, ếch thưa; nước vỗ nhẹ (12 fps); ván cọt kẹt; chèo gãy "rắc" gỗ; đàn tranh nốt thấp; sáo hẫng. |
| **B6** | 24.86–33.74 | **Tờ F.** (6A) Mặt trời lên đỉnh, vạch đỏ giờ hẹn khắc ở đỉnh cung; bà Hai gạch tờ đơn, bán gạo cho khách khác. (6B) Vạch dời sớm sang trái. (6C) Mặt trời chạm vạch, bà gạch đơn, quay lưng; Cam chạy về thở dốc chìa thư, bà vẫn quay lưng. | Wash sáng + trượt 0.25s ở gap 24.56–24.86. Khoá khung, đẩy chậm 100→103%. Chi tiết 3 phần dưới. Cuối nhịp giữ tableau 33.14–33.74 (Cam chìa thư, bà quay lưng) để làm hình xuyên qua khi lật. | Plaque `head_rule` thay ≈24.95 (6A); `head_early` thay ≈29.15 (6B/6C). Phụ đề `sub_b6a` 24.86–27.75, `sub_b6b` 27.75–29.10, `sub_b6c` 29.10–31.20, `sub_b6d` 31.20–34.04 | Plaque y 260–420; cung y 450–600; Cam x 770–880 ở 6C | Đàn tranh ấm; bút quét giấy "xoạt" khi gạch; khắc vạch: gỗ "cạch"; Cam thở dốc (hơi ngắn); không có mõ ở B6. |

**Chi tiết B6 (mốc ≈, chuẩn hoá bằng forced alignment):**
- **6A, 24.86–29.10** "Từ đó bà đặt lệ: quá giờ Ngọ chưa có tin thì thôi, bán thứ khác, mai tính." — ≈25.4 vạch đỏ khắc ở đỉnh cung (lúc "đặt lệ"), ≈26.2–27.4 mặt trời trôi tới đỉnh rồi qua vạch (lúc "quá giờ Ngọ chưa có tin"); ≈27.0–27.8 nét gạch đỏ quét chéo qua tờ đơn trên quầy (lúc "thì thôi"); ≈27.9–28.8 một khách bước tới, bà Hai đưa thúng gạo (lúc "bán thứ khác"); ≈28.6–29.0 ngón tay bà tính nhẩm gõ, tờ đơn gấp lại (lúc "mai tính"). Giữ vạch đỏ + mặt trời trên đỉnh ≥1.2s.
- **6B, 29.10–31.20** "Nhưng có hôm bà đặt giờ sớm quá." — cắt nhanh sang "hôm khác": mặt trời quay lại thấp trên cung (≈30%); vạch đỏ **trượt từ đỉnh sang trái** (29.3–29.9, 8 fps) đến ≈30% rồi dừng (lúc "đặt giờ sớm quá"). Khoảng trống giữa vạch và đỉnh tô nhạt bằng nét chấm (hình, chỉ để người xem thấy "sớm"). Hàng khách quay lại 2 người.
- **6C, 31.20–33.74** "Bà vừa dẹp đơn, Cam về tới nơi — bỏ cuộc oan." — ≈31.3–31.6 mặt trời chạm vạch; ≈31.5–32.1 bà Hai gạch tờ đơn mới (nét đỏ) rồi **quay lưng** sang khách (lật `dir`); ≈32.3–33.1 Cam chạy vào từ phải (`run`), dừng ở x 770–880 trên nền giấy trắng, `hold` chìa thư về phía bà, hai nét hơi thở + giọt mồ hôi nhỏ (8 fps); ≈33.1–33.74 giữ tableau: thư chìa ra, bà Hai quay lưng. Không thêm chữ.

### Mặt sau (Engineering)

B7–B11 là **một tờ mặt sau**, sơ đồ đổi dần theo khái niệm. Giấy dó trơn, ấm, sợi dài, không điệp; hình mặt trước (Tờ F, tableau cuối B6) mờ xuyên qua (~8% multiply, phản chiếu); nét đen + chàm, **một điểm nhấn đỏ duy nhất tại mỗi thời điểm**. Dịch vào safe zone, không dùng nguyên `engineering-frame.jpg`.

```
y 260-420   [ plaque: TIMEOUT — giờ hẹn ]  (chỉ B7; B8-B11 để trống, sơ đồ lên tới y 450)
y 450-1070  Bên gọi (x 100-260)      request (x 300-620)      Bên kia (x 640-880)
y 1100-1320 Plaque nhãn: MỘT plaque mỗi lần (no timeout / quá dài, quá ngắn / ví dụ 0,1% / Khác với làng)
y 1340-1460 Phụ đề
```

```mermaid
flowchart LR
  subgraph B7[Timeout = giờ hẹn]
    C1["Bên gọi (bà Hai thu nhỏ, nét chàm)"] ==>|"request + ĐỒNG HỒ (quạt ĐỎ)"| S1["Bên kia (lò rèn thu nhỏ)"]
  end
  subgraph B8[Không có timeout]
    C2["Bên gọi"] -.->|"mũi tên treo lơ lửng x1 -> x5"| S2["Bên kia"]
    S2 --- R2["Thanh tài nguyên (ĐỎ khi cạn)"]
  end
  subgraph B9[Chọn giá trị]
    T9["Thanh trượt: ngắn <--(núm ĐỎ)--> dài; quạt đồng hồ co/phình"]
    T9 -->|"ngắn: request bị cắt, báo lỗi oan"| X9["✗ + vòng gửi lại + mũi tên dồn"]
  end
  subgraph B10[Cách chọn - ví dụ]
    H10["Biểu đồ phân bố, đuôi phải dài"] --- V10["Vạch ĐỎ ở đuôi (0,1% bị cắt)"]
  end
  subgraph B11[Khác với làng]
    V11["Làng: đơn gạch = huỷ hẳn"] --> M11["Máy: hết giờ = thôi chờ; request đi tiếp; lò: đang làm / đã làm xong"]
  end
```

Không quá 6 khối mỗi khung. Không có số trên sơ đồ ngoài `0,1%`/`99,9%` ở B10 (chữ-biến). Bà Hai/lò rèn thu nhỏ vẽ **nét mực chàm (không tô màu)** để điểm đỏ duy nhất là quạt/núm/thanh/vạch/lửa.

| Beat | Thời gian | Visual | Chuyển động / camera | Text overlay (biến) | Vị trí | Âm thanh |
|---|---|---|---|---|---|---|
| **B7** | 34.04–38.92 | Tờ F **lật** sang mặt sau (mờ xuyên qua). Bên trái **bà Hai thu nhỏ** (nét chàm, tag `caller_tag` "bên gọi"), bên phải **lò rèn thu nhỏ** (nét chàm). Mặt trời giờ Ngọ (vòng + vạch đỏ trên cung) **thu nhỏ thành mặt đồng hồ** (mặt tròn, kim, không số) đặt trên mũi tên **request**; quạt đỏ trên mặt đồng hồ = timeout. | **Mõ ở 33.84** (trong gap). Lật 2D: mặt trước co `scaleX` về 0 trong 33.62–33.86, mặt sau mở 33.86–34.30. Khung khoá. Plaque `timeout_title` rơi ≈34.30, ấn đóng ≈34.65. ≈34.5–35.4 (lúc "Trong hệ thống") bà Hai và lò rèn thu nhỏ in. ≈35.4–36.2 (lúc "giờ Ngọ ấy là") mặt trời từ cung bay xuống, thu nhỏ thành đồng hồ trên đường mũi tên (8 fps). ≈36.2–37.0 (lúc "timeout") quạt đỏ in trên đồng hồ. ≈37.0–38.0 (lúc "thời gian tối đa bên gọi chịu chờ") mũi tên request vẽ từ bà Hai tới lò; tag `caller_tag` in ≈37.3. ≈38.3 tag `request_tag` in trên mũi tên (lúc "một request"). Giữ ≥1.0s tới 38.92. | `timeout_title`; `caller_tag`, `request_tag`. Phụ đề `sub_b7a` 34.04–36.30, `sub_b7b` 36.30–39.14 | Plaque y 260–420; bà Hai x 100–260, y 640–900; đồng hồ x 400–520, y 560–680 trên mũi tên y≈770; lò x 640–860, y 640–900; tag y≈920 | Mõ (gỗ khô, 1 tiếng); giấy lật; ấn đóng; đàn tranh ngừng 0.3s rồi vào nốt nghiêm hơn ("giải thích thẳng"); woodblock tách mỗi mảng in; kim đồng hồ: tick gỗ. |
| **B8** | 39.22–45.94 | Cùng sơ đồ. Đồng hồ **biến mất khỏi mũi tên** (request không còn giờ hẹn). Mũi tên **treo lơ lửng** giữa chừng tới lò; **thanh tài nguyên** (cột đứng) bên lò, hai bàn tay kẹp (nét chàm) giữ chặt; thêm 4 mũi tên treo cùng lúc; thanh **cạn dần** (đỏ). | ≈39.4 plaque nhãn in, đồng hồ mờ rồi tắt ≈39.5. ≈40.3–41.5 (lúc "request có thể treo mãi") mũi tên request đến nhưng đầu mũi tên **lắc** 8 fps, không chạm lò. ≈41.6–42.7 (lúc "giữ chặt tài nguyên") thanh tài nguyên in + hai kẹp bóp (8 fps). ≈42.9–43.9 (lúc "Nhiều request treo cùng lúc") thêm mũi tên treo ≈42.9, 43.2, 43.5, 43.8. ≈44.2–45.0 (lúc "máy có thể cạn tài nguyên") thanh cạn 3 nấc ≈44.3, 44.6, 44.9 (đỏ). Giữ ≥1.0s tới 45.94. | Plaque nhãn: `no_timeout_term` (monospace) + `held_gloss`; mũi tên giữa hai dòng vẽ bằng hình. Phụ đề `sub_b8a` 39.22–42.80, `sub_b8b` 42.80–46.16 | Plaque nhãn y 1110–1260 (`no_timeout_term` ≈ 480px); bà Hai x 100–260; mũi tên x 300–620; thanh tài nguyên x 760–840, y 560–900; lò x 640–740 | Woodblock tick đều; nhạc hơi căng; kẹp bóp: tre "cạch"; thanh cạn: bước giọng giảm. |
| **B9** | 46.24–52.96 | Wash đổi sơ đồ (gap 45.94–46.24): bỏ thanh tài nguyên và các mũi tên treo. **Thanh trượt ngang** (x 140–860, y≈860) hai đầu: trái `too_short_label`, phải `too_long_label` (tag 44px dưới thanh), **núm trượt đỏ**; phía trên là mũi tên request + đồng hồ với **quạt đỏ** co/phình theo núm. | ≈46.35 thanh trượt in, núm giữa. ≈47.0 núm lắc nhẹ ±8px (lúc "khó"). ≈47.95–49.0 (lúc "Dài quá") núm kéo phải (8 fps), quạt phình gần kín mặt, mũi tên request kéo dài, nhạt dần (≈49.0 lúc "mất tác dụng"). ≈49.9–50.5 (lúc "Ngắn quá") núm giật trái, quạt co nhỏ. ≈50.7 (lúc "báo lỗi oan") request bị ✗ chặn giữa đường. ≈51.4–52.0 (lúc "rồi bị gửi lại") cung vòng chàm về bà Hai rồi hai mũi tên mới nối nhau. ≈52.0–52.9 (lúc "càng thêm tải") ba mũi tên dồn trước lò. Giữ ≥1.0s tới 52.96. | `too_short_label`, `too_long_label` (tag); plaque nhãn hai dòng `too_long_gloss` in ≈48.0, `too_short_gloss` in ≈50.0. Phụ đề `sub_b9a` 46.24–49.90, `sub_b9b` 49.90–53.18 | Thanh trượt y 840–880; đồng hồ x 400–520, y 540–680; tag y 900–960; plaque nhãn y 1110–1260 (2 dòng, x 100–900) | Woodblock tách khi thanh in; núm trượt: tre "cạch"; ✗ woodblock đục; mũi tên dồn: giấy đặt nhanh dần; đàn tranh nốt chọn. |
| **B10** | 53.26–60.62 | Wash đổi sơ đồ (gap 52.96–53.26). **Biểu đồ phân bố thời gian phản hồi** (cột phẳng, đuôi phải dài; hình minh hoạ) với trục `axis_label`; **vạch đỏ** dọc ở đuôi phải, phần đuôi bên phải vạch tô đỏ nhạt (rất mỏng) = số ít request bị cắt oan. Dưới biểu đồ: chú thích `p999_gloss`, plaque ví dụ, và nguồn. | ≈53.4 trục + khung biểu đồ in. ≈54.4–56.2 (lúc "đo thời gian phản hồi thường ngày") các cột mọc từ trái sang phải (8 fps), `axis_label` in ≈54.5. ≈56.9 vạch đỏ in ở đuôi phải (lúc "rồi chọn mức"). ≈57.6 phần đuôi bên phải vạch tô đỏ nhạt (lúc "chỉ rất ít request bị cắt oan"). ≈57.9 `ex_line1` in, ≈58.3 `ex_line2` in, ≈58.6 `p999_gloss` in, ≈58.9 `source_note` in (lúc "ví dụ 0,1%" đang được đọc ≈59.5). Giữ cả khối ≥2.0s tới 60.62. | `axis_label`, `ex_line1` + `ex_line2` (mono ở dòng 2), `p999_gloss`, `source_note` ("Nguồn: AWS Builders' Library", `[S1]`). Phụ đề `sub_b10a` 53.26–56.40, `sub_b10b` 56.40–61.14 | Biểu đồ + trục y 450–850; `p999_gloss` y 880–1010; plaque ví dụ y 1030–1170; `source_note` y 1200–1260; vạch đỏ x≈760 | Woodblock tách mỗi nhóm cột; vạch đỏ in: gỗ "cạch"; nhạc ổn định; không thêm tick. |
| **B11** | 60.92–69.64 | Wash đổi sơ đồ (gap 60.62–60.92). Ba chặng: (1) **Làng**: tờ đơn bị gạch đỏ, mũi tên request biến mất, lò rèn không lửa = huỷ hẳn. (2) **Máy**: đồng hồ bên gọi hết giờ (kim chạm quạt, ngừng); bên gọi **quay mặt đi** nhưng mũi tên request **vẫn chạy tiếp** tới lò. (3) **Lò rèn**: lửa nhấp (đang làm) rồi bên cạnh một lò thứ hai có thành phẩm + ✓ (đã làm xong), cả hai cùng hiện. | ≈60.95 plaque `differs_label` in, giữ hết nhịp. ≈61.2–64.0 (lúc "bà Hai dẹp đơn là xong chuyện") tờ đơn gạch đỏ in ≈62.2; mũi tên request mờ rồi mất; lò rèn tắt lửa. ≈64.25–65.4 (lúc "Máy hết giờ chỉ là thôi chờ") đồng hồ hết giờ: kim ngừng ở mép quạt ≈64.7; bên gọi quay lưng ≈65.2. ≈65.5–67.0 (lúc "request không tự bị huỷ") mũi tên request **tiếp tục đi** tới lò (8 fps), không bị cắt. ≈67.3–68.6 (lúc "vẫn đang làm") lửa lò nhấp. ≈68.7–69.5 (lúc "hoặc đã làm xong") lò thứ hai + ✓ in cạnh lò thứ nhất. Giữ ≥0.4s tới 69.64 (lật về ngay sau). | `differs_label` (2 dòng). Phụ đề `sub_b11a` 60.92–64.15, `sub_b11b` 64.15–67.25, `sub_b11c` 67.25–69.94 | Plaque y 1100–1290 (2 dòng, x 100–900); bà Hai x 100–260, y 640–900; đồng hồ x 300–420, y 540–660; lò x 560–720 và 740–880, y 640–900; tờ đơn x 140–300, y 960–1060 | Woodblock tách mỗi mảng in; kim đồng hồ ngừng: tick cuối rồi im 0.3s; lửa lò: bập bùng nhỏ; ✓ gỗ trong; đàn tranh nốt dừng nhạt. |

### Quay lại mặt trước, teaser và đuôi

| Beat | Thời gian | Visual | Chuyển động / camera | Text overlay (biến) | Vị trí | Âm thanh |
|---|---|---|---|---|---|---|
| **B12** | 69.94–72.50 | **Tờ L.** Quay về mặt trước: bà Hai bán gạo, mặt trời trên đỉnh cung đúng vạch đỏ, tờ đơn đã gạch để cạnh quầy, con ấn đỏ đóng ở góc tranh. | Lật ngược 2D: co `scaleX` mặt sau 69.64–69.88, mở mặt trước 69.88–70.30. Khoá khung. Cartouche đỏ son in ≈70.05 (lúc "Không có giờ hẹn"). Ấn đóng ≈71.95 (scale 1.35→1) ở góc trái-trên. Bà Hai đưa thúng cho khách, khách nhận (8 fps). | `closing_line` cartouche đỏ son 44px (2 dòng), làm **phụ đề thay thế** cho nhịp này, hiện 69.94–72.70 | Cartouche y 1210–1400, x 100–900; ấn x≈180, y≈330 | Đàn tranh giai điệu đầy; ấn đóng thump + giấy dính; sáo kéo dài. |
| **B13 teaser** | 72.80–75.84 | **Tờ M (chiều tà).** Bà Hai nhìn sang phải (tay che nắng) về phía lò rèn xóm Bến xa xa có lửa đỏ; tờ đơn đã gạch đỏ to nằm trên mặt quầy; mặt trời đã qua vạch đỏ. Không có Cam. | Trượt phải→trái 0.25s ở gap 72.50–72.80. Đẩy chậm 100→103%. ≈72.9 plaque `next_ep`. ≈73.0–73.7 (lúc "Nhưng rồi…") mặt trời trôi qua vạch đỏ (8 fps) sang phải. ≈73.7–74.4 (lúc "quá giờ rồi") ngón tay tính nhẩm của bà gõ trên tờ đơn; ≈74.4–75.6 (lúc "thư đã tới lò rèn hay chưa?") camera đẩy nhẹ về phía lò xa; lửa lò nhấp 8 fps. | Plaque `next_ep` ("Tập sau: Thư lạc hay chỉ đến chậm?"). Phụ đề `sub_b13` 72.80–76.14 (2 dòng) | Plaque y 260–420; tờ đơn x 380–600, y 950–1000; lò x 700–880, y 800–960 | Nhạc hẫng: sáo kết ở nốt chưa giải; lửa lò bập bùng xa; thud nhỏ khi mặt trời qua vạch. |
| **Khoảng lặng / wash** | 75.52–76.12 | Tranh B13 **rút về giấy trắng**. | 75.58–76.08 wash (8 fps): mảng màu rút dần, còn nét đen mờ rồi giấy trắng. Phụ đề `sub_b13` tắt 75.82–75.98. Nhạc nhỏ dần, nốt sáo tắt. | — | — | Im lặng gần như hoàn toàn 75.9–76.12. |
| **B14 outro + B15 đuôi** | 76.12–78.44 (VO outro) → **80.67** (hết đuôi) | Giấy trắng, **con ấn đỏ** giữa khung kèm **plaque miễn trừ** (2 dòng: làng hư cấu, giọng TTS) hiện **cùng lúc câu outro được đọc**; phụ đề cháy hiện nguyên văn câu outro ở vị trí phụ đề chuẩn. | 76.12–76.32 ấn đóng giữa khung (scale 1.35→1); 76.12–76.47 plaque reveal (bắt đầu ngay ở start của outro); giữ tĩnh tới 80.67 (plaque **4.5s**, ≥3s). Nhạc: một nốt đàn tranh ngân ≈76.50 (thấp hơn VO ~10 dB), tắt dần 78.9–79.9, **im lặng 79.9–80.67**. Phụ đề `sub_outro` in 76.12 (reveal 0.2s), giữ tới 79.04 rồi fade. VO xong 78.44; sau đó còn 2.23s (≥0.8s yêu cầu) để người xem đọc nốt plaque. | `disclaimer_fiction` + `disclaimer_tts` (hai dòng trong một plaque nhỏ, 44px); `sub_outro` (= `outro_line`) | Ấn y≈760 (cao ≈110px); plaque y 950–1130, x 100–900; phụ đề y 1340–1460 (**không chạm plaque**: cách 210px) | Một nốt đàn tranh ngân, VO outro, sau đó im lặng hoàn toàn (cả đuôi hồi âm). |

## Phụ đề: nguyên văn từng mẩu

Nguyên văn lấy từ `text` trong `vo.json`, chỉ cắt ở dấu câu hoặc ranh giới câu. Mốc ≈ ước theo âm tiết; chuẩn hoá bằng căn chỉnh từ trước khi dựng. Ghép các mẩu trong một nhịp phải ra đúng `text` của nhịp đó. Mọi mẩu tối đa 2 dòng ở 44px (≈33 ký tự/dòng); ngắt dòng tự nhiên theo độ rộng cartouche.

| Id | ≈ Bắt đầu–kết thúc (s) | Nội dung |
|---|---|---|
| `sub_b1` | 0.00–2.78 | Bà Hai chờ một lá thư. Khách của bà chờ bà. |
| `sub_b2a` | 2.86–5.00 | Làng Đình Sinh, năm ấy có một nghìn người. |
| `sub_b2b` | 5.00–8.60 | Khách hỏi mua dao, bà Hai gửi thư sang lò rèn bên xóm Bến hỏi giá. |
| `sub_b2c` | 8.60–11.08 | Phải có trả lời, bà mới báo được cho khách. |
| `sub_b3` | 11.16–13.62 | Chờ một khắc: bình thường. Cam đi rồi về. |
| `sub_b4a` | 13.70–15.50 | Chờ nửa buổi: khách bỏ đi. |
| `sub_b4b` | 15.50–17.55 | Bà vẫn ngồi, vì biết đâu Cam sắp về. |
| `sub_b4c` | 17.55–19.20 | Gạo không bán, quầy không dọn. |
| `sub_b5a` | 19.28–21.42 | Trời tối: Cam kẹt ở bến đò, đò hỏng. |
| `sub_b5b` | 21.42–24.78 | Không ai báo về. Bà Hai không biết nên chờ tiếp hay thôi. |
| `sub_b6a` | 24.86–27.75 | Từ đó bà đặt lệ: quá giờ Ngọ chưa có tin thì thôi, |
| `sub_b6b` | 27.75–29.10 | bán thứ khác, mai tính. |
| `sub_b6c` | 29.10–31.20 | Nhưng có hôm bà đặt giờ sớm quá. |
| `sub_b6d` | 31.20–34.04 | Bà vừa dẹp đơn, Cam về tới nơi — bỏ cuộc oan. |
| `sub_b7a` | 34.04–36.30 | Trong hệ thống, giờ Ngọ ấy là timeout: |
| `sub_b7b` | 36.30–39.14 | thời gian tối đa bên gọi chịu chờ một request. |
| `sub_b8a` | 39.22–42.80 | Không có timeout, request có thể treo mãi, giữ chặt tài nguyên. |
| `sub_b8b` | 42.80–46.16 | Nhiều request treo cùng lúc, máy có thể cạn tài nguyên. |
| `sub_b9a` | 46.24–49.90 | Chọn giá trị là chuyện khó. Dài quá thì timeout mất tác dụng. |
| `sub_b9b` | 49.90–53.18 | Ngắn quá thì báo lỗi oan, rồi bị gửi lại, càng thêm tải. |
| `sub_b10a` | 53.26–56.40 | Một cách hay dùng: đo thời gian phản hồi thường ngày, |
| `sub_b10b` | 56.40–61.14 | rồi chọn mức mà chỉ rất ít request bị cắt oan — ví dụ 0,1%. |
| `sub_b11a` | 60.92–64.15 | Khác với làng ở chỗ: bà Hai dẹp đơn là xong chuyện. |
| `sub_b11b` | 64.15–67.25 | Máy hết giờ chỉ là thôi chờ — request không tự bị huỷ. |
| `sub_b11c` | 67.25–69.94 | Bên kia có thể vẫn đang làm, hoặc đã làm xong. |
| B12 | 69.94–72.70 | thay bằng cartouche đỏ son `closing_line` (cùng nguyên văn: "Không có giờ hẹn, chờ đợi có thể không có hồi kết.") |
| `sub_b13` | 72.80–76.14 | Nhưng rồi… quá giờ rồi — thư đã tới lò rèn hay chưa? |
| `sub_outro` (= `outro_line`) | 76.12–79.04 | Follow kênh và ấn thích để không bỏ lỡ video mới! |

Ghi chú mốc: các mẩu tắt ≥0.08s trước khi mẩu sau in; cột "kết thúc" trong bảng là mốc giữ lý tưởng, motion-producer thu về `start` mẩu sau − 0.08s khi có chồng.

## Bảng biến chữ (tái dùng cho bản EN, tạm dừng)

Thuật ngữ giữ nguyên chính tả gốc trong mọi ngôn ngữ. Đặt vào `captions/` hoặc file i18n của tập. Chuỗi có " — " tách thành tiêu đề + dòng phụ. Mũi tên, ✓ ✗, "…", đồng hồ, quạt đỏ, nét gạch vẽ bằng hình.

| Khoá | Giá trị VI | Ghi chú |
|---|---|---|
| `hook_text` | Bà Hai chờ thư — khách chờ bà | Alfa Slab hoa + serif; `ASSUMPTION` |
| `village_name` | Làng Đình Sinh | cartouche B2 dòng 1 |
| `village_stats` | 1.000 người | dấu chấm ngăn nghìn (EN: 1,000); `ASSUMPTION` |
| `route_a` / `route_b` / `route_c` | Bà Hai / Cam / lò rèn xóm Bến | ba chip, hai mũi tên giữa vẽ bằng hình; script ghi `Bà Hai → Cam → lò rèn xóm Bến` |
| `head_quick` | Một khắc — bình thường | |
| `head_half` | Nửa buổi — khách bỏ đi | |
| `head_dark` | Trời tối — không tin tức | |
| `head_rule` | Lệ — quá giờ Ngọ thì thôi | script dùng ":" ("Lệ: quá giờ Ngọ thì thôi"); đổi thành " — " để khớp quy ước plaque, cùng chữ |
| `head_early` | Đặt sớm quá — bỏ cuộc oan | script dùng "→" ("đặt sớm quá → bỏ cuộc oan"); đổi thành " — " để khớp quy ước plaque, cùng chữ |
| `timeout_title` | TIMEOUT — giờ hẹn | giữ nguyên EN phần đầu; script dùng "·" |
| `caller_tag` | bên gọi | tag nhỏ trên sơ đồ B7 |
| `request_tag` | request | monospace |
| `no_timeout_term` / `held_gloss` | `no timeout` / tài nguyên bị giữ | term monospace 44px; mũi tên giữa hai dòng vẽ bằng hình |
| `too_short_label` / `too_long_label` | quá ngắn / quá dài | tag hai đầu thanh trượt B9 |
| `too_long_gloss` / `too_short_gloss` | quá dài = ít tác dụng / quá ngắn = báo lỗi oan | plaque nhãn B9, hai dòng (S1 "reduces its usefulness") |
| `axis_label` | thời gian phản hồi | trục biểu đồ B10, mũi tên vẽ bằng hình |
| `ex_line1` / `ex_line2` | ví dụ: chấp nhận 0,1% cắt oan / → timeout ≈ `p99.9` | `0,1%` và `p99.9` là **ví dụ** `[S1]`; mũi tên vẽ bằng hình; `p99.9` monospace |
| `p999_gloss` | `p99.9` = mốc mà 99,9% request xong trước đó | chú thích cho người ngoài ngành (fact-check #5) |
| `source_note` | Nguồn: AWS Builders' Library | hiện cùng ví dụ B10, `[S1]` |
| `differs_label` | Khác với làng: hết giờ ≠ huỷ việc — chỉ là thôi chờ | 2 dòng; kiểm tra glyph `≠` |
| `closing_line` | Không có giờ hẹn, chờ đợi có thể không có hồi kết. | cartouche đỏ son; nhãn `OPINION` trong script (câu kết series, đúng về kỹ thuật) |
| `next_ep` | Tập sau: Thư lạc hay chỉ đến chậm? | "Tập sau:" là phần đầu |
| `outro_line` = `sub_outro` | Follow kênh và ấn thích để không bỏ lỡ video mới! | phụ đề cháy nguyên văn; lấy từ `series/dinh-sinh/outro.vi.txt`, **không sửa** |
| `disclaimer_fiction` | Làng Đình Sinh là làng hư cấu. | theo `publish-notes.md` |
| `disclaimer_tts` | Giọng đọc được tạo bằng TTS. | |
| `sub_*` | xem bảng phụ đề | đồng bộ với `vo.json` (`text`) |

## Nhân vật và prop dùng

**Nhân vật (`cast.js`):** `baHai` (B1–B6, B7 thu nhỏ nét chàm, B12–B13; dáng thường, `shade:true` ở B1/B13), `cam` (B2, B3, B4 bóng suy nghĩ, B5, B6; dáng `run`/`hold`/`sit`), `danNonLa` (khách, B1–B6, B12), `beHaiBui` (khách nhỏ, B1–B4). Không dùng: `danQuaiThao` (yếm đỏ trùng bà Hai), `bacThiet` (script không có thoại/hành động của bác), `chuTao`, `quyt`, `dua`, `mit`, `na`, `cuBa`, `ongLanh`, `ongCong`, `anhTuan`, `thayPhuc`, `nguoiLa`. Không gắn tên chữ lên hình. Đã đối chiếu `series/dinh-sinh/cast.md`.

## Asset cần dựng (ngoài cast đã có)

| Asset | Dùng ở | Ghi chú |
|---|---|---|
| Quầy chợ + mái chợ, bến đò (cầu ván, cọc, nước), lò rèn cỡ nhỏ | B1–B6, B12–B13, B5 (bến), B13 (lò xa) | **Đã có** trong ds03 `props.js`; cần chỉnh bố cục theo "Các tờ" (quầy x 330–760, mái không tô vàng) |
| Cung đường mặt trời + vạch đỏ giờ hẹn (khắc, dời được) | B1–B6, B12–B13 | **Mới** |
| Đồng hồ nước nhỏ (bình trên/dưới, giọt 12 fps, vạch khắc không số) | B3, B4 | **Mới** |
| Bóng suy nghĩ (khung tròn nét đôi): lá thư, con dao, Cam chạy, "…" | B1, B2, B4, B5 | **Mới** |
| Tờ đơn (vài nét ngang) + nét gạch đỏ quét theo bước | B6, B12, B13 | **Mới** |
| Bao gạo buộc dây đỏ + thúng gạo (nan chàm) | B1–B6, B13 | Dùng lại thúng của `baHai`; bao gạo **mới** nếu chưa có |
| Đèn dầu (lửa vàng nhỏ nhấp 8 fps) + trăng khuyết | B5 | **Mới**; đèn dầu dùng ở ds04 teaser (bản cũ) nếu còn |
| Ô dưới "Cảnh bến đò": đò nghiêng thân đỏ + mái chèo gãy + ván bật + đèn lồng đỏ + quầng trắng sau Cam | B5 | **Mới (vẽ riêng)**, dựa khung ds03 B5 |
| Đường chấm bị đứt (✗ nhỏ) giữa hai ô | B5 | **Mới** |
| Hơi thở + giọt mồ hôi của Cam | B6 | **Mới**, vẽ thêm bằng prop; không đổi `cast.js` |
| Sơ đồ mặt sau: bà Hai thu nhỏ nét chàm, lò rèn thu nhỏ (nét chàm; lửa đỏ), đồng hồ mặt trơn + **hình quạt đỏ**, thanh tài nguyên + hai kẹp, mũi tên (thẳng/treo/dồn/vòng), thanh trượt + núm đỏ, ✗ ✓, biểu đồ phân bố + vạch đỏ + trục, lò thành phẩm | B7–B11 | Vẽ mới trên lưới safe zone; ✗ và mũi tên tái dùng từ ds03/ds04; biểu đồ theo skill `dataviz` (minh hoạ, không số) |
| Hiệu ứng lật 2D, cartouche phụ đề, cartouche đỏ son, plaque, plaque miễn trừ, ấn | toàn tập | Tái dùng; font OFL (Alfa Slab One, Noto Serif, Noto Sans Mono); thử dấu `ặ ữ ỗ ợ ỷ ẫ` và glyph `→` `≈` `≠` `…` `—` |
| Nhạc ~81s + SFX (mõ x1, woodblock, ấn đóng, giấy, giọt nước, bút xoạt, tre "cạch", dế/ếch, lửa lò, bước chân đất) | toàn tập | Tổng hợp/mẫu CC0 như ds03/ds04; ghi vào `assets/LICENSES.md` |

## Ghi chú cho motion-producer

- Mọi `start` lấy từ `vo.json`; frame = round(giây × 24). Đặt VO ở frame 0, không đổi tốc độ. Tổng **1936 frame**. Nhịp outro (`kind: "outro"`) bắt đầu ở frame **1827**, kết thúc VO ở frame 1883; đuôi hình kết thúc ở frame 1936.
- **Đuôi bắt buộc:** ấn đỏ + `disclaimer_fiction` + `disclaimer_tts` **hiện đúng lúc** outro bắt đầu (76.12), plaque giữ ≥3s (thực tế 4.5s), kết thúc hình ≥0.8s sau khi outro đọc xong (thực tế 2.23s). Phụ đề outro nằm ở vị trí phụ đề chuẩn (y 1340–1460), plaque ở y 950–1130: **không chồng nhau, không dưới y=1470**. Kiểm trên khung UI TikTok/Reels/Shorts.
- Wash B13 → giấy trắng nằm trong khoảng lặng 75.52–76.12; không bắt đầu trước khi VO nhịp 13 kết thúc (75.52).
- Dùng đúng bản trong `cast.js`, không vẽ lại. **Cam luôn là điểm nhấn đỏ rõ nhất trong cảnh có Cam** (≥300px, nền trống, quầng trắng ở B5); **không có mảng vàng lớn** (vàng ≤ ~12% khung, chỉ dải đất, mặt trời, lửa/đèn); bà Hai yếm đỏ không đứng cạnh mảng đỏ son lớn.
- Mô-típ "giờ hẹn": vạch đỏ trên cung mặt trời (B1–B6, B12–B13) → quạt đỏ trên đồng hồ (B7, B9, B11) → vạch đỏ ở biểu đồ (B10). Giữ cùng màu, cùng độ dày nét.
- B5: ô dưới (bến đò) phải đọc như **tranh vẽ hoàn chỉnh**, không phải ô trống; dùng sơ đồ trong "Cảnh bến đò". Nước 12 fps, lửa/đèn 8 fps.
- B7: mặt trời → đồng hồ phải **đi liền một chuyển động** (bay xuống rồi thu nhỏ), không đổi hình đột ngột; quạt đỏ in lúc VO đọc "timeout".
- B8: chỉ vẽ "request có thể treo" (đầu mũi tên lắc, không chạm), không vẽ nguyên nhân cụ thể bên kia và không thêm thuật ngữ ngoài script.
- B9: chỉ vẽ đúng ba ý script nói (dài quá → ít tác dụng; ngắn quá → báo lỗi oan, bị gửi lại, thêm tải). Không thêm từ "retry"/"backoff" lên hình.
- B10: số **0,1%** và **`p99.9`** chỉ là **ví dụ**; luôn kèm `source_note` (`[S1]`); biểu đồ là minh hoạ, không trục số, không giá trị thật.
- B11: không vẽ bên kia "đã bị huỷ"; lò thứ nhất (đang làm) và lò thứ hai (đã làm xong) cùng hiện là hai khả năng, không hơn nhau.
- Mõ **một lần** (33.84). Không dùng mõ cho tick.
- Kiểm thử trên điện thoại: xem preview trong khung UI TikTok/Reels/Shorts (phụ đề không bị che, phải/dưới trống).
- Không thêm lời đọc, thuật ngữ, con số hay nhãn kỹ thuật ngoài bảng biến. Phát hiện ý kỹ thuật cần đổi → ghi vào "Vấn đề cần xử lý" và báo quay lại fact-check.

## Điểm chưa chắc / cần user hoặc lead xem

1. **Mốc con (≈) là ước theo âm tiết.** Cần forced alignment trước khi dựng, đặc biệt: B2 (3 câu), B6 (4 mẩu, 8.88s), B8, B9, B10 (vị trí đọc "0,1%"), B11 (4 câu), B13 (3 đoạn).
2. **Mõ không nằm trong VO.** Script ghi "(tiếng mõ)" ở nhịp 7, VO không đọc. Mõ thêm vào như SFX ở 33.84 (gap 33.74–34.04), lật 2D ôm hai bên (co 33.62–33.86, mở 33.86–34.30).
3. **Phát âm.** `tts_text` = `text`, nhưng "timeout", "request" và "Follow" (outro) là từ tiếng Anh trong lời đọc tiếng Việt; QA phải nghe lại, đối chiếu `series/dinh-sinh/pronunciation.tsv`. Nếu cần làm lại nhịp TTS thì mốc các nhịp sau dịch và phải cập nhật lưới.
4. **Đồng hồ ở mặt sau (B7)** là mặt tròn hiện đại, ngoài thế giới làng; script chỉ định "biểu tượng đồng hồ". Đã nối bằng cung mặt trời + đồng hồ nước ở B3–B4. Nếu QA muốn thống nhất mô-típ, thay bằng bình đồng hồ nước.
5. **Gạch đơn của bà Hai (B6, B12)** không có dáng "viết" trong `cast.js`; dùng nét gạch quét lên tờ đơn trên quầy, bà Hai giữ dáng sẵn có. Nếu nhìn gượng, cần thêm dáng vào `cast.js` (và `cast.md`).
6. **Phụ đề giữ ngắn hơn quy tắc max(1.8s, nói + 0.6s):** `sub_b6b` (1.35s), `sub_b4c` (1.65s sau khi tắt trước mẩu sau), `closing_line` ở B12 (2.76s < nói + 0.6 = 3.16s). Mẩu sau thay ngay; QA xác nhận đọc kịp.
7. **Đổi dấu trong plaque:** `head_rule` (":" → " — "), `head_early` ("→" → " — "), `timeout_title` ("·" → " — ") để khớp quy ước plaque; chữ không đổi.
8. **B10 dày chữ** (gloss + plaque ví dụ + nguồn đều 44px); gloss giữ ≈2.3s, nguồn ≈2.0s. Nếu QA thấy đọc không kịp: bỏ `axis_label` hoặc dời vạch đỏ sớm 0.3s.
9. **Hàng khách lặp một sprite `danNonLa`** (cast chỉ có một người dân nón lá). Nếu nhìn đơn điệu, thêm biến thể (màu áo/hướng) hoặc dùng thêm `beHaiBui`.
10. **Cam ở bóng suy nghĩ B4** là hình thu nhỏ trong bóng; vẫn đảm bảo ≥160px nhưng nhỏ hơn các cảnh khác. Nếu QA thấy Cam chưa đủ rõ, đổi bóng thành khung lớn x 700–900, y 560–800.
11. **Chung với ds01–04:** cast chưa được user xem lại; 24 fps chưa xác nhận trên từng nền tảng; safe zone chưa xác minh; chưa có chuyên gia kiểm tra bảng màu/chất liệu (bible §8). Đuôi nay dài 4.56s (từ outro bắt đầu) thay vì 4.0s của ds04 vì có câu outro.

## Vấn đề cần xử lý (để quay lại script/fact-check hoặc người quyết)

Không sửa script/VO/fact-check. Chỉ ghi nhận:

1. **Không phát hiện mâu thuẫn thời gian** giữa `vo.json` và script: `start`/`duration` nối đúng (gap 0.3s; nhịp 13 → outro 0.6s), tổng 78.76s, 14 nhịp (13 + outro); chỉ cột thời điểm của script (~91s) lệch ~13s so với VO thật, đã bỏ.
2. **Không phát hiện vấn đề kỹ thuật mới** từ việc dựng hình: sơ đồ B7–B11 chỉ vẽ lại các câu đã verified (S1/S2) trong fact-check v3; "Trong hệ thống" đã dùng ở nhịp 7.
3. **Outro** là lời kêu gọi kênh, không phải phát biểu kỹ thuật; không có nhãn FACT/OPINION (bible §5).
4. Script ghi "Bà Hai chờ thư — khách chờ bà" làm on-screen nhịp 1 nhưng không nêu "Cam" bằng chữ ở nhịp 3–5; storyboard để Cam được nhận ra bằng hình (khăn đỏ, túi thư), không thêm chữ. Không cần sửa script.
5. Script nhịp 5 ("Cam kẹt ở bến đò, đò hỏng") là cảnh hư cấu `ASSUMPTION`; không dựng sự cố hay nguyên nhân kỹ thuật nào ngoài "đò hỏng".

## Metadata đăng bài (nháp)

> `publisher-prep` hoàn thiện thành `publish.md`. Không clickbait; chỉ hứa điều video có (timeout là giờ hẹn cho việc chờ; không có timeout thì request có thể treo mãi; dài quá/ngắn quá; cách chọn dựa trên đo thời gian phản hồi, ví dụ 0,1% và p99.9; hết giờ không có nghĩa việc bên kia bị huỷ). Chỉ bản VI (EN tạm dừng).

- **Tiêu đề:** Chờ đến bao giờ? — timeout là giờ hẹn cho việc chờ (Chuyện làng Đình Sinh #5)
- **Mô tả:**
  ```
  Bà Hai chờ một lá thư, khách của bà chờ bà. Trong hệ thống, giờ hẹn ấy là timeout: thời gian tối đa bên gọi chịu chờ một request. Không có timeout, request có thể treo mãi và giữ chặt tài nguyên. Chọn timeout là chuyện khó: dài quá thì mất tác dụng, ngắn quá thì báo lỗi oan rồi bị gửi lại. Một cách hay dùng là đo thời gian phản hồi thường ngày; ví dụ chấp nhận 0,1% cắt oan thì timeout xấp xỉ p99.9 (ví dụ trong AWS Builders' Library). Hết giờ chỉ là thôi chờ, request không tự bị huỷ.
  Chuyện làng Đình Sinh, tập 5/30.

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
  ```
- **Hashtag:** #ChuyệnLàngĐìnhSinh #Timeout #SystemDesign #LậpTrình #KỹSưPhầnMềm #HọcIT
- **Ghi chú nền tảng:** Facebook Reels bật khai báo AI; TikTok bật nhãn AI cho tới khi xác minh; YouTube Shorts không bắt buộc theo tiêu chí hiện tại, trả lời trung thực nếu Studio hỏi về giọng tổng hợp. Con người đăng, agent không tự đăng.
- **Nguồn (để mô tả/bình luận ghim nếu cần):** S1 AWS Builders' Library (Timeouts, retries and backoff with jitter); S2 Google SRE Book ch. 22 (chi tiết ở `research/sources.md`).

## Lịch sử sửa
- **v2 (2026-10-26)** — VO tạo lại (78.44s; B6 "bán thứ khác"; "timeout" đọc "tham ao"): lưới thời gian và đuôi cập nhật (1936 frame). Các mốc con trong bảng beat/phụ đề phía trên là mốc của take 1; mốc đang dùng nằm ở `video/story.js`.
- **v1 (2026-10-26)** — bản đầu theo `script.vi.md` (v2 + sửa v3), VO 78.76s (`vo.json`, có nhịp outro), đuôi kéo dài tới 81.00s, tổng 1944 frame.
