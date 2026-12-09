"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Decorative background reel: no controls, muted, looping.
 * The file is only requested when the section approaches the viewport,
 * pauses off-screen, and is replaced by its poster under reduced motion.
 */
export default function LazyVideo({ src, poster, width, height }: { src: string; poster: string; width: number; height: number }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [load, setLoad] = useState(false);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setStill(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (!v || still) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setLoad(true);
          // First entry: src + autoPlay are attached on the next render.
          if (v.currentSrc) v.play().catch(() => {});
        } else if (!v.paused) {
          v.pause();
        }
      },
      { threshold: 0.2 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, [still]);

  if (still) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={poster} alt="" width={width} height={height} loading="lazy" />;
  }

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      autoPlay={load}
      preload={load ? "auto" : "none"}
      poster={poster}
      disablePictureInPicture
      disableRemotePlayback
      aria-hidden="true"
      tabIndex={-1}
      width={width}
      height={height}
      src={load ? src : undefined}
    />
  );
}
