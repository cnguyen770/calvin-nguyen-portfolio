export function StatusPill({ label }: { label: string }) {
  return (
    <div className="inline-flex items-center gap-2.5 font-mono text-xs text-fg-muted tracking-wider">
      <span className="relative inline-flex size-2 items-center justify-center">
        <span className="absolute inline-flex size-full rounded-full bg-success opacity-70 animate-ping" />
        <span className="relative inline-flex size-2 rounded-full bg-success" />
      </span>
      <span>{label}</span>
    </div>
  );
}
