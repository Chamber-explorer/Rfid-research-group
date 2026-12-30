import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { distributorRegions } from "@/lib/distributors";

export const metadata: Metadata = {
  title: "Distributors",
  description:
    "PandoraHack hardware ships through the RFID Research Group's regional distributor network.",
};

export default function DistributorsPage() {
  return (
    <Container className="py-16">
      <p className="font-mono text-xs uppercase tracking-wider text-muted">Where to buy</p>
      <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">Regional distributors</h1>
      <p className="mt-3 max-w-2xl text-muted">
        PandoraHack hardware is sold through the RFID Research Group&apos;s
        existing distributor network. Direct purchasing opens here once
        pricing is configured.
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {distributorRegions.map((region) => (
          <div key={region.region} className="rounded-(--radius-lg) border border-border bg-surface p-6">
            <h2 className="text-lg font-semibold">{region.region}</h2>
            {region.hasConfirmedDistributors && region.distributors.length > 0 ? (
              <ul className="mt-4 space-y-3">
                {region.distributors.map((d) => (
                  <li key={d.name} className="text-sm">
                    {d.url ? (
                      <a href={d.url} target="_blank" rel="noopener noreferrer" className="font-medium text-accent-violet hover:underline">
                        {d.name}
                      </a>
                    ) : (
                      <span className="font-medium">{d.name}</span>
                    )}
                    {d.notes ? <span className="block text-muted">{d.notes}</span> : null}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 text-sm text-muted">Distributor listings for this region are being confirmed.</p>
            )}
          </div>
        ))}
      </div>

      <p className="mt-10 text-sm text-muted">
        Looking for a distributor in your region, or interested in becoming
        one? <a href="/contact" className="text-accent-violet hover:underline">Get in touch</a>.
      </p>
    </Container>
  );
}
