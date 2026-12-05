# Anthon — Hướng dẫn cho AI agents

Dự án sản xuất **video ngắn giáo dục kỹ thuật** (9:16) cho Facebook Reels, YouTube Shorts, TikTok.
Ngôn ngữ: **Tiếng Việt** (chính) và **Tiếng Anh**.

> Đọc file này trước mọi tác vụ. Sau đó đọc tài liệu liên quan trong `docs/` theo bảng bên dưới.

## Chủ đề (content pillars)

1. Thuật toán & Lập trình
2. Phần mềm & Engineering
3. Công nghệ thông tin
4. Thiết kế hệ thống, kiến trúc & trade-off
5. An ninh mạng & bảo mật
6. Kinh nghiệm làm việc thực tế trong ngành
7. Trí tuệ nhân tạo & ứng dụng thực tế

Chi tiết: `docs/02-content-pillars.md`.

## Luật bất biến (KHÔNG được vi phạm)

1. **Chính xác kỹ thuật là ưu tiên số 1** — hơn cả độ hấp dẫn, độ dài, deadline.
2. **Không bịa** API, tham số, phiên bản, benchmark, số liệu, CVE/lỗ hổng, trích dẫn, ví dụ "có thật". Không có nguồn → không đưa vào, hoặc ghi rõ là ví dụ giả định.
3. **Tách bạch sự thật và quan điểm**: mọi ý kiến/trải nghiệm cá nhân phải được đánh dấu (`[OPINION]`, `[EXPERIENCE]` trong script; trên video dùng cụm như "Theo kinh nghiệm của mình…").
4. **Ví dụ thực tế > giải thích trừu tượng.**
5. Người xem mục tiêu: kỹ sư phần mềm **và** người quan tâm công nghệ → tránh jargon không cần thiết, giải thích thuật ngữ khi bắt buộc dùng.
6. **Không clickbait** đánh đổi độ chính xác: hook phải được nội dung chứng minh.
7. **Không tiết lộ** bí mật, thông tin độc quyền, thông tin định danh cá nhân (PII), credentials, tên khách hàng/công ty khi chưa được phép.
8. **Ẩn danh hoá** mọi câu chuyện kinh nghiệm thực tế (xem `docs/07-fact-check-protocol.md#ẩn-danh-hoá`).
9. Nội dung bảo mật: chỉ ở mức **giáo dục & phòng thủ**. Không cung cấp exploit chạy được, payload nhắm mục tiêu thật, hay hướng dẫn tấn công từng bước.
10. **Bố cục video phải căn giữa theo khung hình**: ở 1080×1920, trục ngang là **x=540**. Căn cùng trục cho cụm hình chính, khung tiêu đề, phụ đề và outro; không dùng tâm vùng safe zone bất đối xứng làm tâm bố cục. Trường hợp lệch có chủ ý phải ghi trong storyboard. Bắt buộc kiểm tâm và xem frame render trước khi hoàn tất (chi tiết `docs/04-platform-specs.md`).
11. Không agent nào tự ý **đăng/publish** lên nền tảng. Publish luôn do con người thực hiện.

Chi tiết và ví dụ đúng/sai: `docs/01-editorial-principles.md`.

## Pipeline sản xuất (tóm tắt)

```
idea → brief → research → script → FACT-CHECK GATE → storyboard → production → QA GATE → localize → publish-ready
```

- Mỗi tập nằm trong `episodes/<YYYY>-<NNN>-<slug>/`, tạo bằng `scripts/new-episode.sh <slug>`.
- Trạng thái tập ghi trong `status.yaml` của tập. **Không chuyển sang bước tiếp theo khi gate chưa `passed`.**
- Chi tiết: `docs/03-production-workflow.md`.

## Bản đồ tài liệu

