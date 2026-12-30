import Link from "next/link";
import { products } from "@/lib/products";
import { Container } from "./Container";

const productLinks = products.map((p) => ({ id: p.id, name: p.name }));

export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/80 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" className="font-mono text-sm font-semibold tracking-[0.2em] uppercase">
          Pandora<span className="text-gradient-aurora">Hack</span>
        </Link>

        <nav className="hidden items-center gap-7 text-sm text-muted md:flex">
          <div className="group relative">
            <button className="transition-colors hover:text-foreground">
              Products
            </button>
            <div className="invisible absolute left-1/2 top-full z-10 w-56 -translate-x-1/2 pt-3 opacity-0 transition-all group-hover:visible group-hover:opacity-100">
              <div className="rounded-(--radius-md) border border-border bg-surface-raised p-2 shadow-xl shadow-black/5">
                {productLinks.map((p) => (
                  <Link
                    key={p.id}
                    href={`/products/${p.id}`}
                    className="block rounded-md px-3 py-2 text-sm text-foreground/90 hover:bg-background"
                  >
                    {p.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <Link href="/distributors" className="transition-colors hover:text-foreground">
            Distributors
          </Link>
          <Link href="/contact" className="transition-colors hover:text-foreground">
            Contact
          </Link>
        </nav>

        <Link
          href="/products/pandoradeck"
          className="hidden rounded-full border border-border px-4 py-2 text-sm font-medium transition-colors hover:border-accent-violet hover:text-accent-violet sm:inline-flex"
        >
          Explore hardware
        </Link>
      </Container>
    </header>
  );
}
