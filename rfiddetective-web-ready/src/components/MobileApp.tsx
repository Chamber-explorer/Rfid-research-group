/**
 * Concept app screen mockup — no real app UI exists yet, so this is a
 * clearly labeled placeholder phone frame with abstract content blocks.
 * Sharp corners + mono readout labels, matching the instrument theme.
 */
function ConceptPhoneScreen({ title }: { title: string }) {
  return (
    <div className="mx-auto w-40 overflow-hidden border border-border-strong bg-[#1b1d21] p-1.5 sm:w-44">
      <div className="bg-background px-3 py-4">
        <p className="text-center font-mono text-[10px] uppercase tracking-wider text-muted">
          {title}
        </p>
        <div className="mt-4 space-y-2">
          <div className="h-16 border border-border bg-surface" />
          <div className="h-2.5 w-3/4 bg-border" />
          <div className="h-2.5 w-1/2 bg-border" />
        </div>
        <div className="mt-4 border border-accent-cobalt/40 px-2 py-2 text-center font-mono text-[9px] uppercase tracking-wider text-accent-cobalt">
          Connected via BLE
        </div>
      </div>
    </div>
  );
}

const features = [
  { title: "iOS & Android", note: "One companion app for both platforms.", index: "01" },
  { title: "BLE connectivity", note: "Low-energy Bluetooth pairing, no cables needed.", index: "02" },
  { title: "OTA updates", note: "Firmware updates pushed straight from the app.", index: "03" },
];

export function MobileApp() {
  return (
    <section id="app" className="border-t border-border-strong bg-surface py-20 sm:py-28">
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="max-w-md">
            <div className="flex items-baseline gap-4">
              <span className="font-mono text-sm text-muted">04</span>
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-muted">Mobile app</p>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
                  Your pocket companion.
                </h2>
              </div>
            </div>
            <ul className="mt-6 divide-y divide-border border-y border-border">
              {features.map((f) => (
                <li key={f.title} className="flex gap-4 py-3">
                  <span className="font-mono text-xs text-accent-cobalt">{f.index}</span>
                  <div>
                    <p className="font-medium">{f.title}</p>
                    <p className="text-sm text-muted">{f.note}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-6 font-mono text-[11px] uppercase tracking-wider text-muted">
              App screens shown are early concepts, not final UI.
            </p>
          </div>

          <div className="flex items-center justify-center gap-6">
            <ConceptPhoneScreen title="Scan result" />
            <ConceptPhoneScreen title="Firmware · OTA" />
          </div>
        </div>
      </div>
    </section>
  );
}
