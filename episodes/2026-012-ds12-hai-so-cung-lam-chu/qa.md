# QA — 2026-012-ds12-hai-so-cung-lam-chu

## VÒNG 1 (2026-10-28) — Kết quả: PASSED (có điều kiện nghe tai)
**0 blocker, 0 major, 5 minor, 3 mục cần người nghe, 2 info.** QA không nghe được audio; dùng Whisper medium (faster-whisper trong môi trường TTS) làm proxy.

- **File kiểm:** exports/2026-012-ds12-hai-so-cung-lam-chu.vi.all.mp4 · captions/ds12.vi.srt (36 cue) · script.vi.md v2.2 · fact-check.md (passed, re-check v2.2) · storyboard.md · assets/audio/vo.vi/vo.json (15 nhịp + outro) · assets/LICENSES.md · exports/_build/{events,tail,cues}.json · series/dinh-sinh/{bible,publish-notes,outro.vi.txt,pronunciation.tsv} · qa.md của ds11 (khuôn).
- Khung đã xem: 80 khung/1s toàn phim + khung dày ở B6 (21-28s), B13 (67-68.3s), teaser (74.4-75.2s), đuôi (75.62-75.9s).

## Kỹ thuật (đo bằng ffprobe, ebur128, astats, volumedetect)
- 1080x1920, H.264 yuv420p, AAC 48 kHz stereo, **24 fps** (ngoại lệ Lemo, docs/04), 1925 frame, **80.208s** (trong 30-90s; đúng mục tiêu storyboard 80.22s).
- Loudness **-14.0 LUFS**, LRA 2.2 LU, true peak **-1.7 dBTP**, sample peak -1.71 dB: đạt -14 / <= -1 dBTP, không clip.
- Âm thanh kết thúc tự nhiên: 78.2s+ mean -60 dB, 80.0s+ im (-91 dB).
- events.json: đúng **một** sự kiện `mo` tại **30.333s** (frame 728, trong gap 30.20-30.50 trước nhịp 7), khớp storyboard và LICENSES.md. Mọi tick/ấn là SFX khác.

## Khớp chữ / phụ đề / VO
- vo.json: 15 nhịp khớp từng ký tự `text` với cột VO script v2.2 (nhịp 7 có "Trong hệ thống"), outro nhịp 16 = outro.vi.txt. Mốc: start + dur + 0.3 = start sau (kiểm bằng mã), outro 75.66, hết 77.98.
- SRT: 36 cue, tuần tự, không chồng. Ghép cue 1-34 = ghép `text` 15 nhịp (kiểm bằng mã: True). Cue 35 = "Follow kênh và ấn thích để không bỏ lỡ video mới!" nguyên văn (75.66-78.08). Cue 36 = disclaimer_fiction + disclaimer_tts (2 dòng, đúng chữ bible/storyboard). Mọi cue <= 2 dòng, <= 61 ký tự.
- Chữ trên hình khớp "Chữ được phép" của storyboard và script: HAI SỔ CHÍNH, Sổ chính x2, LÀNG ĐÌNH SINH / 2.000 người, chip hai sổ "đang ghi", NGÀY 1/3/10 + dòng phụ, Bác Thiết x2, 5 NGƯỜI GIỮ SỔ / cần 3/5 phiếu, "sổ thiếu dòng → không bầu", Khoá 2, Khoá 1, "trang "Khoá 1" → trả về", "Giá: chờ đủ phiếu", SPLIT BRAIN, Primary x2, "hai nơi cùng tưởng mình là chính", "hay xảy ra khi mạng bị chia cắt", QUORUM, "đa số (quorum) = quá nửa", "5 → 3" (xem ghi chú dưới), "Hai vòng 3/5 chồng nhau → luôn chung ≥ 1", "1 khoá → tối đa 1 chủ", CONSENSUS / đồng thuận, log, Leader, "ví dụ: Raft", "log thiếu hơn → không bầu", TERM / số khoá, term 1/2, "Primary cũ (term 1)", "Leader (term 2)", "term cũ → từ chối", "= fencing", GIÁ, "chờ phiếu", KHÁC VỚI LÀNG, "mỗi lần ghi cũng cần quá nửa", câu kết, TẬP SAU / Đường đứt giữa hai xóm, xóm Đông, xóm Chợ. Không chữ thừa, không con số nợ, không PII. Ký hiệu → ≥ hiển thị đúng. Chip "5 → 3" (hiện ~38.8s) và "mất quá nửa → ngừng ghi" (~62.9s) đã xác nhận bằng khung dày.
- Nhãn opinion: câu kết nhịp 14 nguyên văn trong VO, SRT và cartouche đỏ son. Không có đoạn EXPERIENCE. Số "2.000", "ngày 1/3/10", "3/5" là minh hoạ làng hư cấu, không có số liệu kỹ thuật bịa.
- Mặt sau (B7-B13, 30.5-68.5s): không số liệu thời gian, không tên sản phẩm/công ty, không witness/STONITH/CP-AP, nhiều nhất 8 khối/khung. Hình tableau B6 chỉ mờ xuyên ở đầu B7, tắt hẳn trước B8; chữ mặt trước không xuyên.

