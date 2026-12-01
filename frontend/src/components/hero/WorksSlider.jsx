import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Magnetic } from "../motion/Magnetic";
import { projects } from "../../data/projects";
import { scrollToId, EASE } from "../../lib/motion";

const slide = {
  enter: (d) => ({ y: d > 0 ? "100%" : "-100%", opacity: 0 }),
  center: { y: "0%", opacity: 1, transition: { duration: 0.6, ease: EASE } },
  exit: (d) => ({ y: d > 0 ? "-100%" : "100%", opacity: 0, transition: { duration: 0.5, ease: EASE } }),
};

const Roll = ({ k, dir, children, className }) => (
  <span className={`relative block overflow-hidden ${className}`}>
    <span className="invisible block">{children}</span>
    <AnimatePresence initial={false} custom={dir}>
      <motion.span key={k} custom={dir} variants={slide} initial="enter" animate="center" exit="exit" className="absolute inset-0 block">
        {children}
      </motion.span>
    </AnimatePresence>
  </span>
);

const pad = (n) => String(n).padStart(2, "0");

export const WorksSlider = () => {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const n = projects.length;
  const go = (d) => { setDir(d); setI((v) => (v + d + n) % n); };

  return (
    <div data-testid="works-slider" className="flex items-center gap-5 sm:gap-8">
      <button onClick={() => scrollToId("work")} data-testid="works-slider-title" className="text-left">
        <span className="block text-[15px] text-[var(--h-ink)]">Selected Works</span>
        <Roll k={i} dir={dir} className="text-xs text-[var(--h-muted)]">{projects[i]?.title}</Roll>
      </button>
      <span className="flex items-baseline gap-1.5 text-[15px] tabular-nums">
        <Roll k={i} dir={dir} className="text-[var(--h-ink)]"><span data-testid="works-slider-counter">{pad(i + 1)}</span></Roll>
        <span className="text-[var(--h-muted)]">/ {pad(n)}</span>
      </span>
      <span className="hidden h-px w-8 bg-[var(--h-line)] sm:block" />
      <div className="flex gap-3 sm:gap-5">
        <Magnetic strength={0.3}>
          <button data-testid="works-slider-prev" onClick={() => go(-1)} aria-label="Previous work" className="grid h-11 w-11 place-items-center rounded-full border border-[var(--h-line)] text-[var(--h-muted)] transition-colors hover:border-[var(--blue)] hover:text-[var(--h-ink)]">
            <ArrowLeft size={18} />
          </button>
        </Magnetic>
        <Magnetic strength={0.3}>
          <button data-testid="works-slider-next" onClick={() => go(1)} aria-label="Next work" className="grid h-11 w-11 place-items-center rounded-full border border-[var(--blue)] text-[var(--h-ink)] shadow-[0_0_20px_rgba(47,123,255,0.35)] transition-colors hover:bg-[var(--blue)] hover:text-white">
            <ArrowRight size={18} />
          </button>
        </Magnetic>
      </div>
    </div>
  );
};
