import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, FONT, MONO } from "../theme";
import { CodeLine } from "../types";
import { Card, Reveal, Source } from "./common";

/** Màn hình REPL Python: dòng nhập gõ dần (có ">>> "), dòng kết quả hiện ngay; `at` = giây từ đầu nhịp. */
export const CodeLayout: React.FC<{ title?: string; lines: CodeLine[]; note?: string; noteMono?: boolean; source?: string; accent: string }> = ({ title, lines, note, noteMono, source, accent }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <Reveal>
      <Card>
        <div style={{ display: "flex", gap: 12, marginBottom: 28 }}>
          {["#F85149", "#D29922", "#3FB950"].map((c) => <div key={c} style={{ width: 18, height: 18, borderRadius: 9, background: c }} />)}
          <div style={{ marginLeft: 12, ...MONO, fontSize: 26, color: C.muted, lineHeight: "18px" }}>{title ?? "python3"}</div>
        </div>
        {lines.map((l, i) => {
          const at = l.at ?? 0;
          const shown = l.out ? l.code : l.code.slice(0, Math.round(interpolate(frame, [at * fps, (at + 0.6) * fps], [0, l.code.length], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })));
          const visible = frame >= at * fps;
          return (
            <div key={i} style={{
              ...MONO, fontSize: 34, lineHeight: 1.45, whiteSpace: "pre-wrap", wordBreak: "break-all",
              color: l.out ? (l.bad ? C.danger : l.hl ? accent : C.text) : C.text, opacity: visible ? 1 : 0,
              fontWeight: l.hl || l.bad ? 700 : 400, marginBottom: l.out ? 18 : 0,
            }}>
              {!l.out && <span style={{ color: C.muted }}>{">>> "}</span>}
              {shown}
            </div>
          );
        })}
        {note && <Reveal delay={lines.reduce((m, l) => Math.max(m, l.at ?? 0), 0) + 0.6}>
          <div style={{ marginTop: 12, ...(noteMono ? MONO : { fontFamily: FONT.sans }), fontSize: noteMono ? 30 : 34, color: C.muted, textAlign: "center", whiteSpace: noteMono ? "pre" : "normal" }}>{note}</div>
        </Reveal>}
      </Card>
      <Source text={source} />
    </Reveal>
  );
};
