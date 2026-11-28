import { FadeUp } from "@/components/motion/FadeUp";
import { Stagger } from "@/components/motion/Stagger";
import { WordReveal } from "@/components/motion/WordReveal";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { betaPricing, foundingOffer, plans, pricingFaq } from "@/features/offers/data";
import { Faq } from "@/features/offers/Faq";
import { FinalCta } from "@/features/offers/FinalCta";
import { PlanCard } from "@/features/offers/PlanCard";
import { careprepUrls } from "@/lib/site";
import { PlanComparison } from "./PlanComparison";
import s from "./pricing-page.module.css";

export function PricingPage() {
  return (
    <main>
      <section className={s.intro}>
        <Container>
          <div className={s.heading}>
            <WordReveal as="h1">Simple pricing. Serious practice.</WordReveal>
            <p className="type-body-lg">{betaPricing}</p>
          </div>
          <div className={s.founding}>
            <div>
              <h2 className="type-h3">Founding Member</h2>
              <p>{foundingOffer}</p>
            </div>
            <Button href={careprepUrls.pricing} variant="on-dark">
              Check availability
            </Button>
          </div>
          <Stagger className={s.plans}>
            {plans.map((plan) => (
              <FadeUp key={plan.id}>
                <PlanCard plan={plan} />
              </FadeUp>
            ))}
          </Stagger>
        </Container>
      </section>
      <PlanComparison />
      <section id="faq" className="page-section">
        <Container className={s.faqLayout}>
          <WordReveal>Pricing questions</WordReveal>
          <Faq items={pricingFaq} />
        </Container>
      </section>
      <FinalCta />
    </main>
  );
}
