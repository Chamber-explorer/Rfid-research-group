const results = [
  {
    index: "A",
    label: "Genuine",
    description: "Matches the manufacturer's known fingerprint for this card type.",
    tone: "cobalt" as const,
  },
  {
    index: "B",
    label: "Aftermarket",
    description: "A compatible clone chip, not the original manufacturer's part.",
    tone: "orange" as const,
  },
  {
    index: "C",
    label: "UID-changeable",
    description: "A writable chip whose UID can be reprogrammed after manufacture.",
    tone: "orange" as const,
  },
  {
    index: "D",
    label: "Unknown",
    description: "No confident match. Reported as unknown, never guessed.",
    tone: "graphite" as const,
  },
];

const toneClasses = {
  cobalt: "text-accent-cobalt",
  orange: "text-accent-orange",
  graphite: "text-muted",
};

export function CardIdentification() {
  return (
    <section id="card-id" className="py-20 sm:py-28">
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-8">
        <div className="h-1.5 tick-ruler-light" />
        <div className="mt-5 flex items-baseline gap-4">
          <span className="font-mono text-sm text-muted">01</span>
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-wider text-muted">Card identification</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
              Four honest answers. Not five guesses.
            </h2>
            <p className="mt-4 text-muted">
              Tap a card and RFID Detective returns one of four results. If it
              can&apos;t verify what a card is with confidence, it says so — it
              does not fabricate an answer.
            </p>
          </div>
        </div>

        <div className="mt-12 grid border border-border-strong sm:grid-cols-2 lg:grid-cols-4">
          {results.map((result, i) => (
            <div
              key={result.label}
              className={`border-border-strong p-6 ${i > 0 ? "border-t sm:border-t-0 sm:border-l" : ""} ${
                i === 2 ? "border-t sm:border-t-0" : ""
              }`}
            >
              <div className="flex items-center justify-between">
                <span className={`font-mono text-xs ${toneClasses[result.tone]}`}>{result.index}</span>
                <span className="font-mono text-[10px] text-border">
                  {result.label === "Unknown" ? "?" : "✓"}
                </span>
              </div>
              <h3 className="mt-5 text-lg font-semibold text-foreground">{result.label}</h3>
              <p className="mt-1.5 text-sm text-muted">{result.description}</p>
            </div>
          ))}
        </div>

        <p className="mt-6 border-l-2 border-accent-orange pl-4 text-sm text-muted">
          <span className="font-medium text-foreground">Unknown cards are never guessed.</span>{" "}
          When a result can&apos;t be confirmed, RFID Detective labels it Unknown rather than
          returning a false positive.
        </p>
      </div>
    </section>
  );
}
