import { useEffect, useRef } from "react";
import { Cursor } from "./components/Cursor";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Ticker } from "./components/Ticker";
import { Projects } from "./components/Projects";
import { Capabilities } from "./components/Capabilities";
import { Quality } from "./components/Quality";
import { Workflow } from "./components/Workflow";
import { LeadForm } from "./components/LeadForm";
import { Footer } from "./components/Footer";

export default function App() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      const p = max > 0 ? h.scrollTop / max : 0;
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-ink font-body text-bone">
      <Cursor />
      {/* индикатор прогресса чтения */}
      <div ref={barRef} className="fixed inset-x-0 top-0 z-[100] h-[2px] origin-left scale-x-0 bg-cobalt" />
      {/* бумажное зерно поверх всей страницы */}
      <div className="noise pointer-events-none fixed inset-0 z-[96] opacity-[0.05]" aria-hidden="true" />

      <Header />
      <main>
        <Hero />
        <Ticker />
        <Projects />
        <Capabilities />
        <Quality />
        <Workflow />
        <LeadForm />
      </main>
      <Footer />
    </div>
  );
}
