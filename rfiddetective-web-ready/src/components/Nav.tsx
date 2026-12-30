import Link from "next/link";

const navLinks = [
  { href: "#card-id", label: "Card ID" },
  { href: "#hardware", label: "Hardware" },
  { href: "#frequencies", label: "Frequencies" },
  { href: "#app", label: "Mobile App" },
  { href: "#editions", label: "Editions" },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-border-strong bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6 sm:px-8">
        <Link
          href="/"
          className="font-mono text-[13px] font-medium uppercase tracking-[0.1em]"
        >
          <span className="text-muted">[</span>RFID{" "}
          <span className="text-accent-orange">Detective</span>
          <span className="text-muted">]</span>
        </Link>

        <nav className="hidden items-center font-mono text-xs uppercase tracking-wider text-muted md:flex">
          {navLinks.map((link, i) => (
            <span key={link.href} className="flex items-center">
              {i > 0 && <span className="mx-3 text-border">/</span>}
              <a href={link.href} className="transition-colors hover:text-foreground">
                {link.label}
              </a>
            </span>
          ))}
        </nav>

        <a
          href="#purchase"
          className="hidden items-center gap-2 border border-border-strong bg-foreground px-5 py-2.5 font-mono text-xs font-medium uppercase tracking-wider text-background transition-colors hover:bg-accent-orange hover:border-accent-orange sm:inline-flex"
        >
          Buy Now →
        </a>
      </div>
    </header>
  );
}
