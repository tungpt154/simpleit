# 03 — Quy trình sản xuất

## Tổng quan

```mermaid
flowchart LR
  A[idea] --> B[brief]
  B --> C[research]
  C --> D[script]
  D --> E{FACT-CHECK GATE}
  E -- fail --> D
  E -- pass --> F[storyboard]
  F --> G[production]
  G --> H{QA GATE}
  H -- fail --> G
  H -- pass --> I[localize]
  I --> J[publish-ready]
  J --> K[(Con người publish)]
```

## Các bước

| # | Bước | Agent | Input | Output | Điều kiện hoàn thành |
|---|---|---|---|---|---|
| 0 | idea | con người / bất kỳ | — | dòng trong `backlog/ideas.md` | Có pillar + 1 câu ý chính |
| 1 | brief | con người + agent | idea | `brief.md` | Có mục tiêu, khán giả, takeaway, ngôn ngữ, format |
| 2 | research | `researcher` | `brief.md` | `research/sources.md`, `research/notes.md`, `research/code/` | Mọi khẳng định dự kiến có ≥1 nguồn chính thống |
| 3 | script | `scriptwriter` | brief + research | `script.<lang>.md` | Đạt checklist cuối `01-editorial-principles.md` |
| 4 | **fact-check** | `fact-checker` | script + sources | `fact-check.md` | `status.yaml: fact_check: passed` |
| 5 | storyboard | `storyboarder` | script đã pass | `storyboard.md` | Mỗi beat có visual, text overlay, thời lượng; chọn công cụ; có mục **Metadata đăng bài (nháp)**: tiêu đề, mô tả, hashtag |
| 6 | production | `motion-producer` | storyboard | `video/`, `exports/<slug>.<lang>.mp4` | Render thành công đúng spec |
| 7 | **QA** | `qa-reviewer` | export + script | `qa.md` | `status.yaml: qa: passed` |
| 8 | localize *(TẠM DỪNG — bỏ qua cho mọi tập tới khi con người cho phép lại)* | `localizer` | script + video | `script.<lang2>.md`, `captions/*.srt` | Bản dịch qua lại fact-check nhẹ (thuật ngữ, số liệu) |
| 9 | publish-ready | `publisher-prep` | tất cả | `publish.md` | Caption, tiêu đề, hashtag cho từng nền tảng |
| 10 | publish | **con người** | `publish.md` + exports | link bài đăng ghi vào `status.yaml` | — |

## Gate rules

- Gate chỉ có 3 giá trị: `pending` / `failed` / `passed`.
- **Mọi chỉnh sửa nội dung sau khi fact-check đã pass** (đổi câu, đổi số, đổi code) → reset `fact_check: pending` và chạy lại fact-check cho phần thay đổi.
- Fact-checker và QA reviewer không phải là người viết/dựng phần đó.
- Gate `failed` phải kèm danh sách lỗi có mức độ: `blocker` / `major` / `minor`. Chỉ `minor` được phép pass kèm ghi chú.

## status.yaml

```yaml
id: 2026-001-big-o-trong-60-giay
title: "Big-O trong 60 giây"
pillar: ALG
format: explainer
languages: [vi, en]
stage: script          # idea|brief|research|script|fact-check|storyboard|production|qa|localize|publish-ready|published
gates:
  fact_check: pending  # pending|failed|passed
  qa: pending
tool: remotion         # remotion|hyperframes|lemo-opuscar
owner: ""
updated: 2026-10-26
published:
  tiktok: ""
  youtube_shorts: ""
  facebook_reels: ""
```

## Song ngữ

> **Tạm dừng (2026-10-26):** chưa làm bản tiếng Anh cho bất kỳ tập nào cho tới khi con người cho phép lại. Chỉ sản xuất `vi`; bước localize được bỏ qua, và `publish.md` chỉ cần phần `vi`.

Mặc định: viết và fact-check bản **tiếng Việt** trước, sau đó `localizer` chuyển thể sang tiếng Anh (chuyển thể — không dịch máy móc; hook và ví dụ có thể đổi cho phù hợp văn hoá, **nội dung kỹ thuật thì không đổi**). Một tập có thể làm ngược lại nếu brief ghi `primary_language: en`.

Visual nên thiết kế để **tái sử dụng** giữa hai ngôn ngữ: text overlay tách thành biến/props, không bake chữ vào hình.

## Định nghĩa "Done" của một tập

- [ ] Hai gate đều `passed`
- [ ] Export đúng spec cho từng ngôn ngữ (`docs/04-platform-specs.md`)
- [ ] Phụ đề `.srt` cho từng ngôn ngữ
- [ ] `assets/LICENSES.md` đầy đủ
- [ ] `publish.md` hoàn chỉnh
