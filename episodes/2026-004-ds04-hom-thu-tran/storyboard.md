# Storyboard — 2026-004-ds04-hom-thu-tran

- **Tập:** ds04 "Hòm thư tràn" · `script.vi.md` **v2** (fact-check `passed`, re-check v2). Chỉ bản **vi** (bản EN tạm dừng), nhưng mọi chữ vẫn là biến để sau này localize.
- **Công cụ chính:** `lemo-opuscar`, style `dong-ho` (`brand/styles/dong-ho/`), 1080×1920, **24 fps**. Lý do: giữ một style cho cả mùa (`docs/06-tooling.md`); series flagship / phim ngắn có phong cách nghệ thuật. Dùng lại engine và bộ nhân vật đã dựng (`demo/print.js`, `kit.js`, `cast.js`, `pages.js`), props của ds03 (`episodes/2026-003-ds03-dung-cho-o-ngo/video/props.js`: hòm thư gỗ, kho thóc, bến đò, quầy chợ), hiệu ứng lật 2D mặt trước ↔ mặt sau của ds01–03, sơ đồ mặt sau kiểu ds02/ds03 (giấy dó trơn, mực chàm, một điểm nhấn đỏ), biểu tượng server của ds02.
- **Thời lượng (v2: VO làm lại, nhịp 7 dài hơn 0.16s; mọi mốc của B8–B14 trong các bảng dưới đây cộng thêm +0.16s; VO 78.86s, tổng 82.86s = 1989 frame; số gốc v1 giữ nguyên bên dưới để đối chiếu):** VO thật **78.70s** (`assets/audio/vo.vi/vo.json`, Thanh Bình, gap 0.3s, 14 file `beat_XX.wav`) + đuôi 4.0s (ấn đỏ + dòng miễn trừ) = **82.70s → 1985 frame** (trong khoảng 30–90s). Cột "Thời điểm" của script (~92s) bị bỏ. Đã đối chiếu: `start + duration` từng nhịp + 0.3s = `start` nhịp sau; tổng 78.70 khớp.
- **Nhạc / SFX:** đàn tranh (mẫu thật, CC0), sáo (flute thay thế, không phải sáo trúc thật), woodblock, chiêng nhỏ, foley giấy/gỗ/mưa/sấm. **Mõ chỉ dùng một lần, lúc lật sang mặt sau (B7, 36.03s, trong gap 35.98–36.28)** (bible §8). Mọi tick/cộp/đập dùng woodblock hoặc foley, không dùng mõ. Không dùng nhạc có bản quyền; ghi license từng mẫu vào `assets/LICENSES.md` (chưa tồn tại; khuôn lấy từ ds02/ds03). Mix: nhạc thấp hơn VO ~8 dB, ambience ~4 dB, −14 LUFS, true peak ≤ −1 dBTP, `mux.sh` grain 0.
- **Giọng đọc:** TTS VieNeu-TTS v3 Turbo, Thanh Bình. Đặt VO tại 0.00s; **không** cắt hay giãn. Mọi mốc tính từ `start` trong `vo.json`. Script ghi "(tiếng mõ)" ở nhịp 7 nhưng VO **không** đọc, nên mõ là SFX thêm vào ở gap (xem B7). `tts_text` đọc khác `text` ở B7–B9 ("kiu bách-lốc", "bách-lốc", "bounded kiu"): phụ đề và chữ trên hình dùng `text` (viết đúng "queue backlog", "backlog", "bounded queue").
- **Nhãn bắt buộc:** dòng "làng hư cấu" + ghi chú TTS hiện ở đuôi (B15). Chân mô tả đầy đủ theo `series/dinh-sinh/publish-notes.md`; xác nhận 2026-10-26: được phép dùng licence TTS, ba nền tảng cho phép nội dung AI, vẫn bật khai báo AI và giữ dòng TTS.

## Quy ước dựng (giữ như ds01–03)

**Safe zone:** trên 250px, dưới 450px (chữ/khung chính không xuống dưới y=1470), phải 180px (không đặt gì quan trọng ở x>900), trái 60px. Cột chữ an toàn **x 100–900**.

```
y=0    ┌──────────────────────────────┐
       │ (UI nền tảng, bỏ trống)      │
y=250  ├──────────────────────────────┤
       │ PLAQUE TIÊU ĐỀ  y 260–420    │  1 chỗ cố định cho plaque đầu nhịp
y=450  │ TRANH / SƠ ĐỒ   y 450–1320   │  nhân vật, hòm, nhãn, cartouche đỏ
y=1320 │                              │
y=1340 │ PHỤ ĐỀ cartouche y 1340–1460 │  tâm ≤ y 1400, rộng ≤ 800
y=1470 ├──────────────────────────────┤
       │ (UI nền tảng, bỏ trống)      │
y=1920 └──────────────────────────────┘
```

- **Phụ đề cháy:** cartouche kem `#f4eed9`, viền đôi, ấn đỏ nhỏ bên trái, Noto Serif 600 **44px** (≈33 ký tự/dòng, tối đa 2 dòng). Chữ **nguyên văn `text`** trong `vo.json`, chỉ cắt ở dấu câu. In bằng reveal mask 0.3s, tắt bằng fade. Giữ ≥ max(1.8s, nói + 0.6s) khi đứng một mình; mẩu ngắn hơn được liệt kê ở "Điểm chưa chắc" #6.
- **Plaque đầu nhịp (`X — Y`)**: tên biến lưu cả chuỗi, tách ở " — ": phần đầu Alfa Slab One hoa 64px, phần sau Noto Serif 700 44px. Mỗi nhịp có plaque mới **thay** plaque cũ tại cùng chỗ (y 260–420). Ấn nhỏ "đóng" (scale 1.35→1 trong 0.2s) khi plaque đầu tiên của một cảnh hiện.
- **Chữ thuật ngữ trong plaque nhãn (mặt sau):** thuật ngữ tiếng Anh bằng Noto Sans Mono (OFL), giải nghĩa bằng Noto Serif 44px. Mọi chữ tối thiểu 44px.
- **Mốc con ("≈")** ước theo số âm tiết (`vo.json` chỉ có mốc theo nhịp). **Trước khi dựng: chạy forced alignment lên VO**, hoặc nghe và chỉnh tay. Mốc đầu/cuối nhịp là chính xác. Chỗ ước kém chắc: ranh giới câu trong B2, B4, B6, B11, B12 và vị trí đọc "queue backlog / bounded queue / backpressure / producer / consumer".
- **Chuyển cảnh nằm trong gap 0.3s** khi có thể.
- **Nhịp chuyển động:** nhân vật/thiên nhiên 8 fps (bước 3 frame), camera 24 fps, **mưa và nước 12 fps**. Phần lớn khung tĩnh, mỗi cảnh 1–2 chuyển động nhỏ, mỗi chuyển động "đọc" giữ ≥ ~1s.
- **Nhân vật tập này (đối chiếu `series/dinh-sinh/cast.md`):**
  - **Chú Tào (`chuTao`): mập tròn, gãi đầu, chùm chìa khoá, bao thóc. KHÔNG kính** (kính là của ông Lành; không dùng `ongLanh`). Chỉ dùng dáng đứng sẵn có; khi "ngồi đọc thư" (B3, B6) thì đứng **sau bàn đọc thư** che nửa thân dưới, không cần dáng ngồi mới.
  - **Quýt (khăn vàng, áo đen, chống nạnh) và Dừa (khăn xanh, bím tóc, áo đỏ)**: dùng dáng bình thường (`drawCourier('quyt'|'dua', …, 'run'|'hold'|'stand')`), **không** dùng dáng nằm ốm `quytLie` của ds02. Giữ khăn đúng màu. Dừa áo đỏ: không đứng cạnh `danQuaiThao` (yếm đỏ) trong cùng khung (B2 và B5/B6 tách nhịp, đã tránh).
  - **Cam không xuất hiện trong thân tập** (khăn đỏ tránh lẫn với yếm đỏ). Teaser B14 **có Cam** (đổi theo yêu cầu người dùng 2026-10-26, thay cho bản cũ "cố ý không có Cam"): Cam (`cam` trong `cast.js`, khăn đỏ, dáng `stand`, thu nhỏ) đứng trên bến đò dưới đèn lồng, trong quầng sáng vàng nhỏ; bóng tối phủ dần quanh Cam từ phải, không phải mảng đen che hết cảnh.
  - Người dân không tên: `danNonLa` (người đọc thư thêm, dân quay về), `danQuaiThao` (bà cụ B5, người đọc thư thêm B6). Không dùng bà Hai, bác Thiết, cụ Bá, ông Lành.
