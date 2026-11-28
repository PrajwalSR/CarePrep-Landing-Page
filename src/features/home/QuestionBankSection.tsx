import Image from "next/image";
import { ClipReveal } from "@/components/motion/ClipReveal";
import { FadeUp } from "@/components/motion/FadeUp";
import { Stagger } from "@/components/motion/Stagger";
import { WordReveal } from "@/components/motion/WordReveal";
import { ChatBubble } from "@/components/product/ChatBubble";
import { Chip } from "@/components/ui/Chip";
import { Container } from "@/components/ui/Container";
import s from "./question-bank-section.module.css";

const options = ["A. Weigh the client", "B. Assess lung sounds", "C. Encourage oral fluids", "D. Document the finding"];

export function QuestionBankSection() {
  return (
    <section id="question-bank" className="fit-section">
      <Container className="fit-section__container">
        <div className="section-header">
          <WordReveal className={s.title}>
            Question banks test recall. Patients don&apos;t come with four options.
          </WordReveal>
          <FadeUp as="p" className={`type-lede ${s.lede}`}>
            In CarePrep you talk to a patient, watch what changes and decide what to do next.
          </FadeUp>
        </div>
        <Stagger className={`${s.grid} fit-section__fill`}>
          <FadeUp className={s.cardCell}>
            <div className={`${s.questionCard} card-lift`}>
              <p className={s.label}>Question bank</p>
              <p className={s.questionText}>
                A client with heart failure says he needed three pillows to sleep last night. Which action should the
                nurse take first?
              </p>
              <ul className={s.options}>
                {options.map((option) => (
                  <li key={option}>{option}</li>
                ))}
              </ul>
              <p className={s.questionEnd}>You pick B. You move on. Nothing happens to the patient.</p>
            </div>
          </FadeUp>
          <FadeUp className={s.photoStage}>
            <ClipReveal className={s.photoFrame}>
              <Image
                src="/images/question-bank-bedside.webp"
                alt="A nursing student with a clipboard listens to a patient at his bedside."
                fill
                sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 600px"
                className={s.photo}
              />
            </ClipReveal>
            <p className={`${s.label} ${s.photoLabel}`}>CarePrep</p>
            <div className={s.chatCard}>
              <ChatBubble speaker="patient">
                I couldn&apos;t lie flat last night. I had to sleep sitting up on three pillows.
              </ChatBubble>
              <ChatBubble speaker="student">Has anything else changed this week?</ChatBubble>
              <ChatBubble speaker="patient">My shoes feel tight, and I get winded walking to the bathroom.</ChatBubble>
              <div className={s.chips}>
                <Chip tone="alert">Weight +2.4 kg in 3 days</Chip>
                <Chip tone="warn">Sleeps on 3 pillows</Chip>
              </div>
            </div>
          </FadeUp>
        </Stagger>
      </Container>
    </section>
  );
}
