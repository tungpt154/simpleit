import React from "react";
import { C, FONT } from "../theme";
import { Card, Reveal, Source } from "./common";

export const TakeawayLayout: React.FC<{ text: string; sub?: string; source?: string; accent: string }> = ({ text, sub, source, accent }) => (
  <Reveal>
    <Card accent={accent}>
      <div style={{ fontFamily: FONT.sans, fontSize: 30, fontWeight: 600, color: accent, textAlign: "center", letterSpacing: 4, marginBottom: 20 }}>GHI NHỚ</div>
      <div style={{ fontFamily: FONT.sans, fontSize: 56, fontWeight: 800, color: C.text, textAlign: "center", lineHeight: 1.3, textWrap: "balance" }}>{text}</div>
      {sub && <Reveal delay={0.6}><div style={{ marginTop: 24, fontFamily: FONT.sans, fontSize: 40, color: C.muted, textAlign: "center" }}>{sub}</div></Reveal>}
    </Card>
    <Source text={source} />
  </Reveal>
);
