# QA — 2026-014-ds14-cuon-so-day-qua

## Vòng 1 (2026-10-28) — Kết quả: PASSED (có điều kiện nghe tai)
**0 blocker, 0 major, 5 minor, 4 mục cần người nghe, 2 info.**
File kiểm: exports/2026-014-ds14-cuon-so-day-qua.vi.all.mp4, captions/ds14.vi.srt (36 cue), script.vi.md v2.3, fact-check.md (passed), storyboard.md, assets/LICENSES.md, assets/audio/vo.vi/vo.json (15 nhịp), exports/_build/events.json + tail.json. QA không nghe được audio; dùng Whisper medium (scripts/tts/tts.sh) trên vo.vi.wav làm proxy. Đã xem lưới khung 1 khung/giây (84 khung, cả 14 nhịp, mặt sau, đuôi) và khung đầy đủ tại 1.5s, 31s, 40s, 63s, 74s, 77.5s, 82s.

## Kỹ thuật (ffprobe + ebur128)
- 1080x1920, H.264 yuv420p, AAC 48 kHz stereo, **24 fps** (ngoại lệ Lemo, như ds13), **83.75s** (30-90s đạt).
- Loudness **-14.0 LUFS**, LRA 2.7, true peak **-1.6 dBFS** (đạt, không clip).
- events.json: đúng **một** `mo` ở **34.74s** (khớp LICENSES.md và storyboard; gap trước VO nhịp 7 bắt đầu 34.92). Không dùng mõ chỗ khác.
- Nhạc có lấn lời: không đo được riêng, cần tai.

## Nội dung
- **VO khớp script v2.3**: 14 nhịp + outro trong vo.json khớp cột VO; nhịp 7 là "Trong hệ thống…" (không còn "Trong phần mềm"). Phụ đề SRT cue 1-34 ghép lại = lời đọc; cue 35 = outro nguyên văn "Follow kênh và ấn thích để không bỏ lỡ video mới!"; cue 36 = hai dòng disclaimer.
- **Chữ trên hình** khớp bảng biến chữ/ script: "5.000 NGƯỜI · 1 cuốn sổ · 1 người ghi", "5 XÓM · 5 cuốn sổ, 5 người giữ" + nhãn Đông/Đoài/Chợ/Bến/Thượng, "SHARDING / chia mảnh dữ liệu / (còn gọi: partitioning)", "SHARD", "PARTITION KEY / tên xóm", "MỖI SHARD", "scale out", "CROSS-SHARD QUERY / phải chờ shard chậm nhất", "KHÁC VỚI LÀNG / shard ≠ bản sao (replica)", cartouche đỏ câu kết, "TẬP SAU / Xóm Chợ quá đông". Thuật ngữ đúng chính tả. Không thấy khẳng định thừa, không PII.
- Nhãn opinion: câu kết (nhịp 13) là cartouche đỏ son theo thiết kế series. Không có số liệu kỹ thuật; các mốc 1.000/3.000/5.000 là minh hoạ, đúng script.
- Mặt trước không xuyên mặt sau (khung 34-35 chỉ có hình mờ). Đạt.
- Đuôi (79.06-83.69): giấy trắng + ấn + plaque 2 dòng "Làng Đình Sinh là làng hư cấu. / Giọng đọc được tạo bằng TTS." hiện cùng lúc với phụ đề outro nguyên văn. Đạt.
- Mô tả (publish): **chưa có publish.md** — QA kiểm lại khi publisher-prep tạo (cần dòng TTS, "làng hư cấu", nhãn AI).

## Phụ đề đọc kịp
Tối đa 2 dòng ở mọi khung, y ~1310-1460. Các mẩu ngắn: sub_b3a "Lúc một nghìn người:" 10.36-11.40 (1.04s, 4 từ, đọc kịp); sub_b8b "nhưng giữ những dòng khác nhau." 44.50-45.98 (1.48s, 6 từ, sát nhưng chấp nhận được vì cùng lúc đọc to và mẩu trước đã hiện); sub_b12b "Mỗi shard giữ phần riêng —" 1.40s (5 từ, đọc kịp). Cartouche đỏ B13 hiện hiệu ứng gõ chữ (khung 74s mới tới "Như…"): xem lỗi #3.