- **Không lồng chữ vào hình:** mọi chữ là biến (bảng cuối). Mũi tên, ✓ ✗, "…", tia sét, đồng hồ (mặt trơn, không số), vạch mực (không số), nét thư là **hình vẽ**. Con ấn chỉ có hình (mái nhà hai cột). Thư trong hòm chỉ có vài nét ngang, **không có chữ thật**. Hai ngoại lệ là chữ-biến đặt trên prop: `sign_text` ("khoan đã") trên biển tre và `old_letter_tag` ("hôm kia") trên nhãn buộc vào lá thư cũ.
- **Số liệu:** 1.000, "1 người đọc", "hai người đọc thêm" (=3 consumer, `×3`) là minh hoạ (`ASSUMPTION`). Không thêm số liệu, tên sản phẩm, ngưỡng nào khác lên hình. Vạch mực/đồng hồ không có số.
- **Lật sang mặt sau / về mặt trước:** lật phẳng 2D (co `scaleX` 1→0 rồi mở mặt sau phản chiếu, không phối cảnh), đúng STYLE §6 ("no 3D flips").
- **Mô-típ hình xuyên tập: mực dâng.** Mức thư trong hòm là nhân vật chính: B1 đầy ứ → B3 lưng lửng → B4 dâng → B5 tràn → B6 có ngăn đếm và vạch "đầy" → sơ đồ mặt sau dùng đúng cột thư đó (cột đỏ ở B7–B8). Cùng một hòm, cùng một chỗ trong khung, để người xem nhìn thấy "hòm = hàng đợi".

## Lưới thời gian (theo `vo.json`, frame = round(giây × 24))

| Nhịp | VO bắt đầu | VO kết thúc | Frame bắt đầu | Frame kết thúc | Giấy (script) |
|---|---|---|---|---|---|
| B1 | 0.00 | 2.88 | 0 | 69 | 0–3 |
| B2 | 3.18 | 11.26 | 76 | 270 | 3–11 |
| B3 | 11.56 | 14.20 | 277 | 341 | 11–16 |
| B4 | 14.50 | 19.54 | 348 | 469 | 16–24 |
| B5 | 19.84 | 25.76 | 476 | 618 | 24–32 |
| B6 | 26.06 | 35.98 | 625 | 864 | 32–47 |
| B7 | 36.28 | 40.76 | 871 | 978 | 47–53 |
| B8 | 41.06 | 47.30 | 985 | 1135 | 53–61 |
| B9 | 47.60 | 52.72 | 1142 | 1265 | 61–67 |
| B10 | 53.02 | 57.82 | 1272 | 1388 | 67–72 |
| B11 | 58.12 | 65.56 | 1395 | 1573 | 72–79 |
| B12 | 65.86 | 71.94 | 1581 | 1727 | 79–84 |
| B13 | 72.24 | 75.68 | 1734 | 1816 | 84–89 |
| B14 | 75.98 | 78.70 | 1824 | 1889 | 89–92 |
| B15 (đuôi, không VO) | 78.70 | 82.70 | 1889 | 1985 | — |

B1–B6 **mặt trước** (tranh làng, kho lương); B7–B12 **mặt sau** (Engineering, mực chàm); B13–B14 lại là mặt trước (B14 là tranh đêm); B15 giấy trắng + ấn. **Tổng 1985 frame** (82.70s).

## Các tờ tranh mặt trước (dùng lại giữa các nhịp)

Cố định ở mọi tờ: **kho lương bên trái** (mái, cửa kho, bao thóc; x 100–540), **hòm thư gỗ** trước kho trên cột thấp ở **x 600–780** (cùng chỗ trong khung ở B1–B6, B13), mặt trời/mưa ở góc phải-trên.

| Tờ | Dùng ở | Bố cục |
|---|---|---|
| **Tờ A** (hook, mưa) | B1 | Kho lương + hòm thư (đầy ứ, thư trào khỏi miệng, vài lá rơi) trước kho, **mưa 12 fps** (vệt xéo, không gradient), **vũng nước** dưới hòm (x 560–860, y 1080–1200) ở nền đất; thư rơi xuống vũng, ướt dần. Chú Tào nhỏ trong cửa kho (x≈300), gãi đầu — nối thẳng hình "Nhưng rồi…" của ds03 (Tờ K), có thêm mưa. |
| **Tờ B** (làng gửi thư) | B2 | Cùng bố cục kho + hòm; bên phải ngõ đất dẫn ra khung, **Dừa** (dáng `run`, thư cầm) và **Quýt** (dáng `hold`) lần lượt thả thư vào hòm; cửa kho mở: chú Tào sau bàn đọc thư, gãi đầu, lật thư vội (không kính). Thời tiết khô, nắng cao. |
| **Tờ C** (ngày thường) | B3 | Cận hơn: **hòm lưng lửng** (mức thư ≈ nửa hòm), chú Tào **sau bàn đọc thư** (bàn gỗ thấp) đọc thong thả, bên cạnh có chồng thư đã đọc gọn (vài tờ nằm ngang). Mặt trời cao, đứng im. Ấm trà nhỏ trên bàn (mô-típ có sẵn). |
| **Tờ D** (giáp hạt) | B4 | Hòm cao dần trên cột; **cọc đo mực** (tre có vạch khắc, không số) bên hòm; ba vòng mặt trời nhỏ ở góc trên đại diện ba ngày (hôm kia → hôm qua → hôm nay), mỗi lần sang ngày mực dâng một nấc; **lá thư cũ nằm dưới đáy** (nhìn thấy qua khe/miệng hòm) với nhãn buộc `old_letter_tag`. Chú Tào sau bàn, vẫn đọc nhưng chồng thư chưa đọc cao hơn. |
| **Tờ E** (phiên chợ, mưa) | B5 | Hòm **tràn**: thư nhô khỏi miệng, rơi xuống đất, **mưa 12 fps** làm nhoè mực (thư ướt = khối mực loang bằng mảng phẳng, hiện theo bước 12 fps, không blur). Bà cụ (`danQuaiThao`) cầm một lá thư nhoè, lắc đầu, quay đi (x≈180 → ra khung). Chú Tào nhỏ trong kho. |
| **Tờ F** (làng xoay xở) | B6, B13 | Hòm **có ngăn đếm** (hộp chia ô bằng vạch, không số; đầy ô thì hết chỗ) với **biển tre `sign_text`** treo trên cột; trong kho **ba bàn đọc thư** (chú Tào ở giữa, `danNonLa` và `danQuaiThao` hai bên, mỗi người một chồng thư). Ngoài hòm: dân (`danNonLa`) cầm thư quay về. |
| **Tờ N** (teaser đêm) | B14 | Bản in đêm (**alternate impression**): nền xanh (teal), chợ với quầy mái và **đèn dầu** (vàng, nhấp 8 fps) + đèn lồng đỏ; đường đất chạy ra **bến đò** (prop ds03) ở góc phải-dưới, trống, **không có ai**; khối đen/teal phẳng "bóng tối" phủ dần từ phải (3 nấc 8 fps) lên đường ra bến. |

