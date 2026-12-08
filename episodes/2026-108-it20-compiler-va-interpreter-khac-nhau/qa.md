# QA — IT-20 Compiler và Interpreter khác nhau? (vi) — VÒNG 2026-12-08 (bản render 18:52)

Ngày: 2026-12-08. Reviewer độc lập. **Verdict vòng này: PASSED** (0 blocker, 0 major, 10 minor). Verdict của bản trước đã bị thay thế bởi vòng này; phần "Lưu trữ vòng trước" ở cuối chỉ để tham chiếu, số liệu trong đó KHÔNG còn hiệu lực nếu mâu thuẫn với vòng này.
Bản kiểm: `exports/it20-compiler-va-interpreter-khac-nhau.vi.mp4` (VO mới 61,74 s, mp4 63,21 s, 24 fps). Không sửa video/script/status ngoài `gates.qa`.
Phương pháp (tự đo, không dùng số producer): ffprobe, ebur128, astats (oversample 192 kHz), trích 126 frame mỗi 0,5 s + lưới 5–10 fps ở mọi chuyển cảnh, xem frame 1080x1920 và crop; bbox mực bằng numpy (pixel tối <70; bóng đổ xám loại); phát hiện onset VO bằng năng lượng trên `vo.vi.wav` đối chiếu thời điểm hình/phụ đề. Chạy lại `video/tools/check-layout.mjs`.
**Âm thanh: reviewer KHÔNG nghe được. Chưa nghe, không phán phát âm.**

## Kết quả vòng này (mục thay đổi)
| Mục | Kết quả đo | Kết luận |
|---|---|---|
| Kỹ thuật | H.264 1080x1920, 24 fps (1517 frame = 63,208 s), AAC 48 kHz stereo, audio 63,30 s (dài hơn hình 0,09 s, VO kết thúc ≈61,58 s) | đạt (24 fps là chuẩn Lemo, docs/04 mặc định 30; ghi nhận) |
| Âm lượng | ebur128 −14,1 LUFS, LRA 2,1 LU, true peak −2,2 dBTP; astats oversample peak −2,25 dB | đạt (≤ −1,5 dBTP; không clip) |
| Loudnorm | build.sh: mux PCM không chuẩn hoá, `scripts/loudnorm.py` chạy một lần ở cuối (TP −2,5); mix.py không có loudnorm | đạt |
| Phụ đề SRT | 26 cue, ≤2 dòng, ≤30 ký tự/dòng (đếm ký tự, không phải byte), ngắn nhất 1,50 s (cue 20), còn lại ≥1,62 s; SRT = captions = exports (cmp giống hệt); chữ gốc "PyPy", "machine code", "CPython", "bytecode", "dis", "JIT" giữ nguyên; chữ số 3, 0, 2, 1, 3.13 | đạt |
| Phụ đề burn | timeline.json: cả 26 cue `burn: true`, kể cả cue 26 outro (58,94–62,34 s); thẻ phụ đề y 1325–1420 (≤1440), tâm 539,0–539,5 | đạt; **m5 cũ đã xử lý** |
| Outro | thẻ phụ đề y 1325–1420; nhãn "Giọng đọc tạo bằng TTS (AI)" y ≈1065–1100 (khung chính kết thúc y ≈1015, thẻ phụ đề bắt đầu y ≈1285): không đè khung/nhãn, khe ≥40 px | đạt |
| Tâm x=540 (bbox mực tối) | A 0–7 s: 540,0–540,5; B 13 s: 540,0; 15,5 s: 540,0; INTERPRETER 17,5–20 s: 540,0–540,5; CPython 23 s: 539,5; zoom 24,5–25,5 s: 539,0; 26–27 s: 539,5; E 29,5–37,5 s: 540,0–541,0 (36 s: 541,0); lặn 40,5–45 s: 539,5; G 49,5–55,5 s: 540,0; H 57–63 s: 540,0–540,5; phụ đề 539,0–539,5 | đạt (≤1 px). Bbox "mực rộng" cho 542 ở khối A chỉ do bóng đổ khung phải (4–6 px), không phải lệch bố cục |
| Khung lệch tạm thời | 13,4–14,6 s (hàng go build đang vẽ, tâm ≈518), 21 s (whip C→D), 46–48,5 s (tiêu đề/khối G đang viết), 39–40 s (whip) | chuyển động/đang vẽ, không có điểm nghỉ nào lệch |
| Safe zone | nội dung nghỉ trong x 181–900; khối A viền khung 181–900 (bóng tới 904) | đạt (m1) |
| Chữ ≥30 px | nhỏ nhất ở trạng thái nghỉ ≈34–38 px ("(thường cấp thấp hơn)", "= dịch trong / lúc chạy", ghi chú E); zoom lặn 46–50 px | đạt |
| Hook frame 0 | tiêu đề 2 dòng, cờ "Ví dụ minh hoạ", 3 dòng code (dòng 3 vàng), ô "không in gì" + `SyntaxError: invalid syntax`, phụ đề cue 1; poster đủ | đạt (quy tắc "hook đủ thông tin ở frame 0") |
| Nhãn EXPERIENCE | "Trong thử nghiệm của mình," còn trên hình (28,4–39 s), trong VO (tts_text beat 5) và phụ đề cue 12 | đạt |
| Nhãn TTS cuối | viết 60,4–61,7 s, đủ chữ từ ≈61,7 s tới hết 63,21 s (≈1,5 s) | đạt sát ngưỡng (m10) |
| check-layout.mjs | chạy lại: 3 cảnh báo, đều là hai dòng cùng một khối chữ cách 9,2–10,7 px ("Python 3.13, minh hoạ," / "đổi giữa các bản"; "Trong thử nghiệm của mình," / "file chạy trực tiếp"; "= dịch trong" / "lúc chạy"); đã xem frame: không chạm nhau | chấp nhận, không có chữ ngoài vùng x |

