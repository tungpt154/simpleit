# QA — SEC-08 HTTPS có bảo vệ mọi thứ? (render 2026-12-07, 68,00 s, 30 fps circuit-board)

- **Người kiểm:** qa-reviewer độc lập. Chỉ đo/xem `exports/sec08-https-co-bao-ve-moi-thu.vi.mp4`, `subtitles_vi.srt`, `poster.jpg`. Không sửa video/script.
- **Phương pháp:** ffprobe, đọc atom MP4, ebur128 + silencedetect; trích 136 khung (2 fps) + 7 khung whip + khung 20,3 s; xem contact sheet rồi full-res/crop các khung nghi; đo bounding box mực bằng PIL.

## KẾT LUẬN: KHÔNG ĐẠT (failed) — 0 blocker, 4 major, 6 minor

Nội dung, hedge, nhãn OPINION/ASSUMPTION, âm lượng, màu, font tiếng Việt, tâm bố cục chính đạt. Major gồm 1 lỗi đóng gói (moov sau mdat) và 3 lỗi hiển thị. Sửa rồi chạy QA delta.

## Số đo (trên mp4)
| Mục | Kết quả |
|---|---|
| Độ phân giải / fps | 1080×1920, 30/1 (ngoại lệ chấp nhận theo style circuit-board), 2040 khung |
| Codec | H.264 High yuv420p, tv range, bt709; AAC LC 48 kHz stereo |
| Thời lượng | 68,00 s tổng (≤ 88); VO 66,46 s (≤ 82) — đạt |
| Atom | ftyp, free, **mdat (40), moov (17109660)** → moov SAU mdat, **không faststart** (xem M1) |
| Loudness | −14,0 LUFS, LRA 1,9, true peak −2,4 dBTP (≤ −1,5) — đạt |
| Khoảng lặng (−45 dB, ≥ 0,3 s) | chỉ 67,08–68,00 (đuôi); không lời bị cắt; không gap giữa nhịp |
| Phụ đề | 30 cụm, ≤ 2 dòng, y 1325–1441 (≤ 1440 phần plate; chữ 1337–1430), tâm 538–539,5 (136 khung; 1 khung 53,5 s chỉ là điểm nhiễu); outro 541,5 (lệch 1,5 do glyph "!"). Cụm ngắn nhất 1,52 s |
| Tâm mực nội dung (x=540) | tiêu đề 539,5; thẻ kết nối 539,5; resp_card 539,5; code A 539,5; h2 539,5; src boxes 539,5; h4/bind4/not4 539–539,5; h6/infer_note 539,5; h7/code D/ctx7 539,0–539,5; s1–s3/op8/src8 539,5; nhãn TTS 539,5 — đạt |
| Lệch tâm (tự đo lại 6 chỗ producer báo) | phụ đề 5,5 s: 538–539,5 (đạt, số 535 là đo vùng khác); "cụm hai hộp" 14 s/22,5 s: 2 hộp chip 539,5, chỉ nhãn "Trình duyệt"/"Máy chủ" bất đối xứng (khung 175–457 vs 662–867, tâm ≈ 521) → m1; hàng DV 30,5 s: viền hộp 539,5, chữ trong hàng canh trái sau pad (tâm 477/579) + ngoặc silk phải (x 940–960) đã ghi storyboard → chấp nhận; infer_note 45,5 s: 539,5 (đạt); ctx7 52,5 s: 539,0 (đạt) |
| Khung nội dung | tiêu đề/hộp rộng 168–912 (vượt 180–900 ≈ 12 px, chữ trong 182–897) — nit |
| Tương phản | chữ trên tấm laminate tối (≥ 15:1), phụ đề plate tối — đạt |

## Lỗi

