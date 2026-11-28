import { Quote } from "lucide-react";
import Image from "next/image";
import { FadeUp } from "@/components/motion/FadeUp";
import { Stagger } from "@/components/motion/Stagger";
import { WordReveal } from "@/components/motion/WordReveal";
import { Container } from "@/components/ui/Container";
import s from "./reviews-section.module.css";

const reviews = [
  {
    text: "Talking to a patient instead of clicking answers is what made it click.",
    name: "Jordan",
    program: "ADN program",
    portrait: "/images/profiles/student-2.webp",
  },
  {
    text: "I finally understood why I’d prioritize airway over pain.",
    name: "Casey",
    program: "BSN, year 3",
    portrait: "/images/profiles/student-1.webp",
  },
  {
    text: "I replayed the same case three times and asked better questions each time.",
    name: "Avery",
    program: "Accelerated BSN",
    portrait: "/images/profiles/student-3.webp",
  },
] as const;

export function ReviewsSection() {
  return (
    <section id="student-stories" className="fit-section fit-section--natural">
      <Container className="fit-section__container">
        <div className="section-header">
          <WordReveal className={s.title}>Students practicing before their first real shift.</WordReveal>
        </div>
        <Stagger className={s.grid}>
          {reviews.map(({ text, name, program, portrait }) => (
            <FadeUp key={text}>
              <figure className={`${s.card} card-lift`}>
                <span className="icon-badge" aria-hidden="true">
                  <Quote size={20} strokeWidth={1.75} />
                </span>
                <blockquote>“{text}”</blockquote>
                <figcaption>
                  <Image className={s.avatar} src={portrait} width={44} height={44} alt="" />
                  <span>
                    {name}
                    <small>{program}</small>
                  </span>
                </figcaption>
              </figure>
            </FadeUp>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
