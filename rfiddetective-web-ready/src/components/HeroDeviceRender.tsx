/**
 * Large interactive product render placeholder for the hero section.
 * No confirmed final photography exists yet, so this renders an
 * abstract, clearly-labeled concept silhouette built from CSS/SVG
 * shapes — it never claims to depict confirmed final hardware.
 * The proportions, slim rectangular profile, metallic-bezel display,
 * single edge button, and bottom USB-C port are drawn from footage of
 * the confirmed enclosure mold; the ribbed back texture and badge are
 * a styling hint only, not a claim of final finish or artwork.
 * Styled as an "instrument spec frame" (corner brackets, readout tag,
 * ruler strip) rather than a soft rounded card with a drop shadow.
 */
export function HeroDeviceRender() {
  return (
    <div className="corner-frame group relative mx-auto flex aspect-[4/5] w-full max-w-sm items-center justify-center border border-border-strong bg-surface">
      <span className="absolute left-3 top-3 font-mono text-[10px] uppercase tracking-widest text-muted">
        Fig. 01
      </span>
      <span className="absolute right-3 top-3 h-2 w-2 animate-pulse rounded-full bg-accent-orange" />

      <div className="relative h-60 w-36 transition-transform duration-500 ease-out group-hover:-rotate-2 group-hover:scale-[1.03] sm:h-64 sm:w-40">
        {/* device body — slim, sharp-edged profile per mold reference */}
        <div className="rib-texture absolute inset-0 border border-border-strong bg-gradient-to-b from-[#3a3d43] to-[#232529] shadow-xl shadow-black/20" />
        {/* metallic bezel around the display */}
        <div className="absolute inset-x-3 top-4 h-32 bg-gradient-to-b from-[#c7cbd1] to-[#9a9ea5] p-[3px]">
          {/* e-ink style screen, grayscale */}
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#dedad0] px-3 text-center">
            <span className="border border-[#1b1d21]/60 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-[#1b1d21]">
              Genuine
            </span>
            <span className="h-1 w-16 bg-[#1b1d21]/20" />
            <span className="h-1 w-10 bg-[#1b1d21]/15" />
          </div>
        </div>
        {/* embossed badge, hinted below the screen */}
        <div className="absolute left-1/2 top-[11.5rem] h-5 w-5 -translate-x-1/2 border border-white/15 bg-white/5 [clip-path:polygon(50%_0%,100%_20%,100%_75%,50%_100%,0%_75%,0%_20%)] sm:top-[12.5rem]" />
        {/* single edge button, right side per mold */}
        <span className="absolute -right-[3px] top-10 h-6 w-1.5 bg-[#4a4d53]" />
        {/* USB-C port, bottom edge */}
        <span className="absolute bottom-0 left-1/2 h-1 w-6 -translate-x-1/2 translate-y-full bg-[#15161a]" />
        {/* small LED/sensor window, top */}
        <span className="absolute left-1/2 top-2 h-1 w-3 -translate-x-1/2 rounded-full bg-white/10" />
      </div>

      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-border-strong bg-surface px-3 py-2">
        <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
          Concept render · based on mold reference · not final
        </span>
        <span className="font-mono text-[10px] text-border">⊹</span>
      </div>
    </div>
  );
}