## Beats

Cột "Thời gian" = mốc VO thật. "Biến" là khoá trong bảng biến cuối file.

### Mặt trước

| Beat | Thời gian | Visual | Chuyển động / camera | Text overlay (biến) | Vị trí | Âm thanh |
|---|---|---|---|---|---|---|
| **B1 hook** | 0.00–2.88 | **Tờ A.** Hòm thư đầy ứ trước kho lương, thư trào khỏi miệng hòm, vài lá rơi vào vũng nước; mưa. | Khung 0 đã có nét đen; khối màu vào khớp 0.0–0.7s. Đẩy chậm 100→105%. Mưa 12 fps. ≈1.2–2.4 hai lá thư lần lượt rơi khỏi miệng hòm xuống vũng (8 fps), vòng sóng nước. Chú Tào gãi đầu 8 fps. | Plaque `hook_text` rơi vào ≈0.3 (2 dòng nếu cần), ấn đóng ≈0.6. Phụ đề `sub_b1a` 0.00–1.45, `sub_b1b` 1.45–3.10 | Plaque y 260–420; hòm x 600–780, y 800–1100 | Mở im lặng 0.0–0.15s rồi một nốt đàn tranh; mưa nhẹ; giấy quét khi khối màu vào; ấn đóng thump thấp; thư rơi vũng: "tách" nước nhỏ ×2 (≈1.5, 2.1). |
| **B2** | 3.18–11.26 | **Tờ B.** Dừa chạy tới thả thư, rồi Quýt; thư vào hòm; chú Tào trong kho lật thư vội, gãi đầu; hòm hơi đầy. | Trượt phải→trái ngắn 0.25s ở gap 2.88–3.18 từ Tờ A (khô ráo, nắng). Khoá khung, đẩy chậm 100→104%. ≈5.6–6.6 Dừa chạy vào và thả (8 fps) ; ≈7.0–8.0 Quýt thả; ≈8.5–9.8 thư tới liên tục (lá thứ ba, thứ tư nhô ở khe); ≈10.4–11.2 chú Tào lật thư vội, gãi đầu. | Cartouche tiêu đề: dòng 1 `village_name` in ≈3.3; dòng 2 `village_stats` in ≈4.6 (lúc "một nghìn người"). Phụ đề `sub_b2a` 3.18–5.40, `sub_b2b` 5.40–6.75, `sub_b2c` 6.75–10.25, `sub_b2d` 10.25–11.50 | Cartouche y 260–420 (dòng 1 Alfa 64, dòng 2 Serif 44, rộng ≤ 800); hòm x 600–780; Dừa/Quýt x 800–900 chạy vào | Gió luỹ tre + gà xa rất nhỏ; đàn tranh ostinato nhẹ; woodblock tách khi mỗi mảng chữ in; thư bỏ vào hòm: giấy khẽ, "cộp" gỗ nhẹ ×2. |
| **B3** | 11.56–14.20 | **Tờ C.** Hòm lưng lửng; chú Tào sau bàn đọc từng lá, gạt sang chồng đã đọc. Nhịp thong thả. | Trượt phải→trái ngắn 0.25s ở gap 11.26–11.56. Khoá khung. Chú Tào lật thư từng nhịp ~0.9s (8 fps), chồng đã đọc tăng 1 tờ ≈12.8. Hòm giữ nguyên mức. Mặt trời đứng im. | Plaque `head_normal` thay cartouche ≈11.65. Phụ đề `sub_b3` 11.56–14.45 (2 dòng) | Plaque y 260–420; hòm lưng lửng x 600–780; bàn x 280–560, y 900–1000 | Nhịp nhẹ ấm; giấy lật đều ×3 (≈12.0, 12.9, 13.7); đàn tranh một giai điệu chậm. |
| **B4** | 14.50–19.54 | **Tờ D.** Ba ngày liền: hòm dâng từng nấc, vạch mực trên cọc đo dâng theo; dưới đáy hòm, lá thư cũ có nhãn `old_letter_tag`; chú Tào đọc mà chồng chưa đọc vẫn cao. | Trượt phải→trái ngắn 0.25s ở gap 14.20–14.50. Khoá khung, đẩy chậm 100→103%. Ba vòng mặt trời nhỏ (ngày 1→3) sáng lần lượt ≈15.4, 16.6, 17.6; mỗi lần mức hòm và vạch mực dâng một nấc (8 fps, ≈0.4s/nấc). ≈17.9–19.3 camera nghiêng nhẹ xuống đáy hòm; nhãn `old_letter_tag` in ≈18.1 (lúc "hôm kia"); giữ ≥1.2s. | Plaque `head_gap` thay `head_normal` ≈14.6. Phụ đề `sub_b4a` 14.50–17.00, `sub_b4b` 17.00–19.75 | Plaque y 260–420; hòm x 600–780, y 780–1120; cọc đo x 800; nhãn gần đáy hòm y≈1060 | Thư dồn: giấy đặt khẽ dồn nhịp hơn; đàn tranh hơi căng; woodblock tách mỗi nấc dâng. |
| **B5** | 19.84–25.76 | **Tờ E.** Phiên chợ: hòm tràn, thư rơi xuống đất, mưa làm nhoè mực; một bà cụ cầm lá thư đã nhoè, lắc đầu, bỏ về. | Trượt phải→trái ngắn 0.25s ở gap 19.54–19.84. Mưa 12 fps vào ≈20.0. ≈20.2–21.0 thư nhô khỏi miệng, ≈21.3–22.8 thư rơi, ngã xuống đất, mực loang theo bước 12 fps; ≈23.4–25.0 bà cụ lắc đầu (nghiêng nhẹ ±3° 8 fps, flag #5) rồi quay đi ra khỏi khung. Giữ 0.6s cuối. | Plaque `head_overflow` thay ≈19.95. Phụ đề `sub_b5a` 19.84–21.20, `sub_b5b` 21.20–23.40, `sub_b5c` 23.40–26.00 | Plaque y 260–420; hòm x 600–780; bà cụ x 200–400, y 800–1250 | Mưa dày hơn; giấy ướt: "bẹt" nhẹ; woodblock tách cho mỗi tờ rơi; đàn tranh một nốt thấp ngân khi bà cụ quay đi. |
| **B6** | 26.06–35.98 | **Tờ F.** Cùng khung: hòm được thay bằng hòm **có ngăn đếm**; khi ngăn đầy, **biển tre `sign_text`** treo lên cột; dân cầm thư quay về; hai người bước vào kho ngồi hai bên chú Tào đọc thư; cuối nhịp giữ tableau, hai khối vàng nhấp nhẹ báo "cái giá" (xem dưới). | Trượt phải→trái ngắn 0.25s ở gap 25.76–26.06 (mưa tạnh, nắng). Khoá khung, đẩy chậm 100→103%. Chi tiết 4 việc bên dưới. | Plaque `head_box` thay ≈26.15. Phụ đề `sub_b6a` 26.06–29.08, `sub_b6b` 29.08–30.59, `sub_b6c` 30.59–32.96, `sub_b6d` 32.96–36.15 | Plaque y 260–420 (sub-line ≤ 33 ký tự); tranh y 450–1320 | Đàn tranh dịu hơn; đóng hòm: gỗ "cộp"; biển treo: tre "cạch"; hai người ngồi: ghế gỗ khẽ; **không có mõ** ở B6. |

**Chi tiết B6 (mốc ≈, chuẩn hoá bằng forced alignment):**
- **26.06–29.08 "Làng đóng hòm có ngăn đếm: đầy rồi thì treo biển 'khoan đã'"** — hòm có ngăn in lần lượt (≈26.4); thư vào lấp từng ngăn (≈27.4–28.2, 8 fps); khi ô cuối đầy ≈28.4, biển tre trượt xuống treo trên cột (≈28.5), `sign_text` in (≈28.7).
- **29.08–30.59 "người gửi giữ thư lại mai gửi."** — dân (`danNonLa`) cầm thư tới, thấy biển, ôm thư lại, quay lưng đi về (≈29.3–30.4). Mặt trời không dịch.
- **30.59–32.96 "Kho gọi thêm hai người cùng chú Tào đọc thư."** — hai người (`danNonLa`, `danQuaiThao`) bước vào kho từ phải, ngồi sau hai bàn thêm hai bên chú Tào (≈31.2–31.8); ba người cùng đọc (lật thư 8 fps, so le).
- **32.96–35.98 "Cái giá: người gửi phải chậm lại, và kho tốn thêm người."** — giữ tableau. ≈33.4 khối vàng phẳng nhấp (8 fps) quanh người dân ôm thư đứng ngoài biển (= "người gửi chậm lại") ≈34.4 khối vàng thứ hai quanh hai bàn thêm (= "kho tốn thêm người"). Mỗi khối giữ ≥1.2s. Không chữ thêm.

### Mặt sau (Engineering)

B7–B12 là **một tờ mặt sau**, sơ đồ đổi dần theo khái niệm. Giấy dó trơn, ấm, sợi dài, không điệp; hình mặt trước (Tờ F) mờ xuyên qua (~8% multiply, phản chiếu); nét đen + xanh, **một điểm nhấn đỏ duy nhất tại mỗi thời điểm**. Dịch vào safe zone, không dùng nguyên `engineering-frame.jpg`.

```
y 260-420   [ plaque: QUEUE BACKLOG — việc tồn đọng ]  (chỉ B7; B8-B12 để trống/dùng sơ đồ lên tới y 450)
y 450-1070  Bên gửi (x 100-260)     HÒM THƯ ĐỎ (x 380-560)     Bên đọc/consumer (x 620-900)
y 1100-1320 Plaque nhãn: MỘT plaque mỗi lần (bounded queue / backpressure / differs …)
y 1340-1460 Phụ đề
```

```mermaid
flowchart LR
  subgraph B7_B8[Hàng đợi + backlog]
    P1["Bên gửi (vào TO)"] ==>|"arrival"| Q1["Hòm thư (hộp ĐỎ) + cột tồn đọng"]
    Q1 -->|"ra nhỏ"| C1["Bên đọc"]
    Q1 -.- K1["đồng hồ quay nhanh"]
  end
  subgraph B9[Bounded queue]
    P2["Bên gửi"] --> Q2["Hòm có vạch 'đầy' (ĐỎ)"]
    Q2 -- "message mới bật ra + ✗" --> P2
  end
  subgraph B10[Backpressure]
    Q3["Hòm + biển tre"] -- "mũi tên chàm NGƯỢC" --> P3["Bên gửi chậm lại"]
  end
  subgraph B11[Producer / consumer]
    P4["producer"] --> Q4["queue (ĐỎ)"]
    Q4 --> C2["consumer ×3"]
    C2 --> K2["kho lương (phía sau)"]
  end
  subgraph B12[Khác với làng]
    S["Máy chủ: hòm trong máy, khô ráo"] -- "sét đánh" --> L["Message tan biến"]
  end
```

Không quá 6 khối mỗi khung. Không ghi số trên sơ đồ ngoài `×3`. Người đưa tin/kho thu nhỏ vẽ **nét mực chàm (không tô màu)** để điểm nhấn đỏ duy nhất là hòm/cột/vạch.

| Beat | Thời gian | Visual | Chuyển động / camera | Text overlay (biến) | Vị trí | Âm thanh |
|---|---|---|---|---|---|---|
| **B7** | 36.28–40.76 | Tờ F **lật** sang mặt sau (mờ xuyên qua). Hòm thư thu nhỏ thành biểu tượng hàng đợi (hộp có khe, nét chàm + hộp ĐỎ); thư dồn thành cột trong và trên hòm; cột "tồn đọng" (dấu ngoặc cao bên cạnh chồng thư) tô đỏ. | **Mõ ở 36.03** (trong gap). Lật 2D: mặt trước co `scaleX` về 0 trong 35.78–36.06, mặt sau mở 36.06–36.53. Khung khoá. Plaque `backlog_title` rơi ≈36.45, ấn đóng ≈36.8. Hòm in 36.6–37.4 (lúc "Trong hệ thống, hòm thư là hàng đợi"). Thư dồn vào hòm và chồng lên ≈38.3–39.5 (8 fps). Dấu ngoặc đỏ in ≈39.4 (lúc "phần việc tồn đọng"), giữ ≥1.2s. | `backlog_title` (+ phần sau " — "). Phụ đề `sub_b7a` 36.28–38.05, `sub_b7b` 38.05–40.95 | Plaque y 260–420; hòm x 380–560, y 640–900; dấu ngoặc đỏ x 600–640 | Mõ (gỗ khô, 1 tiếng); giấy lật; ấn đóng; đàn tranh ngừng 0.3s rồi vào nốt nghiêm hơn ("giải thích thẳng"); woodblock tách mỗi mảng in; thư dồn: giấy đặt nhanh dần. |
| **B8** | 41.06–47.30 | Cùng hòm. Hai mũi tên: **vào TO** (từ trái, dày) và **ra nhỏ** (sang phải, mảnh); cột tồn đọng cao dần theo 3 nấc; **đồng hồ** (mặt tròn, kim, không số) ở góc trên-phải quay nhanh. | ≈41.2 hòm nhấp nhẹ một lần (lúc "chỗ chờ"). Mũi tên vào in ≈42.5, mũi tên ra ≈43.2 (lúc "việc đến nhanh hơn việc được xử lý"). Plaque nhãn in ≈44.2 (lúc "mãi"). Cột tồn đọng dâng 3 nấc ≈44.9, 45.7, 46.5 (8 fps); đồng hồ quay từ ≈45.0 (kim 8 fps, ~1 vòng/0.8s). Giữ ≥1.0s. | Plaque nhãn: `rate_term` (monospace) + `rate_gloss`; mũi tên giữa hai dòng là hình vẽ. Phụ đề `sub_b8a` 41.06–42.40, `sub_b8b` 42.40–44.70, `sub_b8c` 44.70–47.50 | Plaque nhãn y 1110–1260 (`rate_term` ≈ 790px, vừa x 100–900); hòm x 380–560; đồng hồ x 700–860, y 480–620 | Woodblock tick đều; nhạc hơi căng; kim đồng hồ: tick gỗ nhanh dần; mũi tên in: giấy quét. |
| **B9** | 47.60–52.72 | Wash đổi sơ đồ (gap 47.30–47.60): bỏ đồng hồ và mũi tên ra. Hòm có **vạch "đầy" đỏ** ngang miệng. Một message mới bay tới, chạm miệng rồi **bật ngược**, kèm ✗ nhỏ; thư trong hòm không dâng thêm. | ≈48.0 plaque nhãn in (lúc "bounded queue"). ≈48.4 vạch đầy đỏ in. ≈49.9–50.6 thư mới bay vào (8 fps); ≈50.6–51.4 bật ngược theo cung; ≈51.2 ✗ khắc; giữ hòm ngang vạch ≈51.4–52.7 (lúc "thay vì để tồn đọng mãi"). | Plaque nhãn: `bounded_term` + `bounded_gloss`. Phụ đề `sub_b9a` 47.60–49.60, `sub_b9b` 49.60–52.95 | Plaque nhãn y 1110–1260; hòm x 380–560, y 640–900; vạch đầy y≈660 | Woodblock tách khi vạch in; "bộp" gỗ nhẹ khi thư bật; ✗ woodblock đục; đàn tranh nốt chọn. |
| **B10** | 53.02–57.82 | Cùng hòm; **biển tre `sign_text` treo trên hòm**. **Mũi tên chàm ngược** từ hòm về **Bên gửi** (người thu nhỏ); Bên gửi lùi chậm lại; một lá thư thứ ba bị chặn ở giữa đường (✗) = "bị từ chối bớt". | ≈53.4 biển in (lúc "Biển khoan đã"). ≈54.2 plaque nhãn in (lúc "backpressure"). ≈55.0–55.8 mũi tên ngược in (lúc "đẩy ngược lại"). ≈56.0–57.2 Bên gửi lùi chậm (8 fps, mỗi bước 4 px). ≈57.0 lá thư thứ ba bị ✗ (lúc "bị từ chối bớt"). Giữ 0.8s. | `sign_text` trên biển; plaque nhãn: `bp_term` + `bp_gloss`; tag `sender_label` ≈53.6. Phụ đề `sub_b10a` 53.02–55.85, `sub_b10b` 55.85–58.05 | Plaque nhãn y 1110–1260; Bên gửi x 100–260; hòm x 380–560; biển x 400–540, y 540–620 (`sign_text` 44px) | Biển treo: tre "cạch"; mũi tên ngược: giấy quét ngược; ✗ woodblock đục; nhạc hơi thấp xuống. |
| **B11** | 58.12–65.56 | Cùng hòm. Từ trái sang phải: **producer** (người thu nhỏ) → **hòm (đỏ)** → **ba consumer** (người đọc thư thu nhỏ) xếp hàng ngang x 560–880, y 640–760; dưới họ là **kho lương thu nhỏ** (y 860–1030) với ba mũi tên từ ba consumer chụm vào kho. | ≈58.6–59.4 tag `producer_tag` + producer in (lúc "Người gửi là producer"); ≈59.9–60.7 consumer đầu + `consumer_tag` (lúc "người đọc là consumer"); ≈61.4, 61.9 hai consumer nữa in cùng `consumer_count` (lúc "Thêm consumer"); ≈62.6–63.6 cột thư trong hòm thấp xuống (lúc "xử lý nhanh hơn"); ≈64.0 kho in + ba mũi tên (lúc "miễn là chỗ phía sau chịu nổi"); ≈64.6–65.5 kho rung nhẹ (±3 px, 8 fps). | `producer_tag`, `consumer_tag` (monospace), `consumer_count` (×3). Phụ đề `sub_b11a` 58.12–60.93, `sub_b11b` 60.93–63.95, `sub_b11c` 63.95–65.95 | Producer x 100–260; hòm x 330–490; consumer x 560–880, y 640–760; kho x 600–840, y 860–1030; không đặt gì x>900 | Woodblock tách mỗi mảng in; giấy lật nhịp nhanh khi thêm consumer; kho rung: bao thóc "phịch" khẽ; đàn tranh dừng nốt cuối nhạt. |
| **B12** | 65.86–71.94 | Wash đổi sang sơ đồ **máy chủ** (giá 3 ngăn, hai chấm đèn, từ ds02) chứa hòm thư thu nhỏ bên trong. Mưa vẽ chạm mái máy và **không vào được** (thư khô). Sau đó **tia sét đỏ** đánh vào máy; thư trong hòm tan biến từng lá. | ≈65.9 plaque `differs_label` in (giữ hết nhịp). ≈66.2–68.4 mưa 12 fps dừng ở mái máy, thư bên trong đứng yên. ≈68.6–69.4 sét đánh (2 frame sáng, mảng đỏ zigzag). ≈69.6–71.0 từng lá thư tan (thư → ba chấm → mất, 8 fps). Giữ 0.5s trước lật. | `differs_label`. Phụ đề `sub_b12a` 65.86–68.59, `sub_b12b` 68.59–72.15 | Plaque y 1100–1290 (2 dòng, x 100–900); máy x 330–670, y 470–900 (không dưới 1070) | Mõ **không** dùng; mưa nhẹ; sấm xa một tiếng ≈68.7; thư tan: giấy khẽ ×3; cuối nhịp ngưng nhạc ≈71.6 để chuẩn bị lật lại. |

### Quay lại mặt trước

| Beat | Thời gian | Visual | Chuyển động / camera | Text overlay (biến) | Vị trí | Âm thanh |
|---|---|---|---|---|---|---|
| **B13** | 72.24–75.68 | **Tờ F.** Hòm có biển tre, ba người đọc thư trong kho (chú Tào, `danNonLa`, `danQuaiThao`); dân cầm thư xếp hàng gọn ngoài hòm; con ấn đỏ đóng ở góc tranh. | Lật ngược 2D: co `scaleX` mặt sau trong 71.67–71.97 (lúc VO B12 còn nói "mất message"), mở mặt trước 71.97–72.47. Khoá khung. Cartouche đỏ son: câu 1 in ≈72.34, câu 2 in ≈74.05. Ấn đóng ≈74.35 (scale 1.35→1) ở góc tranh trái-trên. Ba người đọc lật thư 8 fps. | `closing_line` cartouche đỏ son 44px (2 dòng), làm **phụ đề thay thế** cho nhịp này, hiện 72.24–75.95 | Cartouche y 1210–1400, x 100–900; ấn x≈180, y≈330 | Đàn tranh giai điệu đầy; ấn đóng thump + giấy dính; sáo kéo dài. |
| **B14 teaser** | 75.98–78.70 (v2: 76.14–78.86) | **Tờ N (đêm, bản in thứ hai nền chàm).** Dùng lại đúng khung "Na ở bến đò" của ds03 B5 (khung đôi, cầu ván trên 3 cọc, nước, đò nhỏ, nhân vật đứng quay mặt ra nước; camera đẩy 100→103%), phóng 2.2× để chiếm tờ, **Cam thay Na** (khăn đỏ, dáng `stand`). Trời tối diễn bằng **trăng khuyết** thay vòng mặt trời; nước là giấy trắng gợn mực; đò đỏ; đèn lồng đỏ trên cột cuối cầu, quầng sáng vàng quanh Cam thu nhỏ theo 3 nấc (thay khối bóng tối đen). Chuyển B13→B14 trượt 0.6s (75.72–76.32). Không còn quầy chợ/đèn dầu. | Trượt phải→trái 0.6s. Nước 12 fps. Đẩy chậm 100→103%. Quầng đèn nhỏ dần ≈76.96, 77.86, 78.36 | `next_ep` ≈76.32. Phụ đề `sub_b14` 76.14–79.06 (2 dòng) | Plaque y 260–420; khung nhìn x 100–900, y 734–1262 | Nhạc hẫng: sáo kết ở nốt chưa giải; dế thưa; thud nhỏ mỗi nấc. |
| **B15 đuôi** | 78.70–82.70 | Tranh rửa về giấy trắng, chỉ còn con ấn đỏ giữa khung, kèm plaque nhỏ miễn trừ. | 78.70–79.37 tranh "rút" về giấy (wash back). 79.37–79.77 ấn đóng giữa khung. 79.77–82.70 giữ tĩnh; nhạc tắt dần, im lặng 82.22–82.70. | `disclaimer_fiction` và `disclaimer_tts` — hai dòng trong một plaque nhỏ, 44px, giữ ≥ 3.0s (79.67–82.70) | Ấn y≈760; plaque y 950–1130, x 100–900 | Một nốt đàn tranh ngân; sau đó im lặng hoàn toàn (cả đuôi hồi âm). |

## Phụ đề: nguyên văn từng mẩu

Nguyên văn lấy từ `text` trong `vo.json`, chỉ cắt ở dấu câu. Mốc ≈ ước theo âm tiết; chuẩn hoá bằng căn chỉnh từ trước khi dựng. Ghép các mẩu trong một nhịp phải ra đúng `text` của nhịp đó.

| Id | ≈ Bắt đầu–kết thúc (s) | Nội dung |
|---|---|---|
| `sub_b1a` | 0.00–1.45 | Hòm thư kho lương đầy ứ. |
| `sub_b1b` | 1.45–3.10 | Thư rơi xuống đất, ướt mưa. |
| `sub_b2a` | 3.18–5.40 | Làng Đình Sinh, năm ấy có một nghìn người. |
| `sub_b2b` | 5.40–6.75 | Nhà nào cũng có hòm thư. |
| `sub_b2c` | 6.75–10.25 | Thư xin gạo, đổi thóc của cả làng đều bỏ vào hòm kho lương. |
| `sub_b2d` | 10.25–11.50 | Một mình chú Tào đọc. |
| `sub_b3` | 11.56–14.45 | Ngày thường: thư đến bao nhiêu, chú đọc hết bấy nhiêu. |
| `sub_b4a` | 14.50–17.00 | Mùa giáp hạt: thư đến nhanh hơn chú đọc. |
| `sub_b4b` | 17.00–19.75 | Hòm đầy dần. Sáng nay vẫn còn thư từ hôm kia. |
| `sub_b5a` | 19.84–21.20 | Phiên chợ: hòm tràn. |
| `sub_b5b` | 21.20–23.40 | Thư rơi xuống đất, mưa làm nhoè mực. |
| `sub_b5c` | 23.40–26.00 | Có lá, đến lượt đọc thì người gửi đã thôi cần. |
| `sub_b6a` | 26.06–29.08 | Làng đóng hòm có ngăn đếm: đầy rồi thì treo biển "khoan đã", |
| `sub_b6b` | 29.08–30.59 | người gửi giữ thư lại mai gửi. |
| `sub_b6c` | 30.59–32.96 | Kho gọi thêm hai người cùng chú Tào đọc thư. |
| `sub_b6d` | 32.96–36.15 | Cái giá: người gửi phải chậm lại, và kho tốn thêm người. |
| `sub_b7a` | 36.28–38.05 | Trong hệ thống, hòm thư là hàng đợi. |
| `sub_b7b` | 38.05–40.95 | Thư dồn trong hòm là queue backlog — phần việc tồn đọng. |
| `sub_b8a` | 41.06–42.40 | Hàng đợi chỉ là chỗ chờ. |
| `sub_b8b` | 42.40–44.70 | Nếu việc đến nhanh hơn việc được xử lý mãi, |
| `sub_b8c` | 44.70–47.50 | backlog cứ dài ra, và thời gian chờ tăng theo. |
| `sub_b9a` | 47.60–49.60 | Hòm có giới hạn là bounded queue: |
| `sub_b9b` | 49.60–52.95 | đầy thì thường từ chối việc mới, thay vì để tồn đọng mãi. |
| `sub_b10a` | 53.02–55.85 | Biển "khoan đã" là backpressure: bên nhận đẩy ngược lại, |
| `sub_b10b` | 55.85–58.05 | để bên gửi chậm lại hoặc bị từ chối bớt. |
| `sub_b11a` | 58.12–60.93 | Người gửi là producer, người đọc là consumer. |
| `sub_b11b` | 60.93–63.95 | Thêm consumer cùng đọc một hàng đợi thì xử lý nhanh hơn — |
| `sub_b11c` | 63.95–65.95 | miễn là chỗ phía sau chịu nổi. |
| `sub_b12a` | 65.86–68.59 | Khác với làng ở chỗ: hàng đợi trong máy không ướt mưa. |
| `sub_b12b` | 68.59–72.15 | Nhưng nếu không được lưu bền, máy sập vẫn có thể làm mất message. |
| B13 | 72.24–75.95 | thay bằng cartouche đỏ son `closing_line` (cùng nguyên văn: "Hòm thư không làm việc thay ai. Nó chỉ cho việc một chỗ để chờ.") |
| `sub_b14` | 75.98–78.90 | Nhưng rồi… Cam đi xóm Bến, trời tối mà chưa về. (2 dòng: "Nhưng rồi… Cam đi xóm Bến," / "trời tối mà chưa về.") |

## Bảng biến chữ (tái dùng cho bản EN, tạm dừng)

Thuật ngữ giữ nguyên chính tả gốc trong mọi ngôn ngữ. Đặt vào `captions/` hoặc file i18n của tập. Chuỗi có " — " tách thành tiêu đề + dòng phụ. Mũi tên, ✗, "…", sét, đồng hồ vẽ bằng hình.

| Khoá | Giá trị VI | Ghi chú |
|---|---|---|
| `hook_text` | Hòm thư tràn | Alfa Slab hoa; `ASSUMPTION` (tên tập) |
| `village_name` | Làng Đình Sinh | cartouche B2 dòng 1 |
| `village_stats` | 1.000 người · 1 người đọc thư | dấu chấm ngăn nghìn (EN: 1,000); `ASSUMPTION` |
| `head_normal` | Ngày thường — hòm vơi | |
| `head_gap` | Giáp hạt — thư đến nhanh hơn đọc | |
| `head_overflow` | Phiên chợ — hòm tràn, thư hỏng | |
| `head_box` | Hòm có giới hạn — biển "khoan đã", thêm người đọc | script dùng dấu "·"; đổi thành " — " để khớp quy ước plaque (cùng ý, cùng chữ) |
| `old_letter_tag` | hôm kia | nhãn buộc vào lá thư cũ (B4) |
| `sign_text` | khoan đã | chữ trên biển tre (B6, B10, B13) |
| `backlog_title` | QUEUE BACKLOG — việc tồn đọng | giữ nguyên EN phần đầu; script dùng "·" |
| `rate_term` / `rate_gloss` | `arrival rate > processing rate` / hàng đợi dài mãi | term monospace 44px; mũi tên giữa hai dòng vẽ bằng hình |
| `bounded_term` / `bounded_gloss` | bounded queue / = hàng đợi có giới hạn | |
| `bp_term` / `bp_gloss` | backpressure / = đẩy ngược để bên gửi chậm lại | |
| `sender_label` | Bên gửi | |
| `producer_tag` / `consumer_tag` | producer / consumer | monospace |
| `consumer_count` | ×3 | `ASSUMPTION` (chú Tào + hai người đọc thêm) |
| `differs_label` | Khác với làng: không ướt mưa — nhưng vẫn có thể mất | 2 dòng |
| `closing_line` | Hòm thư không làm việc thay ai. Nó chỉ cho việc một chỗ để chờ. | cartouche đỏ son; nhãn `OPINION` trong script (câu kết series, đúng về kỹ thuật) |
| `next_ep` | Tập sau: Chờ đến bao giờ? | "Tập sau:" là phần đầu |
| `disclaimer_fiction` | Làng Đình Sinh là làng hư cấu. | theo `publish-notes.md` |
| `disclaimer_tts` | Giọng đọc được tạo bằng TTS. | |
| `sub_*` | xem bảng phụ đề | đồng bộ với `vo.json` (`text`) |

## Nhân vật và prop dùng

**Nhân vật (`cast.js`):** `chuTao` (B1–B6, B13; **không kính**), `dua`, `quyt` (B2), `danNonLa` (B6, B13), `danQuaiThao` (B5 bà cụ, B6, B13). Không dùng: `cam` (cố ý vắng), `ongLanh`, `baHai`, `bacThiet`, `cuBa`, `ongCong`, `anhTuan`, `thayPhuc`, `nguoiLa`. Không gắn tên chữ lên hình. Đã đối chiếu `series/dinh-sinh/cast.md`.

## Asset cần dựng (ngoài cast đã có)

| Asset | Dùng ở | Ghi chú |
|---|---|---|
| Hòm thư gỗ + kho thóc | B1–B6, B13, B7 (thu nhỏ) | **Đã có** trong `episodes/2026-003-ds03-dung-cho-o-ngo/video/props.js` (chưa đưa vào `cast.js`/`props` chung). Cần thêm tham số **mức thư** (vơi/lưng/dâng/đầy ứ/tràn), **ngăn đếm**, cột thấp |
| Biển tre `sign_text` + cọc đo mực (vạch, không số) | B4, B6, B10, B13 | **Mới** |
| Bàn đọc thư thấp (che nửa thân dưới chú Tào/người đọc) + chồng thư | B2–B6, B13 | **Mới** (thay cho dáng ngồi) |
| Mưa 12 fps + vũng nước + sóng nước | B1, B5, B12 | **Mới** (STYLE cho phép 12 fps) |
| Thư ướt / mực loang (mảng phẳng theo bước) | B5 | **Mới** |
| Nhãn buộc `old_letter_tag` (dây + mảnh giấy) | B4 | **Mới** |
| Bà cụ lắc đầu (nghiêng ±3° hoặc 2 khung) | B5 | Dùng biến đổi bằng `at()`; không thêm dáng vào `cast.js` |
| Đèn dầu + đèn lồng đỏ, chợ đêm (alternate impression), khối "bóng tối" | B14 | Quầy chợ + bến đò có sẵn ở ds03 `props.js`; đèn dầu **mới** |
| Sơ đồ mặt sau: người đưa tin thu nhỏ (nét chàm), hòm thu nhỏ, cột tồn đọng, đồng hồ trơn, vạch "đầy", ✗, mũi tên (dày/mảnh/ngược), người đọc thư thu nhỏ ×3, kho thu nhỏ, tia sét | B7–B12 | Vẽ mới trên lưới safe zone; ✗ và mũi tên tái dùng từ ds03 |
| Biểu tượng máy chủ (giá 3 ngăn, hai chấm đèn) | B12 | Tái dùng từ ds02 |
| Hiệu ứng lật 2D, cartouche phụ đề, cartouche đỏ son, plaque, plaque miễn trừ, ấn | toàn tập | Tái dùng; font OFL (Alfa Slab One, Noto Serif, Noto Sans Mono); thử dấu `ặ ữ ỗ ợ ỷ ẫ` và glyph `>` `×` |
| Nhạc ~83s + SFX (mõ x1, woodblock, ấn đóng, giấy lật/đặt, mưa, sấm xa, tre "cạch", gió đêm, ếch/dế) | toàn tập | Tổng hợp/mẫu CC0 như ds03; ghi vào `assets/LICENSES.md` |

## Ghi chú cho motion-producer

- Mọi `start` lấy từ `vo.json`; frame = round(giây × 24). Đặt VO ở frame 0, không đổi tốc độ. Tổng **1985 frame**.
- Mũi tên, plaque, chip, tag sơ đồ là layer riêng để thay chữ EN; không bake chữ vào ảnh nền.
- Dùng đúng bản trong `cast.js`, không vẽ lại. **Chú Tào không kính**; Dừa/Quýt dáng thường; Cam không xuất hiện trong thân tập; chỉ có ở teaser B14 (yêu cầu người dùng).
- Mô-típ "mực dâng": giữ hòm cùng vị trí x 600–780 ở mọi tờ trước; cột đỏ mặt sau là cùng cột thư đó.
- B8: đồng hồ là mặt trơn (không số), có thể thay bằng vòng mặt trời của ds03 nếu QA muốn thống nhất mô-típ (xem #4).
- B9: chỉ vẽ "đầy thì bật ra", không vẽ tình huống bỏ việc cũ hay bắt bên gửi chờ (script nói "thường từ chối").
- B11: ba consumer cùng lấy từ **một** hòm; kho phía sau chỉ rung nhẹ, không vẽ quá tải nghiêm trọng (script: "miễn là chỗ phía sau chịu nổi").
- B12: sét là hình minh hoạ "máy sập", không nêu nguyên nhân kỹ thuật; không thêm chữ "persist/durable".
- Kiểm thử trên điện thoại: xem preview trong khung UI TikTok/Reels/Shorts (phụ đề không bị che, phải/dưới trống).
- Không thêm lời đọc, thuật ngữ, con số hay nhãn kỹ thuật ngoài bảng biến. Phát hiện ý kỹ thuật cần đổi → ghi vào "Vấn đề cần xử lý" và báo quay lại fact-check.

## Điểm chưa chắc / cần user hoặc lead xem

1. **Mốc con (≈) là ước theo âm tiết.** Cần forced alignment trước khi dựng, đặc biệt: B2 (4 câu), B6 (5 mẩu, 9.92s), B11 (4 câu), B12 (4 câu) và vị trí đọc các thuật ngữ Anh (TTS đọc "kiu bách-lốc", "bách-lốc", "bounded kiu").
2. **Mõ không nằm trong VO.** Script ghi "(tiếng mõ)" ở nhịp 7, VO không đọc. Mõ thêm vào như SFX ở 36.03 (gap 35.98–36.28), lật 2D ôm hai bên (co 35.78–36.06, mở 36.06–36.53).
3. **Phát âm B7–B9 (`text` ≠ `tts_text`).** QA phải nghe lại "kiu bách-lốc / bách-lốc / bounded kiu". Nếu cần làm lại beat TTS thì mốc các nhịp sau dịch, phải cập nhật lưới.
4. **Đồng hồ ở B8** (script: "đồng hồ quay nhanh") là hình ngoài thế giới làng; mô-típ xuyên tập của ds03 là vòng mặt trời. Đề xuất đồng hồ trơn không số. Cần user/QA xem.
5. **Bà cụ lắc đầu (B5)** và chú Tào/người đọc "ngồi" đều giải bằng biến đổi (`at()`) và bàn che nửa thân, không thêm dáng mới. Nếu nhìn gượng, cần thêm dáng vào `cast.js` (và `cast.md`).
6. **Phụ đề giữ ngắn hơn quy tắc max(1.8s, nói + 0.6s):** `sub_b1a` (1.45s), `sub_b2d` (1.25s), `sub_b5a` (1.36s), `sub_b6b` (1.51s), `sub_b8a` (1.34s), `sub_b8b` (2.3s ok), `sub_b9a` (2.0s). Mẩu sau thay ngay; QA xác nhận đọc kịp.
7. **Hai chữ-biến trên prop** (`sign_text`, `old_letter_tag`) là chữ thật vẽ trên vật; phụ đề đã có cùng chữ nên có lặp. QA quyết có giữ `old_letter_tag` không.
8. **`head_box`** đổi "·" thành " — ", gộp "thêm người đọc" vào sub-line; chữ không đổi. `backlog_title` tương tự.
9. **Cái giá ở B6:** hai khối vàng nhấp minh hoạ "người gửi chậm lại" và "kho tốn thêm người"; không thêm chữ. Nếu rối, bỏ khối vàng và giữ tableau.
10. **Câu kết `OPINION`:** `closing_line` không có tiền tố "Theo mình…" (đúng như ds01–03, câu kết series).
11. **Chung với ds01–03:** cast chưa được user xem lại; 24 fps chưa xác nhận trên từng nền tảng; safe zone chưa xác minh; chưa có chuyên gia kiểm tra bảng màu/chất liệu (bible §8). Đuôi 4.0s (miễn trừ + TTS) do user quyết.

## Vấn đề cần xử lý (để quay lại script/fact-check hoặc người quyết)

Không sửa script/VO/fact-check. Chỉ ghi nhận:

1. **Không phát hiện mâu thuẫn thời gian** giữa `vo.json` và script: `start`/`duration` nối đúng (gap 0.3s), tổng 78.70s, 14 nhịp; chỉ cột thời điểm của script (92s) lệch ~13s so với VO thật, đã bỏ.
2. **`tts_text` ≠ `text`** ở B7–B9 (xem #3 ở trên).
3. **Chữ thuật ngữ "message" ở B12** vẫn giữ như script (không đổi); không có vấn đề kỹ thuật mới phát hiện từ việc dựng hình.
4. **B9** chỉ biểu diễn "từ chối" (đúng script v2 "thường từ chối"); không vẽ các cách khác.

## Metadata đăng bài (nháp)

> `publisher-prep` hoàn thiện thành `publish.md`. Không clickbait; chỉ hứa điều video có (hàng đợi chỉ là chỗ chờ; backlog; bounded queue; backpressure; producer/consumer). Chỉ bản VI (EN tạm dừng).

- **Tiêu đề:** Hòm thư tràn — hàng đợi chỉ là chỗ chờ (Chuyện làng Đình Sinh #4)
- **Mô tả:**
  ```
  Thư dồn trong hòm kho lương, thư rơi xuống đất ướt mưa. Trong hệ thống, hòm thư là hàng đợi (queue). Tập này nói về backlog, bounded queue, backpressure, producer và consumer: hàng đợi chỉ cho việc một chỗ để chờ; việc đến nhanh hơn việc được xử lý thì hàng cứ dài ra.
  Chuyện làng Đình Sinh, tập 4/30.

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
  ```
- **Hashtag:** #ChuyệnLàngĐìnhSinh #MessageQueue #SystemDesign #Backpressure #LậpTrình #KỹSưPhầnMềm #HọcIT
- **Ghi chú nền tảng:** Facebook Reels bật khai báo AI; TikTok bật nhãn AI cho tới khi xác minh; YouTube Shorts không bắt buộc theo tiêu chí hiện tại, trả lời trung thực nếu Studio hỏi về giọng tổng hợp. Con người đăng, agent không tự đăng.
- **Nguồn (để mô tả/bình luận ghim nếu cần):** S1 Azure Queue-Based Load Leveling; S2 AWS Builders' Library; S3 Google SRE Book ch. 22; S4 Azure Competing Consumers (chi tiết ở `research/sources.md`).

## Lịch sử sửa
- **v1 (2026-10-26)** — bản đầu theo `script.vi.md` v2, VO 78.70s (`vo.json`), đuôi 4.0s, tổng 1985 frame.

## Lịch sử sửa
- **v2 (2026-10-26)** — theo yêu cầu người dùng: (1) script v3, nhịp 7 "Trong hệ thống…", VO làm lại, các nhịp sau lệch +0.16s (VO 78.86s, tổng 82.86s, 1989 frame); (2) bảng màu: nền giấy trắng + dải đất vàng hẹp; kho thóc/bàn/hòm/cột là chàm + đỏ son + giấy; vàng chủ yếu ở mặt trời, đường đất, biển tre, đèn; (3) B14 có Cam trên bến đò.
