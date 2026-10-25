# Anthon — Short-form Tech Education

Video ngắn (9:16, 30–90s) về lập trình, engineering, system design, bảo mật, AI và kinh nghiệm thực tế trong ngành.
Phát hành trên Facebook Reels, YouTube Shorts, TikTok — tiếng Việt và tiếng Anh.

## Cấu trúc

```
.
├── CLAUDE.md / AGENTS.md     # Hướng dẫn gốc cho AI agents
├── docs/                     # Nguyên tắc, quy trình, style guide, specs
├── .claude/agents/           # Định nghĩa subagent theo từng bước pipeline
├── templates/episode/        # Template file cho một tập
├── episodes/                 # Mỗi tập một thư mục: YYYY-NNN-slug/
├── backlog/                  # Ý tưởng, series, lịch đăng
├── brand/                    # Màu, font, logo, intro/outro
├── shared/                   # Component/khối dùng chung (Remotion, Hyperframes, audio)
└── scripts/                  # Tiện ích (tạo tập mới, kiểm tra trạng thái)
```

## Bắt đầu một tập mới

```bash
./scripts/new-episode.sh big-o-trong-60-giay
./scripts/status.sh            # xem trạng thái mọi tập
```

Sau đó làm theo `docs/03-production-workflow.md`.
