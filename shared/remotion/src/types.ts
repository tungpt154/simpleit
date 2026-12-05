// Dữ liệu một tập: episodes/<id>/video/beats.json (hình) + assets/audio/vo.vi/vo.json (thời gian, do render.py sinh).
export type VoBeat = { beat: number; kind?: "outro"; text: string; start: number; duration: number };
export type Vo = { voice: string; total: number; beats: VoBeat[] };

export type CodeLine = { code: string; out?: boolean; at?: number; hl?: boolean; bad?: boolean };
export type Layout =
  | { layout: "code"; title?: string; lines: CodeLine[]; note?: string; noteMono?: boolean; source?: string }
  | { layout: "statement"; big: string; mono?: boolean; marks?: string[]; sub?: string; at?: number; source?: string }
  | { layout: "compare"; left: { label: string; lines: string[]; bad?: boolean }; right: { label: string; lines: string[]; bad?: boolean }; rightAt?: number; source?: string }
  | { layout: "takeaway"; text: string; sub?: string; source?: string };

export type Spec = {
  series: string; number: string; title: string;
  tts_note: string;            // nhãn TTS trên màn hình ở outro
  beats: Record<string, Layout>; // khoá = số nhịp trong vo.json; nhịp không có khoá giữ hình của nhịp trước
};