### MAJOR
| # | Thời điểm | Lỗi | Cách sửa |
|---|---|---|---|
| M1 | toàn file | **moov sau mdat** (moov offset 17109660, mdat ở 40): chưa faststart dù `mux_c.sh` khai báo `+faststart` (bước ghi cuối đã ghi đè hoặc bỏ cờ). Nền tảng/player phải tải hết file mới phát. | Remux không encode lại: `ffmpeg -i in.mp4 -c copy -movflags +faststart out.mp4`, rồi đọc lại atom (moov trước mdat). |
| M2 | 44,0–53 s (nhịp 6, `infer_note`, khung 46 s) | **Nét viền đứt chồng chữ:** viền đứt đáy khung "Suy ra từ định nghĩa + demo, / không phải câu trong RFC" chạy xuyên phần đuôi chữ dòng 2 (g, p, ả, ô… trông như bị gạch chân; crop 2×). | Tăng padding dưới khung ≥ 14 px (hoặc bỏ viền đứt phía dưới), để chữ cách viền ≥ 12 px. |
| M3 | ≈ 18,5–22,7 s (B3) | **Nhãn dính hộp:** hai nhãn "Trình duyệt"/"Máy chủ" (đáy y≈570) cách hộp "chứng chỉ ràng buộc khoá công khai với tên" (đỉnh y≈575) chỉ ≈ 5 px; hai hộp chạm nhau trong khung 20,5 s và 22,5 s. | Đẩy cụm chữ B3 xuống ≥ 24 px hoặc rút nhãn lên; khoảng hở ≥ 12 px. |
| M4 | 20,97–22,73 s (nhịp 3) | **Thời gian đọc không đủ:** `err_box` ("Hostname mismatch, certificate is not valid for 'example.invalid'.") hiện 1,80 s, cần ≈ 5,4 s theo quy tắc ký tự ÷ 15 + 1,5 (≈ 62 ký tự tiếng Anh). Người tắt tiếng không đọc hết dù chữ nghĩa có trong phụ đề. Producer đã ghi nhận nhưng không chấp nhận được cho chữ mang bằng chứng (chữ lỗi thật). | Cho lỗi hiện sớm hơn (≥ 19,5 s) và giữ qua whip hoặc rút còn 1 dòng "Hostname mismatch" (VO không đọc chuỗi này), hoặc thêm thời gian cho nhịp 3 bằng giãn VO (cần quyết định chủ kênh). |

### MINOR
| # | Thời điểm | Lỗi |
|---|---|---|
| m1 | 12–22,5 s | Nhãn "Trình duyệt"/"Máy chủ" không đối xứng quanh x=540 (tâm ≈ 521; trái rộng hơn phải); mép trái 175, mép phải 867. Chưa ghi storyboard là lệch có chủ ý. |
| m2 | 14, 31, 53, 64 s + poster | Chữ trong các khung kép (`src2/3/4/5/8`, `Demo: chỉ ứng dụng toy`, `Giọng đọc tạo bằng TTS (AI)`, `response`): đuôi chữ (g, y, p, ngoặc) chạm vòng viền trong (khoảng hở 0–3 px). Đọc được nhưng chật; cùng nguyên nhân M2. |
| m3 | 5,3–7,1 s | `conn_card` chỉ 1,83 s ở nhịp 1 nhưng đã hiện từ 0 s (hook) nên đọc được; ghi nhận. |
| m4 | toàn phim | 18 mảnh dưới quy tắc đọc (đều ≥ 1,5 s): `code_B` 4,17/5,37; `code_C` 3,10/4,97; `out_scope` 1,63/3,50; `src3` 1,90 (đầu) /3,70; `op8` 2,77/3,50; `ctx7` 2,97/3,50 ... Chữ bổ trợ, trùng phụ đề/VO; ngoài `err_box` (M4) chấp nhận được. `out_scope` 1,63 s ngắn nhất, nên kéo dài thêm ≥ 0,5 s nếu sửa nhịp 6. |
| m5 | outro 64–67 s | Phụ đề outro lệch tâm 541,5 (glyph "!"); ngoài ±1 nhưng ≤ 1,5. |
| m6 | 1,5–5,5 s | Hộp tiêu đề/thẻ kết nối rộng 168–912 (ngoài khung 180–900 ≈ 12 px); chữ nằm trong. |

