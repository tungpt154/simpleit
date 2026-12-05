import React from "react";
import { C, FONT, MONO } from "../theme";
import { Card, Reveal, Source } from "./common";

type Side = { label: string; lines: string[]; bad?: boolean };

/** Hai khối xếp dọc (khung 720px quá hẹp cho hai cột code). Sai: ✗ + màu danger; đúng: ✓ + success — không chỉ dựa vào màu. */
const Panel: React.FC<{ s: Side; delay: number }> = ({ s, delay }) => (
  <Reveal delay={delay} style={{ marginBottom: 28 }}>
    <Card accent={s.bad ? C.danger : C.success}>
      <div style={{ fontFamily: FONT.sans, fontSize: 38, fontWeight: 600, color: s.bad ? C.danger : C.success, marginBottom: 18 }}>
        {s.bad ? "✗ " : "✓ "}{s.label}
      </div>
      {s.lines.map((l, i) => <div key={i} style={{ ...MONO, fontSize: 34, lineHeight: 1.45, color: C.text, whiteSpace: "pre-wrap", wordBreak: "break-all" }}>{l}</div>)}
    </Card>
  </Reveal>
);

export const CompareLayout: React.FC<{ left: Side; right: Side; rightAt?: number; source?: string }> = ({ left, right, rightAt = 0.8, source }) => (
  <div>
    <Panel s={left} delay={0} />
    <Panel s={right} delay={rightAt} />
    <Source text={source} />
  </div>
);
