import { PILLARS } from "../lib/data";
import { Reveal } from "../lib/motion";
import { RegMark } from "../lib/icons";

const BADGES = ["ISO 12647-2", "Fogra PSO", "Pantone® Partner", "ГОСТ Р 57592", "HP Indigo Certified"];

export function Quality() {
  return (
    <section id="production" className="relative overflow-hidden py-24 md:py-32">
      <div
        className="tech-grid absolute inset-0 opacity-70 [mask-image:radial-gradient(110%_90%_at_50%_10%,black,transparent_90%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-44 top-24 h-[520px] w-[520px] rounded-full bg-cobalt/[0.08] blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[80rem] px-6 md:px-10">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-10">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-bone-dim">
                <span className="text-cobalt-soft">03</span> / Производство
              </p>
              <h2 className="mt-5 font-display text-[clamp(2.1rem,4.8vw,4.2rem)] font-black uppercase leading-[1.02] tracking-[-0.03em]">
                Производственный
                <br />
                контроль
              </h2>
            </div>
            <p className="max-w-sm leading-relaxed text-bone-dim">
              Каждый тираж проходит четыре обязательных рубежа — от аудита макета до закрывающих
              документов. Регламент зафиксирован в договоре.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-px border border-bone/10 bg-bone/10 sm:grid-cols-2 md:grid-cols-4">
          {PILLARS.map((p, i) => (
            <Reveal key={p.num} delay={i * 90} className="h-full">
              <div className="group flex h-full flex-col bg-ink p-7 transition-colors duration-500 hover:bg-ink-800 md:p-8">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-bone-faint">
                    Рубеж {p.num}
                  </span>
                  <RegMark className="h-3.5 w-3.5 text-bone/25 transition-colors duration-500 group-hover:text-cobalt" />
                </div>
                <span className="stroke-num mt-8 font-display text-6xl font-black leading-none tracking-[-0.03em] md:text-7xl">
                  {p.num}
                </span>
                <h3 className="mt-7 font-display text-lg font-bold uppercase leading-tight tracking-[-0.01em] md:text-xl">
                  {p.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-bone-dim">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={140}>
          <div className="mt-14 flex flex-wrap items-center justify-between gap-10">
            <p className="max-w-xl font-display text-2xl font-black uppercase leading-[1.08] tracking-[-0.02em] md:text-3xl">
              Брак не покидает цех — <span className="text-cobalt-soft">три ступени ОТК</span> на
              каждом переделе.
            </p>
            <div className="flex max-w-md flex-wrap gap-3">
              {BADGES.map((b) => (
                <span
                  key={b}
                  className="border border-bone/15 px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-bone-dim transition-colors duration-300 hover:border-cobalt hover:text-bone"
                >
                  {b}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