## Checklist
- **Nội dung:** chữ trên hình khớp script v1.1 + "Delta chữ trên hình" đã pass (xem các khung): TLSv1.2 (không "TLS 1.3"), RFC 9846 (thay RFC 8446), "RFC 9110 §4.3.3–4.3.4; RFC 5280", "RFC 9110 §4.2.2; Let's Encrypt (DV)", "Suy ra từ định nghĩa + demo, không phải câu trong RFC" bao hai thẻ, nhãn "Theo mình", `# <b>hi</b>`/`html.escape(payload)` — đạt. `§` rõ là § (hai móc S), không nhầm "S". Font tiếng Việt đủ dấu, không `?`. Hook 0–3 s có đủ thẻ TLSv1.2, response chưa escape, "Ví dụ minh hoạ · máy local · Python 3" khi tắt tiếng — đạt. Pad đỏ/cam chỉ ở lỗi Hostname mismatch ≈ 20,3 s; ánh sáng TLS không hiện nội dung; không chip mã tập; nhãn TTS-AI cuối; outro cố định. SRT khớp VO v1.1, "RFC 9846" viết số — đạt.
- **Mô tả/publish:** chưa có `publish.md` (ngoài phạm vi bước này); publisher-prep phải đưa dòng ghi chú TTS và danh sách nghe dưới đây.
- **PII:** không có tab/terminal/PII; chỉ `example.invalid`, `localhost`.
- **Whip (7 khung: 7,27/16,85/22,91/31,37/37,75/45,97/53,71):** blur dọc đúng thiết kế, không khung đen, không chữ nét giữa chuyển cảnh lỗi; phụ đề đứng yên. Đạt. Nhấp nháy mạnh: không.
- **Poster 1080×1920:** khung 4 s đủ tiêu đề + thẻ + code; chữ trong khung kép chật (m2).

## Danh sách NGHE (không chặn gate; người nghe quyết)
Mốc nhịp (vo.json): 1=0; 2=7,42; 3=17,00; 4=23,06; 5=31,52; 6=37,90; 7=46,12; 8=53,86.
1. **Nhịp 2 (7,42–17):** "H T T P S" / "H T T P" (ASR nghe sai thành "httf"), "RFC chín tám bốn sáu" (số từng chữ), "T L S".
2. **Nhịp 6 (37,9) và nhịp 8 (≈ 54–60, seed 2): "H T T P S".**
3. **Nhịp 7 (46–54):** "H T M L" (cả nhịp 1 ở ≈ 3–4 s), "XSS" (cũng nhịp 6).
4. **Nhịp 4 (23,06):** "Let's Encrypt".
5. TLS (nhịp 1, 2), web (nhịp 3, 8).
6. Click "hụt" ≈ 20,3 s (break lỗi) và khoảng bỏ nhịp B8c ≈ 60 s; ngắt nhịp giữa nhịp (đặc biệt cụm tách "Tóm lại … Nó không | sửa lỗi…", ≈ 54–57 s); nhạc có lấn lời không (đo lời hơn nền 16,6 dB theo producer; tôi chỉ xác nhận LUFS/TP).

## Điều kiện qua gate
Sửa M1–M4, xuất lại, chạy QA delta (đo lại atom, khung 20,5/22,5/46 s, tâm mực). Sau đó mới đặt `gates.qa: passed`.

---

# QA delta (sau sửa M1–M4, 2026-12-07) — KẾT LUẬN: KHÔNG ĐẠT (failed): 0 blocker, 1 major mới (M5), minor còn lại

Đo lại trên mp4 mới (136 khung 2 fps + 7 whip + 20,5/25,5/66 s; full-res/crop 2×).

