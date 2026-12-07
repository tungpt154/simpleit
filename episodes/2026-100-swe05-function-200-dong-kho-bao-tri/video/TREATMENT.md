# SWE-05 · Hàm 200 dòng như một toà nhà máy cắt dọc — TREATMENT (v2, assembly-line-diagram)

> Dựng lại hình từ bản `dark-keynote` (lưu ở `../video-dark-keynote-v1/`). Lời đọc Hải Đăng, script, nội dung kỹ thuật, outro: giữ nguyên. Chỉ đổi hình, nhạc nền và foley.
> Viết TRƯỚC khi mở `DEMO.md` / mã demo của style (mục "Đối chiếu demo" ở cuối thêm sau).

## Vì sao style này

Ba tập SWE-02/05/06 đang cùng một dáng (thẻ tối, cửa sổ code, vệt tím). Điều tập này kể thật ra là **một hình dạng**: *một khối làm nhiều việc thì mọi thao tác (đọc, sửa, kiểm tra) đều phải đi qua cả khối*. Nhà máy cắt dọc là hình ảnh nói đúng điều đó: một sảnh lớn có ba trạm trộn trong một không gian, rồi dựng vách thành ba phòng có cửa riêng. Màu = trách nhiệm (chú giải của style): tên = vàng đất, số món = xanh mòng két, báo cáo = đỏ son. Màu đi cùng mã bên cạnh, nên khung code và sơ đồ đọc cùng một bảng màu.

## Ba cấu trúc ứng viên

1. **Đi từng tầng, trạm theo trạm** (walk-through): hàm 200 dòng là toà nhà, mỗi trạm sáng lần lượt theo lời đọc. Dễ làm nhưng đúng là "sơ đồ quy trình" mà STYLE cảnh báo (một lưu đồ có hình), và nhịp 4–6 (tách, kiểm riêng, đối chiếu) không có chỗ đứng.
2. **Hai nhà máy đua nhau** (before/after song song): một kiện "đổi câu chữ" và một kiện "kiểm tra tổng" chạy đồng thời qua nhà cũ và nhà mới. Hấp dẫn nhưng màn hình dọc chỉ đủ chỗ cho một toà nhà đọc được; cả hai nhà cùng lúc chỉ làm được ở nhịp đối chiếu.
3. **Một kiện hàng chạy xuyên một sảnh, rồi dựng vách** (CHỌN): phiếu "Đổi cách trình bày" là hàng hoá. Ở nhà cũ nó (và người đọc) phải đi qua cả ba trạm trộn trong một sảnh để tới trạm trình bày. Hàm tách = vách và sàn rơi xuống ngăn thành ba phòng, mỗi phòng một cửa và một bảng tên; "hàm xuất" ở mái chỉ gọi ba phòng theo thứ tự cũ. Kiện "kiểm tra tổng" chỉ vào phòng 2, hai phòng kia tối. Hai nhà (trước/sau) cùng chạy một lô dữ liệu và ra cùng một phiếu kết quả. Chọn vì: một cảnh quan hệ duy nhất cho cả lời đọc, camera đi theo hàng hoá (đúng ngữ pháp của style), "đối chiếu" thành pha thu nhỏ hai nhà cạnh nhau, và mỗi nhịp lời đọc có một hành động máy móc riêng.

Mở đầu: nhà máy bình thường nhưng đang làm một việc lạ (một sảnh nhồi ba trạm), biển hiệu trên giàn (gantry) chính là câu hỏi, kiện hàng đã nằm trên xe đẩy ở phòng 1. Khung 0 đã hiện đủ chữ và mọi vật ở trạng thái nghỉ. Kết: kéo máy lùi toàn cảnh, ba phòng sáng lần lượt, rồi biển tên đứng trên mặt đất làm thẻ CTA (đúng "nameplate standing on the ground line" của style).

## Logline và vòng cung

Một yêu cầu đổi cách trình bày phải đi qua cả ba trạm trộn trong một sảnh; vách dựng lên, mỗi việc có phòng riêng, kiện nào cũng chỉ vào đúng phòng của nó, và hai nhà ra cùng một kết quả.
Thiết lập (0–12 s): sảnh trộn → Bước ngoặt (21 s): vách rơi → Kết (27–48 s): sửa một phòng, kiểm một phòng, đối chiếu, toàn nhà sáng.

## Benchmark

- Fritz Kahn, *Der Mensch als Industriepalast* (1926): học bố cục "một toà nhà cắt dọc, mỗi phòng một việc, đường ống mang hàng" và cách đánh số trạm; không lấy: bản vẽ gốc, chữ thời đó, hình người.
- David Macaulay, *The Way Things Work* (1988): học cách mỗi máy chỉ làm một việc và thấy được cơ chế; không lấy: voi ma mút, nhân vật, nét vẽ.

## Danh sách cảnh (khung dọc 1080×1920, x=540; khung nhìn sơ đồ V ở trên, khung code C ở dưới; phụ đề y ≥ 1310)

