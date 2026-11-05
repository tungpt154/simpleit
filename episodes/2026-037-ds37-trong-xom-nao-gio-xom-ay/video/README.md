# Tập 37 — Đông Hồ

Build: `sh episodes/2026-037-ds37-trong-xom-nao-gio-xom-ay/video/build.sh`

1080×1920, 24 fps, H.264/AAC. Voice Thanh Bình, timeline `assets/audio/vo.vi/vo.json`; ASR word anchors `words.json`, captions giữ chính tả script. SRT ở `captions/ds37.vi.srt` và exports.

`art.js` là hình riêng tập 37. Engine print/kit/cast/props tái sử dụng của series. Engineering là mặt sau tờ tranh, nhịp 8–12. Một mõ tại đầu nhịp 8, đàn tranh ngũ cung phối riêng. Nhãn “có hệ thống” cố định trước interval để tách ý NTP/TrueTime.

Kiểm bố cục: `node episodes/2026-037-ds37-trong-xom-nao-gio-xom-ay/video/tools/check-layout.mjs` (cần headless browser local). 224 trạng thái; không lỗi/tight; 37 cues, tối đa hai dòng. Đây là kiểm hình học, không thay QA bằng mắt/tai.

Nguồn và giấy phép: ../assets/LICENSES.md. Xem ../storyboard.md và ../TREATMENT.md.

Override phát âm riêng tập: `../pronunciation.tsv`, NTP → en ti pi. Chữ hiển thị và SRT giữ NTP theo script. Rebuild VO + alignment trước build khi đổi pronunciation.
