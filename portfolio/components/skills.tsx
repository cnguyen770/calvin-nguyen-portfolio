import { skills } from "@/content/skills";
import { SectionHead } from "./section-head";
import { Reveal } from "./reveal";

export function Skills() {
  return (
    <section id="skills" className="py-[120px] sm:py-[120px] py-20">
      <div className="container-x">
        <SectionHead num="04 / Toolkit">
          What I <em>work with.</em>
        </SectionHead>

        <div className="grid gap-12 md:grid-cols-3">
          {skills.map((group, i) => (
            <Reveal key={group.title} delay={i * 0.08}>
              <h3 className="
                font-mono text-xs text-accent uppercase tracking-[0.14em] font-normal
                mb-5 pb-3.5 border-b border-border-soft
              ">
                {group.title}
              </h3>
              <ul className="space-y-2.5">
                {group.skills.map((skill) => (
                  <li key={skill} className="text-[16px] font-light">
                    {skill}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
