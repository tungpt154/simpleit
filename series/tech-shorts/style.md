# Style — chuỗi 210 tập công nghệ (ALG · SYS · SEC · SWE · IT · AI · EXP)

> **Hướng hiện hành (người dùng chốt 2026-11-28):** bản "dark tech blog" bằng Remotion bên dưới bị đánh giá là **quá đơn điệu**. Từ ALG-01, mỗi tập chọn **một trong ba style Lemo-Opuscar** tuỳ nội dung: `living-screencast` (Mascot Screencast), `dark-keynote` (Dark Tech Keynote), `game-show` (Rhythm Game Show). Phim dựng bằng code theo `~/lemo-opuscar` (STYLE.md của style là bất biến; treatment riêng cho từng tập; khác demo ≥ 4/6 mục). Mẫu đầu tiên: `episodes/2026-061-alg01-0-1-cong-0-2/video/` (dark-keynote).

## Quy tắc chung cho cả ba style

### Quy tắc từ yêu cầu của người dùng (chốt 2026-11-28, áp dụng cho mọi tập)

1. **Mở đầu hiện đủ thông tin.** Từ frame đầu, mọi chữ, số và code người xem cần đọc phải nằm **trọn trong khung**. Khối chứa chúng (cửa sổ, thẻ) phải thấy được cả hai mép. Không mở bằng cận cảnh cắt ngang thông tin. Cận cảnh hay cú lặn chỉ dùng **sau khi** thông tin đã hiện trọn ít nhất một lần, hoặc làm chuyển cảnh. (ALG-01: bỏ cận cảnh ×9 ở chữ "…0004", thay bằng ×1,4 thấy trọn cửa sổ.)
2. **Không** hiện mã tập (chip "ALG · 01") trong video. Mã chỉ dùng trong tên thư mục và metadata.
3. **Phụ đề và chữ trên hình viết số bằng chữ số** (`0.3`, `64 bit`, `1/3`), không viết "không phẩy ba". Cột VO của script viết số. `pronunciation.tsv` của tập chuyển số thành chữ để TTS đọc (`render.py` đã hỗ trợ). Kiểm tra `tts_text` trong `vo.json` để chắc cách đọc đúng.
4. **Style:** mỗi tập chọn một style Lemo trong ba style ở bảng dưới, theo nội dung. Không quay lại mẫu Remotion đơn điệu.
5. **Code ví dụ là Python 3.**
6. **Outro** dùng lại câu cố định `series/dinh-sinh/outro.vi.txt`.

### Độ dài lời đọc (đo thật ở pilot, 2026-11-28)

- **Đếm âm tiết ước lượng sai khá nhiều.** Số từ viết không phản ánh thời lượng, vì số và từ viết tắt đọc thành nhiều chữ: ALG-01 (304 từ viết) ra 78 giây lời đọc; EXP-01 (334 từ viết, nhiều số) ra 94,7 giây; IT-01 ra 94 giây (DNS, TCP, TLS đọc theo chữ cái).
- **Quy tắc:** script phải được **tổng hợp giọng thử ngay sau fact-check** (`scripts/tts/render.py --voice "Hải Đăng" --outro --verify 3`) và đo `vo.json` trước khi viết treatment. Mục tiêu: lời đọc kết thúc ≤ 82 giây, tổng cả outro ≤ 88 giây (để dành chỗ cho khoảng lặng của phim; tối đa tuyệt đối 100 giây). Tập ít số và ít từ viết tắt đọc nhanh hơn (AI-01: 73,9 giây).
- **Mỗi con số trong VO tốn khoảng 2–3 giây.** Con số có thể ở lại trên hình mà lời đọc không nói. Scriptwriter nên viết VO khoảng **250–270 từ viết** cho tập nhiều số hoặc nhiều từ viết tắt, khoảng 300 từ cho tập ít.
- Cắt sau khi gate đã qua chỉ được **xoá hoặc rút ngắn**, không thêm khẳng định; ghi lại từng cụm bị cắt vào `fact-check.md` để kiểm không mất hedge hay cờ giả định.

### Phát âm tiếng Anh của thuật ngữ (người dùng yêu cầu 2026-12-07, áp dụng cho mọi tập từ SEC-02)