## Nội dung kỹ thuật so với fact-check (xem khung)
- **Lá phiếu nhịp 6 (đúng chiều luật Raft §5.2/§5.4.1):** người đình tự bầu (phiếu 1/3), cụ Bá (vàng) so sổ 5/5 → ✓ giơ tay (2/3), nhà thứ năm (xanh) giơ tay (3/3, hàng phiếu tô đặc). Ông Lành (ứng viên) tự bầu, phiếu 1/3 tô, **nhà thứ tư** (áo trắng) so sổ mình (nhiều dòng) với sổ ông Lành (ít dòng hơn) → **✕**, không giơ tay cho ông Lành; hai ô còn lại của ông Lành rỗng. Người từ chối là người có sổ của mình đầy đủ hơn ứng viên: đúng. Ông Lành không thắng, người đình đủ 3.
- **Nhịp 9:** hai vòng 3/5 (chấm 1-2-3 và 3-4-5) chồng ở chấm giữa tô đỏ; phiếu duy nhất đi tới hai ứng viên, một ✓, một ✕ gạch: đúng "giao nhau ≥ 1" và "1 khoá → tối đa 1 chủ".
- **Nhịp 10 (Raft):** 10a một Leader (M1, vương miện đỏ) với ba ✓ (gồm phiếu của chính M1), không có ô thứ sáu, không ✕. 10b vòng khác: M4 (log ngắn) ứng viên viền nét đứt, tự ✓, M5 ✓, M1-M3 (log dài hơn) **✕**; vương miện tắt giữa hai vòng. Đúng §5.4.1.
- **Nhịp 11:** term 1→2 (tam giác lên), Primary cũ (term 1) đập hàng rào, ✕ đỏ; Leader (term 2) qua khe tới ô nhận có mắt soi "term 2": đúng nghĩa fencing (nơi nhận từ chối term cũ).
- **Nhịp 12:** ba chấm tắt ✕, hai chấm mờ, mũi tên ghi dừng + ✕ đỏ, chip "mất quá nửa → ngừng ghi" (khung 1s ở B12 thấy "chờ phiếu"; chip thứ hai tới sau): đúng.
- **Nhịp 13 "Khác với làng":** plaque KHÁC VỚI LÀNG, dòng ghi từ Leader sang ô 2 rồi ô 3, ngoặc đỏ ôm M1-M3, ✓ hiện sau; M4-M5 để nét đứt "---" (chưa tới), không ✕: đúng "mỗi dòng ghi cũng phải chép tới quá nửa".
- **Nhất quán ds11:** sổ đình là sổ chính (hai ấn đỏ ở hook, "sổ chính giờ ở đình"); ông Lành vẫn ghi sổ nhà mình; cast đúng (Lành áo đỏ khăn xếp, kính; Cam khăn đỏ áo teal túi vàng; bác Thiết khăn đỏ tạp dề vàng). Bác Thiết và Cam không cùng khung; Cam cách ông Lành > 600 px ở 27-28s.
- **Teaser ds13:** kho lương gờ nóc đỏ + bảng "xóm Đông", quầy sọc đen/giấy + bảng "xóm Chợ", Cam bờ trái cầm giấy; dải nước xanh dựng cao (>= 500 px, rộng ~230 px) cắt đường vàng ở 74.4-75.0s; khung 74.95 đọc rõ. Khớp ds13 (xóm Đông / xóm Chợ).
- **Màu:** vàng chỉ ở dải đất hẹp, áo người nhà cụ Bá, tạp dề Thiết, túi Cam; không phủ khắp. Mặt sau nền giấy dó + mực đen/chàm, một điểm đỏ mỗi thời điểm.

## Đuôi và nhãn bắt buộc
- 75.06-75.66 wash về giấy trắng. Ấn đỏ hiện từ ~75.66 (mờ 75.70, đặc 75.79). Câu "Follow kênh…" in từ ~75.79; plaque 2 dòng disclaimer_fiction + disclaimer_tts reveal 75.79-75.90 (đầy đủ ở 75.88-75.90). Trễ ~0.15-0.25s so với 75.66 (VO outro có onset ngay sau đó): coi là đúng lúc. Giữ tĩnh tới hết (80.2s), dài sau VO ~2.2s (>= 0.8s). Không chạm phụ đề (plaque y ~950-1130, phụ đề y ~1210-1330 trên khung 1920 → xem ghi chú safe zone).
- Mô tả/caption: **chưa có `publish.md`** cho ds12. Bản nháp trong storyboard có đủ dòng làng hư cấu + TTS, nhưng QA chưa kiểm được bản chính thức (xem info A).

