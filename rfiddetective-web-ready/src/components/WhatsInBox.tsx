const items = [
  { index: "01", name: "RFID Detective device", note: "Standard or Premium edition" },
  { index: "02", name: "USB-C cable", note: "For charging and firmware updates" },
  { index: "03", name: "Lanyard", note: "For carrying the device on-body" },
  { index: "04", name: "Sticker sheet", note: "A set of RFID Detective stickers" },
];

export function WhatsInBox() {
  return (
    <section className="border-t border-border-strong bg-surface py-20 sm:py-28">
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-8">
        <div className="flex items-baseline gap-4">
          <span className="font-mono text-sm text-muted">06</span>
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-wider text-muted">What&apos;s in the box</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
              Everything you need to start.
            </h2>
          </div>
        </div>

        <div className="mt-12 grid border border-border-strong sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => (
            <div
              key={item.name}
              className={`p-6 ${i > 0 ? "border-t sm:border-t-0 sm:border-l" : ""} ${i === 2 ? "border-t sm:border-t-0" : ""} border-border-strong`}
            >
              <div className="flex h-24 items-center justify-center border border-dashed border-border font-mono text-[10px] uppercase tracking-wider text-muted">
                Concept icon
              </div>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="font-mono text-[11px] text-accent-orange">{item.index}</span>
                <h3 className="font-semibold">{item.name}</h3>
              </div>
              <p className="mt-1 text-sm text-muted">{item.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
