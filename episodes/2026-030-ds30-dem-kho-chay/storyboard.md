# Storyboard — 2026-030-ds30-dem-kho-chay

- **Tập:** ds30 "Đêm kho lương cháy" (tập 30/30, kết mùa 1) · `script.vi.md` **v2.1** (nhịp 7 "Trong hệ thống") · fact-check `passed` (+ changelog v2.1). Chỉ bản **vi**; mọi chữ là biến trong `video/story.js` (`TXT`).
- **Công cụ chính:** `lemo-opuscar`, style `dong-ho`, 1080×1920, **24 fps**. Mặt trước (chuyện làng) → **lật 2D sang mặt sau** (Engineering, mực chàm, một điểm đỏ) → lật về → câu kết → nhìn lại mùa → mồi mùa 2 → đuôi (disclaimer + outro).
- **Thời lượng — dựng từ `vo.json` MỚI** (Thanh Bình, gap 0.3s, `total` 84.72s): 15 nhịp + nhịp `outro` (nhịp 16, 82.40–84.72s). Hình hết **87.000s = 2088 frame** (đuôi 2.28s). `text` nhịp 1–15 khớp từng ký tự cột VO script v2.1 (so bằng mã `tools/check_subs.mjs`); nhịp 16 = `series/dinh-sinh/outro.vi.txt`. Header script ghi "~90–93s" là ước lượng cũ; VO thật 84.72s.
- **Mốc con:** `silencedetect` (−38 dB / 0.1s; −30 dB / 0.05s cho nhịp 6, 10, 12, 13, 14) trên từng `beat_XX.wav`; trong cụm giữa hai quãng lặng, từ đặt theo tỉ lệ âm tiết. Chưa nghe tai.
- **Nhạc / SFX:** đàn tranh (CC0), sáo (flute thay thế), woodblock, gong nhỏ, foley tổng hợp (lửa, trống gõ). **Mõ đúng MỘT lần: 31.30s (frame 751), lúc lật sang mặt sau** (gap nhịp 6→7). −14.0 LUFS, true peak −1.6 dBTP. License: `assets/LICENSES.md`.
- **Nhân vật (đều trong cast.md):** chú Tào, cụ Bá (cuộn giấy, vuốt râu), anh Tuần (trống), bà Hai, bác Thiết, ông Lành, người dân/em bé. Không nhân vật mới.
- **Kết mùa / teaser theo script:** nhịp 14 nhìn lại mùa (không giảng lại), nhịp 15 mồi "Mùa 2: Làng bắt đầu buôn bán với các làng khác…" đúng chữ outline/script. Không bịa nội dung mùa 2 ngoài câu đó.
- **Quy tắc áp dụng:** không vàng phủ rộng (vàng chỉ dải đất, màu nhân vật, lõi lửa; trời đêm là mảng đen phẳng); chữ mặt sau ≥44px; nội dung mặt sau ≤ x 900 (quét pixel sau lần dựng cuối: max 896); phụ đề ≤2 dòng; chip cách phụ đề ≥50px; không số liệu ngoài script (10.000, 50, 10 ngày, 3 ngày). Mặt sau không có số: vạch/ô/dòng là hình minh hoạ, **không phải RPO/RTO hay tần suất thật**; độ dài khoảng RPO/RTO trên trục chỉ là hình.

## Lưới thời gian