## Đồng bộ hình–lời sau retime (onset VO đo trên vo.vi.wav, so với thời điểm hình/phụ đề trên mp4)
| Điểm | Lời | Hình / phụ đề | Chênh | Đánh giá |
|---|---|---|---|---|
| Cue 2 "Hai dòng đầu…" | onset 2,41 | phụ đề từ 2,19 | −0,22 (sớm) | chấp nhận |
| COMPILER | 9,65–10,2 | viết 9,8–10,2 | ≈0 | khớp |
| source code / dạng khác / thường cấp thấp hơn | 10,4 / 11,2 / 11,9 | 10,3–10,7 / 11,1–11,6 / 11,95–12,8 | ≤0,1 | khớp |
| "không chạy" | 13,0–13,3 | viết 13,1–13,65, gạch chân xong ≈13,9 | +0,2–0,3 | sát ngưỡng |
| go build / machine code | 14,2 / 15,24–15,7 | hộp go build 14,0–14,4; "machine code" viết 15,3–15,7 | ≈0 | khớp |
| "dừng" | ≈16,0–16,1 | viết 16,2–16,6, nằm yên tới pan 17,3 | ≈+0,1 | khớp; đứng yên ≈1,1 s (m6) |
| Banner INTERPRETER / cue 8 | VO onset 16,83 (ASR 17,12) | banner viết 17,55–18,1; phụ đề từ 17,12 (fade vào ≈17,0) | hình +0,5–0,7; phụ đề +0,2–0,3 | **vượt ±0,2 s** (m7, chưa sửa, producer đã nói đã retime nhưng số đo cho thấy chưa) |
| CPython banner | ≈21,4–21,9 | viết 21,8–22,4 | +0,3 | sát ngưỡng |
| "Trong thử nghiệm của mình" | 27,9–28,6 | viết 28,4–29,0 | +0,4–0,5 | vượt (m8); phụ đề cue 12 mang nhãn từ 26,8 s nên không mất thông tin |
| Lỗi cú pháp | 29,1–29,5 | banner viết 29,2–29,6 | ≤0,2 | khớp; "Lỗi lúc chạy" (VO 31,2) chưa đo từng nét ở 24 fps, chỉ xem frame 0,5 s (35,5 s đã đủ chữ) |
| "dis" | ≈40,6–40,9 | `dis` viết 40,6; `dis.dis(code)` 40,8–41,3 | ≈0 | khớp |
| "Python 3.13" / "đổi giữa các bản" | 41,7–43,0 / 44,4–45,4 | 42,0–43,0 / 44,4–44,6, hình biến mất 45,4 | ≈0 | khớp; "đổi giữa các bản" đứng yên ≈0,9 s (m6) |
| Cue 21 (phụ đề) | "cách" 47,18 | cue từ 47,38 | +0,2 | producer nói đúng; sát ngưỡng |
| CPython / PyPy (hộp) | 48,0–48,9 / 49,3–49,7 | 48,3–48,7 / 49,4–49,8 | ≤0,1 | khớp |
| JIT | ≈51,0–51,4 | viết 50,7–51,1 | −0,3 | sớm, chấp nhận |
| "= dịch trong / lúc chạy" | 52,84–53,5 | viết 53,3–53,7, nằm yên tới ≥56,2 | ≈+0,3 | khớp; đứng yên ≈2,5 s, **m6 cũ đã đạt** |
| Ba dòng chốt | 54,9 / 56,0 / 57,2 | chỉ xem frame 0,5 s: dòng 3 đang viết ở 57,0 s, đủ ba dòng ở 60,5 s | chưa đo chính xác | không thấy lệch rõ; cần đo 24 fps nếu muốn chắc |
Nhịp 7 (nói nhanh 45,9–53,6 s): cue 20, 22, 23 có khoảng sáng chữ ≈1,2–1,3 s vì thẻ phụ đề mờ dần trước khi hết cue; không có cue nào bị ghi đè sớm.

