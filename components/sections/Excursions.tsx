"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useMotionValue } from "framer-motion";
import Img from "@/components/Img";
import Words from "@/components/Words";
import { EXCURSIONS } from "@/lib/site";

export default function Excursions() {
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const [min, setMin] = useState(0);

  const measure = useCallback(() => {
    const v = viewport.current, t = track.current;
    if (!v || !t) return;
    const pad = parseFloat(getComputedStyle(v).paddingLeft) || 0;
    const m = Math.min(0, v.clientWidth - pad - t.scrollWidth);
    setMin(m);
    if (x.get() < m) x.set(m);
  }, [x]);

  useEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    if (viewport.current) ro.observe(viewport.current);
    if (track.current) ro.observe(track.current);
    return () => ro.disconnect();
  }, [measure, x]);

  return (
    <section id="excursions" className="frame ivory exc" aria-labelledby="exc-h">
      <div className="exc-copy">
        <Words className="h2" id="exc-h" accent="100 years ago">Explore Bali as it was 100 years ago</Words>
        <p className="lede" data-reveal="">
          Anima sits in one of the most traditional parts of Bali, far from Canggu and Seminyak. We happily arrange the day trips, and motorbikes are for rent on site.
        </p>
        <figure className="exc-photo" data-reveal="">
          <Img name="exc-beach" sizes="(min-width: 1024px) 100vh, 100vw" />
        </figure>
      </div>
      <div className="exc-viewport" ref={viewport}>
        <motion.div
          ref={track}
          className="exc-track"
          style={{ x }}
          drag={min < 0 ? "x" : false}
          dragConstraints={{ left: min, right: 0 }}
          dragElastic={0.08}
          dragTransition={{ power: 0.25, timeConstant: 260 }}
          data-tiles=""
        >
          {EXCURSIONS.map((e) => (
            <article key={e.name} className="exc-card" data-tile="">
              <figure>
                <Img name={e.img} sizes="446px" />
              </figure>
              <div className="exc-meta">
                <h3>{e.name}</h3>
                <span>{e.dist.replace(/ /g, "\u00a0")} away, about {e.time.replace(/ /g, "\u00a0")}</span>
              </div>
            </article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
