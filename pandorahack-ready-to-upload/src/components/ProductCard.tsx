import Link from "next/link";
import type { Product } from "@/lib/products";
import { ExplodedPreview } from "./ExplodedPreview";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.id}`}
      className="group block rounded-(--radius-lg) border border-border bg-surface p-5 transition-colors hover:border-accent-violet/60"
    >
      <ExplodedPreview label={product.category} />
      <div className="mt-5">
        <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
          {product.category}
        </p>
        <h3 className="mt-1 text-lg font-semibold">{product.name}</h3>
        <p className="mt-1 text-sm text-muted">{product.tagline}</p>
      </div>
      <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-accent-violet">
        View product
        <span aria-hidden className="transition-transform group-hover:translate-x-1">
          →
        </span>
      </span>
    </Link>
  );
}
