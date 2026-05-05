import { experience } from "@/content/experience";
import { SectionHead } from "./section-head";
import { Reveal } from "./reveal";
import type { Experience as ExperienceType } from "@/types";

export function Experience() {
  return (
    <section id="experience" className="py-[120px] sm:py-[120px] py-20">
      <div className="container-x">
        <SectionHead num="02 / Work">
          Selected <em>experience.</em>
        </SectionHead>

        <div>
          {experience.map((item, i) => (
            <Reveal key={item.company} delay={i * 0.05}>
              <ExperienceItem item={item} isLast={i === experience.length - 1} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ExperienceItem({
  item,
  isLast,
}: {
  item: ExperienceType;
  isLast: boolean;
}) {
  return (
    <article
      className={`
        grid gap-6 sm:gap-12
        grid-cols-1 sm:grid-cols-[180px_1fr]
        items-start py-10
        border-t border-border-soft
        ${isLast ? "border-b" : ""}
        transition-colors hover:border-t-border
      `}
    >
      <div className="font-mono text-xs text-fg-muted tracking-wider pt-2">
        {item.period}
      </div>
      <div>
        <h3 className="font-display text-[28px] leading-[1.15] tracking-[-0.02em] mb-1.5">
          {item.role}
        </h3>
        <div className="font-mono text-xs text-fg-muted tracking-wider mb-[18px]">
          {item.company}
          <span className="text-fg-subtle mx-2">·</span>
          {item.location}
        </div>
        <ul className="space-y-2.5">
          {item.bullets.map((bullet) => (
            <li
              key={bullet}
              className="
                relative pl-5 text-[16px] leading-[1.6] font-light max-w-[64ch]
                before:content-[''] before:absolute before:left-0 before:top-[11px]
                before:w-2.5 before:h-px before:bg-accent
              "
            >
              {bullet}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
