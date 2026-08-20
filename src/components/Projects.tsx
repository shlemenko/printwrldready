import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { CLIENTS, PROJECTS, type Project } from "../lib/data";
import { Magnetic, Reveal } from "../lib/motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Close, IconDrag, RegMark } from "../lib/icons";

function TiltCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transition = "transform 0.12s ease-out";
    el.style.transform = `perspective(950px) rotateX(${(-py * 4.5).toFixed(2)}deg) rotateY(${(px * 6).toFixed(2)}deg) translateY(-4px)`;
  };
  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transition = "transform 0.6s cubic-bezier(0.22,1,0.36,1)";
    el.style.transform = "perspective(950px) rotateX(0deg) rotateY(0deg) translateY(0px)";
  };
  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`${className} will-change-transform`}
      style={{ transformStyle: "preserve-3d" }}
    >
      {children}
    </div>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[90] overflow-y-auto" role="dialog" aria-modal="true" aria-label={project.title}>
      <div className="anim-fade-in fixed inset-0 bg-ink/85 backdrop-blur-sm" onClick={onClose} />
      <div className="relative mx-auto my-8 w-[min(94vw,64rem)] md:my-16">
        <div className="anim-modal-in relative grid border border-bone/15 bg-ink-800 md:grid-cols-2">
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть"
            className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center border border-bone/20 bg-ink/70 text-bone backdrop-blur-sm transition-colors duration-300 hover:border-cobalt hover:bg-cobalt"
          >
            <Close className="h-4 w-4" />
          </button>

          <div className="relative h-64 overflow-hidden sm:h-80 md:h-auto md:min-h-[560px]">
            <img src={project.image} alt={project.title} className="absolute inset-0 h-full w-full object-cover" />
            <span className="absolute left-4 top-4 border border-bone/20 bg-ink/70 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-bone backdrop-blur-sm">
              Кейс {project.index} · {project.year}
            </span>
          </div>

          <div className="flex flex-col p-7 md:p-10">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-cobalt-soft">{project.client}</p>
            <h3 className="mt-4 font-display text-2xl font-black uppercase leading-[1.04] tracking-[-0.02em] md:text-3xl">
              {project.title}
            </h3>
            <p className="mt-5 text-sm leading-relaxed text-bone-dim md:text-[15px]">{project.description}</p>

            <dl className="mt-7">
              {project.specs.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[118px_1fr] gap-4 border-t border-bone/10 py-3">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-bone-faint">{k}</dt>
                  <dd className="text-sm text-bone">{v}</dd>
                </div>
              ))}
            </dl>

            <div className="flex flex-wrap gap-2">
              {project.tags.map((t) => (
                <span
                  key={t}
                  className="border border-bone/20 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.08em] text-bone-dim"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-auto pt-8">
              <Magnetic>
                <a
                  href="#lead"
                  onClick={onClose}
                  className="group inline-flex w-full items-center justify-between bg-cobalt px-6 py-4 font-display text-sm font-bold uppercase tracking-[0.06em] text-bone transition-colors duration-300 hover:bg-cobalt-soft sm:w-auto"
                >
                  Хочу похожий тираж
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </Magnetic>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Projects() {
  const scroller = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<Project | null>(null);
  const drag = useRef({ active: false, startX: 0, scrollLeft: 0, moved: 0 });

  const stepWidth = useCallback(() => {
    const el = scroller.current?.children[0] as HTMLElement | undefined;
    return (el?.offsetWidth ?? 420) + 24;
  }, []);

  const onScroll = () => {
    const el = scroller.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? Math.min(1, el.scrollLeft / max) : 0);
    setCurrent(Math.min(PROJECTS.length - 1, Math.round(el.scrollLeft / stepWidth())));
  };

  const onPointerDown = (e: React.PointerEvent) => {
    const el = scroller.current;
    if (!el) return;
    drag.current = { active: true, startX: e.clientX, scrollLeft: el.scrollLeft, moved: 0 };
    el.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const el = scroller.current;
    if (!el || !drag.current.active) return;
    const dx = e.clientX - drag.current.startX;
    drag.current.moved = Math.max(drag.current.moved, Math.abs(dx));
    el.scrollLeft = drag.current.scrollLeft - dx;
  };
  const endDrag = () => {
    drag.current.active = false;
  };
  const onClickCapture = (e: React.MouseEvent) => {
    if (drag.current.moved > 8) {
      e.preventDefault();
      e.stopPropagation();
    }
    drag.current.moved = 0;
  };

  const go = (dir: 1 | -1) => {
    scroller.current?.scrollBy({ left: dir * stepWidth(), behavior: "smooth" });
  };

  const sidePad = "max(1.5rem, calc((100vw - 80rem) / 2 + 2.5rem))";

  return (
    <section id="projects" className="relative overflow-hidden py-24 md:py-32">
      <div
        className="pointer-events-none absolute -left-40 top-1/3 h-[480px] w-[480px] rounded-full bg-cobalt/[0.07] blur-[130px]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-[80rem] px-6 md:px-10">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-10">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-bone-dim">
                <span className="text-cobalt-soft">01</span> / Архив тиражей
              </p>
              <h2 className="mt-5 font-display text-[clamp(2.1rem,4.8vw,4.2rem)] font-black uppercase leading-[1.02] tracking-[-0.03em]">
                Реализованные
                <br />
                проекты и тиражи
              </h2>
            </div>
            <div className="max-w-sm">
              <p className="leading-relaxed text-bone-dim">
                Контролируем качество каждого экземпляра — от стандартов айдентики до сложной
                премиальной упаковки.
              </p>
              <div className="mt-7 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Назад"
                  className="flex h-12 w-12 items-center justify-center border border-bone/20 text-bone transition-colors duration-300 hover:border-cobalt hover:bg-cobalt"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Вперёд"
                  className="flex h-12 w-12 items-center justify-center border border-bone/20 text-bone transition-colors duration-300 hover:border-cobalt hover:bg-cobalt"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
                <span className="ml-2 hidden items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-bone-faint sm:flex">
                  <IconDrag className="h-4 w-4 text-cobalt-soft" /> Тяните в сторону
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="relative mt-12 md:mt-16">
        <div
          ref={scroller}
          onScroll={onScroll}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onPointerLeave={endDrag}
          onClickCapture={onClickCapture}
          className="no-scrollbar flex w-full snap-x snap-mandatory gap-6 overflow-x-auto pb-4"
          style={{ touchAction: "pan-y", paddingLeft: sidePad, paddingRight: sidePad }}
        >
          {PROJECTS.map((p) => (
            <article
              key={p.id}
              data-cursor="Смотреть"
              role="button"
              tabIndex={0}
              onClick={() => setSelected(p)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelected(p);
                }
              }}
              className="w-[min(82vw,30rem)] shrink-0 snap-start outline-none"
            >
              <TiltCard className="group h-full border border-bone/12 bg-ink-800 transition-colors duration-500 hover:border-bone/30">
                <div className="relative overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-80" aria-hidden="true" />
                  <span className="absolute left-4 top-4 border border-bone/20 bg-ink/70 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-bone backdrop-blur-sm">
                    {p.index} / {p.year}
                  </span>
                  <span className="absolute bottom-4 right-4 flex h-10 w-10 translate-y-2 items-center justify-center border border-bone/25 bg-ink/60 text-bone opacity-0 backdrop-blur-sm transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
                <div className="flex flex-col gap-4 p-6 md:p-7">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-bone-faint">
                    {p.client} · {p.run}
                  </p>
                  <h3 className="font-display text-xl font-bold leading-snug tracking-[-0.01em] md:text-[22px]">
                    {p.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-bone-dim">{p.card}</p>
                  <div className="mt-1 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="border border-bone/15 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.08em] text-bone-dim transition-colors duration-300 group-hover:border-bone/30"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </TiltCard>
            </article>
          ))}
        </div>

        <div className="mx-auto mt-6 flex max-w-[80rem] items-center gap-6 px-6 md:px-10">
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-bone-dim">
            0{current + 1} <span className="text-bone-faint">/ 0{PROJECTS.length}</span>
          </span>
          <div className="relative h-px flex-1 bg-bone/15">
            <div
              className="absolute inset-y-0 left-0 bg-cobalt transition-[width] duration-300 ease-out"
              style={{ width: `${Math.max(6, progress * 100)}%` }}
            />
          </div>
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-bone-faint md:block">
            Drag / Scroll
          </span>
        </div>
      </div>

      <Reveal className="relative mx-auto mt-20 max-w-[80rem] px-6 md:px-10">
        <div className="flex flex-wrap items-center gap-x-7 gap-y-4 border-t border-bone/10 pt-9">
          <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-bone-faint">Нам доверяют</span>
          {CLIENTS.map((c, i) => (
            <span key={c} className="flex items-center gap-7">
              <span className="font-display text-base font-bold uppercase tracking-[-0.01em] text-bone-faint transition-colors duration-300 hover:text-bone md:text-lg">
                {c}
              </span>
              {i < CLIENTS.length - 1 && <RegMark className="h-3 w-3 text-bone/20" />}
            </span>
          ))}
        </div>
      </Reveal>

      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
