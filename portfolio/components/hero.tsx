import { site } from "@/content/site";
import { Reveal } from "./reveal";
import { StatusPill } from "./status-pill";

export function Hero() {
  return (
    <section
      id="top"
      className="min-h-screen flex flex-col justify-center pt-36 pb-20 relative"
    >
      <div className="container-x">
        <Reveal className="flex items-center justify-between gap-6 mb-14 flex-wrap">
          <StatusPill label={site.availability} />
          <span className="eyebrow">Portfolio · MMXXVI</span>
        </Reveal>

        <Reveal delay={0.1}>
          <h1 className="display mb-12 max-w-[12ch]">
            Calvin
            <br />
            <em>Nguyen</em>
          </h1>
        </Reveal>

        <Reveal delay={0.2}>
          <p
            className="
              max-w-[60ch] mb-14
              font-light
              text-[clamp(18px,2vw,22px)] leading-[1.5]
            "
          >
            Software engineer building at the intersection of{" "}
            <Accent>AI</Accent>, <Accent>systems</Accent>, and the{" "}
            <Accent>web</Accent> — from drone simulations at Carnegie Mellon to
            deep learning models to full-stack applications.
          </p>
        </Reveal>

        <Reveal delay={0.3}>
          <a
            href="#about"
            className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.1em] text-fg-muted hover:text-fg transition-colors"
          >
            <span className="block w-12 h-px bg-fg-subtle" />
            <span>Scroll</span>
          </a>
        </Reveal>
      </div>

      <div className="hidden md:block absolute top-36 right-8 font-mono text-[11px] text-fg-subtle tracking-[0.12em] text-right leading-[1.9]">
        B.S. Computer Science
        <br />
        UC Davis · 2025
        <br />↓
      </div>
    </section>
  );
}

function Accent({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-display italic font-normal text-accent">{children}</span>
  );
}
