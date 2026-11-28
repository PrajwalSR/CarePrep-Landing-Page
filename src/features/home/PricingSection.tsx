import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { FadeUp } from "@/components/motion/FadeUp";
import { Stagger } from "@/components/motion/Stagger";
import { WordReveal } from "@/components/motion/WordReveal";
import { Container } from "@/components/ui/Container";
import { betaPricing, plans } from "@/features/offers/data";
import { PlanCard } from "@/features/offers/PlanCard";
import s from "./pricing-section.module.css";

export function PricingSection() {
  return (
    <section id="pricing" className="fit-section">
      <Container className="fit-section__container">
        <div className="section-header">
          <WordReveal>Start free. Upgrade when you&apos;re ready.</WordReveal>
          <div className={s.subRow}>
            <p className="type-lede">{betaPricing}</p>
            <Link href="/pricing" className={s.fullPricingLink}>
              See full pricing <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <Stagger className={`${s.plans} fit-section__fill`}>
          {plans.map((plan) => (
            <FadeUp key={plan.id}>
              <PlanCard plan={plan} className={s.plan} />
            </FadeUp>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
