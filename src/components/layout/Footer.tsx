import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { conceptAuthor, footerGroups } from "@/lib/site";
import { Brand } from "./Brand";
import { SiteLink } from "./SiteLink";

export function Footer() {
  return (
    <footer className="site-footer">
      <Container>
        <div className="site-footer__main">
          <div>
            <Brand />
            <p className="site-footer__description type-body">
              AI patient simulation for the next generation of nurses.
            </p>
          </div>
          <div className="site-footer__groups">
            {footerGroups.map(({ title, links }) => (
              <nav key={title} aria-label={`Footer ${title}`}>
                <p className="site-footer__group-title">{title}</p>
                <ul>
                  {links.map(({ label, href }) => (
                    <li key={label}>
                      <SiteLink className="site-footer__link" href={href}>
                        {label}
                      </SiteLink>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
        <div className="site-footer__bottom">
          <span>Redesign concept by {conceptAuthor}</span>
          <Link className="site-footer__concept-link" href="/case-study">
            Why I redesigned this
          </Link>
          <span>Not affiliated with CarePrep.</span>
        </div>
      </Container>
    </footer>
  );
}
