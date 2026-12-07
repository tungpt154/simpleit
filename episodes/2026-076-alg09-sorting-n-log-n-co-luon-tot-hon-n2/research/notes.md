# Research notes - ALG-09 - Sorting O(n log n) co luon tot hon O(n^2)?

Ngay research: 2026-12-06. ID nguon -> `research/sources.md`; code -> `research/code/` (E1).

## Y chinh
O(n log n) thang O(n^2) khi n du lon (Big O la toc do tang, bo hang so; xem `big-o`). Nhung: (1) thuat toan O(n^2) don gian co hang so nho va dac biet tot voi du lieu da gan sap xep: insertion sort can dung n-1 so sanh khi da sap xep [S4, E1]; (2) vi vay thu vien that dung **lai**: Python Timsort dung binary insertion sort de tang cac "run" ngan len minrun, va dung no cho ca mang neu N < MAX_MINRUN [S1, S2]; Java cung dung insertion sort cho phan nho voi nguong rieng (44/65) [S6].

## Dinh nghia "phep so sanh" (nhat quan)
Moi lan hoi `a < b` giua hai phan tu = 1 [E1]. Khong do giay.

## Tom tat de hieu (gan ID)
1. **Insertion sort**: trung binh ~N^2/4 so sanh va ~N^2/4 trao doi; xau nhat ~N^2/2; tot nhat N-1 so sanh, 0 trao doi [S4]. E1: da sap xep n = 1000 -> 999; dao nguoc n = 1000 -> 499.500 (= n(n-1)/2); ngau nhien n = 1000 -> 250.099 (~ n^2/4 = 250.000).
2. **Du lieu gan sap xep**: so trao doi = so inversion; so so sanh nam giua inversions va inversions + (n-1) [S4]; E1 muc B kiem bang assert. Vi du: n = 1000, dung 1 cap ke nhau bi doi cho -> insertion **1.000** so sanh, merge sort **4.933** [E1 muc E].
3. **Merge sort**: giua 1/2 N lg N va N lg N so sanh (assert trong E1 chi voi N la luy thua 2, vd n = 64: 192 den 307 trong [192, 384]; n khac dung can tren n*ceil(lg n)), can extra space ~N [S5]. E1: n = 1000 -> 4.932 (da sap xep) den 8.705 (ngau nhien).
4. **Can duoi**: khong thuat toan dua tren so sanh nao dam bao sap xep N phan tu voi it hon lg(N!) ~ N lg N so sanh [S5]. Neu nhac, 1 cau.
5. **Ngau nhien, n lon**: n = 1000: insertion 250.099 vs merge 8.705 (~29 lan so so sanh) [E1] - O(n log n) thang ro.
6. **Python Timsort** [S1, S3]: "adaptive, stable, natural mergesort"; "as few as N-1" so sanh voi mang da sap xep (E1: sorted() tren mang da sap xep n = 1000 -> 999). Voi run ngan, "boost" len minrun bang stable binary insertion sort. Voi N < MAX_MINRUN, ca mang dung binary insertion sort ("hard to beat that given the overheads"). MAX_MINRUN = 64 trong main [S2]; cach chon minrun da doi nam 2025 [S1]; nen noi "ban CPython hien tai: 64" kem phien ban, hoac chi noi "mang ngan".
7. **Ly do thuc dung cua Timsort** (S1 BINSORT): insertion sort van bac hai ve **di chuyen du lieu** du tim cho bang chia doi; nhung trong CPython so sanh dat hon nhieu so voi chuyen con tro, nen giam so sanh co loi.
8. **Java**: `MAX_INSERTION_SORT_SIZE = 44`, `MAX_MIXED_INSERTION_SORT_SIZE = 65` trong `DualPivotQuicksort` (primitive int[]) [S6]. Khac CPython -> khong co nguong chung.
9. **Mergesort + insertion cho mang con nho**: Sedgewick-Wayne: giam thoi gian chay khoang 10 den 15 percent [S5] (do thoi gian, khong dem so sanh; khong ghi nguong trong phan doc duoc).

