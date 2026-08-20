type P = { className?: string; strokeWidth?: number };

const base = (className?: string) => className ?? "h-4 w-4";

/** Полиграфическая приводочная метка (registration mark) */
export function RegMark({ className, strokeWidth = 1.5 }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={base(className)} aria-hidden="true">
      <circle cx="12" cy="12" r="6.5" stroke="currentColor" strokeWidth={strokeWidth} />
      <path d="M12 1v22M1 12h22" stroke="currentColor" strokeWidth={strokeWidth} />
    </svg>
  );
}

export function Asterisk({ className, strokeWidth = 1.8 }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={base(className)} aria-hidden="true">
      <path
        d="M12 2v20M3.34 7l17.32 10M20.66 7L3.34 17"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ArrowUpRight({ className, strokeWidth = 1.8 }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={base(className)} aria-hidden="true">
      <path d="M6 18L18 6M9 6h9v9" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="square" />
    </svg>
  );
}

export function ArrowLeft({ className, strokeWidth = 1.8 }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={base(className)} aria-hidden="true">
      <path d="M20 12H4m0 0l6-6m-6 6l6 6" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="square" />
    </svg>
  );
}

export function ArrowRight({ className, strokeWidth = 1.8 }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={base(className)} aria-hidden="true">
      <path d="M4 12h16m0 0l-6-6m6 6l-6 6" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="square" />
    </svg>
  );
}

export function ArrowDown({ className, strokeWidth = 1.8 }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={base(className)} aria-hidden="true">
      <path d="M12 4v16m0 0l-6-6m6 6l6-6" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="square" />
    </svg>
  );
}

export function Close({ className, strokeWidth = 1.8 }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={base(className)} aria-hidden="true">
      <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="square" />
    </svg>
  );
}

export function Check({ className, strokeWidth = 2 }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={base(className)} aria-hidden="true">
      <path d="M4 12.5l5.5 5.5L20 6.5" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="square" />
    </svg>
  );
}

export function Upload({ className, strokeWidth = 1.6 }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={base(className)} aria-hidden="true">
      <path d="M12 16V4m0 0L7 9m5-5l5 5" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="square" />
      <path d="M4 16v4h16v-4" stroke="currentColor" strokeWidth={strokeWidth} />
    </svg>
  );
}

export function FileDoc({ className, strokeWidth = 1.6 }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={base(className)} aria-hidden="true">
      <path d="M6 2h8l4 4v16H6V2z" stroke="currentColor" strokeWidth={strokeWidth} />
      <path d="M14 2v4h4M9 12h6M9 16h6" stroke="currentColor" strokeWidth={strokeWidth} />
    </svg>
  );
}

export function Pin({ className, strokeWidth = 1.6 }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={base(className)} aria-hidden="true">
      <path d="M12 22s7-6.2 7-12a7 7 0 10-14 0c0 5.8 7 12 7 12z" stroke="currentColor" strokeWidth={strokeWidth} />
      <circle cx="12" cy="10" r="2.5" stroke="currentColor" strokeWidth={strokeWidth} />
    </svg>
  );
}

export function Clock({ className, strokeWidth = 1.6 }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={base(className)} aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth={strokeWidth} />
      <path d="M12 7v5l3.5 2" stroke="currentColor" strokeWidth={strokeWidth} />
    </svg>
  );
}

export function Mail({ className, strokeWidth = 1.6 }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={base(className)} aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" stroke="currentColor" strokeWidth={strokeWidth} />
      <path d="M3 7l9 6 9-6" stroke="currentColor" strokeWidth={strokeWidth} />
    </svg>
  );
}

export function Phone({ className, strokeWidth = 1.6 }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={base(className)} aria-hidden="true">
      <path
        d="M4 4h5l2 5-2.5 1.5a12 12 0 005 5L15 13l5 2v5a2 2 0 01-2 2A16 16 0 012 6a2 2 0 012-2z"
        stroke="currentColor"
        strokeWidth={strokeWidth}
      />
    </svg>
  );
}

