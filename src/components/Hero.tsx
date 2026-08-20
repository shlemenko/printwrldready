import { useEffect, useRef, useState } from "react";
import { HERO_STATS, IMG } from "../lib/data";
import { Magnetic, Reveal, Scramble, usePrefersReducedMotion } from "../lib/motion";
import { ArrowDown, ArrowUpRight, ColorBar, RegMark } from "../lib/icons";

const LINES: { text: string; outline?: boolean }[] = [
  { text: "Полный цикл" },
  { text: "печати и" },
  { text: "производства", outline: true },
  { text: "корпоративной" },
  { text: "полиграфии" },
];

function CropMark({ className = "", rotate = 0 }: { className?: string; rotate?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      <path d="M3 11V3h8" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export function Hero() {
  const [ready, setReady] = useState(false);
  const reduced = usePrefersReducedMotion();
  const rafRef = useRef(0);
  const target = useRef({ x: 0, y: 0 });
  const cardA = useRef<HTMLDivElement>(null);
  const cardB = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const pwRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const id = window.setTimeout(() => setReady(true), 80);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

  /* лёгкий параллакс декора от скролла */
  useEffect(() => {
    if (reduced) return;
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const y = window.scrollY;
        if (ringRef.current) ringRef.current.style.translate = `0 ${y * -0.07}px`;
        if (pwRef.current) pwRef.current.style.translate = `0 ${y * 0.12}px`;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [reduced]);

  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reduced) return;
    const r = e.currentTarget.getBoundingClientRect();
    target.current = {
      x: ((e.clientX - r.left) / r.width - 0.5) * 2,
      y: ((e.clientY - r.top) / r.height - 0.5) * 2,
    };
    if (!rafRef.current) {
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = 0;
        const { x, y } = target.current;
        if (cardA.current) cardA.current.style.transform = `translate3d(${x * 16}px, ${y * 10}px, 0)`;
        if (cardB.current) cardB.current.style.transform = `translate3d(${x * -12}px, ${y * -8}px, 0)`;
      });
    }
  };

  return (
    <section id="top" onMouseMove={onMove} className="relative overflow-hidden">
      {/* слои фона */}
      <div className="tech-grid absolute inset-0 [mask-image:radial-gradient(120%_90%_at_50%_10%,black_35%,transparent_100%)]" aria-hidden="true" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-bone/20 to-transparent" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full bg-cobalt/10 blur-[140px]"
        aria-hidden="true"
      />

      {/* приводочные метки по углам */}
      <CropMark className="absolute left-4 top-24 h-5 w-5 text-bone/30 md:left-8" rotate={0} />
      <CropMark className="absolute right-4 top-24 h-5 w-5 text-bone/30 md:right-8" rotate={90} />
      <CropMark className="absolute bottom-6 left-4 h-5 w-5 text-bone/30 md:left-8" rotate={270} />
      <CropMark className="absolute bottom-6 right-4 h-5 w-5 text-bone/30 md:right-8" rotate={180} />

      <div className="relative mx-auto grid max-w-[80rem] grid-cols-1 gap-14 px-6 pb-16 pt-32 md:px-10 md:pt-40 lg:grid-cols-12 lg:gap-8 lg:pb-20">
        {/* левая колонка */}
        <div className="lg:col-span-7">
          <div className="flex items-center gap-3">
            <RegMark className="h-4 w-4 shrink-0 text-cobalt" />
            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-bone-dim">
              <Scramble text="Типография полного цикла — Москва" />
            </p>
            <span className="anim-blink ml-1 inline-block h-3 w-[7px] bg-cobalt" aria-hidden="true" />
          </div>

          <h1 className="mt-8 font-display text-[clamp(2.7rem,7.6vw,6.6rem)] font-black uppercase leading-[0.98] tracking-[-0.03em]">
            {LINES.map((l, i) => (
              <span key={l.text} className="block overflow-hidden pb-[0.06em]">
                <span
                  className={`block will-change-transform ${l.outline ? "text-outline-bone" : ""}`}
                  style={{
                    transform: ready ? "none" : "translateY(112%)",
                    transition: `transform 1s cubic-bezier(0.22,1,0.36,1) ${140 + i * 90}ms`,
                  }}
                >
                  {l.text}
                </span>
              </span>
            ))}
          </h1>

          <Reveal delay={650}>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-bone-dim md:text-lg">
              Берем на себя весь процесс: от допечатной подготовки и подбора материалов до сложных
              видов отделки и доставки тиражей точно в срок.
            </p>
          </Reveal>

          <Reveal delay={780}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Magnetic>
                <a
                  href="#lead"
                  className="group inline-flex items-center gap-3 bg-cobalt px-7 py-4 font-display text-sm font-bold uppercase tracking-[0.06em] text-bone transition-colors duration-300 hover:bg-cobalt-soft"
                >
                  Рассчитать стоимость
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href="#lead"
                  className="group inline-flex items-center gap-3 border border-bone/25 px-7 py-4 font-display text-sm font-bold uppercase tracking-[0.06em] text-bone transition-colors duration-300 hover:border-bone hover:bg-bone hover:text-ink"
                >
                  Заказать образцы
                  <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
                </a>
              </Magnetic>
            </div>
          </Reveal>

          <Reveal delay={900}>
            <dl className="mt-14 grid grid-cols-2 gap-x-8 gap-y-8 border-t border-bone/10 pt-8 md:grid-cols-4">
              {HERO_STATS.map(([num, label]) => (
                <div key={label}>
                  <dt className="sr-only">{label}</dt>
                  <dd className="font-display text-3xl font-black tracking-[-0.02em] md:text-4xl">
                    {num}
                  </dd>
                  <dd className="mt-2 font-mono text-[11px] uppercase leading-relaxed tracking-[0.12em] text-bone-faint">
                    {label}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        {/* правая колонка — плавающие мокапы */}
        <div className="relative h-[430px] sm:h-[500px] lg:col-span-5 lg:h-auto lg:min-h-[560px]">
          <div ref={ringRef} className="anim-spin-slow absolute right-[6%] top-[4%] h-48 w-48 opacity-50 md:h-60 md:w-60" aria-hidden="true">
            <svg viewBox="0 0 100 100" fill="none" className="h-full w-full text-bone/45">
              <circle cx="50" cy="50" r="48" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3 5" />
              <circle cx="50" cy="50" r="30" stroke="currentColor" strokeWidth="0.5" />
              <circle cx="50" cy="50" r="2.4" fill="currentColor" />
            </svg>
          </div>
          <div className="dot-grid absolute bottom-[8%] left-0 h-36 w-36 opacity-50" aria-hidden="true" />
          <div
            className="absolute -left-8 top-1/2 hidden -translate-y-1/2 select-none font-display text-[11rem] font-black leading-none tracking-[-0.05em] text-bone/[0.045] xl:block"
            aria-hidden="true"
          >
            <span ref={pwRef} className="block will-change-[translate]">
              PW
            </span>
          </div>

          <div
            ref={cardA}
            className="absolute right-[2%] top-[2%] w-[60%] transition-transform duration-700 ease-out will-change-transform sm:w-[56%]"
          >
            <div className="anim-float">
              <figure className="rotate-[4.5deg] border border-bone/15 bg-ink-800 p-2 shadow-[0_36px_90px_-24px_rgba(0,0,0,0.85)]">
                <div className="overflow-hidden">
                  <img
                    src={IMG.heroCards}
                    alt="Визитки с золотым тиснением фольгой"
                    className="aspect-[4/5] w-full object-cover"
                  />
                </div>
                <figcaption className="flex items-center justify-between gap-2 px-1 pb-1 pt-2 font-mono text-[10px] uppercase tracking-[0.12em] text-bone-dim">
                  <span>Визитки · фольга</span>
                  <span className="text-cobalt-soft">700 г/м²</span>
                </figcaption>
              </figure>
            </div>
          </div>

          <div
            ref={cardB}
            className="absolute bottom-0 left-[4%] w-[54%] transition-transform duration-700 ease-out will-change-transform sm:w-[50%]"
          >
            <div className="anim-float-slow">
              <figure className="-rotate-[5deg] border border-bone/15 bg-ink-800 p-2 shadow-[0_36px_90px_-24px_rgba(0,0,0,0.85)]">
                <div className="overflow-hidden">
                  <img
                    src={IMG.heroBox}
                    alt="Премиальная упаковка с тиснением кобальтовой фольгой"
                    className="aspect-[4/5] w-full object-cover"
                  />
                </div>
                <figcaption className="flex items-center justify-between gap-2 px-1 pb-1 pt-2 font-mono text-[10px] uppercase tracking-[0.12em] text-bone-dim">
                  <span>Упаковка · кобальт</span>
                  <span className="text-cobalt-soft">soft-touch</span>
                </figcaption>
              </figure>
            </div>
          </div>

          <div
            className="absolute -right-3 top-1/2 hidden -translate-y-1/2 rotate-90 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.32em] text-bone-faint xl:block"
            aria-hidden="true"
          >
            Proof № 0042 — Scale 1:1
          </div>
        </div>
      </div>

      {/* нижняя техническая полоса */}
      <div className="relative border-t border-bone/10">
        <div className="mx-auto flex max-w-[80rem] flex-wrap items-center justify-between gap-4 px-6 py-4 md:px-10">
          <ColorBar />
          <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-bone-faint">
            <span>Скролл</span>
            <span className="relative block h-8 w-px overflow-hidden bg-bone/15">
              <span className="anim-scroll-line absolute inset-0 bg-cobalt" />
            </span>
          </div>
          <p className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-bone-faint md:block">
            Цех № 1 · Складочная, 1с18
          </p>
        </div>
      </div>
    </section>
  );
}
