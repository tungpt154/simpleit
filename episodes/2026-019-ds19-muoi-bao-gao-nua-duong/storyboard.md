# Storyboard — 2026-019-ds19-muoi-bao-gao-nua-duong

- **Tập:** ds19 "Mười bao gạo đi nửa đường" (tập 19/30) · `script.vi.md` **v2.1** (nhịp 8 "Trong hệ thống") · fact-check `passed` (v2; v2.1 chỉ đổi cụm cố định, xem changelog trong `fact-check.md`). Chỉ bản **vi**.
- **Công cụ chính:** `lemo-opuscar`, style `dong-ho`, 1080×1920, **24 fps**. Cấu trúc như ds16: mặt trước (chuyện làng) → lật 2D sang mặt sau (Engineering, một điểm nhấn đỏ) → lật về (câu kết) → teaser → đuôi (disclaimer + outro). Mã dựng: `video/` (`story.js` mốc, `front.js` mặt trước, `back.js` mặt sau, `props19.js` đạo cụ mới, `main.js`, `mix.py`, `build.sh`).
- **Thời lượng — từ `vo.json` mới** (Thanh Bình, gap 0.3s, `total` 88.10s): 14 nhịp + nhịp `outro` (nhịp 15). Nhịp 14 hết 85.18s; gap 0.6s; outro 85.78–88.10s. Đuôi 1.40s → hình hết **89.50s = 2148 frame**. VO đặt tại 0.00s, không cắt, không giãn.
- **Mốc con:** đo từ audio (`silencedetect` -38 dB/0.1s từng `beat_XX.wav` + `tools/align.py`), ghi trong `story.js`; chưa kiểm bằng tai.
- **Mõ:** đúng **một** lần, **39.04s** (gap nhịp 7→8 là 38.92–39.22), lúc lật sang mặt sau. Mọi tick/cộp dùng woodblock/foley.
- **Nhãn bắt buộc:** `disclaimer_fiction` + `disclaimer_tts` hiện lúc outro bắt đầu (85.78s) cùng phụ đề outro nguyên văn "Follow kênh và ấn thích để không bỏ lỡ video mới!".
- **Quy tắc áp dụng (lead + bài học QA ds16):** không vàng phủ rộng (vàng chỉ ở dải đất hẹp + màu cố định nhân vật); chữ mặt trước không xuyên mặt sau (chỉ hình mờ ~8%, tắt hẳn trước 41.2s); phụ đề ≤ 2 dòng, ≤ 66 ký tự/mẩu; chữ mặt sau ≥ 44px; nội dung giữ trong x ≤ 900; không khung mặt sau trống > 1s; hàng lặp có đếm được là 10 bao (kim tự tháp 4+3+2+1); không số liệu ngoài script ("5.000", "10", "−10", "+10" đều có trong script, là minh hoạ), không tên sản phẩm, không thêm khẳng định.
- **Nhân vật (cast.md):** ông Lành (áo đỏ, `noLedger`), người giữ sổ đình (`giuSoDinh`, giữ sổ xóm Đoài ở nhịp 7), chú Tào, bà Hai, bác Thiết. Xe bò + con bò vẽ mới (không có trong cast).

## Lưới thời gian (frame = round(giây × 24))

