"use client";

import Lenis from "lenis";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { anchorScrollDuration, easeFn } from "@/lib/motion";

let lenis: Lenis | null = null;

/** Lets overlays such as the mobile menu scroll natively while open. */
export function pauseSmoothScroll() {
  lenis?.stop();
}

export function resumeSmoothScroll() {
  lenis?.start();
}

function hashTarget(hash: string) {
  if (hash.length < 2) return null;
  try {
    return document.getElementById(decodeURIComponent(hash.slice(1)));
  } catch {
    return null;
  }
}

/** Lenis reads `scroll-padding-top` itself; the native fallback reads the same value. */
function scrollToTarget(target: HTMLElement, duration: number) {
  if (lenis) {
    lenis.scrollTo(target, { duration, easing: easeFn });
    return;
  }
  const clearance = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({
    top: target.getBoundingClientRect().top + window.scrollY - clearance,
    behavior: reduce ? "auto" : "smooth",
  });
}

/**
 * Weighted wheel scrolling on fine-pointer devices, native scrolling on touch and under reduced
 * motion. In-page anchors glide to their target on every device.
 */
export function SmoothScroll() {
  const pendingHash = useRef<string | null>(null);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    function setup() {
      lenis?.destroy();
      lenis = null;
      if (!fine.matches || reduced.matches) return;
      lenis = new Lenis({
        autoRaf: true,
        lerp: 0.07,
        wheelMultiplier: 1,
        prevent: (node) => node.nodeName === "DIALOG",
      });
    }

    setup();
    fine.addEventListener("change", setup);
    reduced.addEventListener("change", setup);
    return () => {
      fine.removeEventListener("change", setup);
      reduced.removeEventListener("change", setup);
      lenis?.destroy();
      lenis = null;
    };
  }, []);

  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element | null)?.closest?.("a[href*='#']");
      if (!(link instanceof HTMLAnchorElement) || (link.target && link.target !== "_self")) return;
      if (link.hasAttribute("download")) return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin || url.hash.length < 2) return;

      if (url.pathname === window.location.pathname && url.search === window.location.search) {
        const target = hashTarget(url.hash);
        if (!target) return;
        event.preventDefault();
        if (window.location.hash !== url.hash) window.history.pushState(window.history.state, "", url.hash);
        const keyboard = event.detail === 0;
        // Wait a frame so a menu closed by this click is gone before scrolling.
        requestAnimationFrame(() => {
          scrollToTarget(target, anchorScrollDuration);
          if (keyboard) focusTarget(target);
        });
        return;
      }

      // A section on another page: navigate without the router's jump, then glide once it renders.
      event.preventDefault();
      pendingHash.current = url.hash;
      router.push(url.pathname + url.search + url.hash, { scroll: false });
    }

    window.addEventListener("click", onClick, { capture: true });
    return () => window.removeEventListener("click", onClick, { capture: true });
  }, [router]);

  useEffect(() => {
    const hash = pendingHash.current;
    if (!hash) return;
    pendingHash.current = null;
    let frame = 0;
    let tries = 0;
    const settle = () => {
      const target = hashTarget(hash);
      if (!target && tries++ < 60) {
        frame = requestAnimationFrame(settle);
        return;
      }
      lenis?.resize();
      if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
      else window.scrollTo({ top: 0, behavior: "instant" });
      if (target) frame = requestAnimationFrame(() => scrollToTarget(target, anchorScrollDuration));
    };
    frame = requestAnimationFrame(settle);
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  return null;
}

function focusTarget(target: HTMLElement) {
  if (!target.hasAttribute("tabindex")) {
    target.setAttribute("tabindex", "-1");
    target.addEventListener("blur", () => target.removeAttribute("tabindex"), { once: true });
  }
  target.focus({ preventScroll: true });
}
