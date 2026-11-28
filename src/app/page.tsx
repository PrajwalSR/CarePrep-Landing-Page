import { Hero } from "@/features/hero/Hero";
import { FaqSection } from "@/features/home/FaqSection";
import { FeedbackSection } from "@/features/home/FeedbackSection";
import { PricingSection } from "@/features/home/PricingSection";
import { QuestionBankSection } from "@/features/home/QuestionBankSection";
import { ReviewsSection } from "@/features/home/ReviewsSection";
import { StickyCta } from "@/features/home/StickyCta";
import { TrustSection } from "@/features/home/TrustSection";
import { FinalCta } from "@/features/offers/FinalCta";

export default function Home() {
  return (
    <main>
      <Hero />
      <QuestionBankSection />
      <FeedbackSection />
      <TrustSection />
      <ReviewsSection />
      <PricingSection />
      <FaqSection />
      <FinalCta fit />
      <StickyCta />
    </main>
  );
}
