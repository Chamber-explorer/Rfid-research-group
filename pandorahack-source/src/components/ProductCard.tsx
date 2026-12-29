import Link from "next/link";
import PlaceholderImage from "./PlaceholderImage";
import StockBadge from "./StockBadge";
import { formatPrice } from "@/lib/utils";
import type { Product } from "@/types/product";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group block rounded-2xl border border-white/10 bg-zinc-950 p-3 transition-colors hover:border-emerald-500/40"
    >
      <div className="relative">
        <PlaceholderImage seed={product.images[0] ?? product.id} label={product.name} />
        <div className="absolute left-2 top-2 flex flex-col gap-1">
          {product.isNew ? (
            <span className="rounded-full bg-emerald-500 px-2 py-0.5 text-[10px] font-semibold text-black">
              NEW
            </span>
          ) : null}
          {product.compareAtPrice ? (
            <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-black">
              SALE
            </span>
          ) : null}
        </div>
      </div>
      <div className="mt-3 space-y-1.5">
        <p className="text-[11px] uppercase tracking-wide text-zinc-500">{product.brand}</p>
        <h3 className="text-sm font-medium text-white group-hover:text-emerald-400 line-clamp-2">
          {product.name}
        </h3>
        <div className="flex items-center justify-between pt-1">
          <div className="flex items-baseline gap-2">
            <span className="text-base font-semibold text-white">
              {formatPrice(product.price)}
            </span>
            {product.compareAtPrice ? (
              <span className="text-xs text-zinc-500 line-through">
                {formatPrice(product.compareAtPrice)}
              </span>
            ) : null}
          </div>
          <StockBadge status={product.stockStatus} />
        </div>
      </div>
    </Link>
  );
}