## Chồng hình / khung chuyển cảnh (xem ở 1080x1920 và lưới 5–10 fps)
- Trạng thái nghỉ: không có chữ/hình chồng nhau; khoảng cách thẻ phụ đề với nhãn gần nhất ≥ 30 px (khối E 35,5 s: nhãn "dòng 1 vẫn in, rồi lỗi" y ≈1248 so với thẻ y ≈1285; khối "virtual machine" 26,5 s: ≈45 px).
- Hộp "virtual machine" (nhịp 4) khi pan sang nhịp 6: ô mờ chạm/ở dưới thẻ phụ đề 40,0–40,3 s và 45,2–45,7 s (chữ "virtual machine" mờ nhìn xuyên qua thẻ, a_092 / 45,5 s). Mờ, thoáng qua (≈0,3–0,5 s), không ảnh hưởng đọc chữ chính.
- Whip D→G (45,4–45,9 s) và whip lên D (≈39,0 s): ghost khối E đè lên thẻ phụ đề / chồng với chữ khác ≈0,2–0,3 s. Hiệu ứng chuyển cảnh có chủ ý.
- Ngoài ra không thấy chữ đè chữ.

## Danh sách lỗi (vòng 2026-12-08)
**Blocker: 0. Major: 0.**
- m1 (6–7 s, khối A) Viền khung sát biên phải 900 (bóng tới 904) và biên trái 181. Chữ trong khung 229–760. Ghi nhận.
- m2 (23,5–25,5 s, ride the pen zoom 1,3) Banner "CPython" và hộp "source code" trôi lên mép trên, bị cắt (y<200, "source code" cắt nửa tại 24,5 s). Chuyển động camera; thông tin đã đọc được ở 21,8–23,4 s và phụ đề cue 10/11 vẫn rõ. Storyboard cần ghi vượt safe zone trên, hoặc giảm biên độ ride. (Chưa sửa từ vòng trước.)
- m3 (40,0–40,3 s và 45,2–45,7 s) Ô "virtual machine" mờ chạm/nằm dưới thẻ phụ đề. Thoáng qua.
- m4 (39,0 s và 45,4–45,9 s) Ghost khối E đè thẻ phụ đề lúc whip, ≈0,2–0,3 s. Chấp nhận.
- m5 **ĐÃ XỬ LÝ**: outro "Follow kênh và ấn thích để không bỏ lỡ video mới!" có phụ đề cháy 58,94–62,34 s.
- m6 Nhãn quan trọng đứng yên <1,5 s còn lại: "dừng" ≈1,1 s (16,2–17,3), "đổi giữa các bản" ≈0,9 s (44,5–45,4). Cả hai trùng phụ đề và VO nên không là thông tin duy nhất. Nhãn "= dịch trong / lúc chạy" (≈2,5 s) đã đạt.
- m7 Banner INTERPRETER trễ ≈0,5–0,7 s so với onset VO (16,83), phụ đề cue 8 trễ 0,2–0,3 s. Đề xuất đưa pan B→C sớm ≈0,5 s, hoặc đặt cue 8 từ ≈16,9 s.
- m8 "Trong thử nghiệm của mình" viết trễ ≈0,4–0,5 s so với lời (28,4–29,0 s vs 27,9–28,6 s); nhãn đã có trong phụ đề từ 26,8 s. Cue 21 trễ 0,2 s, "không chạy" +0,2–0,3 s, CPython banner +0,3 s: sát/vượt ngưỡng ±0,2 s nhưng không sai nghĩa.
- m9 24 fps thay vì 30 fps mặc định docs/04 (docs ghi chuẩn Lemo); khối B từ 8,35 đến 9,7 s là băng ruy-băng trống (chữ COMPILER chỉ viết từ 9,8 s) trong lúc VO nói "Câu trả lời nằm ở hai khái niệm" (cho thấy 1,4 s băng trống; thiết kế, không sai). Dòng 3 tô vàng, script ghi "đỏ" (treatment §0 đã nói không dùng đỏ).
- m10 Nhãn TTS cuối chỉ đủ chữ ≈1,5 s (61,7–63,21 s), sát ngưỡng; đề xuất kéo đuôi hoặc viết sớm hơn ≈0,3 s. Thẻ phụ đề mờ dần trước khi hết cue nên cue ngắn nhất (cue 20, 1,5 s) sáng chữ ≈1,2 s.

