import { ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import { Reveal } from "./reveal";

export function Contact() {
  return (
    <section id="contact" className="pt-[160px] pb-[120px] border-t border-border-soft">
      <div className="container-x max-w-[900px]">
        <Reveal>
          <span className="eyebrow block mb-8">05 / Contact</span>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="
            mb-12 font-display font-normal
            text-[clamp(48px,9vw,120px)]
            leading-[0.96] tracking-[-0.04em]
          ">
            Let's build <em className="italic text-accent">something.</em>
          </h2>
        </Reveal>

        <Reveal delay={0.2}>
          <a
            href={`mailto:${site.email}`}
            className="
              inline-block font-display italic font-normal
              text-[clamp(24px,3.5vw,38px)] tracking-[-0.01em]
              pb-1 border-b border-fg-subtle
              transition-colors mb-14
              hover:text-accent hover:border-accent
            "
          >
            {site.email}
          </a>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="flex flex-wrap gap-10 font-mono text-sm tracking-wide">
            <SocialLink href={site.links.linkedin}>LinkedIn</SocialLink>
            <SocialLink href={site.links.github}>GitHub</SocialLink>
            <SocialLink href={site.links.resume}>Résumé</SocialLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function SocialLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex items-center gap-2 text-fg-muted hover:text-accent transition-colors"
    >
      {children}
      <ArrowUpRight
        size={13}
        strokeWidth={1.5}
        className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </a>
  );
}
