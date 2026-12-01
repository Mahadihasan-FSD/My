import { SectionHead } from "../SectionHead";
import { Reveal } from "../motion/Reveal";
import { services } from "../../data/site";

const spans = ["lg:col-span-4", "lg:col-span-2", "lg:col-span-6"];

const ServiceCard = ({ s, span, delay }) => {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  const Icon = s.icon;
  return (
    <Reveal delay={delay} className={`col-span-6 ${span}`}>
      <div onMouseMove={onMove} data-testid={`service-card-${s.no}`} className="group relative flex h-full min-h-[320px] flex-col justify-between overflow-hidden rounded-[24px] border border-white/10 bg-[#111114] p-7 transition-colors duration-500 hover:border-[#7C5CFF]/40 sm:p-10">
        <div className="spotlight pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <div className="relative flex items-start justify-between">
          <span className="grid h-14 w-14 place-items-center rounded-2xl border border-white/10 bg-[#0A0A0B] text-[#7C5CFF] transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
            <Icon size={24} />
          </span>
          <span className="font-mono text-sm text-[#A1A1B0]">{s.no}</span>
        </div>
        <div className="relative mt-12">
          <h3 className="font-display text-3xl font-semibold tracking-tight text-[#F4F4F6] sm:text-4xl">{s.title}</h3>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#A1A1B0] sm:text-base">{s.text}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {s.items.map((it) => (
              <li key={it} className="rounded-full border border-white/10 bg-[#0A0A0B]/60 px-3 py-1.5 text-xs text-[#F4F4F6]">{it}</li>
            ))}
          </ul>
        </div>
      </div>
    </Reveal>
  );
};

export const Services = () => (
  <section id="services" data-testid="services-section" className="relative mx-auto max-w-[1400px] px-5 py-28 sm:px-10 md:py-40">
    <SectionHead no="03" eyebrow="Services" lines={["What I can do", "for your product."]} />
    <div className="grid grid-cols-6 gap-4 md:gap-5">
      {services.map((s, i) => <ServiceCard key={s.no} s={s} span={spans[i]} delay={i * 0.08} />)}
    </div>
  </section>
);
