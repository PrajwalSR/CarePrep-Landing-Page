import clsx from "clsx";
import Image from "next/image";
import { FadeUp } from "@/components/motion/FadeUp";
import { WordReveal } from "@/components/motion/WordReveal";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { careprepUrls, signupLabel } from "@/lib/site";
import s from "./final-cta.module.css";

/** `fit`: on the landing page the section fills one screen on desktop. */
export function FinalCta({ fit = false }: { fit?: boolean }) {
  return (
    <section className={fit ? "fit-section fit-section--last" : "page-section"} id="final-cta">
      <Container className={fit ? "fit-section__container" : undefined}>
        <FadeUp className={clsx(fit && `${s.fill} fit-section__fill`)}>
          <div className={s.card}>
            <Image
              src="/images/alvarez-room-visit.webp"
              alt="Mr. Alvarez looks up from his hospital bed as a nursing student enters."
              fill
              sizes="(max-width: 767px) 100vw, (max-width: 1279px) 100vw, 1200px"
              className={s.photo}
            />
            <div className={s.content}>
              <WordReveal className={s.title}>Make your mistakes here first.</WordReveal>
              <p className="type-body-lg">
                Your first case is free and takes about 15 minutes. Mr. Alvarez is waiting in Room 412.
              </p>
              <Button href={careprepUrls.signup}>{signupLabel}</Button>
            </div>
          </div>
        </FadeUp>
      </Container>
    </section>
  );
}
