import clsx from "clsx";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonVariant = "primary" | "secondary" | "on-dark";

type ButtonProps = {
  children: ReactNode;
  variant?: ButtonVariant;
} & ((AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) | ButtonHTMLAttributes<HTMLButtonElement>);

/** Pill button: the label, then a round badge with an arrow. */
export function Button({ children, variant = "primary", className, ...props }: ButtonProps) {
  const classes = clsx("button", `button--${variant}`, className);
  const content = (
    <>
      <span>{children}</span>
      <span className="button__badge" aria-hidden="true">
        <ArrowRight size={16} strokeWidth={2} />
      </span>
    </>
  );

  if ("href" in props) {
    if (props.href.startsWith("/")) {
      return (
        <Link {...props} className={classes}>
          {content}
        </Link>
      );
    }
    return (
      <a {...props} className={classes}>
        {content}
      </a>
    );
  }
  return (
    <button type="button" {...props} className={classes}>
      {content}
    </button>
  );
}
