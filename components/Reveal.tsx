"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Scroll-triggered entrances for the whole page. Only transform/opacity,
 * played once, never pinned, and each element stays inside its section.
 */
export default function Reveal() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>("[data-words]").forEach((el) => {
        const words = el.querySelectorAll(".wr-inner");
        gsap.from(words, {
          yPercent: 110,
          duration: 0.9,
          ease: "power4.out",
          stagger: 0.045,
          scrollTrigger: { trigger: el.closest("section") ?? el, start: "top 62%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 24,
          opacity: 0,
          duration: 0.6,
          ease: "power3.out",
          delay: Number(el.dataset.delay ?? 0),
          scrollTrigger: { trigger: el.closest("section") ?? el, start: "top 62%", once: true },
        });
      });

      // Image tiles: a soft clip-in from below, staggered per group.
      gsap.utils.toArray<HTMLElement>("[data-tiles]").forEach((group) => {
        const tiles = group.querySelectorAll(":scope > figure, :scope > [data-tile]");
        gsap.from(tiles, {
          clipPath: "inset(12% 0% 0% 0%)",
          opacity: 0.2,
          duration: 0.6,
          ease: "power3.out",
          stagger: 0.07,
          scrollTrigger: { trigger: group.closest("section") ?? group, start: "top 62%", once: true },
        });
      });
    });

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);
    return () => window.removeEventListener("load", refresh);
  });

  return null;
}
