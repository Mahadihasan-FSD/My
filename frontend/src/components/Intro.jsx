import { useEffect, useState } from "react";
import { motion, animate } from "framer-motion";
import { Logo } from "./Logo";
import { EASE, EASE_IN_OUT } from "../lib/motion";

export const Intro = ({ onComplete }) => {
  const [n, setN] = useState(0);

  useEffect(() => {
    let t;
    const controls = animate(0, 100, {
      duration: 1.5,
      ease: EASE_IN_OUT,
      onUpdate: (v) => setN(Math.round(v)),
      onComplete: () => { t = setTimeout(onComplete, 200); },
    });
    return () => { controls.stop(); clearTimeout(t); };
  }, [onComplete]);

  return (
    <motion.div
      data-testid="intro-overlay"
      className="fixed inset-0 z-[80] flex flex-col justify-between bg-[#0A0A0B] p-6 sm:p-10"
      exit={{ y: "-100%", transition: { duration: 1.1, ease: EASE_IN_OUT } }}
    >
      <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.25em] text-[#A1A1B0]">
        <span>Mahadi Hasan</span>
        <span>Portfolio</span>
      </div>
      <div className="flex flex-col items-center gap-6">
        <motion.div initial={{ scale: 0.6, opacity: 0, rotate: -12 }} animate={{ scale: 1, opacity: 1, rotate: 0 }} transition={{ duration: 1, ease: EASE }}>
          <Logo className="h-16 w-16 text-[#F4F4F6]" />
        </motion.div>
        <div className="overflow-hidden">
          <motion.p initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ duration: 0.9, ease: EASE, delay: 0.2 }} className="font-display text-sm tracking-[0.3em] text-[#F4F4F6] uppercase">
            Design · Motion · Code
          </motion.p>
        </div>
      </div>
      <div className="flex items-end justify-between">
        <div className="h-px w-1/2 bg-white/10">
          <div className="h-px bg-[#7C5CFF]" style={{ width: `${n}%` }} />
        </div>
        <span data-testid="intro-counter" className="font-display text-6xl font-light tabular-nums text-[#F4F4F6] sm:text-8xl">
          {String(n).padStart(3, "0")}
        </span>
      </div>
    </motion.div>
  );
};
