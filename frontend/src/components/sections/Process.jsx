import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { SectionHead } from "../SectionHead";
import { Reveal } from "../motion/Reveal";
import { steps } from "../../data/site";

export const Process = () => {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  const scale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [0, 1]);

  return (
    <section id="process" data-testid="process-section" className="relative mx-auto max-w-[1400px] px-5 py-28 sm:px-10 md:py-40">
      <SectionHead no="04" eyebrow="Process" lines={["Research → Design", "→ Build → Launch."]} />
      <div ref={ref} className="relative">
        <div className="absolute left-[19px] top-0 h-full w-px bg-white/10 lg:left-0 lg:top-[19px] lg:h-px lg:w-full" />
        <motion.div style={{ scaleY: scale }} className="absolute left-[19px] top-0 h-full w-px origin-top bg-[#7C5CFF] lg:hidden" />
        <motion.div style={{ scaleX: scale }} className="absolute left-0 top-[19px] hidden h-px w-full origin-left bg-[#7C5CFF] lg:block" />
        <ol className="grid gap-12 lg:grid-cols-4 lg:gap-8">
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <Reveal as="li" key={s.no} delay={i * 0.1} className="relative pl-16 lg:pl-0 lg:pt-16">
                <span data-testid={`process-step-${s.no}`} className="absolute left-0 top-0 grid h-10 w-10 place-items-center rounded-full border border-[#7C5CFF]/50 bg-[#0A0A0B] text-[#7C5CFF] shadow-[0_0_24px_rgba(124,92,255,0.35)]">
                  <Icon size={16} />
                </span>
                <span className="font-mono text-xs text-[#A1A1B0]">Step {s.no}</span>
                <h3 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F4F4F6]">{s.title}</h3>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#A1A1B0]">{s.text}</p>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
};