## Danh sách cần người NGHE (reviewer chưa nghe; TTS đã đổi cách đọc)
Từ điển `pronunciation.tsv`: mọi dòng vẫn `ear?`, chưa ai nghe.
- **PyPy "pie pie"** (nhịp 7: "như C Python hay pie pie" ≈49,3–49,7 s; "pie pie còn có J I T" ≈50,2–51,4 s). Nhịp 6/7 (nói nhanh 45,9–53,6 s): nghe không bị nuốt âm, không thành "pie pie" đọc từng chữ cái, hai lần "pie pie" cùng cách đọc. ASR cũng ra "PyPy" chỉ ở bản words.json mới, không thay thế được tai người.
- **machine code, nhịp 2** (đọc liền "machine-code" ≈15,24–15,7 s): nghe không còn ngắt giữa machine và code, trọng âm tự nhiên.
- **dis** ("diss", ≈40,6–40,9 s): phải "dis" ngắn, không thành "disk"/"đít"; ASR từng nghe "MotionDisk"/"disk".
- **J I T** (≈51,0–51,4 s) đọc từng chữ.
- **C Python** (nhịp 4 ≈21,4 s, nhịp 5 ≈36,2 s, nhịp 7 ≈48,2 s, nhịp 8 ≈57,2 s): ASR ra "xếp Python"/"Cpython" ở một số chỗ.
- **byte code** (nhịp 4 ≈25,8 s: "chạy byte code đó"; nhịp 5, 6): ASR từng ra "micro đó".
- virtual machine, go build / Go, SyntaxError (chỉ hiện chữ), "ba phẩy mười ba" (≈42,5 s), "chia cho không", "dòng hai", "dòng một".
- Nhịp ngắt: khoảng lặng ≈16,1–16,8 s, 39,0–39,3 s, 59,5–60,2 s; nhạc có lấn lời không; nghe cả file một lượt.

