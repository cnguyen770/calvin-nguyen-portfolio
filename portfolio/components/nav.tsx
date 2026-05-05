"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { site } from "@/content/site";
import { ThemeToggle } from "./theme-toggle";

export function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 inset-x-0 z-50",
        "backdrop-blur-md bg-bg/70",
        "border-b transition-[border-color,padding] duration-300",
        scrolled ? "border-border-soft py-4" : "border-transparent py-[22px]",
      )}
      aria-label="Primary navigation"
    >
      <div className="container-x flex items-center justify-between gap-6">
        <Link
          href="/"
          className="font-display text-[17px] font-normal tracking-[-0.015em]"
        >
          Calvin <em className="not-italic text-accent italic">Nguyen</em>
        </Link>

        <div className="flex items-center gap-7">
          {isHome ? (
            <div className="hidden sm:flex gap-7 font-mono text-xs tracking-wide text-fg-muted">
              {site.navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="hover:text-fg transition-colors"
                >
                  <span className="text-fg-subtle mr-1.5">{item.num}</span>
                  {item.label}
                </a>
              ))}
            </div>
          ) : (
            <Link
              href="/"
              className="hidden sm:inline-flex font-mono text-xs tracking-wide text-fg-muted hover:text-fg transition-colors"
            >
              ← Back home
            </Link>
          )}
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}
