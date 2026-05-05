import { SectionHead } from "./section-head";
import { Reveal } from "./reveal";

const profile: readonly { label: string; value: string }[] = [
  { label: "Name", value: "Calvin Nguyen" },
  { label: "Role", value: "Software Engineer" },
  { label: "Degree", value: "B.S. Computer Science" },
  { label: "School", value: "UC Davis, 2025" },
  { label: "Focus", value: "AI · Systems · Full-stack" },
  { label: "Status", value: "Open to opportunities" },
];

export function About() {
  return (
    <section id="about" className="py-[120px] sm:py-[120px] py-20">
      <div className="container-x">
        <SectionHead num="01 / About">
          Building thoughtful <em>software.</em>
        </SectionHead>

        <div className="grid gap-20 md:grid-cols-[1fr_1.4fr] md:gap-20 items-start">
          <Reveal as="aside">
            <span className="eyebrow block mb-3">Profile</span>
            <dl className="grid grid-cols-[auto_1fr] gap-y-3 gap-x-6 font-mono text-[13px]">
              {profile.map((item) => (
                <ProfileRow key={item.label} {...item} />
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.1} className="space-y-5">
            <Para>
              I'm a recent Computer Science graduate from <Em>UC Davis</Em> with
              a love for building software — from low-level
              systems code in C++ to deep learning models in PyTorch to
              full-stack applications in React and Next.js.
            </Para>
            <Para>
              My path has been shaped by a year of research at{" "}
              <Em>Carnegie Mellon's AirLab</Em>, where I led a team building an
              open-source drone simulation platform for wildfire monitoring, and
              an <Em>AI Specialist internship</Em> evaluating modern model
              architectures and cost structures for production systems.
            </Para>
            <Para>
              Along the way I've taught coding to more than a hundred K-12
              students, because the best way to understand something is to
              explain it to someone encountering it for the first time. I'm
              currently looking for a full-time software engineering role where
              I can keep learning and shipping.
            </Para>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ProfileRow({ label, value }: { label: string; value: string }) {
  return (
    <>
      <dt className="text-fg-subtle tracking-wide">{label}</dt>
      <dd className="text-fg m-0">{value}</dd>
    </>
  );
}

function Para({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[19px] leading-[1.65] max-w-[58ch] font-light">{children}</p>
  );
}

function Em({ children }: { children: React.ReactNode }) {
  return <em className="font-display font-normal not-italic text-accent">{children}</em>;
}