## Điều kiện còn lại (không thuộc QA hình)
- Người nghe danh sách trên trước publish; chốt `pronunciation.tsv`.
- `publish.md` có dòng ghi chú TTS (dòng 49, 91) nhưng còn mốc thời gian của bản cũ (outro 60,14–62,94 s, khoảng lặng 59,54–60,14 s; bản mới outro 58,94–62,34 s, VO dài 61,74 s, video 63,21 s): người làm publish cần cập nhật. Không đặt stage publish-ready.

---
# Lưu trữ vòng trước (bản render 64,4 s, KHÔNG còn hiệu lực nếu mâu thuẫn)
## Kỹ thuật
- H.264 High yuv420p 1080x1920, **24 fps** (chuẩn Lemo, docs/04 ghi chưa xác nhận từng nền tảng), AAC-LC 48 kHz stereo. Video 64,417 s, audio 64,50 s (mục tiêu ~64,5 s, 30–90 s đạt).
- ebur128: integrated **−14,1 LUFS** (−14 ±1 đạt), LRA 2,1 LU, true peak **−2,3 dBTP** (≤ −1,5 đạt), sample peak −2,35 dB: không clip. build.sh chạy loudnorm một lần. Nhạc lấn lời: chưa nghe.
- mp4 31,0 MB (video ~3,66 Mbps). docs/04 không nêu giới hạn dung lượng; ghi nhận. Không thấy nhấp nháy mạnh: chỉ whip ngắn (45,75–45,96 s, 0,2 s) không có flash.
- `captions/subtitles_vi.srt` = `exports/subtitles_vi.srt` (cmp: giống hệt).

## Căn giữa x=540 (đo trên mp4, bbox nét mực, loại bóng đổ)
| Khối / thời điểm | bbox x | tâm | Kết luận |
|---|---|---|---|
| A hook 0–7,0 s | 188–893 (0 s) … 181–900 (6–7 s) | 540,0–540,5 | đạt |
| B 8,5–13 s | 269–811 … 260–820 | 540,0 | đạt |
| B 15–17 s (hàng go build → machine code) | 186–894 | 539,5–540,0 | đạt |
| C 17,5–21,0 s | 234–847 … 224–856 | 540,0–540,5 | đạt |
| D 21,5–23 s | 218–861 | 539,5 | đạt |
| D zoom 1,3 (ride the pen) 23,5–25,5 s | 185–894 | 539,0–540,0 | đạt (≤1) |
| D chuỗi đủ 26–27,5 s | 267–812 | 539,5 | đạt |
| E 28–38,5 s | 267–814 … 229–852 | 540,0–541,0 (36 s: 541,0) | đạt (≤1) |
| Lặn 40,5–45,5 s: cửa sổ nét đứt x 190–890 | | 540 | đạt |
| G 49–55,5 s | 208–872 … 202–878 | 539,0–540,0 | đạt |
| H 56,5–64 s | 198–882 … 188–893 | 540,0–540,5 | đạt |
| Phụ đề (chữ) mọi cue | | 539,0–539,5 | đạt (≤1) |
Khung lệch >1 px: chỉ các khung đang vẽ/chuyển cảnh: 8,0 s (546,5, banner B đang hiện sau whip), 13,5–14,5 s (516,0: hàng go build đã vẽ, ô machine code chưa; ~1,5 s, xong ở 15,0), 21,0 s (642,5, whip C→D), 46,5/47,5/48,5 s (503/508/487: nét đang viết khối G), 39–40 s (whip lên D). Không có điểm nghỉ nào lệch. Không còn lỗi dạng "cả cụm lệch hàng trăm px". Tâm "542" khi dùng ngưỡng mực rộng ở khối A chỉ do bóng đổ bên phải của khung (4–6 px), không phải lệch bố cục.

