/**
 * Abstract, non-photographic device silhouette used until real product
 * photography / 3D renders are supplied. Built from CSS/SVG shapes only —
 * it never claims to depict the actual hardware. Hovering (or tapping on
 * touch) separates the layers into an exploded view.
 */
export function ExplodedPreview({ label }: { label: string }) {
  return (
    <div className="group relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-(--radius-lg) border border-border bg-aurora-grid bg-aurora-glow">
      <div className="relative h-40 w-56 sm:h-48 sm:w-64">
        {/* base shell */}
        <div className="absolute inset-x-6 bottom-6 top-10 rounded-2xl border border-border bg-surface-raised shadow-xl shadow-black/10 transition-transform duration-500 ease-out group-hover:translate-y-3" />
        {/* mid board layer */}
        <div className="absolute inset-x-10 bottom-10 top-6 rounded-xl border border-accent-violet/40 bg-gradient-to-br from-accent-violet/15 to-accent-cyan/10 backdrop-blur-sm transition-transform duration-500 ease-out group-hover:-translate-y-2" />
        {/* top cap */}
        <div className="absolute inset-x-14 bottom-14 top-2 rounded-lg border border-accent-cyan/50 bg-surface/80 transition-transform duration-500 ease-out group-hover:-translate-y-8" />
        {/* connector pins */}
        <div className="absolute left-1/2 top-1 h-2 w-16 -translate-x-1/2 rounded-full bg-accent-gold/70 transition-transform duration-500 ease-out group-hover:-translate-y-10" />
      </div>

      <span className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full border border-border bg-background/80 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-muted">
        {label} · preview placeholder
      </span>
    </div>
  );
}
