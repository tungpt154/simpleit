# QA — 2026-013-ds13-duong-dut-giua-hai-xom

## Vòng 1 (2026-10-28) — Kết quả: PASSED (có điều kiện nghe tai)
**0 blocker, 0 major, 6 minor, 3 mục cần người nghe, 2 info.**
File kiểm: exports/2026-013-ds13-duong-dut-giua-hai-xom.vi.all.mp4, captions/ds13.vi.srt (39 cue), script.vi.md v2.3, assets/audio/vo.vi/vo.json (15 nhịp), storyboard.md (bảng biến chữ), assets/LICENSES.md, exports/_build/{events,tail}.json. QA không nghe được audio; dùng Whisper medium (faster-whisper, qua scripts/tts/tts.sh) trên bản mix làm proxy. Đã xem 86 khung/1s + khung dày ở B11, B12, B13, B14, đuôi và khung đầy đủ ở B3, B4, B5, B6, B7, B8, B10.

## Kỹ thuật (ffprobe + ebur128)
- 1080x1920, H.264 yuv420p, AAC 48 kHz stereo, **24 fps** (ngoại lệ Lemo, docs/04), **86.000s** (30-90s đạt).
- Loudness **-14.0 LUFS**, LRA 2.6, true peak **-1.7 dBFS** (đạt -14 / <= -1 dBTP, không clip).
- events.json: đúng **một** `mo` ở **32.98s** (khớp LICENSES.md và storyboard; ngay sau lật mặt sau, trước VO nhịp 7 bắt đầu 33.16). Không dùng mõ ở chỗ khác.
- Nhạc có lấn lời không: không đo được riêng, cần tai.

## Nội dung
- **VO khớp script v2.3**: 14 nhịp + outro trong vo.json khớp cột VO (chỉ bỏ ký hiệu markdown). Nhịp 7 đúng "Trong hệ thống…". tts_text nhịp 8, 10 đọc "xi-ây-pi" cho CAP (pronunciation.tsv: ear-ok).
- **SRT / phụ đề cháy**: ghép cue 1-37 = lời đọc 14 nhịp (đủ dấu "…" và ngoặc kép). Cue 38 = outro nguyên văn outro.vi.txt. Cue 39 = hai dòng disclaimer. Phụ đề cháy ≤ 2 dòng ở mọi khung, y ~1310-1460; nhịp 13 thay bằng cartouche đỏ cùng nguyên văn.
- **Chữ trên hình** (86 khung) khớp bảng biến chữ storyboard từng ký tự: "BÁN TIẾP / hay ngừng?", "LÀNG ĐÌNH SINH / 3.000 người", "Số kho (xóm Đông)", "Quầy bà Hai (xóm Chợ)", "ĐƯỜNG ĐỨT", ba nhãn khung giờ, "BÁN TIẾP có thể bán quá / NGỪNG đúng, nhưng chờ", "CỤ BÁ QUYẾT tuỳ việc", biển "Mỗi nhà 1 đấu" / "Đợi thông đường", chip B6 (kể cả "giới hạn 1 đấu/nhà"), "NETWORK PARTITION / phân mảnh mạng", "CAP / khi có partition: C hay A", `consistency`, `availability`, "chỉ khi đường đứt", "C của CAP ≠ C của ACID", "NHẬN GHI → LỆCH", "giữ đúng → một bên từ chối", "CHỌN 2 TRONG 3" (✕ + gạch đỏ), "P = chịu được mạng chia cắt (partition tolerance)", "partition: không phải lựa chọn", "bình thường: CAP không ép phải chọn", "CHỌN THEO TỪNG THAO TÁC", A/C + "giới hạn" + "khôi phục & bù", "KHÁC VỚI LÀNG" + chip, cartouche đỏ câu kết, "TẬP SAU / Cuốn sổ dày quá". Không chữ thừa, không PII. Không có "CP"/"AP" ở bất kỳ khung nào.
- **Kỹ thuật nhịp 8-10, 13**: B8 cân đòn luôn thẳng, quả cân đỏ chỉ ở một đĩa, dải "chỉ khi đường đứt" có mặt suốt; chú thích "C của CAP ≠ C của ACID" hiện ~45.3-47.2 (đạt, đọc được ~1.9s). B9 chỉ hai bên cùng ghi rồi một bên bị chắn. B10: "chọn 2 trong 3" bị gạch, P có nhãn đầy đủ + "không phải lựa chọn", C và A sáng rồi chỉ C viền đứt (đúng "nới C"). B13 nguyên văn, đánh dấu opinion bằng cartouche/ấn (nhãn OPINION giữ theo thiết kế series). Không đưa số liệu kỹ thuật.
- **Mặt trước không xuyên mặt sau**: khung 33-36 chỉ có hình mờ của B6 (người, quầy, bàn), không còn chữ biển/chip. Đạt (bài học ds11).
- Đuôi: 81.3-86.0 giấy trắng + ấn + plaque 2 dòng "Làng Đình Sinh là làng hư cấu. / Giọng đọc được tạo bằng TTS." giữ đến hết; phụ đề outro nguyên văn "Follow kênh và ấn thích để không bỏ lỡ video mới!" Đạt. Im ~0.7s cuối theo thiết kế.
- Mô tả (publish): **chưa có publish.md**; mới có bản nháp trong storyboard (có dòng làng hư cấu + TTS). Cần kiểm lại khi publisher-prep tạo file.

