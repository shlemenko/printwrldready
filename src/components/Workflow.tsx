import { STEPS } from "../lib/data";
import { Reveal, useInView, usePrefersReducedMotion } from "../lib/motion";

export function Workflow() {
  const { ref, inView } = useInView<HTMLDivElement>(0.2);
  const reduced = usePrefersReducedMotion();
  const show = inView || reduced;

  return (
    <section id="process" className="relative bg-bone py-24 text-ink md:py-32">
      <div
        className="tech-grid-light absolute inset-0 opacity-60 [mask-image:radial-gradient(110%_90%_at_50%_100%,black,transparent_90%)]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-[80rem] px-6 md:px-10">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-10">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-ink/50">
                <span className="text-cobalt">04</span> / Процесс
              </p>
              <h2 className="mt-5 font-display text-[clamp(2.1rem,4.8vw,4.2rem)] font-black uppercase leading-[1.02] tracking-[-0.03em]">
                Порядок
                <br />
                взаимодействия
              </h2>
            </div>
            <p className="max-w-sm leading-relaxed text-ink/65">
              Прозрачный регламент без «менеджер вам перезвонит»: статус тиража виден на каждом
              этапе, сроки зафиксированы в договоре.
            </p>
          </div>
        </Reveal>

        <div ref={ref} className="relative mt-16 md:mt-20">
          {/* направляющая линия */}
          <div className="absolute bottom-6 left-[13px] top-2 w-px bg-ink/15 md:hidden" aria-hidden="true" />
          <div className="absolute left-0 right-0 top-[13px] hidden h-px bg-ink/15 md:block" aria-hidden="true" />
          {/* прогресс */}
          <div className="absolute bottom-6 left-[13px] top-2 w-px overflow-hidden md:hidden" aria-hidden="true">
            <div
              className="h-full w-full origin-top bg-cobalt transition-transform duration-[1600ms] ease-out"
              style={{ transform: show ? "scaleY(1)" : "scaleY(0)" }}
            />
          </div>
          <div className="absolute left-0 right-0 top-[13px] hidden h-px overflow-hidden md:block" aria-hidden="true">
            <div
              className="h-full w-full origin-left bg-cobalt transition-transform duration-[1600ms] ease-out"
              style={{ transform: show ? "scaleX(1)" : "scaleX(0)" }}
            />
          </div>

          <ol className="relative grid gap-12 md:grid-cols-4 md:gap-8">
            {STEPS.map((s, i) => (
              <li key={s.num} className="relative pl-12 md:pl-0">
                <span className="absolute left-0 top-0 md:static md:mb-8 md:block">
                  <span className="relative z-10 flex h-7 w-7 items-center justify-center rounded-full border border-ink/30 bg-bone">
                    <span
                      className="h-2.5 w-2.5 rounded-full bg-cobalt transition-transform duration-500"
                      style={{
                        transform: show ? "scale(1)" : "scale(0)",
                        transitionDelay: `${320 + i * 330}ms`,
                      }}
                    />
                  </span>
                </span>
                <Reveal delay={200 + i * 110}>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/45">
                      Шаг {s.num}
                    </span>
                    <span className="border border-cobalt/40 bg-cobalt/10 px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-cobalt">
                      {s.chip}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-black uppercase leading-tight tracking-[-0.01em] md:text-[22px]">
                    {s.title}
                  </h3>
                  <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink/65">{s.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
