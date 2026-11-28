import { WordReveal } from "@/components/motion/WordReveal";
import { Container } from "@/components/ui/Container";
import { planMatrix, plans } from "@/features/offers/data";
import s from "./plan-comparison.module.css";

export function PlanComparison() {
  return (
    <section className="page-section">
      <Container>
        <WordReveal className={s.title}>Compare plans</WordReveal>
        <div className={`${s.table} card-lift`}>
          <table>
            <caption className="sr-only">Compare Free, Pro and Schools plans</caption>
            <thead>
              <tr>
                <th scope="col">Feature</th>
                {plans.map((plan) => (
                  <th scope="col" key={plan.id}>
                    {plan.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {planMatrix.map(({ label, values }) => (
                <tr key={label}>
                  <th scope="row">{label}</th>
                  {plans.map((plan) => (
                    <td key={plan.id}>{values[plan.id]}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className={s.cards}>
          {plans.map((plan) => (
            <div key={plan.id} className="card-lift">
              <h3 className="type-h3">{plan.name}</h3>
              <dl>
                {planMatrix.map((row) => (
                  <div key={row.label}>
                    <dt>{row.label}</dt>
                    <dd>{row.values[plan.id]}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
