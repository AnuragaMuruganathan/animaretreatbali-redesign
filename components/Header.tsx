"use client";

import { useEffect, useState } from "react";
import { CONTACT, NAV } from "@/lib/site";
import { ArrowRight } from "./Icons";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  // Highlight the menu item of the section in the middle of the screen.
  useEffect(() => {
    const ids = ["home", "welcome", "philosophy", "rooms", "villa", "experiences", "rituals", "excursions", "cuisine", "team", "gallery", "contact"];
    const map: Record<string, string> = { villa: "rooms", welcome: "", philosophy: "", home: "", gallery: "team" };
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const id = e.target.id;
            setActive(id in map ? map[id] : id);
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Lock page scroll while the mobile menu is open; close on Escape / resize to desktop.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 1100px)");
    const onMq = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  const go = (id: string) => (e: React.MouseEvent) => {
    if (!open) return;
    // Close first (removes the overlay), then scroll once the page is unlocked.
    e.preventDefault();
    setOpen(false);
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
      history.replaceState(null, "", `#${id}`);
    });
  };

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <a href="#home" className="logo" aria-label="Anima Retreat Bali, back to top" onClick={go("home")}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/anima-logo.png" alt="Anima" width={266} height={91} />
          </a>
          <nav className="main-nav" aria-label="Main">
            {NAV.map((n) => (
              <a key={n.id} href={`#${n.id}`} className="nav-link" aria-current={active === n.id ? "true" : undefined}>
                {n.label}
              </a>
            ))}
          </nav>
          <a href={CONTACT.booking} target="_blank" rel="noopener" className="btn btn-solid header-cta">
            Book now <ArrowRight />
          </a>
          <button
            type="button"
            className="menu-btn"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span />
          </button>
        </div>
      </header>
      {open && (
        <nav id="mobile-menu" className="mobile-menu" aria-label="Mobile">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} className="m-link" onClick={go(n.id)}>
              {n.label}
            </a>
          ))}
          <a href={CONTACT.booking} target="_blank" rel="noopener" className="btn btn-solid" onClick={() => setOpen(false)}>
            Book now <ArrowRight />
          </a>
        </nav>
      )}
    </>
  );
}
