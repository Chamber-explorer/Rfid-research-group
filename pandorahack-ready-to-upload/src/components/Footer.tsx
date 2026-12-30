import Link from "next/link";
import { products } from "@/lib/products";
import { Container } from "./Container";

// Computed once at build/module-eval time rather than during render, so it
// stays a static, prerenderable value under Next's cacheComponents mode.
const currentYear = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-mono text-sm font-semibold tracking-[0.2em] uppercase">
            Pandora<span className="text-gradient-aurora">Hack</span>
          </p>
          <p className="mt-3 max-w-xs text-sm text-muted">
            Premium research hardware from the RFID Research Group.
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-muted">Products</p>
          <ul className="mt-3 space-y-2 text-sm">
            {products.map((p) => (
              <li key={p.id}>
                <Link href={`/products/${p.id}`} className="text-foreground/80 hover:text-accent-violet">
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-muted">Company</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href="/distributors" className="text-foreground/80 hover:text-accent-violet">
                Distributors
              </Link>
            </li>
            <li>
              <Link href="/contact" className="text-foreground/80 hover:text-accent-violet">
                Contact
              </Link>
            </li>
            <li>
              <a
                href="https://rfidresearchgroup.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground/80 hover:text-accent-violet"
              >
                RFID Research Group
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-muted">Contact</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a href="mailto:michelle@rfidresearchgroup.com" className="text-foreground/80 hover:text-accent-violet">
                michelle@rfidresearchgroup.com
              </a>
            </li>
          </ul>
        </div>
      </Container>

      <Container className="flex flex-col gap-2 border-t border-border py-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>&copy; {currentYear} PandoraHack. A project of the RFID Research Group.</p>
      </Container>
    </footer>
  );
}
