import Link from "next/link";
import { ShieldHalf } from "lucide-react";
import { categories } from "@/lib/categories";

const COPYRIGHT_YEAR = 2026;

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-5">
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-2">
              <ShieldHalf className="h-6 w-6 text-emerald-500" strokeWidth={1.75} />
              <span className="text-lg font-semibold tracking-tight text-white">
                Pandora<span className="text-emerald-500">Hack</span>
              </span>
            </Link>
            <p className="mt-3 max-w-xs text-sm text-zinc-500">
              Premium hardware for authorized security research, education, and embedded
              development. Sample storefront — test mode only.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Shop
            </h4>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/shop" className="text-zinc-500 hover:text-white">
                  All Products
                </Link>
              </li>
              {categories.slice(0, 4).map((c) => (
                <li key={c.slug}>
                  <Link href={`/categories/${c.slug}`} className="text-zinc-500 hover:text-white">
                    {c.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Company
            </h4>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/about" className="text-zinc-500 hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-zinc-500 hover:text-white">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/shipping-returns" className="text-zinc-500 hover:text-white">
                  Shipping &amp; Returns
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Legal
            </h4>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/privacy-policy" className="text-zinc-500 hover:text-white">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-zinc-500 hover:text-white">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-xs text-zinc-600">
          <p>
            © {COPYRIGHT_YEAR} PandoraHack. All products are intended for
            authorized security research, education, and legitimate engineering use only.
          </p>
        </div>
      </div>
    </footer>
  );
}
