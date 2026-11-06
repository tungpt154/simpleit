# Ghi chú đăng bài — Chuyện làng Đình Sinh

`publisher-prep` **bắt buộc** chèn các dòng dưới đây vào mô tả/caption của **mọi** tập, trên **cả ba** nền tảng, ở cả hai ngôn ngữ. QA kiểm tra trước khi giao cho con người đăng.

## Chân mô tả bắt buộc

**Tiếng Việt**
```
Làng Đình Sinh là làng hư cấu. Nhân vật và sự việc trong phim đều là tưởng tượng, không liên quan tới bất kỳ địa danh hay con người có thật nào.
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

**English**
```
Dinh Sinh is a fictional village. All characters and events are imaginary and not based on any real place or person.
Narration is generated with text-to-speech (TTS).
```

**Lý do:** tên "Đình Sinh" có trong một câu ca dao về Hải Dương và nhiều khả năng là tên một làng có thật (xem bible §2). Dòng TTS giữ minh bạch với người xem, đúng nguyên tắc biên tập của dự án.

## Nhãn AI theo nền tảng (giọng TTS)

| Nền tảng | Làm gì | Căn cứ |
|---|---|---|
| Facebook Reels | **Bật** công cụ khai báo AI khi đăng | Meta yêu cầu khai báo với "realistic-sounding audio that was digitally created or altered" — `docs/04-platform-specs.md` |
| YouTube Shorts | Theo tiêu chí hiện tại, **không bắt buộc** khai báo, vì phim là hoạt hình, không có người thật hay cảnh thật bị làm giả. Vẫn giữ dòng TTS trong mô tả. Nếu YouTube Studio hỏi về giọng tổng hợp, trả lời trung thực. | YouTube Help 14328491 — `docs/04-platform-specs.md` |
| TikTok | **Chưa xác minh** điều kiện bắt buộc. Cho tới khi kiểm tra trang trợ giúp: **bật** nhãn AI-generated (lựa chọn an toàn) | — |

Chính sách các nền tảng thay đổi thường xuyên. Hãy kiểm tra lại trước tập 1 và cập nhật `docs/04-platform-specs.md`.


## Cập nhật 2026-10-26 (xác nhận của người làm)
- Licence TTS VieNeu v3 Turbo: **được phép** dùng.
- Cả ba nền tảng **cho phép** nội dung AI; vẫn bật khai báo AI như bảng trên và giữ dòng TTS trong mô tả.
- Tạm chỉ đăng bản tiếng Việt (bản EN tạm dừng).

## Câu chốt kênh trong video (2026-10-26)
Từ ds05, đuôi mỗi tập có câu thoại cố định "Follow kênh và ấn thích để không bỏ lỡ video mới!" (file [outro.vi.txt](outro.vi.txt)), đọc lúc hiện `disclaimer_fiction` + `disclaimer_tts`. Phụ đề/SRT phải có câu này. Chân mô tả bắt buộc ở trên vẫn giữ nguyên.

## Cấu trúc `publish.md` bắt buộc

Chốt theo yêu cầu người dùng 2026-11-07: dùng [publish.md tập 39](../../episodes/2026-039-ds39-hai-xom-cung-sua-mot-mon-no/publish.md) làm **mẫu cấu trúc và mức độ đầy đủ** cho các tập sau. Không rút thành ba caption. Template chung `templates/episode/publish.md` không thay thế chuẩn riêng này.

Giữ thứ tự và tên các mục:

1. `# Publish — <ID>` và dòng chú: agent chỉ chuẩn bị, con người tự đăng, `published` để trống, chỉ bản vi khi EN còn tạm dừng.
2. `## Điều kiện đầu vào`: gate thật theo `status.yaml`, đối chiếu `fact-check.md`/`qa.md`; ghi rõ bản/hash hiện hành và điều kiện chưa được chuyển publish-ready.
3. `## Điều kiện còn mở và checklist nghe tai`: checklist theo từng khoảng lời đọc của bản hiện hành; điểm ASR cần nghe và thuật ngữ `ear?` từ `pronunciation.tsv`; không coi ASR là nghe xác nhận.
4. `## Thông tin chung`: tập n/60, mùa, khái niệm, file/thông số có bằng chứng, SRT, VO/license, bìa, nhãn AI từng nền tảng, lịch do người chọn, hai dòng chân mô tả nguyên văn, quy tắc rút caption/hashtag và số liệu minh hoạ. Có `### Nguồn` (bảng ID/hạng/tên/URL/phạm vi hỗ trợ) và `### Bám fact-check` (điều kiện kỹ thuật, cách hiểu sai không được viết, ASSUMPTION/OPINION).
5. `## TikTok`: caption vi hoàn chỉnh trong khối `text`, nguồn A, hai dòng chân mô tả, hashtag; ghi chú nhãn AI và EN tạm dừng.
6. `## YouTube Shorts`: tiêu đề chính và biến thể có `(Đình Sinh #NN)`, mỗi tiêu đề dưới 100 ký tự; mô tả vi đầy đủ trong khối `text`, nguồn, disclaimer, hashtag; lưu ý SRT/AI.
7. `## Facebook Reels`: caption vi hoàn chỉnh trong khối `text`, nguồn A, disclaimer, hashtag; lưu ý nhãn AI.
8. `## Câu hỏi ghim và nội dung ghim`: cả câu hỏi lẫn câu trả lời/nội dung ghim có nguồn và giới hạn khi trả lời comment.
9. `## Gợi ý tập tiếp theo`: tên và nội dung theo outline hiện hành, không hứa ngày phát hành.
10. `## Việc con người làm trước khi đăng`: danh sách đánh số, gồm gate/nghe xem toàn bộ, lỗi còn mở kèm timestamp, preview, nguồn, nhãn AI, bìa/SRT và việc con người tự đăng.

Chỉ mượn **cấu trúc**, viết lại nội dung theo tập đang làm. Không sao chép gate, số đo, nguồn/ID, timestamp, lỗi hay teaser của tập mẫu. Nếu được yêu cầu sửa metadata khi QA còn pending, vẫn hoàn thiện file và ghi trung thực việc còn mở; không tự nâng gate/stage.

Trước khi giao, đối chiếu:

- Timestamp checklist từ `assets/audio/vo.vi/vo.json` hiện hành, khớp storyboard; tách rõ báo cáo QA lịch sử/hash cũ và bản mới. Số đo lấy từ QA hoặc đo trực tiếp, ghi nguồn bằng chứng; chưa có thì ghi chưa đo.
- URL đúng nguyên văn trong `research/sources.md` của chính tập; chưa kiểm link ở lượt làm này thì ghi rõ. Không bịa ID/nguồn hoặc chuyển URL sang biến thể khác mà chưa có trong sources.
- Hai dòng chân mô tả nguyên văn xuất hiện **4 lần**: Thông tin chung và từng caption trong ba nền tảng.
- Khi giới hạn ký tự: cắt diễn giải và bớt nguồn phụ trước; **không bao giờ bỏ hết nguồn**, giữ ít nhất một link hạng A và cả hai dòng chân mô tả (season-2 §2.2). Nguồn đầy đủ ở YouTube/comment ghim.
- Hashtag 5–6 thẻ, không dấu, chữ thường; `#chuyenlangdinhsinh` đầu tiên, riêng `#Shorts` viết hoa. Câu OPINION trong caption mở bằng “Theo mình”.
- Đủ mục và đúng thứ tự như tập 39; nội dung khớp video/script/fact-check hiện hành. Nếu các tài liệu lệch nhau, nêu rõ thay vì tự coi bản cũ là bản cuối.
