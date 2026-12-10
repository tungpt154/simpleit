# Storyboard · SWE-04 · Magic number

**Công cụ:** Lemo Opuscar, style `living-screencast`, 1080×1920, trục x=540, 30 fps theo STYLE.md của style (docs/04 ghi 24 fps cho thư viện, producer chốt một giá trị rồi ghi vào treatment).
**Lý do chọn:** nội dung là thao tác trên code và terminal (sửa, chạy, so kết quả), đúng nhóm SWE trong `series/tech-shorts/style.md`. Hai bản code cạnh nhau cần một cú "sửa rồi chạy lại" nên hợp screencast hơn keynote.
**Giọng:** Hải Đăng, `vo.json` đo thật: lời đọc hết 72,88 s (nhịp 9 kết thúc 68,64 + 4,24), outro 73,48–76,28, tổng 76,28 s. Dưới ngưỡng 82/88 s, không phải cắt nhịp nào. Hình giữ khoảng 1 s sau lời đọc của mỗi nhịp, trừ khi nhịp sau bắt đầu.

## Giao diện (không giả sản phẩm cụ thể)

Cửa sổ là **trình soạn code và terminal chung**, không tên sản phẩm, không logo, không menu hay phím tắt hiển thị (không HUD phím tắt, vì không dùng phím tắt nào có tài liệu). Gồm: thanh tiêu đề có tab tên tệp (`demo.py`, `final_runtime.py`, tên thật trong `research/code/`), vùng soạn code bên trên, vùng terminal bên dưới với prompt `$`. Không hiện chẩn đoán của mypy/pyright (chưa chạy, xem fact-check #11). Rule ruff chỉ hiện **mã rule `PLR2004`** (có thật, fact-check #15), không hiện câu thông báo của ruff vì chưa lưu nguyên văn.
Nền tối/sáng: một theme, producer chọn; mascot dùng một màu bão hoà không có trong UI. Mascot là nhân vật pixel **nguyên bản** (không phải mascot của sản phẩm nào), đứng trên mép trên các phần tử, không che chữ.

## Bố cục khung hình (x=540)

| Phần tử | Hộp | Tâm x |
|---|---|---:|
| Chapter pill (chữ chính của nhịp, 1 dòng) | x 180–900 tối đa, y 262–326 | 540 |
| Làn mascot (đứng trên mép trên cửa sổ) | y 330–420, không chữ | tự do trong 180–900 |
| Cửa sổ: tiêu đề + vùng code + terminal | x 180–900 (720), y 420–1290 | 540 |
| Phụ đề (pill 2 dòng × ≤30 ký tự, 40 px) | y 1316–1440, rộng theo chữ | 540 |
| Outro | cả khung, CTA ở giữa | 540 |

Vùng code: mono 28 px, tắt ligature, rộng trong 680 px (~40 ký tự). Dòng dài hơn tự **soft-wrap** như trình soạn code thật (các dòng `RETURN_WINDOW_DAYS` ở bản B và dòng output `mâu thuẫn : ...`); tuyệt đối không cắt chữ. Cỡ 28 px nhỏ hơn mốc 36 px của docs/04 vì khung đối xứng 720 px (mục mở của series, ghi ở Rủi ro). Nếu dòng 40 ký tự không vừa, hạ xuống 26 px, không đổi cửa sổ lệch tâm. Phụ đề viết số bằng chữ số, chữ Latin giữ nguyên (`RETURN_WINDOW_DAYS`, dù TTS đọc "return window days").
Không có mã tập, không chip series. Nhãn nhỏ ≥ 30 px.

## Bảng nhịp

Mốc từ `vo.json`; mốc con (≈) chia theo tỉ lệ câu, `align.py` sẽ chốt theo từ. Mỗi nhịp tối đa một chuyển động chính.

| Nhịp | Mốc (s) | Cảnh, chuyển động và hành động | Phần tử trên hình (không chồng) | SFX |
|---|---|---|---|---|
| 1 Hook | 0,00–6,78 | **Frame 0** đã đủ: pill "Đổi trả 14 → 30 ngày", nhãn "Ví dụ giả định", cửa sổ trọn hai mép với tab `demo.py`, chip "Trước khi sửa" và ba hàm với ba dòng đều chứa 14 (bản trước khi sửa). ≈2,3 s (từ "sửa hai chỗ"): con trỏ sửa dòng 1 và 2 thành 30, chip đổi thành "Sau khi sửa: 2 trong 3 chỗ". ≈4,3 s ("sót một chỗ"): dòng 3 còn `days=14` sáng đỏ kèm dấu ✗ và chữ "sót", mascot nhìn xuống dòng đó. Không cận cảnh. | pill; "Ví dụ giả định" (nhãn nhỏ trên mép cửa sổ); 3 nhãn hàm + 3 dòng code; chip trạng thái; phụ đề | click, gõ nhẹ, một nốt chiptune ở "sót" |
| 2 Magic number | 6,78–18,04 | Cắt dưới pixel wipe: về lại **bản trước khi sửa** (cả ba dòng đều 14, chip "Trước khi sửa: 14 ở 3 chỗ"), để khớp "14 nằm ở ba nơi". Lần lượt highlight dòng điều kiện (≈8,5 s), thông báo (≈10,5 s), hạn (≈12,5 s) và chữ nhãn "điều kiện / thông báo / hạn" hiện cạnh dòng. ≈14 s ("gọi là magic number"): pill đổi thành "magic number" và chip "số trần, không nói nghĩa" ở dưới pill; ba số 14 cùng sáng. ≈16 s ("phải tìm cho hết"): mascot chạy dọc ba dòng. | pill; chip phụ (1 dòng dưới pill chỉ khi pill đã đổi); 3 dòng code + 3 nhãn; phụ đề | pop khi từng dòng sáng |
| 3 Chạy bản A | 18,04–28,44 | Vùng terminal mở rộng, code thu còn thanh tab (rack focus: vùng code mờ nhẹ, không mờ chữ phải đọc). Dải ngữ cảnh một dòng ở đầu terminal: "mua 2026-12-01 · hôm nay 2026-12-20 · 19 ngày". Gõ `$ python3 demo.py`, output nguyên văn `output.txt` khối Bản A. Mascot dừng ở dòng "hạn đổi trả: 2026-12-15", sau đó dòng này và dòng `mâu thuẫn ... = True` sáng đỏ ✗ ở "hai câu trả lời". | pill "Một hệ thống, hai câu trả lời"; dải ngữ cảnh; 5 dòng terminal (một dòng soft-wrap); phụ đề | gõ, enter, nốt chiptune trầm ở mâu thuẫn |
| 4 Đặt tên | 28,74–35,14 | Trở lại vùng code, **bản B**: dòng đầu `RETURN_WINDOW_DAYS = 30` hiện (không kèm comment). Ba mũi tên chạy từ tên tới ba chỗ dùng (nhịp ≈30,5 s "cả ba chỗ"). ≈32,5 s ("Chạy lại"): terminal chạy lại, output khối Bản B nguyên văn: `hạn đổi trả: 2026-12-31`, `mâu thuẫn :  False` (hai dấu cách, đúng file). Dấu ✓ xanh ở dòng mâu thuẫn. | pill "Đặt tên một lần"; dòng hằng; 3 dòng dùng tên (soft-wrap); 3 mũi tên; terminal Bản B; phụ đề. Terminal chỉ hiện sau mũi tên, tránh chồng | thock, tick CI khi ✓ |
| 5 Python và hằng | 35,44–44,56 | Tab chuyển sang `final_runtime.py`. Pill đổi 4 lần, mỗi lần một ý: "Python: không có `const`" (≈35,5 s) → "HOA = quy ước (PEP 8)" (≈38 s) → "`Final`: chỉ type checker" (≈40,5 s) → "chạy thử (Python 3.9.6): 14 → 30, không lỗi" (≈42,5 s). Vùng code: `RETURN_WINDOW_DAYS: Final = 14` rồi dòng gán lại `= 30`. Terminal: output `final_output.txt` nguyên văn (`python 3.9.6`, `trước: 14`, `sau  : 30`, dòng "không có ngoại lệ nào..."). Không squiggle của type checker. | pill (một ý một lúc); 2 dòng code; 4 dòng terminal (một dòng soft-wrap); phụ đề | gõ, chime nhẹ khi `sau  : 30` |
| 6 Quan điểm | 44,86–51,50 | Quay về `demo.py`, vùng code hiện hai dòng cạnh nhau: `RETURN_WINDOW_DAYS = 30` ✓ và `FOURTEEN = 30` ✗ với dấu "?" ở số 30. Nhãn "Theo mình" hiện từ frame đầu của nhịp, chip "Quan điểm" cạnh pill. Mascot nghiêng đầu nhìn dòng FOURTEEN ở "nói dối". | pill "Theo mình: tên nói lý do nghiệp vụ"; chip "Quan điểm"; 2 dòng code; phụ đề | nốt hỏi chiptune ở "nói dối" |
| 7 Tên không làm đúng | 51,80–57,64 | Dòng hằng đổi thành `RETURN_WINDOW_DAYS = 3`. Terminal hiện dòng "Lưu ý" **nguyên văn** cuối `output.txt` (soft-wrap 3 dòng). Không có squiggle, không báo lỗi. Pill "Gõ nhầm → vẫn chạy" (≈54 s), rồi "ý nghĩa + một nơi sửa" (≈56 s). | pill; 1 dòng code; 3 dòng terminal; phụ đề | gõ, không có tiếng lỗi |
| 8 Không đặt tên mọi số | 57,94–68,34 | Vùng code ba hàng ngắn. ≈58 s: pill "Không đặt tên mọi số" cùng nhãn "khi bật rule PLR2004" (m1) ngay dưới pill, **giữ đến hết nhịp**. ≈58,2 s: hàng `d <= 1` hiện ngay (QA v1: không để vùng code trống); ≈60,8 s ("bỏ qua 0, 1 và -1"): chú thích "ruff bỏ qua 0, 1, -1", số `1` sáng đúng lúc VO nói, nhãn "ruff không cờ". ≈65 s: hàng `d <= 14` hiện, gạch sóng + mã `PLR2004`, nhãn "ruff cờ". ≈66,8 s: hàng `order_date + timedelta(days=14)` hiện, không gạch, nhãn "ruff không cờ" dưới dòng. Không dùng ✓/✗. Dòng chú thích "quy ước công cụ, không phải luật ngôn ngữ" ở cuối. Mascot đứng trên hàng được cờ. | pill; nhãn rule; 3 hàng code + 3 chip kết quả; chú thích cuối; phụ đề. Ba hàng hiện lần lượt, không hiện cùng lúc với chú thích | ting khi gạch sóng hiện |
| 9 Chốt | 68,64–73,48 | Cửa sổ thu về thẻ chốt, dòng `RETURN_WINDOW_DAYS = 30` ở giữa. Pill "Phải đoán nghĩa → đặt tên" rồi "Đổi giá trị → sửa một chỗ". Nhãn "Ví dụ giả định" ở mép cửa sổ. Mascot ngồi/ngủ trên dòng hằng khi cửa sổ mờ dần (ending "mascot goes to sleep"). | pill; thẻ chốt; nhãn; phụ đề | pad dịu, kết bằng khoảng lặng ngắn trước outro |
| Outro | 73,48–76,28 | CTA cố định "Follow kênh và ấn thích để không bỏ lỡ video mới!" ở giữa khung; dưới có nhãn "Giọng đọc tạo bằng TTS (AI)". Giữ đến hết. | CTA; nhãn TTS | — |

## Chữ trên màn hình (delta fact-check)

Chữ lấy từ script (S) đã qua gate; chữ mới (N) do phim thêm cần delta. Số viết bằng chữ số. Chuỗi/kết quả do máy ra trong `research/code/`; chuỗi tính (ngày, số ngày) sinh bằng `research/code/onscreen_*.py` có assert, không gõ tay.

| ID | Nhịp | Chữ trên hình | Loại | Nguồn / ghi chú delta |
|---|---|---|---|---|
| T1 | 1 | "Đổi trả 14 → 30 ngày" | S | script nhịp 1; VO "14 lên 30 ngày" |
| T2 | 1, 9 | "Ví dụ giả định" | S | ASSUMPTION; có từ frame đầu nhịp 1 |
| T3 | 1 | Chip "Trước khi sửa" | N | trạng thái trước (m2); hợp lệ vì comment `# chính sách mới (trước đây là 14)` ở demo.py và dòng đã sửa `# đã sửa` |
| T4 | 1 | Chip "Sau khi sửa: 2 trong 3 chỗ" | N | khớp VO "sửa hai chỗ", D1 |
| T5 | 1, 2 | Ba dòng bản **trước khi sửa**: `return (today - order_date).days <= 14`; `return "Bạn được đổi trả trong 14 ngày."`; `return order_date + timedelta(days=14)` | N, **suy từ demo.py** (thay 30 bằng 14 ở hai dòng đã sửa) | Dòng thứ ba nguyên văn demo.py. Hai dòng đầu không có trong repo ở dạng 14: fact-checker xác nhận phép thay thế (xem Việc cần delta). Không chạy được như output, không gắn kết quả |
| T6 | 1 | Ba dòng bản sau khi sửa: `<= 30`, `"…30 ngày."`, `days=14` | S | demo.py bản A nguyên văn (không kèm comment `# đã sửa`/`# SÓT`; ✗ và chữ "sót" là nhãn của phim) |
| T7 | 1 | Nhãn "sót" + ✗ ở dòng 3 | N | khớp VO "sót một chỗ" |
| T8 | 2 | Nhãn "Trước khi sửa: 14 ở 3 chỗ" | N | m2; khớp VO "ba nơi" |
| T9 | 2 | Nhãn "điều kiện", "thông báo", "hạn" | S | script nhịp 2, VO |
| T10 | 2 | "magic number"; "số trần, không nói nghĩa" | S | script nhịp 2 (định nghĩa phổ biến, không có nguồn chính thức) |
| T11 | 3 | Dải "mua 2026-12-01 · hôm nay 2026-12-20 · 19 ngày" | N (m3) | `ORDER_DATE`, `TODAY` trong demo.py; 12-20 − 12-01 = 19 (fact-check #4); sinh bằng code |
| T12 | 3 | `$ python3 demo.py` | N | lệnh chạy thật (fact-check chạy `python3 -I`); bỏ `-I` cho dễ đọc, không đổi kết quả |
| T13 | 3 | Output Bản A (5 dòng, từ "== Bản A…" đến "mâu thuẫn : … = True") | S | `output.txt` nguyên văn, không gõ tay |
| T14 | 3 | Pill "Một hệ thống, hai câu trả lời" | S | VO nhịp 3 |
| T15 | 4 | `RETURN_WINDOW_DAYS = 30` và ba dòng bản B | S | demo.py nguyên văn (bỏ comment) |
| T16 | 4 | Output Bản B (từ "== Bản B…" đến `mâu thuẫn :  False`) | S | `output.txt` nguyên văn |
| T17 | 4 | Pill "Đặt tên một lần" | S | VO nhịp 4 |
| T18 | 5 | "Python: không có `const`"; "HOA = quy ước (PEP 8)"; "`Final`: chỉ type checker"; "chạy thử (Python 3.9.6): 14 → 30, không lỗi" | S | script nhịp 5; S1, S2, D2; kiểm `keyword.kwlist` (fact-check #7) |
| T19 | 5 | Code `RETURN_WINDOW_DAYS: Final = 14` / `RETURN_WINDOW_DAYS = 30`; output `final_output.txt` | S | `final_runtime.py`, `final_output.txt` nguyên văn |
| T20 | 6 | "Theo mình: tên nói lý do nghiệp vụ"; chip "Quan điểm" | S, N (chip) | OPINION, đã có "Theo mình" |
| T21 | 6 | `RETURN_WINDOW_DAYS = 30` ✓; `FOURTEEN = 30` ✗ "?" | S | script nhịp 6; dòng FOURTEEN là minh hoạ giả định, không phải code chạy; chú thích "minh hoạ" nếu producer thấy cần |
| T22 | 7 | `RETURN_WINDOW_DAYS = 3`; pill "Gõ nhầm → vẫn chạy"; "ý nghĩa + một nơi sửa" | S | script nhịp 7 (OPINION, logic) |
| T23 | 7 | Dòng "Lưu ý: hằng số đúng nghĩa chỉ khi giá trị đúng; đặt RETURN_WINDOW_DAYS = 3 sai vẫn chạy." | S | `output.txt` dòng cuối, nguyên văn (không giả output chạy `= 3`) |
| T24 | 8 | "Không đặt tên mọi số" | S | script nhịp 8 |
| T25 | 8 | **"khi bật rule PLR2004"** | N (m1) | fact-check m1: PLR2004 không bật mặc định; giữ suốt nhịp |
| T26 | 8 | "ruff bỏ qua 0, 1, -1" | S | S4, S5 |
| T27 | 8 | Hàng `d <= 1` + "ruff không cờ" (bản sửa QA v1: bỏ ✗; hàng hiện từ đầu nhịp, chữ số `1` sáng khi VO nói "0, 1 và -1") | N | ruff 0.17.6 `--select PLR2004`: `d <= 1` không bị (fact-check #15) |
| T28 | 8 | Hàng `d <= 14` + mã `PLR2004` + "ruff cờ" (bản sửa QA v1/delta d3: bỏ ✓ xanh, màu trung tính nâu-vàng) | N | cùng lần chạy: bị cờ |
| T29 | 8 | Hàng `order_date + timedelta(days=14)` (QA v1: thay biến `o`, khớp nhịp 1–4) + "ruff không cờ" (đặt dưới dòng code) | N | cùng lần chạy: không bị cờ |
| T30 | 8 | "quy ước công cụ, không phải luật ngôn ngữ" | S | script nhịp 8 |
| T31 | 9 | "Phải đoán nghĩa → đặt tên"; "Đổi giá trị → sửa một chỗ"; `RETURN_WINDOW_DAYS = 30` | S | script nhịp 9 |
| T32 | Outro | CTA "Follow kênh và ấn thích để không bỏ lỡ video mới!"; "Giọng đọc tạo bằng TTS (AI)" | S | `outro.vi.txt`, quy ước series |
| T33 | tab | Tên tab `demo.py`, `final_runtime.py` | N | tên tệp thật |
| T34 | 6 | "✓ nói lý do" ở dòng `RETURN_WINDOW_DAYS = 30` | N (production) | lấy từ VO "tên nên nói lý do nghiệp vụ"; kèm chữ, không chỉ dấu |
| T35 | 6 | Dấu "✗" ngay sau `FOURTEEN = 30` (hiện cùng dòng, theo script "FOURTEEN ✗"), nhãn "nói dối" bên phải, nhãn "minh hoạ" dưới dòng (delta d1), dấu "?" pixel ở số 30 | N (production) | lấy từ VO "FOURTEEN sẽ nói dối"; "minh hoạ" = FOURTEEN không có trong demo.py |
| T36 | 7 | Dòng "⋮" trong terminal, trước dòng "Lưu ý" | N (production) | dấu lược bỏ: output đầy đủ của lần chạy với `= 3` không có trong `research/code/`, nên chỉ hiện dòng Lưu ý (là chuỗi `print` cố định trong demo.py, không phụ thuộc giá trị) |
| T37 | 3, 4, 7 | Lệnh `$ python3 demo.py` (nhịp 3, 4, 7) và `$ python3 final_runtime.py` (nhịp 5) | N (production) | lệnh chạy thật; xem T12 |
| T38 | mọi nhịp | Tiêu đề thanh cửa sổ "Ví dụ giả định" (T2) và nhãn "Terminal" ở thanh terminal | S (T2) + N (chrome "Terminal") | chrome giao diện, không phải khẳng định |
| T39 | 8 | Nhãn "PLR2004" cạnh hàng `d <= 14` (thêm vào chip "khi bật rule PLR2004") | N (production) | cùng mã rule T25/T28; chạy ruff thật, `research/code/ruff_output.txt` |
| T40 | 1 | "✗ sót" ở thẻ dòng 3 | N (T7) | cùng T7: kèm chữ "sót" khớp VO |

Nhịp 8 **không dùng ✓/✗** (QA v1: ✓/✗ ở nhịp 6 nghĩa là tốt/xấu; ở nhịp 8 dùng chữ trung tính "ruff cờ" / "ruff không cờ", để không ai đọc "cờ" là "code xấu"). Một hàng ruff đã chạy nhưng **không hiện** vì VO không nói: `d == 2` bị cờ (xác nhận 2 không được miễn). Không hiện, để khỏi thêm khẳng định.

**Việc cần delta fact-check (cập nhật production 2026-12-07: thêm T34–T40, trong đó T36 "⋮" và T37 lệnh chạy):** T3, T4, T5 (hai dòng "trước khi sửa" suy từ demo.py), T11, T12, T25, T27–T29 (kết quả ruff có thật; mẫu đã lưu `research/code/ruff_sample.py`, output `research/code/ruff_output.txt`, ruff 0.17.6, QA chạy lại được), T21 (dòng FOURTEEN).

## Chuẩn bị cho producer

- Sinh chuỗi trên hình bằng `research/code/onscreen_*.py` (đọc `demo.py`, `output.txt`, `final_output.txt`), có assert khớp: số ngày 19, ngày 2026-12-15 và 2026-12-31.
- `pronunciation.tsv`: `RETURN_WINDOW_DAYS` → "return window days", `FOURTEEN` → "fourteen" (đã dùng trong `vo.json`). Đọc `vo.json` ghi lệch ASR ở "ruff", "timedelta", "window": đưa vào danh sách nghe của `publish.md`.
- Cảnh báo: `output.txt` chứa `mâu thuẫn :  False` với hai dấu cách; giữ nguyên.
- Không dùng phím tắt/menu hiển thị (không HUD phím); không có tên sản phẩm.

## Rủi ro

1. **Mật độ nhịp 8** (10,4 s, ba hàng + chú thích + nhãn rule): tách hiện lần lượt, chỉ hiện một chú thích tại một thời điểm; nếu quá đông, bỏ hàng `d <= 1` thay vì nhồi.
2. **Dòng code dài** ở bản B soft-wrap nhiều dòng; kiểm không vượt x=900 và không chồng mascot. Cỡ 28 px < 36 px của docs/04 (do khung 720); mục mở chờ chủ kênh.
3. **Hai trạng thái 14 ở nhịp 1–2**: nhịp 1 kết thúc ở 30/30/14 rồi nhịp 2 quay lại 14/14/14. Cần chip "Trước khi sửa" rõ và wipe để người xem không tưởng là hai ví dụ. Nếu thấy rối khi dựng, thay bằng giữ nguyên bản trước khi sửa suốt nhịp 1 và hiện chỉ dòng đã đổi bằng hiệu ứng, nhưng vẫn phải hiện "2 trong 3 chỗ" ở nhịp 1.
4. **Màu đỏ** chỉ dùng cho điểm lỗi trước bước ngoặt (nhịp 1, 3); từ nhịp 4 dùng ✓ xanh. Dấu hiệu luôn kèm chữ/hình dạng, không chỉ dựa màu.
5. **Không ghi nhầm "ruff bắt sẵn"**: nhãn "khi bật rule PLR2004" bắt buộc xuất hiện cùng hàng ✓ "bị cờ".
6. Không có vấn đề nội dung kỹ thuật cần trả lại fact-check; ngoại trừ việc delta ở trên.
7. Mascot không che chữ; làn mascot y 330–420 không đặt chữ.

## Metadata đăng bài (nháp)

- **Tiêu đề:** Magic number là gì và vì sao làm code khó bảo trì?
- **Mô tả:** Một ví dụ giả định về chính sách đổi trả 14 → 30 ngày: sửa sót một chỗ thì cùng một hệ thống đưa ra hai câu trả lời. Đặt tên cho con số giúp người đọc hiểu nghĩa và chỉ phải sửa một chỗ, nhưng không làm giá trị đúng. Ruff chỉ bắt số trong phép so sánh và chỉ khi bật rule PLR2004. Chạy thử với Python 3.9.6. Giọng đọc tạo bằng TTS (AI).
- **Hashtag:** #Python #LapTrinh #SoftwareEngineering #CleanCode

## Ghi chú dựng (production, 2026-12-07) — chỗ khác storyboard

Lệch có chủ ý, đã làm trong `video/` (xem `video/TREATMENT.md`):

- **Bố cục thật:** cửa sổ x=180–900, y=420–1290 (tâm 540). Thanh tiêu đề (y 420–472) mang chữ "Ví dụ giả định" (T2) ngay giữa; thanh tab y 472–518; vùng code từ y=518, **chiều cao đổi theo nhịp** (560 → 0 ở nhịp 3 → 438 ở nhịp 4 → 300 ở nhịp 5–7 → 640 ở nhịp 8–9), terminal phần còn lại. Chữ code/terminal **28 px** (mono, tắt ligature), nhãn Inter 30 px, phụ đề 40 px, đáy ≤ 1440. Các cỡ dưới docs/04 (code 36 px) do khung 720 px đối xứng: **mục mở chờ chủ kênh** (giữ như series).
- **Pill:** nhịp 2 giữ "Đổi trả 14 → 30 ngày" tới lúc VO nói "magic number" rồi đổi; nhịp 3 giữ "magic number" tới "một hệ thống" rồi đổi thành "Một hệ thống, hai câu trả lời" (không để trống pill 8 s). Chip "số trần, không nói nghĩa" chỉ ở nhịp 2.
- **Nhịp 1–2:** ba dòng nằm trong ba thẻ riêng (nhãn "điều kiện / thông báo / hạn" hiện ở nhịp 2 khi VO nhắc từng dòng) để Nhãn có làn trống 90 px phía trên mỗi dòng. Cú "tua lại" ở nhịp 2 là pixel wipe quét 0,7 s; chip đổi thành "Trước khi sửa: 14 ở 3 chỗ".
- **Nhịp 3:** vùng code thu hẹp (editor 0 px) để terminal choán cửa sổ; lệnh gõ thật, output hiện đủ 5 dòng cùng lúc (như chạy thật) rồi từng dòng được tô sáng theo lời đọc; hai dòng đỏ ✗ ở "đã qua" và "hai câu trả lời".
- **Mascot "Nhãn"** (thẻ nhãn tím, 14×13 điểm, 6 px/điểm = 84×78 px) đứng trên mép trên dòng/thanh terminal ở nửa phải (x≈700–800), nơi không có chữ. **Khi nhảy giữa hai dòng, Nhãn băng ngang qua chữ ≤ 0,4 s** (không thể tránh vì dòng code chạy gần hết bề ngang); `check-layout.mjs` bỏ qua đúng các khung đang bay (chân co `tuck`), mọi khung đứng đều sạch.
- **Camera:** zoom ≥ 1 mọi lúc; cú đẩy vào hai dòng đỏ (nhịp 3, ×1,2) và đẩy vào hàng bị cờ (nhịp 8, ×1,13) làm nội dung vượt x 180–900 trên màn hình, ghi ở đây theo quy ước (đã thấy trọn thông tin trước khi đẩy).
- **Outro:** thẻ CTA + nhãn TTS trên nền cửa sổ mờ dần, tâm x=540, y 990–1230; Nhãn ngủ trên dòng hằng (nhịp 9) nằm cao hơn thẻ, không bị che.
- **Âm thanh:** hai quãng im lặng thật: #1 từ ≈26,5 s tới 28,7 s (đóng băng trước "hai câu trả lời"), #2 từ ≈53,3 s tới 55,9 s (nhịp 7, chỉ còn tiếng gõ phím). Trống MuldjordKit CC BY 4.0 (ghi ở `assets/LICENSES.md`).