## Hook / khung đầu
- Frame 0, 0,5 … 7 s: đủ tiêu đề 2 dòng, cờ "Ví dụ minh hoạ", 3 dòng code, ô "không in gì" + `SyntaxError: invalid syntax`, phụ đề cue 1; bút chỉ thêm vệt xám dòng 1–2 và vòng dòng 3 (frame 6,5 s). Thông tin chính hiện trọn từ frame 0, đạt quy tắc 1. Tắt tiếng vẫn hiểu hook (3 dòng, dòng 3 vàng, "không in gì", lỗi); câu "Vì sao?" nằm ở phụ đề (4,78 s).
- Cờ "Ví dụ minh hoạ" hiện suốt hook (0–7,3 s) và suốt khối ví dụ nhịp 5 (≈29–38,8 s); nhãn "Python 3.13, minh hoạ," trong cú lặn. Đạt.
- poster.jpg (t=4,2 s): 1080x1920, đủ tiêu đề, cờ, code, vòng quanh dòng 3, kết quả. Đạt.
- Dòng 3 tô vàng thay vì "đỏ" trong script; treatment §0 đã nói không dùng đỏ. Chấp nhận.

## Vùng an toàn, kích thước, chồng hình
- Ngang: nội dung nghỉ trong x 180–900. Khối A sát biên: viền khung 181–900 ở 6–7 s (viền mực), bóng đổ tới 904 (4 px ngoài 900, không phải chữ). Chữ trong khung 229–760. Ghi nhận (m1).
- Dọc: phụ đề y 1325–1420 (≤1440 đạt); nhãn nội dung thấp nhất ≈ y 1274 (khối E 37–38,5 s), cách thẻ phụ đề ≥ 30 px; chip/nhãn y>1470: không có.
- Chữ nhỏ nhất ở trạng thái nghỉ: "(thường cấp thấp hơn)", ghi chú "Trong thử nghiệm…", "dòng 1 vẫn in, rồi lỗi" ≈ 34–38 px, ≥30 đạt. Cửa sổ bytecode: trước cú lặn (39,4–40 s) cửa sổ nét đứt **trống**, chữ 17–22 px trên trang chưa được viết; chữ chỉ viết trong lúc zoom (listing ≈ 46–50 px, nhãn 3.13 ≈ 34 px sau lặn) và camera không kéo ra toàn chuỗi khi còn chữ nhỏ (đã xem 8 fps 39,4–47,4 s). Storyboard có ghi mục "chữ vi mô" và "cú lặn". Kết luận: chữ không bao giờ hiện ở cỡ <30 px; thuộc "cận cảnh được phép". Đạt. "hoạ" (dấu chấm dưới) đọc rõ ở 40 px (phụ đề) và ≈34 px (nhãn).
- Không có chữ đè chữ ở trạng thái nghỉ. Không có chữ gõ dở khi nghỉ giữa cảnh; có chữ/nét đang viết trong chuyển cảnh (xem m2, m4).