## Đã sửa (xác nhận)
| Mục | Kết quả đo |
|---|---|
| M1 moov/mdat | Atom: ftyp 0, **moov 32**, free, **mdat 70122** → moov trước mdat. ĐẠT |
| Kỹ thuật | 1080×1920, 30 fps, 2040 khung, 68,00 s, H.264 yuv420p tv; AAC; LRA 2,0, TP −2,4 dBFS; I ≈ −14,0 (ebur128 cuối); lặng chỉ 67,08–68. ĐẠT |
| M2 infer_note | Crop 2× (46 s): chữ dòng 2 cách viền đứt dưới ≈ 20 px (> 12). Không còn gạch chân. ĐẠT |
| M3 nhãn B3 | Đáy nhãn y≈549, đỉnh hộp cert_bind y≈581 → hở ≈ 32 px (≥ 20). ĐẠT |
| M4 err_box | Hiện từ ≈ 20,4 s, đủ 3 dòng "Hostname mismatch, / certificate is not valid / for 'example.invalid'." từ ≈ 22,5 s, giữ qua whip 22,91 đến ≈ 26,6 rồi mờ, hết trước 27,5 s (≈ 6,7 s, đọc đủ). Nằm dưới ba hàng DV (y 975–1140), cách hàng cuối ≥ 60 px; not4 (vào 28,2 s) không chạm. Không đè chữ nhịp 4. ĐẠT. Ghi nhận minor: chuỗi lỗi vẫn nằm lơ lửng trên khung "Chứng chỉ xác thực tên miền (DV)" trong ≈ 4 s (hơi lạc ngữ cảnh, không sai nội dung) |
| m (tiêu đề/plate) | tiêu đề B1 193–886, plate 180–899; phụ đề outro 66 s: plate 539,5, dòng 539,5 / 538,0 (ĐẠT) |
| m (khung đôi) | src2/Demo/TTS-label: đuôi chữ cách viền trong ≥ 8 px (crop 2×). ĐẠT |
| Tâm mực (PIL, mp4 mới) | 1,5 s: tiêu đề 539,5, tag 539,0–539,5, thẻ kết nối/resp 539,5, code A 539,5; 22,5: chip chứng chỉ 539,5, cert_bind 539,5; 30,5: h4/bind4/not4/src 539–539,5; 36,5: lbl_pipe 539,5; 45,5–46: h6/infer_note/out_scope/demo 539,5; 52,5: h7 539,5, khung app 539,5, ctx7/code D 539,5; 62,5: s1–s3/op8/src8 539,5; 66: TTS 539,5 — ĐẠT |
| Whip ×7 | Mờ dọc đúng thiết kế, không khung đen; phụ đề đứng yên; không mất nhãn. ĐẠT |
| Hook / nhãn | "Ví dụ minh hoạ · máy local · Python 3" còn từ 0 s; "Suy ra từ định nghĩa + demo, không phải câu trong RFC" còn bao hai thẻ (44–46 s). ĐẠT |
| SRT | Không đổi, 30 cụm; khớp VO v1.1 |

## Lỗi còn lại / mới
### MAJOR
| # | Thời điểm | Lỗi | Cách sửa |
|---|---|---|---|
| M5 (mới; có từ v1 nhưng QA vòng 1 bỏ sót) | ≈ 47,5–54 s (h7 "sửa ở ứng dụng, / không phải ở TLS", đo khung 52,5 s) | **Đuôi chữ cắt qua viền đáy của hộp tiêu đề:** "g" (ứng, không) và "p" (phải) thò xuống dưới viền ≈ 6–8 px (crop 2×). Cùng lớp lỗi M2 (nét viền chồng chữ). Tương tự nhẹ ở h6 "Lỗi ứng dụng" (44 s): đuôi "ụng" sát/chạm viền đáy. | Tăng padding đáy hộp h7 và h6 ≥ 14 px để đuôi chữ nằm trong hộp, cách viền ≥ 12 px. |

### MINOR
| # | Lỗi |
|---|---|
| m1 (chưa sửa, hơi xấu hơn) | Cụm nhãn "Trình duyệt"/"Máy chủ" 18,5–22,7 s: tâm mực cụm 542,5 (lệch +2,5 > ±1). "Máy chủ" nay ở x≈705–910 (tâm 807), lệch ≈ 42 px phải khỏi chip máy chủ (tâm ≈ 765) và mép phải 910 vượt khung 180–900. Cần đối xứng với "Trình duyệt" (tâm 316 ⇒ 764) hoặc ghi lệch có chủ ý. |
| m2 | 52–53 s: đỉnh ống nối chạm chân chữ "i" của `<b>hi</b>` (crop 3×). Cần hở ≥ 8 px. |
| m3 | Mảnh chữ dưới quy tắc đọc (`read.txt` chưa chạy lại, số theo producer): `code_B` ≈ 4,2 s (cần 5,4), `err_box` đã sửa, `code_C` 3,1 s (cần 5,0), `out_scope` ≈ 2,8 s (43,0→whip 45,8; cần 3,5), `ctx7` 3,0, `op8` 2,8, `code_D` 1,9 (cần 2,8), `src3` 1,9 (đầu)… đều ≥ 1,5 s. **QA quyết định chấp nhận** (minor): chữ bổ trợ trùng nguyên văn VO/phụ đề; thông tin mang bằng chứng (err_box) đã đủ thời gian; không có chỗ giữ qua whip mà không đè nhịp kế. Riêng `code_D` (1,93 s, dòng `html.escape(payload)`) nên kéo dài thêm ≥ 0,8 s nếu có dịp dựng lại. |

