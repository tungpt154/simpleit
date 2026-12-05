// Chia lời đọc của một nhịp thành các cụm phụ đề ≤ 2 dòng × MAX ký tự (docs/05 gợi ý 32–42; khung đối xứng 720px chỉ vừa ~30).
// Cách chia: tách câu (. ? !), gộp câu ngắn với câu sau nếu vừa một cụm, rồi chia mỗi câu thành k cụm dài gần bằng nhau
// — tránh cụm "đuôi" 1–3 từ hiện < 1,2s (lỗi QA ALG-01).
// shortcut: thời gian mỗi cụm chia theo số ký tự, không theo từng từ thật (lệch tới ~0,5s); cần khớp hơn thì dùng mốc từ Whisper.
export const MAX = 30; // khung 720px, chữ 40px: đo trên frame render, 38 ký tự bị trình duyệt ngắt thêm dòng

const PAUSE = /[,;:]$/; // cắt sau dấu phẩy đọc tự nhiên hơn cắt giữa cụm từ
// không cắt quanh "phẩy": "không phẩy ba" là một con số đọc thành chữ
const glued = (w: string[], i: number) => /^phẩy$/i.test(w[i]) || /^phẩy/i.test(w[i + 1] ?? "");
const GLUE = 1000;
// phần ngắn hơn ~22 ký tự hiện < 1,2s ở tốc độ Hải Đăng (~15 ký tự/giây) — docs/04 yêu cầu ≥ 1,2s
const MIN_PART = 22;

/** Chọn k−1 chỗ cắt ở ranh giới từ: gần điểm chia đều nhất, ưu tiên sau dấu phẩy (bonus = `bonus` ký tự). */
function cutAt(words: string[], k: number, bonus: number): string[][] {
  const ends: number[] = [];
  let p = 0;
  for (const w of words) { p += w.length + 1; ends.push(p); }
  const cuts: number[] = [];
  for (let j = 1; j < k; j++) {
    const target = (p * j) / k;
    let best = -1, score = Infinity;
    for (let i = (cuts[cuts.length - 1] ?? -1) + 1; i < words.length - (k - j); i++) {
      const prev = cuts.length ? ends[cuts[cuts.length - 1]] : 0;
      const tiny = ends[i] - prev - 1 < MIN_PART || (j === k - 1 && p - ends[i] - 1 < MIN_PART); // −1: ends/p có dấu cách thừa ở cuối
      const sc = Math.abs(ends[i] - target) - (PAUSE.test(words[i]) ? bonus : 0) + (glued(words, i) || tiny ? GLUE : 0);
      if (sc < score) { score = sc; best = i; }
    }
    cuts.push(best);
  }
  const parts: string[][] = [];
  let from = 0;
  for (const c of cuts) { parts.push(words.slice(from, c + 1)); from = c + 1; }
  parts.push(words.slice(from));
  return parts;
}

/** Một cụm thành 1 dòng nếu vừa, không thì 2 dòng cân nhau (≤ MAX mỗi dòng); trả [] nếu không xếp được 2 dòng. */
function wrap(words: string[]): string[] {
  const one = words.join(" ");
  if (one.length <= MAX) return [one];
  let best: string[] = [], score = Infinity;
  for (let i = 1; i < words.length; i++) {
    const a = words.slice(0, i).join(" "), b = words.slice(i).join(" ");
    if (a.length > MAX || b.length > MAX) continue;
    const sc = Math.abs(a.length - b.length) - (PAUSE.test(words[i - 1]) ? 8 : 0) + (glued(words, i - 1) ? GLUE : 0);
    if (sc < score) { score = sc; best = [a, b]; }
  }
  return best;
}

export function chunk(text: string): string[] {
  const sentences = text.match(/[^.?!]+[.?!]*/g)?.map((s) => s.trim()).filter(Boolean) ?? [];
  // câu ngắn hơn một dòng không đứng riêng một cụm: gộp vào câu trước (câu đầu thì gộp vào câu sau), rồi chia cân lại
  const units: string[] = [];
  let carry = "";
  for (const s of sentences) {
    const cur = carry ? carry + " " + s : s;
    carry = "";
    if (cur.length < MAX && units.length) units[units.length - 1] += " " + cur;
    else if (cur.length < MAX) carry = cur;
    else units.push(cur);
  }
  if (carry) units.push(carry);
  const out: string[] = [];
  for (const u of units) {
    const words = u.split(/\s+/);
    for (let k = Math.max(1, Math.ceil(u.length / (2 * MAX))); ; k++) {
      const parts = cutAt(words, k, u.length / (k * 4)).map(wrap);
      if (parts.every((p) => p.length > 0)) { out.push(...parts.map((p) => p.join("\n"))); break; }
    }
  }
  return out;
}

export function timed(text: string, start: number, duration: number) {
  const parts = chunk(text);
  const total = parts.reduce((s, p) => s + p.length, 0);
  let t = start;
  return parts.map((p) => { const d = (duration * p.length) / total; const r = { text: p, start: t, end: t + d }; t += d; return r; });
}
