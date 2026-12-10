"""Chuỗi hiện trên hình do code sinh; assert khớp demo.py."""
import ast, functools, gc, json
from pathlib import Path
import demo
src = Path(demo.__file__).read_text()
fn = {n.name: n for n in ast.parse(src).body if isinstance(n, ast.FunctionDef)}
bad = ast.get_source_segment(src, fn["profile_leaky"]).splitlines()
fixed = ["@functools.lru_cache(maxsize=128)"] + ast.get_source_segment(src, fn["profile_bounded"]).splitlines()
assert len(bad) == 4 and len(fixed) == 3 and fixed[0].startswith("@functools.lru_cache(maxsize=128)")
demo.run(demo.profile_leaky, 1000)
assert len(demo.cache_global) == 1000
gc.collect(); assert len(demo.cache_global) == 1000
demo.run(demo.profile_leaky, 2000)
assert len(demo.cache_global) == 2000
demo.run(demo.profile_bounded, 2000)
assert demo.profile_bounded.cache_info().currsize == 128
out = {"bad": bad, "fixed": fixed, "leaky_after_1000": 1000, "leaky_after_2000": 2000, "bounded_after_2000": 128, "after_gc_collect": 1000}
print(json.dumps(out, ensure_ascii=False, indent=1))
