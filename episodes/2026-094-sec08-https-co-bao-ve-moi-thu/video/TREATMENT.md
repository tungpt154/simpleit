# TREATMENT — SEC-08 "HTTPS có bảo vệ mọi thứ?" (Lemo-Opuscar, style circuit-board, 1080×1920, 30 fps)

Viết TRƯỚC khi mở `DEMO.md` của style (DIRECTOR §4). Nguồn sự thật về hình và chữ: `../storyboard.md` (bảng nhịp, BẢNG CHỮ TRÊN HÌNH). Mốc thời gian: `../assets/audio/vo.vi/vo.json` + `words.json` (align.py) -> `timeline.json`.

## Kiểm trùng style
`grep -ril "circuit-board" episodes/*/video/TREATMENT.md episodes/*/brief.md episodes/*/storyboard.md` -> chỉ thấy `brief.md`, `storyboard.md` của tập này và TREATMENT của ALG-11 (2026-078), nơi circuit-board chỉ được nhắc như phương án BỊ LOẠI. Chưa tập nào dùng thật. OK.

## Ba cấu trúc ứng viên
1. **Một gói tin đi hết đường (ride the pulse):** camera bám một xung sáng từ trình duyệt tới máy chủ, đi qua đoạn bọc TLS rồi vào ứng dụng. Đẹp, nhưng nhịp 3-4 (chứng chỉ, DV) là khái niệm đứng yên, camera bám xung sẽ phải bịa chuyển động; và frame 0 phải đủ chữ nên không thể mở bằng cận cảnh.
2. **Một bo, nhiều trạm, whip dọc trace (CHỌN):** mỗi ý của lời đọc là một trạm trên cùng một bo; camera khoá cứng (locked hold) để đọc, rồi whip dọc một trace nối sang trạm kế trong khoảng lặng 0,3 s giữa hai nhịp VO. Hợp với nội dung "ranh giới phạm vi": cùng một bo, cùng một ngữ pháp, chỉ đổi trạm. Chữ in trên bo, đủ thời gian đọc.
3. **Bo bóc từng lớp (exploded):** mỗi lớp là một khái niệm (HTTP, TLS, chứng chỉ, ứng dụng) chồng dần lên. Khó giữ 2 chiều trực giao đúng STYLE, lớp trên che chữ lớp dưới, và tốn chỗ ở khổ dọc.

**Chọn #2.** Mở đầu: khung 0 đã in sẵn đủ chữ (quy tắc series) với ánh sáng bạc-lam quét qua trace 0–0,6 s. Kết: trang kết luận in trong khung title block của bo, một pad LED vẫn sáng hổ phách yếu khi tắt hết.

## Logline và vòng cung
Một bo mạch cho thấy lớp bảo vệ TLS chỉ bọc đoạn trace ở giữa; hai đầu và ứng dụng nằm ngoài. Thiết lập (B1–B2): hook thấy kết nối TLS mà response vẫn nguyên HTML; HTTPS = HTTP + TLS. Bước ngoặt (B3–B6): chứng chỉ chỉ ràng buộc khoá với tên miền; đường truyền được bọc nhưng hai đầu ở dạng rõ; lỗi ứng dụng nằm ngoài đường bao. Kết (B7–B8): sửa ở ứng dụng bằng html.escape; HTTPS bảo vệ đường truyền, không tự cho biết trang đáng tin.

## Benchmark (học ngữ pháp, không chép)
- **Bản vẽ lắp ráp PCB (assembly drawing) và title block:** học cách một ô khung kẻ đôi chứa nguồn/kết luận; detail callout. Không lấy bố cục bo thật hay logo.
- **Sơ đồ một dòng (single-line diagram):** một ký hiệu = một chức năng; ánh sáng thay mũi tên. Không lấy ký hiệu điện cụ thể.
Không học: font, màu mộc trên bo thật, tên linh kiện.

## Khác DEMO (DIRECTOR §11, kiểm lại sau khi đọc DEMO.md ở cuối mục này)
Vật được vẽ (đường truyền HTTP/TLS, chứng chỉ, bộ lọc; không phải lưới điện/thành phố), cấu trúc (một bo, 8 trạm, không bo lồng), màu ánh sáng (bạc-lam = dữ liệu HTTP, hổ phách = lớp TLS; đỏ một lần), mở đầu (đủ thông tin từ frame 0), kết (LED còn sáng + title block), camera (locked hold + whip, không zoom xuyên lỗ), nhạc (không có điệp khúc, bed + chuông), tiếng nói (VieNeu tiếng Việt, không phải edge-tts).

## Chỗ lệch có chủ ý khỏi STYLE.md (ghi lý do)
| STYLE | Tập này | Lý do |
|---|---|---|
| Chữ plot từng nét, không có sẵn | **Frame 0 đủ chữ đã in** (chỉ B1); từ B2 plot dần | Quy tắc người dùng 2026-11-28 (mở đầu hiện đủ thông tin) |
| Phụ đề hai dòng Trung/Anh, 34/24 px, có DoF band | **Một dòng ngôn ngữ (Việt), ≤ 2 dòng × 30 ký tự, 40 px, cố định y 1330–1440, căn x=540**, font Be Vietnam Pro (OFL) | Series; DIRECTOR §1 (một ngôn ngữ) |
| DoF ở dải trên/dưới | **Tắt DoF ở y 250–1470**; vignette nhẹ chỉ ở mép x<90, x>990 và y<150, y>1500 | Chữ phải đọc được |
| Font silkscreen chỉ HOA + vài thường | **Mở rộng bản sao font.js**: a–z đủ, dấu tiếng Việt, ký tự code, ✓ ✗ ↔ · § – (bước "Check the lettering" chạy, danh sách thiếu RỖNG) | Không đổi chữ so với bảng fact-check |
| Nhãn ở khung hình ngoài cả dải mờ | giữ | — |
| Chuyển cảnh = chuyển động nối chuyển động | **whip dọc trace 0,3 s** (motion blur 180°) | đúng STYLE |
| Frame rate | 30 fps (đúng STYLE, ghi đè 24 fps của ví dụ DIRECTOR) | — |
| Ánh sáng phủ cả pad, lớp 3D/bloom lớn | Bloom cắt theo pixel, thân hổ phách + lõi mỏng | STYLE §9 |
| Nhiều lớp độ sâu + bo lồng | Không dùng `levels.js`; một bo | Không cần zoom qua cấp |
Chữ trên pour xanh có tương phản ~5:1, dưới 7:1 yêu cầu của series: mọi khối chữ nằm trong **tấm laminate tối (keep-out/body của linh kiện)** để đạt ≥ 7:1; đo lại trên frame render.

