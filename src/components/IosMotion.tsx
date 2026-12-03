"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Scroll-reveal fallback for browsers without CSS scroll-driven animations.
 * Elements with `.ios-reveal` fade/rise into view. Content stays visible if
 * JavaScript never runs (the hidden state only applies once `ios-motion-ready`
 * is set on <html>).
 */
export function IosMotion() {
  const pathname = usePathname();

  useEffect(() => {
    if (CSS.supports("animation-timeline: view()")) return;
    const root = document.documentElement;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) return;

    const seen = new WeakSet<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    function scan() {
      document.querySelectorAll(".ios-reveal").forEach((element) => {
        if (seen.has(element)) return;
        seen.add(element);
        const rect = element.getBoundingClientRect();
        // Already on screen: show it without hiding first (no flash).
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          element.classList.add("is-visible");
        } else {
          observer.observe(element);
        }
      });
    }

    scan();
    root.classList.add("ios-motion-ready");

    let frame = 0;
    const mutations = new MutationObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(scan);
    });
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      cancelAnimationFrame(frame);
      mutations.disconnect();
      observer.disconnect();
    };
  }, [pathname]);

  return null;
}
