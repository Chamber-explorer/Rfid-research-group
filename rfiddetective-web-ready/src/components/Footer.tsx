const COPYRIGHT_YEAR = 2026;

export function Footer() {
  return (
    <footer className="border-t border-border-strong bg-surface">
      <div className="mx-auto w-full max-w-6xl px-6 py-14 sm:px-8">
        <div className="grid gap-10 border-b border-border pb-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-mono text-[13px] font-medium uppercase tracking-[0.1em]">
              <span className="text-muted">[</span>RFID{" "}
              <span className="text-accent-orange">Detective</span>
              <span className="text-muted">]</span>
            </p>
            <p className="mt-3 max-w-xs text-sm text-muted">
              A handheld reader that tells you exactly what kind of RFID card
              you&apos;re holding — genuine, aftermarket, UID-changeable, or
              honestly unknown.
            </p>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-muted">01 — Product</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li><a href="#card-id" className="text-foreground/80 hover:text-accent-orange">Card Identification</a></li>
              <li><a href="#hardware" className="text-foreground/80 hover:text-accent-orange">Hardware</a></li>
              <li><a href="#frequencies" className="text-foreground/80 hover:text-accent-orange">Dual Frequency</a></li>
              <li><a href="#app" className="text-foreground/80 hover:text-accent-orange">Mobile App</a></li>
            </ul>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-muted">02 — Buy</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li><a href="#editions" className="text-foreground/80 hover:text-accent-orange">Editions &amp; Pricing</a></li>
              <li><a href="#purchase" className="text-foreground/80 hover:text-accent-orange">Buy Direct</a></li>
              <li><a href="#purchase" className="text-foreground/80 hover:text-accent-orange">Find a Distributor</a></li>
            </ul>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-muted">03 — Status</p>
            <p className="mt-3 text-sm text-muted">
              This homepage is a visual design draft. Specifications, renders,
              and app screens shown are concepts pending final confirmation.
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2 font-mono text-[11px] uppercase tracking-wider text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {COPYRIGHT_YEAR} RFID Detective — Visual draft, not yet in production.</p>
        </div>
      </div>
    </footer>
  );
}
