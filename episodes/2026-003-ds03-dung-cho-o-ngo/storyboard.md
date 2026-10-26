# Storyboard — 2026-003-ds03-dung-cho-o-ngo

- **Tập:** ds03 "Người đưa tin đứng chờ ở ngõ" · `script.vi.md` **v2** (nhịp 8 viết có điều kiện "Nếu chờ kiểu đứng im như Cam…"; fact-check `passed` sau re-check v2)
- **Công cụ chính:** `lemo-opuscar`, style `dong-ho` (`brand/styles/dong-ho/`), 1080×1920, **24 fps**. Lý do: giữ nhất quán với tập 1–2 và cả series (một style cho cả mùa, `docs/06-tooling.md`); ma trận xếp "phim ngắn có phong cách nghệ thuật / series flagship" cho Lemo. Dùng lại engine và bộ nhân vật đã dựng: `demo/print.js`, `kit.js`, `cast.js`, `pages.js`, hiệu ứng lật 2D từ tập 1–2, sơ đồ mặt sau kiểu ds02 (giấy dó trơn, mực chàm, một điểm nhấn đỏ).
- **Thời lượng:** VO thật **76.46s** (`assets/audio/vo.vi/vo.json`, Thanh Bình, gap 0.3s giữa các nhịp; 14 file `beat_XX.wav`) + đuôi 4.0s (ấn đỏ + dòng miễn trừ) = **80.46s → 1931 frame** (trong khoảng 30–90s của `docs/04`). Cột "Thời điểm" của script (~92s) bị bỏ. Đã đối chiếu: `start + duration` từng nhịp + 0.3s = `start` nhịp sau, tổng 76.46 khớp.
- **Nhạc / SFX:** đàn tranh (mẫu thật, CC0), sáo (flute thay thế, không phải sáo trúc thật), woodblock, chiêng nhỏ, foley giấy/gỗ/búa. **Mõ chỉ dùng một lần, ở lúc lật sang mặt sau (B7, 34.11s, trong gap)** (bible §8: mõ là tín hiệu cố định chuyển sang Engineering). Các tick giao diện, tiếng đập hòm, tiếng búa lò rèn dùng woodblock/foley, không dùng mõ. Không dùng nhạc có bản quyền; ghi license từng mẫu vào `assets/LICENSES.md`. Mix: nhạc thấp hơn VO ~8 dB, ambience ~4 dB, −14 LUFS, true peak ≤ −1 dBTP, `mux.sh` grain 0.
- **Giọng đọc:** TTS VieNeu-TTS v3 Turbo, Thanh Bình (`series/dinh-sinh/voice.md`). Đặt VO tại 0.00s; **không** cắt hay giãn. Mọi mốc tính từ `start` trong `vo.json`. Script ghi "(tiếng mõ)" ở nhịp 7 nhưng VO TTS **không** đọc tiếng mõ, nên mõ là SFX thêm vào ở khoảng gap (xem B7). Nhịp 9: `tts_text` đọc "message kiu" (từ điển phát âm), phụ đề/chữ trên hình giữ nguyên "message queue".
- **Nhãn bắt buộc:** dòng "làng hư cấu" + ghi chú TTS hiện trên video ở đuôi (B15). Chân mô tả đầy đủ và nhãn AI từng nền tảng do `publisher-prep` làm theo `series/dinh-sinh/publish-notes.md` (Facebook Reels bật khai báo AI; TikTok bật nhãn AI cho tới khi xác minh; YouTube Shorts không bắt buộc theo tiêu chí hiện tại, vẫn ghi dòng TTS).

## Quy ước dựng (áp cho mọi nhịp, giữ nguyên như tập 1–2)

**Safe zone (docs/04, bảo thủ):** trên 250px, dưới 450px (chữ/khung chính không xuống dưới y=1470), phải 180px (không đặt gì quan trọng ở x>900), trái 60px. Cột an toàn cho chữ: **x 100–900** (tâm x=500).

```
y=0    ┌──────────────────────────────┐
       │ (UI nền tảng, bỏ trống)      │
y=250  ├──────────────────────────────┤
       │ PLAQUE TIÊU ĐỀ  y 260–410    │  ← 1 chỗ cố định cho mọi plaque đầu nhịp
y=420  │                              │
       │ TRANH / SƠ ĐỒ   y 420–1320   │  ← nhân vật, nhãn, chip, cartouche đỏ
y=1320 │                              │
y=1340 │ PHỤ ĐỀ cartouche y 1340–1460 │  ← tâm ≤ y 1400, rộng ≤ 800
y=1470 ├──────────────────────────────┤
       │ (UI nền tảng, bỏ trống)      │
y=1920 └──────────────────────────────┘
```