## Đối chiếu nhận dạng giọng (Whisper medium, bản mix)
| Thuật ngữ / điểm | Kết quả ASR | Nhận định |
|---|---|---|
| CAP nhịp 8 (39.2) | "CIP" | tts_text là "xi-ây-pi"; ASR nghe "cip" như vòng storyboard. Cần tai. |
| CAP nhịp 10 (~58) | "CAP" | khác nhịp 8 → nghi đọc không nhất quán. Cần tai. |
| "C hay A" nhịp 10 | "C2A" | ASR nhiễu; cần tai. |
| "phải phải" nhịp 10 (53.2-53.6) | **lại xuất hiện**: "3 phải phải dễ gây hiểu sai" (2 lần, 2 lượt ASR độc lập) | có thể là lắp/lặp thật ở "…3 dễ gây hiểu sai". Cần tai; nếu có thật thì tạo lại nhịp 10. |
| "Khi đường đứt" nhịp 13 | ASR: "vì đường đứt" @74.62 (từ đầu có nhưng bị nhận khác) | từ đầu có mặt (74.56) nhưng chất lượng onset chưa rõ. Cần tai. |
| availability / consistency / network partition / partition | đúng cả | ok |
| "Follow" | "Follow kênh và ấn thích…" | ok |
| "Làng Đình Sinh" nhịp 2 | "Tạm Minh Sinh" | ASR nhiễu (đã ghi trong storyboard); cần tai vì là tên series. |
| Các nhiễu khác ("Hụ bá quyết", "đối chiếu sầu", "dây hạn") | nhiễu ASR | không tính lỗi. |

## Safe zone / hook / nhấp nháy
- Tiêu đề y >= ~252 (B10 plaque nghiêng chạm ~252, chấp nhận), phụ đề y 1305-1460, cartouche B13 y ~1120-1330.
- Chữ tối thiểu ~44px; chữ B10 xếp chồng đọc được.
- Hook 0-3s: tắt tiếng vẫn hiểu (plaque "BÁN TIẾP hay ngừng?", bà Hai giữa hàng người, đường đứt khoanh đỏ).
- Màu: vàng chỉ ở dải đất hẹp, không phủ; Cam to và rõ ở teaser (khăn đỏ, túi vàng, giữa tiền cảnh); đỏ chỉ một điểm nhấn mỗi thời điểm ở mặt sau.
- Nhấp nháy: chỉ hai lần lật tờ (32.8, 74.2), các wash 0.24-0.6s; không > 3 lần/giây.

