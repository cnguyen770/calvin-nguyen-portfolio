import type { ContentBlock } from "@/types";

export function ContentBlockRenderer({ block }: { block: ContentBlock }) {
  switch (block.type) {
    case "heading":
      if (block.level === 2) {
        return (
          <h2 className="
            font-display font-normal
            text-[clamp(32px,4.5vw,52px)] leading-[1.05] tracking-[-0.03em]
            mt-20 mb-6
          ">
            {block.text}
          </h2>
        );
      }
      return (
        <h3 className="
          font-display font-normal text-[26px] tracking-[-0.02em]
          mt-12 mb-4
        ">
          {block.text}
        </h3>
      );

    case "paragraph":
      return (
        <p className="text-[18px] leading-[1.7] font-light max-w-[66ch] mb-6">
          {block.text}
        </p>
      );

    case "list":
      return (
        <ul className="space-y-3 max-w-[66ch] mb-8 mt-2">
          {block.items.map((item, i) => (
            <li
              key={i}
              className="
                relative pl-6 text-[17px] leading-[1.6] font-light
                before:content-[''] before:absolute before:left-0 before:top-[14px]
                before:w-3 before:h-px before:bg-accent
              "
            >
              {item}
            </li>
          ))}
        </ul>
      );

    case "quote":
      return (
        <blockquote className="
          my-10 pl-6 border-l-2 border-accent
          font-display italic text-[22px] leading-[1.5] max-w-[58ch]
        ">
          <p>{block.text}</p>
          {block.attribution && (
            <footer className="mt-3 font-sans not-italic font-mono text-xs text-fg-muted uppercase tracking-wider">
              — {block.attribution}
            </footer>
          )}
        </blockquote>
      );

    case "metric":
      return (
        <div className="
          grid gap-6 my-10
          grid-cols-1 sm:grid-cols-3
          p-8 rounded-[4px] border border-border-soft bg-bg-elev
        ">
          {block.items.map((metric) => (
            <div key={metric.label}>
              <div className="font-display text-[44px] font-light leading-none text-accent tracking-[-0.02em]">
                {metric.value}
              </div>
              <div className="mt-2 font-mono text-[11px] text-fg-muted uppercase tracking-widest">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      );

    default: {
      const _exhaustive: never = block;
      return _exhaustive;
    }
  }
}
