// Tự kiểm captions.ts trên vo.json của một tập: node captions.check.ts <vo.json>
import { readFileSync } from "node:fs";
import { MAX, chunk, timed } from "./src/captions.ts";
const vo = JSON.parse(readFileSync(process.argv[2], "utf8"));
let minDur = 99, bad = 0;
for (const b of vo.beats.filter((b: any) => b.kind !== "outro")) {
  const cs = timed(b.text, b.start, b.duration);
  if (chunk(b.text).join(" ").replace(/\n/g, " ") !== b.text.replace(/\s+/g, " ").trim()) { console.log("MẤT CHỮ", b.beat); bad++; }
  for (const c of cs) {
    const d = c.end - c.start; minDur = Math.min(minDur, d);
    const lines = c.text.split("\n");
    if (lines.length > 2 || lines.some((l) => l.length > MAX) || d < 1.2) { console.log("LỖI", b.beat, d.toFixed(2), JSON.stringify(c.text)); bad++; }
  }
}
console.log(`cụm ngắn nhất ${minDur.toFixed(2)}s, lỗi ${bad}`);
process.exit(bad ? 1 : 0);
