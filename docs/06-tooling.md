# 06 — Công cụ

Mỗi tập chọn **một công cụ chính** (ghi vào `status.yaml: tool`). Chỉ kết hợp nhiều công cụ khi có lý do rõ ràng (vd. render một đoạn stylized bằng Lemo Opuscar rồi đưa vào timeline Remotion dưới dạng video clip).

> Phần mô tả dưới đây dựa trên skills có sẵn trong môi trường agent. Nếu workflow nội bộ của dự án khác đi, hãy cập nhật file này — đây là nguồn sự thật cho agents.

## Ma trận lựa chọn

| Nhu cầu | Remotion | Hyperframes | Lemo Opuscar |
|---|---|---|---|
| Code walkthrough, highlight từng dòng | ✅ tốt nhất | ✅ | — |
| Animation thuật toán theo dữ liệu (mảng, cây, graph) | ✅ tốt nhất (React + props) | ✅ | — |
| Template series tái sử dụng, đổi text theo ngôn ngữ | ✅ tốt nhất | ✅ | — |
| Kinetic typography, title card, overlay, chart nhanh | ✅ | ✅ tốt nhất (registry ~450 block) | — |
| Phụ đề theo từng từ | ✅ (`remotion-captions`) | ✅ | — |
| Phim ngắn có phong cách nghệ thuật (storytelling, flagship) | — | — | ✅ tốt nhất |
| Explainer từ tư liệu thật / phong cách "briefing", "teardown" | — | ✅ | ✅ tốt nhất |
| Thiết kế từ Figma | — | ✅ (skill `figma`) | — |

Gợi ý mặc định:
- `ALG`, `SWE`, `SYS`, `AI` (explainer, code) → **Remotion**.
- Myth vs Fact, Interview Q, tập ngắn cần làm nhanh → **Hyperframes**.
- `EXP` incident story, tập flagship, mở đầu series → **Lemo Opuscar**.
- **Ngoại lệ: chuỗi 210 tập công nghệ** (`series/tech-shorts/style.md`) dùng **Remotion cho cả 7 series, kể cả EXP**, để tiết kiệm thời gian và chi phí.

## Remotion

- Skills: `remotion-best-practices` (router — đọc đầu tiên), `remotion-create`, `remotion-markup`, `remotion-captions`, `remotion-studio`, `remotion-render`.
- Component dùng chung đặt ở `shared/remotion/` (CodeBlock, DiagramBox, Caption, BrandIntro…). Tập riêng import từ đó, không copy-paste.
- Composition chuẩn: `width=1080`, `height=1920`, `fps=30`. Text là **props** để đổi ngôn ngữ.

## Hyperframes

- Skills: `hyperframes` (đọc trước — render contract & work loop), `hyperframes-cli`, `hyperframes-registry` (kiểm tra block có sẵn trước khi tự dựng), `media-use` (nhạc, SFX, voiceover, icon).
- Block tuỳ biến dùng chung đặt ở `shared/hyperframes/`.

## Lemo Opuscar

- Skill: `lemo-opuscar` (thư viện ở `~/lemo-opuscar`). Chọn style một lần cho cả series để giữ nhận diện; lưu style đã tuỳ biến và ghi tên vào `brand/README.md`.
- **Style riêng của dự án:** `dong-ho` (Tranh khắc gỗ Đông Hồ), khung 1080×1920, ở `~/lemo-my-styles/dong-ho/` (bản đọc được trong repo: `brand/styles/dong-ho/`). Gọi: "Make a film in my Đông Hồ style about…". Mã engine dùng lại được: `brand/styles/dong-ho/demo/` (`print.js`, `scene.js`).
- Lời đọc tiếng Việt: tạo bằng `scripts/tts/` (xem `series/dinh-sinh/voice.md`) **trước khi** storyboard; thời lượng từng nhịp lấy từ `vo.json`.
- Phù hợp cho cảm xúc và câu chuyện; **phần kỹ thuật vẫn phải chính xác** — sơ đồ/code trong phim stylized vẫn qua fact-check.

## Âm thanh, voiceover

- Voiceover: **TTS** (đã chốt 2026-10-26). Tiếng Việt: VieNeu chạy local qua `scripts/tts/` (Kokoro trong skill `media-use` không có tiếng Việt). Tiếng Anh: Kokoro là ứng viên. Tuân thủ quy định nhãn AI ở `docs/04-platform-specs.md`. Với series Đình Sinh, xem thêm bible §8.
- File voice và nhạc của tập: `episodes/<id>/assets/audio/`. Nhạc dùng chung: `shared/audio/` (kèm license).

## Câu hỏi mở cần chốt (cập nhật khi có quyết định)

- [x] Voiceover: **TTS** (2026-10-26)
- [x] Giọng tiếng Việt: VieNeu-TTS v3 Turbo, giọng Thanh Bình, chạy local (2026-10-26) — `series/dinh-sinh/voice.md`
- [ ] Giọng tiếng Anh?
- [ ] Phiên bản Remotion / Hyperframes cố định cho dự án?
- [ ] Style Lemo Opuscar chủ đạo?
- [ ] Render local hay cloud?