- **Phụ đề cháy:** cartouche kem `#f4eed9`, viền đôi, ấn đỏ nhỏ bên trái, Noto Serif 600 **44px** (≈33 ký tự/dòng, tối đa 2 dòng). Chữ **nguyên văn lời đọc** trong `vo.json` (trường `text`, không phải `tts_text`), chỉ cắt mẩu ở dấu câu. In vào bằng reveal mask 0.3s, tắt bằng fade. Giữ ≥ max(1.8s, nói + 0.6s) khi đứng một mình; khi mẩu sau nối ngay thì thay thẳng (các mẩu giữ ngắn hơn quy tắc được liệt kê ở "Điểm chưa chắc" #7).
- **Plaque đầu nhịp (`X — Y`)**: tên biến lưu cả chuỗi, tách ở " — ": phần đầu bằng **Alfa Slab One hoa 64px** (docs/04: tiêu đề ≥ 64px), phần sau bằng Noto Serif 700 **44px**. Plaque rơi vào (fade + trượt ngắn), con ấn nhỏ "đóng" (scale 1.35→1 trong 0.2s) khi plaque đầu tiên của một cảnh hiện. Mỗi nhịp có plaque mới **thay** plaque cũ tại cùng chỗ (y 260–410).
- **Chữ thuật ngữ trong plaque nhãn (mặt sau)**: thuật ngữ tiếng Anh bằng Noto Sans Mono (OFL, như ds02), phần giải nghĩa bằng Noto Serif 44px. Mọi chữ tối thiểu 44px.
- **Mốc con ("≈")** ước theo số âm tiết trong từng nhịp (`vo.json` chỉ có mốc theo nhịp; ước ≈ 0.2s/âm tiết và 0.25–0.3s nghỉ giữa câu). **Trước khi dựng: chạy forced alignment (Whisper/MFA) lên VO để lấy mốc từng từ**, hoặc nghe và chỉnh tay. Mốc bắt đầu/kết thúc nhịp (cột "VO") là chính xác. Chỗ ước kém chắc: ranh giới câu trong B2, B4, B6, B9, và vị trí đọc "synchronous", "message queue", "asynchronous", "decoupling".
- **Chuyển cảnh nằm trong khoảng gap 0.3s** giữa hai nhịp VO khi có thể.
- **Nhịp chuyển động:** nhân vật/thiên nhiên 8 fps (bước 3 frame), camera 24 fps (từng frame), nước/mưa 12 fps. Phần lớn khung tĩnh, mỗi cảnh 1–2 chuyển động nhỏ, mỗi chuyển động "đọc" giữ ≥ ~1s. Reveal in ~0.3s, quét chéo, trượt 5–6px vào khớp.
- **Màu khăn đội đưa tin (Cam đỏ / Quýt vàng / Dừa xanh / Mít đen / Na trắng)** chỉ dành cho năm người đó. Trong cảnh có nhiều người cùng xuất hiện (B1, B5, B13) mỗi người đội đưa tin vẽ đúng khăn của mình. **Bác Thiết cũng có khăn đỏ buộc đầu** (`cast.md`): trong cảnh có cả Cam và bác Thiết (B4, B6) phân biệt bằng cỡ (bác Thiết to bằng người lớn, đứng cửa lò, tạp dề da vàng, búa), dáng và vị trí; không đặt hai khăn đỏ sát nhau. `danQuaiThao` và bà Hai có yếm đỏ: không đứng cạnh Cam trong cùng khung.
- **Không lồng chữ vào hình (tái dùng song ngữ):** mọi chữ là biến (bảng cuối). Mũi tên, dấu ✓ ✗, ổ khoá, "…", "?" và nét viết nguệch ngoạc trên giấy thư là **hình vẽ**, không phải chữ. Con ấn chỉ có hình (mái nhà hai cột). Thư của người nhận (B3) chỉ có vài nét ngang, **không có chữ thật**.
- **Số liệu:** 1.000 và 5 là minh hoạ (`ASSUMPTION`). Không thêm số liệu, tên sản phẩm, benchmark, ngưỡng nào khác lên hình; không ghi số lên sơ đồ.
- **Lật sang mặt sau / về mặt trước:** lật phẳng 2D (co `scaleX` 1→0 rồi mở mặt sau phản chiếu, không phối cảnh) như tập 1–2, để không phạm "no 3D flips" của STYLE §6.
- **Đóng khung cái chờ (xuyên suốt):** khoảng thời gian "chờ" luôn được vẽ bằng **bóng nắng/vòng mặt trời dịch chuyển** (không đồng hồ, không số). B3 mặt trời gần như đứng yên (chờ ngắn); B4 mặt trời hạ rõ (chờ lâu). Đây là mô-típ hình xuyên tập, không thêm chữ.

## Lưới thời gian (theo `vo.json`, frame = round(giây × 24))

| Nhịp | VO bắt đầu | VO kết thúc | Frame bắt đầu | Frame kết thúc | Giấy (script) |
|---|---|---|---|---|---|
| B1 | 0.00 | 3.12 | 0 | 75 | 0–3 |
| B2 | 3.42 | 9.58 | 82 | 230 | 3–11 |
| B3 | 9.88 | 12.76 | 237 | 306 | 11–16 |
| B4 | 13.06 | 18.26 | 313 | 438 | 16–25 |
| B5 | 18.56 | 24.64 | 445 | 591 | 25–33 |
| B6 | 24.94 | 34.06 | 599 | 817 | 33–47 |
| B7 | 34.36 | 39.96 | 825 | 959 | 47–54 |
| B8 | 40.26 | 44.82 | 966 | 1076 | 54–58 |
| B9 | 45.12 | 53.20 | 1083 | 1277 | 58–67 |
| B10 | 53.50 | 59.58 | 1284 | 1430 | 67–72 |
| B11 | 59.88 | 63.96 | 1437 | 1535 | 72–77 |
| B12 | 64.26 | 69.62 | 1542 | 1671 | 77–83 |
| B13 | 69.92 | 74.00 | 1678 | 1776 | 83–89 |
| B14 | 74.30 | 76.46 | 1783 | 1835 | 89–92 |
| B15 (đuôi, không VO) | 76.46 | 80.46 | 1835 | 1931 | — |

B1–B6 **mặt trước** (tranh làng); B7–B12 **mặt sau** (Engineering, mực chàm); B13–B14 lại là mặt trước; B15 tờ giấy trắng + ấn. **Tổng 1931 frame** (80.46s).

## Các tờ tranh mặt trước (dùng lại giữa các nhịp)

| Tờ | Dùng ở | Bố cục |
|---|---|---|
| **Tờ A** (năm cổng nhà) | B1 | Hàng rào/luỹ tre ngang y 450–540, **năm cổng nhà** nhìn thẳng (x 160/330/500/670/840, mỗi cổng có mái ngói + cột), trước mỗi cổng một người đưa tin đứng (s≈0.55, trái→phải: Cam, Dừa, Quýt, Mít, Na; chân y≈1000) **đang ngáp**: miệng há (hình tròn đỏ nhỏ), một tay đưa lên miệng, mắt nhắm (`closed`). Thư cầm lủng lẳng. Dưới chân là ngõ đất trống, vòng mặt trời cao ở góc phải-trên (y 450–560). Nhìn không tiếng vẫn hiểu "năm người, năm cổng, cả năm đang chờ". |
| **Tờ B** (sân đình → cổng nhà) | B2 | Nửa trái: sân đình, cây đa (x 80–300, y 700–1250), **bàn phân thư** (từ tập 2: bàn gỗ + giá năm ô dải khăn màu, x 300–620, mặt bàn y 900–960) và người chia thư (`danNonLa`, nửa thân trên sau bàn). Nửa phải: ngõ chạy chéo lên tới **một cổng nhà** (x 700–880, y 760–1100). Đường chấm từ bàn tới cổng. Cam (`cam`) bắt đầu cạnh bàn, kết thúc đứng cạnh cổng nhà, đang chờ. |
| **Tờ C** (cổng nhà, thư ngắn) | B3 | Cận cảnh một cổng nhà: người nhận (`danNonLa`, cầm bút lông, **không chữ**: tờ giấy nhỏ có hai nét ngang) đứng sau cổng bên phải; Cam (dáng `hold` → `run`) bên trái. Vòng mặt trời nhỏ giữa trời, gần như đứng yên (cái chờ ngắn). |
| **Tờ F** (lò rèn) | B4 | Dựng lại từ lò rèn tập 1/2: cửa lò (mái, ống khói, đe, lửa nhỏ) bên phải; bác Thiết (`bacThiet`, cỡ người lớn, búa, tạp dề da vàng) trong cửa lò đập mẻ sắt, tia lửa. Ngõ đất bên trái, Cam (dáng `hold` → `sit`; nếu không có dáng ngồi xổm riêng thì dùng `sit` ngồi xếp bằng) ngoài ngõ. Vòng mặt trời hạ từ cao xuống thấp (y 470→760) và **bóng của Cam dài ra** (mảng màu phẳng, không gradient). |
| **Tờ G** (năm nơi chờ + bàn đầy thư) | B5 | Chia khung: hàng trên ba ô nhỏ (x 80/370/660, rộng 260, y 450–700): Cam ở cửa lò (tái dùng chi tiết Tờ F), Dừa và Mít mỗi người ở một cổng nhà (tái dùng Tờ A). Giữa (x 300–720, y 740–1040): **bàn phân thư chất cao** thư (chồng thư vượt giá năm ô, thư bay). Hàng dưới hai ô (x 80–490 và 510–900, y 1070–1320): **Quýt ngoài ruộng** (bờ ruộng, lúa, ngồi bờ) và **Na ở bến** (bến đò, mặt nước 12 fps). Mỗi ô một khung nét đen. Mặt trời trên mọi ô khác vị trí. |
| **Tờ H** (hòm thư trước lò rèn) | B6 (3 câu đầu) | Cụ Bá (`cuBa`, chỉ tay) bên trái-trên (x≈200), **hòm thư gỗ** (hòm nhỏ có khe, trên cột thấp) trước cửa lò rèn và trước vài cổng nhà; bác Thiết trong cửa lò bên phải (nhỏ hơn Tờ F). Cam chạy tới, thả thư vào hòm rồi chạy tiếp. |
| **Tờ I** (chợ, bà Hai) | B6 (câu cuối) | Quầy chợ (mái, thúng gạo), bà Hai (`baHai`) đứng nhìn ra ngõ, hòm thư của bà trống; trên đầu bong bóng nghĩ "…". Không có Cam trong khung (tránh khăn đỏ + yếm đỏ cạnh nhau). |
| **Tờ J** (ngõ có hòm thư trước mỗi nhà) | B13 | Ngõ chạy ngang với ba–bốn nhà, **mỗi nhà một hòm thư** trước cửa (có thư thò ra); năm người đưa tin (khăn năm màu, dáng `run`) chạy khắp ngõ, mỗi người một hướng. Ấn đỏ đóng ở góc tranh trái-trên. Không có dân nhỏ lẫn vào. |
| **Tờ K** (kho lương, teaser) | B14 | Kho thóc (mái, cửa kho, bao thóc), chú Tào (`chuTao`, mập tròn, gãi đầu, chùm chìa khoá) đứng trước kho; **hòm thư trước kho** đầy ứ, thư thò ra miệng hòm, vài lá rơi xuống đất. |

## Beats

Cột "Thời gian" = mốc VO thật. "Biến" là khoá trong bảng biến cuối file.

### Mặt trước

| Beat | Thời gian | Visual | Chuyển động / camera | Text overlay (biến) | Vị trí | Âm thanh |
|---|---|---|---|---|---|---|
| **B1 hook** | 0.00–3.12 | **Tờ A.** Năm cổng nhà, trước mỗi cổng một người đưa tin khăn màu đứng ngáp, thư cầm lủng lẳng. Năm cổng có cùng dáng đứng, chỉ khác khăn. | Khung 0 đã có nét đen; khối màu vào khớp 0.0–0.7s. Sau đó đẩy chậm 100→105% về giữa. Mỗi người ngáp theo nhịp lệch nhau (miệng đóng/mở 8 fps, mỗi cái giữ ≥ 1s), tay đưa lên miệng. Vòng mặt trời đứng im. | Plaque `hook_text` (Alfa Slab hoa, 2 dòng) rơi vào ≈0.3, ấn đóng ≈0.6. Phụ đề `sub_b1a` 0.0–1.05, `sub_b1b` 1.05–3.40 | Plaque y 260–410; năm cổng y 450–1000 | Mở im lặng ngắn 0.0–0.15s rồi một nốt đàn tranh; tiếng giấy quét khi khối màu vào; ấn đóng: thump thấp; sáo thở dài rất nhỏ ≈1.5 (thay tiếng ngáp, không dùng tiếng người thu sẵn). |
| **B2** | 3.42–9.58 | **Tờ B.** Bàn phân thư dưới cây đa: các ô chia đều thư (≈5.6, "Thư đã chia đều"). Cam nhận một lá thư từ người chia thư, chạy theo đường chấm tới cổng nhà bên phải, rồi **đứng chờ** ở cổng (ngoài cổng, quay mặt vào). | Trượt phải→trái ngắn 0.25s ở gap 3.12–3.42 từ Tờ A. Khoá khung, đẩy chậm 100→104%. ≈5.8–6.6 người chia thư bỏ thư đều vào năm ô (mỗi ô nhấp theo màu khăn). ≈6.9–8.0 Cam nhận thư và chạy (8 fps). ≈8.0 Cam dừng, đứng chờ (đổi chân khẽ) tới hết nhịp; vòng mặt trời nhỏ trên cao, đứng im. | Cartouche tiêu đề: dòng 1 `village_name` in ≈3.5; dòng 2 `village_pop` in ≈4.8 (lúc "một nghìn người"). Chip `flow_send` → `flow_wait` → `flow_back` (ba mảnh nối bằng mũi tên **hình vẽ**) in ≈8.0, 8.6, 9.1 (lúc "đứng chờ thư trả lời"). Phụ đề `sub_b2a` 3.42–5.70, `sub_b2b` 5.70–7.80, `sub_b2c` 7.80–9.80 | Cartouche y 260–420 (dòng 1 Alfa 64, dòng 2 Serif 44, rộng ≤ 800); chip y 1200–1280 (rộng ≤ 800, tâm x=500); bàn y 700–960; cổng nhà x 700–880 | Gió luỹ tre + gà xa rất nhỏ; đàn tranh ostinato nhẹ; woodblock tách nhẹ khi mỗi mảng chữ in; thư bỏ vào ô: giấy khẽ ×5 thưa. |
| **B3** | 9.88–12.76 | **Tờ C.** Cam đưa thư qua cổng; người nhận cầm bút viết vội hai nét ngang lên tờ giấy nhỏ, đưa lại cho Cam; Cam quay đầu chạy về ngay. Vòng mặt trời đứng im (cái chờ ngắn). | Trượt phải→trái ngắn 0.25s ở gap 9.58–9.88. Khoá khung. ≈10.3–11.0 người nhận viết (bút lướt, 8 fps). ≈11.2 đưa lại; ≈11.5–12.5 Cam đổi từ `hold` sang `run` hướng trái và rời khung. | Plaque `head_short` thay cartouche tiêu đề ≈9.95. Phụ đề `sub_b3` 9.88–12.95 | Plaque y 260–410; người nhận x≈720; Cam x≈420 | Nhịp nhẹ, ấm; nét bút sột soạt; chân chạy gỗ rỗng thưa. |
| **B4** | 13.06–18.26 | **Tờ F.** Cam chạy tới đưa thư đặt sắt cho bác Thiết (≈13.2–14.2); bác Thiết cầm búa, đập mẻ sắt, tia lửa. Bong bóng nói của bác Thiết **chỉ có hình cái búa trên đe** (không chữ; câu "Đợi rèn xong đã." nằm ở phụ đề). Cam ngồi xuống ngõ chờ (≈16.9). Mặt trời hạ, bóng Cam dài ra. | Trượt phải→trái ngắn 0.25s ở gap 12.76–13.06. Bác Thiết đập búa 8 fps (nhịp đều); lửa lò nhấp 8 fps. Bong bóng hiện ≈15.2–16.9 (giữ ≥ 1.5s). ≈16.9–18.26 mặt trời hạ chậm 12 fps (y 470→760) và bóng Cam dài ra; đẩy chậm 100→104%. | Plaque `head_long` thay `head_short` ≈13.15. Phụ đề `sub_b4a` 13.06–14.45, `sub_b4b` 14.45–16.90, `sub_b4c` 16.90–18.45 | Plaque y 260–410; lò rèn x 540–900; Cam x≈300; mặt trời y 470–760 | Búa đập nhịp đều (foley gỗ-kim loại, tổng hợp); lửa rì rào; đàn tranh một nốt ngân chậm lại khi Cam ngồi xuống. |
| **B5** | 18.56–24.64 | **Tờ G.** Năm ô chờ lần lượt hiện: Cam ở lò (đã có sẵn từ B4), Dừa và Mít ở cổng nhà, **Quýt ngoài ruộng** (≈20.1), **Na ở bến** (≈21.2). Rồi giữa khung **bàn phân thư chất cao**: thư mới tới chồng lên, vượt giá năm ô, vài lá bay; không có ai ở bàn trừ người chia thư nhỏ lúng túng. | Trượt phải→trái ngắn 0.25s ở gap 18.26–18.56. ≈18.7–19.9 ba ô trên in lần lượt (0.3s/ô, quét chéo). ≈20.1–21.0 ô Quýt in, ≈21.2–21.9 ô Na in (nước bến 12 fps). ≈22.2–24.0 chồng thư trên bàn tăng từng nấc 8 fps, thư bay. Giữ khung 0.6s cuối. | Plaque `head_all` thay `head_long` ≈18.65. Phụ đề `sub_b5a` 18.56–20.05, `sub_b5b` 20.05–22.10, `sub_b5c` 22.10–24.90 | Plaque y 260–410; ba ô trên y 450–700; bàn y 740–1040; hai ô dưới y 1070–1320 (không có gì xuống dưới 1320) | Gió ruộng + nước bến rất nhỏ khi ô Quýt/Na vào; woodblock tách mỗi ô; thư chất: giấy đặt khẽ dồn dập, nhịp nhanh dần; đàn tranh hơi căng. |
| **B6** | 24.94–34.06 | **Tờ H → Tờ I.** Bốn câu, bốn việc nhỏ (xem dưới). | Trượt phải→trái ngắn 0.25s ở gap 24.64–24.94 (Tờ G → Tờ H). Trượt phải→trái ngắn 0.25s ở ≈32.0–32.2 (Tờ H → Tờ I). Khoá khung mỗi tờ, đẩy chậm 100→103%. | Plaque `head_box` thay `head_all` ≈25.05. Phụ đề `sub_b6a` 24.94–27.20, `sub_b6b` 27.20–29.40, `sub_b6c` 29.40–32.20, `sub_b6d` 32.20–34.30 | Plaque y 260–410; tranh y 450–1320 | Đàn tranh giai điệu dịu hơn; hòm thả thư: "cộp" gỗ nhẹ; **không có mõ** ở B6. |

**Chi tiết B6 (mốc ≈, chuẩn hoá bằng forced alignment):**
- **24.94–27.20 "Cụ Bá cho mỗi nhà đóng một hòm thư."** Cụ Bá chỉ tay ≈25.3; hòm thư gỗ in lần lượt trước lò rèn và hai cổng nhà (≈25.6, 26.2, 26.7; mỗi hòm in 0.3s kèm woodblock).
- **27.20–29.40 "Người đưa tin bỏ thư vào hòm rồi đi luôn."** Cam chạy tới hòm trước lò rèn ≈27.4, thả thư vào khe ≈28.0 (thư biến mất vào hòm), quay đi chạy tiếp (không đứng lại) ≈28.3–29.3. Mặt trời không dịch (không có chờ).
- **29.40–32.20 "Bác Thiết rèn xong mới đọc; thư trả lời, chuyến sau mang về."** Bác Thiết đập búa (≈29.5–30.5), đặt búa xuống, ra mở hòm, lấy thư đọc ≈30.7–31.3; thư trả lời thò ra ở miệng hòm và một chiếc **bóng Cam** nhỏ (chạy, mờ) từ ngõ tới nhận ≈31.5–32.0 (= chuyến sau). Bác Thiết (khăn đỏ, cỡ to) và Cam (khăn đỏ, nhỏ) không đứng sát nhau.
- **32.20–34.06 "Có điều: người gửi không còn biết kết quả ngay."** Sang Tờ I: bà Hai nhìn ra ngõ, hòm thư của bà trống, bong bóng nghĩ chỉ có "…" nhấp 8 fps ≈32.8; bà đưa tay che nắng nhìn xa ≈33.2. Giữ khung 0.8s cuối ngay trước lật.

### Mặt sau (Engineering)

B7–B12 là **một tờ mặt sau**, sơ đồ đổi dần theo khái niệm. Giấy dó trơn, ấm, sợi dài, không điệp; hình mặt trước (hòm thư, Tờ I) mờ xuyên qua (~8% multiply, phản chiếu); nét đen + xanh, **một điểm nhấn đỏ duy nhất tại mỗi thời điểm** (B7–B8: khoảng chờ trên mũi tên; B9–B11: hòm thư; B12: không có hộp đỏ, xem dưới). Bố cục (dịch vào safe zone, không dùng nguyên `engineering-frame.jpg`):

```
y 260-410   [ plaque: SYNCHRONOUS — đồng bộ ]  (B7) / [ MESSAGE QUEUE — hàng đợi tin nhắn ] (B9-B11)
y 450-1070  Bên gọi/gửi (x 100-260)      vùng giữa x 300-700          Bên nhận (x 720-880)
              ┌────┐  ──request──▶  ┌ ─ ─ ─ ┐ (B7-8: khoảng chờ, KHUNG ĐỎ)   ┌────┐
              │Cam │                │ Cam   │                                  │ lò │
              └────┘  ◀──response──  └ ─ ─ ─ ┘                                  └────┘
            (B9-B11 thay vùng giữa bằng HÒM THƯ ĐỎ x 380-560, y 640-820)
y 1100-1320 Plaque nhãn: MỘT plaque mỗi lần (blocking / asynchronous / decoupling / cost / differs)
y 1340-1460 Phụ đề
```

```mermaid
flowchart LR
  subgraph B7_B8[Đồng bộ]
    C1["Bên gọi (Cam thu nhỏ)"] -->|"request"| W["khoảng CHỜ (khung ĐỎ, Cam đứng chờ, ổ khoá ở B8)"]
    W -->|"response"| C1
    W -.-> R1["bên xử lý (lò rèn thu nhỏ)"]
  end
  subgraph B9_B11[Hàng đợi]
    S["Bên gửi"] -->|"message vào"| Q["Hòm thư = message queue (hộp ĐỎ)"]
    Q -->|"message ra, khi bên nhận sẵn sàng"| R["Bên nhận"]
    R -.->|"B11: đường trả lời riêng"| Q2["Hòm thứ hai (nét xanh)"]
    Q2 -.-> S
  end
```

Không quá 6 khối mỗi khung (hai bên + giữa + nhãn). Không ghi số. Cam thu nhỏ trên sơ đồ vẽ **nét mực chàm (không tô đỏ)**, để điểm nhấn đỏ duy nhất là khung/hòm (xem "Điểm chưa chắc" #8).

| Beat | Thời gian | Visual | Chuyển động / camera | Text overlay (biến) | Vị trí | Âm thanh |
|---|---|---|---|---|---|---|
| **B7** | 34.36–39.96 | Tờ giấy **lật** sang mặt sau (Tờ I mờ xuyên qua). Hàng ngang: Bên gọi (Cam thu nhỏ trong ô) → mũi tên `request` → **khoảng chờ khung đỏ** (Cam đứng chờ thu nhỏ, mũi tên nét chấm "…") → bên xử lý (lò rèn thu nhỏ) → mũi tên `response` quay về Bên gọi. | **Mõ ở 34.11** (trong gap). Lật 2D: mặt trước co `scaleX` về 0 trong 33.86–34.14 (lúc nói "…kết quả ngay"), mặt sau mở 34.14–34.61. Khung khoá. Ô Bên gọi + mũi tên `request` in ≈34.71–35.4 (lúc "Trong hệ thống"); khoảng chờ khung đỏ in ≈36.0 (lúc "đứng chờ ở ngõ"); plaque `sync_title` rơi ≈36.2 (ngay trước "synchronous"), ấn đóng ≈36.5; bên xử lý + mũi tên `response` in ≈37.9–38.8 (lúc "bên gọi phải chờ việc xong"); Cam trong khung chờ đổi chân khẽ tới hết nhịp. | `sync_title` (+ phần sau " — "); tag `caller_label` ≈34.8, `req_label` ≈35.2, `resp_label` ≈38.4. Phụ đề `sub_b7a` 34.36–37.80, `sub_b7b` 37.80–40.15 | Plaque y 260–420; hàng ngang y 600–860; khung đỏ x 330–650; Bên gọi x 100–260; bên xử lý x 720–880 | Mõ (gỗ khô, 1 tiếng); tiếng giấy lật; ấn đóng; đàn tranh ngừng 0.3s rồi vào nốt nghiêm hơn (chuyển giọng "giải thích thẳng"); woodblock tách mỗi mảng in. |
| **B8** | 40.26–44.82 | Cùng sơ đồ. **Ổ khoá** (hình) xuất hiện trên mũi tên ngay trước khoảng chờ, Bên gọi bị chặn: một mũi tên nét chấm từ Bên gọi tới một lá thư "việc khác" nhỏ ở phía dưới bị vạch ✗ chặn lại. | ≈41.2 wash giảm độ nổi của mũi tên `response` (đang chờ). ≈42.1 ổ khoá in lên mũi tên (lúc "bị chặn"); ≈42.6 mũi tên chấm tới "việc khác" in rồi bị ✗ khắc đè ≈43.4 (lúc "không làm được việc khác"). Plaque nhãn in ≈43.0 (lúc "blocking"). Giữ 1.0s cuối để người xem đọc. | Plaque nhãn: `blocking_term` (monospace) + `blocking_gloss`. Phụ đề `sub_b8a` 40.26–43.00, `sub_b8b` 43.00–45.10 | Plaque nhãn y 1110–1260; ổ khoá trên mũi tên x≈420, y≈700; việc khác y 950–1040, x≈180 | Woodblock tick đều; ổ khoá: "cạch" gỗ khô; ✗: woodblock đục; nhạc hơi thấp xuống. |
| **B9** | 45.12–53.20 | Wash khối đổi sơ đồ (gap 44.82–45.12). Hàng ngang mới: Bên gửi (Cam thu nhỏ) → **hòm thư đỏ** (hộp gỗ có khe) → Bên nhận (lò rèn thu nhỏ). Một lá thư (message) đi từ Bên gửi vào hòm; Bên gửi **đi tiếp** (Cam thu nhỏ trượt tới một lá thư khác ở dưới, nét mũi tên chuyển tiếp); thư nằm trong hòm; sau đó mới một mũi tên **tách rời** từ hòm sang Bên nhận, thư ra. | Plaque `queue_title` thay `sync_title` ≈45.2, ấn đóng ≈45.5. ≈45.6–46.9 hòm đỏ in (lúc "Hòm thư là message queue"). ≈47.3–48.1 thư bay từ Bên gửi vào hòm (lúc "bỏ message vào"); ≈48.2–49.0 Cam thu nhỏ trượt đi tiếp (lúc "rồi đi tiếp"). ≈49.4–50.3 thư nằm trong hòm, hòm nhấp nhẹ (lúc "Hàng đợi giữ nó"). ≈50.6–51.3 mũi tên hòm→Bên nhận in, thư ra (lúc "tới khi bên nhận lấy ra"). Plaque nhãn in ≈51.5 (lúc "asynchronous"). Giữ 0.8s cuối. | `queue_title`; tag `sender_label` ≈46.0, `receiver_label` ≈46.3; plaque nhãn: `async_term` (monospace) + `async_gloss`. Phụ đề `sub_b9a` 45.12–47.15, `sub_b9b` 47.15–49.20, `sub_b9c` 49.20–51.30, `sub_b9d` 51.30–53.30 | Plaque y 260–420; hòm x 380–560, y 640–820; Bên gửi x 100–260; Bên nhận x 720–880; plaque nhãn y 1110–1260 | Woodblock tách khi hòm in; "cộp" gỗ nhẹ khi thư vào hòm; giấy bay khi thư ra; đàn tranh nốt chọn khi mũi tên ra chốt. |
| **B10** | 53.50–59.58 | Cùng sơ đồ hàng đợi. Bên gửi và Bên nhận **không cùng lúc**: Bên gửi sáng (mực xanh) trong khi Bên nhận mờ nhẹ (wash ~35%, không xám hẳn, không dấu ✗; nhấn "bận", không "hỏng") với búa nhỏ gõ trong ô lò rèn. Thư vẫn nằm yên trong hòm; lá thư thứ hai tới nằm cạnh lá đầu. | ≈54.4–55.2 Bên nhận mờ nhẹ (lúc "không cần sẵn sàng cùng lúc"). Plaque nhãn in ≈56.0 (lúc "decoupling"). ≈57.5 búa nhỏ gõ (lúc "Bác Thiết bận") 8 fps. ≈58.0–58.7 lá thư thứ hai bay vào hòm, nằm cạnh lá đầu (lúc "thư vẫn nằm chờ"). Giữ 0.8s cuối. | Plaque nhãn: `decoupling_term` + `decoupling_gloss`. Phụ đề `sub_b10a` 53.50–55.90, `sub_b10b` 55.90–57.40, `sub_b10c` 57.40–59.70 | Plaque nhãn y 1110–1260; hòm y 640–820 | Nhịp búa nhỏ xa; woodblock tách; đàn tranh một nốt ngân khi thư thứ hai vào. |
| **B11** | 59.88–63.96 | Cùng sơ đồ. Mũi tên chính được **làm dày và có một đầu nhọn duy nhất** (một chiều); mũi tên nét chấm ngược từ Bên nhận về Bên gửi bị **✗ khắc** chặn (không có đường về qua hòm đỏ). Sau đó **hòm thứ hai** (nét xanh, không đỏ) hiện bên dưới (y 880–1040) kèm mũi tên **đường vòng**: Bên nhận → hòm thứ hai → Bên gửi, một lá thư trả lời đi theo. | ≈59.95 plaque nhãn in (`cost_label`). ≈60.3–61.0 mũi tên chính dày lên (lúc "một chiều"), ≈61.0 ✗ in trên mũi tên ngược. ≈62.2–63.2 hòm thứ hai trượt ra từ dưới, mũi tên vòng in (lúc "đường trả lời riêng"), ≈63.2–63.8 thư trả lời đi theo đường vòng về Bên gửi. | `cost_label` (plaque, "Cái giá:" Alfa 64, phần sau Serif 44). Phụ đề `sub_b11a` 59.88–62.00, `sub_b11b` 62.00–64.10 | Plaque y 1100–1280 (2 dòng, x 100–900); hòm thứ hai y 880–1040 x 380–560 | Nốt trầm khi mũi tên dày; ✗ woodblock đục; woodblock tách khi hòm thứ hai hiện; thư trả lời: giấy khẽ. |
| **B12** | 64.26–69.62 | Wash khối đổi sang **hai làn thời gian** (plaque trên cùng tắt). **Làn trên (máy, y 470–740):** biểu tượng máy chủ (giá 3 ngăn, hai chấm đèn) gửi mũi tên đi; trong khoảng chờ (nét chấm) hiện **vài khối "việc khác"** nhỏ xếp nối nhau (đang làm), rồi trả lời về. **Làn dưới (Cam, y 780–1060):** Cam thu nhỏ đứng yên suốt khoảng chờ, làn bên dưới trống; khung **✗ khắc** lên Cam đứng chờ. Hai làn cùng độ dài khoảng chờ. | ≈64.4 wash đổi sơ đồ (0.3s). ≈65.2–66.0 làn máy: mũi tên đi in (lúc "máy có thể gửi đi"). ≈66.7–68.3 các khối "việc khác" hiện lần lượt trong khoảng chờ (lúc "làm việc khác trong lúc đợi trả lời"), mũi tên trả lời về ≈68.2. ≈68.5–69.4 làn Cam in và ✗ khắc đè ≈69.0 (lúc "đứng không như Cam"). Giữ 0.2s cuối trước lật. | Plaque `differs_label` in ≈64.4 (giữ hết cả nhịp). Phụ đề `sub_b12a` 64.26–66.75, `sub_b12b` 66.75–68.50, `sub_b12c` 68.50–69.80 | Plaque y 1100–1290 (2 dòng, x 100–900); làn y 470–1060 | Mõ **không** dùng; woodblock đều (nhịp bận làm việc) trong làn máy; ✗ woodblock đục; cuối nhịp ngưng nhạc ≈69.4 để chuẩn bị lật lại. |

### Quay lại mặt trước

| Beat | Thời gian | Visual | Chuyển động / camera | Text overlay (biến) | Vị trí | Âm thanh |
|---|---|---|---|---|---|---|
| **B13** | 69.92–74.00 | **Tờ J.** Ngõ có ba–bốn nhà, mỗi nhà một hòm thư trước cửa (thư thò ra); năm người đưa tin **cùng chạy** khắp ngõ (mỗi người một hướng, dáng `run`, túi thư). Không ai đứng chờ. Con ấn đỏ đóng ở góc tranh. | Lật ngược 2D: co `scaleX` mặt sau trong 69.35–69.65 (lúc VO B12 còn nói "…như Cam"), mở mặt trước 69.65–70.15. Khoá khung; bước chạy 8 fps. Cartouche đỏ son: câu 1 in ≈70.0, câu 2 in ≈72.15 (lúc "Nó chỉ làm…"). Con ấn đóng ≈72.45 (scale 1.35→1) ở góc tranh trái-trên. | `closing_line` cartouche đỏ son 44px (**3 dòng**), làm **phụ đề thay thế** cho nhịp này. Hiện 69.92–74.30 | Cartouche y 1180–1400, x 100–900. Ấn x≈180, y≈330. Ngõ trong y 450–1150 | Đàn tranh giai điệu đầy; ấn đóng thump + tiếng giấy dính; sáo kéo dài. |
| **B14 teaser** | 74.30–76.46 | **Tờ K.** Chú Tào gãi đầu trước kho lương; hòm thư trước kho đầy ứ, thư thò ra miệng hòm, vài lá rơi xuống đất. | Trượt phải→trái 0.2s ở gap 74.00–74.30. Chú Tào gãi đầu 8 fps; mỗi 0.4s một lá thư mới nhô ra miệng hòm (8 fps) tới khi tràn ≈76.0. Đẩy chậm 100→103%. | Plaque `next_ep` ≈74.45. Phụ đề `sub_b14` 74.30–76.70 (2 dòng) | Plaque y 260–420 (2 dòng); hòm x 520–780, y 900–1200; chú Tào x≈300 | Nhạc hẫng: sáo kết ở nốt chưa giải; giấy sột soạt khi thư nhô ra; "cộp" gỗ nhẹ. |
| **B15 đuôi** | 76.46–80.46 | Tranh rửa về giấy trắng (paper is the white), chỉ còn con ấn đỏ giữa khung, thêm plaque nhỏ miễn trừ. | 76.46–77.13 tranh "rút" về giấy (wash back). 77.13–77.53 ấn đóng giữa khung. 77.53–80.46 giữ tĩnh; nhạc tắt dần, im lặng 79.98–80.46. | `disclaimer_fiction` ("Làng Đình Sinh là làng hư cấu.") và `disclaimer_tts` ("Giọng đọc được tạo bằng TTS.") — hai dòng trong một plaque nhỏ, 44px, giữ ≥ 3.0s (77.43–80.46) | Ấn y≈760; plaque y 950–1130, x 100–900 | Một nốt đàn tranh ngân; sau đó im lặng hoàn toàn (cả đuôi hồi âm). |

## Phụ đề: nguyên văn từng mẩu

Nguyên văn lấy từ `text` trong `vo.json`, chỉ cắt ở dấu câu. Mốc ≈ ước theo âm tiết; chuẩn hoá bằng căn chỉnh từ trước khi dựng. Ghép các mẩu trong một nhịp phải ra đúng `text` của nhịp đó.

| Id | ≈ Bắt đầu–kết thúc (s) | Nội dung |
|---|---|---|
| `sub_b1a` | 0.00–1.05 | Năm người đưa tin. |
| `sub_b1b` | 1.05–3.40 | Cả năm đang đứng chờ trước cửa nhà người khác. |
| `sub_b2a` | 3.42–5.70 | Làng Đình Sinh, năm ấy có một nghìn người. |
| `sub_b2b` | 5.70–7.80 | Thư đã chia đều. Nhưng luật cũ vẫn còn: |
| `sub_b2c` | 7.80–9.80 | đưa thư xong, phải đứng chờ thư trả lời. |
| `sub_b3` | 9.88–12.95 | Thư hỏi ngắn: không sao. Người nhận trả lời ngay. |
| `sub_b4a` | 13.06–14.45 | Thư đặt sắt tới lò rèn. |
| `sub_b4b` | 14.45–16.90 | Bác Thiết đang dở mẻ sắt: "Đợi rèn xong đã." |
| `sub_b4c` | 16.90–18.45 | Cam đứng ở ngõ suốt buổi. |
| `sub_b5a` | 18.56–20.05 | Rồi cả đội cùng thế. |
| `sub_b5b` | 20.05–22.10 | Quýt chờ ngoài ruộng, Na chờ ở bến. |
| `sub_b5c` | 22.10–24.90 | Ở đình, thư mới chất đầy — không ai rảnh mà chạy. |
| `sub_b6a` | 24.94–27.20 | Cụ Bá cho mỗi nhà đóng một hòm thư. |
| `sub_b6b` | 27.20–29.40 | Người đưa tin bỏ thư vào hòm rồi đi luôn. |
| `sub_b6c` | 29.40–32.20 | Bác Thiết rèn xong mới đọc; thư trả lời, chuyến sau mang về. |
| `sub_b6d` | 32.20–34.30 | Có điều: người gửi không còn biết kết quả ngay. |
| `sub_b7a` | 34.36–37.80 | Trong hệ thống, đứng chờ ở ngõ là gọi synchronous — đồng bộ: |
| `sub_b7b` | 37.80–40.15 | bên gọi phải chờ việc xong rồi mới đi tiếp. |
| `sub_b8a` | 40.26–43.00 | Nếu chờ kiểu đứng im như Cam, bên gọi bị chặn — |
| `sub_b8b` | 43.00–45.10 | blocking — không làm được việc khác. |
| `sub_b9a` | 45.12–47.15 | Hòm thư là message queue — hàng đợi tin nhắn. |
| `sub_b9b` | 47.15–49.20 | Bên gửi bỏ message vào rồi đi tiếp. |
| `sub_b9c` | 49.20–51.30 | Hàng đợi giữ nó tới khi bên nhận lấy ra. |
| `sub_b9d` | 51.30–53.30 | Đó là asynchronous — bất đồng bộ. |
| `sub_b10a` | 53.50–55.90 | Hai bên không cần sẵn sàng cùng lúc — |
| `sub_b10b` | 55.90–57.40 | gọi là decoupling, tách rời. |
| `sub_b10c` | 57.40–59.70 | Bác Thiết bận, thư vẫn nằm chờ trong hòm. |
| `sub_b11a` | 59.88–62.00 | Cái giá: hàng đợi chỉ chuyển tin một chiều. |
| `sub_b11b` | 62.00–64.10 | Muốn biết kết quả, phải có đường trả lời riêng. |
| `sub_b12a` | 64.26–66.75 | Khác với làng ở chỗ: máy có thể gửi đi, |
| `sub_b12b` | 66.75–68.50 | rồi làm việc khác trong lúc đợi trả lời — |
| `sub_b12c` | 68.50–69.80 | không phải đứng không như Cam. |
| B13 | 69.92–74.30 | thay bằng cartouche đỏ son `closing_line` (cùng nguyên văn: "Đứng chờ không làm việc xong nhanh hơn. Nó chỉ làm người chờ không làm được việc gì khác.") |
| `sub_b14` | 74.30–76.70 | Nhưng rồi… hòm thư nhà kho lương bắt đầu tràn. (2 dòng: "Nhưng rồi… hòm thư nhà kho" / "lương bắt đầu tràn.") |

## Bảng biến chữ (tái dùng cho bản EN)

Thuật ngữ giữ nguyên chính tả gốc trong mọi ngôn ngữ. Đặt vào `captions/` hoặc file i18n của tập; bản EN do `localizer` điền. Chuỗi có " — " được tách thành tiêu đề + dòng phụ (xem quy ước plaque). Dấu mũi tên và ✗ vẽ bằng hình, không dùng glyph font.

| Khoá | Giá trị VI | Ghi chú |
|---|---|---|
| `hook_text` | 5 người đưa tin — 5 người đứng chờ | Alfa Slab hoa, 2 dòng; `ASSUMPTION` |
| `village_name` | Làng Đình Sinh | cartouche B2 dòng 1 |
| `village_pop` | 1.000 người | dấu chấm ngăn nghìn (EN: 1,000); `ASSUMPTION` |
| `flow_send` / `flow_wait` / `flow_back` | Gửi / đứng chờ / mang trả lời về | ba mảnh chip B2, nối bằng mũi tên hình vẽ |
| `head_short` | Thư ngắn — không vấn đề | |
| `head_long` | Thư dài — đứng chờ cả buổi | |
| `head_all` | Cả đội đứng chờ — thư mới ùn ở đình | |
| `head_box` | Hòm thư trước cửa — bỏ thư rồi đi | script dùng dấu "·"; đổi thành " — " để khớp quy ước plaque |
| `sync_title` | SYNCHRONOUS — đồng bộ | giữ nguyên EN phần đầu; script dùng dấu "·" |
| `caller_label` | Bên gọi | |
| `req_label` / `resp_label` | request / response | giữ nguyên EN |
| `blocking_term` / `blocking_gloss` | blocking / = bị chặn khi chờ | |
| `queue_title` | MESSAGE QUEUE — hàng đợi tin nhắn | giữ nguyên EN phần đầu |
| `sender_label` / `receiver_label` | Bên gửi / Bên nhận | |
| `async_term` / `async_gloss` | asynchronous / = bất đồng bộ | |
| `decoupling_term` / `decoupling_gloss` | decoupling / = tách rời | |
| `cost_label` | Cái giá: một chiều — trả lời phải đi đường riêng | "Cái giá:" là phần đầu, còn lại là dòng phụ |
| `differs_label` | Khác với làng: chờ ≠ đứng không | 2 dòng; kiểm tra glyph ≠ (xem Điểm chưa chắc #10) |
| `closing_line` | Đứng chờ không làm việc xong nhanh hơn. Nó chỉ làm người chờ không làm được việc gì khác. | cartouche đỏ son; nhãn `OPINION` trong script (câu kết series) |
| `next_ep` | Tập sau: Hòm thư tràn | |
| `disclaimer_fiction` | Làng Đình Sinh là làng hư cấu. | theo `publish-notes.md` |
| `disclaimer_tts` | Giọng đọc được tạo bằng TTS. | |
| `sub_*` | xem bảng phụ đề | đồng bộ với `vo.json` (`text`) |

Mọi hình (mũi tên, ổ khoá, ✗, "…", bong bóng búa, nét giấy thư, hòm thư, Cam thu nhỏ) **không có chữ vẽ vào**.

## Nhân vật và prop dùng

**Nhân vật (bộ cố định `cast.js`):** `cam` (khăn đỏ; dáng `stand`, `hold`, `run`, `sit`), `dua`, `quyt`, `mit`, `na` (khăn xanh/vàng/đen/trắng; B1, B5, B13), `bacThiet` (B4, B6; có thể dùng `bacThietSit` nếu cần), `cuBa` (B6, đứng chỉ tay), `baHai` (B6), `chuTao` (B14), `danNonLa` (người chia thư, người nhận). Không dùng: `danQuaiThao`, `beHaiBui`, `ongLanh`, `ongCong`, `anhTuan`, `thayPhuc`, `nguoiLa`. Không gắn tên chữ lên hình. Tên/ngoại hình đã đối chiếu `series/dinh-sinh/cast.md`.

## Asset cần dựng (ngoài cast đã có)

| Asset | Dùng ở | Ghi chú |
|---|---|---|
| Tờ A: năm cổng nhà + hàng rào; **dáng ngáp** của đội đưa tin (miệng há, tay đưa lên miệng, mắt nhắm) | B1 | Dáng/biến thể mới: `drawCourier(id, …, 'stand', { closed: true, yawn: true })`; cần thêm vào `cast.js` và `cast.md` (chưa có trong `cast-sheet-3`) |
| Tờ B: bàn phân thư (từ ds02) + ngõ chéo + cổng nhà | B2 | Tái dùng bàn phân thư và cây đa ds02; ngõ + cổng nhà mới |
| Tờ C: cổng nhà cận cảnh; bút lông + tờ giấy nét ngang (không chữ) | B3 | Prop bút lông có thể dùng chung với `ongLanh` |
| Tờ F: lò rèn (mái, ống khói, đe, lửa, tia lửa) + mặt trời hạ + bóng dài | B4 | Dựng lại từ lò rèn tập 1/2; thêm tia lửa; bong bóng nói chỉ có hình búa trên đe |
| Tờ G: năm ô; ruộng (bờ ruộng, lúa); bến đò (nước 12 fps) | B5 | **Ruộng và bến chưa có** (bible §8 ghi "để dùng sau"); bàn phân thư chất cao (thư vượt giá năm ô) |
| Hòm thư gỗ (hộp có khe trên cột thấp, nắp, thư thò ra) và biểu tượng thu nhỏ | B6, B9–B11, B13, B14 | **Prop mới, then chốt cả tập**; vẽ một lần, tái dùng nhiều kích cỡ |
| Tờ H, Tờ I (chợ, bà Hai, bong bóng "…"), Tờ J (ngõ có hòm thư), Tờ K (kho lương, chú Tào, hòm tràn) | B6, B13, B14 | Quầy chợ và kho thóc: tái dùng motif từ `scene.js` nếu có, nếu không dựng mới |
| Sơ đồ mặt mới: Cam thu nhỏ (nét mực chàm), lò rèn thu nhỏ, khung đỏ khoảng chờ, ổ khoá, ✗ khắc, mũi tên (một chiều, vòng, nét chấm), hòm thứ hai nét xanh | B7–B11 | Vẽ lại theo lưới safe zone; không dùng nguyên `engineering-frame.jpg` |
| Biểu tượng máy chủ (giá 3 ngăn, hai chấm đèn), khối "việc khác", hai làn thời gian | B12 | Tái dùng biểu tượng server từ ds02 |
| Hiệu ứng lật 2D mặt trước ↔ mặt sau | B7, B13 | Tái dùng từ tập 1–2 |
| Cartouche phụ đề, cartouche đỏ son, plaque, chip, plaque miễn trừ, ấn đỏ | toàn tập | Font OFL self-host (Alfa Slab One, Noto Serif, Noto Sans Mono); thử dấu `ặ ữ ỗ ợ ỷ ẫ` và glyph `≠` |
| Nhạc ~80s + SFX (mõ x1, woodblock, ấn đóng, giấy lật, giấy đặt/bay, bước chân gỗ, búa lò rèn, hòm "cộp", gió ruộng, nước bến, sáo thở dài) | toàn tập | Xem danh sách license bên dưới |

## Danh sách asset/sample cần ghi license (`assets/LICENSES.md`, chưa tồn tại)

Lấy khuôn từ `episodes/2026-002-ds02-nam-nguoi-dua-tin/assets/LICENSES.md`; ghi lại đúng nguồn và đường dẫn thực dùng khi dựng.

| Asset | Loại | Nguồn dự kiến | License dự kiến | Ghi chú |
|---|---|---|---|---|
| Đàn tranh, woodblock, gong nhỏ, trống tay | music (mẫu thu thật) | Versilian Community Sample Library (VCSL) | CC0 1.0 | như ds02 |
| Sáo (flute thay thế, **không phải sáo trúc thật**) | music (mẫu thu thật) | VSCO 2 CE (Versilian Studios) | CC0 1.0 | như ds02; mô tả trung thực trong LICENSES |
| **Mõ** (dùng đúng 1 lần ở 34.11s, lúc lật sang mặt sau) | sfx | `log_drum` VSCO 2 CE + woodblock VCSL chồng | CC0 1.0 | **Xấp xỉ**, không phải mõ Việt Nam thu thật; ghi đúng mốc 34.11s (ds02 LICENSES ghi 33.95s, cần để ý khi sao chép khuôn) |
| Foley: giấy lật/đặt/bay, ấn đóng, bước chân gỗ, búa lò rèn, hòm "cộp", gió ruộng/luỹ tre, nước bến, nét bút, ổ khoá "cạch", nhịp búa nhỏ | sfx | Tổng hợp bằng mã (`video/mix.py`, `core/audio/sfx.py`) | n/a (dự án; công thức phỏng theo demo MIT của Lemo-Opuscar) | Không dùng tiếng gà/tiếng người thu sẵn; không dùng tiếng ngáp thu sẵn |
| Nhạc nền ~80s | music | Sáng tác gốc từ các mẫu CC0 ở trên | CC0 mẫu + bản phối dự án | |
| Toàn bộ hình (giấy điệp, khối màu, nhân vật, hòm thư, ruộng, bến, lò rèn, kho lương, sơ đồ, ấn) | image | Vẽ bằng mã (`brand/styles/dong-ho/demo/`, `video/*.js`) | n/a (dự án) | engine `print.js` phỏng theo Lemo-Opuscar ukiyoe demo, MIT; không sao chép tranh Đông Hồ cụ thể |
| Alfa Slab One, Noto Serif | font | Google Fonts | SIL OFL 1.1 | tự lưu `fonts/` kèm OFL |
| Noto Sans Mono (chỉ thuật ngữ Anh mặt sau) | font | github.com/google/fonts (ofl/notosansmono) | SIL OFL 1.1 | tái dùng `video/fonts-mono/` của ds02 kèm `OFL-NotoSansMono.txt` |
| Lời đọc Thanh Bình | voice (TTS) | VieNeu-TTS v3 Turbo | Apache-2.0 theo trang mô hình; **còn mở** (dữ liệu huấn luyện, "personal use"), xem `series/dinh-sinh/voice.md` | Cần chốt trước khi đăng; nhãn AI do `publisher-prep` |

## Ghi chú cho motion-producer

- Mọi `start` lấy từ `vo.json`; frame = round(giây × 24). Đặt VO ở frame 0, đừng đổi tốc độ. Tổng **1931 frame**.
- Mũi tên, plaque, chip, tag sơ đồ đều là layer riêng để thay chữ EN; không bake chữ vào ảnh nền.
- Dùng đúng bản trong `cast.js`, không vẽ lại. Khăn đỏ của Cam và bác Thiết: phân biệt bằng cỡ/vị trí như đã nêu.
- B3: tờ giấy người nhận chỉ có nét ngang, không chữ thật (tránh chữ giả khó đọc, tránh lỗi fact-check "chữ trên hình").
- B8: ổ khoá chỉ biểu diễn "bị chặn khi chờ" ở nghĩa khái niệm của nhịp 8; không thêm chữ lock/mutex hay giải thích. B10: Bên nhận chỉ **mờ nhẹ vì bận**, không xám, không dấu ✗ (khác ô "ốm" của ds02, để không lẫn với health check). B11: hòm thứ hai chỉ là "đường trả lời riêng", không thêm chữ reply queue/callback (script không có; nguồn S1 chỉ nói "hàng đợi phản hồi" ở ghi chú fact-check).
- Kiểm thử trên điện thoại: xem preview trong khung UI TikTok/Reels/Shorts (phụ đề không bị che, phải/dưới trống).
- Không thêm lời đọc, thuật ngữ, con số hay nhãn kỹ thuật ngoài bảng biến. Nếu phát hiện ý kỹ thuật cần đổi → ghi vào "Vấn đề cần xử lý" và báo quay lại fact-check.

## Điểm chưa chắc / cần user hoặc lead xem

1. **Mốc con (≈) là ước theo âm tiết.** Cần forced alignment trước khi dựng, đặc biệt: ranh giới câu trong B2 ("Thư đã chia đều." / "Nhưng luật cũ…"), B4 (quote "Đợi rèn xong đã."), B6 (4 câu, 9.12s), B9 (4 câu, 8.08s), và vị trí đọc "synchronous", "message queue" (TTS đọc "message kiu"), "asynchronous", "decoupling".
2. **Mõ không nằm trong VO.** Script ghi "(tiếng mõ)" ở nhịp 7 nhưng VO không đọc. Storyboard thêm mõ như SFX ở 34.11 (trong gap 34.06–34.36) và lật 2D ôm lấy hai bên (co 33.86–34.14, mở 34.14–34.61), cùng mốc cách làm với ds02. Gap ngắn nên nhịp lật bắt đầu từ cuối B6 ("…kết quả ngay").
3. **Dừa và Mít ở B5 không được VO nêu.** VO chỉ nói Quýt chờ ngoài ruộng, Na chờ ở bến (Cam đã ở lò rèn từ B4). Storyboard để Dừa và Mít chờ ở cổng nhà (tái dùng Tờ A) — quyết định hình ảnh, không mâu thuẫn VO ("cả đội cùng thế"). Cần user đồng ý, hoặc thay bằng địa điểm khác (giếng, chợ).
4. **Ruộng và bến đò là bối cảnh mới** (bible §8 ghi "còn để dùng sau"). Cần dựng thêm; nếu bỏ ô Na/Quýt thì lệch VO, nên không bỏ.
5. **Dáng ngáp** (B1) là biến thể mới của đội đưa tin; chưa có trong `cast-sheet-3.jpg`. Cần thêm vào `cast.js`/`cast.md` và dựng lại tờ mẫu.
6. **Ổ khoá ở B8 (theo script).** Ổ khoá thường gợi khái niệm khác trong lập trình (lock/mutex); nhịp này nói "bị chặn khi chờ". Cân nhắc đổi thành hình "thanh chắn/barrier" nếu fact-checker thấy dễ nhầm. Không đổi khi chưa có xác nhận.
7. **Phụ đề giữ ngắn hơn quy tắc max(1.8s, nói + 0.6s):** `sub_b1a` (≈1.05s), `sub_b4a` (≈1.4s), `sub_b5a` (≈1.5s), `sub_b10b` (≈1.5s). Vì mẩu sau thay ngay; QA xác nhận đọc kịp. Cartouche B13 3 dòng (vượt "tối đa 2 dòng", 89 ký tự, không tách được thành hai mẩu mà giữ ý), giữ ≈4.4s.
8. **"Một điểm nhấn đỏ" ở mặt sau vs khăn đỏ của Cam** (Cam thu nhỏ) và khăn đỏ bác Thiết (lò rèn thu nhỏ): vẽ cả hai ở mực chàm, không tô đỏ. Nếu cần nhận diện Cam, chỉ chấm đỏ rất nhỏ ở khăn; user/QA xem thử.
9. **Cam đứng chờ ở B2/B4 và Cam thu nhỏ trên sơ đồ B7** là cùng nhân vật; khác biệt "đứng chờ" (B7) vs "chạy tiếp" (B9) thể hiện bằng dáng, không chữ.
10. **Glyph `≠`** trong `differs_label` chưa kiểm với Noto Serif/Alfa Slab trong font self-host; nếu thiếu, vẽ bằng hình (hai gạch + một gạch chéo) và để `differs_label` chỉ còn "Khác với làng: chờ không bằng đứng không" hoặc giữ chuỗi gốc, quyết cùng user.
11. **Lặp chữ giữa plaque và phụ đề** (B1 `hook_text`, B12 `differs_label`, B13 cartouche) theo đúng on-screen của script. Nếu rối khi xem thử, QA quyết bỏ một.
12. **Cỡ chữ plaque tiêu đề:** Alfa Slab 64px, chữ phụ/nhãn 44px; "MESSAGE QUEUE" và "SYNCHRONOUS" (11–13 ký tự hoa) phải vừa x 100–900 ở 64px (ước ≈600px); kiểm khi dựng.
13. **Chung với ds01–02:** cast chưa được user xem lại; 24 fps chưa xác nhận trên từng nền tảng; safe zone chưa xác minh với tài liệu nền tảng; nhãn AI TikTok chưa xác minh; chưa có chuyên gia kiểm tra bảng màu/chất liệu (bible §8). Đuôi 4.0s (miễn trừ + TTS) vẫn do user quyết (nếu bỏ dòng TTS trên video thì đuôi còn ~2.5s).
14. **Câu kết `OPINION`:** `closing_line` không có tiền tố "Theo mình…" (đúng như ds01–02, là câu kết series). Nếu dự án muốn đánh dấu rõ trên video, cần quyết cho cả series.

## Vấn đề cần xử lý (để quay lại script/fact-check hoặc người quyết)

Không sửa script/VO/fact-check. Chỉ ghi nhận:

1. **Không phát hiện mâu thuẫn thời gian** giữa `vo.json` và script: `start`/`duration` nối đúng (gap 0.3s), tổng 76.46s, 14 nhịp; chỉ cột thời điểm của script (92s) lệch ~15s so với VO thật, đã bỏ.
2. **Mõ:** script có "(tiếng mõ)" ở nhịp 7, VO không đọc. Xử lý bằng SFX như ds02, không cần sửa script. (Trùng điểm chưa chắc #2.)
3. **Nhịp 9 `tts_text` ≠ `text`:** VO đọc "message kiu" vì từ điển phát âm (`queue → kiu`, trạng thái `ear-ok`, ghi chú "cần nghe lại 'message queue'"). QA phải nghe lại; phụ đề dùng `text` ("message queue"). Nếu nghe không ổn, quay lại sửa `pronunciation.tsv` và tạo lại beat_09.wav (sẽ dịch mốc các nhịp sau, cần cập nhật lại lưới).
4. **Chỉ số âm tiết:** `script.vi.md` ghi ~331, `fact-check.md` ghi ~325 (re-check v2 ghi 331). Không ảnh hưởng dựng; nên thống nhất.
5. **Bà Hai ở B6 (nhịp "người gửi không biết kết quả ngay")** xuất hiện sớm hơn bảng "xuất hiện chính" bible §3 (tập 5–7…); cast.md vẫn cho phép. Không mâu thuẫn, chỉ để ý tính nhất quán với `outline.md` (chưa đối chiếu tập 5).
6. **Nhịp 8 / ổ khoá:** nếu fact-checker coi ổ khoá dễ gợi nhầm khái niệm lock, cần đề xuất hình thay thế (xem Điểm chưa chắc #6); đây là điểm hình ảnh chứ không phải sửa lời.
7. **Nhịp 12 "máy làm việc khác trong lúc đợi" (S4 nonblocking)** được vẽ bằng khối "việc khác" trong khoảng chờ: không nêu tên cơ chế (thread, async/await, callback); đúng mức script. Nếu muốn nêu tên cơ chế, phải quay lại script/fact-check.
8. **Hình hòm thứ hai (B11):** script chỉ nói "đường trả lời riêng", ghi chú fact-check nói "hàng đợi phản hồi" (S1). Storyboard vẽ "hòm thứ hai" không chữ; không khẳng định thêm. Nếu người xem hiểu là "luôn cần hàng đợi thứ hai", đó là suy diễn quá mức; cần fact-checker xem hình trong QA.

## Lịch sử sửa
- **v1 (2026-10-26)** — bản đầu theo `script.vi.md` v2, VO 76.46s (`vo.json`), đuôi 4.0s, tổng 1931 frame.