export function Tg({ className, strokeWidth = 1.6 }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={base(className)} aria-hidden="true">
      <path d="M21 4L3 11l6 2.5M21 4l-2.5 15L9 13.5M21 4L9 13.5m0 0V19l2.8-3.4" stroke="currentColor" strokeWidth={strokeWidth} strokeLinejoin="round" />
    </svg>
  );
}

/* --- пиктограммы производственных направлений --- */

export function IconPaper({ className, strokeWidth = 1.4 }: P) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={base(className)} aria-hidden="true">
      <path d="M8 4h12l4 4v20H8V4z" stroke="currentColor" strokeWidth={strokeWidth} />
      <path d="M20 4v4h4" stroke="currentColor" strokeWidth={strokeWidth} />
      <path d="M12 14h8M12 18h8M12 22h5" stroke="currentColor" strokeWidth={strokeWidth} />
      <path d="M5 8v20h16" stroke="currentColor" strokeWidth={strokeWidth} opacity="0.5" />
    </svg>
  );
}

export function IconBox({ className, strokeWidth = 1.4 }: P) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={base(className)} aria-hidden="true">
      <path d="M5 10l11-5 11 5v12l-11 5-11-5V10z" stroke="currentColor" strokeWidth={strokeWidth} strokeLinejoin="round" />
      <path d="M5 10l11 5 11-5M16 15v12" stroke="currentColor" strokeWidth={strokeWidth} />
      <path d="M10.5 7.5l11 5" stroke="currentColor" strokeWidth={strokeWidth} opacity="0.5" />
    </svg>
  );
}

export function IconShirt({ className, strokeWidth = 1.4 }: P) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={base(className)} aria-hidden="true">
      <path
        d="M11 5l5 3 5-3 7 5-3.5 4.5L22 13v14H10V13l-2.5 1.5L4 10l7-5z"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <path d="M13 19h6" stroke="currentColor" strokeWidth={strokeWidth} opacity="0.6" />
    </svg>
  );
}

export function IconFrame({ className, strokeWidth = 1.4 }: P) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={base(className)} aria-hidden="true">
      <rect x="4" y="7" width="24" height="15" stroke="currentColor" strokeWidth={strokeWidth} />
      <path d="M4 12h24M16 7v15" stroke="currentColor" strokeWidth={strokeWidth} opacity="0.5" />
      <path d="M10 26h12M16 22v4" stroke="currentColor" strokeWidth={strokeWidth} />
    </svg>
  );
}

export function IconDrag({ className, strokeWidth = 1.6 }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={base(className)} aria-hidden="true">
      <path d="M8 12H2m0 0l3-3m-3 3l3 3M16 12h6m0 0l-3-3m3 3l-3 3" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="square" />
    </svg>
  );
}

export function Spinner({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`animate-spin ${base(className)}`} aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" opacity="0.25" />
      <path d="M21 12a9 9 0 00-9-9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/** Полоса цветовых шкал CMYK */
export function ColorBar({ className = "" }: { className?: string }) {
  const cells: [string, string][] = [
    ["#00aeef", "C 100"],
    ["#ec008c", "M 88"],
    ["#ffe600", "Y 04"],
    ["#0b0c0f", "K 72"],
    ["#1e4fff", "PMS 286"],
  ];
  return (
    <div className={`flex items-center gap-3 ${className}`} aria-hidden="true">
      <div className="flex overflow-hidden border border-bone/15">
        {cells.map(([c]) => (
          <span key={c} className="h-3 w-6" style={{ backgroundColor: c }} />
        ))}
      </div>
      <div className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-bone-faint sm:flex sm:gap-3">
        {cells.map(([, l]) => (
          <span key={l}>{l}</span>
        ))}
      </div>
    </div>
  );
}
