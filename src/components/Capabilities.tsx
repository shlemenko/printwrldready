import { CAPABILITIES, type Capability } from "../lib/data";
import { Reveal } from "../lib/motion";
import { ArrowUpRight, IconBox, IconFrame, IconPaper, IconShirt } from "../lib/icons";

const ICONS = [IconPaper, IconBox, IconShirt, IconFrame];

function CapabilityCard({ cap, index }: { cap: Capability; index: number }) {
  const Icon = ICONS[index % ICONS.length];
  return (
    <Reveal delay={index * 90} className={`${cap.span} min-h-[320px] md:min-h-[360px]`}>
      <article className="group relative flex h-full flex-col justify-between overflow-hidden border border-ink/15 bg-[#e5e2d9] p-7 transition-colors duration-500 hover:border-ink/50 md:p-8">
        {/* фото материала, проявляется при наведении */}
        <div className="absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100" aria-hidden="true">
          <img
            src={cap.image}
            alt=""
            loading="lazy"
            className="h-full w-full scale-110 object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-100"
          />
          <div className="absolute inset-0 bg-ink/72" />
        </div>

        <div className="relative flex items-start justify-between">
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-ink/50 transition-colors duration-500 group-hover:text-bone/60">
            / {cap.index}
          </span>
          <Icon className="h-8 w-8 text-ink/70 transition-colors duration-500 group-hover:text-bone md:h-9 md:w-9" />
        </div>

        <div className="relative">
          <h3 className="font-display text-2xl font-black uppercase leading-[1.02] tracking-[-0.02em] transition-colors duration-500 group-hover:text-bone md:text-3xl">
            {cap.title}
          </h3>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-ink/70 transition-colors duration-500 group-hover:text-bone/85">
            {cap.desc}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {cap.items.map((it) => (
              <span
                key={it}
                className="border border-ink/25 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.08em] text-ink/70 transition-colors duration-500 group-hover:border-bone/40 group-hover:text-bone/85"
              >
                {it}
              </span>
            ))}
          </div>
        </div>

        <span className="absolute bottom-7 right-7 text-ink/40 transition-all duration-500 group-hover:translate-x-0 group-hover:text-bone md:bottom-8 md:right-8">
          <ArrowUpRight className="h-6 w-6 -translate-x-1 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100" />
        </span>
      </article>
    </Reveal>
  );
}

export function Capabilities() {
  return (
    <section id="capabilities" className="relative bg-bone py-24 text-ink md:py-32">
      <div
        className="tech-grid-light absolute inset-0 opacity-70 [mask-image:radial-gradient(110%_90%_at_50%_0%,black,transparent_90%)]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-[80rem] px-6 md:px-10">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-10">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-ink/50">
                <span className="text-cobalt">02</span> / Возможности
              </p>
              <h2 className="mt-5 font-display text-[clamp(2.1rem,4.8vw,4.2rem)] font-black uppercase leading-[1.02] tracking-[-0.03em]">
                Производственные
                <br />
                направления
              </h2>
            </div>
            <p className="max-w-sm leading-relaxed text-ink/65">
              Четыре направления — один производственный контур: препресс, печать, отделка и
              логистика под одной крышей. Наведите на карточку, чтобы рассмотреть материал.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-12">
          {CAPABILITIES.map((c, i) => (
            <CapabilityCard key={c.index} cap={c} index={i} />
          ))}
        </div>

        <Reveal delay={120}>
          <a
            href="#lead"
            className="group mt-10 flex flex-wrap items-center justify-between gap-4 border border-ink/20 px-6 py-5 transition-colors duration-500 hover:border-ink hover:bg-ink md:px-8"
          >
            <span className="font-display text-lg font-bold uppercase tracking-[-0.01em] transition-colors duration-500 group-hover:text-bone md:text-xl">
              Не нашли свою задачу? Соберём нестандартный конструктив
            </span>
            <span className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-ink/50 transition-colors duration-500 group-hover:text-cobalt-soft">
              Написать технологам
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
