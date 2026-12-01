import { SectionHead } from "../SectionHead";
import { ProjectCard } from "./ProjectCard";
import { projects } from "../../data/projects";

export const Work = () => (
  <section id="work" data-testid="work-section" className="relative mx-auto max-w-[1400px] px-5 py-28 sm:px-10 md:py-40">
    <SectionHead
      no="02"
      eyebrow="Selected Work"
      lines={["Live products,", "crafted end to end."]}
      aside="Two storefronts designed and built from the ground up — from interface system to production frontend."
    />
    <div className="flex flex-col gap-28 md:gap-40">
      {projects.map((p) => <ProjectCard key={p.id} project={p} />)}
    </div>
  </section>
);
