"use client";

import { useMemo, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import SectionHeading from "@/components/SectionHeading";
import { products } from "@/lib/products";
import { categories } from "@/lib/categories";
import { getBrands } from "@/lib/products";
import { Search } from "lucide-react";

type SortKey = "featured" | "price-asc" | "price-desc" | "newest";

function ShopContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const initialQuery = searchParams.get("q") ?? "";
  const initialCategory = searchParams.get("category") ?? "all";
  const initialBrand = searchParams.get("brand") ?? "all";

  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);
  const [brand, setBrand] = useState(initialBrand);
  const [sort, setSort] = useState<SortKey>("featured");

  const brands = useMemo(() => getBrands(), []);

  const filtered = useMemo(() => {
    let list = products.slice();

    if (query.trim()) {
      const q = query.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      );
    }
    if (category !== "all") {
      list = list.filter((p) => p.categorySlug === category);
    }
    if (brand !== "all") {
      list = list.filter((p) => p.brand === brand);
    }

    switch (sort) {
      case "price-asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list.sort((a, b) => b.price - a.price);
        break;
      case "newest":
        list.sort((a, b) => Number(b.isNew) - Number(a.isNew));
        break;
      default:
        list.sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured));
    }
    return list;
  }, [query, category, brand, sort]);

  function updateUrl(next: { q?: string; category?: string; brand?: string }) {
    const params = new URLSearchParams(searchParams.toString());
    if (next.q !== undefined) next.q ? params.set("q", next.q) : params.delete("q");
    if (next.category !== undefined)
      next.category !== "all" ? params.set("category", next.category) : params.delete("category");
    if (next.brand !== undefined)
      next.brand !== "all" ? params.set("brand", next.brand) : params.delete("brand");
    router.replace(`/shop?${params.toString()}`, { scroll: false });
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeading eyebrow="Catalog" title="Shop All Products" />

      <div className="mt-8 flex flex-col gap-4 lg:flex-row">
        {/* Filters sidebar */}
        <aside className="shrink-0 lg:w-64">
          <div className="relative mb-4">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
            <input
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                updateUrl({ q: e.target.value });
              }}
              type="search"
              placeholder="Search products..."
              className="w-full rounded-lg border border-white/10 bg-zinc-950 py-2.5 pl-9 pr-3 text-sm text-white placeholder:text-zinc-500 focus:border-emerald-500/50 focus:outline-none"
            />
          </div>

          <div className="rounded-xl border border-white/10 bg-zinc-950 p-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Category
            </h3>
            <div className="mt-3 space-y-1.5">
              <button
                onClick={() => {
                  setCategory("all");
                  updateUrl({ category: "all" });
                }}
                className={`block w-full rounded-lg px-2.5 py-1.5 text-left text-sm ${
                  category === "all" ? "bg-emerald-500/10 text-emerald-400" : "text-zinc-400 hover:text-white"
                }`}
              >
                All Categories
              </button>
              {categories.map((c) => (
                <button
                  key={c.slug}
                  onClick={() => {
                    setCategory(c.slug);
                    updateUrl({ category: c.slug });
                  }}
                  className={`block w-full rounded-lg px-2.5 py-1.5 text-left text-sm ${
                    category === c.slug
                      ? "bg-emerald-500/10 text-emerald-400"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {c.shortName}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 rounded-xl border border-white/10 bg-zinc-950 p-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Brand
            </h3>
            <div className="mt-3 space-y-1.5">
              <button
                onClick={() => {
                  setBrand("all");
                  updateUrl({ brand: "all" });
                }}
                className={`block w-full rounded-lg px-2.5 py-1.5 text-left text-sm ${
                  brand === "all" ? "bg-emerald-500/10 text-emerald-400" : "text-zinc-400 hover:text-white"
                }`}
              >
                All Brands
              </button>
              {brands.map((b) => (
                <button
                  key={b}
                  onClick={() => {
                    setBrand(b);
                    updateUrl({ brand: b });
                  }}
                  className={`block w-full rounded-lg px-2.5 py-1.5 text-left text-sm ${
                    brand === b ? "bg-emerald-500/10 text-emerald-400" : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {b}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Results */}
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <p className="text-sm text-zinc-500">{filtered.length} products</p>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="rounded-lg border border-white/10 bg-zinc-950 px-3 py-2 text-sm text-white focus:border-emerald-500/50 focus:outline-none"
            >
              <option value="featured">Featured</option>
              <option value="newest">Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>

          {filtered.length === 0 ? (
            <p className="mt-12 text-center text-sm text-zinc-500">
              No products match your filters.
            </p>
          ) : (
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-12 text-zinc-500">Loading…</div>}>
      <ShopContent />
    </Suspense>
  );
}
