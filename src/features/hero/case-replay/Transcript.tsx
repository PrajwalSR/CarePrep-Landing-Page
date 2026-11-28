import { handoff, missed, openingLine, practiceNext, questions, report, vitals } from "./alvarez-case";

const monitorReadings = vitals
  .map(({ label, unit, baseline, bedside }) => {
    const reading = `${label.toLowerCase()} ${bedside} ${unit}`;
    return baseline === bedside ? reading : `${reading} (was ${baseline})`;
  })
  .join(", ");

/** The whole replay as text, for screen readers. */
export function Transcript() {
  return (
    <div className="sr-only">
      <h3>Night shift handoff, 07:00</h3>
      <dl>
        {handoff.map(([name, text]) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>
      <h3>At the bedside, 07:05</h3>
      <p>Monitor: {monitorReadings}.</p>
      <ol>
        <li>Mr. Alvarez: {openingLine}</li>
        {questions.map((question) => (
          <li key={question.id}>
            Student: {question.prompt} Mr. Alvarez: {question.answer}
          </li>
        ))}
        <li>Student’s report to the charge nurse: {report}</li>
      </ol>
      <h3>Debrief</h3>
      <ul>
        {questions.map((question) => (
          <li key={question.id}>Caught: {question.reflection}</li>
        ))}
        <li>Missed: {missed}</li>
        <li>Practice next: {practiceNext}</li>
      </ul>
    </div>
  );
}
