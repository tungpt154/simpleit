import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, CONTENT_W, FONT } from "../theme";

/** Hiện dần (mờ → rõ, trượt lên 24px) sau `delay` giây tính từ đầu nhịp. */
export const Reveal: React.FC<{ delay?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ delay = 0, children, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = interpolate(frame, [delay * fps, delay * fps + 0.35 * fps], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  return <div style={{ ...style, opacity: t, translate: `0px ${(1 - t) * 24}px` }}>{children}</div>;
};

export const Card: React.FC<{ children: React.ReactNode; accent?: string }> = ({ children, accent }) => (
  <div style={{
    width: CONTENT_W, boxSizing: "border-box", padding: "40px 36px", borderRadius: 28,
    background: C.surface, border: `2px solid ${accent ?? "#30363D"}`,
  }}>{children}</div>
);

export const Source: React.FC<{ text?: string }> = ({ text }) =>
  text ? <div style={{ marginTop: 28, fontFamily: FONT.sans, fontSize: 28, color: C.muted, textAlign: "center" }}>Nguồn: {text}</div> : null;

/** Tô màu các chuỗi con trong `marks` (khớp lần đầu, theo thứ tự). */
export const Marked: React.FC<{ text: string; marks?: string[]; color: string }> = ({ text, marks = [], color }) => {
  const parts: React.ReactNode[] = [];
  let rest = text;
  for (const m of marks) {
    const i = rest.indexOf(m);
    if (i < 0) continue;
    parts.push(rest.slice(0, i), <span key={parts.length} style={{ color, fontWeight: 700 }}>{m}</span>);
    rest = rest.slice(i + m.length);
  }
  parts.push(rest);
  return <>{parts}</>;
};