## Đối chiếu nhận dạng giọng (Whisper medium, vo.vi.wav)
| Điểm | ASR | Nhận định |
|---|---|---|
| "Trong hệ thống" nhịp 7 (34.9) | "Đông hệ thống" | ASR nhiễu, nhưng đây là điểm sửa v2.3: cần tai |
| sharding / shard / partition key | đúng cả | ok (cần tai cho cách đọc tiếng Anh) |
| cross-shard query nhịp 11 (~58) | "cross-hard query" | nghi nuốt âm /ʃ/ ; cần tai |
| "xóm Chợ" nhịp 14 | "xóm chịu" | nghi, cần tai (là tên xóm xuyên series) |
| "Khác với làng" nhịp 12 | "Tắc với làng" | nghi, cần tai |
| "Mỗi shard" nhịp 12 | "Mối shard" | nghi đọc "mối", cần tai |
| "Làng Đình Sinh" nhịp 2 | "Lành đỉnh sinh" | ASR nhiễu (đã gặp ở ds13), cần tai |
| "Follow" | "Follow kênh và ấn thích…" | ok |
| Các lỗi nhỏ khác ("việc cha", "hồ ấy", "Cãi giá") | nhiễu thông thường | không tính lỗi |

## Safe zone / hook / màu / nhấp nháy
- Tiêu đề plaque y ~260-420; phụ đề y ~1310-1460; chữ tối thiểu 44px; không chữ nào vượt x>900 trong các khung đã xem.
- Hook 0-3s: tắt tiếng vẫn hiểu ("5.000 NGƯỜI · 1 cuốn sổ · 1 người ghi", hàng người chờ trước sổ lớn).
- Vàng chỉ ở dải đất hẹp, nón lá, áo/túi nhỏ; không phủ khắp. Mặt sau chàm + một điểm đỏ.
- Teaser ở khung nhỏ: người giữ sổ xóm Chợ đầu hói bị vây kín ở giữa, bốn người giữ sổ quạt ở trên, đọc được ngay.
- Nhấp nháy: chỉ hai lần lật tờ (~34.7 và ~74) và các wash 0.24-0.6s; không > 3 lần/giây.

## Lỗi
| # | Timestamp | Mô tả | Mức độ |
|---|---|---|---|
| 1 | 81.28-83.74 | Âm thanh im **2.46s** cuối (silencedetect -45 dB; producer ghi ~1.56s). Hình giữ disclaimer đến 83.69. Dài hơn ds13 (~0.7s). Có thể người xem tưởng video lỗi/ bị cắt; không ảnh hưởng nền tảng. Đề xuất cắt đuôi còn ~1s sau "video mới!" hoặc để nhạc kết nhỏ dần. | minor |
| 2 | 0-3s (B1) và 3-10s (B2) | "Cuốn sổ dày như cái gối" vẽ thành khối xanh lục bo tròn, đọc giống bảng xanh/màn hình hơn là sổ (giống ds13 #2). Bù lại bởi plaque và phụ đề. Đề xuất thêm gáy đỏ, lớp trang. | minor |
| 3 | 73.5-75.5 (B13) | Cartouche đỏ gõ chữ từng phần: câu 1 ở 74s, câu 2 mới đang hiện; đọc kịp nhưng gấp với người tắt tiếng. Cần kiểm lại mốc cuối (toàn câu đủ hình bao lâu). | minor |
| 4 | khoảng 63 (B11) | Mặt sau mũi tên hơi rối (như producer báo): 5 mũi tên đi/về + đồng hồ cát cùng lúc; vẫn hiểu ý "một mũi muộn". Đề xuất giãn mũi tên hoặc tô đậm mũi muộn. | minor |
| 5 | 75.8-78.5 (B14) | Plaque "TẬP SAU" sát mái bốn quầy; quạt/bàn/người nhỏ (như producer báo) nhưng đám đông ở giữa đủ lớn, không ảnh hưởng hiểu. | minor |
| A | publish.md | Chưa có. | info |
| B | LICENSES.md | Đủ dòng (VCSL/VSCO CC0, mõ 34.74s một lần, SFX tổng hợp, font OFL, TTS đã được phép). Khớp events.json. | info |

## Cần người nghe tai trước khi đăng
1. "Trong hệ thống" (nhịp 7, ~34.9) có đúng "Trong", không bị nuốt thành "Đông".
2. Phát âm: sharding, shard (nhịp 7-12, kể cả "Mỗi shard" không thành "Mối"), partition key, cross-shard query (có đủ âm "sh"), Follow.
3. "xóm Chợ" (nhịp 6 và nhịp 14), "Khác với làng" (nhịp 12), "Làng Đình Sinh" (nhịp 2).
4. Nhịp ngắt câu, nhạc có lấn lời, mõ đúng một lần (log 34.74s), phụ đề vs. tiếng thật ở B3, B8, B12. Nếu nghe sai bất kỳ thuật ngữ nào: sửa pronunciation/tts_text và tạo lại nhịp (major).
5. Xem thử teaser và sổ ở khung nhỏ trong UI nền tảng.
