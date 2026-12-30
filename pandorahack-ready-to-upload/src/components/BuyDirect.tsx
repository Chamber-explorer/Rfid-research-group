import Link from "next/link";
import type { Product } from "@/lib/products";

/**
 * Renders the Stripe "Buy Direct" CTA only when real pricing has been
 * configured for the product. Otherwise shows a disabled, honest
 * "coming soon" state rather than a non-functional checkout button.
 */
export function BuyDirect({ product }: { product: Product }) {
  if (product.priceAvailable && product.priceCents) {
    return (
      <form action="/api/checkout" method="POST">
        <input type="hidden" name="productId" value={product.id} />
        <button
          type="submit"
          className="inline-flex items-center justify-center rounded-full bg-accent-gold px-6 py-3 text-sm font-semibold text-black transition-opacity hover:opacity-90"
        >
          Buy direct — $
          {(product.priceCents / 100).toFixed(2)}
        </button>
      </form>
    );
  }

  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
      <button
        type="button"
        disabled
        aria-disabled
        title="Stripe checkout opens once pricing is confirmed"
        className="inline-flex cursor-not-allowed items-center justify-center rounded-full border border-border bg-surface px-6 py-3 text-sm font-semibold text-muted"
      >
        Buy direct — pricing coming soon
      </button>
      <Link
        href="/contact"
        className="text-sm font-medium text-accent-violet underline-offset-4 hover:underline"
      >
        Ask about availability
      </Link>
    </div>
  );
}
