import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform, useScroll, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Magnetic } from "../motion/Magnetic";
import { GlowCurves } from "../hero/GlowCurves";
import { Portrait } from "../hero/Portrait";
import { WorksSlider } from "../hero/WorksSlider";
import { scrollToId, EASE } from "../../lib/motion";

const Chars = ({ text, ready, delay, className = "" }) => (
  <span className="block overflow-hidden pb-[0.04em]" aria-hidden>
    {text.split("").map((c, i) => (
      <motion.span
        key={i}
        className={`inline-block ${className}`}
        initial={{ y: "100%", opacity: 0, filter: "blur(8px)" }}
        animate={ready ? { y: "0%", opacity: 1, filter: "blur(0px)" } : {}}
        transition={{ duration: 1, ease: EASE, delay: delay + i * 0.06 }}
      >
        {c}
      </motion.span>
    ))}
  </span>
);

const Line = ({ ready, delay, children }) => (
  <span className="block overflow-hidden pb-[0.1em]">
    <motion.span className="block" initial={{ y: "110%" }} animate={ready ? { y: "0%" } : {}} transition={{ duration: 1.1, ease: EASE, delay }}>
      {children}
    </motion.span>
  </span>
);

const Fade = ({ ready, delay, className = "", children }) => (
  <motion.div className={className} initial={{ opacity: 0, y: 18 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9, ease: EASE, delay }}>
    {children}
  </motion.div>
);

const ScrollCue = () => (
  <button onClick={() => scrollToId("about")} data-testid="hero-scroll-cue" className="flex items-center gap-5 text-[15px] text-[var(--h-ink)]">
    <span className="flex flex-col items-center gap-2">
      <span className="h-5 w-px bg-[var(--h-line)]" />
      <span className="flex h-10 w-6 justify-center rounded-full border border-[var(--h-ink)]/80 pt-2"><span className="wheel h-2 w-[2px] rounded-full bg-[var(--h-ink)]" /></span>
      <span className="h-5 w-px bg-[var(--h-line)]" />
    </span>
    Scroll to explore
  </button>
);

export const HomeHero = ({ ready }) => {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 50, damping: 18 });
  const sy = useSpring(my, { stiffness: 50, damping: 18 });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const opacity = useTransform(scrollYProgress, [0.3, 0.9], [1, reduce ? 1 : 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 0.9]);
  const orbX = useTransform(sx, [-0.5, 0.5], [-40, 40]);
  const orbY = useTransform(sy, [-0.5, 0.5], [-30, 30]);

  const onMove = (e) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <section id="hero" ref={ref} onMouseMove={onMove} data-testid="hero-section" className="relative overflow-hidden" style={{ background: "linear-gradient(180deg, var(--h-bg1) 0%, var(--h-bg2) 100%)" }}>
      <motion.div style={{ opacity, scale }} className="relative flex min-h-[100svh] flex-col">
        <motion.div style={{ x: orbX, y: orbY }} className="pointer-events-none absolute inset-0" aria-hidden>
          <div className="orb float-a right-[8%] top-[-10%] h-[46vmax] w-[46vmax] bg-[radial-gradient(circle,rgba(47,123,255,0.28),transparent_65%)]" />
          <div className="orb float-b bottom-[-20%] left-[-10%] h-[36vmax] w-[36vmax] bg-[radial-gradient(circle,rgba(30,91,255,0.16),transparent_65%)]" />
        </motion.div>
        <GlowCurves ready={ready} />
        <Portrait ready={ready} sx={sx} sy={sy} scrollY={scrollYProgress} />

        <div className="relative z-10 mx-auto flex w-full max-w-[1600px] flex-1 flex-col justify-end px-5 pb-8 pt-[46vh] sm:px-10 sm:pt-[40vh] lg:justify-center lg:px-[4.5%] lg:pb-36 lg:pt-24">
          <Fade ready={ready} delay={0.3} className="mb-6 flex items-center gap-6 lg:mb-10">
            <span className="hidden h-px w-24 bg-[var(--h-line)] sm:block" />
            <p data-testid="hero-role" className="text-[11px] font-medium uppercase leading-[1.7] tracking-[0.28em] text-[var(--h-ink)] sm:text-[13px]">
              UI/UX Designer &amp;<br />AI-Assisted Web Developer
            </p>
          </Fade>

          <h1 data-testid="hero-name" className="font-wide uppercase leading-[0.9] tracking-[-0.01em] text-[15.5vw] sm:text-[11vw] lg:text-[6.2vw] 2xl:text-[7.5rem]">
            <span className="sr-only">Mahadi Hasan</span>
            <Chars text="MAHADI" ready={ready} delay={0.45} className="text-[var(--h-ink)]" />
            <Chars text="HASAN" ready={ready} delay={0.75} className="text-blue-grad" />
          </h1>

          <p data-testid="hero-headline" className="font-serif-i mt-5 text-[2.6rem] leading-[1.02] text-[var(--h-ink)] sm:text-5xl lg:mt-6 lg:text-[3.3rem]">
            <Line ready={ready} delay={1.15}>Designing <span className="bg-gradient-to-r from-[var(--h-ink)] to-[var(--h-muted)] bg-clip-text text-transparent">Digital</span></Line>
            <Line ready={ready} delay={1.3}><span className="text-[var(--blue)]">Experiences</span>.</Line>
          </p>

          <Fade ready={ready} delay={1.5}>
            <p data-testid="hero-description" className="mt-6 max-w-[26rem] text-[15px] leading-relaxed text-[var(--h-muted)] sm:text-[17px] lg:mt-6">
              I craft intuitive interfaces and build modern web experiences with creativity and innovation.
            </p>
          </Fade>

          <Fade ready={ready} delay={1.65} className="mt-8 flex flex-wrap items-center gap-8 lg:mt-8 lg:gap-16">
            <Magnetic>
              <button data-testid="hero-explore-work-button" onClick={() => scrollToId("work")} className="group flex items-center gap-4 rounded-full border border-[var(--blue)] px-7 py-4 text-[15px] font-medium text-[var(--h-ink)] shadow-[0_0_24px_rgba(47,123,255,0.25)] transition-colors hover:bg-[var(--blue)] hover:text-white">
                Explore My Work <ArrowRight size={18} className="transition-transform duration-500 group-hover:translate-x-1" />
              </button>
            </Magnetic>
            <Magnetic strength={0.25}>
              <button data-testid="hero-lets-talk-link" onClick={() => scrollToId("contact")} className="group flex items-center gap-5 text-[15px] font-medium text-[var(--h-ink)]">
                Let's Talk <span className="h-px w-14 bg-[var(--h-muted)] transition-all duration-500 group-hover:w-20 group-hover:bg-[var(--blue)]" />
              </button>
            </Magnetic>
          </Fade>
        </div>

        <Fade ready={ready} delay={1.9} className="relative z-10 mx-auto flex w-full max-w-[1600px] flex-col-reverse gap-6 px-5 pb-6 sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:absolute lg:inset-x-0 lg:bottom-0 lg:px-[4.5%] lg:pb-8">
          <ScrollCue />
          <WorksSlider />
        </Fade>
      </motion.div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-16 bg-gradient-to-b from-transparent to-[var(--site-bg)]" />
    </section>
  );
};
