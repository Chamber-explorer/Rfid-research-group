const editions = [
  {
    index: "01",
    name: "Standard",
    price: "$60",
    display: "Grayscale e-ink display",
    features: ["HF & LF dual-frequency reading", "Genuine / aftermarket / UID-changeable / unknown results", "USB-C charging", "Mobile app with BLE"],
    highlight: false,
  },
  {
    index: "02",
    name: "Premium",
    price: "$99",
    display: "Four-color e-ink display",
    features: ["Everything in Standard", "Four-color e-ink display", "Priority OTA firmware access", "Premium lanyard & case"],
    highlight: true,
  },
];

export function Editions() {
  return (
    <section id="editions" className="py-20 sm:py-28">
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-8">
        <div className="h-1.5 tick-ruler-light" />
        <div className="mt-5 flex items-baseline gap-4">
          <span className="font-mono text-sm text-muted">05</span>
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-wider text-muted">Editions</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
              Two editions. One honest device.
            </h2>
            <p className="mt-4 font-mono text-xs uppercase tracking-wider text-muted">
              Sample pricing shown for this design draft — subject to change before launch.
            </p>
          </div>
        </div>

        <div className="mt-12 grid border border-border-strong sm:grid-cols-2">
          {editions.map((edition, i) => (
            <div
              key={edition.name}
              className={`corner-frame relative p-8 ${i === 1 ? "border-t border-border-strong sm:border-t-0 sm:border-l" : ""}`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-muted">{edition.index}</span>
                {edition.highlight && (
                  <span className="border border-accent-orange px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-accent-orange">
                    Most capable
                  </span>
                )}
              </div>
              <h3 className="mt-4 text-xl font-semibold">{edition.name}</h3>
              <p className="mt-4 text-4xl font-semibold tracking-tight">
                {edition.price}
                <span className="ml-2 font-mono text-xs font-normal uppercase tracking-wider text-muted">sample price</span>
              </p>
              <p className="mt-1 text-sm text-muted">{edition.display}</p>

              <ul className="mt-6 space-y-2.5 border-t border-border pt-6">
                {edition.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm">
                    <span className="mt-1 font-mono text-[11px] text-accent-cobalt">→</span>
                    <span className="text-foreground/85">{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#purchase"
                className={`mt-8 block border px-5 py-3 text-center font-mono text-xs font-medium uppercase tracking-wider transition-colors ${
                  edition.highlight
                    ? "border-accent-orange bg-accent-orange text-white hover:bg-foreground hover:border-foreground"
                    : "border-border-strong bg-transparent text-foreground hover:border-accent-orange hover:text-accent-orange"
                }`}
              >
                Choose {edition.name}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
