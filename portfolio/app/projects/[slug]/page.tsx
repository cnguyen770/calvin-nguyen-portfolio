import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight, ArrowLeft, ArrowRight } from "lucide-react";
import {
  projects,
  getProjectBySlug,
  getProjectSlugs,
} from "@/content/projects";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { Reveal } from "@/components/reveal";
import { ContentBlockRenderer } from "@/components/content-block";

type RouteParams = { slug: string };

export function generateStaticParams(): RouteParams[] {
  return getProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<RouteParams>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) return {};

  return {
    title: project.title,
    description: project.subtitle,
    openGraph: {
      title: `${project.title} — Calvin Nguyen`,
      description: project.subtitle,
      type: "article",
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<RouteParams>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) notFound();

  const currentIndex = projects.findIndex((p) => p.slug === slug);
  const nextProject =
    currentIndex >= 0 && currentIndex < projects.length - 1
      ? projects[currentIndex + 1]
      : null;

  return (
    <>
      <Nav />
      <main>
        <article>
          <header className="pt-40 pb-20 border-b border-border-soft">
            <div className="container-x max-w-[1000px]">
              <Reveal>
                <Link
                  href="/#projects"
                  className="
                    inline-flex items-center gap-2 mb-10
                    font-mono text-xs tracking-wider text-fg-muted
                    hover:text-fg transition-colors
                  "
                >
                  <ArrowLeft size={12} strokeWidth={1.5} />
                  Back to projects
                </Link>
              </Reveal>

              <Reveal delay={0.05}>
                <div className="font-mono text-xs text-accent tracking-wider uppercase mb-6">
                  {project.tag}
                </div>
              </Reveal>

              <Reveal delay={0.1}>
                <h1 className="
                  font-display font-light
                  text-[clamp(44px,8vw,104px)] leading-[0.96] tracking-[-0.04em]
                  mb-8
                ">
                  {project.title}
                </h1>
              </Reveal>

              <Reveal delay={0.15}>
                <p className="
                  font-display italic text-accent font-normal
                  text-[clamp(20px,2.5vw,28px)] leading-[1.3] max-w-[40ch]
                  mb-14
                ">
                  {project.subtitle}
                </p>
              </Reveal>

              <Reveal delay={0.2}>
                <dl className="
                  grid gap-8 pt-10 border-t border-border-soft
                  grid-cols-2 sm:grid-cols-4
                  font-mono text-[12px]
                ">
                  {project.period && (
                    <MetaItem label="Period" value={project.period} />
                  )}
                  {project.role && (
                    <MetaItem label="Role" value={project.role} />
                  )}
                  {project.team && (
                    <MetaItem label="Team" value={project.team} />
                  )}
                  <MetaItem
                    label="Stack"
                    value={project.stack.slice(0, 3).join(" · ")}
                  />
                </dl>
              </Reveal>

              <Reveal delay={0.25}>
                <div className="flex flex-wrap gap-6 mt-10 font-mono text-sm">
                  {project.links.github && (
                    <ExternalLink href={project.links.github}>
                      Source code
                    </ExternalLink>
                  )}
                  {project.links.live && (
                    <ExternalLink href={project.links.live}>
                      Live site
                    </ExternalLink>
                  )}
                  {project.links.paper && (
                    <ExternalLink href={project.links.paper}>Paper</ExternalLink>
                  )}
                  {project.links.external?.map((link) => (
                    <ExternalLink key={link.href} href={link.href}>
                      {link.label}
                    </ExternalLink>
                  ))}
                </div>
              </Reveal>
            </div>
          </header>

          <div className="container-x max-w-[1000px] py-24">
            <Reveal>
              <div>
                {project.content.map((block, i) => (
                  <ContentBlockRenderer key={i} block={block} />
                ))}
              </div>
            </Reveal>

            <Reveal>
              <div className="mt-24 pt-12 border-t border-border-soft">
                <h3 className="font-mono text-xs text-accent uppercase tracking-widest mb-5">
                  Full stack
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <span
                      key={item}
                      className="
                        font-mono text-[12px] px-3 py-1.5 rounded-[2px]
                        text-accent bg-accent/[0.08] border border-accent/20
                      "
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {nextProject && (
            <nav
              aria-label="Next project"
              className="border-t border-border-soft"
            >
              <Link
                href={`/projects/${nextProject.slug}`}
                className="
                  group block py-20 transition-colors
                  hover:bg-bg-elev/40
                "
              >
                <div className="container-x max-w-[1000px] flex items-end justify-between gap-8">
                  <div>
                    <div className="font-mono text-xs text-fg-muted uppercase tracking-widest mb-3">
                      Next project
                    </div>
                    <h3 className="font-display text-[clamp(32px,5vw,56px)] font-normal tracking-[-0.02em] leading-[1.05]">
                      {nextProject.title}
                    </h3>
                  </div>
                  <ArrowRight
                    size={32}
                    strokeWidth={1}
                    className="shrink-0 text-accent transition-transform group-hover:translate-x-2"
                  />
                </div>
              </Link>
            </nav>
          )}
        </article>
      </main>
      <Footer />
    </>
  );
}

function MetaItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-fg-subtle uppercase tracking-widest mb-1.5">
        {label}
      </dt>
      <dd className="text-fg leading-snug">{value}</dd>
    </div>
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
      className="group inline-flex items-center gap-1.5 text-fg-muted hover:text-accent transition-colors"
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
