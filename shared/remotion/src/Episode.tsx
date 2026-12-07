import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import { BOTTOM, C, CX, CONTENT_W, FONT, MONO, SERIES_ACCENT, TOP, W } from "./theme";
import { Layout, Spec, Vo } from "./types";
import { timed } from "./captions";
import { CodeLayout } from "./layouts/CodeLayout";
import { StatementLayout } from "./layouts/StatementLayout";
import { CompareLayout } from "./layouts/CompareLayout";
import { TakeawayLayout } from "./layouts/TakeawayLayout";
import { Reveal } from "./layouts/common";

export type EpisodeProps = { spec: Spec; vo: Vo; audio: string };
export const TAIL = 1.2; // giây giữ khung sau câu outro

const Body: React.FC<{ l: Layout; accent: string }> = ({ l, accent }) => {
  switch (l.layout) {
    case "code": return <CodeLayout {...l} accent={accent} />;
    case "statement": return <StatementLayout {...l} accent={accent} />;
    case "compare": return <CompareLayout {...l} />;
    case "takeaway": return <TakeawayLayout {...l} accent={accent} />;
  }
};

const Captions: React.FC<{ vo: Vo }> = ({ vo }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const cur = vo.beats.filter((b) => b.kind !== "outro").flatMap((b) => timed(b.text, b.start, b.duration)).find((c) => t >= c.start && t < c.end);
  if (!cur) return null;
  return (
    <div style={{ position: "absolute", left: CX - CONTENT_W / 2, width: CONTENT_W, top: BOTTOM - 190, height: 170, display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
      <div style={{ fontFamily: FONT.sans, fontSize: 40, fontWeight: 600, color: C.text, textAlign: "center", lineHeight: 1.3, whiteSpace: "pre-line", textShadow: "0 2px 8px #000" }}>{cur.text}</div>
    </div>
  );
};

export const Episode: React.FC<EpisodeProps> = ({ spec, vo, audio }) => {
  const { fps, durationInFrames } = useVideoConfig();
  const accent = SERIES_ACCENT[spec.series] ?? C.accent;
  const outro = vo.beats.find((b) => b.kind === "outro");
  // mỗi layout kéo dài từ nhịp của nó tới nhịp có layout kế tiếp (hoặc tới outro)
  const keyed = vo.beats.filter((b) => spec.beats[String(b.beat)]);
  const end = outro ? outro.start : vo.total;
  const segs = keyed.map((b, i) => ({ l: spec.beats[String(b.beat)], from: b.start, to: i + 1 < keyed.length ? keyed[i + 1].start : end }));

  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <Audio src={audio} />
      {/* tiêu đề cố định */}
      <div style={{ position: "absolute", top: TOP, left: CX - CONTENT_W / 2, width: CONTENT_W, textAlign: "center" }}>
        <div style={{ display: "inline-block", padding: "8px 22px", borderRadius: 999, background: accent, color: C.bg, ...MONO, fontWeight: 700, fontSize: 30 }}>{spec.series} · {spec.number}</div>
        <div style={{ marginTop: 22, fontFamily: FONT.sans, fontWeight: 800, fontSize: 58, color: C.text, lineHeight: 1.2 }}>{spec.title}</div>
      </div>
      {/* thẻ chính */}
      {segs.map((s, i) => (
        <Sequence key={i} name={`beat ${i + 1}: ${s.l.layout}`} from={Math.round(s.from * fps)} durationInFrames={Math.round((s.to - s.from) * fps)} layout="none">
          <div style={{ position: "absolute", top: 500, left: CX - CONTENT_W / 2, width: CONTENT_W, height: BOTTOM - 210 - 500, display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <Body l={s.l} accent={accent} />
          </div>
        </Sequence>
      ))}
      {outro && (
        <Sequence name="outro" from={Math.round(outro.start * fps)} durationInFrames={durationInFrames - Math.round(outro.start * fps)} layout="none">
          <div style={{ position: "absolute", top: 500, left: CX - CONTENT_W / 2, width: CONTENT_W, height: BOTTOM - 210 - 500, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }}>
            <Reveal><div style={{ fontFamily: FONT.sans, fontSize: 60, fontWeight: 800, color: accent, textAlign: "center", lineHeight: 1.3, textWrap: "balance" }}>{outro.text}</div></Reveal>
          </div>
          <div style={{ position: "absolute", top: BOTTOM - 120, left: 0, width: W, textAlign: "center", fontFamily: FONT.sans, fontSize: 28, color: C.muted }}>{spec.tts_note}</div>
        </Sequence>
      )}
      <Captions vo={vo} />
    </AbsoluteFill>
  );
};
