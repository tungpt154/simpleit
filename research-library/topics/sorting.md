# sorting - Sap xep (insertion sort, merge sort, Timsort)

- **Tap dung:** ALG-09 · **Cap nhat:** 2026-12-06 · **Fact-check boi:** fact-checker doc lap, tap `2026-076-alg09-sorting-n-log-n-co-luon-tot-hon-n2` (FACT-CHECK GATE passed 2026-12-06, sau delta v2; xem `fact-check.md` cua tap).
- **Mot cau:** Big O so sanh toc do tang khi n lon; o n nho hoac du lieu gan sap xep, insertion sort (O(n^2)) co hang so nho/so sanh it, nen thu vien that (Python Timsort, Java) dung no cho doan ngan, con O(n log n) thang khi du lieu lon va ngau nhien.

## Khang dinh da kiem chung

| # | Khang dinh | Nguon (URL + muc) | Hang | Truy cap | Tu tap |
|---|---|---|---|---|---|
| K1 | Insertion sort: trung binh ~N^2/4 so sanh va ~N^2/4 trao doi; xau nhat ~N^2/2; tot nhat N-1 so sanh, 0 trao doi; so trao doi = so inversion; so sanh trong [inversions, inversions + size - 1] | https://algs4.cs.princeton.edu/21elementary/ (Propositions) | A | 2026-12-06 | alg09 S4 |
| K2 | Top-down mergesort dung giua 1/2 N lg N va N lg N so sanh; extra space ~N; them kiem tra da sap xep thi linear tren mang da sap xep; dung insertion sort cho mang con nho cai thien thoi gian "by 10 to 15 percent" (khong ghi nguong) | https://algs4.cs.princeton.edu/22mergesort/ | A | 2026-12-06 | alg09 S5 |
| K3 | Can duoi: moi thuat toan sap xep dua tren so sanh can ~lg(N!) ~ N lg N so sanh de dam bao | https://algs4.cs.princeton.edu/22mergesort/ (Proposition) | A | 2026-12-06 | alg09 S5 |
| K4 | Timsort "adaptive, stable, natural mergesort"; "less than lg(N!) comparisons needed, and as few as N-1" tren mang co thu tu mot phan | https://raw.githubusercontent.com/python/cpython/main/Objects/listsort.txt (Intro) | A | 2026-12-06 | alg09 S1 |
| K5 | Timsort: run ngan duoc nang len minrun bang stable binary insertion sort; N < MAX_MINRUN thi ca mang dung binary insertion sort ("hard to beat"); minrun thu 16-128 hieu qua tuong duong tren du lieu ngau nhien, 256 hai du lieu chuyen, 8 hai goi ham; cach tinh minrun doi nam 2025 | listsort.txt (muc "Computing minrun", "Runs") | A | 2026-12-06 | alg09 S1 |
| K6 | `MAX_MINRUN` = 64 trong CPython main (power of 2); ham `binarysort` | https://raw.githubusercontent.com/python/cpython/main/Objects/listobject.c | A | 2026-12-06 | alg09 S2 |
| K7 | Binary insertion sort van bac hai ve di chuyen du lieu; CPython dung vi so sanh dat hon nhieu so voi chuyen con tro ("cutting the number of compares is almost always measurably helpful") | listsort.txt (note BINSORT) | A | 2026-12-06 | alg09 S1 |
| K8 | Sort Python on dinh; Timsort tan dung thu tu co san | https://docs.python.org/3/howto/sorting.html (Sort Stability and Complex Sorts) | A | 2026-12-06 | alg09 S3 |
| K9 | Java `DualPivotQuicksort` (primitive): `MAX_INSERTION_SORT_SIZE = 44`, `MAX_MIXED_INSERTION_SORT_SIZE = 65` -> nguong insertion sort la chi tiet cai dat, khac CPython | https://raw.githubusercontent.com/openjdk/jdk/master/src/java.base/share/classes/java/util/DualPivotQuicksort.java | A | 2026-12-06 | alg09 S6 |
| K10 | Dem so sanh (Python 3.9.6): insertion da sap xep n = 1000 -> 999; ngau nhien n = 1000 (seed 1) -> 250.099 vs merge 8.705; 1 cap ke nhau doi cho n = 1000 -> insertion 1.000 vs merge 4.933; ngau nhien trung binh 200 seed: n=8 18,975 vs 15,72, n=16 71,645 vs 45,715 | `episodes/2026-076-alg09-sorting-n-log-n-co-luon-tot-hon-n2/research/code/onscreen_alg09.py` | A (tu chay) | 2026-12-06 | alg09 E1 |

## Sac thai va hieu lam pho bien
- Tren du lieu **ngau nhien**, theo **so so sanh** merge sort it hon insertion tu n = 4 (E1; n = 3 hai ben bang nhau khi liet ke moi hoan vi, theo fact-check m5). Loi the cua insertion o n nho la hang so/chi phi phu va du lieu gan sap xep, khong phai so sanh.
- Khong co nguong n chung: CPython 64 (main, doi theo phien ban), Java 44/65.
- Binary insertion sort giam so sanh nhung van di chuyen ~n^2/4; tren du lieu da sap xep co the nhieu so sanh hon insertion thuong (7.987 vs 999 voi n = 1000).
- Merge sort thuan khong tan dung du lieu da sap xep (4.932 so sanh voi n = 1000 da sap xep) tru khi them kiem tra.

## Khong duoc noi
- Nguong "n < X" chung; benchmark giay; "Timsort O(n log n) worst case" (chua mo nguon A); CLRS/Knuth.

## Vi du va demo dung lai duoc
- Code: `episodes/2026-076-alg09-sorting-n-log-n-co-luon-tot-hon-n2/research/code/onscreen_alg09.py` + `output.txt`.
