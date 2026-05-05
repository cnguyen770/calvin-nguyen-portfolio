import { projects } from "@/content/projects";
import { SectionHead } from "./section-head";
import { ProjectCard } from "./project-card";
import { Reveal } from "./reveal";

export function ProjectsSection() {
  return (
    <section id="projects" className="py-[120px] sm:py-[120px] py-20">
      <div className="container-x">
        <SectionHead num="03 / Projects">
          Things I've <em>built.</em>
        </SectionHead>

        <div className="grid gap-7 md:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal
              key={project.slug}
              delay={i * 0.08}
              className={project.featured ? "md:col-span-2" : ""}
            >
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
