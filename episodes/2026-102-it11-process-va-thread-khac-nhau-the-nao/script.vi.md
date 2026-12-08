# Script (vi) — Process và Thread khác nhau thế nào?

- **ID:** 2026-102-it11-process-va-thread-khac-nhau-the-nao
- **Phiên bản:** v1
- **Số từ (VO):** 267 từ viết (tách bằng dấu cách, chưa gồm outro cố định; 8 con số trong VO: 1, 50, 52, 51, 51 lặp lại) → **Ước lượng:** ≈ 80–86 s (≈ 3,1 từ/giây theo đo IT-01; tập có nhiều thuật ngữ tiếng Anh). Cần đo lại bằng TTS sau fact-check. Nếu vượt 82 s, ứng viên cắt (chỉ xoá, không thêm): câu "Vì sao? Hãy so sánh process và thread." ở nhịp 1, câu "Muốn chia sẻ, process phải chủ động dùng shared memory" ở nhịp 3, vế "như số 51 lúc đầu" ở nhịp 6.
- **Ý chính:** Process là chương trình đang chạy với bộ nhớ riêng; thread là luồng thực thi trong process và chia sẻ bộ nhớ của nó, nên chia sẻ dữ liệu dễ nhưng dễ đụng nhau.
- **Style (Lemo):** `iso-infographic` (theo brief; khác các tập láng giềng).

## Phương án hook
1. "Hai thread cùng cộng 1 vào biến đếm đang là 50. Kỳ vọng là 52, nhưng có thể ra 51. Vì sao?" (ví dụ OSTEP Fig 26.7 [S7]; được chứng minh ở nhịp 6)
2. "Hai process và hai thread, cùng sửa một biến. Một bên thấy thay đổi, một bên thì không." (được chứng minh bởi demo nhịp 5; ít gây tò mò hơn)
3. "Chương trình của bạn chạy hai luồng, và một lỗi bộ nhớ có thể kết thúc cả process." (được chứng minh ở nhịp 7 nhưng cần hedge "có thể", kém cụ thể)
**Chọn:** #1 — lý do: mở bằng số cụ thể trong 3 giây đầu, đúng nguồn [S7], nội dung nhịp 6 quay lại giải thích đúng con số 51. Ghi trên hình "Ví dụ minh hoạ theo OSTEP" (không nhận là sự cố thật). Không nói "luôn ra 51": nguồn chỉ nói kết quả có thể sai và khác nhau giữa các lần chạy.

