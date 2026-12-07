# TREATMENT — ALG-08 "Recursion có thể làm chương trình crash?" (Lemo-Opuscar, style `hologram-hud`, 1080×1920, 24 fps)

Viết **trước** khi mở `styles/hologram-hud/DEMO.md` (DIRECTOR §4). Lời đọc cố định: `assets/audio/vo.vi/vo.json` 76,34 s (outro 73,54–76,34) + giữ khung cuối 1,1 s = phim ≈ 77,4 s. Chữ trên hình theo bảng đầu `storyboard.md`; treatment chỉ quyết **cách dựng**.

## 0. Vì sao `hologram-hud` hợp (và chỗ lệch)

Chủ thể của tập là một **vật có bộ phận xếp chồng**: call stack. Style này sinh ra để "quét" một vật thành khung dây, khoá hộp mục tiêu vào từng bộ phận, rồi tính số trên hình. Một chồng khung gọi hàm là chính xác một cái tháp các tấm đặt trên bệ chiếu: mỗi lời gọi = một tấm, "chiếm thêm một chỗ" = một tấm mọc thêm, "vạch giới hạn" = một mặt phẳng quét cắt ngang tháp, "chờ kết quả" = tấm mờ đi dưới tấm đang chạy. Các chuyển động bản địa dùng đúng nghĩa: scan growth (tháp mọc), target lock ("nhìn đây": lời gọi mới, `except`), rolling digits (`1000`, `5000050000`), chip (kết quả trả ngược `0 → 1 → 3 → 6`), solid hologram **một lần** (vòng lặp ra kết quả).
Lệch: STYLE.md dùng Rajdhani (không có tiếng Việt: thiếu subset) → thay bằng **Chakra Petch** (OFL, có Latin + tiếng Việt, cùng kiểu góc cạnh) và **IBM Plex Mono** cho code/số. Thư viện máy này là sparse clone, **không có `demo/engine/holo.js`**: engine khung dây dựng riêng (`engine.js`: chiếu phối cảnh, bệ, quét, hộp khoá, cuộn số, bảng tối, phụ đề HUD) theo bảng hàm của STYLE.md §10.
Không dùng footage thật, không cần ảnh chụp màn hình.

## 1. Ba cấu trúc ứng viên

**A. "Tháp lời gọi" (chọn).** Một khung dây duy nhất trên bệ chiếu cả phim: tháp tấm xếp chồng. Mở bằng bảng dữ liệu đủ thông tin (code + hai kết quả đối lập, tháp nhỏ ở đáy), quét xoá bảng, tháp lớn lên theo lời; cú ngoặt = mặt phẳng giới hạn đập ngang tháp (sau một khoảng lặng thật); sau đó tháp "bị bắt" (`except`), tháp 100000 tầng vượt xa vạch, tháp thu thành **một tấm + vòng lặp** (không chồng thêm) và đốt thành hologram đặc một lần; cây (đệ quy trên cây) cho ý kiến; kết bằng power-down: HUD tắt dần chỉ còn bệ sáng.
**B. "Đồng hồ độ sâu" (loop screen).** Một mặt số tròn có kim đếm độ sâu từ 0 đến 1000, mỗi nhịp một chỉ số. Gọn nhưng mất hình "lời gọi cũ chờ" (nghĩa của nhịp 2–3) và không có chỗ cho code; loại.
**C. "Mổ xẻ từng lớp" (teardown).** Mở một lời gọi, bên trong lại là lời gọi, sâu dần đến lõi. Hay cho recursion nhưng "lời gọi cũ chờ" nằm *bên trong* nên khó đọc ở khổ dọc và lời đọc đi theo chiều "chồng lên" không phải "đào xuống"; loại.

**Chọn A** vì: (1) thông tin đủ ngay frame 0; (2) tháp dọc hợp khổ 9:16 (cao hơn rộng); (3) mỗi câu lời đọc có đúng một hình (mọc, chờ, trả về, chạm vạch, bị bắt, quá sâu, vòng lặp); (4) không cần cận cảnh cắt thông tin.

## 2. Logline và cung

