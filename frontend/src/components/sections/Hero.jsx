import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform, useScroll, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Magnetic } from "../motion/Magnetic";
import { site } from "../../data/site";
import { scrollToId, EASE } from "../../lib/motion";

const Chars = ({ text, ready, delay = 0, className = "" }) => (
  <span className={`inline-flex overflow-hidden pb-[0.06em] ${className}`} aria-hidden>
    {text.split("").map((c, i) => (
      <motion.span
        key={i}
        className="inline-block"
        initial={{ y: "105%" }}
        animate={ready ? { y: "0%" } : {}}
        transition={{ duration: 1.1, ease: EASE, delay: delay + i * 0.045 }}
      >
        {c}
      </motion.span>
    ))}
  </span>
);

const Line = ({ children, ready, delay }) => (
  <span className="block overflow-hidden">
    <motion.span className="block" initial={{ y: "110%" }} animate={ready ? { y: "0%" } : {}} transition={{ duration: 1, ease: EASE, delay }}>
      {children}
    </motion.span>
  </span>
);

const useMouse = (reduce) => {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const onMove = (e) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  return { sx, sy, onMove };
};

export const Hero = ({ ready }) => {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { sx, sy, onMove } = useMouse(reduce);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const nameY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "35%"]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, reduce ? 1 : 0]);
  const rotX = useTransform(sy, [-0.5, 0.5], [7, -7]);
  const rotY = useTransform(sx, [-0.5, 0.5], [-9, 9]);
  const o1x = useTransform(sx, [-0.5, 0.5], [-70, 70]);
  const o1y = useTransform(sy, [-0.5, 0.5], [-50, 50]);
  const o2x = useTransform(sx, [-0.5, 0.5], [50, -50]);
  const o2y = useTransform(sy, [-0.5, 0.5], [40, -40]);
  const orbsY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 200]);

  return (
    <section id="hero" ref={ref} onMouseMove={onMove} data-testid="hero-section" className="relative flex min-h-[100svh] flex-col overflow-hidden" style={{ perspective: 1200 }}>
      <motion.div style={{ y: orbsY }} className="pointer-events-none absolute inset-0">
        <motion.div style={{ x: o1x, y: o1y }} className="absolute -left-[10%] top-[8%]">
          <div className="orb float-a h-[42vmax] w-[42vmax] bg-[radial-gradient(circle,rgba(124,92,255,0.45)_0%,rgba(10,10,11,0)_65%)]" />
        </motion.div>
        <motion.div style={{ x: o2x, y: o2y }} className="absolute -right-[12%] bottom-[-10%]">
          <div className="orb float-b h-[38vmax] w-[38vmax] bg-[radial-gradient(circle,rgba(78,46,219,0.4)_0%,rgba(10,10,11,0)_65%)]" />
        </motion.div>
        <motion.div style={{ x: o2x, y: o1y }} className="absolute left-[55%] top-[20%]">
          <div className="orb float-a h-40 w-40 bg-[#A993FF]/30" />
        </motion.div>
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:88px_88px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" />
      </motion.div>

      <motion.div style={{ opacity: fade }} className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-end px-5 pb-10 pt-32 sm:px-10 sm:pb-14">
        <motion.div style={{ x: o2x, y: o2y }} initial={{ opacity: 0, scale: 0.6 }} animate={ready ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 1.2, ease: EASE, delay: 1 }} className="absolute right-10 top-36 hidden lg:block" aria-hidden>
          <div className="relative grid h-40 w-40 place-items-center rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-xl">
            <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full animate-[spin_22s_linear_infinite]">
              <defs><path id="circ" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" /></defs>
              <text className="fill-[#A1A1B0] font-mono text-[8px] uppercase"><textPath href="#circ" textLength="236" lengthAdjust="spacing">Design · Motion · Code · Perform · </textPath></text>
            </svg>
            <span className="h-3 w-3 rounded-full bg-[#7C5CFF] shadow-[0_0_24px_#7C5CFF]" />
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : {}} transition={{ duration: 1, delay: 0.5 }} className="mb-8 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.25em] text-[#A1A1B0] sm:text-xs">
          <span className="pulse-dot h-2 w-2 rounded-full bg-[#7C5CFF] shadow-[0_0_12px_#7C5CFF]" />
          <span data-testid="hero-role">{site.role}</span>
        </motion.div>

        <motion.h1 style={{ y: nameY, rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d" }} className="font-display font-bold uppercase leading-[0.86] tracking-[-0.04em] text-[#F4F4F6] text-[clamp(4rem,20vw,13.5rem)]" data-testid="hero-name">
          <span className="sr-only">{site.name}</span>
          <span className="block"><Chars text="Mahadi" ready={ready} delay={0.15} /></span>
          <span className="flex items-end gap-[0.12em]">
            <Chars text="Hasan" ready={ready} delay={0.35} className="text-outline" />
            <motion.span initial={{ scale: 0 }} animate={ready ? { scale: 1 } : {}} transition={{ duration: 0.8, ease: EASE, delay: 0.9 }} className="mb-[0.14em] inline-block h-[0.16em] w-[0.16em] rounded-full bg-[#7C5CFF] shadow-[0_0_40px_rgba(124,92,255,0.8)]" />
          </span>
        </motion.h1>

        <div className="mt-10 grid gap-8 border-t border-white/10 pt-8 md:grid-cols-12 md:items-end">
          <p className="font-display text-xl font-medium leading-snug text-[#F4F4F6] sm:text-2xl md:col-span-6 lg:col-span-5" data-testid="hero-tagline">
            <Line ready={ready} delay={0.8}>I design interfaces people remember,</Line>
            <Line ready={ready} delay={0.9}><span className="text-[#A1A1B0]">and build them to perform.</span></Line>
          </p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9, ease: EASE, delay: 1.05 }} className="flex flex-wrap gap-3 md:col-span-6 md:justify-end lg:col-span-7">
            <Magnetic>
              <button data-testid="hero-view-work-button" onClick={() => scrollToId("work")} className="group flex items-center gap-3 rounded-full bg-[#7C5CFF] px-7 py-4 text-sm font-semibold text-white shadow-[0_0_40px_rgba(124,92,255,0.35)] transition-shadow hover:shadow-[0_0_60px_rgba(124,92,255,0.6)]">
                View Work <ArrowDownRight size={18} className="transition-transform duration-500 group-hover:rotate-[-45deg]" />
              </button>
            </Magnetic>
            <Magnetic>
              <button data-testid="hero-contact-button" onClick={() => scrollToId("contact")} className="group flex items-center gap-3 rounded-full border border-white/15 px-7 py-4 text-sm font-semibold text-[#F4F4F6] transition-colors hover:border-white/40 hover:bg-white/5">
                Contact <ArrowUpRight size={18} className="transition-transform duration-500 group-hover:rotate-45" />
              </button>
            </Magnetic>
          </motion.div>
        </div>
      </motion.div>
      <motion.div initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : {}} transition={{ delay: 1.4 }} className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-[#A1A1B0] lg:flex">
        Scroll
        <span className="relative h-10 w-px overflow-hidden bg-white/10"><span className="absolute inset-x-0 top-0 h-1/2 animate-pulse bg-[#7C5CFF]" /></span>
      </motion.div>
    </section>
  );
};