## Nội dung (đối chiếu storyboard + fact-check + script)
- Chữ trên hình khớp bảng storyboard: tiêu đề tập 2 dòng; COMPILER / source code / dạng khác / (thường cấp thấp hơn) / không chạy / go build → machine code / dừng; INTERPRETER / source code / thực thi ngay; CPython: source code → compiler → bytecode → virtual machine; "Trong thử nghiệm của mình, / file chạy trực tiếp"; Lỗi cú pháp / không dòng nào chạy / Lỗi lúc chạy / `print(1/0)` ở dòng 2 / `dong 1` / `ZeroDivisionError` / "dòng 1 vẫn in, rồi lỗi"; `dis.dis(code)`, `LOAD_CONST 0 (3)`, `STORE_NAME 0 (x)` (hai dòng sau RESUME 0 của file .out, khớp onscreen.json), "Python 3.13, minh hoạ, / đổi giữa các bản"; "Một ngôn ngữ, / nhiều cách cài đặt", Python → CPython/PyPy, JIT "= dịch trong / lúc chạy"; ba dòng chốt; "Giọng đọc tạo bằng TTS (AI)". Không so tốc độ, không "Python là interpreted/compiled". Nhãn EXPERIENCE còn ("Trong thử nghiệm của mình" ở hình, VO và phụ đề).
- Phụ đề: 26 cue, ≤2 dòng, tối đa 30 ký tự/dòng (cue 15 đúng 30), thời lượng ngắn nhất 1,50 s (cue 20), còn lại ≥1,62 s. Chữ gốc ("CPython", "bytecode", "dis", "JIT", "source code"), số bằng chữ số (3, 0, 2, 1, 3.13). Văn bản burn khớp SRT (timeline.json cues = SRT, kiểm từng cue). Cue 26 (outro "Follow kênh…") `burn: false`: chỉ có trong SRT, không hiện trên hình 60,14–63,5 s (m5).
- Mô tả/`publish.md` chưa có: dòng ghi chú TTS chưa kiểm được (việc của publish-ready). Nhãn TTS có trên hình ở cảnh cuối. Dòng "làng hư cấu" không áp dụng.
- PII/credentials/tab trình duyệt: không thấy. Không chip mã tập.
- assets/LICENSES.md + video/CREDITS: Mali Bold, Patrick Hand (OFL 1.1), sample VCSL/VS Chamber/FreePats (CC0), foley tự tạo, giọng Hải Đăng (chủ kênh cho phép 2026-11-27). Đủ. (Danh sách dụng cụ chi tiết nằm ở out/instruments.txt, không vào LICENSES.md: ghi nhận.)

## Mốc hình khớp lời (đo bằng dò ink 24 fps so với words.json)
| Sự kiện | Lời | Hình | Chênh | Đánh giá |
|---|---|---|---|---|
| "dừng" | 16,20 | nét đầu 16,21 | 0,0 | khớp; vẽ xong ≈16,62; nằm yên ≈16,9–17,2, bị pan lấy đi ở 17,33: **đọc đầy đủ ≈0,6–0,7 s** (m6) |
| Banner INTERPRETER | 17,28 | pan 17,2–17,5, banner viết từ 17,71, đủ ≈18,1 | +0,43 | trễ >0,1 s (m7); phụ đề cue 8 hiện từ 17,28 nên không mất thông tin |
| Ghi chú "Trong thử nghiệm…" | 28,06 | nét đầu 28,33, xong ≈29,35 | +0,27 | trễ, viết xong sau lời ≈0,3 s (m8) |
| "= dịch trong / lúc chạy" | "trong lúc chạy" 54,04–54,8 | 53,38 → đủ ≈54,8, mất 56,17 | ≈0 | khớp lời; **nằm yên đủ ≈1,3 s** (m6) |
| "đổi giữa các bản" | 44,56 | dòng 2 hiện ≈44,7–45,6; whip 45,75 | ≈+0,1 | nằm yên ≈1,0 s; trùng cue phụ đề; chấp nhận |
Các mốc khác (ba dòng chốt 56,3/57,4/58,4; khối B từng nét; cú lặn 39,9) lệch ≤0,1 s theo events.json/hình.