| Nhịp | VO | Tờ | Ghi chú |
|---|---|---|---|
| B1 hook | 0.00–1.68 | H | Hai sổ ("Xóm Đông −10", "Xóm Đoài —"), xe bò gãy trục (bánh nằm bẹp, đuôi xe chạm đất), 10 bao còn nguyên trên xe. Plaque "10 BAO GẠO / biến mất trên giấy" |
| B2 | 1.98–7.50 | S | Cartouche "Làng Đình Sinh · 5.000 người"; mái nhà; năm bàn sổ (4.60–5.32); kho Đông đầy bao (5.80–6.8), kho Đoài chỉ 1 bao (6.72–7.15) |
| B3 | 7.80–12.28 | U | Plaque "Một cuốn sổ — ghi là xong"; ông Lành + bàn + một sổ lớn; dòng "Đông −10 · Đoài +10" viết 8.95/9.85, gạch dưới 10.70, ✓ 11.80 |
| B4 | 12.58–19.70 | W | Plaque "Hai cuốn sổ — hai lần ghi"; sổ Đông "−10" (14.55); xe ra khỏi kho Đông 15.3–16.05; gãy trục 16.70; quay về 17.40–18.28; sổ Đoài nét đứt + "?" (18.30–19.20) |
| B5 | 20.00–24.24 | X | Bà Hai, hai sổ, hai mũi tên về bảng nhỏ; "−10" đỏ (21.30); "?"; plaque "Không mất gạo — sổ ghi dở" (22.40); xe còn nguyên 10 bao + ✓ (22.42/22.80); bút chì ở sổ Đoài (23.12) |
| B6 | 24.54–30.86 | Y | Plaque "Cách 1 / từng bước · có cách gỡ"; sổ Đông "−10" rồi dòng mới "+10 (hoàn)" (29.55) **không gạch dòng cũ**; ba chặng đá + mũi tên quay lại (25.20–26.45); xe quay về kho Đông, bao dỡ xuống (27.20–28.70) |
| B7 | 31.16–38.92 | Z | Plaque "Cách 2 / cùng giữ chỗ — chờ một tiếng hô", đổi thành "cái giá: chậm, người hô vắng thì treo" (36.40); hai dòng bút chì (nét đứt, mờ) 32.55/32.95; chú Tào hô "Ghi!" 34.30; tô mực 34.95; chú Tào đi (37.15), dòng quay lại bút chì (37.0), ghế trống + đồng hồ cát |
| flip | 38.86–39.36 | — | mõ 39.04 |
| B8 | 39.22–44.02 | Back | "DISTRIBUTED TRANSACTION"; Database A / Database B, mũi tên đỏ ghi A→B (42.35) |
| B9 | 44.32–52.48 | Back | `atomicity` · tất cả hoặc không gì; một ô `database` khoá kín hai thao tác (✓✓ 47.6/48.0, rồi hai thẻ thành nét đứt = "không gì" 49.10); hai ô Database A/B, ổ khoá (50.85) vỡ đôi, vết nứt đỏ (51.50) |
| B10 | 52.78–61.74 | Back | `saga`; ba ô bước nối nhau (54.14–54.74), ba mũi tên ngược đỏ (55.70–56.30), chip `compensating action`; sổ nhỏ "− ||| / + |||" (gỡ = ghi thêm, dòng cũ vẫn còn, vòng đỏ 58.95); ô giữa gạch chéo (dở dang, 60.0), con mắt nhìn vào (60.86), chip "⚠ trạng thái dở dang bị nhìn thấy" |
| B11 | 62.04–69.64 | Back | `two-phase commit (2PC)`; ô `coordinator` (biểu tượng chú Tào + đèn), hai ô bên có bàn tay giơ (64.25) + ổ khoá (64.80), chip `prepare` → `prepare → commit`; đèn tắt + vòng đỏ (66.70/67.05), đồng hồ cát; chip "coordinator hỏng giữa chừng = treo" |
| flip | 77.40–77.90 | — | lật về mặt trước |
| B12 | 69.94–77.46 | Back | "KHÁC VỚI LÀNG"; xe gãy hiện rõ (71.10) rồi chìm trong sương (72.70), chấm "…" (74.0–74.6), chip "không thấy xe gãy — / chỉ thấy im lặng"; thẻ số hiệu + vòng lặp + hai mũi tên gửi → sổ chỉ **một** dòng + ✓ đỏ (76.50) |
| B13 | 77.76–82.16 | K | Cartouche đỏ 3 dòng (77.82 / 79.45 / 80.95); hai sổ đều có dòng ("−10", "+10"); xe đi tiếp tới kho Đoài, bao dỡ xuống; con ấn góc tranh (81.50) |
| B14 teaser | 82.46–85.18 | T | Plaque "Tập sau: Lò rèn làm đủ thứ"; lò đỏ lửa s=1.5, bác Thiết, nồi, dao, cuốc, bản lề |
| wash | 85.18–85.78 | — | về giấy trắng |
| outro | 85.78–88.10 (hình hết 89.50) | — | ấn + plaque 2 dòng (disclaimer) + phụ đề outro, cùng lúc |

## Điểm nhấn đỏ (mặt sau, mỗi thời điểm một nhóm)
B8 mũi tên ghi · B9 vết nứt khoá · B10 mũi tên ngược (nhóm ba, đổi sang mực đen khi vòng đỏ xuất hiện) → vòng đỏ dòng cũ · B11 vòng đỏ quanh coordinator · B12 ✓ đỏ. Mặt trước: đỏ chỉ ở "−10" tổng của bà Hai (script ghi "đỏ son"), cartouche câu kết, ấn.

## Bảng biến chữ
Nằm trong `video/story.js` (`TXT`), khớp cột On-screen của script: `hook_text`, `village_head`, `one_head`, `two_head`, `lost_head`, `way1_head`, `way2_head`/`way2_cost`, `dt_head`, `atom_head`/`atom_sub`, `saga_head`, `chip_comp`, `chip_warn`, `tpc_head`, `chip_prepare`/`chip_commit`, `chip_coord_*`, `differs_*`, `closing_*`, `next_ep`, `outro_line`, `disclaimer_*`. Chữ ngoài script (đều lấy từ VO hoặc nhãn hình): "Xóm Đông", "Xóm Đoài", "Database A/B", "database", "coordinator", "Ghi!", "−10", "+10", "+10 (hoàn)", "Đông −10 · Đoài +10".

## Ghi chú cho QA / người nghe
- Hình xe bò là hình mới; ván "gãy trục" = bánh nằm bẹp phía sau + thân xe chúi xuống.
- Nhịp 7 vẽ cảnh "đã tô mực" rồi "chú Tào vắng → dòng quay lại bút chì": là hai tình huống kể liền nhau, không phải thời gian thật.
- `ghost` mờ tờ Z lên đầu mặt sau (hình, không chữ), tắt trước 41.2s.

## Nháp đăng bài (cho publisher-prep)
- **Tiêu đề:** Mười bao gạo đi nửa đường — khi một lần ghi chạy qua hai cuốn sổ
- **Mô tả:** Sổ xóm Đông đã trừ mười bao, xe gãy trục giữa đường, sổ xóm Đoài chưa cộng: mười bao "biến mất" trên giấy. Hai cách xử lý: saga (từng bước, có bước gỡ) và two-phase commit (cùng giữ chỗ, chờ người điều phối) — mỗi cách có cái giá riêng. Trong một cuốn sổ, ghi là xong; giữa hai cuốn sổ, phải tính cả lúc đang đi nửa đường.
- **Hashtag:** #systemdesign #distributedsystems #saga #twophasecommit #database #laptrinh #congnghe #chuyenlangDinhSinh
- **Chân bắt buộc:** theo `series/dinh-sinh/publish-notes.md` (làng hư cấu + TTS + khai báo AI).
