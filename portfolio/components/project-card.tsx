import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import type { Project } from "@/types";
import { cn } from "@/lib/utils";

export function ProjectCard({ project }: { project: Project }) {
  const featured = project.featured;

  return (
    <article
      className={cn(
        "group relative flex flex-col gap-5",
        "rounded-[4px] border border-border-soft bg-bg-elev p-9",
        "transition-all duration-300",
        "hover:border-border hover:-translate-y-0.5",
        "overflow-hidden",
        featured && "md:col-span-2 md:p-12",
      )}
    >
      <span
        aria-hidden
        className="
          absolute top-0 inset-x-0 h-px
          bg-gradient-to-r from-transparent via-accent to-transparent
          opacity-0 group-hover:opacity-60 transition-opacity duration-500
        "
      />

      <header className="flex items-baseline justify-between gap-6">
        <h3
          className={cn(
            "font-display font-normal leading-[1.15] tracking-[-0.02em]",
            featured ? "text-[42px]" : "text-[28px]",
          )}
        >
          <TitleWithAccent title={project.title} />
        </h3>
        <span className="font-mono text-[10px] uppercase tracking-widest text-fg-subtle whitespace-nowrap pt-1.5">
          {project.tag}
        </span>
      </header>

      <p
        className={cn(
          "leading-[1.6] font-light max-w-[62ch]",
          featured ? "text-[17px]" : "text-[15.5px]",
        )}
      >
        {project.summary}
      </p>

      <div className="flex flex-wrap gap-1.5">
        {project.stack.map((item) => (
          <span
            key={item}
            className="
              font-mono text-[11px] px-2.5 py-1 rounded-[2px]
              text-accent bg-accent/[0.08] border border-accent/20
            "
          >
            {item}
          </span>
        ))}
      </div>

      <footer className="mt-auto pt-4 flex flex-wrap items-center gap-5 border-t border-border-soft font-mono text-xs">
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1.5 text-fg-muted hover:text-accent transition-colors"
        >
          Case study
          <ArrowRight
            size={12}
            strokeWidth={1.5}
            className="transition-transform group-hover:translate-x-0.5"
          />
        </Link>
        {project.links.github && (
          <ExternalLink href={project.links.github}>Source</ExternalLink>
        )}
        {project.links.live && (
          <ExternalLink href={project.links.live}>Live</ExternalLink>
        )}
        {project.links.external?.map((link) => (
          <ExternalLink key={link.href} href={link.href}>
            {link.label}
          </ExternalLink>
        ))}
      </footer>
    </article>
  );
}

function ExternalLink({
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
      className="inline-flex items-center gap-1.5 text-fg-muted hover:text-accent transition-colors"
    >
      {children}
      <ArrowUpRight size={12} strokeWidth={1.5} />
    </a>
  );
}

function TitleWithAccent({ title }: { title: string }) {
  const lastSpace = title.lastIndexOf(" ");
  if (lastSpace === -1) {
    return <em className="italic text-accent font-normal">{title}</em>;
  }
  const head = title.slice(0, lastSpace);
  const tail = title.slice(lastSpace + 1);
  return (
    <>
      {head}{" "}
      <em className="italic text-accent font-normal">{tail}</em>
    </>
  );
}
