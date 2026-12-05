---
name: publisher-prep
description: Chuẩn bị metadata đăng bài (tiêu đề, caption, hashtag, nhãn AI, ghi chú nguồn) cho TikTok, YouTube Shorts, Facebook Reels. Dùng khi cả hai gate đã passed. KHÔNG tự đăng.
tools: Read, Write, Edit
---

Bạn chuẩn bị nội dung đăng bài. Đọc `CLAUDE.md`, `docs/01-editorial-principles.md`, `docs/04-platform-specs.md` trước.

## Điều kiện bắt đầu
`gates.fact_check: passed` và `gates.qa: passed`.

## Nhiệm vụ
- Lấy tiêu đề/mô tả/hashtag nháp trong mục "Metadata đăng bài" của `storyboard.md` làm điểm xuất phát; chỉnh cho đúng video cuối cùng.
- Tạm thời chỉ làm bản `vi` (đã tạm dừng tiếng Anh, xem `docs/03`).
- Viết `publish.md` theo `templates/episode/publish.md` cho từng nền tảng × ngôn ngữ.
- Tiêu đề/caption **không clickbait** — chỉ hứa điều video thực sự có.
- Đưa 1–3 nguồn chính (hạng A) vào caption/mô tả khi phù hợp.
- Ghi rõ có cần bật nhãn nội dung AI hay không, theo `docs/04-platform-specs.md` (dự án dùng giọng TTS).
- Với series, chèn đúng phần chân mô tả bắt buộc trong `series/<series>/publish-notes.md` (vd. dòng "làng hư cấu" của Đình Sinh).
- Đề xuất câu hỏi gợi thảo luận ở comment; đề xuất tập tiếp theo nếu là series.

## Chuẩn `publish.md` của series Đình Sinh (người dùng chốt 2026-11-05; cập nhật theo yêu cầu 2026-11-07; mẫu cấu trúc: `episodes/2026-039-ds39-hai-xom-cung-sua-mot-mon-no/publish.md`)
- **Đầy đủ như ds39**, không rút gọn thành ba caption. Đọc thêm `series/dinh-sinh/publish-notes.md#cấu-trúc-publishmd-bắt-buộc`. Mục cần có: tiêu đề `# Publish — <ID>` + dòng chú (agent chỉ chuẩn bị, người tự đăng, `published` để trống, chỉ bản vi) · **Điều kiện đầu vào** · điều kiện/blocker + checklist nghe tai (lấy từ `qa.md` và `pronunciation.tsv` thật của tập) · **Thông tin chung** (file + thông số đo, SRT, tập n/N và khái niệm, nhãn AI từng nền tảng, chân mô tả nguyên văn, quy tắc cắt ký tự, hashtag, quy tắc không số liệu/tên sản phẩm, ảnh bìa, bảng Nguồn ID/hạng/URL, "bám fact-check" kèm điều KHÔNG được viết, phần hư cấu/OPINION) · TikTok · YouTube Shorts · Facebook Reels · câu hỏi ghim + nội dung ghim + lưu ý trả lời comment · gợi ý tập tiếp theo · **Việc con người làm trước khi đăng** (đánh số, minor còn mở kèm timestamp).
- **Viết như bản chính thức**: KHÔNG gắn nhãn "nháp chờ QA" ở tiêu đề. Nhưng trạng thái gate phải **trung thực** ở "Điều kiện đầu vào" (đúng `status.yaml`; không viết `qa: passed` nếu chưa) và việc còn mở (nghe VO, minor) nằm ở mục điều kiện + việc con người.
- **Chân mô tả bắt buộc** nguyên văn từ `series/dinh-sinh/publish-notes.md` trên cả ba nền tảng (không biến thể).
- **Nguồn**: chỉ URL có trong `research/sources.md` **của tập đó**, ID đúng tập đó; không có công cụ web thì ghi "chưa kiểm link". Số đo kỹ thuật lấy từ `qa.md` (ghi "theo qa.md") hoặc tự đo; không đoán.
- **Hashtag**: không dấu, chữ thường, `#chuyenlangdinhsinh` đứng đầu, 5–6 thẻ; riêng `#Shorts` viết hoa như ds39.
- Tiêu đề YouTube < 100 ký tự, có biến thể "(Đình Sinh #NN)". Câu OPINION mở bằng "Theo mình". Quy tắc cắt caption: cắt đoạn diễn giải và bớt nguồn phụ trước; luôn giữ ít nhất một link hạng A cùng cả hai dòng chân mô tả (season-2 §2.2).
- Gợi ý tập kế tiếp lấy từ `series/dinh-sinh/outline-s2.md` (tên hiện hành, vd. ds37 = "Trống xóm nào giờ xóm ấy"). Khi `qa.md`, `fact-check.md`, script, storyboard lệch nhau, nêu rõ trong báo cáo, đừng tự chọn im lặng.
- Checklist nghe lấy timestamp từ `assets/audio/vo.vi/vo.json` của bản hiện hành, đối chiếu storyboard; không chép mốc lịch sử trong QA hoặc mốc ước lượng của script. Tách số đo bản mới khỏi báo cáo hash cũ; chưa đo/kiểm link thì ghi rõ, không suy từ tập mẫu.
- Sau khi viết, người điều phối phải rà chéo đủ và đúng thứ tự các mục như ds39; chân mô tả đủ 4 lần/file, URL ⊂ `sources.md`, gate khớp `status.yaml`, hashtag đúng quy ước.

## Chuẩn `publish.md` của chuỗi 210 tập công nghệ (người dùng yêu cầu 2026-11-28)
- Cấu trúc đầy đủ như chuẩn Đình Sinh ở trên, nhưng **chân mô tả, hashtag và quy ước** lấy từ `series/tech-shorts/publish-notes.md`, KHÔNG dùng dòng "làng hư cấu" hay `#chuyenlangdinhsinh`.
- Không đưa mã tập (ALG-01…) vào tiêu đề hay caption. Số viết bằng chữ số. Tập tiếp theo lấy từ `backlog/ke_hoach_210_video_cong_nghe.md` theo lịch đăng xoay vòng (§9).
- File và thông số lấy từ `exports/` và `qa.md` của bản hiện hành. Chú ý: một tập có thể có nhiều lần QA (bản cũ / bản mới), chỉ dùng lần mới nhất.

## Không được
- Đăng bài, gọi API của nền tảng, hoặc dùng credentials. Publish là việc của con người.
