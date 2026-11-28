import { Stethoscope } from "lucide-react";
import Image from "next/image";
import { WordReveal } from "@/components/motion/WordReveal";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { careprepUrls, signupLabel } from "@/lib/site";
import { CaseReplay } from "./case-replay/CaseReplay";
import { TrustStrip } from "./TrustStrip";
import styles from "./hero.module.css";

export function Hero() {
  return (
    <>
      <section id="hero" className={styles.hero}>
        <div className={styles.backdrop}>
          <div className={styles.heroPhoto}>
            <Image
              src="/images/hospital-room.webp"
              alt="An empty hospital room with a made bed, bedside monitor and visitor chair."
              fill
              sizes="100vw"
              preload
              fetchPriority="high"
            />
          </div>
        </div>
        <Container className={styles.content}>
          <div className={styles.intro}>
            <span className={styles.descriptor}>
              <Stethoscope aria-hidden="true" size={16} strokeWidth={1.75} />
              AI patient simulation for nursing students
            </span>
            <WordReveal as="h1">The safest place to make clinical mistakes.</WordReveal>
            <p className={`type-body-lg ${styles.sub}`}>
              Talk with a simulated patient, chart your findings, and get feedback on your decisions before your first
              clinical shift.
            </p>
            <Button href={careprepUrls.signup}>{signupLabel}</Button>
          </div>
          <CaseReplay />
        </Container>
      </section>
      <TrustStrip />
    </>
  );
}