## Lỗi
| # | Timestamp | Mô tả | Mức độ |
|---|---|---|---|
| 1 | 43.0-47.2 (B8) | Nhãn `availability` (mono 44) kéo đến x ~918 > 900 (biên phải 180px). Chỉ chữ "y" chạm; phần còn lại trong biên trái. Đề xuất dịch nhãn/ cân sang trái ~30px hoặc đặt nhãn ngắn hơn. | minor |
| 2 | 77.5-80.7 (B14 teaser) | Cuốn sổ "dày như cái gối" vẽ thành khối xanh lục bo tròn trong khung nhà, kèm mảnh giấy trắng: đọc như **bảng xanh / màn hình** hơn là cuốn sổ. Giảm nhẹ nhờ plaque "Cuốn sổ dày quá". Đề xuất: thêm gáy đỏ + các lớp trang. Ông Lành sát mép trái (x ~40-170, < 60px), chỉ là nhân vật. | minor |
| 3 | 38.9-39.8 (B8) | ~1s đầu B8 chỉ có plaque và phụ đề, sơ đồ cân chưa hiện; đồng thời icon "sổ một bản" ở đĩa C hơi giống màn hình TV nhỏ. | minor |
| 4 | SRT cue 38-39 | Hai cue cùng bắt đầu 01:21,300 (outro + disclaimer) chồng nhau; cue 27 (54 ký tự) và 28 một dòng dài hơn 2 dòng cháy trên hình. Chỉ ảnh hưởng nếu dùng SRT làm phụ đề rời. Đề xuất: để disclaimer thành cue riêng hoặc ghi chú. | minor |
| 5 | 76.55-77.2 (B13) | Cartouche 3 dòng đủ chỉ ~0.5s (dòng 3 vào ~76.55, mờ dần từ ~77.05, hết 77.2) trong khi "vừa luôn mở cửa" được đọc 76.4-77.2; câu đủ nhìn thấy ~2.4s tính cả dòng 1-2. Người xem tắt tiếng đọc được nhưng gấp ở dòng cuối. Ngay sau đó 77.25-77.5 khung gần trống (~0.25s) do trượt sang B14. Đề xuất: dòng 3 vào sớm ~0.15s và giữ đến 77.2. | minor |
| 6 | 53.0-54.5 (B10) | Plaque nghiêng, nét gạch đỏ cắt ngang chữ "CHỌN 2 TRONG 3" làm chữ khó đọc hơn; chủ đích (bị bác bỏ) nên chỉ ghi nhận. | minor/info |
| A | publish.md | Chưa có; cần dòng TTS + "làng hư cấu" + nhãn AI, QA kiểm lại sau. | info |
| B | LICENSES.md | Đủ dòng (VCSL/VSCO CC0, mõ 32.98s một lần, SFX tổng hợp, font OFL, TTS Apache-2.0, ghi chú ≠/→). Đối chiếu events.json: khớp. | info |

## Cần người nghe tai trước khi đăng (QA không kiểm chắc được)
1. "CAP" nhịp 8 (~39.2) và nhịp 10 (~58): có đọc "xi-ây-pi" nhất quán không (ASR: "cip" / "CAP" khác nhau). Nếu sai, đổi tts_text/pronunciation.tsv và tạo lại nhịp (major nếu đọc thành "cap/cip").
2. "phải phải" nhịp 10 (~53.2-53.6): lắp thật hay chỉ nhiễu (ASR hai lần đều thấy). Nếu lắp thật, tạo lại nhịp 10 (major).
3. Đầu câu "Khi đường đứt" nhịp 13 (74.56-75.0) có bị nuốt không; "Follow" (81.3); tên "Làng Đình Sinh" nhịp 2; nhịp ngắt câu; nhạc có lấn lời; tiếng mõ đúng một lần (log 32.98s).
4. Mốc con chưa căn onset: phụ đề/quả cân B8 (~42, ~44.3), B10, B12 so với tiếng thật chưa kiểm bằng tai.
5. Hình sổ dày ở teaser đọc ra sao trên điện thoại (xem lỗi #2); xem thử trong UI nền tảng.
