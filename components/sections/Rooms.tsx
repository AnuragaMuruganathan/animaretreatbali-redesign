"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Img from "@/components/Img";
import Words from "@/components/Words";
import { ArrowRight } from "@/components/Icons";
import { CONTACT, ROOMS } from "@/lib/site";

export default function Rooms() {
  const [sel, setSel] = useState(0);
  const room = ROOMS[sel];

  return (
    <section id="rooms" className="frame sand rooms" aria-labelledby="rooms-h">
      <div className="rooms-list-col">
        <Words className="h2" id="rooms-h">Six garden suites, two pools</Words>
        <p className="lede" data-reveal="">
          Independent houses with handcrafted Borneo-wood furniture, private bathrooms and patios on a lush garden.
        </p>
        <div className="room-names" role="tablist" aria-label="Rooms" data-reveal="">
          {ROOMS.map((r, i) => (
            <button
              key={r.name}
              type="button"
              role="tab"
              id={`room-tab-${i}`}
              aria-selected={sel === i}
              aria-controls="room-panel"
              tabIndex={sel === i ? 0 : -1}
              className="room-name"
              onKeyDown={(ev) => {
                const last = ROOMS.length - 1;
                const to = ev.key === "ArrowDown" || ev.key === "ArrowRight" ? (i === last ? 0 : i + 1)
                  : ev.key === "ArrowUp" || ev.key === "ArrowLeft" ? (i === 0 ? last : i - 1)
                  : ev.key === "Home" ? 0 : ev.key === "End" ? last : -1;
                if (to < 0) return;
                ev.preventDefault();
                setSel(to);
                document.getElementById(`room-tab-${to}`)?.focus();
              }}
              onClick={() => setSel(i)}
              onMouseEnter={() => setSel(i)}
              onFocus={() => setSel(i)}
            >
              {r.name}
              <ArrowRight />
            </button>
          ))}
        </div>
        <div className="room-offer" data-reveal="">
          <div>
            <strong>Stay 5 nights, get 2 spa treatments free</strong>
            <span>Ask us when you book</span>
          </div>
        </div>
      </div>

      <div className="room-stage" id="room-panel" role="tabpanel" aria-labelledby={`room-tab-${sel}`}>
        <AnimatePresence initial={false}>
          <motion.div
            key={room.img}
            className="room-stage-img"
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <Img name={room.img} sizes="(min-width: 1024px) 140vh, 170vw" />
          </motion.div>
        </AnimatePresence>
        <div className="room-card">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={room.name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3 }}
              style={{ display: "flex", flexDirection: "column", gap: 12 }}
            >
              <h3>{room.name}</h3>
              <p>{room.text}</p>
              <div className="chips">
                {room.tags.map((t) => (
                  <span key={t} className="chip">{t}</span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
          <a href={CONTACT.booking} target="_blank" rel="noopener" className="btn btn-solid" style={{ alignSelf: "flex-start" }}>
            Check availability <ArrowRight />
          </a>
        </div>
      </div>
    </section>
  );
}