## Danh sách trạm (một bo; whip trong khoảng lặng giữa các nhịp VO)
| Trạm | Nhịp VO | Nội dung | Camera |
|---|---|---|---|
| S0 | 1 (0–7,12) | thẻ kết nối TLSv1.2 · response · code A · tiêu đề · tag ví dụ | hold, đẩy ≤ 3% |
| S1 | 2 (7,42–16,70) | HTTPS = HTTP + TLS; trace HTTP, cặp trace TLS, 3 mối đe doạ dừng ở clearance | hold sau whip |
| S2 | 3 (17,00–22,76) | chứng chỉ; code B; lỗi Hostname mismatch (đỏ một lần) | hold; B3a→B3b không whip |
| S3 | 4 (23,06–31,22) | chứng chỉ DV: 3 hàng pad (✓ ? ?) | hold |
| S4 | 5 (31,52–37,60) | đường truyền được bảo vệ, hai đầu dạng rõ, code C | hold |
| S5 | 6 (37,90–45,82) | đường bao HTTPS, hai linh kiện lỗi ngoài đường bao, via fence, nhãn "Suy ra" | hold |
| S6 | 7 (46,12–53,56) | bộ lọc html.escape | hold |
| S7 | 8 (53,86–63,06) | title block kết luận, LED | hold; outro: ánh sáng tắt, không whip |

## Nhịp theo giây
Theo bảng Beats của `storyboard.md` (mốc nhịp con chốt bằng `words.json`, xem `tools/prepare.py`, bảng `K`). Hình giữ đến hết nhịp rồi whip trong khoảng lặng [kết thúc VO nhịp n, bắt đầu nhịp n+1]. Outro 63,66–66,46; DUR = 68,0 s (2040 khung).

## Cue map (nhạc, âm thanh) và bảng âm thanh
- Không có nhịp BPM cố định chạy suốt; âm thanh tổng hợp bằng code (sine/saw, FM chuông, relay click hai-click, tick, noise lọc). Drone G1 ≈ 49 Hz rất nhẹ (cắt trầm 55 Hz ở bus), nhạc/foley ≈ 15–18 dB dưới lời.
- Quy tắc nghe: tông đều = dòng một chiều/đang bảo vệ (đoạn TLS B2, B5, B8c); relay click = ánh sáng tới pad; tiếng cào hạt nhẹ = plot silkscreen; lỗi B3b = click "hụt" (hai click lệch); nốt glockenspiel = bắt đầu nhịp và hết kết luận.
| Đoạn | Bed | Foley chính | Nhạc |
|---|---|---|---|
| B1 | drone G1 rất nhẹ | relay click khi pad chớp ≈ 0,9–2,2 s | một nốt glockenspiel lúc 0 |
| B2 | tông hổ phách đều từ 9,3 | tick plot; ba relay click thấp khi vạch dừng | — |
| B3 | drone | click đơn khi chứng chỉ sáng; hai-click "hụt" ở lỗi | — |
| B4 | drone | tick plot (hàng 1 sáng click, hàng 2–3 không có tiếng) | nốt glockenspiel thấp kéo dài |
| B5 | tông hổ phách đều | hai relay click khi ánh sáng ra khỏi đoạn bọc | — |
| B6 | drone | tick; tick khi hàng via khép | nốt thấp |
| B7 | tông lọc nhẹ khi qua bộ lọc | relay click khi pad ra chớp | — |
| B8 | tông hổ phách đều, rơi còn drone ở B8c (bỏ nhịp trước phán quyết, KHÔNG phải digital zero) | tick plot | glockenspiel dịu; một nốt dài |
| Outro | tắt dần, drone tắt cuối | — | — |

## Thiết kế phụ đề và chữ
- Phụ đề: tấm tối mờ căn x=540, ≤ 2 dòng × 30 ký tự, Be Vietnam Pro SemiBold 40 px, y 1330–1440, chữ = `text` trong `vo.json` (giữ chữ Latin, số bằng chữ số), mỗi cụm ≥ 1,5 s, không ngắt giữa cụm cố định (GLUE).
- Chữ trên bo: silkscreen một nét (font.js mở rộng), trắng ngà `#F2EEE1`, in trên tấm laminate tối. Cỡ cap: tiêu đề 60 (B1)/48–56 (đầu nhịp), nội dung 36–40, code 34, nhãn/nguồn ≥ 30. `noDesig`: không in designator, REV, tên linh kiện, điện áp.
- Mọi chuỗi in lấy từ `strings.vi.json` do `tools/mk_strings.py` tạo; chuỗi code lấy từ `LINES` của `research/code/onscreen_sec08.py` (assert).
