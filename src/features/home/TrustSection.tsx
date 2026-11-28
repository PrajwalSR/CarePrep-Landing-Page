import { CircleCheck, FileText, ListChecks, LockKeyhole, Stethoscope, type LucideIcon } from "lucide-react";
import Image from "next/image";
import { ClipReveal } from "@/components/motion/ClipReveal";
import { FadeUp } from "@/components/motion/FadeUp";
import { Stagger } from "@/components/motion/Stagger";
import { WordReveal } from "@/components/motion/WordReveal";
import { Container } from "@/components/ui/Container";
import s from "./trust-section.module.css";

const checks = [
  "History matches the clinical picture",
  "Vital signs fit the condition",
  "Rationale checked for each decision",
  "Mapped to the six judgment steps",
];

const cards: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: FileText,
    title: "A written clinical picture",
    text: "The AI follows the history, vital signs and clinical course written for each patient.",
  },
  {
    icon: Stethoscope,
    title: "Reviewed by nurses",
    text: "Practicing RNs and nurse educators check every case and rationale.",
  },
  {
    icon: ListChecks,
    title: "Mapped to clinical judgment",
    text: "Every decision point ties to one of the six NCSBN judgment steps.",
  },
  {
    icon: LockKeyhole,
    title: "Private to you",
    text: "Private and secure by design, as described in CarePrep's privacy policy.",
  },
];

export function TrustSection() {
  return (
    <section id="case-review" className="fit-section">
      <Container className="fit-section__container">
        <div className="section-header">
          <WordReveal className={`${s.title} fit-line`} breakAfter={3}>
            AI plays the patient. Nurses decide what a safe answer looks like.
          </WordReveal>
          <FadeUp as="p" className={`type-lede ${s.lede}`}>
            Every case follows a written clinical picture and is checked by nurses before students see it.
          </FadeUp>
        </div>
        <div className={`${s.row} fit-section__fill`}>
          <div className={s.photoColumn}>
            <ClipReveal className={s.photoFrame}>
              <Image
                src="/images/nurse-case-review.webp"
                alt="A nurse educator marks a printed teaching case with a pen at her desk."
                fill
                sizes="(max-width: 1099px) 100vw, (max-width: 1279px) 75vw, 900px"
                className={s.photo}
              />
            </ClipReveal>
            <Stagger className={s.review} rise="line" delay={0.75} gap={0.12}>
              <div className={s.reviewHead}>
                <p>Case review · Post-op dyspnea</p>
                <FadeUp as="span" className={s.approved} rise="line" delay={1.35}>
                  Approved
                </FadeUp>
              </div>
              <ul className={s.checks}>
                {checks.map((item) => (
                  <FadeUp as="li" key={item} rise="line">
                    <CircleCheck size={18} strokeWidth={1.9} aria-hidden="true" />
                    {item}
                  </FadeUp>
                ))}
              </ul>
              <p className={s.reviewFoot}>Reviewed by a practicing RN</p>
            </Stagger>
          </div>
          <Stagger as="ul" className={s.cards}>
            {cards.map(({ icon: Icon, title, text }) => (
              <FadeUp as="li" key={title} className={s.cell}>
                <div className={`${s.card} card-lift`}>
                  <span className={`icon-badge ${s.badge}`} aria-hidden="true">
                    <Icon size={20} strokeWidth={1.75} />
                  </span>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </div>
              </FadeUp>
            ))}
          </Stagger>
        </div>
      </Container>
    </section>
  );
}
