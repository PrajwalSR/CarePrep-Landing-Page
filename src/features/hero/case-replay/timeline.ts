import { chartNotes, openingLine, questions, report } from "./alvarez-case";

/**
 * The hero replay is a pure function of elapsed time (ms). Every visible state,
 * from typed characters to monitor values, is derived from one number, so
 * pausing, jumping to a stage and replaying never need to unwind anything.
 */

const TYPE_MS = 20;

export type ChatItem =
  | { key: string; kind: "patient" | "student"; text: string; at: number }
  | { key: string; kind: "dots"; at: number; until: number }
  | { key: string; kind: "divider"; text: string; at: number };

type Typing = { start: number; end: number; text: string };
type Note = { key: string; cue: string; note: string; at: number };

const BEDSIDE_AT = 1100;
const MONITOR_AT = BEDSIDE_AT + 700;

const chat: ChatItem[] = [
  { key: "opening-dots", kind: "dots", at: BEDSIDE_AT, until: MONITOR_AT },
  { key: "opening", kind: "patient", text: openingLine, at: MONITOR_AT },
];
const typing: Typing[] = [];
const notes: Note[] = [
  { key: "night", ...chartNotes.night, at: 0 },
  { key: "bedside", ...chartNotes.bedside, at: MONITOR_AT + 500 },
];

function typeAndSend(key: string, text: string, start: number) {
  const end = start + text.length * TYPE_MS;
  typing.push({ start, end, text });
  const sent = end + 150;
  chat.push({ key, kind: "student", text, at: sent });
  return sent;
}

let cursor = MONITOR_AT + 2000;
for (const question of questions) {
  const sent = typeAndSend(`${question.id}-prompt`, question.prompt, cursor);
  const answered = sent + 950;
  chat.push({ key: `${question.id}-dots`, kind: "dots", at: sent + 250, until: answered });
  chat.push({ key: `${question.id}-answer`, kind: "patient", text: question.answer, at: answered });
  notes.push({ key: question.id, cue: question.cue, note: question.note, at: answered + 500 });
  cursor = answered + 2000;
}
chat.push({ key: "report-divider", kind: "divider", text: "Report to the charge nurse", at: cursor });
const reportSent = typeAndSend("report", report, cursor + 500);

const DEBRIEF_AT = reportSent + 2600;

/** The debrief holds for 5 s, then the replay loops back to the handoff. */
export const LOOP_AT = DEBRIEF_AT + 5000;
/** With reduced motion the bedside stage is shown fully rendered and static. */
export const BEDSIDE_COMPLETE = DEBRIEF_AT - 1;

function stageAt(t: number) {
  return t >= DEBRIEF_AT ? 2 : t >= BEDSIDE_AT ? 1 : 0;
}

export function frameAt(t: number) {
  const typed = typing.find((item) => t >= item.start && t < item.end + 150);
  return {
    stage: stageAt(t),
    clock: t >= BEDSIDE_AT ? "07:05" : "07:00",
    chat: chat.filter((item) => item.at <= t && (item.kind !== "dots" || t < item.until)),
    input: typed ? typed.text.slice(0, Math.floor((t - typed.start) / TYPE_MS)) : "",
    bedsideVitals: t >= MONITOR_AT,
    notes: notes.filter((note) => note.at <= t),
  };
}
