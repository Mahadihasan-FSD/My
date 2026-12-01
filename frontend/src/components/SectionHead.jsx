import { MaskLines, Reveal } from "./motion/Reveal";

export const SectionHead = ({ no, eyebrow, lines, aside }) => (
  <div className="mb-14 grid gap-6 md:mb-20 md:grid-cols-12 md:items-end">
    <div className="md:col-span-8">
      <Reveal className="mb-5 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-[#7C5CFF]">
        <span>{no}</span><span className="h-px w-10 bg-[#7C5CFF]/60" /><span>{eyebrow}</span>
      </Reveal>
      <h2 className="font-display text-4xl font-semibold leading-[0.95] tracking-[-0.03em] text-[#F4F4F6] sm:text-5xl lg:text-7xl">
        <MaskLines lines={lines} />
      </h2>
    </div>
    {aside && <Reveal delay={0.2} className="text-sm leading-relaxed text-[#A1A1B0] sm:text-base md:col-span-4">{aside}</Reveal>}
  </div>
);
