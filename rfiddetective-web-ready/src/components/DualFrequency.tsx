const bands = [
  {
    name: "HF",
    freq: "13.56 MHz",
    note: "High frequency — the band used by most modern NFC and smart cards.",
    markerPct: 70,
    tone: "cobalt" as const,
  },
  {
    name: "LF",
    freq: "125 kHz",
    note: "Low frequency — the band used by many legacy access-control cards.",
    markerPct: 28,
    tone: "orange" as const,
  },
];

const toneClasses = {
  cobalt: { text: "text-accent-cobalt", bg: "bg-accent-cobalt" },
  orange: { text: "text-accent-orange", bg: "bg-accent-orange" },
};

export function DualFrequency() {
  return (
    <section id="frequencies" className="py-20 sm:py-28">
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-8">
        <div className="h-1.5 tick-ruler-light" />
        <div className="mt-5 flex items-baseline gap-4">
          <span className="font-mono text-sm text-muted">03</span>
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-wider text-muted">Dual frequency</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
              Reads both bands, out of the box.
            </h2>
          </div>
        </div>

        <div className="mt-12 grid gap-6 border border-border-strong sm:grid-cols-2">
          {bands.map((band, i) => (
            <div
              key={band.name}
              className={`p-8 ${i === 1 ? "border-t border-border-strong sm:border-t-0 sm:border-l" : ""}`}
            >
              <div className="flex items-center justify-between font-mono text-xs uppercase tracking-wider text-muted">
                <span>Band {band.name}</span>
                <span>0 — 20 MHz</span>
              </div>

              {/* Tick-scale / spectrum readout, replacing the generic
                  concentric "signal rings" icon with something that
                  reads as an instrument scale instead of a wifi logo. */}
              <div className="relative mt-6 h-20">
                <div className="absolute inset-x-0 bottom-6 h-px bg-border-strong" />
                {Array.from({ length: 21 }).map((_, tick) => (
                  <span
                    key={tick}
                    className="absolute bottom-6 w-px bg-border"
                    style={{
                      left: `${(tick / 20) * 100}%`,
                      height: tick % 5 === 0 ? "12px" : "6px",
                    }}
                  />
                ))}
                <div
                  className="absolute bottom-[26px] flex -translate-x-1/2 flex-col items-center"
                  style={{ left: `${band.markerPct}%` }}
                >
                  <span className={`h-14 w-px ${toneClasses[band.tone].bg}`} />
                  <span className={`mt-1 flex h-7 w-7 items-center justify-center border border-current text-[10px] font-semibold ${toneClasses[band.tone].text}`}>
                    {band.name}
                  </span>
                </div>
              </div>

              <h3 className="mt-6 text-xl font-semibold">{band.freq}</h3>
              <p className="mt-2 text-sm text-muted">{band.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
