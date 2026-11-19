"use client";

import { useEffect, useRef } from "react";

/**
 * Marks each `.pf-reveal` inside it with `data-in` once it scrolls into view, which plays the
 * card reveal in globals.css. Cards already on screen at load reveal right away.
 */
export function RevealGroup({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const items = Array.from(el.querySelectorAll<HTMLElement>(".pf-reveal"));
    if (!("IntersectionObserver" in window)) {
      items.forEach((i) => i.setAttribute("data-in", ""));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.setAttribute("data-in", "");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    // Wait for images (the hero portrait has no reserved height) so cards below the fold
    // don't count as visible while the page is still short and reveal unseen.
    const start = () => items.forEach((i) => io.observe(i));
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.removeEventListener("load", start);
      io.disconnect();
    };
  }, []);

  return <div ref={root}>{children}</div>;
}