*Mỗi lời gọi hàm là một tấm trên tháp; CPython chỉ cho khoảng 1000 tấm rồi dừng bằng lỗi bắt được, nên điều kiện dừng đúng vẫn chưa đủ nếu dữ liệu quá sâu.*
Setup (0–6,4 s): bảng dữ liệu `total(100) = 5050` / `total(100000) → RecursionError`. Học (6,7–18 s): tháp mọc, "chờ", trả ngược, thiếu điều kiện dừng thì cứ mọc. Ngoặt (18,2–27,5 s): **lặng thật** rồi "Nhưng": vạch giới hạn 1000 đập ngang, tháp vượt vạch, lỗi. Đáp (27,8–47,6 s): bị bắt (máy không sập); tháp 100000 tầng ≫ vạch; vòng lặp ra `5000050000` (hologram đặc một lần). Rộng (47,9–64 s): tail call vẫn lỗi (hai tầng: lý do 2009 / hiện tại), ý kiến (cây). Kết (64,5–77,4 s): ba dòng chốt, hai số của hook quay lại, power-down, outro.

## 3. Benchmark

- **Học (nhịp):** (a) giao diện HUD phim khoa học viễn tưởng chỉ dùng một màu lạnh và đúng một màu ấm cho giá trị vừa khoá; (b) phim hướng dẫn kỹ thuật dạng "exploded assembly" ở hãng thiết bị: mỗi bộ phận có đúng một nhãn và một con số. Lặng thật đúng một lần trước cú ngoặt.
- **Không học:** bố cục, biểu tượng, phông, màu của bất kỳ phim hay sản phẩm cụ thể nào; không logo Python.

## 4. Khác demo (≥ 4/6, DIRECTOR §11)

Demo (theo `style.json`/`hologram-hud.srt`: xe đạp điện được quét, hộp khoá vào pin/động cơ/phanh; đọc DEMO.md **sau** treatment, đối chiếu ở cuối) — tập này khác ở: (1) **cấu trúc**: dữ liệu → tháp → ngoặt bằng mặt phẳng giới hạn (không phải duyệt bộ phận lần lượt); (2) **mở đầu**: bảng dữ liệu đủ thông tin, không scan-in vật thể; (3) **máy quay**: dọc, quỹ đạo rất nhỏ ±7°, kéo ra khi tháp mọc, không whip theo hộp; (4) **chủ thể**: khái niệm phần mềm (tháp tấm) thay vật thể, tiếp đến cây đồ thị; (5) **kết**: power-down + hai số quay lại (không hologram đặc kết); (6) **nhạc**: D thứ, nửa nhịp ở nhịp 2–3, lặng thật + drop 808 ở cú ngoặt, một nốt giữ dài ở nhịp ý kiến. Sáu mục khác; còn "bệ chiếu + hộp khoá + cuộn số" là ngữ pháp bắt buộc của style.

## 5. Danh sách cảnh (shot list)

Khung 1080×1920, trục x=540; chủ thể = tháp quanh trục x=540, gốc bệ tại (540, baseY). Camera: yaw ±7°, pitch 24°, thay đổi `baseY` và hệ số khớp (g) khi tháp cao lên.

| # | Cỡ cảnh | Máy | Dài | Vì sao |
|---|---|---|---|---|
| S1 (0–6,4) | bảng dữ liệu + bệ nhỏ | tĩnh; hộp khoá ở "100" và "100000" | 6,4 | đủ thông tin frame 0; hai số đối lập |
| S2 (6,7–12,4) | trung, 3/4 cao | đẩy nhẹ theo tháp | 5,7 | tấm mọc khi nói "gọi"; "chờ" mờ dần |
| S3 (12,7–17,9) | trung → toàn | tĩnh rồi kéo ra | 5,2 | chạm đáy, trả ngược 0 → 1 → 3 → 6; thiếu điều kiện dừng: tháp cứ mọc |
| S4 (18,2–27,5) | toàn (tháp mảnh) | kéo ra, đập mặt phẳng, rung 3 khung | 9,4 | **cú ngoặt**: vạch 1000, glitch ≤ 3 khung một lần |
| S5 (27,8–35,4) | trung | tĩnh | 7,5 | lỗi bay vào `except` (bị bắt), thẻ "máy không sập" |
| S6 (35,7–42,7) | toàn, ngẩng | ngẩng lên theo tháp | 7,0 | tháp 100000 ≫ vạch 1000 |
| S7 (43,0–47,6) | trung | tĩnh; hologram đặc 1 lần | 4,6 | vòng lặp: một tấm + vòng; số lăn khoá `5000050000` |
| S8 (47,9–57,5) | trung | tĩnh | 9,7 | tail: tấm thay thế bị từ chối; hai tầng nhãn |
| S9 (57,8–64,2) | toàn | quỹ đạo chậm | 6,3 | ý kiến: cây khung dây nét đứt (không dữ liệu) |
| S10 (64,5–73) | toàn → tối | power-down | 8,5 | ba dòng chốt; hai số của hook |
| Outro (73,5–77,4) | bệ sáng | tĩnh | 3,9 | câu outro + nhãn TTS |