## Danh sách lỗi
**Blocker: 0. Major: 0.**
- m1 (6–7 s, khối A) Viền khung sát biên phải 900; bóng đổ vươn tới 904 và viền trái 181. Chữ trong khung 229–760. Ghi nhận như storyboard đã nói.
- m2 (23,9–25,9 s, ride the pen zoom 1,3) Banner "CPython" (y ≈ 20–170) và "source code" (đến y<0) trôi ra/cắt ở mép trên trong ≈2 s khi máy đi theo bút; vượt vùng an toàn y≥250 và chữ bị cắt mép. Là chuyển động camera, thông tin đã hiện trọn ở 21,5–23 s, phụ đề vẫn rõ; storyboard chỉ mô tả giới hạn x, không nêu y. Đề xuất: ghi thêm vào storyboard hoặc giảm biên độ ride.
- m3 (40,0–40,3 s) Ô "virtual machine" (mờ dần) chạm mép băng dính của thẻ phụ đề (y≈1285–1295); thoáng qua.
- m4 (45,8–45,95 s, whip D→G) Khung chuyển cảnh cho thấy ghost khối E ("Trong thử nghiệm… / Lỗi cú pháp") đè lên thẻ phụ đề và ô "virtual machine" mờ chồng dưới thẻ; ~0,15 s, là hiệu ứng whip, chấp nhận.
- m5 (60,14–63,5 s) Câu outro "Follow kênh…" không có phụ đề cháy trên hình (chỉ trong SRT) và không có thẻ phụ đề; khán giả tắt tiếng không đọc được. Storyboard ghi đây là chủ ý. Khác tập IT-19 (phụ đề chạy tới cuối). Cần chủ kênh xác nhận.
- m6 Nhãn đứng yên <1,5 s: "dừng" ≈0,6–0,7 s (chữ vẫn nằm trong lời và phụ đề cue 7); "= dịch trong / lúc chạy" ≈1,3 s; "đổi giữa các bản" ≈1,0 s. Producer thừa nhận đúng; số đo khớp. Không phải thông tin duy nhất (cùng nội dung có trong phụ đề + VO) nên minor.
- m7 Banner INTERPRETER trễ ≈0,43 s so với từ (producer ghi ≈0,3). Đề xuất đưa pan B→C sớm ≈0,3 s.
- m8 Ghi chú "Trong thử nghiệm của mình" bắt đầu viết trễ 0,27 s, xong 0,3 s sau lời; vẫn nằm trước "Lỗi cú pháp". Chấp nhận.
- m9 24 fps (không phải 30 fps của docs/04 mặc định; docs đã ghi chuẩn Lemo, chưa xác nhận nền tảng); hàng go build (13,5–15,0 s) có thời gian ngắn lệch tâm do nét đang vẽ. Script bảng ghi dòng 3 "tô đỏ", hình dùng vàng (treatment §0, không sai nội dung).

## Danh sách cần người NGHE (reviewer chưa nghe)
- PyPy ("pie, pie"; Whisper nghe ra "Pype / Pycoin" ở 49,4–51,2 s).
- dis ("diss"; Whisper heard "MotionDisk" ở 40,64 s, ASR cũng từng nghe "disk": phải là "dis" ngắn).
- CPython ("C Python"; Whisper nghe "xếp Python" ở 21,68 s, "Cpython" ở 48,5 s).
- bytecode ("byte code"; Whisper nghe "micro đó" thay "bytecode đó" ở ≈25,96 s: kiểm cụm "chạy bytecode đó" cuối cue 11).
- J I T, machine code ("machine, code"), go build / Go, SyntaxError, virtual machine.
- "cùng một" (nhịp 7 ≈46,0 s: Whisper ghi "Cùng… một" cách 0,76 s: kiểm có ngắt lạ), "hai dòng/ dòng ba", "chia cho không", "ba phẩy mười ba" (Whisper "3 .13").
- Nhịp ngắt: khoảng lặng 39,12–39,46, 59,54–60,14; nhạc có lấn lời không.

## Verdict
**PASSED**: 0 blocker, 0 major, 9 minor. Điều kiện còn lại ngoài QA hình: người nghe danh sách trên trước publish; kiểm dòng ghi chú TTS trong mô tả khi có `publish.md`; chủ kênh xác nhận m5 (outro không phụ đề cháy). Không đặt stage publish-ready.
