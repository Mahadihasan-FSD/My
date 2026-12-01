import { Fragment } from "react";

const words = ["Interfaces people remember", "Built to perform", "Design", "Motion", "Code"];

export const Marquee = () => {
  const row = (k) => (
    <div key={k} className="flex shrink-0 items-center">
      {words.map((w) => (
        <Fragment key={w + k}>
          <span className="px-6 font-display text-5xl font-medium italic tracking-tight text-[#F4F4F6] sm:px-10 sm:text-7xl lg:text-8xl">{w}</span>
          <span className="h-3 w-3 shrink-0 rotate-45 bg-[#7C5CFF] sm:h-4 sm:w-4" />
        </Fragment>
      ))}
    </div>
  );
  return (
    <section data-testid="marquee-section" aria-hidden className="relative overflow-hidden border-y border-white/10 py-10 sm:py-14">
      <div className="marquee-track flex w-max">{[0, 1].map(row)}</div>
    </section>
  );
};