Từ tiếng Anh chuyên ngành phải **đọc đúng tiếng Anh**, không phiên âm kiểu Việt ("cúc ki", "tâu cần", "ét kiu eo").

- Cột VO của script và phụ đề giữ **nguyên chữ Latin** (cookie, token, session, hash, password, XSS, CSRF…). Cột `tts` trong `pronunciation.tsv` mặc định cũng giữ nguyên chữ; VieNeu đọc chữ Latin theo âm tiếng Anh cho phần lớn từ (kiểm 2026-12-07 bằng Whisper-en: cookie, token, session, hash, password, authentication, authorization, encryption, XSS, CSRF, SQL, AES, MD5 đều nghe ra đúng).
- **Không tự tin vào chữ gốc → thử biến thể.** Một số từ phải ghi lại: tách chữ cái (`C S R F`, `H T T P`), tách từ ghép (`bee crypt`, `same site`, `fur net`), hoặc cách khác. Dùng `scripts/tts/tts.sh scripts/tts/en_check.py "CSRF=CSRF|C S R F" ...` (đọc từng biến thể, nhận dạng bằng Whisper **tiếng Anh**), chọn biến thể PASS. Không dùng phiên âm tiếng Việt cho từ tiếng Anh, trừ khi mọi biến thể tiếng Anh đều FAIL; khi đó ghi rõ vào `pronunciation.tsv` (status `ear?`, note nêu lý do) và đưa lên đầu danh sách nghe của `publish.md`.
- Mẫu đã đo (2026-12-07, Hải Đăng): `XSS`, `CSRF`, `SQL`, `AES`, `MD5`, `Base64`, `cookie`, `token`, `session`, `hash` đạt khi để nguyên; `JWT`, `OWASP`, `HTTP` (viết liền), `API` (tách chữ), `SHA-256`, `PBKDF2`, `Argon2id`, `salt` **không ổn định** → cần thử biến thể từng tập.
- Mọi thuật ngữ tiếng Anh xuất hiện trong lời đọc phải có dòng trong `pronunciation.tsv` của tập và nằm trong danh sách nghe của `publish.md`. ASR chỉ là kiểm sơ bộ; người nghe là phán quyết cuối.

### Quy tắc kỹ thuật

- **Phụ đề viết số bằng chữ số** (`0.3`, `64 bit`, `1/3`). Cột VO của script viết số, `pronunciation.tsv` của tập chuyển sang chữ đọc cho TTS. `render.py` đã hỗ trợ từ điển riêng của tập.
- Giọng: Hải Đăng (VieNeu), outro cố định `series/dinh-sinh/outro.vi.txt`, nhãn "Giọng đọc tạo bằng TTS (AI)" ở cảnh cuối.
- 1080×1920, căn trục x=540, cụm chính trong x=180–900; toast phụ đề trên y=1440; fps theo STYLE.md (dark-keynote 24).
- Code trên màn hình: Python 3 (xem mục "Code ví dụ" dưới), chuỗi số do máy tính ra (`research/code/`), không gõ tay. Font mono: tắt ligature (trên canvas thì đặt `letterSpacing` ≠ 0).
- Chữ mới trên hình (nhãn, chú thích của phim) phải qua **delta fact-check** như script.

## Chọn style theo nội dung (gợi ý, quyết theo từng tập)

| Style | Hợp với | Ví dụ |
|---|---|---|
| `dark-keynote` | một con số / một ý lớn, trước–sau, "điều gì xảy ra bên trong" | ALG-01, ALG-28, SYS-05, AI-03 |
| `living-screencast` | thao tác trên công cụ thật (REPL, terminal, IDE, trình duyệt): code-in-60s, debug, demo | SWE-*, SEC-01/02, IT-30 |
| `game-show` | so sánh nhiều lựa chọn, quiz, "X khác Y", danh sách bước, timeline | IT-04, SYS-04, AI-15/16, EXP-30 |

Lưu ý `living-screencast`: STYLE.md yêu cầu giao diện **đúng sản phẩm thật**. Mọi nút, tên chế độ và phím tắt phải khớp tài liệu (thêm vào fact-check). `game-show` gốc là 1920×1080 và hay dùng tiếng hô thay cho câu nói, nên phải chỉnh cho dọc và cho lời đọc dài.

---

# (Cũ, 2026-11-27) Dark tech blog bằng Remotion


