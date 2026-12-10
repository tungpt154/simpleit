# Sources — 2026-107-it19-garbage-collection-hoat-dong-the-nao

Môi trường: Python 3.9.6 cài sẵn (macOS). Docs đọc: bản "3" (mới nhất, có ghi chú 3.14) và bản 3.9. Ghi chú: nội dung nguồn lấy qua công cụ fetch có tóm tắt; các đoạn trong ngoặc kép là đoạn công cụ trả về là nguyên văn, fact-checker nên mở lại đối chiếu trang gốc.

| ID | Hạng | Tiêu đề | URL | Truy cập | Hỗ trợ khẳng định |
|----|------|---------|-----|----------|-------------------|
| S1 | A | Python 3 docs — gc (Garbage Collector interface) | https://docs.python.org/3/library/gc.html | 2026-12-08 | Cấu trúc bổ sung đếm tham chiếu; tắt được; `gc.collect()`; 3 thế hệ |
| S2 | A | Python 3.9 docs — gc | https://docs.python.org/3.9/library/gc.html | 2026-12-08 | Ý nghĩa giá trị trả về `gc.collect()` ở 3.9 |
| S3 | A | Python 3 docs — weakref | https://docs.python.org/3/library/weakref.html | 2026-12-08 | weakref không giữ đối tượng sống; `ref()` trả `None`; list/dict/tuple/int không weakref trực tiếp |
| S4 | A | Python 3 Language Reference — Data model, 3.1 Objects, values and types | https://docs.python.org/3/reference/datamodel.html | 2026-12-08 | "unreachable ... may be garbage-collected"; phụ thuộc cài đặt; CPython dùng refcount + phát hiện chu trình |
| S5 | A | Python 3 C API — Reference Counting (Py_DECREF) | https://docs.python.org/3/c-api/refcounting.html | 2026-12-08 | Refcount về 0 thì gọi hàm huỷ |
| S6 | A | CPython repo — InternalDocs/garbage_collector.md | https://raw.githubusercontent.com/python/cpython/main/InternalDocs/garbage_collector.md | 2026-12-08 | Refcount không xử lý chu trình; thuật toán phát hiện chu trình; thế hệ; ghi chú phiên bản (nhánh main) |
| S7 | A | McCarthy 1960, Recursive Functions of Symbolic Expressions (CACM), mục 4 (The LISP Programming System) | https://www-formal.stanford.edu/jmc/recursive/node4.html | 2026-12-08 | Nguồn gốc mark rồi thu hồi phần không được đánh dấu |
| S8 | B | Jones, Hosking, Moss — The Garbage Collection Handbook, 2nd ed., CRC Press (DOI 10.1201/9781003276142) | https://gchandbook.org/ | 2026-12-08 | Chỉ để tham khảo thư mục; trang web KHÔNG mô tả mark-sweep/refcount, không dùng làm căn cứ khẳng định kỹ thuật |

## Trích dẫn nguyên văn
- S1: "Since the collector supplements the reference counting already used in Python, you can disable the collector if you are sure your program does not create reference cycles." / "Automatic collection can be disabled by calling gc.disable()." / `gc.collect()` (docs mới): "The sum of collected objects and uncollectable objects is returned." / "New objects are placed in the youngest generation (generation 0). If an object survives a collection it is moved into the next older generation."
- S2 (3.9): "The number of unreachable objects found is returned."
- S3: "A weak reference to an object is not enough to keep the object alive: when the only remaining references to a referent are weak references, garbage collection is free to destroy the referent and reuse its memory for something else." / "If the referent no longer exists, calling the reference object returns None" / "Several built-in types such as list and dict do not directly support weak references but can add support through subclassing".
- S4: "Objects are never explicitly destroyed; however, when they become unreachable they may be garbage-collected. An implementation is allowed to postpone garbage collection or omit it altogether ... as long as no objects are collected that are still reachable." / "CPython currently uses a reference-counting scheme with (optional) delayed detection of cyclically linked garbage, which collects most objects as soon as they become unreachable, but is not guaranteed to collect garbage containing circular references." / "Do not depend on immediate finalization of objects when they become unreachable (so you should always close files explicitly)."
- S5: "Once the last strong reference is released (i.e. the object's reference count reaches 0), the object's type's deallocation function (which must not be NULL) is invoked."
- S6: "The basic idea is that CPython counts how many different places there are that have a reference to an object." / "The main problem with the reference counting scheme is that it does not handle reference cycles." (Các bước gc_ref và thế hệ do công cụ fetch tóm tắt, không phải trích nguyên văn.)
- S7: "First, the program finds all registers accessible from the base registers and makes their signs negative." và bước sau "puts all the registers whose signs were not changed in the previous step back on the free-storage list" (tóm lược của công cụ; cần mở lại để xác nhận từng chữ).

## Không tìm được nguồn (phải bỏ khỏi script)
- Mô tả mark-sweep trong The Garbage Collection Handbook: chưa đọc được nội dung sách (chỉ có trang giới thiệu). Dùng S7 cho mark-sweep gốc.
- devguide.python.org/internals/garbage-collector: URL trả 404 hoặc chuyển hướng; thay bằng S6.
- Mọi số liệu thời gian tạm dừng / chi phí CPU cụ thể: không tìm nguồn, không được nói con số.
- Java/Go/.NET: không research (ngoài phạm vi brief).
