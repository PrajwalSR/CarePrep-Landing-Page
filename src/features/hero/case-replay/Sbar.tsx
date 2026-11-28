import clsx from "clsx";
import { handoff } from "./alvarez-case";
import s from "./case-replay.module.css";

export function Sbar({ compact }: { compact?: boolean }) {
  return (
    <dl className={clsx(s.sbar, compact && s.sbarCompact)}>
      {handoff.map(([name, text]) => (
        <div key={name}>
          <dt>
            <span className={s.letter}>{name[0]}</span>
            {name}
          </dt>
          <dd>{text}</dd>
        </div>
      ))}
    </dl>
  );
}