> Chốt 2026-11-27. Người dùng yêu cầu: không đặt quy định khắt khe về style; ưu tiên **nhanh, rẻ, giống blog công nghệ**.
> Khác hẳn Đình Sinh: không minh hoạ, không nhân vật, không Lemo Opuscar. Luật bất biến trong `CLAUDE.md` vẫn áp dụng đủ, đặc biệt là căn giữa x=540, nhãn AI/TTS và việc code trên màn hình phải chạy được.

## Hướng thẩm mỹ: "dark tech blog"

Nền tối như trình soạn code, thẻ phẳng bo góc, chữ to, code thật, sơ đồ khối và mũi tên. Hình dung như bài blog kỹ thuật được kể lại bằng giọng đọc và dựng thành chuyển động.

- **Màu:** lấy từ `brand/tokens.json` (bg `#0E1116`, surface `#161B22`, text `#F0F3F6`, muted `#9AA4AF`; success/warning/danger dùng cho đúng/cảnh báo/sai). Mỗi series có **một màu nhấn**, chỉ dùng cho chip series, chỗ highlight và mũi tên chính:

  | ALG | SYS | SEC | SWE | IT | AI | EXP |
  |---|---|---|---|---|---|---|
  | `#4FC3F7` | `#A371F7` | `#F85149` | `#3FB950` | `#39C5BB` | `#FF7EB6` | `#F0883E` |

  SEC dùng đỏ làm màu nhấn, nên trạng thái "sai" trong SEC thể hiện bằng dấu ✗ và gạch ngang, không dựa vào màu.
- **Font (đề xuất, kiểm tra license khi tải):** Be Vietnam Pro (SIL OFL, thiết kế cho tiếng Việt) cho tiêu đề, thân bài và phụ đề. JetBrains Mono (SIL OFL) cho code. Cả hai font nạp qua `@remotion/google-fonts` với subset `vietnamese` (Google Fonts có subset này cho cả hai, đã kiểm tra 2026-11-28). **Tắt ligature** của JetBrains Mono, vì `==`/`!=` bị ghép thành một glyph dễ đọc nhầm. Code trên màn hình vẫn chỉ dùng ASCII. Ghi license vào `assets/LICENSES.md`.
- **Chuyển động:** chỉ dùng fade, trượt ngắn, gõ chữ, highlight dòng code, mũi tên chạy. Không dùng 3D, particle hay minh hoạ vẽ tay. Mỗi nhịp tối đa **một chuyển động chính**.
- **Âm thanh:** giọng đọc Hải Đăng (VieNeu, xem `series/tech-shorts/voice.md` khi tạo ở bước pilot). Mặc định không có nhạc nền. Nếu dùng thì một bản nhạc chung cho cả chuỗi, đặt ở `shared/audio/` kèm license.

## Bố cục khung hình (1080×1920, trục x=540)

```
┌──────────────────────────┐  y=0
│        (vùng UI app)      │
│   ┌──────────────────┐   │  ~y=250  chip series "ALG · 01" + tiêu đề ≤ 2 dòng
│   │  TIÊU ĐỀ CÂU HỎI │   │
│   └──────────────────┘   │
│ ┌──────────────────────┐ │  ~y=520–1300  THẺ CHÍNH (rộng ~920)
│ │ code / sơ đồ /       │ │  code ≤ 12 dòng · sơ đồ ≤ 5 khối
│ │ mô phỏng / timeline  │ │
│ └──────────────────────┘ │
│   phụ đề 1–2 dòng        │  ~y=1350–1470, chạy theo vo.json
│        (vùng UI app)      │  y≥1470: không đặt chữ quan trọng
└──────────────────────────┘  y=1920
```

Các phần tử căn tâm tại x=540. Toạ độ y chỉ để tham khảo; giá trị chuẩn nằm ở safe zone của `brand/tokens.json` và `docs/04-platform-specs.md`.

## Bộ layout dùng lại (component ở `shared/remotion/`)

