"use client";

import { useEffect, useState } from "react";
import Img from "@/components/Img";
import Words from "@/components/Words";
import { ArrowRight } from "@/components/Icons";
import { CONTACT, HERO_SLIDES } from "@/lib/site";

/**
 * Crossfading hero. The outgoing photo stays fully opaque underneath while
 * the next one fades in on top, so the screen never dips to the background.
 * Only the current and previous photos are mounted.
 */
export default function Hero() {
  const [{ cur, prev }, set] = useState({ cur: 0, prev: -1 });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => set(({ cur }) => ({ cur: (cur + 1) % HERO_SLIDES.length, prev: cur })), 6500);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="home" className="frame hero" aria-label="Welcome to Anima">
      <div className="hero-media" aria-hidden="true">
        {HERO_SLIDES.map((name, i) =>
          i === cur || i === prev ? (
            <div key={name} className={`hero-slide${i === cur ? " is-cur" : " is-prev"}`}>
              <Img name={name} sizes="(min-width: 1024px) 100vw, 110vh" priority={i === 0} alt="" />
            </div>
          ) : null
        )}
      </div>

      <div className="hero-panel">
        <Words as="h1" accent="traditional Bali">Your escape awaits in traditional Bali</Words>
        <p data-reveal="" data-delay="0.2">
          An adults-only boutique retreat among the rice fields of Tabanan, made for slow days, local flavours and authentic rituals.
        </p>
        <div className="hero-actions" data-reveal="" data-delay="0.3">
          <a href={CONTACT.booking} target="_blank" rel="noopener" className="btn btn-solid">
            Book your stay <ArrowRight />
          </a>
          <a href="#rooms" className="btn btn-line on-dark">
            See the rooms
          </a>
        </div>
      </div>
      <p className="hero-tag">Adults-only resort</p>
    </section>
  );
}