## Kịch bản

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–9s | Hai thread cùng cộng 1 vào biến đếm đang là 50. Kỳ vọng là 52, nhưng có thể ra 51. Vì sao? Hãy so sánh process và thread. | counter = 50 / Thread A: +1 / Thread B: +1 / Kỳ vọng: 52 / Có thể ra: 51 / Ví dụ minh hoạ theo OSTEP | Frame đầu hiện trọn: ô biến đếm "50" ở giữa (x=540), hai thread (A, B) hai bên cùng chỉ mũi tên +1 vào ô; kết quả hiện "52?" rồi lật thành "51". Nhãn nhỏ "Ví dụ minh hoạ theo OSTEP" | FACT [S7] · ví dụ minh hoạ |
| 2 | 9–17s | Process là một chương trình đang chạy, với không gian địa chỉ riêng: vùng bộ nhớ mà nó truy cập được. | PROCESS / Chương trình đang chạy / Không gian địa chỉ riêng | Một khối iso lớn "Process" chứa một ô bộ nhớ nằm riêng; bên cạnh là tệp chương trình mờ, mũi tên "chạy" nối sang khối process | FACT [S6, S8] |
| 3 | 17–29s | Trên Linux, sau fork, process cha và con chạy trong hai vùng nhớ riêng: bên này ghi, bên kia không bị ảnh hưởng. Muốn chia sẻ, process có thể dùng shared memory. | Linux: fork() → 2 vùng nhớ riêng / Ghi bên này, bên kia không đổi / Muốn chia sẻ: shared memory | Hai khối process (Cha, Con) đặt cạnh nhau, hai ô nhớ tách biệt; mũi tên ghi chỉ tác động ô của bên mình. Một ô nhỏ "shared memory" bắc cầu nhưng mờ, chỉ sáng ở câu cuối | FACT [S2, S4, S8] |
| 4 | 29–39s | Thread là một luồng thực thi bên trong process. Các thread của cùng process dùng chung bộ nhớ toàn cục, gồm data và heap. Nhưng mỗi thread có stack và thanh ghi riêng. | THREAD = luồng trong process / Chung: data + heap / Riêng: stack + thanh ghi | Một khối process chứa 2 thread; vùng "data + heap" dùng chung ở giữa, mỗi thread có ô "stack" và "thanh ghi" riêng xếp hai bên | FACT [S1, S7] |
| 5 | 39–49s | Thử bằng Python: thread sửa biến toàn cục thì process chính thấy giá trị mới. Process con sửa biến đó trong vùng nhớ riêng, nên process cha vẫn thấy giá trị cũ. | Code `share_demo.py` / `sau thread : 1` / `sau process: 1` / Process con có vùng nhớ riêng | Cửa sổ code trọn khung (thấy đủ hai mép), highlight dòng `t.start()` rồi dòng `p.start()`; dòng output hiện bên dưới. Sơ đồ iso nhỏ: thread sửa ô chung, process con sửa ô riêng | FACT [S9, S2, S7] |
| 6 | 49–62s | Thread chung bộ nhớ nên chia sẻ dữ liệu dễ, nhưng cũng dễ đụng nhau. Hai thread cùng ghi một biến chung thì kết quả phụ thuộc thời điểm chạy, có thể khác mỗi lần. Đó là race condition, như số 51 lúc đầu. | Chia sẻ dễ, dễ đụng nhau / race condition / ví dụ: 51, không phải 52 | Quay lại ô "50": hai thread cùng đọc 50 rồi cùng ghi, kết quả 51; nhãn "race condition" bật lên. Số có thể khác mỗi lần chạy: ô kết quả nhấp nháy | FACT [S7] |
| 7 | 62–72s | Trên Linux, thread truy cập bộ nhớ sai sẽ sinh tín hiệu lỗi, mà hành động mặc định là kết thúc cả process. Còn process bị cách ly nên lỗi ở một bên thường không kéo bên kia. | Linux: SIGSEGV (truy cập bộ nhớ sai) / Mặc định: kết thúc cả process / Process cách ly: thường không kéo nhau | Hai nửa: trái, một thread có tia lỗi, cả khối process tối đi; phải, hai khối process riêng, một khối lỗi còn khối kia vẫn sáng | FACT [S5, S1, S8] |
| 8 | 72–82s | Nhưng thread không phải lúc nào cũng tốt hơn: với tác vụ tách biệt, ít chia sẻ dữ liệu, process hợp hơn. Tóm lại, process là bộ nhớ riêng; thread là chung bộ nhớ, dễ chia sẻ nhưng dễ đụng nhau. | PROCESS: bộ nhớ riêng, cách ly / THREAD: chung bộ nhớ, dễ chia sẻ, dễ đụng nhau | Hai khối iso cạnh nhau trong x=180–900, mỗi khối một dòng tóm tắt; không có outro trong script (outro cố định tự nối) | FACT [S7, S6, S8] |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` · `[UNVERIFIED]` (phải xử lý trước fact-check)

Ghi chú hình thức: không có nhãn `OPINION`/`EXPERIENCE`. Không có `[UNVERIFIED]`. Thời điểm là ước lượng, cần đo lại theo `vo.json`. "Tóm lại" ở nhịp 8 là tóm tắt các khẳng định đã nêu, không thêm khẳng định mới.

## Code trên màn hình
Nguồn: `research/code/share_demo.py` (Python 3.9.6, macOS arm64, đã chạy; output trong `research/code/output.txt`). Hiển thị nguyên văn:

```python
import multiprocessing as mp
import threading

counter = {"value": 0}

def bump():
    counter["value"] += 1

if __name__ == "__main__":
    t = threading.Thread(target=bump)
    t.start(); t.join()
    print("sau thread :", counter["value"])

    p = mp.get_context("fork" if "fork" in mp.get_all_start_methods() else "spawn").Process(target=bump)
    p.start(); p.join()
    print("sau process:", counter["value"])
