"use client";

import { useState } from "react";
import Img from "@/components/Img";
import Words from "@/components/Words";
import { EXPERIENCES } from "@/lib/site";

export default function Experiences() {
  const [act, setAct] = useState(0);

  return (
    <section id="experiences" className="frame ivory exp" aria-labelledby="exp-h">
      <div className="exp-head">
        <Words className="h2" id="exp-h" accent="the real Bali">Take care of yourself while enjoying the real Bali</Words>
        <p className="lede" data-reveal="">
          Massages, yoga and dance with local teachers, Balinese rituals, and temples among rice fields, waterfalls and quiet beaches.
        </p>
      </div>
      <div className="exp-panels" data-tiles="">
        {EXPERIENCES.map((e, i) => (
          <article
            key={e.title}
            tabIndex={0}
            role="button"
            aria-expanded={act === i}
            aria-label={`${e.title}: ${e.items.join(", ")}`}
            data-tile=""
            className="exp-panel"
            data-active={act === i}
            onKeyDown={(ev) => {
              if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); setAct(i); }
              if (ev.key === "ArrowRight") (ev.currentTarget.nextElementSibling as HTMLElement | null)?.focus();
              if (ev.key === "ArrowLeft") (ev.currentTarget.previousElementSibling as HTMLElement | null)?.focus();
            }}
            onMouseEnter={() => setAct(i)}
            onFocus={() => setAct(i)}
            onClick={() => setAct(i)}
          >
            <div className="exp-img">
              <Img name={e.img} sizes="(min-width: 1024px) 110vh, 100vw" />
            </div>
            <div className="exp-bar">
              <h3>{e.title}</h3>
              <div className="exp-items">
                <ul>
                  {e.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
