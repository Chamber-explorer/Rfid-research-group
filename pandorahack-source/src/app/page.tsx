import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";
import CategoryCard from "@/components/CategoryCard";
import ProductCard from "@/components/ProductCard";
import Newsletter from "@/components/Newsletter";
import { categories } from "@/lib/categories";
import {
  getFeaturedProducts,
  getNewArrivals,
  getPopularProducts,
  getBrands,
} from "@/lib/products";
import { Truck, ShieldCheck, Clock } from "lucide-react";
import Link from "next/link";

export default function Home() {
  const featured = getFeaturedProducts();
  const newArrivals = getNewArrivals();
  const popular = getPopularProducts();
  const brands = getBrands();

  return (
    <>
      <Hero />

      {/* Featured categories */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Browse"
          title="Shop by Category"
          description="Six focus areas covering RFID research through bench debugging."
        />
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
          {categories.map((c) => (
            <CategoryCard key={c.slug} category={c} />
          ))}
        </div>
      </section>

      {/* Featured products */}
      <section className="border-t border-white/10 bg-zinc-950/50">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between">
            <SectionHeading eyebrow="Handpicked" title="Featured Products" />
            <Link href="/shop" className="hidden text-sm text-emerald-400 hover:text-emerald-300 sm:block">
              View all →
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* New arrivals */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Just In" title="New Arrivals" />
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {newArrivals.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Popular products */}
      <section className="border-t border-white/10 bg-zinc-950/50">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Customer Favorites" title="Popular Right Now" />
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {popular.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Brand collection */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Trusted" title="Brand Collection" />
        <div className="mt-8 flex flex-wrap gap-4">
          {brands.map((brand) => (
            <Link
              key={brand}
              href={`/shop?brand=${encodeURIComponent(brand)}`}
              className="rounded-full border border-white/10 bg-zinc-950 px-5 py-2.5 text-sm text-zinc-300 hover:border-emerald-500/40 hover:text-emerald-400"
            >
              {brand}
            </Link>
          ))}
        </div>
      </section>

      {/* Shipping info */}
      <section className="border-t border-white/10 bg-zinc-950/50">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-16 sm:grid-cols-3 sm:px-6 lg:px-8">
          <div className="flex items-start gap-3">
            <Truck className="h-6 w-6 shrink-0 text-emerald-500" strokeWidth={1.5} />
            <div>
              <h3 className="text-sm font-semibold text-white">Fast, Tracked Shipping</h3>
              <p className="mt-1 text-sm text-zinc-500">
                Orders ship within 1–2 business days with full tracking.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <ShieldCheck className="h-6 w-6 shrink-0 text-emerald-500" strokeWidth={1.5} />
            <div>
              <h3 className="text-sm font-semibold text-white">Authorized Use Only</h3>
              <p className="mt-1 text-sm text-zinc-500">
                All tools are sold for legitimate research, education, and engineering.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Clock className="h-6 w-6 shrink-0 text-emerald-500" strokeWidth={1.5} />
            <div>
              <h3 className="text-sm font-semibold text-white">30-Day Returns</h3>
              <p className="mt-1 text-sm text-zinc-500">
                Unopened items are returnable within 30 days. See our policy.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Newsletter />
    </>
  );
}
