import type { CSSProperties } from "react";
import { vitals } from "./alvarez-case";
import { RollingNumber } from "./RollingNumber";

export function Readings({ bedside, instant, className }: { bedside: boolean; instant: boolean; className: string }) {
  const phase = bedside ? "bedside" : "baseline";
  return (
    <dl className={className}>
      {vitals.map((vital) => (
        <div key={vital.short}>
          <dt>{vital.short}</dt>
          <dd style={{ "--tone": `var(--color-${vital.tone[phase]})` } as CSSProperties}>
            <RollingNumber value={vital[phase]} instant={instant} />
            <small>{vital.unit}</small>
          </dd>
        </div>
      ))}
    </dl>
  );
}
