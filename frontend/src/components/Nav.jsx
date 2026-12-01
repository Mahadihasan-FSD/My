import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { Magnetic } from "./motion/Magnetic";
import { navLinks } from "../data/site";
import { scrollToId, EASE } from "../lib/motion";

export const Nav = ({ ready }) => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const go = (id) => { setOpen(false); scrollToId(id); };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={ready ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 1, ease: EASE, delay: 0.6 }}
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${scrolled ? "bg-[#0A0A0B]/70 backdrop-blur-xl border-b border-white/5" : ""}`}
      >
        <nav className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-4 sm:px-10">
          <button data-testid="nav-logo" onClick={() => go("hero")} className="flex items-center gap-2 text-[#F4F4F6]" aria-label="Back to top">
            <Logo className="h-7 w-7" />
            <span className="font-display text-sm font-semibold tracking-tight">mahadi<span className="text-[#7C5CFF]">/</span>studio</span>
          </button>
          <ul className="hidden items-center gap-8 md:flex">
            {navLinks.map((l) => (
              <li key={l.id}>
                <button data-testid={`nav-link-${l.id}`} onClick={() => go(l.id)} className="group relative font-mono text-xs uppercase tracking-[0.2em] text-[#A1A1B0] transition-colors hover:text-[#F4F4F6]">
                  {l.label}
                  <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-[#7C5CFF] transition-transform duration-500 group-hover:scale-x-100" />
                </button>
              </li>
            ))}
          </ul>
          <div className="hidden md:block">
            <Magnetic>
              <button data-testid="nav-cta-button" onClick={() => go("contact")} className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-[#F4F4F6] transition-colors hover:border-[#7C5CFF] hover:bg-[#7C5CFF]">
                Let's talk
              </button>
            </Magnetic>
          </div>
          <button data-testid="nav-menu-toggle" onClick={() => setOpen((o) => !o)} className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-[#F4F4F6] md:hidden" aria-label="Toggle menu">
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </nav>
      </motion.header>
      <AnimatePresence>
        {open && (
          <motion.div
            data-testid="mobile-menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: EASE }}
            className="fixed inset-0 z-40 flex flex-col justify-center bg-[#0A0A0B] px-6 md:hidden"
          >
            {navLinks.map((l, i) => (
              <motion.button
                key={l.id}
                data-testid={`mobile-nav-link-${l.id}`}
                onClick={() => go(l.id)}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + i * 0.06, duration: 0.6, ease: EASE }}
                className="flex items-baseline gap-4 border-b border-white/10 py-4 text-left font-display text-4xl font-medium text-[#F4F4F6]"
              >
                <span className="font-mono text-xs text-[#7C5CFF]">0{i + 1}</span>
                {l.label}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
