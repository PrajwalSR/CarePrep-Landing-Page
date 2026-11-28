import { FadeUp } from "@/components/motion/FadeUp";
import { WordReveal } from "@/components/motion/WordReveal";
import { Container } from "@/components/ui/Container";
import { homeFaq } from "@/features/offers/data";
import { Faq } from "@/features/offers/Faq";
import s from "./faq-section.module.css";

export function FaqSection() {
  return (
    <section id="faq" className="fit-section fit-section--natural">
      <Container className="fit-section__container">
        <div className="section-header">
          <WordReveal>Questions before you start.</WordReveal>
        </div>
        <FadeUp>
          <Faq items={homeFaq} />
          <p className={s.disclaimer}>
            CarePrep is not affiliated with NCSBN. NCLEX® and NGN are trademarks of their respective owners. For
            educational practice only.
          </p>
        </FadeUp>
      </Container>
    </section>
  );
}
