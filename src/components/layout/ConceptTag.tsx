import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { conceptAuthor } from "@/lib/site";

export function ConceptTag() {
  return (
    <Link
      href="/case-study"
      className="concept-tag"
      aria-label={`Redesign concept by ${conceptAuthor}, not affiliated with CarePrep. Read the case study.`}
    >
      <span>
        <strong>Redesign concept by {conceptAuthor}</strong>
        <span className="concept-tag__note">not affiliated with CarePrep</span>
      </span>
      <ArrowRight size={14} aria-hidden="true" />
    </Link>
  );
}
