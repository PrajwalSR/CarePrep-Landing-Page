"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { careprepUrls, signupLabel } from "@/lib/site";
import s from "./sticky-cta.module.css";

/** Phone-only sign-up bar, shown between the hero and the final call to action. */
export function StickyCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("hero");
    const finalCta = document.getElementById("final-cta");
    if (!hero || !finalCta) return;
    let pastHero = false;
    let beforeFinalCta = true;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === hero) pastHero = !entry.isIntersecting && entry.boundingClientRect.bottom <= 0;
        else beforeFinalCta = !entry.isIntersecting && entry.boundingClientRect.top > 0;
      }
      setVisible(pastHero && beforeFinalCta);
    });
    observer.observe(hero);
    observer.observe(finalCta);
    return () => observer.disconnect();
  }, []);

  if (!visible) return null;
  return (
    <div className={s.bar} data-sticky-cta>
      <Button href={careprepUrls.signup}>{signupLabel}</Button>
    </div>
  );
}