Layout màn hình (đổi theo nhịp, mọi thứ đối xứng quanh x=540, cụm chính x 180–900):
`V` (khung nhìn sơ đồ, viền mực, cắt xén) từ y=250; `C` (khung code/kết quả) đáy ≤ 1290; phiếu phụ đề y 1320–1430.
Nhịp 1 và 7 không có code: V cao tới 1290.

| # | Giây | Cỡ cảnh / máy | Nội dung | Vì sao |
|---|---:|---|---|---|
| 1 | 0,00–7,10 | toàn cảnh, máy tĩnh rồi đẩy nhẹ (push) vào cổng | Toà nhà một sảnh, biển cổng "Hàm 200 dòng, sửa ở đâu?", kiện "Đổi cách trình bày" trên băng tải, dấu "Ví dụ giả định" đóng trên kiện. Dưới: cuộn code 200 dòng (thanh xám, không phải code) | Frame 0 đủ thông tin; cuộn dài = "200 dòng" |
| 2 | 7,10–12,68 | đẩy máy vào sảnh (push); V co lại, C trượt lên | Sảnh một không gian, ba trạm đánh số 1–2–3 cùng tên cũ; mỗi trạm chạy khi lời đọc nhắc; C: nguyên hàm `before` (8 dòng), tô màu 3 vùng; tag "Bản rút gọn" | Hiện đúng cái VO nói; cuộn xám biến thành code thật |
| 3 | 12,68–20,98 | truck theo người đọc qua trạm 1,2 tới trạm 3; rồi kéo lùi (pull back) | Người đọc (công nhân) đi qua cả hai trạm để tới trạm trình bày; dòng `return` sáng; tag "Theo mình"; cờ "Sửa câu chữ ở đâu?"; kéo lùi: ba ống màu chằng chéo | Cú chạy ngang = "phải tìm giữa các bước kia" |
| 4 | 20,98–26,56 | giữ khung toàn sảnh, vách rơi (slabs); tilt xuống | Vách + sàn rơi xích bật một lần, ba phòng, ba bảng tên `clean_names` `count_items` `format_report`; hàm xuất ở mái gọi 1→2→3; C đổi sang nguyên hàm `after` | Bước ngoặt ở nhịp 21,26 |
| 5 | 26,56–33,02 | theo màu đỏ (follow colour) tới phòng 3; trượt sang phòng 2 | Sửa hiển thị = chỉ phòng 3; kiện kiểm "tổng" vào phòng 2, phòng 1 & 3 tối; C: `count_items(orders)` rồi `→ 5` đứng yên ≥ 1,4 s | VO "khỏi tạo dòng báo cáo" = phòng 3 đóng cửa |
| 6 | 33,02–40,20 | kéo lùi cho hai nhà cạnh nhau (pull back to the whole) | Hai nhà thu nhỏ TRƯỚC/SAU, cùng lô dữ liệu; hai phiếu ra cùng `An, Bình \| Tổng: 5`; dấu "Khớp trong các ca đã thử" | Đối chiếu một khung |
| 7 | 40,20–48,24 | kéo lùi lớn (great pull-back) | Toàn nhà, ba phòng sáng theo thứ tự; biển "Tách theo công việc" rơi trên xích; kiện kiểm chạy lại, biển "Chạy lại ca kiểm tra" đu vào | Kết, thay cho thẻ tóm tắt |
| 8 | 48,24–52,04 | tĩnh | Biển tên đứng trên mặt đất: câu CTA cố định + "Giọng đọc tạo bằng TTS (AI)"; phụ đề chỉ vào SRT | Thẻ cuối là một vật |

## Kiểu chữ và phụ đề

- Big Shoulders Display 800 (OFL) cho biển, bảng tên, thẻ; Archivo 600–800 (OFL) cho nhãn nhỏ và phụ đề; JetBrains Mono (OFL, tắt ligature) ≥ 36 px cho code. Một ngôn ngữ (tiếng Việt) thay cho cặp Anh/Trung của demo, theo DIRECTOR §1.
- Phụ đề = phiếu việc: nền kem, viền mực, cuống trái ghi số trạm hiện tại (hoặc đồng hồ khi không có), tiếng Việt 1–2 dòng ≤ 30 ký tự, tâm x=540 (cả phiếu), đặt y ≥ 1320.
- Biển/bảng tên: ≥ 30 px. Mỗi khung tối đa khoảng bảy mảnh chữ.

## Bảng màu và chú giải

Giấy #F2ECE0, mực #1D2030, nền tối trong khối #24345A, tường #FBF7EE, thân #EE9F87 (palette A của style). Màu chú giải: tên = vàng đất #F3B23A, số món = xanh mòng két #2E8D87, báo cáo = đỏ son #E04A2F. Vàng đất cũng là màu vòng số trạm (theo style) nên vòng số dùng viền mực + nền kem, chỉ tô vàng khi trạm sáng: kiểm lại không trùng nghĩa với màu "tên". (Nếu nhầm thì đổi vòng số sang mực/kem.) Không dùng màu "lỗi": không có ✗, kết quả khớp là chữ "Khớp" kèm dấu ✓.

## Cue map (nhạc 120 BPM, 1 móc kép = 0,125 s = 3 khung; hành động neo vào mốc từ trong `words.json`, làm tròn về lưới)

