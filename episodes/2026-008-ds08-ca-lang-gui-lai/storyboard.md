# Storyboard — 2026-008-ds08-ca-lang-gui-lai

- **Tập:** ds08 "Cả làng gửi lại cùng một lúc" · `script.vi.md` **v3** (nhịp 7 và 11 "Trong hệ thống"). Fact-check `passed` (re-check v3, 2026-10-27). Chỉ bản **vi** (bản EN tạm dừng), nhưng mọi chữ vẫn là biến để sau này localize.
- **Công cụ chính:** `lemo-opuscar`, style `dong-ho` (`brand/styles/dong-ho/`), 1080×1920, **24 fps**. Lý do: giữ một style cho cả mùa (`docs/06-tooling.md`); series flagship có phong cách nghệ thuật. Dùng lại engine và bộ nhân vật đã dựng, hiệu ứng lật 2D mặt trước ↔ mặt sau, sơ đồ mặt sau kiểu ds02–07 (giấy dó trơn, mực chàm, một điểm nhấn đỏ).
- **Thời lượng — dựng từ `vo.json` MỚI** (`assets/audio/vo.vi/vo.json`): 13 nhịp + nhịp `outro` (`kind: "outro"`, nhịp 14 trong file), gap 0.3s giữa các nhịp, **0.6s** giữa nhịp 13 và outro. VO kết thúc ở **78.12s**; outro bắt đầu **75.80s**, dài 2.32s (hết 78.12s). Đuôi thêm **2.24s** → hình kết thúc **80.36s ≈ frame 1929** (1929 frame = 80.375s; trong khoảng 30–90s). Frame = round(giây × 24). Cột "Thời điểm" của script (~92s) bị bỏ vì lệch ~12s so với VO thật. Đã đối chiếu: `start + duration + 0.3 = start nhịp sau` cho nhịp 1–13; `75.20 + 0.6 = 75.80` cho outro.
- **Nhạc / SFX:** đàn tranh (mẫu thật, CC0), sáo (flute thay thế, không phải sáo trúc thật), woodblock, chiêng nhỏ, foley giấy/gỗ/nước/tre/bước chân/đám đông. **Mõ chỉ dùng một lần, lúc lật sang mặt sau (gap nhịp 6→7, ≈31.78s, trong gap 31.66–31.96)** (bible §8). Mọi tick/cộp/đóng dấu dùng woodblock hoặc foley, không dùng mõ. Không dùng nhạc có bản quyền; ghi license từng mẫu vào `assets/LICENSES.md` của tập (khuôn lấy từ ds05–07). Mix: nhạc thấp hơn VO ~8 dB, ambience ~4 dB, −14 LUFS, true peak ≤ −1 dBTP, `mux.sh` grain 0.
- **Giọng đọc:** TTS VieNeu-TTS v3 Turbo, Thanh Bình. Đặt VO tại 0.00s; **không** cắt hay giãn. Mọi mốc tính từ `start` trong `vo.json`. Script ghi "(tiếng mõ)" ở nhịp 7 nhưng VO **không** đọc, nên mõ là SFX thêm vào ở gap. Nhiều từ tiếng Anh trong lời đọc ("retry", "retry storm", "exponential backoff", "jitter", "request", "retry budget", "Follow"): QA phải nghe lại (xem "Điểm chưa chắc" #3).
- **Nhãn bắt buộc:** `disclaimer_fiction` + `disclaimer_tts` hiện ở đuôi **cùng lúc** câu outro. Chân mô tả đầy đủ theo `series/dinh-sinh/publish-notes.md`.
- **Câu outro cố định (bible §5):** "Follow kênh và ấn thích để không bỏ lỡ video mới!" Phụ đề cháy hiện **nguyên văn** (biến `outro_line` = `sub_outro`, nguồn `series/dinh-sinh/outro.vi.txt`). Không sửa chữ, không bỏ. Outro nằm **sau teaser** (nhịp 13).
- **Mốc con (≈)** trong mỗi nhịp ước theo số ký tự/âm tiết (`vo.json` chỉ có mốc theo nhịp). Mốc đầu/cuối nhịp là **chính xác** (từ `vo.json` mới). Trước khi khoá dựng: căn mốc con từ audio (silencedetect + onset, như ds05–07).

## Tái sử dụng và dựng mới

**Tái dùng (file cụ thể):**
- Engine + nhân vật: `brand/styles/dong-ho/demo/print.js`, `kit.js`, `cast.js`, `pages.js` (cùng `scene.js`, `main.js` nếu cần theo bible §8).
- Props ds03/ds05/ds06/ds07: `episodes/2026-003-ds03-dung-cho-o-ngo/video/props.js` (quầy, bến đò, nước 12 fps), `episodes/2026-005-ds05-cho-den-bao-gio/video/props.js` + `story.js`, `episodes/2026-006-ds06-thu-lac-hay-cham/video/` (biên nhận dấu tròn đỏ, lá thư, hiệu ứng lật 2D, mặt sau), `episodes/2026-007-ds07-hai-con-dao-mot-don/video/` (**cầu tre + cầu gãy + vá** thiết kế ở storyboard ds07 mục "Thiết kế cầu tre gãy"; server icon; cuốn sổ). Tôi chưa mở các `props.js` nên **chưa xác nhận tên hàm**; motion-producer đối chiếu khi dựng, và nếu ds07 chưa xuất cầu tre thành hàm dùng lại được thì tách ra.
- Cartouche phụ đề, plaque `X — Y`, cartouche đỏ son, ấn, plaque miễn trừ, wash, hiệu ứng lật 2D: lấy từ ds06/ds07.
- Biểu tượng server (ds02) cho "dịch vụ" ở B7, B11. **Không** ghi chữ "Service" lên hình (không có trong chuỗi được phép).

**Dựng mới cho ds08:**
- **Cầu tre ở 4 trạng thái** (liền / oằn / gãy / vá) cho một tờ tranh dùng lại nhiều nhịp, xem mục "Cầu tre: bốn trạng thái".
- **Đám đông chen trên cầu** (B1, B4, B5): 16–20 hình nhỏ (danNonLa + đội đưa tin), mỗi người cầm lá thư giống hệt nhau (vài nét ngang, không chữ), chồng lên nhau.
- **Biển chặn cầu** (B5): thanh tre chắn ngang đầu cầu + tấm biển gỗ chàm với dấu X chéo (hình, **không chữ**).
- **Bảng luật sân đình** (B6, tái dùng ở B10): bảng gỗ nét chàm, ba hàng hình (thanh chờ gấp đôi / hũ thăm giấy cuộn / năm vạch), một chỗ trên bảng để đặt **nắm hạt gạo** (B10).
- **Hũ gốm chứa thăm giấy cuộn** (B6): thăm là cuộn giấy trắng buộc dây chàm; **không** dùng thẻ tre hay ống tre (bible §4 dành thẻ tre cho rate limit token, tập 25).
- **Nắm hạt gạo trên bảng luật** (B10): ~12 hạt gạo (hình bầu dục trắng giấy, nét chàm) xếp thành nắm nhỏ; mỗi lần thử lại gỡ bớt hạt. Không dùng "hạt thóc" (fact-check v2.1).
- **Ông Lành + đèn dầu + sổ dày gáy đỏ** (B13). Dáng "ôm sổ trước ngực" có thể chưa có trong `cast.js`: dựng bằng prop sổ vẽ thêm; nếu gượng thì thêm dáng vào `cast.js` + `cast.md` (cộng thêm, không đổi gì đã có).
- Biểu tượng mặt sau: thanh sức khỏe của server, mũi tên dồn, cột thời gian tăng dần + vạch trần, hai trục chấm (cụm / rải), bộ đếm 5 ô, cây ô ba tầng với 64 vạch.

## Quy ước dựng (giữ như ds01–07)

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

- **Phụ đề cháy:** cartouche kem `#f4eed9`, viền đôi, ấn đỏ nhỏ bên trái, Noto Serif 600 **44px** (≈33 ký tự/dòng, tối đa 2 dòng). Chữ **nguyên văn `text`** trong `vo.json`, chỉ cắt ở dấu câu hoặc ranh giới câu; ghép các mẩu trong nhịp ra đúng `text`. In bằng reveal mask 0.3s, tắt bằng fade; tắt mẩu cũ ≥0.08s trước khi in mẩu mới. Phụ đề là **lớp phủ riêng, không bị lật cùng tờ tranh**. Mẩu ngắn hơn max(1.8s, nói + 0.6s): "Điểm chưa chắc" #6.
- **Plaque đầu nhịp (`X — Y`)**: tên biến lưu cả chuỗi, tách ở " — " **đầu tiên**: phần đầu Alfa Slab One hoa 64px, phần sau Noto Serif 700 44px. Plaque mới **thay** plaque cũ tại cùng chỗ (y 260–420). Ấn nhỏ "đóng" (scale 1.35→1 trong 0.2s) khi plaque đầu tiên của một cảnh hiện. Riêng `head_rule` tách ở " · " đầu tiên (xem bảng biến).
- **Chữ thuật ngữ (mặt sau):** thuật ngữ tiếng Anh bằng Noto Sans Mono (OFL), giải nghĩa bằng Noto Serif 44px. Mọi chữ tối thiểu 44px.
- **Chuyển cảnh nằm trong gap 0.3s** (nhịp 13 → outro có gap 0.6s dành cho wash về giấy trắng).
- **Nhịp chuyển động:** nhân vật/thiên nhiên 8 fps (bước 3 frame), camera 24 fps, **nước 12 fps** (sông B1–B5, B12), lửa đèn/lò nhấp 8 fps. Phần lớn khung tĩnh, mỗi cảnh 1–2 chuyển động nhỏ, mỗi chuyển động "đọc" giữ ≥ ~1s (ngoại lệ có ghi chú: B1, B3, B13).
- **Bảng màu (bắt buộc, từ ds04 v2 + memory dự án):**
  - Nền chính là **giấy trắng**; **vàng không bao giờ chiếm quá ~12% diện tích khung**. Vàng chỉ dùng cho: dải đất hẹp (y 1180–1290), ngọn đèn dầu (B13), khăn Quýt / áo Mít (nhân vật), vòng ánh sáng nhỏ. **Không** tô vàng nền, mái, cầu, tre, biển, bảng luật, sân đình, hay mảng lớn (cầu tre vẽ bằng teal nhạt + nét chàm).
  - Tách màu theo vai: **nhân vật** = màu đã khoá trong `cast.js`; **đạo cụ** (cầu, biển, bảng luật, hũ thăm, sổ, tờ thư, server) = chàm + giấy + đỏ son tiết chế; **nền** = giấy trắng + dải đất + **dải sông teal nhạt**. Không để đạo cụ cùng màu với nhân vật đứng sát nó.
  - **Cam** (khăn đỏ, túi thư chàm): trong bán kính ~150px quanh đầu không có vật đỏ khác (biên nhận dấu đỏ ở túi nằm thấp hơn đầu ≥250px; không đứng cạnh Dừa áo đỏ hay bà Hai yếm đỏ trong cùng khung ở khoảng cách <300px); luôn đứng trước **dải teal nhạt**.
  - **Dừa** (khăn xanh, áo đỏ), **bà Hai** (khăn đen, yếm đỏ): không đứng sát nhau hay sát Cam (đều có mảng đỏ). B4: Dừa ở sau đám đông, cách bà Hai ≥300px.
  - **Na** (khăn trắng = giấy để trống): luôn trước dải teal nhạt hoặc nền chàm nhạt; kiểm trên điện thoại.
  - **Cụ Bá** (khăn xếp đen, áo chàm viền vàng): đứng trước giấy trắng; sân đình + cây đa nét chàm, không tô vàng.
  - **Ông Lành** (kính tròn, râu dê, sổ gáy đỏ): gáy đỏ của sổ là mảng đỏ duy nhất của khung; đèn dầu vàng nhỏ; không thêm vật đỏ khác trong cảnh.
  - Mặt sau: nét chàm + đen, **một điểm nhấn đỏ duy nhất tại mỗi thời điểm** (liệt kê theo nhịp ở dưới).
- **Nhân vật tập này (đối chiếu `series/dinh-sinh/cast.md`):**
  - **Cam (`cam`)**: B1 (tiền cảnh bờ trái), B2 (nhân vật chính, mang thư), B3 (bờ trái, nhìn cầu gãy), B12 (qua cầu).
  - **Đội đưa tin Quýt, Dừa, Mít, Na (`drawCourier(id, …)`)**: B1, B4, B5, B12; **Mít** ở B6 (người đưa tin tại bảng luật). Khăn mỗi người một màu, không đổi.
  - **Bà Hai (`baHai`)**: B4 (dúi thư mới), B6 (người gửi, nhận thư báo lại). Một ngón tay tính nhẩm giữ làm dấu hiệu.
  - **Chú Tào (`chuTao`)**: B4 (gãi đầu, dúi thư mới; chùm chìa khoá).
  - **Cụ Bá (`cuBa`)**: B6 (`k.opt = { scroll: true }` hoặc vuốt râu).
  - **Ông Lành (`ongLanh`)**: B13 teaser (kính tròn, râu dê, sổ **gáy đỏ**, bút lông), đã đối chiếu `cast.md`.
  - **Người dân không tên `danNonLa`**: đám đông B1, B4, B5. **Không dùng** `danQuaiThao` (yếm đỏ), `beHaiBui`, `bacThiet`, `anhTuan`, `thayPhuc`, `ongCong`, `nguoiLa`. Bác Thiết vắng mặt trong cả tập (script không nhắc).
  - Không gắn tên chữ lên hình.
- **Không lồng chữ vào hình:** mọi chữ là biến (bảng cuối). Mũi tên, ✓, ✗, "…", dấu tròn đỏ, lá thư (vài nét ngang, **không có chữ thật**), biển chặn cầu (chữ X chéo vẽ bằng hình), hạt gạo, vạch đếm, thăm giấy cuộn là **hình vẽ**. Con ấn series chỉ có hình (mái nhà hai cột), khác dấu biên nhận (tròn).
- **Chữ/số được phép trên hình** (chỉ các chuỗi này, đều là biến; đều có trong script on-screen hoặc VO): `Cầu vừa sửa xong — cả làng ùa lên`, `Làng Đình Sinh`, `1.000 người · 1 cây cầu`, `không thấy biên nhận → gửi lại`, `Cầu gãy — biên nhận không về`, `Ai cũng gửi lại — liên tục`, `Sửa xong — dồn lên — lại đóng`, `Chờ gấp đôi · bốc thăm thêm · tối đa 5 lần`, `RETRY STORM — bão thử lại`, `exponential backoff` + dãy `1 → 2 → 4 → 8 …` + "có trần", `jitter` + "thêm ngẫu nhiên", `retry limit` + `retry budget` (kèm "mỗi request" / "cả hệ thống", chữ lấy từ VO), `Khác với làng — nhiều tầng cùng thử`, `→ tới 4 × 4 × 4 = 64`, `Nguồn: Google SRE Book`, cartouche đỏ son câu kết, `Tập sau — Một cuốn sổ, một ngọn đèn dầu`. **Không** có chữ số nào khác (không số lần thử ngoài `1 2 4 8`, `4`, `64`, `5` trong `tối đa 5 lần`; bộ đếm, hạt gạo, vạch, mũi tên đều là hình, không đếm bằng chữ số; trục thời gian không có đơn vị).
- **Lật sang mặt sau / về mặt trước:** lật phẳng 2D (co `scaleX` 1→0 rồi mở mặt sau phản chiếu, không phối cảnh), đúng STYLE §6 ("no 3D flips").
- **Mô-típ xuyên tập:** biên nhận dấu tròn đỏ (tập 6) xuất hiện lại ở B2 và B3 (ô viền chấm = chưa về) như hình quen (bible §7.7); **lá thư giống hệt nhau** là hình lặp xuyên B2–B5, B12. Cầu tre là hình lặp xuyên B1–B5, B12.

## Lưới thời gian (theo `vo.json` mới; frame = round(giây × 24))

| Nhịp | VO bắt đầu | VO kết thúc | Frame bắt đầu | Frame kết thúc | Giấy (script) |
|---|---|---|---|---|---|
| B1 | 0.00 | 2.32 | 0 | 56 | 0–3s |
| B2 | 2.62 | 8.78 | 63 | 211 | 3–11s |
| B3 | 9.08 | 11.96 | 218 | 287 | 11–16s |
| B4 | 12.26 | 16.18 | 294 | 388 | 16–23s |
| B5 | 16.48 | 21.36 | 396 | 513 | 23–31s |
| B6 | 21.66 | 31.66 | 520 | 760 | 31–46s |
| B7 | 31.96 | 38.04 | 767 | 913 | 46–53s |
| B8 | 38.34 | 45.22 | 920 | 1085 | 53–59s |
| B9 | 45.52 | 51.76 | 1092 | 1242 | 59–67s |
| B10 | 52.06 | 59.34 | 1249 | 1424 | 67–75s |
| B11 | 59.64 | 67.72 | 1431 | 1625 | 75–83s |
| B12 | 68.02 | 71.54 | 1632 | 1717 | 83–88s |
| B13 teaser | 71.84 | 75.20 | 1724 | 1805 | 88–92s |
| **B14 outro** + đuôi | 75.80 | 78.12 (hình hết 80.36) | 1819 | 1875 (hình hết **1929**) | outro |

B1–B6 **mặt trước** (chuyện làng: cầu, thư gửi lại, lệ mới); **lật ở gap B6 → B7** (collapse 31.60–31.78, mõ 31.78, mở 31.80–32.10); B7–B11 **mặt sau** (Engineering, mực chàm); **lật về ở gap B11 → B12** (collapse 67.68–67.86, mở 67.88–68.12); B12 mặt trước (câu kết), B13 teaser, sau đó wash về giấy trắng (75.24–75.74), B14 là giấy trắng + ấn + plaque. **Tổng 1929 frame (80.375s).** Số thứ tự beat khớp số nhịp trong `vo.json`/script (B1–B13), **B14 = nhịp VO `outro`** (nhịp 14 trong `vo.json`).

## Các tờ tranh mặt trước

Quy ước chung: **dải đất vàng hẹp** y 1180–1290; đạo cụ chàm + giấy; viền đỏ son mảnh tiết chế; **dải sông xa teal nhạt** nằm sau nhân vật (y 520–900) ở mọi tờ cầu để khăn đỏ của Cam và khăn trắng của Na đọc rõ.

| Tờ | Dùng ở | Bố cục |
|---|---|---|
| **Tờ C** (cầu, nhìn ngang) | B1, B2, B3, B4, B5, B12 | Cầu tre ngang từ bờ trái (x≈60) sang bờ phải (x≈900), **mặt cầu y≈880**, cọc chữ X xuống nước y≈1120, nước teal 12 fps. Dải teal nhạt sau nhân vật y 520–900. Đất vàng hẹp y 1180–1290 chỉ ở hai bờ. Camera đổi theo nhịp (B1 112%→108%; B4 cận đầu cầu trái 108%). 4 trạng thái cầu: xem mục "Cầu tre: bốn trạng thái". Nhân vật đứng trên mặt cầu có chân ở y≈880, đầu y≈540 (cao ≈340); tiền cảnh bờ trái (Cam) cao ≈390, chân y≈1180. |
| **Tờ S** (sân đình, lệ mới) | B6 | Sân đình, cây đa nét chàm (không tô vàng). Cụ Bá cx≈210, cao ≈380 (chân y≈1130), tay cầm cuộn giấy. **Bảng luật** gỗ nét chàm x 380–880, y 470–900, chia ba hàng (mỗi hàng cao ≈130): hàng 1 **hai thanh chờ** (ngắn / dài gấp đôi / gấp đôi nữa, hình, không số), hàng 2 **hũ gốm** + thăm giấy cuộn + thanh chờ có đoạn nét đứt thêm (độ dài khác nhau), hàng 3 **năm vạch đếm** (ô tròn). Mít (cx≈520, cao ≈310, y 820–1130) và bà Hai (cx≈800, cao ≈300, y 830–1130) ở dải dưới y 920–1180 trong 6C. Dải đất vàng y 1180–1290. |
| **Tờ O** (nhà thủ bạ, teaser) | B13 | Phòng nhỏ nét chàm: bàn gỗ thấp x 500–880, y 980–1120; **đèn dầu** (hình chàm, ngọn lửa vàng nhỏ nhấp 8 fps, vòng sáng vàng nhỏ ≤ 200px) đặt trên bàn x≈640, y 800–980; **ông Lành** cx≈360, cao ≈400, kính tròn, râu dê, **ôm cuốn sổ rất dày** trước ngực (sổ x 230–500, y 780–1020, **gáy đỏ** hướng trái, bìa chàm, mép giấy dày vẽ 5–6 nét). Không nhân vật nào khác. Nền giấy trắng + vài nét chàm của khung cửa. |

## Cầu tre: bốn trạng thái

Mục đích: người xem hiểu "cầu" mà không cần chữ; kể được cả "oằn", "gãy", "sửa xong", "đóng". Dựng theo thiết kế cầu tre ở storyboard ds07 (6–7 cây tre ghép song song, đốt chàm, tay vịn, cọc chữ X; **không vàng**; tre = teal nhạt + nét chàm dày; sông = giấy trắng + nét lượn chàm, mặt nước teal nhạt 12 fps). Đa giác nhọn, sắc cạnh (STYLE §9: không bo tròn).

- **S0 liền:** mặt cầu thẳng, cọc thẳng, tay vịn liền. Dùng ở B2 và đầu B3.
- **S1 oằn:** mặt cầu **võng giữa ≈70px** (B1), **≈90px** (B5 cuối); tre cong, tay vịn nghiêng ngoài, cọc X giữa nghiêng nhẹ ~8°. Không gãy. Dùng ở B1, B5.
- **S2 gãy:** như ds07 B14: chỗ gãy giữa x≈450–600, **hai đầu mặt cầu rơi nghiêng ~25°**, đầu gãy lởm chởm (đa giác nhọn), tay vịn gãy đôi, cọc giữa nghiêng đổ; khoảng hở ≈150px thấy nước; 3–4 mảnh tre nổi nhấp 12 fps + vài vòng gợn. **Không** vẽ nguyên nhân (không mưa lũ, không người làm gãy): chỉ trạng thái gãy. Dùng ở B3 (từ ≈9.7), B4.
- **S3 vá:** hai nhịp **tre mới** (trắng giấy, nét chàm đậm hơn, **không đỏ**) bắc qua khe hở, bó dây chàm ở hai đầu; vết gãy cũ vẫn thấy lờ mờ hai bên chỗ vá. Dùng ở B5 (đầu), B12 (cầu liền với vết vá, không oằn).
- **Biển chặn (B5 cuối):** một **thanh tre chắn ngang đầu cầu bên trái** (hai cọc ngắn + thanh ngang chàm) và **tấm biển gỗ chàm** buộc vào thanh với **dấu X chéo** vẽ bằng hình (không chữ). Đám đông dừng phía trước biển.
- **Vàng:** chỉ dải đất bờ hẹp (y 1180–1290) và khăn Quýt / áo Mít; tổng <8% diện tích.

## Beats

Cột "Thời gian" = mốc VO. "Biến" là khoá trong bảng biến cuối file. Mọi mốc ≈ trong nhịp là ước theo số ký tự.

### Mặt trước — cầu, thư gửi lại, lệ mới

| Beat | Thời gian | Visual | Chuyển động / camera | Text overlay (biến) | Vị trí | Âm thanh |
|---|---|---|---|---|---|---|
| **B1 hook** | 0.00–2.32 | **Tờ C**, cầu **S0 → S1 (oằn)**. Cảnh: cây cầu tre sang xóm Chợ; từ hai bờ **đám đông đưa tin chen lên** (16–20 hình nhỏ, chồng lên nhau, ai cũng cầm thư giống hệt nhau); Cam tiền cảnh bờ trái (`run`, hướng vào cầu). Tắt tiếng vẫn hiểu: "cầu vừa vá, cả làng ùa lên, cầu võng xuống". | Khung 0 đã có nét đen (cầu + vài người); khối màu vào 0.0–0.5s. Đẩy chậm 112→108%. ≈0.0–1.0 (lúc "Cầu vừa sửa xong…") cầu thẳng, 3–4 người đã trên cầu; ≈1.0–2.2 (lúc "thì cả làng cùng ùa lên") đám đông tràn vào từ hai bờ (3 đợt 8 fps: ≈1.1, 1.5, 1.9), **mặt cầu võng dần** 0→70px (3 bước). Giữ khung cầu võng ≥0.3s tới 2.5. Chỉ 1 chuyển động chính (ngoại lệ ≥1s do nhịp ngắn). | Plaque `hook_text` rơi ≈0.15 ("CẦU VỪA SỬA XONG" / "cả làng ùa lên"), ấn đóng ≈0.45. Phụ đề `sub_b1` 0.00–2.54 | Plaque y 260–420; cầu mặt y≈880, x 60–900; đám đông y 540–880; Cam cx≈210, cao ≈390, trước dải teal; khăn Cam cách ấn ≥350px | Mở im lặng 0.0–0.1 rồi một nốt đàn tranh; tiếng đám đông rì rầm tăng, tre kẽo kẹt khi cầu võng; ấn đóng thump thấp. |
| **B2** | 2.62–8.78 | **Tờ C**, cầu **S0**, nước 12 fps. (1) Cartouche làng + dân số. (2) "Thư sang xóm Chợ đều qua một cây cầu": 3–4 người đưa tin lần lượt qua cầu, **thưa** (đối lập với B1). (3) Luật làng: **Cam** ở bờ trái, túi thư chàm có **mảnh biên nhận dấu tròn đỏ** (hình tập 6) thò miệng túi (thấp hơn đầu ≥250px); trước mặt Cam **ô biên nhận viền chấm trống** (nét chấm chàm, không đỏ) = chưa tới; **lá thư thứ hai** (giống hệt lá đầu) được Cam cầm lên chuẩn bị chạy lại. | Cắt từ B1 trong gap 2.32–2.62, camera lùi 108→100% rồi đẩy chậm 100→103%. ≈2.7 cartouche; ≈3.6 `village_stats` (lúc "một nghìn người"); ≈4.8–6.4 (lúc "Thư sang xóm Chợ… một cây cầu") người đưa tin qua cầu từ trái sang phải (`run`, 8 fps); ≈6.7–7.9 (lúc "chưa thấy biên nhận") ô viền chấm nhấp 8 fps, chip `rule_resend` in ≈7.1; ≈7.9–8.7 (lúc "thì gửi lại") Cam giơ lá thư thứ hai, quay về phía cầu (`hold` → `run`). | Cartouche `village_name` (Alfa 64) + `village_stats` (serif 44); chip `rule_resend` (mono 44, 1 dòng ≈30 ký tự). Phụ đề `sub_b2a` 2.62–4.68, `sub_b2b` 4.76–6.49, `sub_b2c` 6.57–8.86 | Cartouche y 260–420; cầu y≈880; người qua cầu y 540–880; Cam cx≈230, tiền cảnh bờ trái (chân y≈1180) trước dải teal; chip y 1235–1320, x 100–900 | Gió luỹ tre + nước chảy; đàn tranh ostinato nhẹ; woodblock tách mỗi mảng chữ in; bước chân đất trên tre; giấy khi lá thư thứ hai nâng lên. |
| **B3** | 9.08–11.96 | **Tờ C**, cầu **S0 → S2 (gãy)**. Nhịp giữa cầu gãy; Cam bờ trái tiền cảnh nhìn khe gãy; **thư dồn đầu cầu bên này**: chồng lá thư giống hệt nhau chất lên mép bờ trái (x 120–360, y 1080–1180). Bờ phải: **ô biên nhận viền chấm trống** (chàm) = không về. | Cắt trong gap 8.78–9.08. ≈9.2 plaque; ≈9.3–9.7 cầu còn liền (S0); ≈9.75–10.15 (lúc "cầu gãy") **cầu gãy** (2 đầu rơi nghiêng, 3 bước 8 fps, mảnh tre văng, gợn nước 12 fps); giữ cầu gãy ≥1.0s (hero) ≈10.2–11.2; ≈10.5–11.4 (lúc "Thư không qua") chồng thư hiện dần ở bờ trái (reveal 0.3s, 3 lá); ≈11.0–11.9 (lúc "biên nhận không về") ô viền chấm bờ phải nhấp 8 fps. Giữ ≥0.1s. Nhịp ngắn 2.88s: tối đa 3 chuyển động như trên (ngoại lệ có ghi chú). | Plaque `head_broken` ("CẦU GÃY" / "biên nhận không về"). Phụ đề `sub_b3` 9.08–12.04 | Plaque y 260–420; cầu mặt y≈880; khe gãy x 450–600; Cam cx≈230, cao ≈390; chồng thư x 120–360; ô chấm bờ phải x 700–860, y 700–840 | Tre gãy (gỗ khô, một tiếng ngắn, **không phải mõ**); nước xao; nhạc ngừng 0.3s rồi vào nốt trầm; giấy khi thư chồng. |
| **B4** | 12.26–16.18 | **Tờ C**, cận **đầu cầu bên trái** (camera 108%), cầu **S2** (khe hở phía phải khung). **Đám đông đưa tin đông dần**: Quýt (vàng), Mít (đen), Na (trắng, trước dải teal), Dừa (xanh) + danNonLa; **bà Hai** và **chú Tào** (gãi đầu, chùm chìa khoá) cùng dúi thư mới cho người đưa tin. Mọi lá thư giống hệt nhau. | Cắt trong gap 11.96–12.26. ≈12.4 plaque; ≈12.5–14.0 (lúc "Ai cũng gửi lại. Rồi gửi lại nữa.") bà Hai và chú Tào dúi thư (8 fps, 2 bước), số lá thư tăng; ≈14.2–16.1 (lúc "người đưa tin đứng chen kín") đám đông tăng theo 3 đợt (≈13.0 → 5 người, ≈14.4 → 10, ≈15.6 → 16, chồng lên nhau, mỗi lần dính thêm hình vào mép trái). Giữ khung kín người ≥0.5s tới 16.18. | Plaque `head_all` ("AI CŨNG GỬI LẠI" / "liên tục"). Phụ đề `sub_b4a` 12.26–14.03, `sub_b4b` 14.11–16.26 | Plaque y 260–420; đầu cầu x 60–560; đám đông y 540–1000; bà Hai cx≈180, chú Tào cx≈420 (chân y≈1150); Dừa cx≈640 (xa bà Hai ≥300px); khe gãy x 700–900 | Tiếng người rì rầm tăng dần; bước chân dồn; thư giấy sột soạt; đàn tranh nhịp dồn hơn (cảm giác chật). |
| **B5** | 16.48–21.36 | **Tờ C**, cầu **S3 (vá) → S1 (oằn) → biển chặn**. (1) Thợ vá buộc nút lạt cuối: một danNonLa tiền cảnh buộc dây, hai nhịp tre mới trắng nối liền cầu. (2) Đám đông **dồn lên** từ bờ trái, cầu võng. (3) Cầu quá tải, **thanh chắn + biển X** hạ xuống đầu cầu, đám đông dừng. | Cắt trong gap 16.18–16.48 (cầu gãy S2 vẫn đang thấy ở khung đầu). ≈16.6 plaque; ≈16.6–17.7 (lúc "Trưa, cầu sửa xong") hai nhịp tre mới trượt vào (3 bước 8 fps), thợ buộc nút; ≈18.0–19.5 (lúc "Cả đám đông cùng dồn lên một lúc") đám đông tràn lên cầu (3 đợt ≈18.0, 18.6, 19.2), mặt cầu võng 0→90px (3 bước); ≈19.7–21.2 (lúc "Cầu lại quá tải, lại phải đóng") biển + thanh chắn hạ xuống (8 fps, 3 bước), đám đông dừng, khung kết ≥0.3s. | Plaque `head_overload` ("SỬA XONG" / "dồn lên — lại đóng"). Phụ đề `sub_b5a` 16.48–19.44, `sub_b5b` 19.52–21.52 | Plaque y 260–420; cầu y≈880; thợ cx≈200, cao ≈330; biển + thanh chắn x 540–660, y 760–880; đám đông trước biển x 100–540 | Tre mới đặt xuống: gỗ khẽ ×2; đám đông ào lên, tre kẽo kẹt tăng; biển hạ: gỗ nặng "cộp" (woodblock, không mõ); nhạc ngừng, đàn tranh một nốt hẫng. |
| **B6** (lệ mới) | 21.66–31.66 | **Tờ S**: một cảnh giữ nguyên, bảng luật hiện lần lượt ba hàng theo ba vế của lệ; chi tiết 4 phần dưới. Cuối nhịp giữ tableau **cụ Bá + bảng luật đủ ba hàng** (30.6–31.60) để làm hình mờ xuyên qua khi lật. | Wash sang Tờ S trong gap 21.36–21.66. Plaque `head_rule` thay ≈21.8 và giữ cả nhịp. Chi tiết dưới. | Plaque `head_rule` ("CHỜ GẤP ĐÔI" / "bốc thăm thêm · tối đa 5 lần"). Phụ đề `sub_b6a`–`sub_b6d` | Plaque y 260–420; cụ Bá cx≈210; bảng luật x 380–880, y 470–900; Mít cx≈520, bà Hai cx≈800 dải dưới y 920–1180 | Gió lá đa nhẹ; bút lông khi thanh in; thăm giấy sột soạt; woodblock tách mỗi hàng; bước chân chậm ở 6D. |

**Chi tiết B6 (mốc ≈, chuẩn hoá bằng căn mốc):**
- **6A, 21.66–24.96** "Cụ Bá đặt lệ mới: mỗi lần gửi lại, chờ lâu gấp đôi lần trước." ≈21.8–22.8 cụ Bá in, vuốt râu / giơ cuộn giấy; ≈23.0–24.8 (lúc "chờ lâu gấp đôi lần trước") hàng 1 của bảng: **ba thanh chờ** in lần lượt, mỗi thanh dài **gấp đôi** thanh trước (≈23.2, 23.8, 24.4; hình, không số). Giữ ≥0.4s.
- **6B, 24.96–27.94** "Cộng thêm một khoảng bốc thăm, để không ai trùng giờ ai." ≈25.1–26.0 hàng 2: **hũ gốm** in, một cuộn thăm giấy được rút ra (Mít giơ tay rút, 8 fps); ≈26.0–27.8 thăm mở ra **ba lần với ba đoạn nét đứt khác nhau** nối vào ba thanh chờ (ba hàng nhỏ thêm đoạn dài/ngắn/vừa), **không có hai hàng cùng độ dài** (ý "không ai trùng giờ ai"). Không thẻ tre, không ống tre.
- **6C, 27.94–30.28** "Quá năm lần thì thôi, báo lại cho người gửi." ≈28.0–29.2 hàng 3: **năm ô tròn** tô lần lượt (≈28.2, 28.5, 28.8, 29.1, 29.4), ô thứ năm **khoá** (gạch chàm); ≈29.3–30.2 (lúc "báo lại cho người gửi") Mít trao **lá thư quay về bà Hai** (hình lá thư có dấu ✗ chàm nhỏ, mũi tên quay về phải), bà Hai nhận (`hold`). Giữ ≥0.4s.
- **6D, 30.28–31.66** "Cái giá: thư đến chậm hơn." ≈30.4–31.6 mặt trời trên vạch giờ nhích lên (hình, 8 fps, 2 bước), Mít bước **chậm** (dáng `stand` → bước, 8 fps), thanh chờ dài nhất sáng lên (nét đậm). Giữ tableau tới 31.60. Nhịp 10s có 4 ý: nếu QA thấy rối, ghép 6B+6C vào một hàng bảng (xem #7).

### Mặt sau (Engineering)

B7–B11 là **một tờ mặt sau**, sơ đồ đổi dần theo khái niệm. Giấy dó trơn, ấm, sợi dài, không điệp; hình mặt trước (tableau cụ Bá + bảng luật ở cuối B6, rồi cây cầu và bảng luật) **mờ xuyên qua** (~8% multiply, phản chiếu); nét đen + chàm, **một điểm nhấn đỏ duy nhất tại mỗi thời điểm**. Dịch vào safe zone, không dùng nguyên `engineering-frame.jpg`.

```
y 260-420   [ plaque đầu nhịp: RETRY STORM / EXPONENTIAL BACKOFF / JITTER / RETRY LIMIT-BUDGET / KHÁC VỚI LÀNG ]
y 450-1100  SƠ ĐỒ (B7 ngang: nhiều client x 100-300 → server x 640-860; B8 cột tăng dần; B9 hai trục; B10 hai ô trên-dưới; B11 xếp dọc 4 hàng)
y 1100-1320 chip / công thức (backoff_seq, multi_formula, multi_source), tối đa 2 dòng
y 1340-1460 Phụ đề
```

```mermaid
flowchart LR
  subgraph B7[RETRY STORM]
    C7["nhiều client"] ==>|"retry dồn dập (mũi tên dày dần)"| S7["dịch vụ đang hồi phục (thanh sức khoẻ) -> tụt xuống (ĐỎ)"]
  end
  subgraph B8[EXPONENTIAL BACKOFF]
    W8["cột chờ: 1 -> 2 -> 4 -> 8 ... tăng dần"] --> T8["vạch TRẦN (ĐỎ): hai cột sau ngang nhau"]
  end
  subgraph B9[JITTER]
    U9["trục trên: mọi client chờ y hệt -> chấm dồn thành cụm"] --> J9["trục dưới: thêm ngẫu nhiên -> chấm rải ra (khung rải ĐỎ)"]
  end
  subgraph B10[RETRY LIMIT va RETRY BUDGET]
    L10["bộ đếm 5 ô: mỗi request thử đến ô cuối (ô 5 khoá ĐỎ)"] --> G10["nắm gạo trên bảng luật vơi dần -> hết (chỗ trống vòng ĐỎ)"]
  end
  subgraph B11[KHAC VOI LANG - nhiều tầng]
    T1["tầng 1: 1"] -->|"x4"| T2["tầng 2: 4"] -->|"x4"| T3["tầng 3: 16"] -->|"x4"| D11["đích: 64 vạch (khung ĐỎ) = 4 x 4 x 4 = 64"]
  end
```

Không quá 6 khối mỗi khung. Bà Hai / cụ Bá / người dân / cầu thu nhỏ vẽ **nét mực chàm (không tô màu)** để điểm đỏ duy nhất là thứ ghi ở cột "Điểm đỏ". Không có số nào trên sơ đồ ngoài `1 2 4 8`, `4`, `64`, `5` trong chuỗi `tối đa 5 lần` (không có ở mặt sau) — mọi bộ đếm là hình.

| Beat | Thời gian | Visual | Chuyển động / camera | Text overlay (biến) | Vị trí | Âm thanh |
|---|---|---|---|---|---|---|
| **B7** (retry storm) | 31.96–38.04 | Tableau cụ Bá + bảng luật **lật** sang mặt sau, hiện mờ xuyên qua. Trên giấy dó: **cây cầu thu nhỏ** (nét chàm) chuyển thành **server icon** (ds02, nét chàm) bên phải; bên trái **nhiều ô client nhỏ** (nét chàm, 6–8 ô); giữa là **mũi tên** từ client sang server. Cạnh server: **thanh sức khoẻ** nằm ngang (khung chàm, đổ đầy chàm nhạt), ban đầu thấp. | **Mõ ở 31.78** (trong gap 31.66–31.96). Lật 2D: collapse 31.60–31.78, mở mặt sau 31.80–32.10. Plaque `storm_title` rơi ≈32.3, ấn đóng ≈32.6. ≈32.4–34.2 (lúc "cảnh ấy là retry storm") cầu thu nhỏ **morph** thành server (cross-fade 0.5s), client ô in; ≈34.4–35.8 (lúc "retry dồn dập") mũi tên dồn vào server **ba đợt** (3 → 8 → 14 mũi tên, ≈34.5, 35.0, 35.5, 8 fps); ≈35.9–36.8 (lúc "một dịch vụ đang hồi phục") thanh sức khoẻ **dâng lên** 3 bước; ≈37.0–37.9 (lúc "lại quá tải lần nữa") mũi tên dồn lại, thanh **tụt xuống**, phần tụt tô **đỏ**. Giữ ≥0.2s. | Plaque `storm_title` ("RETRY STORM" / "bão thử lại"). Phụ đề `sub_b7a` 31.96–34.18, `sub_b7b` 34.30–38.20. **Điểm đỏ: phần thanh sức khoẻ tụt xuống (từ ≈37.0).** | Plaque y 260–420; client x 100–320, y 560–900; server x 640–860, y 560–840; thanh sức khoẻ x 640–860, y 880–960; mũi tên x 330–620 | Mõ (gỗ khô, 1 tiếng); giấy lật; ấn đóng; đàn tranh ngừng 0.3s rồi vào nốt nghiêm hơn ("giải thích thẳng"); mũi tên dồn: woodblock tick nhanh dần. |
| **B8** (exponential backoff) | 38.34–45.22 | Sơ đồ đổi: **biểu đồ cột** (trục ngang = lần thử, cao = thời gian chờ): bốn cột **tăng dần** (cao 40 / 80 / 160 / 320 px, tức 1 → 2 → 4 → 8), rồi hai cột sau **ngang với cột thứ tư** chạm một **vạch trần** (nét đứt) ngang y≈680. Dưới trục: chip dãy số. Không đơn vị thời gian. | Wash đổi sơ đồ trong gap 38.04–38.34. ≈38.5 plaque `backoff_title` thay. ≈38.7–40.0 (lúc "Chờ lâu gấp bội sau mỗi lần") cột 1→4 mọc lần lượt (≈38.7, 39.1, 39.5, 39.9); ≈40.3–42.4 (lúc "ví dụ gấp đôi… exponential backoff") chip `backoff_seq` in ≈40.4; ≈42.6–44.9 (lúc "Thường có một mức trần") vạch trần vẽ từ trái sang phải ≈43.0, hai cột 5 và 6 mọc ≈43.4 và 43.9 và **dừng ngang vạch trần**. Giữ ≥0.3s tới 45.22. | Plaque `backoff_title` ("EXPONENTIAL BACKOFF" / "có trần"), chip `backoff_seq` (mono 64, "1 → 2 → 4 → 8 …"). Phụ đề `sub_b8a` 38.34–39.99, `sub_b8b` 40.11–42.43, `sub_b8c` 42.51–45.30. **Điểm đỏ: vạch trần (từ ≈43.0).** | Plaque y 260–420; cột x 140–860, đáy y≈1000, đỉnh cao nhất y≈680; chip y 1060–1160 | Woodblock tách mỗi cột mọc (cao dần: tre "cạch" cao dần); vạch trần: gỗ trầm "cộp"; đàn tranh nốt chọn. |
| **B9** (jitter) | 45.52–51.76 | **Hai trục thời gian** (cùng một sơ đồ B8 rút gọn, nét chàm): **trên**, 5 hàng client, mỗi hàng chấm thử ở **đúng cùng** các mốc (ba cụm dọc, mỗi cụm 5 chấm thẳng hàng); **dưới**, cùng 5 hàng nhưng chấm **dịch ngang khác nhau** (rải đều). Giữa hai trục: **thăm giấy cuộn** (hình, hũ nhỏ + cuộn). | Wash trong gap 45.22–45.52. ≈45.6 plaque `jitter_title` thay. ≈45.8–48.5 (lúc "ai cũng chờ đúng bằng nhau, họ lại cùng tới một lúc") trục trên in: chấm vào theo ba cụm (≈46.2, 47.0, 47.8), **vòng đỏ** quanh cụm thứ ba (đậm nhất) ≈48.0; ≈48.8–49.8 (lúc "Thêm một khoảng ngẫu nhiên") thăm giấy cuộn in giữa hai trục (≈48.9), vòng đỏ về chàm; ≈50.0–51.6 (lúc "jitter… để rải các lần thử ra") trục dưới: các chấm **dịch** từ vị trí cụm sang vị trí rải (3 bước 8 fps) ≈50.2–50.8, **khung đỏ nét đứt** ôm khoảng rải ≈51.0. Giữ ≥0.5s tới 51.76. | Plaque `jitter_title` ("JITTER" / "thêm ngẫu nhiên"). Phụ đề `sub_b9a` 45.52–48.59, `sub_b9b` 48.71–51.90. **Điểm đỏ: vòng quanh cụm (≈48.0–48.8), sau đó khung rải (từ ≈51.0).** | Plaque y 260–420; trục trên x 140–860, y 480–740; thăm giấy x 480–600, y 770–830; trục dưới x 140–860, y 860–1100 | Woodblock tách mỗi cụm chấm; chấm rải: tick lệch pha (đều không còn trùng); thăm giấy: sột soạt; đàn tranh nốt chọn. |
| **B10** (retry limit, retry budget) | 52.06–59.34 | **Hai phần**, nửa trên và nửa dưới cùng khung. **Nửa trên (limit):** **bộ đếm 5 ô tròn** xếp ngang, tô lần lượt đến ô cuối thì **khoá** (gạch chàm) = mỗi request chỉ thử vài lần. **Nửa dưới (budget):** **bảng luật** (hình từ B6) có **nắm hạt gạo** trên mặt bảng; mỗi lần thử gỡ một nhúm hạt; hết gạo → chỗ trống có **vòng đỏ**, kèm lá thư dừng lại, quay về. | Wash trong gap 51.76–52.06. ≈52.2 plaque `limit_title` thay. ≈52.4–54.8 (lúc "mỗi request chỉ thử lại vài lần") 5 ô tô lần lượt (≈52.9, 53.3, 53.7, 54.1, 54.5), ô 5 khoá + **✗ đỏ** ≈54.6; ≈55.0 plaque `budget_title` **thay** (cùng chỗ), ✗ đỏ về chàm; ≈55.2–57.0 (lúc "Cả hệ thống cũng nên có retry budget") bảng luật in + **nắm gạo** in ≈55.8; ≈57.2–59.2 (lúc "hết ngân sách thì báo lỗi, không thử nữa") gạo **vơi** theo 4 bước (≈57.5, 58.0, 58.5, 58.9), hết gạo: **vòng đỏ** ở chỗ trống ≈58.9, lá thư quay về (hình, mũi tên ngược). Giữ ≥0.3s. | Plaque `limit_title` ("RETRY LIMIT" / "mỗi request") đến ≈55.0, rồi `budget_title` ("RETRY BUDGET" / "cả hệ thống"). Phụ đề `sub_b10a` 52.06–54.97, `sub_b10b` 55.05–57.08, `sub_b10c` 57.16–59.42. **Điểm đỏ: ✗ ô 5 (≈54.6–55.0), sau đó vòng quanh chỗ trống nắm gạo (từ ≈58.9).** | Plaque y 260–420; bộ đếm x 140–860, y 480–620; bảng luật x 140–860, y 700–1100; nắm gạo x 360–640, y 800–920 | Woodblock tách mỗi ô; ô khoá: gỗ trầm "tạch"; gạo vơi: hạt rơi nhỏ (foley gạo); lá thư quay về: giấy; đàn tranh nốt chọn. |
| **B11** (khác với làng) | 59.64–67.72 | Sơ đồ **xếp dọc** (cây ô ba tầng, mỗi tầng nhân bốn): tầng 1 một ô; tầng 2 bốn ô; tầng 3 mười sáu ô nhỏ; đích: **hàng 64 vạch nhỏ** trên một ô server (icon). Ba tầng nối nhau bằng **bốn mũi tên mỗi lần nhân**. | Wash trong gap 59.34–59.64. ≈59.8 plaque `differs_label` thay, giữ hết nhịp. ≈60.3–61.4 (lúc "Khác với làng ở chỗ: trong hệ thống") tầng 1 (một ô) in ≈60.6; ≈61.6–63.8 (lúc "một yêu cầu có thể được thử lại ở nhiều tầng") tầng 2 in ≈62.0 và tầng 3 in ≈62.8 (xếp chồng, tầng dưới nhỏ hơn); ≈64.0–65.0 (lúc "Mỗi tầng thử bốn lần") **bốn mũi tên** tầng 1 → tầng 2 vẽ ≈64.2, rồi tầng 2 → tầng 3 ≈64.6; ≈65.1–66.6 (lúc "ba tầng chồng lên nhau có thể thành sáu mươi tư lần") tầng 3 → đích: **64 vạch** in thành 4 nhóm × 16 (≈65.4–66.0), chip `multi_formula` in ≈66.0, **khung đỏ** ôm 64 vạch ≈66.6; ≈66.9 `multi_source` in. Giữ ≥0.6s tới 67.68 (vào lật). | Plaque `differs_label` ("KHÁC VỚI LÀNG" / "nhiều tầng cùng thử"), chip `multi_formula` (mono 64, "→ tới 4 × 4 × 4 = 64"), `multi_source` (serif 44, "Nguồn: Google SRE Book"). Phụ đề `sub_b11a` 59.64–61.45, `sub_b11b` 61.53–63.81, `sub_b11c` 63.89–64.91, `sub_b11d` 64.99–67.80. **Điểm đỏ: khung quanh 64 vạch (từ ≈66.6).** | Plaque y 260–420; tầng 1 x 440–640, y 470–540; tầng 2 y 600–680 (bốn ô x 140–860); tầng 3 y 740–810 (16 ô x 150–850); 64 vạch y 880–960 (x 140–860); server y 980–1070; chip y 1110–1190; nguồn y 1200–1260 | Woodblock tách mỗi tầng; mũi tên nhân: tick dồn bốn nhịp; 64 vạch in: tick nhanh liền; khung đỏ: gỗ trầm "cộp"; đàn tranh nốt dừng nhạt. |

### Quay lại mặt trước, teaser và đuôi

| Beat | Thời gian | Visual | Chuyển động / camera | Text overlay (biến) | Vị trí | Âm thanh |
|---|---|---|---|---|---|---|
| **B12** | 68.02–71.54 | **Tờ C**, cầu **S3 (liền, có vết vá, không oằn)**: người đưa tin **qua cầu thưa thớt, nhịp nhàng** (5 người, cách nhau ≈170px; thứ tự trái→phải Quýt, Cam, Mít, Dừa, Na; Cam và Dừa cách nhau ≥400px), mỗi người cầm lá thư. Con ấn đỏ ở góc trái-trên (x≈180, y≈330). Dải teal nhạt sau nhân vật. | Lật ngược 2D: collapse 67.68–67.86, mở mặt trước 67.88–68.12. Khoá khung. Người qua cầu **bước đều, một chiều** (8 fps, mỗi người dịch đều), cầu **không võng**. Cartouche đỏ son in ≈68.3 (câu 1 "Ai cũng thử lại ngay thì không ai qua được."), câu 2 hiện thêm dòng dưới trong cùng cartouche ≈69.9 (lúc "Chờ một chút là giúp cả làng."). Ấn đóng ≈70.4 (scale 1.35→1) ở góc trái-trên. Giữ cartouche tới 71.76, fade ngay trước nhịp 13. | `closing_line` cartouche đỏ son 44px (2–3 dòng), làm **phụ đề thay thế** cho nhịp này | Cartouche y 1160–1400, x 100–900; cầu mặt y≈780 (khung dịch lên để chừa cartouche); người đưa tin y 440–780; ấn x≈180, y≈330 | Đàn tranh giai điệu đầy; ấn đóng thump + giấy dính; sáo kéo dài; nước chảy êm. |
| **B13 teaser** | 71.84–75.20 | **Tờ O.** Ông Lành đeo kính tròn, râu dê, **ôm cuốn sổ rất dày gáy đỏ** bên **ngọn đèn dầu** (vàng nhỏ). Không có nhân vật khác. | Trượt phải→trái 0.25s ở gap 71.54–71.84. Đẩy chậm 100→104% vào cuốn sổ. ≈71.95 plaque `next_ep`; ≈72.1 ông Lành in (reveal); ≈72.6 đèn dầu in, lửa nhấp 8 fps; ≈73.6–74.8 (lúc "cuốn sổ duy nhất của làng") sổ **phóng nhẹ** (scale 1.00→1.06, 8 fps, 2 bước) để nhấn "duy nhất". Nhịp ngắn 3.36s: tối đa 3 chuyển động như trên. | Plaque `next_ep` ("TẬP SAU" / "Một cuốn sổ, một ngọn đèn dầu"). Phụ đề `sub_b13a` 71.84–73.46, `sub_b13b` 73.50–75.20 | Plaque y 260–420; ông Lành cx≈360, cao ≈400, y 720–1120; sổ x 230–500, y 780–1020; đèn x≈640, y 800–980; phụ đề y 1340–1460 | Nhạc hẫng: sáo kết ở nốt chưa giải; lửa đèn nhỏ; giấy sột soạt khi sổ nhấc lên; im dần. |
| **Khoảng lặng / wash** | 75.20–75.80 | Tranh B13 **rút về giấy trắng**. | 75.24–75.74 wash (8 fps): mảng màu rút dần, còn nét đen mờ rồi giấy trắng. Phụ đề `sub_b13b` đã tắt 75.20. Nhạc nhỏ dần, nốt sáo tắt. | — | — | Im lặng gần như hoàn toàn 75.55–75.80. |
| **B14 outro + đuôi** | 75.80–78.12 (VO outro) → **80.36** (hết đuôi) | Giấy trắng, **con ấn đỏ** giữa khung kèm **plaque miễn trừ** (2 dòng: làng hư cấu, giọng TTS) hiện **cùng lúc câu outro được đọc**; phụ đề cháy hiện nguyên văn câu outro ở vị trí phụ đề chuẩn. | Ấn đóng giữa khung (scale 1.35→1) 0–0.2s sau start outro; plaque reveal 0.35s từ **đúng 75.80**; giữ tĩnh tới hết đuôi (plaque ≈4.56s, ≥3s). Nhạc: một nốt đàn tranh ngân ≈ +0.36s sau start (thấp hơn VO ~10 dB), tắt dần ≈ +3.1…+4.1s, **im lặng ~0.7s cuối**. Phụ đề `sub_outro` in tại 75.80 (reveal 0.2s), giữ tới 78.72 rồi fade. VO xong 78.12; sau đó còn 2.24s (≥0.8s yêu cầu). | `disclaimer_fiction` + `disclaimer_tts` (hai dòng trong một plaque nhỏ, 44px); `sub_outro` (= `outro_line`) | Ấn y≈760 (cao ≈110px); plaque y 950–1130, x 100–900; phụ đề y 1340–1460 (**không chạm plaque**: cách 210px) | Một nốt đàn tranh ngân, VO outro, sau đó im lặng hoàn toàn. |

## Phụ đề: nguyên văn từng mẩu

Nguyên văn lấy từ `text` trong `vo.json` mới (bằng script v3, đã khớp từng ký tự theo fact-check), chỉ cắt ở dấu câu hoặc ranh giới câu. Mốc ≈ ước theo số ký tự; chuẩn hoá bằng căn mốc từ audio trước khi khoá. Ghép các mẩu trong một nhịp ra đúng `text` của nhịp đó. Mọi mẩu tối đa 2 dòng ở 44px.

| Id | ≈ Bắt đầu–kết thúc (s) | Nội dung |
|---|---|---|
| `sub_b1` | 0.00–2.54 | Cầu vừa sửa xong… thì cả làng cùng ùa lên. |
| `sub_b2a` | 2.62–4.68 | Làng Đình Sinh, năm ấy có một nghìn người. |
| `sub_b2b` | 4.76–6.49 | Thư sang xóm Chợ đều qua một cây cầu. |
| `sub_b2c` | 6.57–8.86 | Luật làng: chưa thấy biên nhận thì gửi lại. |
| `sub_b3` | 9.08–12.04 | Sáng ấy, cầu gãy. Thư không qua, biên nhận không về. |
| `sub_b4a` | 12.26–14.03 | Ai cũng gửi lại. Rồi gửi lại nữa. |
| `sub_b4b` | 14.11–16.26 | Đầu cầu, người đưa tin đứng chen kín. |
| `sub_b5a` | 16.48–19.44 | Trưa, cầu sửa xong. Cả đám đông cùng dồn lên một lúc. |
| `sub_b5b` | 19.52–21.52 | Cầu lại quá tải, lại phải đóng. |
| `sub_b6a` | 21.66–24.88 | Cụ Bá đặt lệ mới: mỗi lần gửi lại, chờ lâu gấp đôi lần trước. |
| `sub_b6b` | 25.04–27.86 | Cộng thêm một khoảng bốc thăm, để không ai trùng giờ ai. |
| `sub_b6c` | 28.02–30.20 | Quá năm lần thì thôi, báo lại cho người gửi. |
| `sub_b6d` | 30.36–31.88 | Cái giá: thư đến chậm hơn. |
| `sub_b7a` | 31.96–34.18 | Trong hệ thống, cảnh ấy là retry storm: |
| `sub_b7b` | 34.30–38.20 | retry dồn dập làm một dịch vụ đang hồi phục lại quá tải lần nữa. |
| `sub_b8a` | 38.34–39.99 | Chờ lâu gấp bội sau mỗi lần — |
| `sub_b8b` | 40.11–42.43 | ví dụ gấp đôi — là exponential backoff. |
| `sub_b8c` | 42.51–45.30 | Thường có một mức trần, để không chờ quá lâu. |
| `sub_b9a` | 45.52–48.59 | Nhưng nếu ai cũng chờ đúng bằng nhau, họ lại cùng tới một lúc. |
| `sub_b9b` | 48.71–51.90 | Thêm một khoảng ngẫu nhiên — jitter — để rải các lần thử ra. |
| `sub_b10a` | 52.06–54.97 | Và phải có giới hạn: mỗi request chỉ thử lại vài lần. |
| `sub_b10b` | 55.05–57.08 | Cả hệ thống cũng nên có retry budget — |
| `sub_b10c` | 57.16–59.42 | hết ngân sách thì báo lỗi, không thử nữa. |
| `sub_b11a` | 59.64–61.45 | Khác với làng ở chỗ: trong hệ thống, |
| `sub_b11b` | 61.53–63.81 | một yêu cầu có thể được thử lại ở nhiều tầng. |
| `sub_b11c` | 63.89–64.91 | Mỗi tầng thử bốn lần, |
| `sub_b11d` | 64.99–67.80 | ba tầng chồng lên nhau có thể thành sáu mươi tư lần. |
| B12 | 68.02–71.76 | thay bằng cartouche đỏ son `closing_line` (cùng nguyên văn: "Ai cũng thử lại ngay thì không ai qua được. Chờ một chút là giúp cả làng.") |
| `sub_b13a` | 71.84–73.46 | Nhưng rồi… chuyện lớn nhất năm ấy |
| `sub_b13b` | 73.50–75.20 | lại nằm ở cuốn sổ duy nhất của làng. |
| `sub_outro` (= `outro_line`) | 75.80–78.72 | Follow kênh và ấn thích để không bỏ lỡ video mới! |

Các mẩu tắt ≥0.08s trước khi mẩu sau in; cột "kết thúc" là mốc giữ lý tưởng, motion-producer thu về `start` mẩu sau − 0.08s khi có chồng. Phụ đề là lớp phủ riêng, không lật cùng tranh.

## Bảng biến chữ (tái dùng cho bản EN, tạm dừng)

Thuật ngữ giữ nguyên chính tả gốc trong mọi ngôn ngữ. Chuỗi có " — " tách thành tiêu đề + dòng phụ (tách ở " — " đầu tiên). Mũi tên, ✓, ✗, "…", dấu tròn vẽ bằng hình (trừ khi ghi "glyph").

| Khoá | Giá trị VI | Ghi chú |
|---|---|---|
| `hook_text` | Cầu vừa sửa xong — cả làng ùa lên | plaque B1; script on-screen nhịp 1; `ASSUMPTION` |
| `village_name` | Làng Đình Sinh | cartouche B2 dòng 1 |
| `village_stats` | 1.000 người · 1 cây cầu | dấu chấm ngăn nghìn (EN: 1,000); script on-screen nhịp 2 (cartouche "Làng Đình Sinh · 1.000 người · 1 cây cầu"); `ASSUMPTION` |
| `rule_resend` | không thấy biên nhận → gửi lại | chip B2, mono 44, 1 dòng (≈30 ký tự); kiểm glyph "→"; script nhịp 2 |
| `head_broken` | Cầu gãy — biên nhận không về | plaque B3; script nhịp 3 |
| `head_all` | Ai cũng gửi lại — liên tục | plaque B4; script nhịp 4 |
| `head_overload` | Sửa xong — dồn lên — lại đóng | plaque B5; script nhịp 5; tách ở " — " đầu: "SỬA XONG" + "dồn lên — lại đóng" |
| `head_rule` | Chờ gấp đôi · bốc thăm thêm · tối đa 5 lần | plaque B6; script nhịp 6; tách ở " · " đầu: "CHỜ GẤP ĐÔI" + "bốc thăm thêm · tối đa 5 lần"; **5 là minh hoạ** (`ASSUMPTION`, fact-check: không phải con số khuyến nghị) |
| `storm_title` | RETRY STORM — bão thử lại | plaque B7; script nhịp 7; `FACT [S1][S3]` |
| `backoff_title` | EXPONENTIAL BACKOFF — có trần | plaque B8; script nhịp 8: `exponential backoff` + "(có trần)"; `FACT [S1][S2][S5]` |
| `backoff_seq` | 1 → 2 → 4 → 8 … | chip B8, mono 64; **minh hoạ**, đơn vị tuỳ ý (fact-check); không thêm đơn vị; kiểm glyph "→", "…" |
| `jitter_title` | JITTER — thêm ngẫu nhiên | plaque B9; script nhịp 9: `jitter` = thêm ngẫu nhiên; `FACT [S1][S2]` |
| `limit_title` | RETRY LIMIT — mỗi request | plaque B10 (nửa đầu); "mỗi request" lấy từ VO; `FACT [S3][S4]` |
| `budget_title` | RETRY BUDGET — cả hệ thống | plaque B10 (nửa sau, thay `limit_title` ≈55.0); "cả hệ thống" lấy từ VO; `FACT [S4]` |
| `differs_label` | Khác với làng — nhiều tầng cùng thử | plaque B11; script nhịp 11; `FACT [S4]` |
| `multi_formula` | → tới 4 × 4 × 4 = 64 | chip B11, mono 64 (≈19 ký tự, ≈720px); kiểm glyph "×", "→"; "tới" giữ vì S4 viết "may create"; script nhịp 11 |
| `multi_source` | Nguồn: Google SRE Book | serif 44, hiện cùng/ngay sau `multi_formula` (**bắt buộc** hiện khi `multi_formula` còn trên hình); script nhịp 11 |
| `closing_line` | Ai cũng thử lại ngay thì không ai qua được. Chờ một chút là giúp cả làng. | cartouche đỏ son 2–3 dòng; nhãn `OPINION` trong script (câu kết series, đúng về kỹ thuật) |
| `next_ep` | Tập sau — Một cuốn sổ, một ngọn đèn dầu | plaque B13: "TẬP SAU" + "Một cuốn sổ, một ngọn đèn dầu"; script nhịp 13 |
| `outro_line` = `sub_outro` | Follow kênh và ấn thích để không bỏ lỡ video mới! | phụ đề cháy nguyên văn; lấy từ `series/dinh-sinh/outro.vi.txt`, **không sửa** |
| `disclaimer_fiction` | Làng Đình Sinh là làng hư cấu. | theo `publish-notes.md` |
| `disclaimer_tts` | Giọng đọc được tạo bằng TTS. | |
| `sub_*` | xem bảng phụ đề | đồng bộ với `vo.json` (`text`) |

## Nhân vật và prop dùng

**Nhân vật (`cast.js`):** `cam` (B1, B2, B3, B12), `drawCourier('quyt'|'dua'|'mit'|'na', …)` (B1, B4, B5, B12; `mit` ở B6), `baHai` (B4, B6), `chuTao` (B4), `cuBa` (B6), `ongLanh` (B13), `danNonLa` (B1, B4, B5, thợ vá B5). Không gắn tên chữ lên hình. Đã đối chiếu `series/dinh-sinh/cast.md`; Cam, Dừa, bà Hai (mảng đỏ) **không đứng sát nhau**; bác Thiết không xuất hiện.

**Prop:** cầu tre ở 4 trạng thái; biển chặn; bảng luật sân đình; hũ thăm + thăm giấy cuộn; nắm hạt gạo; lá thư giống hệt nhau; biên nhận dấu tròn đỏ; sổ dày gáy đỏ; đèn dầu; server icon; biểu đồ cột / hai trục chấm / cây ô ba tầng.

## Ghi chú cho motion-producer

- Mọi `start` lấy từ `vo.json` mới (đã dùng ở bảng "Lưới thời gian"); frame = round(giây × 24). Đặt VO ở frame 0, không đổi tốc độ. **Tổng 1929 frame** (80.375s).
- **Đuôi bắt buộc:** ấn đỏ + `disclaimer_fiction` + `disclaimer_tts` **hiện đúng lúc** outro bắt đầu (75.80), plaque giữ ≥3s, kết thúc hình ≥0.8s sau khi outro đọc xong (thực tế 2.24s). Phụ đề outro ở vị trí chuẩn (y 1340–1460), plaque ở y 950–1130: **không chồng nhau, không dưới y=1470**. Kiểm trên khung UI TikTok/Reels/Shorts.
- Wash nhịp 13 → giấy trắng nằm trong khoảng lặng 75.20–75.80; không bắt đầu trước khi VO nhịp 13 kết thúc (75.20).
- **Mõ một lần duy nhất** (≈31.78). Không dùng mõ cho tick, "cộp", cầu gãy hay biển hạ.
- **⚠ Ba thành phần của lệ phải đủ trên hình (fact-check):** backoff (B8) **và** jitter (B9) **và** giới hạn số lần / retry budget (B10). Không bỏ jitter hay budget để cho gọn. Ở B9 phải thấy rõ "chỉ backoff thì vẫn dồn thành cụm" (trục trên) trước khi "rải" (trục dưới).
- **⚠ B8:** dãy `1 → 2 → 4 → 8 …` là **ví dụ** (VO "ví dụ gấp đôi"); không vẽ như định nghĩa duy nhất. Hai cột sau chạm vạch trần phải **ngang nhau**. Không có đơn vị thời gian (giây/phút) trên hình.
- **⚠ B9:** không vẽ công thức jitter (không "Full Jitter" hay biến thể có tên); thăm giấy cuộn chỉ là ẩn dụ "ngẫu nhiên".
- **⚠ B10:** hạt gạo trên bảng luật (không thóc, không thẻ tre); **không** vẽ token bucket, không phần trăm, không con số trên nắm gạo hay bộ đếm.
- **⚠ B11:** `multi_formula` đi kèm `multi_source` mọi lúc; hình là bốn nhóm × 16 = **64** vạch và ba tầng nhân bốn; chữ "tới" (không viết "là 64"), VO nói "có thể thành". Không vẽ database có tên hay nhãn "backend/frontend/JavaScript"; không nêu "ba lần thử lại". Ẩn dụ không khớp là điểm chính: **làng chỉ có một lớp người gửi**, hệ thống nhiều tầng.
- **⚠ B5 và B6:** không dùng thẻ tre cho thăm hay ngân sách (bible §4: thẻ tre là rate limit token, tập 25).
- **B13:** ông Lành có đủ kính tròn + râu dê + sổ **gáy đỏ** + bút lông (cast.md); sổ **một cuốn duy nhất, rất dày**; đèn dầu vàng nhỏ; không thêm cuốn sổ nào khác.
- **Cam / Na (nhiều cảnh cầu):** khăn đỏ cần dải teal nhạt phía sau và ≥150px giấy quanh khăn; khăn trắng của Na trước dải teal; Dừa (áo đỏ) và bà Hai (yếm đỏ) không đứng sát Cam; kiểm trên điện thoại.
- **Đám đông:** "hàng trăm người" chỉ gợi bằng 16–20 hình chồng lên nhau và cắt ra khỏi khung; không đếm bằng chữ.
- **Vàng:** kiểm diện tích vàng từng cảnh <12%; cầu, biển, bảng luật, sân đình **không** tô vàng.
- Kiểm thử trên điện thoại: xem preview trong khung UI TikTok/Reels/Shorts (phụ đề không bị che, phải/dưới trống).
- Không thêm lời đọc, thuật ngữ, con số hay nhãn kỹ thuật ngoài bảng biến. Phát hiện ý kỹ thuật cần đổi → ghi vào "Vấn đề cần xử lý" và báo quay lại fact-check.

## Điểm chưa chắc / cần user hoặc lead xem

1. **Mốc con (≈) là ước theo số ký tự.** Cần căn mốc từ audio (silencedetect + onset), đặc biệt: B6 (10s, 4 ý, 4 mẩu phụ đề), B8 (3 mẩu), B10 (hai plaque nối tiếp), B11 (4 mẩu, `sub_b11c` ngắn).
2. **Mốc cố định đã chắc:** mọi mốc đầu/cuối nhịp và outro (75.80–78.12) đến từ `vo.json` mới; đuôi 2.24s do tôi chọn (hình hết 80.36s = frame 1929), ≥2.2s theo yêu cầu.
3. **Phát âm / nhận dạng.** `retry`, `retry storm`, `exponential backoff`, `jitter`, `retry budget` đã ở trạng thái `ok` trong `pronunciation.tsv` (fact-check v3, `budget` là `ear-ok`); `request` chưa có dòng, `Follow` ở outro. QA nghe lại toàn bộ VO, nhất là "retry storm" và "request".
4. **Mõ không nằm trong VO.** Script ghi "(tiếng mõ)" ở nhịp 7, VO không đọc. Mõ thêm như SFX ≈31.78 trong gap 31.66–31.96; lật 2D collapse 31.60–31.78 và mở 31.80–32.10 (phần mở chồng lên 0.14s đầu của VO nhịp 7, không che chữ vì phụ đề là lớp riêng và plaque rơi ≈32.3).
5. **Khung 5 lần ("tối đa 5 lần") và "bốn lần mỗi tầng"** là con số minh hoạ / theo S4; trên hình "5" chỉ ở chuỗi `head_rule`, bộ đếm là 5 ô tròn không số. Nếu muốn bỏ hẳn "5" khỏi bộ đếm, chuyển sang "vài ô" nhưng sẽ lệch script nhịp 6 on-screen.
6. **Phụ đề ngắn hơn quy tắc max(1.8s, nói + 0.6s):** `sub_b6d` (≈1.52s, VO 1.38s), `sub_b8a` (≈1.65s), `sub_b11c` (≈1.0s, VO 1.1s), `sub_b13a` (≈1.62s), `sub_b13b` (≈1.7s), `sub_b2c` đủ. Mẩu sau thay ngay; QA xác nhận đọc kịp. `sub_b11c` chỉ ngắn vì "Mỗi tầng thử bốn lần," là một vế riêng; không ghép được vì ghép sẽ thành 3 dòng. Có thể ghép `sub_b8a` + `sub_b8b` thành một cartouche 3 dòng nếu chấp nhận được (hiện không).
7. **B6 dày (10s, 4 ý, 3 hàng trên bảng, 3 nhân vật).** Nếu QA thấy rối: bỏ Mít/bà Hai ở 6C (chỉ giữ ô khoá + lá thư quay về), hoặc bỏ mặt trời ở 6D (giữ Mít bước chậm).
8. **B1 chỉ 2.32s** (một chuyển động: đám đông ùa lên, cầu võng). Ngoại lệ có chủ ý cho hook; kiểm trên điện thoại xem "cầu võng + đông" đọc ra trong 2.3s.
9. **B3 (2.88s) có ba chuyển động** (gãy → thư dồn → ô chấm). Nếu quá dày, bỏ chuyển động thư dồn (đã có ở B4).
10. **B10 hai plaque trong một nhịp** (`limit_title` rồi `budget_title` ≈55.0): trái quy ước "một plaque mỗi nhịp" nhưng cần vì hai ý khác nhau (giới hạn mỗi request / ngân sách cả hệ thống). Có thể đổi thành một plaque `limit_title` và dòng chip `retry budget` ở nửa dưới nếu thấy rối.
11. **Chữ lấy từ VO, không từ cột on-screen của script:** "mỗi request", "cả hệ thống" (B10), "bão thử lại" (có trong on-screen nhịp 7), "có trần" (on-screen nhịp 8). Hai chữ đầu là VO nguyên văn; nếu muốn đúng tuyệt đối on-screen, bỏ dòng phụ của hai plaque B10.
12. **Dáng/prop chưa có trong `cast.js`:** ông Lành ôm sổ trước ngực, cụ Bá cầm cuộn giấy, bà Hai nhận thư, thợ vá buộc lạt: dựng bằng prop vẽ thêm; nếu gượng thì thêm dáng vào `cast.js` + `cast.md` (cộng thêm).
13. **Cầu tre dựng lại từ ds07:** tôi chưa mở `episodes/2026-007-ds07-hai-con-dao-mot-don/video/` nên chưa biết cầu đã là hàm tái dùng hay chưa; ds07 chưa qua QA (untracked). Nếu ds07 đổi thiết kế cầu, ds08 theo bản mới nhất.
14. **Bảng màu / chuyên gia:** cast chưa được user xem lại; 24 fps chưa xác nhận trên từng nền tảng; safe zone chưa xác minh; chưa có chuyên gia kiểm tra bảng màu/chất liệu (bible §8). Hai điểm từ memory dự án: tránh vàng chiếm diện tích lớn (đã áp dụng, kèm kiểm diện tích), tách màu nhân vật/đạo cụ/nền (đã áp dụng cho Cam, Dừa, Na, bà Hai, ông Lành).

## Vấn đề cần xử lý (để quay lại script/fact-check hoặc người quyết)

Không sửa script/VO/fact-check. Chỉ ghi nhận:

1. **Không phát hiện vấn đề kỹ thuật mới** từ việc dựng hình: sơ đồ B7–B11 chỉ vẽ lại các câu đã verified (S1–S5) trong fact-check. Các chi tiết minh hoạ thêm (5 ô bộ đếm, nắm gạo, dãy 1 → 2 → 4 → 8) đều theo script/bible, không phải phát biểu kỹ thuật mới.
2. **Outro** là lời kêu gọi kênh, không phải phát biểu kỹ thuật; không có nhãn FACT/OPINION (bible §5).
3. Cột "Thời điểm" của script (~92s) lệch ~12s so với `vo.json` (78.12s gồm outro); đã bỏ.
4. Script nhịp 5 ghi tấm biển "đóng cầu"; storyboard vẽ biển bằng dấu X (không chữ) vì chữ "đóng cầu" không nằm trong cột on-screen. Nếu muốn có chữ, thêm vào on-screen của script (báo lại).

## Metadata đăng bài (nháp)

> `publisher-prep` hoàn thiện thành `publish.md`. Không clickbait; chỉ hứa điều video có (retry storm; exponential backoff có mức trần; jitter; retry limit và retry budget; nhiều tầng cùng thử có thể thành 64 lần theo Google SRE Book). Chỉ bản VI (EN tạm dừng). Không nêu công ty/nhà cung cấp ngoài nguồn Google SRE Book đã ghi trên hình.

- **Tiêu đề:** Cầu vừa sửa xong, cả làng ùa lên — retry storm (Chuyện làng Đình Sinh #8)
- **Mô tả:**
  ```
  Cầu sang xóm Chợ gãy, ai cũng gửi lại thư. Khi cầu sửa xong, cả đám đông cùng dồn lên một lúc và cầu lại quá tải. Cụ Bá đặt lệ mới: mỗi lần gửi lại, chờ lâu gấp đôi lần trước; cộng thêm một khoảng bốc thăm để không ai trùng giờ ai; quá năm lần thì thôi, báo lại cho người gửi. Cái giá: thư đến chậm hơn.
  Trong hệ thống, cảnh ấy là retry storm: retry dồn dập làm một dịch vụ đang hồi phục lại quá tải lần nữa. Chờ lâu gấp bội sau mỗi lần (ví dụ gấp đôi) là exponential backoff, thường có một mức trần. Nhưng nếu ai cũng chờ đúng bằng nhau thì họ lại cùng tới một lúc, nên thêm một khoảng ngẫu nhiên (jitter) để rải các lần thử ra. Mỗi request chỉ thử lại vài lần; cả hệ thống cũng nên có retry budget, hết ngân sách thì báo lỗi, không thử nữa. Khác với làng: trong hệ thống, một yêu cầu có thể được thử lại ở nhiều tầng. Mỗi tầng thử bốn lần, ba tầng chồng lên nhau có thể thành 64 lần (4 × 4 × 4; nguồn: Google SRE Book).
  Chuyện làng Đình Sinh, tập 8/30.

  Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
  ```
- **Hashtag:** #ChuyệnLàngĐìnhSinh #RetryStorm #SystemDesign #LậpTrình #KỹSưPhầnMềm #HọcIT
- **Ghi chú nền tảng:** Facebook Reels bật khai báo AI; TikTok bật nhãn AI cho tới khi xác minh; YouTube Shorts không bắt buộc theo tiêu chí hiện tại, trả lời trung thực nếu Studio hỏi về giọng tổng hợp. Con người đăng, agent không tự đăng. Phụ đề/SRT phải có câu outro.
- **Nguồn (để mô tả/bình luận ghim nếu cần):** S1–S5 (chi tiết ở `research/sources.md`; fact-check đã đối chiếu nguyên văn). Số 64 theo S4 (Google SRE Book, "may create 64 attempts").

## Lịch sử sửa
- **v1 (2026-10-27)** — bản đầu theo `script.vi.md` v3 và `vo.json` mới (13 nhịp + outro, 78.12s; outro 75.80s; đuôi +2.24s → 1929 frame, 80.375s).
