/**
 * Interactive animated exploded-view diagram. No confirmed internal
 * photography exists yet, so each "layer" is an abstract, clearly
 * labeled concept block — hovering separates the stack to suggest the
 * real interactive exploded view the final product page will have.
 * Styled as a spec-sheet diagram (corner brackets, mono layer index)
 * rather than a soft rounded card.
 */
const layers = [
  { label: "Enclosure", index: "01" },
  { label: "Display", index: "02" },
  { label: "Main PCB", index: "03" },
  { label: "Antenna & components", index: "04" },
];

export function HardwareExplodedView() {
  return (
    <section id="hardware" className="border-t border-border-strong bg-surface py-20 sm:py-28">
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="max-w-md lg:border-r lg:border-border lg:pr-10">
            <div className="flex items-baseline gap-4">
              <span className="font-mono text-sm text-muted">02</span>
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-muted">3D hardware · exploded view</p>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
                  Open it up.
                </h2>
              </div>
            </div>
            <p className="mt-4 text-muted">
              Hover the diagram to separate the enclosure, display, main
              board, and antenna layer by layer. The final product page will
              carry a fully interactive, rotatable 3D model.
            </p>

            <div className="mt-8 divide-y divide-border border-y border-border">
              {layers.map((layer) => (
                <div key={layer.label} className="flex items-center gap-3 py-2.5 font-mono text-xs uppercase tracking-wider text-muted">
                  <span className="text-accent-orange">{layer.index}</span>
                  {layer.label}
                </div>
              ))}
            </div>
          </div>

          <div className="corner-frame group relative mx-auto flex aspect-square w-full max-w-sm items-center justify-center border border-border-strong bg-background">
            <div className="relative h-48 w-64 sm:h-56 sm:w-72">
              {layers.map((layer, i) => (
                <div
                  key={layer.label}
                  style={{ transitionDelay: `${i * 40}ms` }}
                  className={[
                    "absolute inset-x-6 border transition-transform duration-500 ease-out",
                    i === 0 && "bottom-8 top-14 border-border-strong bg-surface group-hover:translate-y-4",
                    i === 1 && "bottom-12 top-10 border-accent-cobalt/60 bg-accent-cobalt/[0.08] group-hover:-translate-y-1",
                    i === 2 && "bottom-16 top-6 border-accent-orange/60 bg-accent-orange/[0.07] group-hover:-translate-y-6",
                    i === 3 && "bottom-20 top-2 border-border-strong bg-surface/90 group-hover:-translate-y-11",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                />
              ))}
            </div>

            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-border-strong bg-background px-3 py-2">
              <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
                Concept render · hover to explode
              </span>
              <span className="font-mono text-[10px] text-border">Fig. 02</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
