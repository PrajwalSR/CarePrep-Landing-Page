import { ClipboardList, ListChecks, LockKeyhole, UserCheck, type LucideIcon } from "lucide-react";
import { FadeUp } from "@/components/motion/FadeUp";
import { Stagger } from "@/components/motion/Stagger";
import { Container } from "@/components/ui/Container";
import styles from "./trust-strip.module.css";

const claims: [LucideIcon, string][] = [
  [UserCheck, "Reviewed by practicing RNs and nurse educators"],
  [ListChecks, "Built on the NCSBN clinical judgment model"],
  [ClipboardList, "Real handoff sheet workflow"],
  [LockKeyhole, "Private and secure by design"],
];

export function TrustStrip() {
  return (
    <div className={styles.strip}>
      <Container>
        <Stagger as="ul">
          {claims.map(([Icon, claim]) => (
            <FadeUp as="li" key={claim} rise="line">
              <Icon size={16} strokeWidth={1.75} aria-hidden="true" />
              {claim}
            </FadeUp>
          ))}
        </Stagger>
      </Container>
    </div>
  );
}
