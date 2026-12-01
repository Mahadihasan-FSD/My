import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { User } from "lucide-react";
import { SectionHead } from "../SectionHead";
import { Reveal } from "../motion/Reveal";
import { tools, skills } from "../../data/site";

const Portrait = () => {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-40, 40]);
  return (
    <div ref={ref} className="relative">
      <div className="absolute -inset-6 rounded-[2rem] bg-[radial-gradient(circle_at_30%_20%,rgba(124,92,255,0.35),transparent_60%)] blur-2xl" />
      <div data-testid="about-portrait-placeholder" className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#111114]">
        <motion.div style={{ y }} className="absolute inset-[-10%] bg-[radial-gradient(circle_at_50%_35%,#1D1D24_0%,#111114_55%,#0A0A0B_100%)]" />
        <div className="absolute inset-0 grid place-items-center">
          <div className="flex flex-col items-center gap-3 text-[#A1A1B0]">
            <span className="grid h-20 w-20 place-items-center rounded-full border border-white/10 bg-white/5"><User size={30} /></span>
            <span className="font-mono text-xs uppercase tracking-[0.25em]">Your portrait here</span>
          </div>
        </div>
        <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-2xl border border-white/10 bg-[#0A0A0B]/60 px-4 py-3 backdrop-blur-xl">
          <span className="font-display text-sm font-medium text-[#F4F4F6]">Mahadi Hasan</span>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#7C5CFF]">Designer / Dev</span>
        </div>
      </div>
    </div>
  );
};

export const About = () => (
  <section id="about" data-testid="about-section" className="relative mx-auto max-w-[1400px] px-5 py-28 sm:px-10 md:py-40">
    <SectionHead no="01" eyebrow="About" lines={["Design with intent,", "code with craft."]} />
    <div className="grid gap-14 md:grid-cols-12 md:gap-10">
      <Reveal className="md:col-span-5 lg:col-span-4"><Portrait /></Reveal>
      <div className="md:col-span-7 md:pl-6 lg:col-span-7 lg:col-start-6">
        <Reveal as="p" className="font-display text-2xl font-medium leading-snug text-[#F4F4F6] sm:text-3xl">
          I'm Mahadi — a UI/UX designer and frontend developer who sits right where{" "}
          <span className="text-[#7C5CFF]">design meets engineering</span>.
        </Reveal>
        <Reveal delay={0.1} as="p" className="mt-6 max-w-xl text-base leading-relaxed text-[#A1A1B0]">
          I shape products from the first sketch to the final deploy — researching the problem, designing a clear and memorable interface, then building it with clean, fast, accessible code. Motion is never decoration for me; it's how an interface explains itself.
        </Reveal>

        <Reveal delay={0.15} className="mt-12">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.25em] text-[#A1A1B0]">Skills</p>
          <div className="flex flex-wrap gap-2">
            {skills.map((s) => (
              <span key={s} className="rounded-full border border-white/10 px-4 py-2 text-sm text-[#F4F4F6]">{s}</span>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.2} className="mt-10">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.25em] text-[#A1A1B0]">Tools</p>
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-4">
            {tools.map((t, i) => (
              <div key={t} data-testid={`tool-${t.toLowerCase().replace(/\s/g, "-")}`} className="group relative bg-[#0A0A0B] px-4 py-6 transition-colors duration-500 hover:bg-[#111114]">
                <span className="font-mono text-[11px] text-[#7C5CFF]">{String(i + 1).padStart(2, "0")}</span>
                <p className="mt-3 font-display text-base font-medium text-[#F4F4F6] transition-transform duration-500 group-hover:translate-x-1">{t}</p>
              </div>
            ))}
            <div className="hidden bg-[#0A0A0B] px-4 py-6 sm:block">
              <span className="font-mono text-[11px] text-[#A1A1B0]">+</span>
              <p className="mt-3 font-display text-base font-medium text-[#A1A1B0]">Always learning</p>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  </section>
);