## Safe zone / hook / nhấp nháy
- Plaque tiêu đề y ~260-440 (>= 250). Phụ đề cartouche y ~1310-1460 (< 1470), Noto Serif ~44 px, tối đa 2 dòng. Chip B9 ("1 khoá → tối đa 1 chủ") y ~1200-1300 kề sát phụ đề (minor 4 dưới).
- Lề phải: mọi chữ trong x < 900 ngoại trừ mái quầy chợ ở teaser (cạnh phải ~x 920, hình trang trí, không chữ).
- Hook 0-3s rõ khi tắt tiếng: plaque "HAI SỔ CHÍNH", hai nhà với hai biển "Sổ chính", hai ấn đỏ, ông Lành giơ bút, người đình cầm bút. Khung 0.0 là nét phác (theo thiết kế); đạt từ 1s.
- Nhấp nháy: đo độ sáng trung bình từng frame (1925 frame): các bước nhảy > 6/255 chỉ nằm ở wash/lật tờ (2.83-3.04, 6.71-6.96, 8.62-8.83, 12.29-12.5, 15.04-15.29, 24.83-25.2, 28.42-28.71, 30.21-30.5, 68.54-68.83, 69.21, 72.17, 75.29-75.33), lớn nhất ~20/255 (một frame ở 2.83), mỗi cụm <= 0.25s, cách nhau >= 2.5s. Không có chớp lặp > 3 lần/giây. Đạt.

## Đối chiếu nhận dạng giọng (Whisper medium) và pronunciation.tsv
Chạy trên bản mix (80s) và trên VO sạch nhịp 7, 8, 10, 11, 13, outro.

| Thuật ngữ | Kết quả ASR | tsv | Ghi chú |
|---|---|---|---|
| split brain | "Split Brain" (mix và sạch) | ok | đạt |
| quorum | "Quorum" ở nhịp 8 sạch; mix "quorum" | ok | đạt (asr_diffs cũ "quán" là "quá nửa" nhận sai) |
| consensus | "Consensus" (mix và sạch) | ok | đạt. "đồng thuận": sạch đúng, mix "ông thuận" |
| Raft | "Raft"/"raft" | ok | đạt |
| fencing | "fencing" x1 (mix và sạch) | ok | đạt |
| Follow | "Follow kênh và ấn thích…" (mix và sạch) | ok | đạt |
| **term** (nhịp 11, 3 lần) | **"thơm" 3/3 lần, cả mix và sạch** | ok | **KHÔNG ổn định**, tsv ghi ok nhưng bản này nhận ra "thơm"; asr_diffs của vo.json cũng ghi đúng như vậy. Cần tai (xem mục cần nghe 1) |
| **log** (nhịp 10) | "lóc" (mix và sạch) | ear-ok | tsv ghi người nghe đã chọn cách 1; vẫn cần nghe lại trong ngữ cảnh |
| **"Khác với làng ở chỗ"** (nhịp 13) | VO sạch: không ra cụm này (ra "Trong raft, mỗi dòng…", 2 s đầu bị nhận thành câu ảo "Hãy subscribe…"); mix: "Khi khác với làng ở chỗ" | — | Có tiếng ở 0-2s (silencedetect: vài quãng nghỉ ngắn), ASR nghe "Khi" thừa ở đầu. Cần tai |
| "đa số", "quá nửa", "ngừng nhận ghi" | đúng | | |
| số "hai nghìn", "ba" | "2.000", "3" đúng | | |

Ngoài ra, ASR nhầm lặt vặt ("đình"→"đỉnh", "Ngày"→"Anh", "dòng"→"rộng") là nhiễu nhận dạng thường thấy với giọng TTS, không coi là lỗi. Đoạn Whisper "Hãy subscribe cho kênh…" ở 79.5-83s là ảo giác trên quãng im (mean -60 dB, không phải tiếng thật).

