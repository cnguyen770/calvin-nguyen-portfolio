import { Reveal } from "./reveal";

type Props = {
  num: string;
  children: React.ReactNode;
};

export function SectionHead({ num, children }: Props) {
  return (
    <Reveal>
      <div className="flex items-baseline gap-5 mb-[72px] pb-7 border-b border-border">
        <span className="font-mono text-[13px] text-accent tracking-wider shrink-0">
          {num}
        </span>
        <h2 className="section-h">{children}</h2>
      </div>
    </Reveal>
  );
}