## Danh sách NGHE (mốc không đổi; VO không đổi)
Nhịp 1–8 bắt đầu 0 / 7,42 / 17,00 / 23,06 / 31,52 / 37,90 / 46,12 / 53,86. Ưu tiên: (1) "H T T P"/"RFC chín tám bốn sáu" nhịp 2; (2) "H T T P S" nhịp 6 và nhịp 8 (seed 2); (3) "H T M L" nhịp 7 (và nhịp 1 ≈ 3–4 s), "XSS"; (4) "Let's Encrypt" nhịp 4; (5) TLS, web; (6) click hụt ≈ 20,3 s, khoảng bỏ nhịp B8c ≈ 60 s, ngắt nhịp ≈ 54–57 s, nhạc lấn lời.

## Điều kiện qua gate
Sửa M5 (và nên sửa m1, m2) rồi QA delta lần 2 chỉ đo khung h6/h7/nhãn B3; M1–M4 không cần kiểm lại nếu `build.sh` giữ nguyên faststart.

---

# QA delta lần 2 (2026-12-07) — KẾT LUẬN: KHÔNG ĐẠT (failed): còn 1 lỗi m2 chưa sửa (hở 0 px, yêu cầu ≥ 8 px)

Đo trên mp4 xuất (ffmpeg + numpy theo hàng/cột pixel, crop 4× cho m2; không sửa video).

| Mục | Kết quả đo | Kết luận |
|---|---|---|
| M5 h6 "Lỗi ứng dụng" 44 s | Đuôi chữ ("ụng", "g") kết thúc y=364; viền đáy hộp y=383 → hở 19 px (≥ 12). Hộp h6 và khung infer_note không chạm nhau | ĐẠT |
| M5 h7 "sửa ở ứng dụng, / không phải ở TLS" 47,5 / 50 / 52,5 s | 47,5 s: đuôi chữ y=466, viền đáy ≈ 486 (hở ≈ 20); 50 s: 460 vs ≈ 479 (≈ 19); 52,5 s: 454 vs 475 (≈ 21). Không còn "g"/"p" thò qua viền | ĐẠT |
| m1 nhãn B3 18,5–22,7 s | Chữ "Trình duyệt" 189–439 (tâm 314), "Máy chủ" 678–852 (tâm 765) ở 22,5 s; 20,5 s: tâm 315,5 / 763,5; 18,5 s (đang vào): 319,5 / 760. Trung điểm hai nhãn 539,5–539,75; đối xứng quanh 540 trong ±1. Chữ trong 180–900 (189–852). Plate nhãn trái mép 172 (nit, chữ trong khung) | ĐẠT |
| m2 52–53 s | **Chưa sửa.** Đỉnh viền ống nối (y≈622) chạm/đè chân chữ "i" của `<b>hi</b>` (đáy mực y=624) ở 52, 52,5, 53 s → hở ≈ −2 px (cần ≥ 8). Crop 4× thấy rõ viền ống cắt chân "i". Bản sửa của producer (dời pad ra của ống D và chuỗi `# &lt;b&gt;…` xuống y 938) tác động vào ống PHÍA DƯỚI `html.escape(payload)`, không phải ống PHÍA TRÊN nối `<b>hi</b>` với `html.escape(payload)` | **KHÔNG ĐẠT** |
| Atom | ftyp 0, moov 40, free, mdat 70202 → moov trước mdat | ĐẠT |
| Kỹ thuật | 1080×1920, 30/1, 2040 khung, 68,00 s, H.264 + AAC; I −14,0 LUFS, LRA 2,0, peak −2,4 dBFS (TP ≤ −1,5) | ĐẠT |
| Tâm mực (x=540) | 1,5 s: 539,5 (188–891); 22,5 s: 539,5; 36,5: 539,5; 45,5: 539,5; 52,5: 539,5; 62,5: 539,5; 66: 539,5; 30,5 s: 539–539,5 cho hộp, ink rộng 176–961 do ngoặc silk phải đã ghi storyboard (chấp nhận như trước) | ĐẠT |
| Nhãn bắt buộc | "Ví dụ minh hoạ · máy local · Python 3" ở 1,5 s; "Suy ra từ định nghĩa + demo, không phải câu trong RFC" ở 44 s | ĐẠT |
| VO / SRT | `assets/audio/vo.vi/*` không đổi từ 11:33; mốc nhịp không đổi; SRT 30 cụm, nội dung đầu khớp, không có bản trước để so md5 (md5 hiện tại 6f52c2e4a653e7dfae231d1a6606b391); `exports/subtitles_vi.srt` có mtime 12:58 (cùng lúc dựng lại) nhưng nội dung nhìn khớp mô tả | ĐẠT (không phát hiện thay đổi) |
| Khung 20,5 s | err_box ("Hostname mismatch…") đang gõ trong hộp riêng y≈975–1145, không đè nhãn, thẻ nguồn hay chữ h6/infer_note (hai khung này chỉ xuất hiện ở 44 s trở đi) | ĐẠT |

