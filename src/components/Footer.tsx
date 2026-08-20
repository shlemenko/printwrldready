import { useState } from "react";
import { ArrowDown, Clock, Mail, Phone, Pin, RegMark, Tg } from "../lib/icons";
import { Legal } from "./Legal";

const CMYK = ["#00aeef", "#ec008c", "#ffe600", "#0b0c0f"];

export function Footer() {
  const [legalOpen, setLegalOpen] = useState(false);

  return (
    <footer id="contacts" className="relative overflow-hidden border-t border-bone/10 bg-[#08090b]">
      <div className="mx-auto max-w-[80rem] px-6 md:px-10">
        <div className="grid gap-12 py-16 md:py-20 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <a href="#top" className="flex items-center gap-2.5">
              <RegMark className="h-4 w-4 text-cobalt" />
              <span className="font-display text-xl font-black uppercase leading-none tracking-[-0.02em]">
                Print<span className="text-cobalt-soft">WRLD</span>
              </span>
            </a>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-bone-dim">
              Коммерческая типография полного цикла: собственный парк машин, цех постпресс-отделки,
              отдел препресса и склад готовой продукции.
            </p>
            <div className="mt-7 flex items-center gap-4">
              <div className="flex overflow-hidden border border-bone/15" aria-hidden="true">
                {CMYK.map((c) => (
                  <span key={c} className="h-4 w-7" style={{ backgroundColor: c }} />
                ))}
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-bone-faint">
                CMYK — наш алфавит
              </span>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.24em] text-bone-faint">Производство</h3>
            <ul className="mt-5 space-y-4 text-sm text-bone-dim">
              <li className="flex gap-3">
                <Pin className="mt-0.5 h-4 w-4 shrink-0 text-cobalt-soft" />
                <span>
                  Москва, ул. Складочная, д. 1, стр. 18
                  <br />
                  БЦ «Станколит», вход № 4 · м. Дмитровская
                </span>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-cobalt-soft" />
                <span>
                  Пн–Пт · 9:00–20:00
                  <br />
                  Сб · 10:00–16:00, Вс — выходной
                </span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.24em] text-bone-faint">Контакты</h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li>
                <a href="mailto:sales@printwrld.ru" className="group flex items-center gap-3 text-bone-dim transition-colors hover:text-bone">
                  <Mail className="h-4 w-4 text-cobalt-soft" />
                  <span className="font-mono group-hover:text-cobalt-soft">sales@printwrld.ru</span>
                </a>
                <p className="mt-1 pl-7 text-xs text-bone-faint">новые проекты и расчёты</p>
              </li>
              <li>
                <a href="mailto:tender@printwrld.ru" className="group flex items-center gap-3 text-bone-dim transition-colors hover:text-bone">
                  <Mail className="h-4 w-4 text-cobalt-soft" />
                  <span className="font-mono group-hover:text-cobalt-soft">tender@printwrld.ru</span>
                </a>
                <p className="mt-1 pl-7 text-xs text-bone-faint">тендеры и годовые контракты</p>
              </li>
              <li>
                <a href="tel:+74951204040" className="group flex items-center gap-3 text-bone-dim transition-colors hover:text-bone">
                  <Phone className="h-4 w-4 text-cobalt-soft" />
                  <span className="font-mono group-hover:text-cobalt-soft">+7 495 120-40-40</span>
                </a>
                <p className="mt-1 pl-7 text-xs text-bone-faint">многоканальный, звонок бесплатный</p>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.24em] text-bone-faint">Мессенджеры</h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li>
                <a
                  href="https://t.me/printwrld"
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-3 text-bone-dim transition-colors hover:text-bone"
                >
                  <Tg className="h-4 w-4 text-cobalt-soft" />
                  <span className="font-mono group-hover:text-cobalt-soft">@printwrld</span>
                </a>
                <p className="mt-1 pl-7 text-xs text-bone-faint">ответ в течение 15 минут</p>
              </li>
              <li>
                <a href="mailto:qc@printwrld.ru" className="group flex items-center gap-3 text-bone-dim transition-colors hover:text-bone">
                  <Mail className="h-4 w-4 text-cobalt-soft" />
                  <span className="font-mono group-hover:text-cobalt-soft">qc@printwrld.ru</span>
                </a>
                <p className="mt-1 pl-7 text-xs text-bone-faint">отдел контроля качества</p>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* гигантский вордмарк */}
      <div className="relative select-none overflow-hidden px-3 md:px-6" aria-hidden="true">
        <p className="whitespace-nowrap text-center font-display text-[clamp(3rem,14.6vw,15.5rem)] font-black leading-[0.82] tracking-[-0.045em]">
          <span className="stroke-wordmark">PRINTWRLD</span>
          <span className="text-cobalt">.</span>
        </p>
      </div>

      <div className="border-t border-bone/10">
        <div className="mx-auto flex max-w-[80rem] flex-wrap items-center justify-between gap-x-8 gap-y-3 px-6 py-6 font-mono text-[11px] uppercase tracking-[0.12em] text-bone-faint md:px-10">
          <span>© 2026 ООО «ПринтВорлд» · Типография полного цикла</span>
          <span className="hidden md:inline">ИНН 7714983210 · ОГРН 5177746112890</span>
          <div className="flex items-center gap-6">
            <button type="button" onClick={() => setLegalOpen(true)} className="link-underline transition-colors hover:text-bone">
              Политика конфиденциальности
            </button>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="group flex items-center gap-2 text-bone-dim transition-colors hover:text-bone"
            >
              Наверх
              <ArrowDown className="h-3.5 w-3.5 rotate-180 transition-transform duration-300 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </div>

      <Legal open={legalOpen} onClose={() => setLegalOpen(false)} />
    </footer>
  );
}