| Nhịp | Mốc từ | Hành động |
|---|---|---|
| 1 | "Sếp nhờ" 0,0; "hàm 200 dòng" 3,2; "sửa ở đâu" 4,94; "giả định" 5,82 | Khung 0 đủ chữ ở trạng thái nghỉ; sau đó: kiện chạy, biển cổng lắc một nhịp, dấu "Ví dụ giả định" đập xuống |
| 2 | "bản rút gọn" 7,54; "làm sạch tên" 9,0; "tính tổng số món" 10,2; "ghép thành dòng báo cáo" 11,28 | Trạm 1,2,3 khởi động theo từng cụm; tô vùng code cùng màu |
| 3 | "tìm đoạn trình bày" 14,0; "Theo mình" 16,24; "số dòng" 17,06; "việc đang bị trộn" 19,5 | Người đọc đi 1→2→3; tag "Theo mình"; đèn "số dòng"; ba ống màu sáng lần lượt |
| 4 | "tách" 21,26; "hàm có tên rõ" 22,76; "Hàm xuất" 24,18; "gọi các bước" 24,94 | Vách rơi; bảng tên đu vào; mái gọi 1→2→3 |
| 5 | "sửa cách hiển thị" 27,1; "trình bày" 28,5; "kiểm tra cách tính tổng" 29,3; "gọi riêng" 30,58; "khỏi tạo dòng báo cáo" 31,8 | Theo màu đỏ vào phòng 3; sang phòng 2; kiện kiểm; kết quả 5 hiện ~31,4 và giữ tới 33,0 |
| 6 | "chạy bản trước và sau" 33,3; "cùng dữ liệu" 34,5; "những ca đã thử" 35,5; "đầu ra khớp" 36,7; "bước kiểm" 37,9 | Hai nhà; hai phiếu rơi ra; dấu Khớp |
| 7 | "Theo mình" 40,36; "lý do thay đổi riêng" 42,5; "Tách phần đó" 43,9; "chạy lại" 46,2 | Toàn nhà; biển 1 rơi; biển 2 đu; ba phòng sáng |
| 8 | "Follow" 47,7 | Biển tên CTA |

## Bảng âm thanh

| Phần | Nền | Foley chính | Nhạc |
|---|---|---|---|
| 1 | tiếng xưởng xa, băng tải | băng tải đều, dấu đập, xích biển | nhịp hành khúc 120 BPM, chỉ trống nhỏ và fagot |
| 2 | sảnh vang | ba máy khởi động lần lượt (rửa, đếm, ép) | thêm clarinet, mỗi trạm một giọng |
| 3 | bước chân | bước chân người đọc, đèn cảnh báo | hành khúc nhạt dần (trộn); 1 khoảng lặng gần (≈ 0,4 s) trước "trộn với nhau" |
| 4 | im lặng thật ≈ 0,25 s trước vách rơi | vách đập, xích bật, bảng tên đu, chuông gọi 1-2-3 | hành khúc quay lại đủ, glockenspiel khi bảng tên sáng |
| 5 | nhỏ | cửa cuốn đóng phòng 1,3; kiện vào; đèn kết quả | bè đơn |
| 6 | | hai phiếu in ra cùng lúc, con dấu | hai bè đồng âm |
| 7 | | biển rơi, chuông sáng từng phòng | toàn đội, kết bằng một nốt dài |
| 8 | | đặt biển tên | nốt tắt |

Nhạc theo mẫu CC0/mở của thư viện (`core/audio/sampler.py`), foley tổng hợp trong tập; nhạc ≈ 14 dB dưới lời, duck −10/−6 dB; khoảng lặng thật (digital zero) ở trước vách rơi.

## Giới hạn của ẩn dụ (ghi để không nói quá)

- "Phải đi qua cả sảnh" nói về **người đọc/người sửa** (VO: "phải tìm đoạn trình bày giữa các bước kia"), không nói về tốc độ chạy.
- Ống màu mô tả dữ liệu thật của ví dụ: tên và tổng đều đi vào bước trình bày (`joined` và `suffix`).
- Chỉ kết luận trong các ca đã thử: "Khớp trong các ca đã thử".
- Con số 200 chỉ là tình huống giả định; cuộn 200 dòng chỉ là thanh xám trang trí, không phải code.

## Đối chiếu demo (thêm sau khi đã mở DEMO.md)

Khác demo ở 5/6 mục: (1) đề tài: hàm 200 dòng = toà nhà cắt dọc ba trạm, không phải vật thể máy móc của demo; (2) cấu trúc: kiện chạy xuyên sảnh rồi dựng vách, không theo trục thời gian của demo; (3) một ngôn ngữ (tiếng Việt), không cặp Anh/Trung; (4) có khung code riêng dưới V (style không tự mang được code đọc được); (5) màu chú giải gắn vào nghĩa code (tên/số món/báo cáo); (6) nhạc: hành khúc 120 BPM + foley tổng hợp riêng. Giống demo: bảng palette A, phụ đề phiếu việc, biển xích, biển tên trên mặt đất.
