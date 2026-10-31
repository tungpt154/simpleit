# QA — 2026-022-ds22-phieu-moi-phuong-cu

## Vòng 1 (2026-10-29) — Kết quả: PASSED (có điều kiện nghe tai)
**0 blocker, 0 major, 5 minor (#1-#5), 6 mục cần người nghe, 6 info (A-F).**
File kiểm: exports/2026-022-ds22-phieu-moi-phuong-cu.vi.all.mp4, captions/ds22.vi.srt (38 cue), script.vi.md v2.2, storyboard.md, fact-check.md (passed; re-check v2 + changelog v2.2), research/sources.md (S1-S6), assets/audio/vo.vi/vo.json (14 nhịp + outro), assets/LICENSES.md, exports/_build/{events,tail}.json, video/{story.js,mix.py,words.json}, series/dinh-sinh/{publish-notes.md,pronunciation.tsv,outro.vi.txt}. Đã trích ~83 khung 1 giây (ffmpeg, đọc từng ảnh) phủ B1-B15, cộng các cụm khung dày: hook 0-3s, B5 dao dài (21.2-23.2), hai lần lật (35.3-36.6, 70.4-71.5), đầu B7 (35.9-38.3), đầu B12 (63.3-66.7), B13 (71.1-74.5), teaser (74.4-78.0), đuôi (77.6-79.0, 78.46-78.96). Đo pixel ở khung 1080x1920 cho biên phải, biên trên/dưới, khoảng trống dọc, nhấp nháy. QA không nghe được audio; dùng Whisper medium (faster-whisper, venv TTS của dự án) trên bản mix làm proxy, không thay cho tai.
Ghi chú: file nguồn video (story.js/main.js/back.js/front.js) cũ hơn mp4 (front.js 03:26, mp4 03:27), nên mp4 là bản dựng sau lần sửa cuối; QA đo trực tiếp trên mp4, không dựa vào số người dựng báo.

## Kỹ thuật (ffprobe + ebur128)
- 1080x1920, H.264 High yuv420p, AAC LC 48 kHz stereo, **24 fps** (ngoại lệ Lemo, docs/04), **83.333s** (2000 frame; VO kể hết 77.90s, outro hết 80.82s, đuôi im 80.74-83.33 = 2.59s). Âm thanh 83.331s, lệch hình < 3ms. Trong khung 30-90s; phần kể 77.9s trong khung 70-90s của bible §6.
- Loudness **-14.0 LUFS**, LRA 2.4, true peak **-1.7 dBFS** (đạt -14 / <= -1 dBTP, không clip).
- Mõ: `events.json` có đúng **một** `mo` ở **35.70s** (flip 35.52-36.02, trong gap nhịp 6 -> 7: 35.58-35.88); `mix.py` chỉ gọi `log_drum` qua `mo_times` (dòng 151-164); khớp LICENSES.md (35.70s) và storyboard. Trên audio có xung năng lượng thấp bắt đầu 35.68-35.70 trong khoảng im (RMS 0.003 -> 0.049). Đạt. (Không đếm lại được từ audio: dựa vào events + mã mix.)
- Im lặng: chỉ 80.74-83.33 (đuôi sau outro), theo thiết kế.
- Nhạc lấn lời: không đo được riêng, cần tai (xem mục nghe tai 6).
- LICENSES.md dòng 1 đúng ID `2026-022-ds22-phieu-moi-phuong-cu`. Đủ VCSL + VSCO CC0, mõ 35.70 một lần (ghi "xấp xỉ"), SFX tổng hợp, font OFL (Alfa Slab One, Noto Serif, Noto Sans Mono), TTS Apache-2.0 + xác nhận người dùng. Đạt.

## Nội dung
- **VO khớp script v2.2**: so bằng mã, 14 nhịp trong vo.json khớp cột VO của script **từng ký tự** (đã bỏ "(tiếng mõ)" và markdown). `tts_text` = `text` ở 13 nhịp; **chỉ nhịp 7** khác: "API" -> "ây-pi-ai" (đúng dòng `API  ây-pi-ai  fixed` trong pronunciation.tsv). Nhịp 15 (`kind: outro`) = `outro.vi.txt` nguyên văn "Follow kênh và ấn thích để không bỏ lỡ video mới!". Nhịp 7 đúng "Trong hệ thống" (v2.2); ASR trên mp4 cũng nghe "Trong hệ thống" nên VO đã tạo lại theo bản hiện hành.
- **Lịch sử phiên bản nhất quán**: script v2.2 (lịch sử: v2 -> v2.1 "giao kèo"->"giao ước" -> v2.2 "Trong phần mềm"->"Trong hệ thống"), storyboard ghi v2.2, fact-check changelog v2.2 giữ `passed`. VO/SRT/hình đều dùng "giao ước" (không còn "giao kèo") và "Trong hệ thống". Đạt.
- **SRT**: ghép cue theo nhịp = text trong vo.json, không lệch ở cả 15 nhịp (kể cả chỗ bẻ cue). SRT và phụ đề hiển thị ghi **"API contract"** (không phải "ây-pi-ai"), đúng quy ước (pronunciation chỉ áp cho lời đọc). Cue tối đa 61 ký tự. Xem #4.
- **Chữ trên hình khớp script đã fact-check** (đối chiếu `TXT` trong story.js và từng khung): "Gửi đúng chỗ / vẫn bị trả về", "Làng Đình Sinh · 7.000 người", "Số hiệu · Món · Cỡ", `Bỏ ô "Cỡ" → thêm "Dài", "Rộng"`, "Vài khách: dặn là xong", "Cả làng: không dặn xuể", "Trả lại / hoặc làm sai", "Chỉ thêm · không xoá · không đổi nghĩa", "Mẫu 1 + Mẫu 2 · dấu "sắp bỏ" · báo ngày thôi nhận", "cái giá: đọc cả hai mẫu", bảng "Thôi nhận mẫu 1 từ rằm tháng Chạp", `API CONTRACT · giao ước API`, `Service`/`Client`, `backward compatibility` + `client cũ ↔ service mới ✓`, "Thêm trường · thường an toàn" + "không bắt buộc" + "mặc định = như cũ", `breaking change` + ✗ xoá/đổi tên/đổi nghĩa, `v1 + v2 song song` + "sắp bỏ" + `deprecation = sắp bỏ, vẫn chạy` + `HTTP: Deprecation, Sunset` + `sunset = ngày tắt hẳn`, "KHÁC VỚI LÀNG" + "máy không hỏi lại" + "trường lạ có thể bị bỏ qua lặng lẽ", cartouche kết, "Tập sau: Một lò than tắt, cả làng đứng chờ", disclaimer. Dấu "—" của "Gửi đúng chỗ — vẫn bị trả về" bỏ khi tách 2 dòng, không đổi nghĩa.
  - **Số liệu**: chỉ "7.000" (minh hoạ, có trong script, fact-check #1 ASSUMPTION), "v1/v2", "Mẫu 1/2", "5 mái nhà" (VO "năm xóm"). Không số/tên sản phẩm khác (không Stripe, không ngày giả trong header).
- **Điểm riêng ds22 (1) — kỹ thuật chính xác**
  - Plaque nhịp 9 "THÊM TRƯỜNG / ✓ thường an toàn": cụm "thường an toàn" nằm trong **VO nhịp 9** (script) và đã verified ở fact-check #6 (S2/S1/S3, có từ "thường" + điều kiện); trên hình điều kiện "không bắt buộc" (48.28) và "mặc định = như cũ" (49.62) hiện ngay sau, nên không biến thành "luôn an toàn". Không khẳng định ngoài nguồn. Đạt. (Trong ~1.2s đầu nhịp chỉ có plaque + dấu ✓ chưa có điều kiện, nhưng VO cùng lúc nói "miễn là không bắt buộc" ở 48.16; info B.)
  - Chip `HTTP: Deprecation, Sunset` (nhịp 11, hiện 61.20): có trong cột on-screen của script nhịp 11 và mục "Code trên màn hình"; tên header + số RFC (9745, 8594) đã verified ở fact-check #8 và re-check (S5, S6). Hình không kèm giá trị ngày. Chip `deprecation = sắp bỏ, vẫn chạy` khớp S5 ("does not change any behavior"); `sunset = ngày tắt hẳn` khớp S6 ("likely to become unresponsive at a specified point"). Tách đúng hai khái niệm theo re-check #8. Đạt.
  - API contract (S1), backward compatibility (S2), breaking change = xoá/đổi tên/đổi nghĩa (S2), phiên bản mới + giữ bản cũ song song + deprecate (S1), Protocol Buffers bỏ qua trường lạ (S3, chỉ nêu cho Protocol Buffers trong lời; chữ trên hình dùng "có thể bị bỏ qua", không khái quát). Đạt, không có khẳng định mới ngoài script.
  - Hình ánh xạ: lò rèn = Service; nhiều Client (bà Hai, lò than, nồi) nối qua một tờ phiếu; ô mới nét đứt = thêm trường; vạch/lượn/đổi hình = xoá/đổi tên/đổi nghĩa; hai ô v1/v2 + tờ lịch + vòng đỏ; máy không hỏi lại + ô lạ mờ đi. Không làm sai nghĩa (xem mục sai lệch hình).
- **Hook có được nội dung chứng minh?** Có. Phiếu bị đóng dấu TRẢ LẠI và bay về bà Hai (hook 0-3s), nhịp 3-5 giải thích (bỏ ô "cỡ" -> phiếu cũ bị trả lại hoặc làm sai, dao dài như kiếm). Không clickbait.
- **Câu kết B13 chia 3 dòng**: "Đổi luật thì dễ." / "Bắt cả làng đổi theo cùng" / "một lúc thì không." — ghép lại đúng từng ký tự với VO nhịp 13 và script. Cartouche đỏ son (OPINION theo thiết kế series: nhãn nằm ở script, trên video là cartouche + ấn góc tranh, như ds16/ds20); không có EXPERIENCE; chuyện làng hư cấu.
- **Teaser**: plaque "TẬP SAU / Một lò than tắt, cả làng đứng chờ" đúng script nhịp 14 và outline/tập 23; lò than đen to có ống khói, đồng hồ cát, lò rèn nguội + bác Thiết ngồi, mũi tên nét đứt, quán chợ + xe dừng + bà Hai với "..." chờ. Nhận ra được, đúng nghĩa "lò than chậm -> rèn chờ -> cả làng". Đạt.
- **Đuôi**: plaque 2 dòng "Làng Đình Sinh là làng hư cấu. / Giọng đọc được tạo bằng TTS." **hiện cùng lúc** phụ đề outro nguyên văn: ấn ở 78.46, plaque đang in ở ~78.58, đủ plaque + outro từ ~78.63 và giữ đến hết hình (83.333). Không chồng nhau (plaque y ~950-1120, phụ đề ~1305-1460). Đạt.
- **Mặt trước không xuyên mặt sau**: khung lật 35.3-36.6 và 70.4-71.5 chỉ có bóng mờ của tờ cũ (không chữ đọc được xuyên qua). Đạt.
- **Mô tả (publish)**: **chưa có publish.md** (theo yêu cầu không tạo). Nháp trong storyboard có "Trong hệ thống..." đúng nội dung và ghi cần chân mô tả bắt buộc (làng hư cấu + TTS) + bật khai báo AI. QA kiểm lại khi publisher-prep tạo file (dòng TTS, dòng "làng hư cấu" theo publish-notes.md).
- **PII / nhạy cảm**: không có ở bất kỳ khung nào (không terminal, tab trình duyệt, tên công ty/khách, không tên sản phẩm).

## Sai lệch hình so với script (mục riêng)
| Nhịp | Script | Dựng | Nhận định |
|---|---|---|---|
| 1 | phiếu bay ngược **qua cổng** phường rèn | phiếu trượt tới lò rèn, bị đóng dấu (1.62), bay lên-ngược về tay bà Hai (khung dày 1.3-2.8s đã xem) | Cùng ý "gửi đúng chỗ vẫn bị trả về". Không sai nghĩa. Đạt. |
| 4 | chồng phiếu cũ trong tay bà Hai, phường than, nồi, sửa xe, người xóm | đám đông cầm phiếu cũ + 5 mái nhà (VO "năm xóm") | Số mái nhà = 5 khớp "năm xóm"; không phân biệt từng phường nhưng VO nói "các phường khác" nên không sai. Xem #3 (6 mái ở B13). |
| 6 | bảng ở đình | bảng treo trên xà phía trên hai phiếu, không vẽ đình | Chữ đúng "Thôi nhận mẫu 1 / từ rằm tháng Chạp"; không sai nghĩa. Beam bảng cách đáy plaque ~75px, không đè. |
| 7 | nhiều ô Client (bà Hai, các phường) | Client = bà Hai, lò than, nồi | Hai phường có thật ở tập 21; "hai client" thiếu ý "nhiều" không đáng kể vì có ba ô. Không sai nghĩa. |
| 11 | v1/v2 + lịch trong một khung | v1/v2 nhường chỗ cho tờ lịch ở 62.05 | Hợp lý, chữ không chồng. |

## Đối chiếu nhận dạng giọng (Whisper medium, bản mix; không thay cho tai)
| Thuật ngữ / điểm | Kết quả ASR | Nhận định |
|---|---|---|
| **API contract** (nhịp 7, ~37.5) | "API Contracts" | TTS đọc "ây-pi-ai"; ASR nghe ra API Contract. Ok, vẫn cần tai (đọc "ây-pi-ai" nghe có tự nhiên không). |
| **giao ước** (nhịp 7, 8) | lần này "giao ước" đúng; lần align riêng của người dựng: "xa ước" | Nhiễu ASR không ổn định. **Cần tai** (nghe "giao ước", không "xa ước"). |
| **backward compatibility** (nhịp 8, ~42) | "Backward Compatibility" đúng | Có khoảng lặng 0.28s ở 42.36-42.64 giữa "backward" và "compatibility" (đã đo silencedetect trên beat_08.wav). Cần tai: ngắt giữa thuật ngữ có tự nhiên không. |
| **breaking change** (nhịp 10) | "Breaking Change" đúng | ok |
| **deprecation** (nhịp 11, ~60.9) | "Deplication" (nhất quán ở cả align lẫn bản mix) | pronunciation.tsv ghi `ok`. ASR không nhận ra -> **cần tai** (thuật ngữ then chốt nhịp 11; nếu nghe lạc, tạo lại nhịp 11 = major). |
| "đánh dấu sắp bỏ" (nhịp 11, ~60.2) | "sắp bò" | Nhiễu ASR; cần tai nghe "bỏ" (nghe "bò" sẽ sai nghĩa). |
| **Protocol Buffers** (nhịp 12, ~68) | "protocol Buffers" đúng | ok |
| **service** (nhịp 7) | "Service" đúng | ok |
| "Làng Đình Sinh" (nhịp 2) | "Tặng đình sinh" | Nhiễu kiểu các tập trước; cần tai nghe "Làng". |
| "Cụ Bá", "Bà Hai" (nhịp 6, 5) | "Quá", "Và hai" | Nhiễu ASR giống các tập trước; cần tai. |
| "Phường rèn" (nhịp 2-3, 14) | "phường ghen", "phường gen" | Nhiễu ASR; cần tai nghe "rèn" (không "ghen"). |
| "Bắt cả làng đổi" (nhịp 13) | "Bộ luật... cả làng đồi" | Nhiễu: "Đổi luật" nghe "Bộ luật" -> **cần tai** (nghe "bộ luật" sẽ sai nghĩa câu kết). |
| "Follow" outro | "Follow kênh và ấn thích để không bỏ lỡ video mới" | ok |

## Safe zone / hook / nhấp nháy
- Bảng chuẩn docs/04: trên ~250px, phải ~180px (x <= 900), trái ~60px, dưới ~450px (y > 1470).
- Đo trên mặt sau (khung mỗi 0.5s, 36.1-70.7s): nội dung (chữ, khung, chip, hình) trong y **258-1462** (plaque >= 250; phụ đề <= 1470), x **105-903**. **Biên phải vượt 900 ở 37.1-46.1s** (902-903px): ô Client (B7) và viền plaque "backward compatibility" (B8); từ B9 trở đi <= 891. Chữ bên trong ô đều <= ~880. Lệch 2-3px so với mức 900 (người dựng báo 903-905, đo lại thấy 903). Xem #1.
- Mặt trước: plaque y ~260-440, cartouche kết y ~1085-1310, phụ đề y <= 1462; người dân đi vào từ mép phải ở B13 (71.1-71.8s) là chuyển động, không phải chữ.
- Phụ đề <= 2 dòng ở mọi khung đã xem. Chip chồng phụ đề: không (B11 chip `HTTP:…` y ~1170-1260, phụ đề 1306+; B12 ba chip dồn nhưng không đè).
- Cỡ chữ mặt sau mono/serif ~44-50px; plaque tiêu đề tiêu chuẩn. Thời gian đọc: chip giữ đến hết nhịp (>= 2s).
- Hook 0-3s: tắt tiếng vẫn hiểu (plaque "GỬI ĐÚNG CHỖ / vẫn bị trả về" từ ~0.1s, phiếu + dấu đỏ TRẢ LẠI đóng ở 1.62s, bay ngược về bà Hai). Đạt.
- Màu: vàng chỉ dải đất + nhân vật; mặt sau mực chàm/teal, điểm đỏ ở khung "API contract", ô nét đứt, vòng lịch, vết nứt. Không vàng phủ rộng.
- Nhấp nháy: chỉ hai lần lật (35.52-36.02, 70.74-71.24; độ sáng trung bình đổi tối đa ~20/255 giữa hai khung) và các wash 0.26-0.6s; không > 3 lần/giây ở mức đáng kể.
- Khoảng trống mặt sau (đo pixel): mọi khung ổn định có khoảng trắng liền tối đa ~280-430px (y ~1000-1300) trước phụ đề ở B8 (41-43), B11 (56.5-60.9), B12 (63.5-66.7); không khung gần trống > 1s ở đầu nhịp mặt sau (B7 36.3 chỉ ô Service ~0.5s, sau đó phiếu 36.9, client 37.4; B9 plaque + phiếu từ 47.1; B12 hai ô từ 63.5). Xem #5.

## Lỗi
| # | Timestamp | Mô tả | Mức độ |
|---|---|---|---|
| 1 | 37.1-46.1 (B7, B8) | Biên phải của ô Client (B7, 37.6-40.6s) và viền plaque `backward compatibility` (B8, 41.1-46.1s) đo **902-903px**, vượt mức x <= 900 của series ~3px (chữ bên trong <= ~880). Người dựng báo 903-905 và chưa quét lại sau lần dựng cuối; QA đo lại trên mp4 cuối: tối đa 903. Không ảnh hưởng đọc/che bởi UI. Đề xuất: thu cột Client/plaque vào ~8px nếu dựng lại. | minor |
| 2 | 41.5-46.2 (B8), ~50.7 (B9), 56.5-62 (B11) | Biểu tượng "đèn xanh" là đĩa teal có tia ngắn gắn cạnh ống khói/ô: đọc như **mặt trời**, không như đèn "chạy bình thường". Nghĩa chỉ nhờ chip bên cạnh (`client cũ ↔ service mới ✓`, `deprecation = sắp bỏ, vẫn chạy`); ở B9 (50.7) đèn đứng một mình cạnh service. Storyboard đã ghi trung thực "trông hơi giống mặt trời". Đề xuất: đổi thành đèn rõ (đỏ/xanh có dấu ✓ hoặc bóng đèn) hoặc thêm ✓ cạnh đèn. | minor |
| 3 | 71.1-74.3 (B13) | Hàng mái nhà phía trên mặt trước có **6** mái trong khi nhịp 4 (VO "năm xóm") đã chốt **5** mái. VO nhịp 13 không nêu số nên không sai, nhưng người xem có thể đếm 6 vs 5 (cùng kiểu lỗi đếm mái ở ds20). Đề xuất: giữ 5 mái hoặc không để hàng mái ở B13. | minor |
| 4 | SRT cue 37-38; cue 34 | Cue outro (1:18.50-1:20.92) và cue disclaimer (1:18.50-1:23.27) cùng bắt đầu, chồng nhau; chỉ ảnh hưởng nếu dùng SRT làm phụ đề rời. Cue 34 (câu kết) có xuống dòng trong cue. Cue ngắn 0.87-1.02s ở 4 chỗ (tốc độ đọc tới ~28 ký tự/s) do bám đúng nhịp VO. Đề xuất: giữ như ds13/ds16/ds20, ghi chú. | minor |
| 5 | 63.5-66.4 (B12), 56.5-60.9 (B11) | B12: ô bên phải (phần "máy") **trống ~2.9s** (63.5 -> máy hiện ~66.4) trong khi ô trái đã có thợ + phiếu; tuy không phải khung gần trống, người xem tắt tiếng thấy một ô rỗng (đúng ý "chờ" theo storyboard, nhưng dài). B11 56.5-60.9: hai ô lò chiếm y 520-980, phần y 1000-1300 trắng đến khi chip hiện (60.86). Đề xuất: cho máy vào sớm hơn ~1s, đưa chip `deprecation` lên sớm hơn. | minor |
| A | B8 | "service mới" chỉ thể hiện bằng mũi tên đen nhỏ hướng lên cạnh lò (storyboard: "mũi tên lên = bản mới"); nghĩa chủ yếu dựa vào chip. Không sai. | info |
| B | 47.0-48.2 (B9) | Trong ~1.2s đầu, plaque "✓ thường an toàn" hiện trước chip điều kiện (48.28, 49.62); VO nói điều kiện ngay sau (48.16-51.2) nên không sai. | info |
| C | 55.4-56.4 (B10) | Vết nứt đỏ nâu trên đường nối client-service (ý "làm hỏng bên gọi cũ") mảnh, nhỏ (~60px). Vẫn thấy (đã xem ở 55.5-56.3), nhưng khá kín. | info |
| D | fact-check.md | Đầu file ghi "Script đã kiểm: script.vi.md (v1)"; kết luận cuối ở mục Re-check (v2) + changelog v2.2 (người sửa v2.1/v2.2 là lead, không phải vòng fact-check độc lập mới). Nội dung v2.1/v2.2 chỉ đổi từ vựng cố định, rủi ro thấp. Đề xuất: cập nhật dòng đầu cho nhất quán. | info |
| E | 78.50 | Dấu ấn ở 78.50 (v 1.25) là xung năng lượng thấp lớn nhất của video, trùng lúc "Follow" bắt đầu; ASR nghe "Follow" đúng nên không che mất, nhưng nên nghe. | info |
| F | B13 71.1-71.8 | Người dân đi vào từ mép phải khung (x > 900) trong ~0.7s; chuyển động, không chữ. | info |

## Cần người nghe tai trước khi đăng (QA không kiểm chắc được)
1. **"deprecation"** nhịp 11 (~60.9s): ASR nghe "Deplication" ở cả hai lần; pronunciation.tsv ghi `ok`. Thuật ngữ then chốt của nhịp 11: nếu nghe lạc thì tạo lại nhịp 11 (major). Cùng nhịp: "đánh dấu sắp bỏ" (~60.2, ASR "sắp bò") phải nghe là "bỏ".
2. **"API contract"** nhịp 7 (~37.5s): TTS đọc "ây-pi-ai contract"; **"giao ước"** (~38.4, từng nghe "xa ước") và "Trong hệ thống" (~35.4) ngay sau tiếng mõ.
3. **"backward compatibility"** nhịp 8 (~42.0-43.5): khoảng lặng 0.28s ở 42.36-42.64 giữa hai chữ; "breaking change" nhịp 10, "Protocol Buffers" nhịp 12.
4. "Đổi luật thì dễ" nhịp 13 (~71.3, ASR "Bộ luật"), "Làng Đình Sinh" nhịp 2, "phường rèn", "Cụ Bá", "Bà Hai", "lò than chậm" nhịp 14, "Follow" (78.5), nhịp ngắt ở dấu "—" nhịp 7, 9, 10, 11, 12 tự nhiên không.
5. Tiếng mõ đúng một lần (35.70), dấu ấn đuôi 78.50 không át "Follow".
6. Nhạc có lấn lời không (QA không đo được riêng).
7. Mốc con của hình/phụ đề căn bằng silencedetect/align.py, chưa kiểm bằng tai: B6 (năm đoạn), B9 (hai chip), B10 (✗ từng ý, vết nứt 55.40), B11 (sắp bỏ 59.86, deprecation 60.86, sunset 62.30, vòng đỏ lịch 62.55), B12 (máy 66.7, vòng đỏ 67.6).
8. Xem thử trong khung UI TikTok/Reels/Shorts.

## Gợi ý xử lý (không bắt buộc để qua gate)
Nếu dựng lại nhỏ: sửa #1, #2, #3 (cùng #5) trong một lần dựng, không cần tạo lại VO. Chỉ tạo lại VO nếu tai phát hiện lỗi ở mục 1 hoặc 4 (nhịp 11, nhịp 13). Không có lỗi nào chặn gate.
