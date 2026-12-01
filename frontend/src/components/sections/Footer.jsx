import { ArrowUp } from "lucide-react";
import { Magnetic } from "../motion/Magnetic";
import { MaskLines } from "../motion/Reveal";
import { Logo } from "../Logo";
import { site, navLinks } from "../../data/site";
import { scrollToId } from "../../lib/motion";

export const Footer = () => (
  <footer data-testid="footer" className="relative overflow-hidden border-t border-white/10">
    <div className="mx-auto max-w-[1400px] px-5 pb-10 pt-20 sm:px-10">
      <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <h2 className="font-display text-5xl font-semibold leading-[0.9] tracking-[-0.04em] text-[#F4F4F6] sm:text-7xl lg:text-8xl">
          <MaskLines lines={["Let's build", <span key="b" className="text-[#7C5CFF]">something great.</span>]} />
        </h2>
        <Magnetic>
          <button data-testid="footer-back-to-top" onClick={() => scrollToId("hero")} aria-label="Back to top" className="grid h-20 w-20 place-items-center rounded-full border border-white/15 text-[#F4F4F6] transition-colors hover:border-[#7C5CFF] hover:bg-[#7C5CFF]">
            <ArrowUp size={22} />
          </button>
        </Magnetic>
      </div>
      <div className="mt-16 flex flex-col gap-6 border-t border-white/10 pt-8 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3 text-[#F4F4F6]">
          <Logo className="h-6 w-6" />
          <span className="text-sm text-[#A1A1B0]">© {new Date().getFullYear()} {site.name}. Designed & built with care.</span>
        </div>
        <ul className="flex flex-wrap gap-6">
          {navLinks.map((l) => (
            <li key={l.id}>
              <button data-testid={`footer-link-${l.id}`} onClick={() => scrollToId(l.id)} className="font-mono text-xs uppercase tracking-[0.2em] text-[#A1A1B0] transition-colors hover:text-[#F4F4F6]">{l.label}</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </footer>
);
