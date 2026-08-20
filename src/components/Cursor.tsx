import { useEffect, useRef, useState } from "react";

export function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [active, setActive] = useState(false);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: -100, y: -100 });
  const ring = useRef({ x: -100, y: -100 });
  const seen = useRef(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;
    setEnabled(true);
    document.documentElement.classList.add("pw-cursor");

    const move = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY };
      if (!seen.current) {
        seen.current = true;
        ring.current = { ...pos.current };
      }
    };
    const over = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null;
      if (!t || !t.closest) return;
      const labelled = t.closest("[data-cursor]") as HTMLElement | null;
      const value = labelled?.dataset.cursor;
      if (labelled && value && value !== "dot") {
        setLabel(value);
        setActive(true);
        return;
      }
      if (t.closest("a, button, [data-cursor], input, textarea, select, label, [role='button']")) {
        setLabel(null);
        setActive(true);
      } else {
        setLabel(null);
        setActive(false);
      }
    };

    window.addEventListener("mousemove", move, { passive: true });
    window.addEventListener("mouseover", over, { passive: true });

    let raf = 0;
    const loop = () => {
      ring.current.x += (pos.current.x - ring.current.x) * 0.16;
      ring.current.y += (pos.current.y - ring.current.y) * 0.16;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${pos.current.x}px, ${pos.current.y}px)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ring.current.x}px, ${ring.current.y}px)`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("pw-cursor");
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[120] -ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-full bg-cobalt transition-opacity duration-200 ${label ? "opacity-0" : "opacity-100"}`}
      />
      <div ref={ringRef} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[119]">
        <div
          className={`flex items-center justify-center rounded-full border backdrop-blur-[2px] transition-all duration-300 ease-out ${
            label
              ? "-ml-11 -mt-11 h-[88px] w-[88px] border-cobalt bg-cobalt text-bone shadow-[0_10px_40px_rgba(30,79,255,0.35)]"
              : active
                ? "-ml-8 -mt-8 h-16 w-16 border-cobalt/80 bg-cobalt/10"
                : "-ml-[22px] -mt-[22px] h-11 w-11 border-bone/35 bg-transparent"
          }`}
        >
          {label && (
            <span className="font-mono text-[10px] font-medium uppercase tracking-[0.14em]">{label}</span>
          )}
        </div>
      </div>
    </>
  );
}