## Sac thai - scriptwriter KHONG duoc don gian hoa sai
- **Dem so sanh khong ung ho "insertion nhanh hon o n nho"** voi du lieu ngau nhien: E1 muc D, tu n = 3 merge sort it so sanh hon (trung binh 200 seed; n=8: 18,98 vs 15,72; n=16: 71,6 vs 45,7). Loi the cua O(n^2) o n nho la **hang so/chi phi phu** (de quy, mang tam, goi ham) [S1, S5] va **du lieu gan sap xep**, khong phai so so sanh tren du lieu ngau nhien. Neu muon hook "O(n^2) thang" thi dung **du lieu gan sap xep** (E1 muc E, 1.000 vs 4.933).
- **"Gan sap xep" phai hieu la it inversion** (moi phan tu gan vi tri dung). Mang da sap xep ngoai 1 phan tu o cuoi dau nhu nhau co the co nhieu inversion. E1 chi dung cap ke nhau doi cho.
- **merge sort khong "co the thang insertion tren du lieu da sap xep"** neu merge khong co kiem tra som: merge sort thuan van ~ 1/2 n lg n so sanh (4.932 voi n = 1000) [E1, S5]; kiem tra "da sap xep" moi dua no ve linear [S5]. Timsort thi co "natural runs" nen cung n-1 [S1, E1].
- **Binary insertion sort**: so sanh it nhung dich chuyen van ~n^2/4; tren du lieu da sap xep n = 1000 binary insertion dung 7.987 so sanh (nhieu hon linear insertion 999) [E1]. Khong dung nhu "insertion cai tien luon tot hon".
- **O(n log n) cua Timsort**: S1 khong ghi chinh xac "O(n log n)" o doan da doc (co "as few as N-1" va "less than lg(N!)"); phan "worst case O(n log n)" tren nguon A khac **chua mo duoc** o tap nay -> dung nhac. (Merge sort O(n log n): S5 ghi so so sanh <= N lg N.)
- **Khong ban "thuat toan tot nhat"**: quicksort/heap sort ngoai pham vi.
- **Stability**: S3 ghi sort cua Python on dinh; khong phai trong tam tap nay, nhac thi 1 cau.
- Python 3.9.6 (may tu chay) la Timsort theo schema minrun cu; con so `sorted()` chi tham khao.

## Hieu lam pho bien
- "O(n log n) luon nhanh hon O(n^2)": chi khi n du lon va hang so khong lech; Big O bo hang so [big-o K2, K4].
- "Insertion sort la vo dung": no la thanh phan trong Timsort va thu vien Java [S1, S6].
- "Nguong n < 10 / 20 / 50": khong co nguong chung; moi thu vien khac nhau (64 vs 44/65) va doi theo phien ban [S1, S2, S6].

## Khong tim duoc nguon (phai bo khoi script)
- Nguong "n nho" chung de insertion nhanh hon merge (khong ton tai; thu vien moi noi mot khac).
- Moi benchmark giay, "nhanh hon X lan" ve thoi gian.
- Tuyen bo "Timsort la O(n log n) trong truong hop xau nhat" va "O(n) tren du lieu da sap xep" dang cau chu O() - chua mo nguon A noi ro; chi dung "as few as N-1 comparisons" [S1] + E1.
- Nguong cu the "dung insertion khi n <= 16" cua Sedgewick (trang khong ghi nguong).
- Moi tuyen bo CLRS/Knuth (khong mo duoc toan van).

## Vi du thuc te / mo dau goi y
Cho python `sorted()`/`list.sort()` tren danh sach da (gan) sap xep, vi du log theo thoi gian chi them vai dong moi: S1 mo ta cach Timsort tan dung ("supernatural performance on many kinds of partially ordered arrays"). Vi du dem: 1000 phan tu chi 1 cap doi cho -> insertion 1.000 so sanh vs merge 4.933 [E1]. Day la du lieu **tu dung** (gia dinh), khong phai ca that.
