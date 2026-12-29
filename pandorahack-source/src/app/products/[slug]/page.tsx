import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import PlaceholderImage from "@/components/PlaceholderImage";
import StockBadge from "@/components/StockBadge";
import AddToCartButton from "@/components/AddToCartButton";
import ProductCard from "@/components/ProductCard";
import { formatPrice } from "@/lib/utils";
import { products, getProductBySlug, getProductsByCategory } from "@/lib/products";
import { getCategoryBySlug } from "@/lib/categories";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.shortDescription,
    openGraph: {
      title: product.name,
      description: product.shortDescription,
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const category = getCategoryBySlug(product.categorySlug);
  const related = getProductsByCategory(product.categorySlug)
    .filter((p) => p.id !== product.id)
    .slice(0, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.shortDescription,
    sku: product.sku,
    brand: { "@type": "Brand", name: product.brand },
    offers: {
      "@type": "Offer",
      priceCurrency: product.currency,
      price: product.price.toFixed(2),
      availability:
        product.stockStatus === "out-of-stock"
          ? "https://schema.org/OutOfStock"
          : "https://schema.org/InStock",
    },
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* eslint-disable-next-line @next/next/no-sync-scripts */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <nav className="mb-6 text-sm text-zinc-500">
        <Link href="/shop" className="hover:text-white">
          Shop
        </Link>{" "}
        {category ? (
          <>
            /{" "}
            <Link href={`/categories/${category.slug}`} className="hover:text-white">
              {category.shortName}
            </Link>{" "}
          </>
        ) : null}
        / <span className="text-zinc-300">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        {/* Gallery */}
        <div>
          <PlaceholderImage seed={product.images[0] ?? product.id} label={product.name} />
          {product.images.length > 1 ? (
            <div className="mt-3 grid grid-cols-3 gap-3">
              {product.images.slice(1).map((img) => (
                <PlaceholderImage key={img} seed={img} aspect="aspect-square" />
              ))}
            </div>
          ) : null}
        </div>

        {/* Details */}
        <div>
          <p className="text-xs uppercase tracking-wide text-zinc-500">{product.brand}</p>
          <h1 className="mt-1 text-2xl font-semibold text-white sm:text-3xl">{product.name}</h1>

          <div className="mt-4 flex items-center gap-3">
            <span className="text-2xl font-semibold text-white">
              {formatPrice(product.price)}
            </span>
            {product.compareAtPrice ? (
              <span className="text-base text-zinc-500 line-through">
                {formatPrice(product.compareAtPrice)}
              </span>
            ) : null}
            <StockBadge status={product.stockStatus} />
          </div>

          <p className="mt-5 text-sm leading-relaxed text-zinc-400">{product.description}</p>

          <div className="mt-6 flex items-center gap-3">
            <AddToCartButton product={product} />
            <span className="text-xs text-zinc-500">SKU: {product.sku}</span>
          </div>

          <div className="mt-8 border-t border-white/10 pt-6">
            <h2 className="text-sm font-semibold text-white">Specifications</h2>
            <dl className="mt-3 divide-y divide-white/10">
              {product.specs.map((spec) => (
                <div key={spec.label} className="flex justify-between py-2 text-sm">
                  <dt className="text-zinc-500">{spec.label}</dt>
                  <dd className="text-zinc-200">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {related.length > 0 ? (
        <div className="mt-16 border-t border-white/10 pt-10">
          <h2 className="text-xl font-semibold text-white">You may also like</h2>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
