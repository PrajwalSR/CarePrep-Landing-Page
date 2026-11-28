import Link from "next/link";
import type { AnchorHTMLAttributes } from "react";

/** Internal paths use the Next.js router; external URLs are plain links. */
export function SiteLink({ href, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  return href.startsWith("/") ? <Link href={href} {...props} /> : <a href={href} {...props} />;
}
