import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { EASE_IN_OUT, EASE } from "../../lib/motion";

const frame = {
  hidden: { clipPath: "inset(18% 12% 18% 12% round 28px)" },
  show: { clipPath: "inset(0% 0% 0% 0% round 28px)", transition: { duration: 1.4, ease: EASE_IN_OUT } },
};
const img = { hidden: { scale: 1.3 }, show: { scale: 1, transition: { duration: 1.6, ease: EASE } } };

export const ProjectCard = ({ project }) => {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-6%", "6%"]);

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <motion.article ref={ref} initial={reduce ? false : "hidden"} whileInView="show" viewport={{ once: true, amount: 0.15 }} data-testid={`project-card-${project.id}`} className="group">
      <a href={project.url} target="_blank" rel="noopener noreferrer" data-cursor="View" onMouseMove={onMove} data-testid={`project-link-${project.id}`} className="relative block" aria-label={`Visit ${project.title} live site`}>
        <motion.div variants={frame} className="relative aspect-[4/3] overflow-hidden rounded-[28px] bg-[#111114] sm:aspect-[16/10]">
          <motion.div style={{ y }} className="absolute inset-[-7%]">
            <motion.img variants={img} src={project.image} alt={`${project.title} website preview`} loading="lazy" className="h-full w-full object-cover object-top transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]" />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B]/80 via-[#0A0A0B]/10 to-transparent" />
          <div className="spotlight pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-white/15 bg-[#0A0A0B]/60 px-3 py-1.5 backdrop-blur-xl sm:left-6 sm:top-6">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span className="font-mono text-[11px] text-[#F4F4F6]">{project.domain}</span>
          </div>
          <div className="absolute bottom-4 right-4 grid h-14 w-14 place-items-center rounded-full bg-[#F4F4F6] text-[#0A0A0B] transition-transform duration-500 group-hover:rotate-45 group-hover:scale-110 sm:bottom-6 sm:right-6 sm:h-16 sm:w-16">
            <ArrowUpRight size={22} />
          </div>
          <span className="absolute bottom-3 left-5 font-display text-[clamp(3rem,10vw,8rem)] font-bold leading-none text-white/10 sm:left-8">{project.index}</span>
        </motion.div>
      </a>

      <div className="mt-8 grid gap-6 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="mb-2 font-mono text-xs uppercase tracking-[0.25em]" style={{ color: project.tint }}>{project.category}</p>
          <h3 className="font-display text-3xl font-semibold tracking-tight text-[#F4F4F6] sm:text-5xl">{project.title}</h3>
        </div>
        <p className="text-sm leading-relaxed text-[#A1A1B0] sm:text-base md:col-span-4">{project.summary}</p>
        <dl className="grid grid-cols-2 gap-4 text-sm md:col-span-3 md:grid-cols-1">
          <div>
            <dt className="mb-1 font-mono text-[11px] uppercase tracking-[0.2em] text-[#A1A1B0]">Role</dt>
            <dd className="text-[#F4F4F6]">{project.role.join(" + ")}</dd>
          </div>
          <div>
            <dt className="mb-1 font-mono text-[11px] uppercase tracking-[0.2em] text-[#A1A1B0]">Tech</dt>
            <dd className="text-[#F4F4F6]">{project.tech.join(", ")}</dd>
          </div>
          <a href={project.url} target="_blank" rel="noopener noreferrer" data-testid={`project-live-link-${project.id}`} className="col-span-2 inline-flex items-center gap-2 font-medium text-[#7C5CFF] underline-offset-4 hover:underline md:col-span-1">
            Live site <ArrowUpRight size={16} />
          </a>
        </dl>
      </div>
    </motion.article>
  );
};
