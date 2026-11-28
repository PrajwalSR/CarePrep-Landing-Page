export const handoff = [
  ["Situation", "Day one after a right hip replacement. Mr. Alvarez is awake and expecting his daughter this morning."],
  ["Background", "History of hypertension and type 2 diabetes. He used nasal oxygen overnight."],
  ["Assessment", "At handoff, he was resting comfortably. His hip pain was 4 out of 10."],
  ["Recommendation", "Check how he feels this morning. Physical therapy is on the schedule for 10:00."],
] as const;

export const openingLine = "I feel short of breath, and my chest is tight. Is that normal after surgery?";

export const chartNotes = {
  night: { cue: "Night shift", note: "Hip pain 4/10 at rest. Nasal oxygen in place overnight." },
  bedside: { cue: "Bedside", note: "Mr. Alvarez reports shortness of breath and chest tightness." },
} as const;

export const questions = [
  {
    id: "onset",
    prompt: "When did your breathing start to feel different?",
    answer: "Just a few minutes ago, when I sat up.",
    cue: "Timing of breathlessness",
    note: "Breathlessness began a few minutes ago when he sat up.",
    reflection: "You established that the breathing difficulty was new since handoff.",
  },
  {
    id: "tightness",
    prompt: "What does the tightness in your chest feel like?",
    answer: "Like something heavy is sitting here. About a six out of ten. It feels different from the ache in my hip.",
    cue: "Chest discomfort",
    note: "Describes a heavy feeling in the chest, 6 out of 10, distinct from hip pain.",
    reflection: "You distinguished his new chest discomfort from the hip pain documented overnight.",
  },
] as const;

/** The student's report to the charge nurse. */
export const report = "New breathlessness and chest tightness. SpO₂ fell from 94% to 91%.";

/** What the replayed student never asked about: the calf soreness he has not mentioned. */
export const missed = "Try an open question about other changes. He has a new symptom he hasn’t mentioned yet.";

export const vitals = [
  {
    label: "Heart rate",
    short: "HR",
    unit: "bpm",
    baseline: 96,
    bedside: 118,
    tone: { baseline: "surface", bedside: "monitor-red" },
  },
  {
    label: "Oxygen saturation",
    short: "SpO₂",
    unit: "%",
    baseline: 94,
    bedside: 91,
    tone: { baseline: "monitor-green", bedside: "monitor-amber" },
  },
  {
    label: "Respiratory rate",
    short: "RR",
    unit: "/min",
    baseline: 18,
    bedside: 24,
    tone: { baseline: "surface", bedside: "monitor-red" },
  },
  {
    label: "Blood pressure",
    short: "BP",
    unit: "mmHg",
    baseline: "142/88",
    bedside: "142/88",
    tone: { baseline: "surface", bedside: "surface" },
  },
] as const;

/** The judgment step the debrief suggests practicing next. */
export const practiceNext = "Analyze cues";
