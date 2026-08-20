import { useEffect } from "react";
import { Close } from "../lib/icons";

export function Legal({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[95] flex items-center justify-center overflow-y-auto p-4" role="dialog" aria-modal="true" aria-label="Документы">
      <div className="anim-fade-in fixed inset-0 bg-ink/85 backdrop-blur-sm" onClick={onClose} />
      <div className="anim-modal-in relative w-full max-w-xl border border-bone/15 bg-ink-800 p-7 md:p-9">
        <button
          type="button"
          onClick={onClose}
          aria-label="Закрыть"
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center border border-bone/20 text-bone transition-colors duration-300 hover:border-cobalt hover:bg-cobalt"
        >
          <Close className="h-4 w-4" />
        </button>
        <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-cobalt-soft">PrintWRLD · Документы</p>
        <h3 className="mt-3 font-display text-2xl font-black uppercase tracking-[-0.02em]">
          Политика и оферта
        </h3>
        <div className="mt-6 space-y-6 text-sm leading-relaxed text-bone-dim">
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-[0.04em] text-bone">
              Политика конфиденциальности
            </h4>
            <p className="mt-2">
              ООО «ПринтВорлд» обрабатывает персональные данные, переданные через формы сайта,
              исключительно для подготовки расчёта и связи по вашему запросу. Данные не передаются
              третьим лицам, хранятся на серверах на территории РФ и удаляются по первому запросу
              на sales@printwrld.ru.
            </p>
          </div>
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-[0.04em] text-bone">
              Договор-оферта
            </h4>
            <p className="mt-2">
              Работа с юридическими лицами ведётся по договору поставки с фиксацией спецификации:
              тираж, материалы, допуски по цвету (ΔE ≤ 3), сроки и порядок приёмки. Счёт действует
              5 рабочих дней; макеты, переданные в работу, не разглашаются (NDA по умолчанию).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
