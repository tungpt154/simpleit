import tokens from "../../../brand/tokens.json";
import { loadFont as loadSans } from "@remotion/google-fonts/BeVietnamPro";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";

const sans = loadSans("normal", { weights: ["400", "600", "800"], subsets: ["latin", "vietnamese"] });
const mono = loadMono("normal", { weights: ["400", "700"], subsets: ["latin", "vietnamese"] });

export const C = tokens.color;
export const FONT = { sans: sans.fontFamily, mono: mono.fontFamily };
// JetBrains Mono ghép "==", "!=", ">=" thành một glyph — người mới dễ đọc nhầm, nên tắt.
export const MONO = { fontFamily: mono.fontFamily, fontVariantLigatures: "none" } as const;
export const W = tokens.canvas.width;
export const H = tokens.canvas.height;
export const CX = W / 2; // trục căn giữa bắt buộc (CLAUDE.md luật 10)
// Cụm nội dung đối xứng quanh x=540: tránh 180px UI bên phải ⇒ cũng chừa 180px bên trái.
export const SIDE = tokens.safeZone.right;
export const CONTENT_W = W - 2 * SIDE;
export const TOP = tokens.safeZone.top;
export const BOTTOM = H - tokens.safeZone.bottom;

export const SERIES_ACCENT: Record<string, string> = {
  ALG: "#4FC3F7", SYS: "#A371F7", SEC: "#F85149", SWE: "#3FB950", IT: "#39C5BB", AI: "#FF7EB6", EXP: "#F0883E",
};