| Layout | Dùng cho | Series hay dùng |
|---|---|---|
| `CodeCard` (+ before/after, highlight dòng) | code-in-60s, lỗi và cách sửa | SWE, SEC, ALG |
| `DiagramCard` (khối + mũi tên + nhãn) | luồng, kiến trúc, trade-off | SYS, IT, AI |
| `ArrayViz` / `GraphViz` | mảng, cây, đồ thị chạy từng bước | ALG |
| `CompareCard` (2 cột A vs B) | "X khác Y thế nào?" | mọi series |
| `TimelineCard` (log/dashboard giả lập, có dấu thời gian) | sự cố: triệu chứng → nguyên nhân → bài học | EXP |
| `TakeawayCard` | câu chốt + nguồn chính | mọi tập |
| `SeriesChip`, `Caption`, `SourceTag`, `Outro` | khung chung | mọi tập |

**EXP cũng dùng Remotion** (`TimelineCard`) thay cho Lemo Opuscar như gợi ý trong `docs/06`, để tiết kiệm thời gian dựng. Mỗi tập EXP có nhãn trên màn hình "Tình huống giả định".

## Số đo đã kiểm trên frame render (2026-11-28)

- Khung nội dung đối xứng **x=180–900 (rộng 720px)**, vì phải tránh 180px UI bên phải nên bên trái cũng chừa 180px.
- Phụ đề 40px, **≤ 30 ký tự/dòng**, tối đa 2 dòng. Ở 38 ký tự trình duyệt tự ngắt thêm dòng. Nhịp outro không có phụ đề vì câu outro đã nằm trên thẻ.
- Code REPL 34px: khoảng **27 ký tự/dòng** sau `>>> `. Dòng dài hơn sẽ xuống dòng.
- Hải Đăng đọc khoảng **270 âm tiết/phút** (đo trên đoạn thử 3 nhịp).
- Code nằm ở `shared/remotion/` (một project cho cả chuỗi). Mỗi tập là một `<Composition>` trong `src/Root.tsx`, đọc `video/beats.json` và `vo.json` của tập.

## Cách làm một tập (rút gọn so với Đình Sinh)

1. Storyboard: bảng nhịp gồm *thời gian theo vo.json · layout · nội dung thẻ · chữ trên màn hình*. Không cần mô tả hình vẽ.
2. Production: mỗi tập chỉ có `video/beats.ts` (dữ liệu từng nhịp) và component riêng **khi thật sự cần**. Component nào dùng ở 2 tập trở lên thì chuyển vào `shared/remotion/`.
3. Render 30 fps. Trước khi QA, xem ít nhất 1 khung hình của mỗi nhịp và kiểm tra tâm x=540.

## Giới hạn để giữ nhanh và rẻ

- Không làm ảnh minh hoạ, icon tự vẽ hay logo sản phẩm. Cần icon thì dùng bộ icon mở có license, chọn một bộ cho cả chuỗi và ghi vào `shared/`.
- Mỗi tập tối đa **7–9 nhịp**, khoảng 1 layout cho mỗi nhịp.
- Muốn làm khác style (vd. một tập flagship dùng Lemo) thì ghi lý do trong storyboard. Không cần xin phê duyệt riêng.

## Code ví dụ: Python (chốt 2026-11-27)

- Mọi code ví dụ trên màn hình viết bằng **Python 3**. Bản chạy được lưu ở `research/code/`, ghi rõ phiên bản Python. Ưu tiên thư viện chuẩn.
- Khi chủ đề gắn với một ngôn ngữ hay công cụ khác (SQL trong SEC-01/26, HTML trong SEC-02, lệnh `chmod` trong IT-30, header HTTP), đoạn đó được giữ nguyên dạng gốc **bên trong** code Python (chuỗi truy vấn, template, `subprocess`), hoặc hiện riêng nếu bản thân lệnh đó là nội dung bài. Không chuyển sang ngôn ngữ khác chỉ để minh hoạ.
- Thuật ngữ trong lời đọc và trên màn hình dùng theo Python (`None`, `except`, `dict`), không dùng `null`/`catch` của ngôn ngữ khác.

## Outro (chốt 2026-11-27)

Dùng lại câu outro cố định `series/dinh-sinh/outro.vi.txt` ("Follow kênh và ấn thích để không bỏ lỡ video mới!"). `render.py` tự thêm câu này làm nhịp cuối (`kind: "outro"`). Storyboard tính nhịp này vào thời lượng.

## Còn mở (chốt ở pilot)

- Màu nhấn và font: xem trên frame render của pilot rồi mới chốt hẳn.
