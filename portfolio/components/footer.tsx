export function Footer() {
  return (
    <footer className="py-8 border-t border-border-soft">
      <div className="container-x flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] text-fg-subtle uppercase tracking-wider">
        <span>© {new Date().getFullYear()} Calvin Nguyen</span>
        <a
          href="https://github.com/cnguyen770/portfolio"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-fg-muted transition-colors"
        >
            View source
        </a>
      </div>
    </footer>
  );
}
