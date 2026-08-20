import { useRef, useState, type DragEvent, type FormEvent } from "react";
import { Magnetic, Reveal } from "../lib/motion";
import { ArrowUpRight, Check, Close, FileDoc, Mail, Phone, RegMark, Spinner, Tg, Upload } from "../lib/icons";
import { Legal } from "./Legal";

const MAX_MB = 50;
const EXT_RE = /\.(pdf|ai|cdr|eps|svg|png|jpe?g|zip)$/i;

function formatSize(bytes: number): string {
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} Мб`;
  return `${Math.max(1, Math.round(bytes / 1024))} Кб`;
}

const GUARANTEES = [
  "Расчёт стоимости за 2 часа в рабочее время",
  "NDA и фиксация SLA в договоре",
  "Бесплатная цифровая цветопроба к каждому расчёту",
];

export function LeadForm() {
  const [form, setForm] = useState({ name: "", contact: "", company: "", comment: "" });
  const [files, setFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<{ name?: string; contact?: string; files?: string }>({});
  const [dragOver, setDragOver] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [ticket, setTicket] = useState("");
  const [legalOpen, setLegalOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const dragDepth = useRef(0);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    if (k === "name" || k === "contact") setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const addFiles = (list: FileList | null) => {
    if (!list) return;
    const next: File[] = [];
    let msg: string | undefined;
    for (const f of Array.from(list)) {
      if (f.size > MAX_MB * 1024 * 1024) {
        msg = `«${f.name}» больше ${MAX_MB} Мб — пришлите ссылку на облако в комментарии.`;
        continue;
      }
      if (!EXT_RE.test(f.name)) {
        msg = "Поддерживаются PDF, AI, CDR, EPS, SVG, PNG, JPG, ZIP.";
        continue;
      }
      next.push(f);
    }
    setFiles((prev) => {
      const merged = [...prev];
      for (const f of next) {
        if (!merged.some((m) => m.name === f.name && m.size === f.size)) merged.push(f);
      }
      return merged.slice(0, 5);
    });
    setErrors((er) => ({ ...er, files: msg }));
  };

  const onDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    dragDepth.current = 0;
    setDragOver(false);
    addFiles(e.dataTransfer.files);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (status !== "idle") return;
    const next: typeof errors = {};
    if (!form.name.trim()) next.name = "Укажите имя";
    if (!form.contact.trim()) next.contact = "Укажите телефон или Telegram";
    setErrors(next);
    if (next.name || next.contact) return;
    setStatus("sending");
    window.setTimeout(() => {
      setTicket(`PW-2026-${1000 + Math.floor(Math.random() * 9000)}`);
      setStatus("done");
    }, 1100);
  };

  const reset = () => {
    setForm({ name: "", contact: "", company: "", comment: "" });
    setFiles([]);
    setErrors({});
    setStatus("idle");
  };

  return (
    <section id="lead" className="relative overflow-hidden py-24 md:py-32">
      <div
        className="tech-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(100%_100%_at_80%_20%,black,transparent_85%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-32 bottom-0 h-[440px] w-[440px] rounded-full bg-cobalt/[0.07] blur-[130px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-[80rem] grid-cols-1 gap-14 px-6 md:px-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-bone-dim">
              <span className="text-cobalt-soft">05</span> / Расчёт
            </p>
            <h2 className="mt-5 font-display text-[clamp(2.1rem,4.8vw,4rem)] font-black uppercase leading-[1.02] tracking-[-0.03em]">
              Обсудить тираж
              <br />
              или задачу
            </h2>
            <p className="mt-6 max-w-md leading-relaxed text-bone-dim">
              Прикрепите макет или техническое задание — подготовим точный расчёт стоимости и
              сроков.
            </p>
          </Reveal>

          <Reveal delay={120}>
            <ul className="mt-9 space-y-4">
              {GUARANTEES.map((g) => (
                <li key={g} className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center bg-cobalt/15 text-cobalt-soft">
                    <Check className="h-3 w-3" />
                  </span>
                  <span className="text-sm text-bone-dim">{g}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={200}>
            <div className="mt-10">
              <a
                href="tel:+74951204040"
                className="group flex items-center justify-between border-t border-bone/10 py-4 transition-all duration-300 hover:pl-2"
              >
                <span className="flex items-center gap-3 text-sm text-bone-dim">
                  <Phone className="h-4 w-4 text-cobalt-soft" /> Отдел продаж
                </span>
                <span className="font-mono text-sm text-bone transition-colors group-hover:text-cobalt-soft">
                  +7 495 120-40-40
                </span>
              </a>
              <a
                href="https://t.me/printwrld"
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between border-t border-bone/10 py-4 transition-all duration-300 hover:pl-2"
              >
                <span className="flex items-center gap-3 text-sm text-bone-dim">
                  <Tg className="h-4 w-4 text-cobalt-soft" /> Telegram
                </span>
                <span className="font-mono text-sm text-bone transition-colors group-hover:text-cobalt-soft">
                  @printwrld
                </span>
              </a>
              <a
                href="mailto:sales@printwrld.ru"
                className="group flex items-center justify-between border-t border-b border-bone/10 py-4 transition-all duration-300 hover:pl-2"
              >
                <span className="flex items-center gap-3 text-sm text-bone-dim">
                  <Mail className="h-4 w-4 text-cobalt-soft" /> Почта
                </span>
                <span className="font-mono text-sm text-bone transition-colors group-hover:text-cobalt-soft">
                  sales@printwrld.ru
                </span>
              </a>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <Reveal delay={140}>
            <div className="relative border border-bone/10 bg-ink-800 p-7 md:p-10">
              <RegMark className="absolute -left-2 -top-2 h-4 w-4 bg-ink text-bone/40" />
              {status === "done" ? (
                <div className="anim-modal-in flex min-h-[430px] flex-col items-start justify-center">
                  <span className="flex h-14 w-14 items-center justify-center border border-cobalt bg-cobalt/15 text-cobalt-soft">
                    <Check className="h-6 w-6" />
                  </span>
                  <p className="mt-7 font-mono text-[11px] uppercase tracking-[0.24em] text-cobalt-soft">
                    Заявка № {ticket}
                  </p>
                  <h3 className="mt-3 font-display text-3xl font-black uppercase leading-[1.05] tracking-[-0.02em] md:text-4xl">
                    Принято в расчёт
                  </h3>
                  <p className="mt-4 max-w-md leading-relaxed text-bone-dim">
                    Менеджер свяжется с вами в течение 2 часов в рабочее время. Если задача срочная —
                    продублируйте номер заявки в Telegram.
                  </p>
                  <button
                    type="button"
                    onClick={reset}
                    className="group mt-8 inline-flex items-center gap-3 border border-bone/25 px-6 py-3.5 font-display text-[13px] font-bold uppercase tracking-[0.06em] transition-colors duration-300 hover:border-bone hover:bg-bone hover:text-ink"
                  >
                    Отправить ещё одну заявку
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </button>
                </div>
              ) : (
                <form onSubmit={submit} noValidate>
                  <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
                    <div>
                      <label htmlFor="pw-name" className="font-mono text-[10px] uppercase tracking-[0.22em] text-bone-faint">
                        Ваше имя *
                      </label>
                      <input
                        id="pw-name"
                        type="text"
                        autoComplete="name"
                        value={form.name}
                        onChange={set("name")}
                        placeholder="Как к вам обращаться"
                        className={`field ${errors.name ? "field-error" : ""}`}
                      />
                      {errors.name && <p className="mt-2 text-xs text-cmyk-m">{errors.name}</p>}
                    </div>
                    <div>
                      <label htmlFor="pw-contact" className="font-mono text-[10px] uppercase tracking-[0.22em] text-bone-faint">
                        Телефон или Telegram *
                      </label>
                      <input
                        id="pw-contact"
                        type="text"
                        autoComplete="tel"
                        value={form.contact}
                        onChange={set("contact")}
                        placeholder="+7 900 000-00-00 / @nickname"
                        className={`field ${errors.contact ? "field-error" : ""}`}
                      />
                      {errors.contact && <p className="mt-2 text-xs text-cmyk-m">{errors.contact}</p>}
                    </div>
                    <div>
                      <label htmlFor="pw-company" className="font-mono text-[10px] uppercase tracking-[0.22em] text-bone-faint">
                        Название компании
                      </label>
                      <input
                        id="pw-company"
                        type="text"
                        autoComplete="organization"
                        value={form.company}
                        onChange={set("company")}
                        placeholder="ООО «Компания»"
                        className="field"
                      />
                    </div>
                    <div>
                      <label htmlFor="pw-comment" className="font-mono text-[10px] uppercase tracking-[0.22em] text-bone-faint">
                        Комментарий
                      </label>
                      <input
                        id="pw-comment"
                        type="text"
                        value={form.comment}
                        onChange={set("comment")}
                        placeholder="Тираж, сроки, ссылки на облако"
                        className="field"
                      />
                    </div>
                  </div>

                  {/* дропзона */}
                  <div className="mt-9">
                    <div
                      role="button"
                      tabIndex={0}
                      aria-label="Загрузить макет"
                      onClick={() => inputRef.current?.click()}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          inputRef.current?.click();
                        }
                      }}
                      onDragOver={(e) => e.preventDefault()}
                      onDragEnter={(e) => {
                        e.preventDefault();
                        dragDepth.current += 1;
                        setDragOver(true);
                      }}
                      onDragLeave={() => {
                        dragDepth.current = Math.max(0, dragDepth.current - 1);
                        if (dragDepth.current === 0) setDragOver(false);
                      }}
                      onDrop={onDrop}
                      className={`flex flex-col items-center justify-center gap-3 border border-dashed px-6 py-9 text-center transition-all duration-300 ${
                        dragOver
                          ? "border-cobalt bg-cobalt/10 text-bone"
                          : "border-bone/25 text-bone-dim hover:border-bone/50 hover:text-bone"
                      }`}
                    >
                      <Upload className={`h-6 w-6 ${dragOver ? "text-cobalt-soft" : "text-bone-faint"}`} />
                      <p className="text-sm">
                        <span className="font-semibold text-bone">Перетащите PDF, AI, CDR до 50 Мб</span>
                        <br />
                        <span className="text-bone-faint">или нажмите, чтобы выбрать файл</span>
                      </p>
                      <input
                        ref={inputRef}
                        type="file"
                        multiple
                        accept=".pdf,.ai,.cdr,.eps,.svg,.png,.jpg,.jpeg,.zip"
                        className="hidden"
                        onChange={(e) => {
                          addFiles(e.target.files);
                          e.target.value = "";
                        }}
                      />
                    </div>
                    {errors.files && <p className="mt-2 text-xs text-cmyk-m">{errors.files}</p>}

                    {files.length > 0 && (
                      <ul className="mt-4 space-y-2">
                        {files.map((f) => (
                          <li
                            key={`${f.name}-${f.size}`}
                            className="anim-fade-in flex items-center justify-between gap-4 border border-bone/10 px-3.5 py-2.5"
                          >
                            <span className="flex min-w-0 items-center gap-3">
                              <FileDoc className="h-4 w-4 shrink-0 text-cobalt-soft" />
                              <span className="truncate font-mono text-xs text-bone">{f.name}</span>
                            </span>
                            <span className="flex shrink-0 items-center gap-3">
                              <span className="font-mono text-[11px] text-bone-faint">{formatSize(f.size)}</span>
                              <button
                                type="button"
                                aria-label={`Удалить ${f.name}`}
                                onClick={() => setFiles((prev) => prev.filter((x) => x !== f))}
                                className="text-bone-faint transition-colors hover:text-cmyk-m"
                              >
                                <Close className="h-3.5 w-3.5" />
                              </button>
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="mt-9 flex flex-wrap items-center justify-between gap-5">
                    <Magnetic>
                      <button
                        type="submit"
                        disabled={status === "sending"}
                        className="group inline-flex items-center gap-3 bg-cobalt px-8 py-4 font-display text-sm font-bold uppercase tracking-[0.06em] text-bone transition-colors duration-300 hover:bg-cobalt-soft disabled:opacity-70"
                      >
                        {status === "sending" ? (
                          <>
                            Отправляем <Spinner className="h-4 w-4" />
                          </>
                        ) : (
                          <>
                            Отправить на расчёт
                            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                          </>
                        )}
                      </button>
                    </Magnetic>
                    <p className="max-w-[260px] text-[11px] leading-relaxed text-bone-faint">
                      Отправляя форму, вы соглашаетесь с{" "}
                      <button
                        type="button"
                        onClick={() => setLegalOpen(true)}
                        className="link-underline text-bone-dim"
                      >
                        политикой обработки персональных данных
                      </button>
                      .
                    </p>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>

      <Legal open={legalOpen} onClose={() => setLegalOpen(false)} />
    </section>
  );
}
