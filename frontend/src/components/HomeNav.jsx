import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sun, Moon } from "lucide-react";
import { Magnetic } from "./motion/Magnetic";
import { useTheme } from "../lib/theme";
import { scrollToId, EASE } from "../lib/motion";

const links = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "work", label: "Works" },
  { id: "contact", label: "Contact" },
];

const useActive = () => {
  const [active, setActive] = useState("hero");
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting && links.some((l) => l.id === e.target.id)) setActive(e.target.id); }),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    links.forEach((l) => { const el = document.getElementById(l.id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);
  return active;
};

const Available = ({ className = "" }) => (
  <span data-testid="nav-available-pill" className={`items-center gap-2.5 rounded-full border border-[var(--h-line)] px-4 py-2 text-[13px] text-[var(--h-ink)] ${className}`}>
    <span className="blink h-2 w-2 rounded-full bg-[#22C55E]" /> Available for projects
  </span>
);

export const HomeNav = ({ ready }) => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [theme, toggle] = useTheme();
  const active = useActive();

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
        initial={{ opacity: 0, y: -24 }}
        animate={ready ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1, ease: EASE, delay: 0.5 }}
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${scrolled ? "bg-[var(--h-bg1)]/75 backdrop-blur-xl border-b border-[var(--h-line)]" : ""}`}
      >
        <nav className="mx-auto flex max-w-[1600px] items-center justify-between px-5 py-4 sm:px-10 lg:px-[4.5%] lg:py-6">
          <button data-testid="nav-logo" onClick={() => go("hero")} aria-label="Home" className="font-wide text-[26px] leading-none tracking-[-0.02em] text-[var(--h-ink)] sm:text-[30px]">
            MH<span className="text-[var(--blue)]">.</span>
          </button>
          <ul className="hidden items-center gap-3 md:flex">
            {links.map((l) => (
              <li key={l.id}>
                <button data-testid={`nav-link-${l.id}`} onClick={() => go(l.id)} className={`relative px-5 py-2 text-[15px] transition-colors ${active === l.id ? "font-semibold text-[var(--h-ink)]" : "text-[var(--h-ink)]/80 hover:text-[var(--h-ink)]"}`}>
                  {l.label}
                  {active === l.id && <motion.span layoutId="nav-underline" className="absolute inset-x-0 -bottom-2.5 h-[2px] rounded-full bg-gradient-to-r from-[#2F7BFF] to-[#1E5BFF] shadow-[0_0_12px_#2F7BFF]" />}
                </button>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-3">
            <Available className="hidden lg:inline-flex" />
            <Magnetic strength={0.3}>
              <button data-testid="theme-toggle" onClick={toggle} aria-label="Toggle theme" className="grid h-11 w-11 place-items-center rounded-full border border-[var(--h-line)] text-[var(--h-ink)] transition-colors hover:border-[var(--blue)]">
                {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
              </button>
            </Magnetic>
            <button data-testid="nav-menu-toggle" onClick={() => setOpen((o) => !o)} aria-label="Toggle menu" className="grid h-11 w-11 place-items-center rounded-full border border-[var(--h-line)] text-[var(--h-ink)] md:hidden">
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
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
            className="fixed inset-0 z-40 flex flex-col justify-center gap-2 bg-[var(--h-bg1)] px-6 md:hidden"
          >
            {links.map((l, i) => (
              <motion.button key={l.id} data-testid={`mobile-nav-link-${l.id}`} onClick={() => go(l.id)} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.06, duration: 0.6, ease: EASE }} className="flex items-baseline gap-4 border-b border-[var(--h-line)] py-4 text-left font-wide text-4xl text-[var(--h-ink)]">
                <span className="font-mono text-xs font-normal text-[var(--blue)]">0{i + 1}</span>{l.label}
              </motion.button>
            ))}
            <Available className="mt-8 inline-flex self-start" />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
