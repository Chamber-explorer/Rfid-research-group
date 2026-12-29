import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-black">
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(16,185,129,0.25), transparent 40%), radial-gradient(circle at 80% 0%, rgba(16,185,129,0.15), transparent 35%)",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/5 px-3 py-1 text-xs text-emerald-400">
            <ShieldCheck className="h-3.5 w-3.5" />
            For authorized research &amp; education only
          </div>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-5xl md:text-6xl">
            Hardware for the people who{" "}
            <span className="text-emerald-500">break things properly.</span>
          </h1>
          <p className="mt-6 text-base text-zinc-400 sm:text-lg">
            RFID &amp; NFC research tools, SDR, embedded hardware, and debugging gear —
            curated for security researchers, educators, and engineers.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-medium text-black hover:bg-emerald-400"
            >
              Shop All Products <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/categories"
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-6 py-3 text-sm font-medium text-white hover:border-emerald-500/50"
            >
              Browse Categories
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