Ghi nhận thêm (minor, không chặn): khung 22,5 s dòng "rút gọn" cuối hộp code chỉ cách viền đáy ≈ 11 px (hơi chật); chuỗi lỗi lơ lửng như nhận xét lần trước.

## Cách sửa còn lại
m2: nâng khoảng cách giữa dòng `<b>hi</b>` (đáy mực y≈624) và đỉnh ống nối phía trên `html.escape(payload)` (đỉnh viền ≈ 622) lên ≥ 8 px: dời chuỗi `<b>hi</b>` lên ≥ 10 px hoặc dời ống xuống/rút ngắn. Sau đó chỉ cần đo lại khung 52–53 s; các mục khác giữ nguyên.

`status.yaml: gates.qa` giữ `failed`; stage không đổi.

---

# QA delta lần 3 (2026-12-07) — KẾT LUẬN: ĐẠT (passed)

Đo lại trên mp4 mới (exports/sec08-https-co-bao-ve-moi-thu.vi.mp4, 13:15), crop 4× + profile hàng pixel.

| Mục | Kết quả | KL |
|---|---|---|
| m2 hở trên (pad vào → chữ `<b>hi</b>`) 52 / 52,5 / 53 s | Viền pad kết thúc y≈553 (crop 4×; ngưỡng sáng 170 thấy tới 536), đỉnh mực chữ y=567–568 → hở ≥ 14 px (≥ 8) | ĐẠT |
| m2 hở dưới (chữ → ống dưới) | Đáy mực chữ y=618; đỉnh viền ống dưới y≈636 → hở ≈ 18 px; ba mốc 52/52,5/53 s như nhau (đáy 618) | ĐẠT |
| h6 44 s | Đuôi chữ y=364, viền đáy y=383 → hở 19 px; không đổi | ĐẠT |
| h7 47,5 / 50 / 52,5 s | Đuôi chữ 466/460/454, viền đáy 486/≈479/475 → hở ≈ 20 px; không đổi | ĐẠT |
| Tâm mực | 44 s 539,5; 47,5 s 539,5; 50 s 539,5; 52,5 s 539,5 (176–903) | ĐẠT |
| Atom | ftyp, moov (40), free, mdat → moov trước mdat | ĐẠT |
| Kỹ thuật | 1080×1920, 30 fps, 68,00 s, 2040 khung; I −14,0 LUFS, LRA 2,0, peak −2,4 dBFS | ĐẠT |
| SRT | 30 cụm; md5 6f52c2e4a653e7dfae231d1a6606b391 trùng lần 2 (không đổi) | ĐẠT |

Không còn lỗi major. Minor còn lại giữ như lần 2 (dòng "rút gọn" 22,5 s cách viền ≈ 11 px; mảnh chữ ngắn đã chấp nhận). Danh sách NGHE (người nghe quyết) giữ nguyên ở mục QA delta. `gates.qa: passed`; stage không đổi (chưa publish-ready).
