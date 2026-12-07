import React from "react";
import { C, FONT, MONO } from "../theme";
import { Card, Marked, Reveal, Source } from "./common";

export const StatementLayout: React.FC<{ big: string; mono?: boolean; marks?: string[]; sub?: string; at?: number; source?: string; accent: string }> = ({ big, mono, marks, sub, at = 0, source, accent }) => (
  <Reveal delay={at}>
    <Card>
      <div style={{
        ...(mono ? MONO : { fontFamily: FONT.sans }), fontSize: mono ? 40 : 64, fontWeight: mono ? 400 : 800,
        color: C.text, textAlign: "center", lineHeight: 1.3, wordBreak: mono ? "break-all" : "normal", whiteSpace: "pre-wrap", textWrap: "balance",
      }}><Marked text={big} marks={marks} color={accent} /></div>
      {sub && <Reveal delay={0.5}><div style={{ marginTop: 28, fontFamily: FONT.sans, fontSize: 40, color: C.muted, textAlign: "center", lineHeight: 1.35, whiteSpace: "pre-line" }}>{sub}</div></Reveal>}
    </Card>
    <Source text={source} />
  </Reveal>
);
