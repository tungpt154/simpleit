# Dựng lại tập 45

Chạy từ root repo:

```sh
sh episodes/2026-045-ds45-dua-the-bai-cho-nguoi-khac/video/build.sh
```

Cần Lemo Opuscar tại `/Users/tungpt/lemo-opuscar` (hoặc đặt LIB), Node/Chrome, ffmpeg, Python và mẫu nhạc CC0 đã cài. Engine, font và nhân vật đóng gói trong video/. Hình mới cho tập45 tại scene.js; không có footage ngoài. CREDITS ghi nguồn/giấy phép.

VO tại assets/audio/vo.vi/; vo.json ghi take seed và thời gian thực. Tạo lại bằng scripts/tts/tts.sh scripts/tts/render.py EP; dictionary riêng tại pronunciation.tsv. Takes/report.json là so sánh ASR các take, chỉ dùng chẩn đoán. Seed giữ nguyên văn bản, không cắt ghép âm tiết. finalize-voice.py ghép các take được chọn và thêm khoảng nghỉ2.2s trước B13 để đọc câu chốt. align.py sinh mốc từ ASR; prepare.py lấy chữ nguyên văn script/VO để sinh caption, không lấy chính tả ASR.

Sau khi đổi VO: chạy finalize-voice.py, align.py, prepare.py, build.sh rồi check-layout.mjs và QA lại. documents.py sinh storyboard/publish từ VO và hashMP4 hiện hành, luôn để QA pending; không nâng gate hay tái dùng duyệt bản cũ. Video24fps theo ngoại lệ Lemo trong docs/04-platform-specs.md.

Đầu ra exports/2026-045-ds45-dua-the-bai-cho-nguoi-khac.vi.all.mp4, poster.jpg và captions/ds45.vi.srt. Không tự publish.

Sửa theo người dùng: layout.js đặt trục540; canvas artwork dịch60px nhưng giấy/viền/hoa văn giữ nguyên. check-layout kiểm hai plaque đúng tâm540, vùng hình120–960. revise-token.py tạo lại nguyên B7 với “ác xét token”; finalize-voice.py ghép lại, align.py 7 chỉ canh B7 và dịch anchor các beat khác theo start mới. Lời script và các WAV khác không đổi.
