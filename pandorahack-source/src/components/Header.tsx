"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search, ShoppingCart, Menu, X, ShieldHalf } from "lucide-react";
import { categories } from "@/lib/categories";
import { useCartStore } from "@/lib/cart-store";

export default function Header() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const totalItems = useCartStore((s) => s.totalItems());
  const openCart = useCartStore((s) => s.openCart);

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const q = query.trim();
    router.push(q ? `/shop?q=${encodeURIComponent(q)}` : "/shop");
    setMobileOpen(false);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-black/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <ShieldHalf className="h-6 w-6 text-emerald-500" strokeWidth={1.75} />
          <span className="text-lg font-semibold tracking-tight text-white">
            Pandora<span className="text-emerald-500">Hack</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-6 ml-6">
          <Link href="/shop" className="text-sm text-zinc-300 hover:text-white">
            Shop
          </Link>
          <div className="group relative">
            <button className="text-sm text-zinc-300 hover:text-white">Categories</button>
            <div className="invisible absolute left-0 top-full z-50 w-64 rounded-xl border border-white/10 bg-zinc-950 p-2 opacity-0 shadow-xl transition-all group-hover:visible group-hover:opacity-100">
              {categories.map((c) => (
                <Link
                  key={c.slug}
                  href={`/categories/${c.slug}`}
                  className="block rounded-lg px-3 py-2 text-sm text-zinc-300 hover:bg-white/5 hover:text-emerald-400"
                >
                  {c.shortName}
                </Link>
              ))}
            </div>
          </div>
          <Link href="/about" className="text-sm text-zinc-300 hover:text-white">
            About
          </Link>
          <Link href="/contact" className="text-sm text-zinc-300 hover:text-white">
            Contact
          </Link>
        </nav>

        <form onSubmit={handleSearch} className="ml-auto hidden md:flex flex-1 max-w-sm">
          <div className="relative w-full">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              type="search"
              placeholder="Search products..."
              className="w-full rounded-full border border-white/10 bg-zinc-950 py-2 pl-9 pr-4 text-sm text-white placeholder:text-zinc-500 focus:border-emerald-500/50 focus:outline-none"
            />
          </div>
        </form>

        <button
          onClick={openCart}
          aria-label="Open cart"
          className="relative ml-2 rounded-full p-2 text-zinc-300 hover:bg-white/5 hover:text-white"
        >
          <ShoppingCart className="h-5 w-5" />
          {totalItems > 0 ? (
            <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-emerald-500 px-1 text-[10px] font-bold text-black">
              {totalItems}
            </span>
          ) : null}
        </button>

        <button
          onClick={() => setMobileOpen((v) => !v)}
          className="rounded-lg p-2 text-zinc-300 hover:bg-white/5 lg:hidden"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen ? (
        <div className="border-t border-white/10 bg-black px-4 py-4 lg:hidden">
          <form onSubmit={handleSearch} className="mb-4">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                type="search"
                placeholder="Search products..."
                className="w-full rounded-full border border-white/10 bg-zinc-950 py-2 pl-9 pr-4 text-sm text-white placeholder:text-zinc-500 focus:border-emerald-500/50 focus:outline-none"
              />
            </div>
          </form>
          <div className="flex flex-col gap-1">
            <Link onClick={() => setMobileOpen(false)} href="/shop" className="rounded-lg px-3 py-2 text-sm text-zinc-300 hover:bg-white/5">
              Shop
            </Link>
            {categories.map((c) => (
              <Link
                key={c.slug}
                onClick={() => setMobileOpen(false)}
                href={`/categories/${c.slug}`}
                className="rounded-lg px-3 py-2 text-sm text-zinc-400 hover:bg-white/5"
              >
                {c.shortName}
              </Link>
            ))}
            <Link onClick={() => setMobileOpen(false)} href="/about" className="rounded-lg px-3 py-2 text-sm text-zinc-300 hover:bg-white/5">
              About
            </Link>
            <Link onClick={() => setMobileOpen(false)} href="/contact" className="rounded-lg px-3 py-2 text-sm text-zinc-300 hover:bg-white/5">
              Contact
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
