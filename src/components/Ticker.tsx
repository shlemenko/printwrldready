import { useEffect, useRef } from "react";
import { MARQUEE } from "../lib/data";
import { usePrefersReducedMotion } from "../lib/motion";
import { RegMark } from "../lib/icons";

/** Бегущая строка с ускорением от скорости скролла (rAF-driven). */
export function Ticker() {
  const trackRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;
    let raf = 0;
    let last = performance.now();
    let offset = 0;
    let scrollVel = 0;
    let lastY = window.scrollY;
    let lastT = performance.now();

    const onScroll = () => {
      const now = performance.now();
      const dt = Math.max(12, now - lastT);
      scrollVel = Math.min(2600, (Math.abs(window.scrollY - lastY) / dt) * 1000);
      lastY = window.scrollY;
      lastT = now;
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const loop = (now: number) => {
      const dt = Math.min(48, now - last);
      last = now;
      const width = groupRef.current?.offsetWidth || 1;
      const speed = 74 + scrollVel * 0.55;
      scrollVel *= 0.92;
      offset = (offset + (speed * dt) / 1000) % width;
      if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(${-offset}px,0,0)`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, [reduced]);

  const renderGroup = (hidden: boolean) => (
    <div
      ref={hidden ? undefined : groupRef}
      aria-hidden={hidden}
      className="flex shrink-0 items-center"
    >
      {MARQUEE.map((t, i) => (
        <span key={`${t}-${i}`} className="flex items-center">
          <span
            className={`whitespace-nowrap px-7 font-display text-lg font-extrabold uppercase tracking-[-0.02em] md:text-2xl ${
              i % 2 === 1 ? "text-ink/45" : "text-ink"
            }`}
          >
            {t}
          </span>
          <RegMark className="h-4 w-4 shrink-0 text-ink/70 md:h-5 md:w-5" />
        </span>
      ))}
    </div>
  );

  return (
    <div className="relative select-none overflow-hidden border-y border-ink/30 bg-cobalt py-4 md:py-5">
      <div ref={trackRef} className="flex w-max will-change-transform">
        {renderGroup(false)}
        {renderGroup(true)}
      </div>
    </div>
  );
}