| Nhịp | VO | Nội dung | Tờ |
|---|---|---|---|
| B1 | 0.14–3.10 | Hook đêm: kho cháy, lửa nhảy sang gian đình; hai "kính" chứa hai cuốn sổ bắt lửa (2.30, 2.75) | H |
| B2 | 3.72–8.59 | Làng Đình Sinh · 10.000 người; kho + gian đình sát vách; thẻ "Sổ kho → Bản chép (gian đình, cạnh kho)", hai kính nối mũi tên | S |
| B3 | 9.08–11.57 | Ngày thường: rách trang, mở bản chép, tick | V |
| B4 | 12.02–16.29 | Đêm cháy: anh Tuần đánh trống, dân xách nước; hai sổ cháy rồi thành tro (15.93) | N |
| B5 | 16.72–19.71 | Sáng ra: đổ nát, tro, bà Hai và bác Thiết, dấu hỏi, bao gạo nét đứt | C |
| B6 | 20.14–31.0 | G1 cụ Bá lập lệ: 10 ô ngày, hòm gánh qua cầu sang làng bên · G2 mất tối đa 10 ngày (khung đỏ, lửa ô cuối), kho mở lại 3 ngày · G3 diễn tập dưới mái đình, mồ hôi, đường xa, trang cuối khuyết có X đỏ | G1–G3 |
| (lật) | 31.12–31.62 | mõ 31.30 | — |
| B7 | 31.48–36.58 | BACKUP & DISASTER RECOVERY: database → 3 bản sao; sét đỏ; khôi phục từ bản sao | mặt sau |
| B8 | 37.06–46.10 | Replica ≠ Backup: xoá dòng ở sổ chính, replica xoá theo, vòng lửa đỏ quanh cả hai | mặt sau |
| B9 | 46.56–50.04 | point-in-time backup, offsite: 3 bản sao có đồng hồ, cầu, hòm bên kia; lửa chỉ ở phía làng | mặt sau |
| B10 | 50.54–58.23 | RPO / RTO: trục bản sao cuối — đám cháy — mở lại kho; hai ngoặc; bản sao dời trái = thưa | mặt sau |
| B11 | 58.68–62.22 | Test restore: hòm → database sáng, dấu tick đỏ | mặt sau |
| B12 | 62.66–71.52 | Khác với làng: 4 mốc xa → dải mốc dày; mốc hỏng đỏ, mũi tên lùi mốc cũ, đồng hồ cát | mặt sau |
| (lật về) | 71.64–72.14 | | — |
| B13 | 72.0–74.68 | Kho dựng lại, hòm sổ mở ở làng bên; cartouche đỏ 2 dòng; ấn | K |
| B14 | 75.82–78.74 | "Hết mùa 1 · 50 → 10.000 người"; 11 khung nhỏ (ds01, 02, 03, 09, 14, 16, 21, 25, 28, 29, 30) mỗi 0.26s | R |
| B15 | 79.35–81.67 | "Mùa 2": làng nhìn từ trên cao, đường ra 4 làng mới, xe hàng lên đường | T |
| outro | 82.40–84.72 | Ấn + disclaimer hiện CÙNG LÚC câu outro; giữ tới 87.0s | giấy trắng |

## Cần nghe tai / sai lệch
- "ar-pi-ô", "ar-ti-ô" (tsv), "replica", "backup", "disaster recovery", "Follow". "RPO"/"RTO", "point-in-time backup", "offsite", "restore", "database" chỉ hiện chữ.
- Nhịp 14 nhìn lại mùa có 11 hình trong 3.1s (mỗi hình ~0.26s, tích luỹ) — đúng yêu cầu "nhanh", nhưng khó đọc từng hình; chủ series quyết có kéo dài nhịp không.
- Script có "Mùa 2:" trên nhãn teaser (outline không có chữ "Mùa 2"); đã làm theo script.

## Metadata đăng bài (nháp)
- **Tiêu đề:** Đêm kho lương cháy — backup khác replica thế nào? RPO, RTO và test restore
- **Mô tả:** Kho lương cháy, bản chép để ngay cạnh cháy theo. Cụ Bá lập lệ: bản sao theo kỳ cất ở làng bên, định mất tối đa bao nhiêu và mở lại trong bao lâu, mỗi mùa diễn tập. Trong hệ thống, đó là backup và disaster recovery: replica không phải backup; RPO, RTO; phải test restore. + chân mô tả bắt buộc theo `publish-notes.md` (làng hư cấu + TTS), bật khai báo AI.
- **Hashtag:** #ChuyenLangDinhSinh #SystemDesign #Backup #DisasterRecovery #RPO #RTO #KienTrucPhanMem #Backend #HocIT