| Khi cần…                                   | Đọc                                   |
|--------------------------------------------|---------------------------------------|
| Nguyên tắc nội dung, ví dụ đúng/sai        | `docs/01-editorial-principles.md`     |
| Chủ đề, format, ý tưởng mẫu                | `docs/02-content-pillars.md`          |
| Quy trình, gate, trạng thái                | `docs/03-production-workflow.md`      |
| Thông số nền tảng, safe zone, độ dài       | `docs/04-platform-specs.md`           |
| Giọng văn, cấu trúc script, phụ đề         | `docs/05-style-guide.md`              |
| Chọn công cụ (Remotion/Hyperframes/Lemo)   | `docs/06-tooling.md`                  |
| Kiểm chứng, nguồn, ẩn danh hoá             | `docs/07-fact-check-protocol.md`      |
| Research đã có / dùng lại nguồn            | `research-library/README.md` (catalog, topic-map, topics/) |
| Chuỗi 210 tập công nghệ (ALG/SYS/SEC/SWE/IT/AI/EXP) | `backlog/ke_hoach_210_video_cong_nghe.md`, `series/tech-shorts/style.md` |
| Thuật ngữ Việt–Anh                         | `docs/glossary.md`                    |
| Vai trò các agent                          | `.claude/agents/*.md`                 |
| Template từng bước                         | `templates/episode/`                  |
| Series "Chuyện làng Đình Sinh" (tập 1–30)  | `series/dinh-sinh/bible.md`, `series/dinh-sinh/outline.md` — **bắt buộc đọc** trước khi làm bất kỳ tập `ds*` nào |
| Đình Sinh mùa 2 (tập 31–60)               | thêm `series/dinh-sinh/season-2.md`, `series/dinh-sinh/outline-s2.md` — **bắt buộc đọc** cho mọi tập ds31–ds60 |

## Các agent (subagents)

| Agent             | Bước                 | Output chính                         |
|-------------------|----------------------|--------------------------------------|
| `researcher`      | research             | `research/sources.md`, `research/notes.md` |
| `scriptwriter`    | script               | `script.vi.md` (hoặc `script.en.md`)  |
| `fact-checker`    | FACT-CHECK GATE      | `fact-check.md` + cập nhật `status.yaml` |
| `storyboarder`    | storyboard           | `storyboard.md`                      |
| `motion-producer` | production           | `video/` + `exports/`                |
| `localizer`       | localize             | `script.<lang>.md`, `captions/*.srt` |
| `qa-reviewer`     | QA GATE              | `qa.md` + cập nhật `status.yaml`     |
| `publisher-prep`  | publish-ready        | `publish.md` (caption, hashtag, tiêu đề) |

`fact-checker` và `qa-reviewer` **độc lập** với người viết: không sửa nội dung để "cho qua", chỉ báo lỗi và đề xuất.

## Công cụ & skills

- **Remotion** → skill `remotion-best-practices` (router), `remotion-create`, `remotion-captions`, `remotion-render`.
- **Hyperframes** → skill `hyperframes` (đọc trước), `hyperframes-cli`, `hyperframes-registry`, `media-use`.
- **Lemo Opuscar** → skill `lemo-opuscar`.
- Sơ đồ kỹ thuật trong research/storyboard → skill `mermaid`. Biểu đồ số liệu → skill `dataviz`.

Chọn công cụ theo `docs/06-tooling.md`. Mỗi tập chọn **một công cụ chính**.

## Quy ước

- Ngày tháng: ISO `YYYY-MM-DD`. Tên file/thư mục: `kebab-case`, không dấu.
- Code xuất hiện trên màn hình phải **chạy được** (hoặc ghi rõ là pseudo-code) và được kiểm tra ở bước fact-check. Lưu bản chạy được tại `research/code/`.
- Mọi số liệu trên màn hình phải có ID nguồn trong `research/sources.md` (vd. `[S3]`).
- Asset bên thứ ba (nhạc, ảnh, font, logo) phải ghi license trong `assets/LICENSES.md` của tập.
- Không commit file render nặng (`exports/*.mp4`) — xem `.gitignore`.
