import { ChartScatter, Eye, Lightbulb, ListOrdered, Phone, RefreshCw, type LucideIcon } from "lucide-react";
import { FadeUp } from "@/components/motion/FadeUp";
import { Stagger } from "@/components/motion/Stagger";
import { WordReveal } from "@/components/motion/WordReveal";
import { Container } from "@/components/ui/Container";
import { ScoreBar } from "./ScoreBar";
import s from "./feedback-section.module.css";

const steps: { icon: LucideIcon; title: string; score: number; text: string }[] = [
  { icon: Eye, title: "Recognize cues", score: 92, text: "You noticed the new breathlessness and the drop in oxygen." },
  {
    icon: ChartScatter,
    title: "Analyze cues",
    score: 55,
    text: "You didn't compare his reading with the one at handoff.",
  },
  {
    icon: ListOrdered,
    title: "Prioritize hypotheses",
    score: 85,
    text: "You put his breathing ahead of his hip pain.",
  },
  { icon: Lightbulb, title: "Generate solutions", score: 80, text: "You chose to escalate instead of waiting." },
  { icon: Phone, title: "Take action", score: 64, text: "Your report left out when the symptoms started." },
  { icon: RefreshCw, title: "Evaluate outcomes", score: 90, text: "You planned to recheck his oxygen after the call." },
];

const overall = Math.round(steps.reduce((sum, step) => sum + step.score, 0) / steps.length);

export function FeedbackSection() {
  return (
    <FadeUp as="section" className={s.block}>
      <Container className={s.inner}>
        <div className="section-header">
          <WordReveal className={`${s.title} fit-line`} breakAfter={4}>
            Feedback on how you think, not just what you picked.
          </WordReveal>
          <p className={`type-lede ${s.lede}`}>
            Every decision scored against the six clinical judgment steps, with the reasoning and what to practice next.
          </p>
        </div>
        <p className={s.caption}>Mr. Alvarez · Post-op dyspnea · {overall}% overall</p>
        <Stagger as="ol" className={s.grid}>
          {steps.map(({ icon: Icon, title, score, text }, index) => {
            const tone = score >= 80 ? "high" : "low";
            return (
              <FadeUp as="li" key={title} className={s.cell}>
                <div className={s.card}>
                  <div className={s.top}>
                    <span className="icon-badge icon-badge--on-dark" aria-hidden="true">
                      <Icon size={20} strokeWidth={1.75} />
                    </span>
                    <span className={s.number}>{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <div className={s.bottom}>
                    <div className={s.titleRow}>
                      <h3>{title}</h3>
                      <span className={s.score} data-tone={tone}>
                        {score}%
                      </span>
                    </div>
                    <ScoreBar score={score} tone={tone} />
                    <p className={s.text}>{text}</p>
                  </div>
                </div>
              </FadeUp>
            );
          })}
        </Stagger>
      </Container>
    </FadeUp>
  );
}
