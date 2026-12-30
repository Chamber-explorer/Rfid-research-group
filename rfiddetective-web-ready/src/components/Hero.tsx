import { HeroDeviceRender } from "./HeroDeviceRender";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border-strong bg-industrial-grid pb-16 diagonal-cut-bottom">
      <div className="h-2 tick-ruler" />
      <div className="relative mx-auto grid w-full max-w-6xl gap-12 px-6 pb-8 pt-10 sm:px-8 sm:pt-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:gap-10">
        <div className="flex flex-col items-start gap-6 lg:border-r lg:border-border lg:pr-10">
          <span className="font-mono text-xs uppercase tracking-widest text-muted">
            RFD—01 <span className="text-border">/</span> Visual design draft
          </span>
          <h1 className="max-w-xl text-6xl font-semibold leading-[0.98] tracking-tight sm:text-7xl lg:text-8xl">
            Know
            <br />
            Your
            <br />
            <span className="text-accent-orange">Card.</span>
          </h1>
          <p className="max-w-md border-l-2 border-border-strong pl-4 text-lg text-muted">
            RFID Detective reads a card and tells you, plainly, what it is —
            genuine, aftermarket, UID-changeable, or unknown. It never
            guesses.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#card-id"
              className="border border-border-strong bg-foreground px-6 py-3 font-mono text-xs font-medium uppercase tracking-wider text-background transition-colors hover:bg-accent-orange hover:border-accent-orange"
            >
              Explore Features →
            </a>
            <a
              href="#purchase"
              className="border border-border-strong bg-transparent px-6 py-3 font-mono text-xs font-medium uppercase tracking-wider text-foreground transition-colors hover:border-accent-orange hover:text-accent-orange"
            >
              Buy Now
            </a>
          </div>
        </div>

        <HeroDeviceRender />
      </div>
    </section>
  );
}
