import { useEffect, useState } from "react";
import { NAV } from "../lib/data";
import { Magnetic } from "../lib/motion";
import { ArrowUpRight, RegMark } from "../lib/icons";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[70] transition-colors duration-500 ${
          scrolled || open ? "border-b border-bone/10 bg-ink/85 backdrop-blur-md" : "border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex h-[76px] max-w-[80rem] items-center justify-between px-6 md:px-10">
          <a href="#top" className="flex items-center gap-2.5" aria-label="PrintWRLD — на главную">
            <RegMark className="h-4 w-4 text-cobalt" />
            <span className="font-display text-lg font-black uppercase leading-none tracking-[-0.02em]">
              Print<span className="text-cobalt-soft">WRLD</span>
            </span>
          </a>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Основная навигация">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="link-underline text-sm font-medium text-bone-dim transition-colors duration-300 hover:text-bone"
              >
                {n.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden lg:block">
              <Magnetic>
                <a
                  href="#lead"
                  className="group inline-flex items-center gap-2 bg-cobalt px-5 py-3 font-display text-[13px] font-bold uppercase tracking-[0.06em] text-bone transition-colors duration-300 hover:bg-cobalt-soft"
                >
                  Рассчитать тираж
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </Magnetic>
            </div>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Закрыть меню" : "Открыть меню"}
              aria-expanded={open}
              className="flex h-11 w-11 flex-col items-center justify-center gap-[7px] border border-bone/15 lg:hidden"
            >
              <span
                className={`h-px w-5 bg-bone transition-transform duration-300 ${open ? "translate-y-[4px] rotate-45" : ""}`}
              />
              <span className={`h-px w-5 bg-bone transition-opacity duration-300 ${open ? "opacity-0" : ""}`} />
              <span
                className={`h-px w-5 bg-bone transition-transform duration-300 ${open ? "-translate-y-[12px] -rotate-45" : ""}`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Мобильное меню */}
      <div
        className={`fixed inset-0 z-[60] flex flex-col bg-ink px-6 pb-10 pt-28 transition-all duration-500 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div className="tech-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
        <nav className="relative flex flex-col gap-1" aria-label="Мобильная навигация">
          {NAV.map((n, i) => (
            <a
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className={`group flex items-baseline gap-4 border-b border-bone/10 py-4 transition-all duration-500 ${
                open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
              }`}
              style={{ transitionDelay: open ? `${120 + i * 60}ms` : "0ms" }}
            >
              <span className="font-mono text-xs text-cobalt-soft">0{i + 1}</span>
              <span className="font-display text-4xl font-black uppercase tracking-[-0.02em] transition-colors group-hover:text-cobalt-soft">
                {n.label}
              </span>
            </a>
          ))}
        </nav>
        <a
          href="#lead"
          onClick={() => setOpen(false)}
          className="group relative mt-8 flex items-center justify-between bg-cobalt px-6 py-5 font-display text-lg font-bold uppercase tracking-[0.04em]"
        >
          Рассчитать тираж
          <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
        </a>
        <div
          className={`relative mt-auto flex flex-col gap-2 font-mono text-xs uppercase tracking-[0.14em] text-bone-dim transition-all delay-500 duration-500 ${
            open ? "opacity-100" : "opacity-0"
          }`}
        >
          <a href="tel:+74951204040" className="hover:text-bone">+7 495 120-40-40</a>
          <a href="https://t.me/printwrld" target="_blank" rel="noreferrer" className="hover:text-bone">
            Telegram — @printwrld
          </a>
          <a href="mailto:sales@printwrld.ru" className="hover:text-bone">sales@printwrld.ru</a>
        </div>
      </div>
    </>
  );
}
