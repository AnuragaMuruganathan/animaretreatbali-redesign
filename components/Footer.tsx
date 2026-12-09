"use client";

import { useEffect, useRef } from "react";
import { CONTACT, FOOTER_NAV } from "@/lib/site";
import { Facebook, Instagram, YouTube } from "./Icons";

export default function Footer() {
  const ref = useRef<HTMLElement>(null);

  // Keep --footer-h equal to the real footer height so the last section
  // and the footer always fill exactly one screen together.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const set = () => document.documentElement.style.setProperty("--footer-h", `${Math.ceil(el.getBoundingClientRect().height)}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <footer ref={ref} className="site-footer">
      <div className="footer-inner">
        <a href="#home" className="logo" aria-label="Anima Retreat Bali, back to top">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/anima-logo.png" alt="Anima" width={266} height={91} loading="lazy" />
        </a>
        <nav className="footer-nav" aria-label="Footer">
          {FOOTER_NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`}>
              {n.label}
            </a>
          ))}
        </nav>
        <div className="socials">
          <a className="social" href={CONTACT.instagram} target="_blank" rel="noopener" aria-label="Instagram"><Instagram /></a>
          <a className="social" href={CONTACT.facebook} target="_blank" rel="noopener" aria-label="Facebook"><Facebook /></a>
          <a className="social" href={CONTACT.youtube} target="_blank" rel="noopener" aria-label="YouTube"><YouTube /></a>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Anima Bali. Adults-only retreat in Tabanan, Bali.</span>
          <span className="footer-contact">
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
