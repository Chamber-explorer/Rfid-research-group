import Link from "next/link";
import { Container } from "@/components/Container";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/lib/products";

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border bg-aurora-grid bg-aurora-glow">
        <Container className="relative flex flex-col items-start gap-6 py-24 sm:py-32">
          <span className="rounded-full border border-border bg-surface/80 px-3 py-1 font-mono text-xs uppercase tracking-wider text-muted">
            RFID Research Group
          </span>
          <h1 className="max-w-2xl text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
            Research hardware,{" "}
            <span className="text-gradient-aurora">engineered for the field.</span>
          </h1>
          <p className="max-w-xl text-lg text-muted">
            PandoraHack is RRG&apos;s hardware line — cyberdecks, mobile
            research add-ons, and development boards built by the team
            behind the RFID Research Group.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/products/pandoradeck"
              className="rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background transition-opacity hover:opacity-90"
            >
              Explore the lineup
            </Link>
            <Link
              href="/distributors"
              className="rounded-full border border-border px-6 py-3 text-sm font-semibold transition-colors hover:border-accent-violet hover:text-accent-violet"
            >
              Find a distributor
            </Link>
          </div>
        </Container>
      </section>

      <section id="products" className="py-20">
        <Container>
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-muted">
                The lineup
              </p>
              <h2 className="mt-2 text-2xl font-semibold sm:text-3xl">
                Four devices, one research platform
              </h2>
            </div>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <p className="mt-6 text-sm text-muted">
            Full specifications, pricing, and product photography are being
            finalized ahead of launch.
          </p>
        </Container>
      </section>

      <section className="border-t border-border bg-surface py-20">
        <Container className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-semibold">Buy through a distributor</h2>
            <p className="mt-2 max-w-md text-muted">
              PandoraHack hardware ships through RRG&apos;s existing regional
              distributor network, with direct purchasing available once
              pricing is live.
            </p>
          </div>
          <Link
            href="/distributors"
            className="shrink-0 rounded-full border border-border px-6 py-3 text-sm font-semibold transition-colors hover:border-accent-violet hover:text-accent-violet"
          >
            View distributors
          </Link>
        </Container>
      </section>
    </>
  );
}
