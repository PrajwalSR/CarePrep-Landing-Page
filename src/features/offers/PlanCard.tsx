import clsx from "clsx";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { Plan } from "./data";
import s from "./plan-card.module.css";

export function PlanCard({ plan, className }: { plan: Plan; className?: string }) {
  return (
    <article
      className={clsx(s.plan, "card-lift", className)}
      data-featured={plan.featured || undefined}
      id={plan.anchor}
    >
      <h3 className={s.name}>{plan.name}</h3>
      <div>
        <p className={s.price}>
          {plan.price}
          {plan.interval && <span> {plan.interval}</span>}
        </p>
        {plan.sub && <p className={s.sub}>{plan.sub}</p>}
      </div>
      <ul className={s.features}>
        {plan.features.map((feature) => (
          <li key={feature}>
            <Check size={16} aria-hidden="true" />
            {feature}
          </li>
        ))}
      </ul>
      <div className={s.foot}>
        {plan.note && <p className={plan.featured ? s.foundingNote : s.note}>{plan.note}</p>}
        <Button href={plan.href} variant={plan.variant} title={plan.hint}>
          {plan.action}
        </Button>
      </div>
    </article>
  );
}