```

Output: `sau thread : 1` / `sau process: 1`. Ghi chú: nếu cần rút gọn cho vừa khung (≤ 27 ký tự/dòng với font lớn), chia dòng `p = ...` nhưng không đổi hành vi; code trên hình phải sinh từ file, không gõ tay. Docstring tiếng Việt không dấu của file gốc có thể bỏ trên hình.

## Takeaway (1 câu)
Process có bộ nhớ riêng và được cách ly; thread cùng process chung bộ nhớ, nên chia sẻ dữ liệu dễ nhưng dễ đụng nhau.

## Khẳng định cần fact-check

| # | Khẳng định (trong VO/on-screen) | Nguồn | Mức chắc chắn |
|---|---|---|---|
| C1 | Hai thread cùng +1 vào biến đếm 50 có thể cho 51 thay vì 52 (ví dụ OSTEP Fig 26.7) | S7 | Cao (ví dụ trong sách; ghi "ví dụ minh hoạ theo OSTEP") |
| C2 | Process là chương trình đang chạy, có address space (vùng bộ nhớ nó truy cập được) | S6 | Cao |
| C3 | Trên Linux, sau fork, cha và con chạy trong hai memory space riêng; ghi bên này không ảnh hưởng bên kia | S2 | Cao |
| C4 | Process có thể chủ động chia sẻ vùng nhớ qua shared memory | S4 | Cao |
| C5 | HĐH cố cách ly process (lỗi một bên thường không kéo bên kia) | S8 | Trung bình–cao ("thường" là hedge của mình; nguồn nói nguyên lý isolation, không nói tuyệt đối) |
| C6 | Thread cùng process chung global memory (data, heap); mỗi thread có stack riêng | S1, S7 | Cao |
| C7 | Mỗi thread có bộ thanh ghi riêng | S7 | Cao |
| C8 | Demo: thread sửa biến toàn cục thì thấy ở thread chính; process con sửa thì cha không thấy | S9 (chạy được), S7, S2 | Cao (đã chạy; xem rủi ro "spawn") |
| C9 | Chia sẻ dữ liệu giữa thread dễ vì chung address space | S7 | Cao |
| C10 | Hai thread cùng ghi biến chung: kết quả phụ thuộc thời điểm chạy, có thể khác mỗi lần; gọi là race condition | S7 | Cao |
| C11 | Trên Linux, truy cập bộ nhớ sai trong thread sinh SIGSEGV tới đúng thread; hành động mặc định kết thúc cả process | S5, S1 (disposition là process-wide) | Trung bình–cao (ghép S1+S5, notes ghi là suy luận hợp lý; VO nói "mặc định") |
| C12 | Process hợp hơn cho tác vụ tách biệt, ít chia sẻ dữ liệu | S7 | Cao |

## Ghi chú cho fact-checker
- Chỗ đã đơn giản hoá:
  - "Không gian địa chỉ riêng ... vùng bộ nhớ mà nó truy cập được" là diễn đạt đời thường của định nghĩa S6.
  - Nhịp 3 dùng "chạy trong hai vùng nhớ riêng" đúng như S2; không nói "fork copy ngay" (Linux dùng copy-on-write [S2], không đưa vào VO).
  - Nhịp 4 nói "data và heap" theo S1; không nói thread không thể truy cập stack của thread khác (notes cấm).
  - "Sinh tín hiệu lỗi" ở nhịp 7 là cách nói đời thường của SIGSEGV; SIGSEGV chỉ hiện trên màn hình.
  - Nhịp 6: không nêu critical section/mutual exclusion (để IT-16). "Đó là race condition" áp cho kịch bản hai thread cùng ghi biến chung theo S7.
- Chỗ chưa chắc:
  - "Lỗi ở một bên thường không kéo bên kia" (nhịp 7) dùng "thường" vì process vẫn tương tác qua file/shared memory/IPC; không phải tuyệt đối.
  - Demo Python: với start method "spawn" (mặc định macOS) con process import lại module, `counter` khởi tạo 0 rồi +1; kết luận "cha vẫn thấy giá trị cũ" vẫn đúng nhưng cơ chế khác "fork". VO chỉ nói "vùng nhớ riêng", không nói "bản sao". Demo không minh hoạ race (do GIL, ngoài phạm vi); không được trình bày là bằng chứng race.
  - Câu "Trên Linux" ở nhịp 7 gắn chặt với S5; chi tiết Windows/macOS không có nguồn, không nói.
- Không dùng (theo notes): GIL, coroutine, scheduler, chi phí context switch, mutex/semaphore, "thread nhanh hơn N lần", "tab trình duyệt là process", "crash một thread luôn làm sập process", "crash process không bao giờ ảnh hưởng process khác".
- Không có số liệu benchmark. Mọi số trên hình (50, 51, 52, 1) là ví dụ minh hoạ hoặc output demo.

## Thuật ngữ tiếng Anh cho pronunciation.tsv
Giữ nguyên chữ Latin trong VO và phụ đề; cần thử biến thể bằng `en_check.py` nếu ASR sai, người nghe quyết:
- thread
- process
- Python
- Linux
- fork
- shared memory
- data
- heap
- stack
- race condition

Chữ chỉ xuất hiện trên hình, không nằm trong VO: SIGSEGV, OSTEP, counter. Số trong VO cần chuyển thành chữ trong `pronunciation.tsv`: `50` (năm mươi), `52` (năm mươi hai), `51` (năm mươi mốt), `1` (một).
