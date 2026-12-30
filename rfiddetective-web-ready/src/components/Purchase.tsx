export function Purchase() {
  return (
    <section id="purchase" className="py-20 sm:py-28">
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-8">
        <div className="flex items-baseline gap-4">
          <span className="font-mono text-sm text-muted">07</span>
          <p className="font-mono text-xs uppercase tracking-wider text-muted">Purchase</p>
        </div>

        <div className="corner-frame relative mt-5 border border-border-strong bg-surface p-10 sm:p-14">
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-md">
              <h2 className="text-3xl font-semibold tracking-tight">Ready when you are.</h2>
              <p className="mt-3 text-muted">
                This is a visual draft — purchasing and payment processing
                are not yet connected. Buttons below are placeholders for
                the final checkout flow.
              </p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <span className="inline-flex cursor-not-allowed items-center justify-center border border-border-strong bg-foreground px-6 py-3 text-center font-mono text-xs font-medium uppercase tracking-wider text-background opacity-90">
                Buy Direct
              </span>
              <span className="inline-flex cursor-not-allowed items-center justify-center border border-border-strong px-6 py-3 text-center font-mono text-xs font-medium uppercase tracking-wider text-foreground">
                Find a Distributor
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