## Lỗi
| # | Timestamp | Mô tả | Mức độ |
|---|---|---|---|
| 1 | 27.3-28.4 (B6d) | Nhãn "Khoá 1" trên tab trang bị trả về chồng lên thân/áo người giữ sổ đình (27.4 đè lên vai và vạt áo đen; 27.8 và 28.0 nhãn nằm ngoài tờ giấy, trôi bên trái người đình), chữ đen trên áo đen khó đọc ~1s. Chip "trang "Khoá 1" → trả về" đã nói đủ ý nên không mất nội dung. Đề xuất: đẩy tờ/nhãn ra ngoài vùng thân người đình hoặc nền giấy sáng sau nhãn. | minor |
| 2 | 69.0-72.0 (B14) | Cartouche đỏ son câu kết ngắt 3 dòng ("Hai người cùng làm / chủ một cuốn sổ thì / cuốn sổ không còn chủ."), trái storyboard (2 dòng) và quy tắc <= 2 dòng; điểm ngắt "làm / chủ" xấu. Tiền lệ ds11 cũng 3 dòng và được chấp nhận. Đề xuất: ngắt "Hai người cùng làm chủ một cuốn sổ" / "thì cuốn sổ không còn chủ.". | minor |
| 3 | SRT cue 36 (78.12-80.148) | SRT đặt disclaimer bắt đầu 78.12 trong khi trên hình hiện từ ~75.8 (tail.json t0 78.12). 59 ký tự / 2.03s = 29 cps nếu dùng SRT rời. Đề xuất: start ~75.80, hoặc 75.66 như cue 35. | minor |
| 4 | 43.7-45.4 (B9) | Chip "1 khoá → tối đa 1 chủ" xếp sát (khoảng hở ~0-10 px) cả chip "Hai vòng 3/5…" phía trên lẫn cartouche phụ đề phía dưới; đọc được nhưng chật. | minor |
| 5 | 67.2-68.3 (B13) | Dấu ✓ "xong" chỉ hiện ở ~68.2-68.3, muộn so với lời "mới tính là xong" (~67.6-68.5); khung 67.2, 67.6, 68.0 chưa có ✓, chỉ có ngoặc đỏ. Khung cuối trước lật (68.3) đủ ✓. Đề xuất: đưa ✓ về ~67.5. | minor |
| info A | publish | Chưa có `publish.md` ds12; publisher-prep phải thêm chân bắt buộc (làng hư cấu + TTS) + nhãn AI; QA kiểm lại sau. Bản nháp trong storyboard đã có đủ hai dòng. | info |
| info B | cảnh B6 (24-24.8) | `soSanh` ông Lành: sổ người bầu vẽ 5 vạch, sổ ông Lành ~4 vạch (hiệu khoảng 1-2, storyboard yêu cầu 5/3, hiệu >= 2), và vẫn có dấu "=" giữa hai sổ khi kết quả ✕. Đọc được nhờ ✕ và lời đọc; nên ghi vào cast/props nếu muốn đồng bộ lần sau. Ngoài ra sổ ông Lành "thiếu dòng hơn" là đơn giản hoá đã được fact-check ghi (Raft so term/index entry cuối). | info |

## License (assets/LICENSES.md)
Đủ dòng: đàn tranh/woodblock/gong (VCSL, CC0), sáo (VSCO 2 CE, CC0), mõ 1 lần ở 30.333s (VSCO 2 CE + woodblock VCSL, CC0, ghi rõ xấp xỉ), SFX tổng hợp bằng mã, nhạc ~80.2s sáng tác gốc, hình vẽ bằng mã, font Alfa Slab One + Noto Serif (OFL) + Noto Sans Mono (OFL), giọng Thanh Bình (VieNeu-TTS v3 Turbo, Apache-2.0, xác nhận 2026-10-26). Không thấy asset ngoài danh sách. Mõ và độ dài nhạc khớp events/video.

## CHƯA kiểm được (cần người)
1. **Nghe tai VO:** "term" (nhịp 11, ASR nghe "thơm" 3/3), "log" (nhịp 10, "lóc"), cụm **"Khác với làng ở chỗ"** (nhịp 13, ASR không ổn định, thêm "Khi"). Nếu nghe sai: đổi `tts_text`/pronunciation.tsv và tạo lại nhịp đó (nhịp 11, 10, 13). Các từ còn lại (split brain, quorum, consensus, Raft, fencing, Follow) ASR nghe đúng ở cả hai chế độ, nên người nghe chỉ cần xác nhận nhanh.
2. **Nghe mix:** nhạc có lấn lời không (chỉ có LUFS/true peak tổng và mix có ASR đọc đúng gần như toàn bộ), tiếng mõ có đúng cảm giác và chỉ một lần (chỉ biết từ events.json), ngắt nhịp, ducking.
3. **Xem phim liên tục / trên điện thoại / UI nền tảng:** đã xem khung 1s và khung dày ở các điểm nghi ngờ nhưng chưa xem chuyển động; chưa xác nhận safe zone UI từng nền tảng và 24 fps trên từng nền tảng.
4. **Mô tả/caption khi đăng:** chưa có publish.md.
5. Không còn mục nào ngoài các mục trên.
