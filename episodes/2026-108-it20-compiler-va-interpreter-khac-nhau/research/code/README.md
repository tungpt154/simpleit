# Code IT-20 (compiler vs interpreter, CPython)
- `dis_demo.py`: compile() -> code object -> dis -> exec; SyntaxError truoc khi chay dong nao; loi runtime chi o dong do; .pyc khi import; magic number. Co assert.
- Moi truong da chay (2026-12-08, macOS arm64): Python 3.9.6 (/usr/bin/python3) -> `dis_demo.py39.out`; Python 3.13.12 (uv, python-build-standalone) -> `dis_demo.py313.out`. Lenh: `python3 -I dis_demo.py`.
- Output bytecode KHAC nhau giua 3.9 (BINARY_MULTIPLY, CALL_FUNCTION) va 3.13 (BINARY_OP, CALL, RESUME, PUSH_NULL): minh chung bytecode la chi tiet cai dat theo phien ban. Neu hien listing tren man hinh, ghi ro ban Python.
- Luu y: python3 -I (system Python 3.9 macOS) dat sys.dont_write_bytecode=True nen script dat lai False trong process con va dung cache_from_source de tim .pyc.
- Chua chay: PyPy, JIT cua CPython 3.13 (khong bat build).
