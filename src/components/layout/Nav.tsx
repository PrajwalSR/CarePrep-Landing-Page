"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { pauseSmoothScroll, resumeSmoothScroll } from "@/components/motion/SmoothScroll";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { careprepUrls, navLinks, signupLabel } from "@/lib/site";
import { Brand } from "./Brand";
import { SiteLink } from "./SiteLink";

function isPageScrolled() {
  return window.scrollY > 0;
}

function subscribeToScroll(onChange: () => void) {
  let scrolled = isPageScrolled();
  function check() {
    const next = isPageScrolled();
    if (scrolled !== next) {
      scrolled = next;
      onChange();
    }
  }
  window.addEventListener("scroll", check, { passive: true });
  window.addEventListener("pageshow", check);
  return () => {
    window.removeEventListener("scroll", check);
    window.removeEventListener("pageshow", check);
  };
}

export function Nav() {
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const pinned = useSyncExternalStore(subscribeToScroll, isPageScrolled, () => false);
  const [open, setOpen] = useState(false);

  function show() {
    dialog.current?.showModal();
    setOpen(true);
    pauseSmoothScroll();
    closeButton.current?.focus();
  }

  function close() {
    dialog.current?.close();
  }

  function onClose() {
    setOpen(false);
    resumeSmoothScroll();
  }

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 48rem)");
    const closeOnDesktop = () => {
      if (desktop.matches) close();
    };
    desktop.addEventListener("change", closeOnDesktop);
    window.addEventListener("popstate", close);
    return () => {
      desktop.removeEventListener("change", closeOnDesktop);
      window.removeEventListener("popstate", close);
    };
  }, []);

  return (
    <header className="site-header" data-pinned={pinned}>
      <Container className="nav-bar">
        <Brand />
        <nav className="nav-links" aria-label="Main">
          {navLinks.map(({ label, href }) => (
            <SiteLink key={href} href={href} className="nav-link">
              {label}
            </SiteLink>
          ))}
        </nav>
        <div className="nav-actions">
          <a className="nav-link nav-login" href={careprepUrls.login}>
            Log in
          </a>
          <Button href={careprepUrls.signup}>{signupLabel}</Button>
          <button
            type="button"
            className="menu-toggle"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-haspopup="dialog"
            onClick={show}
          >
            <Menu size={20} aria-hidden="true" />
          </button>
          <details className="nojs-menu">
            <summary aria-label="Main menu">
              <Menu size={20} aria-hidden="true" />
            </summary>
            <nav aria-label="Mobile">
              {navLinks.map(({ label, href }) => (
                <a key={href} href={href} className="nav-link">
                  {label}
                </a>
              ))}
              <a href={careprepUrls.login} className="nav-link">
                Log in
              </a>
            </nav>
          </details>
        </div>
      </Container>
      <dialog id="mobile-menu" ref={dialog} className="mobile-menu" aria-label="Main menu" onClose={onClose}>
        <div className="menu-top">
          <Brand onDark onClick={close} />
          <div className="nav-actions">
            <Button href={careprepUrls.signup} variant="on-dark" onClick={close}>
              {signupLabel}
            </Button>
            <button ref={closeButton} type="button" className="menu-toggle" aria-label="Close menu" onClick={close}>
              <X size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
        <nav className="menu-links" aria-label="Mobile">
          {navLinks.map(({ label, href }) => (
            <SiteLink key={href} href={href} className="menu-link" onClick={close}>
              {label}
            </SiteLink>
          ))}
          <a className="menu-link" href={careprepUrls.login} onClick={close}>
            Log in
          </a>
        </nav>
      </dialog>
    </header>
  );
}