## 6. Cue map (nhạc 120 BPM, 4/4, D thứ; một ô nhịp = 2,0 s; móc kép = 0,125 s = 3 khung)

Mọi cú khoá/đập snap về lưới móc kép (sai ≤ 0,0625 s so với từ). Nhạc dưới giọng ≈ 14 dB, duck giữ −10 dB (nhạc) / −6 dB (foley).

| Đoạn | Giây | Nhạc | Âm thanh khác |
|---|---|---|---|
| S1 | 0–6,6 | nốt dài saw lọc thấp, arpeggio thưa (D–F–A) | hum bệ chiếu 40/80/120 Hz; khoá: thump + clack + hai nốt |
| S2–S3 | 6,7–17,9 | nửa nhịp (arp 1/4), bass nốt 1/2 | tấm mọc: servo ngắn + blip trong tông; trả ngược: tick tăng cao độ |
| **Lặng 1** | 17,92–18,22 | **0 tuyệt đối** (nhạc + foley + hum) | — |
| S4 | 18,3–27,5 | sau lặng: một nốt thấp, tới 19,125 **drop** (glide 808 + hợp âm saw rộng) rồi arp 1/8, thêm lớp hat | mặt phẳng đập: thump + rumble; glitch: noise 3 khung |
| S5–S6 | 27,8–42,7 | arp 1/8 mỏng, bass 1/8 | gói lỗi: whoosh nhẹ + khoá; thanh độ sâu: chuỗi tick lên |
| S7 | 43–47,6 | thêm lớp pad saw lệch | cuộn số tick theo khung; khoá + "ignite" khi đặc |
| S8 | 47,9–57,5 | thưa lại, 1/4 | tấm từ chối: tink kim loại |
| **Lặng 2** | 57,56–57,84 | **0 tuyệt đối** | — |
| S9 | 57,9–64,2 | **một nốt giữ dài** (D thấp) dưới giọng | không foley dày; blip nhỏ khi cây mọc |
| S10 | 64,5–73 | xây lại arp 1/8 → tan còn một nốt | power-down: servo hạ tông |
| Outro | 73,5–77,4 | một nốt D tan | hum bệ nhỏ dần |

## 7. Chữ & phụ đề

Chakra Petch (tiêu đề, nhãn, phụ đề) + IBM Plex Mono (code, số, nhãn nguồn). Mọi chữ nằm trên **bảng tối** viền 1 px có góc ngắt; không có chữ trên khung dây. Chữ nhỏ ≥ 30 px, code 34 px, phụ đề 40 px, ≤ 2 dòng × 30 ký tự, đáy ≤ y 1440, kèm "vạch giọng" nhảy theo lời. Màu: lạnh `#59d4ff`, ấm `#ff8f3a` **chỉ cho giá trị vừa khoá** (một phần tử ấm tại một thời điểm). Bố cục căn x=540 (đo nét mực, `check_center.mjs`).

## 8. Mở/ghi chú đã quyết

- Giọng đọc đã có sẵn: Hải Đăng (VieNeu). Whisper và `vo.json` cho thấy "CPython" nghe như "SavePython/say python" (TTS đọc chữ Anh); **không sửa trong tập này**, ghi cho QA nghe.
- Cảnh "tháp cứ mọc" (nhịp 3) chỉ vài giây và nhịp 4 bị vạch chặn ngay: không ngụ ý Python chạy vô hạn.
- Thông điệp lỗi: nhịp 4 hiện đủ `RecursionError: maximum recursion depth exceeded`; các ca còn lại chỉ tên lớp `RecursionError`.
